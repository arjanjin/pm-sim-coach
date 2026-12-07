// Student SPA. All grading happens on the server; this file never sees answers or points.
const $app = document.getElementById('app');
const $who = document.getElementById('who');
let me = null;

const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const CRIT = [['c1', 'C1 ข้อมูลและตัวเลข'], ['c2', 'C2 กระบวนการ PM'], ['c3', 'C3 Stakeholder/สื่อสาร'], ['c4', 'C4 ทางเลือก/Trade-off'], ['c5', 'C5 Safety/จรรยาบรรณ']];

async function api(path, body) {
  const opt = body === undefined ? {} : { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) };
  const r = await fetch(path, { credentials: 'same-origin', ...opt });
  const data = await r.json().catch(() => ({}));
  if (r.status === 401 && !path.endsWith('/login')) { me = null; location.hash = '#/login'; throw new Error(data.error || 'กรุณาเข้าสู่ระบบ'); }
  if (!r.ok) throw new Error(data.error || `ผิดพลาด (${r.status})`);
  return data;
}

function setWho() {
  if (!me) { $who.innerHTML = ''; return; }
  $who.innerHTML = `${esc(me.student.id)} <button class="link" id="logout">ออกจากระบบ</button>`;
  document.getElementById('logout').onclick = async () => { await api('/api/logout', {}); me = null; location.hash = '#/login'; };
}

// ---------- views ----------
function viewLogin() {
  $app.innerHTML = `
  <div class="card">
    <h1>เข้าสู่ระบบ</h1>
    <p class="muted small">ใช้รหัสนักศึกษาและ PIN 6 หลักที่ได้รับจากอาจารย์</p>
    <form id="f">
      <label for="sid">รหัสนักศึกษา</label><input id="sid" type="text" inputmode="numeric" autocomplete="username" required>
      <label for="pin">PIN</label><input id="pin" type="password" inputmode="numeric" autocomplete="current-password" maxlength="6" required>
      <p class="err" id="err"></p>
      <button class="primary" type="submit">เข้าสู่ระบบ</button>
    </form>
  </div>
  <p class="muted small center">01068018 การบริหารโครงการทางวิศวกรรมการวัดคุม · สจล.</p>`;
  document.getElementById('f').onsubmit = async e => {
    e.preventDefault();
    const err = document.getElementById('err'); err.textContent = '';
    try {
      await api('/api/login', { studentId: document.getElementById('sid').value.trim(), pin: document.getElementById('pin').value.trim() });
      await loadMe(); location.hash = '#/';
    } catch (x) { err.textContent = x.message; }
  };
}

async function loadMe() { me = await api('/api/me'); setWho(); }

async function viewHome() {
  await loadMe();
  const units = await api('/api/units');
  const scen = await api('/api/scenarios');
  const done = Object.fromEntries(me.micro.map(m => [m.unit_id, m]));
  const weeks = {};
  units.forEach(u => (weeks[u.week] ||= []).push(u));
  const unitsHtml = Object.entries(weeks).map(([w, us]) => `
    <div class="week"><h3>สัปดาห์ ${w}</h3>${us.map(u => {
      const d = done[u.id];
      const badge = d ? `<span class="badge ${d.applyPass ? 'ok' : 'warn'}">ดีที่สุด ${d.best}/3 · ${d.applyPass ? 'Apply ผ่าน' : 'Apply ยังไม่ผ่าน'}</span>` : '<span class="badge">ยังไม่ทำ</span>';
      return `<a class="unit-row" href="#/unit/${u.id}"><span><b>${u.id}</b> ${esc(u.title)}</span>${badge}</a>`;
    }).join('')}</div>`).join('');
  const rpHist = me.rp.length ? `<table><tr><th>วันที่</th><th>Scenario</th><th>คะแนน</th></tr>${me.rp.map(r =>
    `<tr><td>${new Date(r.created_at).toLocaleDateString('th-TH')}</td><td>${esc(r.scenario_id)}</td><td><a href="#/rp/${r.session_id}">${r.total}/60</a></td></tr>`).join('')}</table>` : '<p class="muted small">ยังไม่มีผล role play</p>';
  $app.innerHTML = `
    <h1>สวัสดี ${esc(me.student.name || me.student.id)}</h1>
    <div class="card accent"><b>วงจรแนะนำ:</b> ทำ micro unit ของสัปดาห์ → เล่น role play → ทำ unit ที่ระบบแนะนำเพื่อซ่อมจุดอ่อน</div>
    <h2>Role play</h2>
    <div class="card">
      ${me.openSession ? `<p>มี session ที่ยังเล่นไม่จบ</p><a class="btn primary" href="#/rp/${me.openSession.id}">เล่นต่อ</a>` : ''}
      ${scen.map(s => `<p><b>${esc(s.title)}</b><br><span class="muted small">ระดับ ${s.level} · ${s.rounds} รอบการตัดสินใจ</span></p>
        <button class="primary" data-start="${s.id}">เริ่มเล่นใหม่</button>`).join('')}
      <h3>ผลที่ผ่านมา</h3>${rpHist}
    </div>
    <h2>Micro learning</h2>
    <div class="card">${unitsHtml}</div>`;
  $app.querySelectorAll('[data-start]').forEach(b => b.onclick = async () => {
    b.disabled = true;
    try { const s = await api('/api/rp/start', { scenarioId: b.dataset.start }); sessionStorage.setItem('brief-' + s.sessionId, '1'); location.hash = `#/rp/${s.sessionId}`; }
    catch (x) { alert(x.message); b.disabled = false; }
  });
}

