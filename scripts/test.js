// End-to-end tests, including tampering attempts. Run: npm test
const assert = require('assert');
const fs = require('fs');
const os = require('os');
const path = require('path');

process.env.DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), 'pmsim-test-'));
process.env.ADMIN_PASSWORD = 'admin-test-pw';
process.env.SESSION_SECRET = 'test-secret';
const app = require('../server');
const db = require('../db');
const S = require('../content/scenarios');
const U = require('../content/units');

let server, base;
function client() {
  let cookie = '';
  return async (method, p, body) => {
    const r = await fetch(base + p, {
      method, headers: { ...(body !== undefined ? { 'Content-Type': 'application/json' } : {}), ...(cookie ? { Cookie: cookie } : {}) },
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });
    const sc = r.headers.get('set-cookie'); if (sc) { const kv = sc.split(';')[0]; const jar = Object.fromEntries((cookie ? cookie.split('; ') : []).map(c => [c.split('=')[0], c])); jar[kv.split('=')[0]] = kv; cookie = Object.values(jar).join('; '); }
    const text = await r.text(); let data; try { data = JSON.parse(text); } catch { data = text; }
    return { status: r.status, data };
  };
}
let passed = 0;
async function t(name, fn) { await fn(); passed++; console.log('  ✓', name); }

