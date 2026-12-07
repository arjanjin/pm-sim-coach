const $app = document.getElementById('app');
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const fmt = (v, d = 1) => (v === null || v === undefined) ? '-' : Number(v).toFixed(d);
const pct = v => (v === null || v === undefined) ? '-' : `${(v * 100).toFixed(0)}%`;

async function api(path, body) {
  const opt = body === undefined ? {} : { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) };
  const r = await fetch(path, { credentials: 'same-origin', ...opt });
  const data = await r.json().catch(() => ({}));
  if (!r.ok) { const e = new Error(data.error || `ผิดพลาด (${r.status})`); e.status = r.status; throw e; }
  return data;
}

function login() {
  $app.innerHTML = `<div class="card"><h1>เข้าสู่ระบบอาจารย์</h1>
    <form id="f"><label for="pw">รหัสผ่านผู้ดูแล</label><input id="pw" type="password" autocomplete="current-password" required>
    <p class="err" id="err"></p><button class="primary">เข้าสู่ระบบ</button></form></div>`;
  document.getElementById('f').onsubmit = async e => {
    e.preventDefault();
    try { await api('/api/admin/login', { password: document.getElementById('pw').value }); dash(); }
    catch (x) { document.getElementById('err').textContent = x.message; }
  };
}

function downloadCsv(name, rows) {
  const csv = '﻿' + rows.map(r => r.map(c => /[",\n]/.test(String(c)) ? `"${String(c).replace(/"/g, '""')}"` : c).join(',')).join('\n');
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv' }));
  a.download = name; a.click();
}

async function dash() {
  let d;
  try { d = await api('/api/admin/summary'); } catch (x) { if (x.status === 401) return login(); throw x; }
  const c = d.criteria;
  $app.innerHTML = `
  <h1>ภาพรวมชั้นเรียน</h1>
  <div class="kpi">
    <div>นักศึกษา<b>${d.students.length}</b></div>
    <div>Role play ที่ส่ง<b>${c.n}</b></div>
    <div>คะแนน role play เฉลี่ย<b>${fmt(c.total)}/60</b></div>
    <div>Micro ที่ส่งทั้งหมด<b>${d.units.reduce((a, u) => a + u.n, 0)}</b></div>
  </div>
  <h2>Role play รายเกณฑ์ (เฉลี่ย /12)</h2>
  <div class="card"><table><tr><th>C1 ข้อมูล</th><th>C2 กระบวนการ</th><th>C3 สื่อสาร</th><th>C4 ทางเลือก</th><th>C5 Safety</th></tr>
    <tr><td>${fmt(c.c1)}</td><td>${fmt(c.c2)}</td><td>${fmt(c.c3)}</td><td>${fmt(c.c4)}</td><td>${fmt(c.c5)}</td></tr></table>
    <h3>KA ที่ทั้งชั้นพลาดมากที่สุด</h3>
    ${d.ka.length ? `<table>${d.ka.map(k => `<tr><td>${esc(k.ka)}</td><td>${k.n} ครั้ง</td></tr>`).join('')}</table>` : '<p class="muted small">ยังไม่มีข้อมูล</p>'}
  </div>
  <h2>Micro unit</h2>
  <div class="card"><table><tr><th>Unit</th><th>ครั้ง</th><th>Retrieval เฉลี่ย /3</th><th>ผ่าน Apply</th></tr>
    ${d.units.map(u => `<tr><td>${u.id}</td><td>${u.n}</td><td>${fmt(u.avg, 2)}</td><td>${pct(u.pass)}</td></tr>`).join('')}</table></div>
  <h2>รายนักศึกษา</h2>
  <div class="card" style="overflow-x:auto"><table><tr><th>รหัส</th><th>ชื่อ</th><th>Sec</th><th>Unit ที่ทำ</th><th>Micro (ครั้ง)</th><th>RP (ครั้ง)</th><th>RP ครั้งแรก</th><th>RP สูงสุด</th><th></th></tr>
    ${d.students.map(s => `<tr><td>${esc(s.id)}</td><td>${esc(s.name)}</td><td>${esc(s.section)}</td><td>${s.unitsDone}/14</td><td>${s.microN}</td><td>${s.rpN}</td><td>${s.rpFirst ?? '-'}</td><td>${s.rpBest ?? '-'}</td>
      <td><button data-reset="${esc(s.id)}" class="small">รีเซ็ต PIN</button></td></tr>`).join('')}</table></div>
  <h2>ดาวน์โหลด CSV</h2>
  <div class="row"><a class="btn" href="/api/admin/export/roleplay.csv">ผล role play</a><a class="btn" href="/api/admin/export/micro.csv">ผล micro</a><a class="btn" href="/api/admin/export/students.csv">รายชื่อ</a></div>
  <h2>เพิ่มนักศึกษา</h2>
  <div class="card"><p class="small muted">วางทีละบรรทัด: <code>รหัส,ชื่อ,section</code> ระบบจะสร้าง PIN 6 หลักให้คนใหม่ และแสดง PIN เพียงครั้งเดียว ให้ดาวน์โหลดเก็บไว้ทันที</p>
    <textarea id="csv" rows="6" placeholder="65010001,สมชาย ใจดี,54"></textarea>
    <p><button class="primary" id="add">เพิ่มและสร้าง PIN</button></p><div id="pins"></div></div>`;
  document.getElementById('add').onclick = async () => {
    const r = await api('/api/admin/students', { csv: document.getElementById('csv').value });
    const rows = [['รหัส', 'ชื่อ', 'section', 'PIN'], ...r.created.map(x => [x.id, x.name, x.section, x.pin])];
    document.getElementById('pins').innerHTML = `<p>สร้างใหม่ ${r.created.length} คน · ข้าม (มีอยู่แล้ว) ${r.skipped.length} คน</p>
      ${r.created.length ? `<button class="primary" id="dl">ดาวน์โหลด PIN (CSV)</button>` : ''}`;
    if (r.created.length) { document.getElementById('dl').onclick = () => downloadCsv('pins.csv', rows); downloadCsv('pins.csv', rows); }
  };
  $app.querySelectorAll('[data-reset]').forEach(b => b.onclick = async () => {
    if (!confirm(`รีเซ็ต PIN ของ ${b.dataset.reset}?`)) return;
    const r = await api(`/api/admin/students/${encodeURIComponent(b.dataset.reset)}/reset-pin`, {});
    alert(`PIN ใหม่ของ ${r.id}: ${r.pin}\nแจ้งนักศึกษาโดยตรง ระบบจะไม่แสดง PIN นี้อีก`);
  });
}

dash().catch(x => { $app.innerHTML = `<p class="err">${esc(x.message)}</p>`; });