async function viewUnit(id) {
  const u = await api(`/api/units/${encodeURIComponent(id)}`);
  $app.innerHTML = `
    <p class="progress"><a href="#/">← หน้าหลัก</a> · สัปดาห์ ${u.week} · ${esc(u.ka)}</p>
    <h1>${u.id} ${esc(u.title)}</h1>
    <div class="card accent"><b>สถานการณ์:</b> ${esc(u.hook)}</div>
    <div class="card"><h3>แก่นความรู้</h3>${u.core}</div>
    <div class="card"><h3>ตัวอย่างจากโครงการ Envision</h3>${u.example}</div>
    <h2>ทบทวนและประยุกต์</h2>
    <form id="qf">${u.questions.map(q => `
      <div class="q" id="q${q.index}">
        <div class="qtag">${q.kind === 'apply' ? 'Apply' : `Retrieval ${q.index + 1}`}</div>
        <p><b>${esc(q.q)}</b></p>
        ${q.options.map(o => `<label class="opt" id="q${q.index}o${o.i}"><input type="radio" name="q${q.index}" value="${o.i}"> <span>${esc(o.text)}</span></label>`).join('')}
        <div class="explain" hidden></div>
      </div>`).join('')}
      <p class="err" id="err"></p>
      <button class="primary" type="submit" id="sub">ส่งคำตอบ</button>
    </form>
    <div id="res"></div>`;
  document.getElementById('qf').onsubmit = async e => {
    e.preventDefault();
    const err = document.getElementById('err'); err.textContent = '';
    const answers = u.questions.map(q => { const c = document.querySelector(`input[name=q${q.index}]:checked`); return c ? Number(c.value) : null; });
    if (answers.some(a => a === null)) { err.textContent = 'ตอบให้ครบทุกข้อก่อนส่ง'; return; }
    const btn = document.getElementById('sub'); btn.disabled = true;
    try {
      const g = await api(`/api/units/${u.id}/submit`, { answers });
      g.feedback.forEach(f => {
        document.getElementById(`q${f.index}o${f.answer}`).classList.add('correct');
        if (!f.correct) document.getElementById(`q${f.index}o${f.given}`).classList.add('wrong');
        const ex = document.querySelector(`#q${f.index} .explain`); ex.hidden = false;
        ex.innerHTML = `<span class="${f.correct ? 'tag-ok' : 'tag-bad'}">${f.correct ? 'ถูก' : 'ยังไม่ถูก'}</span> ${esc(f.explain)}`;
      });
      document.querySelectorAll('#qf input').forEach(i => i.disabled = true);
      btn.hidden = true;
      const idx = UNIT_ORDER.indexOf(u.id);
      const next = UNIT_ORDER[idx + 1];
      document.getElementById('res').innerHTML = `<div class="card"><h3>ผลของคุณ</h3>
        <div class="kpi"><div>Retrieval<b>${g.retrieval}/${g.retrievalMax}</b></div><div>Apply<b>${g.applyPass ? 'ผ่าน' : 'ไม่ผ่าน'}</b></div></div>
        <p class="small muted">บันทึกผลแล้ว ทำซ้ำได้ ระบบเก็บทุกครั้งที่ทำ</p>
        <div class="row"><a class="btn" href="#/">หน้าหลัก</a>${next ? `<a class="btn primary" href="#/unit/${next}">ถัดไป: ${next}</a>` : ''}</div></div>`;
      document.getElementById('res').scrollIntoView({ behavior: 'smooth' });
    } catch (x) { err.textContent = x.message; btn.disabled = false; }
  };
}
const UNIT_ORDER = ['W1-1', 'W1-2', 'W2-1', 'W2-2', 'W3-1', 'W3-2', 'W4-1', 'W4-2', 'W5-1', 'W5-2', 'W6-1', 'W6-2', 'W7-1', 'W7-2'];

function briefingHtml(sc) {
  const b = sc.briefing, s = b.status;
  const spi = (s.EV / s.PV).toFixed(2), cpi = (s.EV / s.AC).toFixed(2);
  return `<div class="card accent"><h3>Briefing: ${esc(sc.title)}</h3>
    <p><b>บทของคุณ:</b> ${esc(sc.role)}<br><b>สัญญา:</b> ${esc(b.contract)}<br><b>Scope:</b> ${esc(b.scope)}</p>
    <table><tr><th>เดือน</th><th>PV</th><th>EV</th><th>AC</th><th>SPI</th><th>CPI</th></tr>
    <tr><td>${s.month}</td><td>${s.PV}</td><td>${s.EV}</td><td>${s.AC}</td><td>${spi}</td><td>${cpi}</td></tr></table>
    <p class="small muted">หน่วย: ล้านบาท · ${esc(b.mission)} · เลือกแล้วเปลี่ยนไม่ได้</p></div>`;
}