(async () => {
  server = app.listen(0); base = `http://127.0.0.1:${server.address().port}`;
  const admin = client(), a = client(), b = client(), anon = client();

  await t('content: every scenario has one best option per round and the best path sums to 12 per criterion', () => {
    assert.strictEqual(Object.keys(S.scenarios).length, 5);
    const allIds = new Set();
    for (const sc of Object.values(S.scenarios)) {
      sc.rounds.forEach((r, i) => {
        assert.strictEqual(r.options.filter(o => o.best).length, 1, `${sc.id} round ${i + 1}`);
        r.options.forEach(o => { assert.ok(!allIds.has(o.id), `duplicate ${o.id}`); allIds.add(o.id); assert.ok(o.reaction, o.id); if (!o.best) assert.ok(o.ka, `${o.id} needs ka`); });
      });
      const s = S.score(sc, sc.rounds.map(r => r.options.find(o => o.best).id));
      assert.deepStrictEqual([s.c1, s.c2, s.c3, s.c4, s.c5, s.total], [12, 12, 12, 12, 12, 60], sc.id);
      for (const r of sc.rounds) for (const o of r.options) if (!o.best) {
        const choices = sc.rounds.map(rr => rr === r ? o.id : rr.options.find(b => b.best).id);
        assert.ok(S.score(sc, choices).total < 60, `${o.id} should score below best`);
      }
    }
    for (const u of U.units) { assert.strictEqual(u.questions.length, 4, u.id); u.questions.forEach(q => assert.ok(q.answer < q.options.length, u.id)); }
  });

  await t('answers are not guessable by length: options balanced, correct rarely the longest', () => {
    let items = 0, longest = 0;
    const check = (label, texts, correct) => {
      items++;
      const L = texts.map(x => [...x].length);
      if (L[correct] === Math.max(...L) && L.filter(v => v === L[correct]).length === 1) longest++;
      if (Math.min(...L) >= 20) assert.ok(Math.max(...L) / Math.min(...L) <= 1.6, `${label} lengths ${L}`);
    };
    for (const sc of Object.values(S.scenarios)) sc.rounds.forEach((r, i) =>
      check(`${sc.id} R${i + 1}`, r.options.map(o => o.text), r.options.findIndex(o => o.best)));
    for (const u of U.units) u.questions.forEach((q, i) => check(`${u.id} Q${i + 1}`, q.options, q.answer));
    assert.ok(longest / items <= 0.3, `correct option is the longest in ${longest}/${items}`);
  });

  await t('micro options are shuffled per student', () => {
    const a1 = U.publicUnit(U.byId['W5-1'], '65010001').questions.map(q => q.options.map(o => o.i).join(''));
    const a2 = U.publicUnit(U.byId['W5-1'], '65010002').questions.map(q => q.options.map(o => o.i).join(''));
    assert.notDeepStrictEqual(a1, a2);
    assert.ok(a1.some(x => x[0] !== '0'));
  });

  await t('admin login rejects wrong password, accepts right one', async () => {
    assert.strictEqual((await admin('POST', '/api/admin/login', { password: 'x' })).status, 401);
    assert.strictEqual((await admin('POST', '/api/admin/login', { password: 'admin-test-pw' })).status, 200);
  });

  let pins;
  await t('admin creates students with PINs; duplicates skipped', async () => {
    const r = await admin('POST', '/api/admin/students', { csv: 'รหัส,ชื่อ,sec\n65010001,สมชาย,54\n65010002,สมหญิง,54\n65010001,ซ้ำ,54' });
    assert.strictEqual(r.data.created.length, 2); assert.deepStrictEqual(r.data.skipped, ['65010001']);
    pins = Object.fromEntries(r.data.created.map(x => [x.id, x.pin]));
    assert.ok(/^\d{6}$/.test(pins['65010001']));
  });

  await t('student cannot reach admin API', async () => {
    await a('POST', '/api/login', { studentId: '65010001', pin: pins['65010001'] });
    assert.strictEqual((await a('GET', '/api/admin/summary')).status, 401);
  });

  await t('wrong PIN rejected; lockout after 5 failures', async () => {
    const c = client();
    for (let i = 0; i < 5; i++) assert.strictEqual((await c('POST', '/api/login', { studentId: '65010002', pin: '000000' })).status, 401);
    assert.strictEqual((await c('POST', '/api/login', { studentId: '65010002', pin: pins['65010002'] })).status, 429);
  });

  await t('unauthenticated requests are refused', async () => {
    assert.strictEqual((await anon('GET', '/api/units/W5-1')).status, 401);
  });

  await t('forged cookie is refused', async () => {
    const fake = Buffer.from(JSON.stringify({ role: 'admin', sub: 'admin', exp: Date.now() + 1e6 })).toString('base64url') + '.abc';
    const r = await fetch(base + '/api/admin/summary', { headers: { Cookie: `pmsim_admin=${fake}` } });
    assert.strictEqual(r.status, 401);
  });

  await t('unit sent to browser has no answers or explanations', async () => {
    const r = await a('GET', '/api/units/W5-1');
    const s = JSON.stringify(r.data);
    assert.ok(!s.includes('"answer"') && !s.includes('"explain"'));
  });

  await t('micro grading happens on server; client-sent score is ignored', async () => {
    const u = U.byId['W5-1'];
    const r = await a('POST', '/api/units/W5-1/submit', { answers: u.questions.map(q => q.answer), retrieval: 0, applyPass: 0 });
    assert.strictEqual(r.data.retrieval, 3); assert.strictEqual(r.data.applyPass, 1);
    const bad = await a('POST', '/api/units/W5-1/submit', { answers: [0, 0] });
    assert.strictEqual(bad.status, 400);
    const bad2 = await a('POST', '/api/units/W5-1/submit', { answers: [9, 0, 0, 0] });
    assert.strictEqual(bad2.status, 400);
  });

  await t('non-JSON POST (CSRF-style form) is refused', async () => {
    const r = await fetch(base + '/api/units/W5-1/submit', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: 'answers=1' });
    assert.strictEqual(r.status, 415);
  });

  let sid;
  await t('role play: options are shuffled and carry no points', async () => {
    const r = await a('POST', '/api/rp/start', { scenarioId: 'S5-HIPPS' });
    sid = r.data.sessionId;
    const s = JSON.stringify(r.data.round);
    assert.ok(!s.includes('pts') && !s.includes('best') && !s.includes('penalty'));
  });

  await t('role play: cannot answer a round twice, skip ahead, or use a fake option', async () => {
    const sc = S.scenarios['S5-HIPPS'];
    const r0 = await a('POST', `/api/rp/${sid}/choose`, { round: 0, optionId: 'h1c' });
    assert.strictEqual(r0.status, 200);
    assert.strictEqual((await a('POST', `/api/rp/${sid}/choose`, { round: 0, optionId: 'h1a' })).status, 409);
    assert.strictEqual((await a('POST', `/api/rp/${sid}/choose`, { round: 3, optionId: 'h4a' })).status, 409);
    assert.strictEqual((await a('POST', `/api/rp/${sid}/choose`, { round: 1, optionId: 'h1a' })).status, 400);
    for (let r = 1; r < sc.rounds.length; r++) {
      const best = sc.rounds[r].options.find(o => o.best).id;
      assert.strictEqual((await a('POST', `/api/rp/${sid}/choose`, { round: r, optionId: best })).status, 200);
    }
    const st = await a('GET', `/api/rp/${sid}`);
    assert.strictEqual(st.data.done, true);
    assert.strictEqual(st.data.result.c1, 10); // lost 2 in round 1
    assert.strictEqual((await a('POST', `/api/rp/${sid}/choose`, { round: 6, optionId: 'h6a' })).status, 409);
  });

  await t('another student cannot see or play someone else\'s session', async () => {
    await b('POST', '/api/login', { studentId: '65010002', pin: pins['65010002'] }).catch(() => {});
    // b is locked out from earlier test via its own key; reset via admin then log in
    const rp = await admin('POST', '/api/admin/students/65010002/reset-pin', {});
    await b('POST', '/api/login', { studentId: '65010002', pin: rp.data.pin });
    assert.strictEqual((await b('GET', `/api/rp/${sid}`)).status, 404);
    assert.strictEqual((await b('POST', `/api/rp/${sid}/choose`, { round: 0, optionId: 'h1a' })).status, 404);
  });

  await t('penalties: safety shortcut zeroes C5; evasion twice costs C4', () => {
    const sc = S.scenarios['S5-HIPPS'];
    const s = S.score(sc, ['h1a', 'h2a', 'h3b', 'h4c', 'h5d', 'h6a']);
    assert.strictEqual(s.c5, 0);
    assert.ok(s.penalties.some(p => p.startsWith('C4')));
  });

  await t('results are append-only at the database level', () => {
    assert.throws(() => db.prepare('UPDATE rp_results SET total = 60').run(), /append-only/);
    assert.throws(() => db.prepare('DELETE FROM micro_attempts').run(), /append-only/);
    assert.throws(() => db.prepare('UPDATE rp_steps SET option_id = ?').run('r1a'), /append-only/);
  });

  await t('admin summary and CSV export work; CSV blocks formula injection', async () => {
    const s = await admin('GET', '/api/admin/summary');
    assert.strictEqual(s.data.students.length, 2);
    await admin('POST', '/api/admin/students', { csv: '65010003,=HYPERLINK("x"),54' });
    const csv = await admin('GET', '/api/admin/export/students.csv');
    assert.ok(String(csv.data).includes("'=HYPERLINK"));
  });

  server.close();
  console.log(`\n${passed} tests passed`);
})().catch(e => { console.error(e); server && server.close(); process.exit(1); });
