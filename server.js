const path = require('path');
const crypto = require('crypto');
const express = require('express');
const db = require('./db');
const auth = require('./auth');
const U = require('./content/units');
const S = require('./content/scenarios');

const app = express();
app.set('trust proxy', 1);
app.disable('x-powered-by');
app.use(express.json({ limit: '200kb' }));

app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'same-origin');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('Content-Security-Policy',
    "default-src 'self'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; img-src 'self' data:; script-src 'self'; connect-src 'self'");
  next();
});

// Every state-changing API call must be JSON. A cross-site form post can't send that,
// which together with SameSite cookies blocks CSRF.
app.use('/api', (req, res, next) => {
  if (req.method !== 'GET' && !req.is('application/json')) return res.status(415).json({ error: 'ต้องส่งข้อมูลแบบ JSON' });
  res.setHeader('Cache-Control', 'no-store');
  next();
});

const nowIso = () => new Date().toISOString();
const clientIp = req => req.ip || '';

// ---------- student auth ----------
app.post('/api/login', (req, res) => {
  const id = String(req.body.studentId || '').trim();
  const pin = String(req.body.pin || '').trim();
  const key = `s:${id}`;
  if (auth.isLocked(key) || auth.isLocked(`ip:${clientIp(req)}`)) return res.status(429).json({ error: 'พยายามเข้าสู่ระบบผิดหลายครั้ง กรุณารอ 15 นาที' });
  const st = db.prepare('SELECT * FROM students WHERE id = ?').get(id);
  if (!st || !auth.verifyPin(pin, st.pin_hash)) {
    auth.recordFail(key); auth.recordFail(`ip:${clientIp(req)}`);
    return res.status(401).json({ error: 'รหัสนักศึกษาหรือ PIN ไม่ถูกต้อง' });
  }
  auth.clearFails(key);
  auth.setSession(res, { role: 'student', sub: st.id });
  res.json({ ok: true, student: { id: st.id, name: st.name } });
});

app.post('/api/logout', (req, res) => { auth.clearSession(res); res.json({ ok: true }); });

app.get('/api/me', auth.requireStudent, (req, res) => {
  const st = db.prepare('SELECT id, name, section FROM students WHERE id = ?').get(req.studentId);
  if (!st) { auth.clearSession(res); return res.status(401).json({ error: 'ไม่พบบัญชี' }); }
  const micro = db.prepare(`SELECT unit_id, COUNT(*) n, MAX(retrieval_score) best, MAX(apply_pass) applyPass
    FROM micro_attempts WHERE student_id = ? GROUP BY unit_id`).all(st.id);
  const rp = db.prepare(`SELECT session_id, scenario_id, c1,c2,c3,c4,c5,total,penalties,ka_missed,created_at
    FROM rp_results WHERE student_id = ? ORDER BY created_at DESC`).all(st.id);
  const open = db.prepare(`SELECT s.id, s.scenario_id FROM rp_sessions s
    LEFT JOIN rp_results r ON r.session_id = s.id WHERE s.student_id = ? AND r.session_id IS NULL
    ORDER BY s.started_at DESC LIMIT 1`).get(st.id);
  res.json({ student: st, micro, rp, openSession: open || null });
});

// ---------- micro units ----------
app.get('/api/units', auth.requireStudent, (req, res) => {
  res.json(U.units.map(u => ({ id: u.id, week: u.week, title: u.title, ka: u.ka })));
});

app.get('/api/units/:id', auth.requireStudent, (req, res) => {
  const u = U.byId[req.params.id];
  if (!u) return res.status(404).json({ error: 'ไม่พบ unit' });
  res.json(U.publicUnit(u, req.studentId));
});

app.post('/api/units/:id/submit', auth.requireStudent, (req, res) => {
  const u = U.byId[req.params.id];
  if (!u) return res.status(404).json({ error: 'ไม่พบ unit' });
  const answers = req.body.answers;
  if (!Array.isArray(answers) || answers.length !== u.questions.length ||
      !answers.every((a, i) => Number.isInteger(a) && a >= 0 && a < u.questions[i].options.length)) {
    return res.status(400).json({ error: 'ต้องตอบให้ครบทุกข้อ' });
  }
  const g = U.gradeUnit(u, answers);
  db.prepare(`INSERT INTO micro_attempts (student_id, unit_id, retrieval_score, retrieval_max, apply_pass, answers_json, ip, user_agent)
    VALUES (?,?,?,?,?,?,?,?)`).run(req.studentId, u.id, g.retrieval, g.retrievalMax, g.applyPass,
    JSON.stringify(answers), clientIp(req), String(req.headers['user-agent'] || '').slice(0, 200));
  res.json(g);
});

// ---------- role play ----------
app.get('/api/scenarios', auth.requireStudent, (req, res) => {
  res.json(Object.values(S.scenarios).map(s => ({ id: s.id, title: s.title, level: s.level, rounds: s.rounds.length })));
});