function roundHtml(r) {
  return `<div class="card">
    <p class="progress">รอบ ${r.index + 1} / ${r.total}</p>
    <p class="speaker">${esc(r.speaker)}</p>
    <p>${esc(r.text)}</p>
    <p><b>${esc(r.prompt)}</b></p>
    <div id="opts">${r.options.map(o => `<button class="choice" data-opt="${o.id}">${esc(o.text)}</button>`).join('')}</div>
  </div>`;
}

async function viewRp(sid) {
  const st = await api(`/api/rp/${encodeURIComponent(sid)}`);
  if (st.done) return renderDebrief(st.scenario, st.result);
  let showBrief = sessionStorage.getItem('brief-' + sid) === '1' || st.round.index === 0;
  const draw = (round, reaction) => {
    $app.innerHTML = `<p class="progress"><a href="#/">← หน้าหลัก</a></p>
      ${showBrief ? briefingHtml(st.scenario) : ''}
      ${reaction ? `<div class="reaction">${esc(reaction)}</div>` : ''}
      ${roundHtml(round)}<p class="err" id="err"></p>`;
    showBrief = false; sessionStorage.removeItem('brief-' + sid);
    $app.querySelectorAll('[data-opt]').forEach(b => b.onclick = async () => {
      if (!confirm('ยืนยันคำตอบนี้? เลือกแล้วเปลี่ยนไม่ได้')) return;
      $app.querySelectorAll('[data-opt]').forEach(x => x.disabled = true);
      try {
        const r = await api(`/api/rp/${sid}/choose`, { round: round.index, optionId: b.dataset.opt });
        if (r.done) { renderDebrief(st.scenario, r.result, r.reaction); }
        else { draw(r.round, r.reaction); window.scrollTo(0, 0); }
      } catch (x) { document.getElementById('err').textContent = x.message; $app.querySelectorAll('[data-opt]').forEach(y => y.disabled = false); }
    });
  };
  draw(st.round, null);
}

function renderDebrief(sc, res, lastReaction) {
  $app.innerHTML = `<p class="progress"><a href="#/">← หน้าหลัก</a></p>
    ${lastReaction ? `<div class="reaction">${esc(lastReaction)}</div>` : ''}
    <h1>Debrief: ${esc(sc.title)}</h1>
    <div class="card"><div class="big">${res.total}/60</div>
      ${CRIT.map(([k, label]) => `<div class="crit"><span>${label}</span><div class="bar"><span style="width:${(res[k] / 12) * 100}%"></span></div><b>${res[k]}/12</b></div>`).join('')}
      ${res.penalties.length ? `<p class="tag-bad small">หักคะแนนพิเศษ: ${res.penalties.map(esc).join(' · ')}</p>` : ''}
      <p class="small">Knowledge area ที่พลาดมากที่สุด: <b>${esc(res.kaMissed)}</b></p>
      ${res.recommend.length ? `<p>แนะนำให้ทำ: ${res.recommend.map(u => `<a class="btn" href="#/unit/${u}">${u}</a>`).join(' ')}</p>` : '<p class="tag-ok">ตัดสินใจได้ดีที่สุดทุกรอบ</p>'}
    </div>
    <h2>ทบทวนการตัดสินใจรายรอบ</h2>
    <div class="card">${res.rounds.map(r => `<div class="round-review">
      <p><b>รอบ ${r.round}: ${esc(r.prompt)}</b> ${r.isBest ? '<span class="tag-ok">ดีที่สุด</span>' : '<span class="tag-bad">ยังไม่ดีที่สุด</span>'}</p>
      <p class="small"><b>คุณเลือก:</b> ${esc(r.chosen)}</p>
      ${r.isBest ? '' : `<p class="small"><b>ทางที่ดีกว่า:</b> ${esc(r.best)}</p>`}
      <p class="small muted">${esc(r.lesson)}</p></div>`).join('')}</div>
    <p class="small muted">ผลนี้บันทึกในระบบแล้ว แก้ไขไม่ได้ · เล่นใหม่ได้จากหน้าหลัก</p>`;
  window.scrollTo(0, 0);
}

// ---------- router ----------
async function route() {
  const h = location.hash || '#/';
  try {
    if (h === '#/login') { setWho(); return viewLogin(); }
    if (!me) { try { await loadMe(); } catch { return; } }
    let m;
    if ((m = h.match(/^#\/unit\/([\w-]+)$/))) return await viewUnit(m[1]);
    if ((m = h.match(/^#\/rp\/([\w-]+)$/))) return await viewRp(m[1]);
    return await viewHome();
  } catch (x) {
    if (location.hash !== '#/login') $app.innerHTML = `<div class="card"><p class="err">${esc(x.message)}</p><a class="btn" href="#/">หน้าหลัก</a></div>`;
  }
}
window.addEventListener('hashchange', route);
route();

if ('serviceWorker' in navigator) navigator.serviceWorker.register('/sw.js').catch(() => {});