function choicesOf(sessionId) {
  return db.prepare('SELECT option_id FROM rp_steps WHERE session_id = ? ORDER BY round_index').all(sessionId).map(r => r.option_id);
}
function resultRow(sessionId) {
  return db.prepare('SELECT * FROM rp_results WHERE session_id = ?').get(sessionId);
}

app.post('/api/rp/start', auth.requireStudent, (req, res) => {
  const sc = S.scenarios[req.body.scenarioId];
  if (!sc) return res.status(404).json({ error: 'ไม่พบ scenario' });
  const id = crypto.randomUUID();
  db.prepare('INSERT INTO rp_sessions (id, student_id, scenario_id) VALUES (?,?,?)').run(id, req.studentId, sc.id);
  res.json({ sessionId: id, scenario: { id: sc.id, title: sc.title, role: sc.role, level: sc.level, briefing: sc.briefing }, round: S.publicRound(sc, id, 0, []) });
});

function loadSession(req, res) {
  const s = db.prepare('SELECT * FROM rp_sessions WHERE id = ?').get(req.params.sid);
  if (!s || s.student_id !== req.studentId) { res.status(404).json({ error: 'ไม่พบ session' }); return null; }
  return s;
}

app.get('/api/rp/:sid', auth.requireStudent, (req, res) => {
  const s = loadSession(req, res); if (!s) return;
  const sc = S.scenarios[s.scenario_id];
  const choices = choicesOf(s.id);
  const scenario = { id: sc.id, title: sc.title, role: sc.role, level: sc.level, briefing: sc.briefing };
  if (choices.length >= sc.rounds.length) return res.json({ sessionId: s.id, scenario, done: true, result: S.score(sc, choices) });
  res.json({ sessionId: s.id, scenario, done: false, round: S.publicRound(sc, s.id, choices.length, choices) });
});

app.post('/api/rp/:sid/choose', auth.requireStudent, (req, res) => {
  const s = loadSession(req, res); if (!s) return;
  const sc = S.scenarios[s.scenario_id];
  const choices = choicesOf(s.id);
  const r = Number(req.body.round);
  if (choices.length >= sc.rounds.length) return res.status(409).json({ error: 'session นี้จบแล้ว' });
  if (r !== choices.length) return res.status(409).json({ error: 'ตอบรอบนี้ไปแล้ว เปลี่ยนคำตอบไม่ได้' });
  const opt = sc.rounds[r].options.find(o => o.id === req.body.optionId);
  if (!opt) return res.status(400).json({ error: 'ตัวเลือกไม่ถูกต้อง' });

  const tx = db.transaction(() => {
    db.prepare('INSERT INTO rp_steps (session_id, round_index, option_id) VALUES (?,?,?)').run(s.id, r, opt.id);
    const all = [...choices, opt.id];
    if (all.length === sc.rounds.length) {
      const sco = S.score(sc, all);
      db.prepare(`INSERT INTO rp_results (session_id, student_id, scenario_id, c1,c2,c3,c4,c5,total,penalties,ka_missed)
        VALUES (?,?,?,?,?,?,?,?,?,?,?)`).run(s.id, s.student_id, sc.id, sco.c1, sco.c2, sco.c3, sco.c4, sco.c5, sco.total,
        sco.penalties.join('; ') || '-', sco.kaMissed);
      return { done: true, reaction: S.reactionFor(sc, r, opt.id), result: sco };
    }
    return { done: false, reaction: S.reactionFor(sc, r, opt.id), round: S.publicRound(sc, s.id, all.length, all) };
  });
  try { res.json(tx()); }
  catch (e) {
    if (String(e.message).includes('UNIQUE')) return res.status(409).json({ error: 'ตอบรอบนี้ไปแล้ว เปลี่ยนคำตอบไม่ได้' });
    throw e;
  }
});

// ---------- admin ----------
app.post('/api/admin/login', (req, res) => {
  const key = `admin:${clientIp(req)}`;
  if (auth.isLocked(key)) return res.status(429).json({ error: 'ลองใหม่ใน 15 นาที' });
  if (!auth.checkAdminPassword(req.body.password)) { auth.recordFail(key); return res.status(401).json({ error: 'รหัสผ่านไม่ถูกต้อง' }); }
  auth.clearFails(key);
  auth.setSession(res, { role: 'admin', sub: 'admin' });
  res.json({ ok: true });
});

// Body: { csv: "studentId,name,section\n..." }. New students get a PIN, returned once.
app.post('/api/admin/students', auth.requireAdmin, (req, res) => {
  const lines = String(req.body.csv || '').split(/\r?\n/).map(l => l.trim()).filter(Boolean);
  const created = [], skipped = [];
  const ins = db.prepare('INSERT INTO students (id, name, section, pin_hash) VALUES (?,?,?,?)');
  const tx = db.transaction(() => {
    for (const line of lines) {
      const [id, name = '', section = ''] = line.split(',').map(x => x.trim());
      if (!id || !/^[A-Za-z0-9_-]{3,20}$/.test(id) || /^(รหัส|student|id)$/i.test(id)) continue;
      if (db.prepare('SELECT 1 FROM students WHERE id = ?').get(id)) { skipped.push(id); continue; }
      const pin = auth.newPin();
      ins.run(id, name, section, auth.hashPin(pin));
      created.push({ id, name, section, pin });
    }
  });
  tx();
  res.json({ created, skipped });
});

app.post('/api/admin/students/:id/reset-pin', auth.requireAdmin, (req, res) => {
  const st = db.prepare('SELECT id FROM students WHERE id = ?').get(req.params.id);
  if (!st) return res.status(404).json({ error: 'ไม่พบนักศึกษา' });
  const pin = auth.newPin();
  db.prepare('UPDATE students SET pin_hash = ? WHERE id = ?').run(auth.hashPin(pin), st.id);
  auth.clearFails(`s:${st.id}`);
  res.json({ id: st.id, pin });
});

app.get('/api/admin/summary', auth.requireAdmin, (req, res) => {
  const students = db.prepare(`SELECT s.id, s.name, s.section,
      (SELECT COUNT(*) FROM micro_attempts m WHERE m.student_id = s.id) microN,
      (SELECT COUNT(DISTINCT unit_id) FROM micro_attempts m WHERE m.student_id = s.id) unitsDone,
      (SELECT COUNT(*) FROM rp_results r WHERE r.student_id = s.id) rpN,
      (SELECT MAX(total) FROM rp_results r WHERE r.student_id = s.id) rpBest,
      (SELECT total FROM rp_results r WHERE r.student_id = s.id ORDER BY created_at ASC LIMIT 1) rpFirst
    FROM students s ORDER BY s.section, s.id`).all();
  const units = U.units.map(u => {
    const r = db.prepare(`SELECT COUNT(*) n, AVG(retrieval_score) avg, AVG(apply_pass) pass
      FROM micro_attempts WHERE unit_id = ?`).get(u.id);
    return { id: u.id, title: u.title, n: r.n, avg: r.avg, pass: r.pass };
  });
  const criteria = db.prepare('SELECT COUNT(*) n, AVG(c1) c1, AVG(c2) c2, AVG(c3) c3, AVG(c4) c4, AVG(c5) c5, AVG(total) total FROM rp_results').get();
  const ka = db.prepare(`SELECT ka_missed ka, COUNT(*) n FROM rp_results WHERE ka_missed <> '-' GROUP BY ka_missed ORDER BY n DESC`).all();
  res.json({ students, units, criteria, ka });
});

function csvCell(v) {
  const s = v === null || v === undefined ? '' : String(v);
  const safe = /^[=+\-@]/.test(s) ? `'${s}` : s; // block spreadsheet formula injection
  return /[",\n]/.test(safe) ? `"${safe.replace(/"/g, '""')}"` : safe;
}
function sendCsv(res, name, rows, header) {
  res.setHeader('Content-Type', 'text/csv; charset=utf-8');
  res.setHeader('Content-Disposition', `attachment; filename="${name}"`);
  res.send('﻿' + [header, ...rows.map(r => header.map(h => csvCell(r[h])))].map(r => r.join(',')).join('\n'));
}

app.get('/api/admin/export/micro.csv', auth.requireAdmin, (req, res) => {
  const rows = db.prepare('SELECT id, created_at, student_id, unit_id, retrieval_score, retrieval_max, apply_pass FROM micro_attempts ORDER BY id').all();
  sendCsv(res, 'micro_attempts.csv', rows, ['id', 'created_at', 'student_id', 'unit_id', 'retrieval_score', 'retrieval_max', 'apply_pass']);
});
app.get('/api/admin/export/roleplay.csv', auth.requireAdmin, (req, res) => {
  const rows = db.prepare('SELECT created_at, student_id, scenario_id, c1,c2,c3,c4,c5,total,penalties,ka_missed, session_id FROM rp_results ORDER BY created_at').all();
  sendCsv(res, 'roleplay_results.csv', rows, ['created_at', 'student_id', 'scenario_id', 'c1', 'c2', 'c3', 'c4', 'c5', 'total', 'penalties', 'ka_missed', 'session_id']);
});
app.get('/api/admin/export/students.csv', auth.requireAdmin, (req, res) => {
  const rows = db.prepare('SELECT id, name, section, created_at FROM students ORDER BY section, id').all();
  sendCsv(res, 'students.csv', rows, ['id', 'name', 'section', 'created_at']);
});

app.get('/healthz', (req, res) => res.json({ ok: true, time: nowIso() }));

app.use(express.static(path.join(__dirname, 'public'), { extensions: ['html'] }));

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: 'เกิดข้อผิดพลาดในระบบ' });
});

const PORT = process.env.PORT || 3000;
if (require.main === module) app.listen(PORT, () => console.log(`PM Sim Coach on :${PORT}`));
module.exports = app;
