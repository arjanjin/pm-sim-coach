// Micro units for 01068018. Answers stay on the server: the API strips `answer` and `explain`
// before sending questions to the browser. Each unit: 3 retrieval questions + 1 apply question.
// Numbers come from the same Envision scenarios used in the role play.

const units = [
  {
    id: 'W1-1', week: 1, title: 'Project Lifecycle งาน I&C และ Project Charter', ka: 'Integration',
    hook: 'โรงไฟฟ้า SPP อยากติดตั้งระบบ CEMS ทีมขายของ Envision รับปากลูกค้าไปแล้ว แต่ยังไม่มีใครรู้ว่าใครเป็น sponsor งบเท่าไร และ PM มีอำนาจตัดสินใจแค่ไหน',
    core: `<p><b>Lifecycle งาน I&amp;C:</b> FS → Conceptual → FEED → Detailed Design → EPC/EPC-M → Commissioning → O&amp;M</p>
<p><b>Project Charter</b> คือเอกสารที่<b>อนุมัติให้โครงการเริ่ม</b> ระบุ</p>
<ul><li>Sponsor และ PM พร้อมอำนาจของ PM</li><li>เป้าหมายและ business case</li><li>High-level scope, งบ และกำหนดการหลัก</li></ul>
<p>Charter <b>ไม่ใช่</b>แผนโครงการ แผนโครงการทำหลังจาก charter ได้รับอนุมัติ</p>`,
    example: '<p><b>S4-CEMS:</b> Sponsor = ผู้จัดการโรงไฟฟ้า, งบ 15 ล้าน, 7 เดือน, เป้าหมาย = ผ่าน RATA และส่งข้อมูลออนไลน์ตามข้อกำหนด, PM อนุมัติ change ได้ไม่เกิน 3% ของงบ</p>',
  },
  {
    id: 'W1-2', week: 1, title: 'Stakeholder Register และ Power/Interest Grid', ka: 'Stakeholder',
    hook: 'โครงการ HIPPS มีทั้งผู้จัดการโรงงาน Owner\'s Engineer ผู้ตรวจประเมินด้าน safety และหน่วยงานกำกับ ถ้าสื่อสารกับทุกคนแบบเดียวกัน จะมีคนรู้สึกถูกละเลย และมีคนที่ได้ข้อมูลมากเกินจำเป็น',
    core: `<p><b>ขั้นตอน:</b> ระบุ → วิเคราะห์ (Power × Interest) → วางกลยุทธ์</p>
<table><tr><th></th><th>Interest ต่ำ</th><th>Interest สูง</th></tr>
<tr><th>Power สูง</th><td>Keep satisfied</td><td>Manage closely</td></tr>
<tr><th>Power ต่ำ</th><td>Monitor</td><td>Keep informed</td></tr></table>`,
    example: '<p><b>S5-HIPPS:</b> ผู้จัดการโรงงาน = power สูง/interest สูง → manage closely · หน่วยงานกำกับ = power สูง/interest ปานกลาง → keep satisfied · ช่างเทคนิคกะ = power ต่ำ/interest สูง → keep informed</p>',
  },
  {
    id: 'W2-1', week: 2, title: 'WBS สำหรับงาน I&C', ka: 'Scope',
    hook: 'ทีม Water ต้องติดตั้ง RTU 40 สถานี ถ้าแตกงานเป็น "สัปดาห์ 1, สัปดาห์ 2" จะไม่มีใครรู้ว่าส่งมอบอะไรครบหรือยัง',
    core: `<ul><li>WBS แตกตาม <b>deliverable</b> ไม่ใช่ตามกิจกรรมหรือเวลา</li>
<li><b>100% rule:</b> ผลรวมของงานย่อยต้องเท่ากับงานแม่พอดี ไม่ขาด ไม่เกิน</li>
<li>ระดับล่างสุดคือ <b>work package</b> ที่ประมาณเวลาและต้นทุนได้</li>
<li><b>WBS dictionary</b> อธิบายขอบเขต เกณฑ์ยอมรับ และผู้รับผิดชอบ</li></ul>
<p>Deliverable ทั่วไปในงาน I&amp;C: instrument index, I/O list, loop diagram, cause &amp; effect, SRS, FAT procedure, as-built</p>`,
    example: '<p><b>S3-Water:</b> 1.0 Engineering (I/O list, communication design) · 2.0 RTU stations (40 ชุด) · 3.0 SCADA center · 4.0 Testing (FAT, SAT) · 5.0 Handover (as-built, training)</p>',
  },
  {
    id: 'W2-2', week: 2, title: 'CPM: Critical Path, Float, Crashing vs Fast-tracking', ka: 'Schedule',
    hook: 'HIPPS ช้ากว่าแผน ลูกค้าถามว่า "เร่งได้ไหม" ถ้าไม่รู้ว่างานไหนอยู่บน critical path การเร่งอาจไม่ช่วยอะไรเลย',
    core: `<ul><li><b>Forward pass</b> หา ES/EF, <b>backward pass</b> หา LS/LF</li>
<li><b>Total float</b> = LS − ES; งานที่ float = 0 อยู่บน <b>critical path</b></li>
<li><b>Crashing:</b> เพิ่มทรัพยากรให้งานบน critical path → <b>เสียเงินเพิ่ม</b></li>
<li><b>Fast-tracking:</b> ทำงานที่เคยต่อกันให้ขนานกัน → <b>เสี่ยง rework</b></li></ul>`,
    example: '<p><b>S5-HIPPS:</b> SRS (4 สัปดาห์) → Design (6) → SIL verification (3) → FAT (2) → SAT (2) เป็นเส้นทางวิกฤต · ส่วน procurement ขนาน (8 สัปดาห์) มี float 5 สัปดาห์ · <b>ห้าม</b> fast-track FAT ก่อน SIL verification ปิด เพราะถ้าผลไม่ผ่าน ต้องแก้ design แล้วทำ FAT ใหม่ทั้งหมด</p>',
  },
  {
    id: 'W3-1', week: 3, title: 'Cost Baseline, Reserve และประเภทสัญญา', ka: 'Cost / Procurement',
    hook: 'ค่าเงินบาทอ่อน 8% อุปกรณ์นำเข้าแพงขึ้น ใครจ่ายส่วนต่างขึ้นอยู่กับว่าเซ็นสัญญาแบบไหน และตั้ง reserve ไว้หรือเปล่า',
    core: `<ul><li><b>Contingency reserve:</b> สำหรับความเสี่ยงที่ระบุแล้ว (known-unknowns) อยู่<b>ใน</b> cost baseline</li>
<li><b>Management reserve:</b> สำหรับความเสี่ยงที่ไม่รู้ล่วงหน้า (unknown-unknowns) อยู่<b>นอก</b> baseline ต้องขออนุมัติก่อนใช้</li>
<li><b>Fixed price:</b> ผู้รับเหมาแบกความเสี่ยงต้นทุน · <b>Cost-plus:</b> ผู้ซื้อแบก · <b>T&amp;M:</b> อยู่กลาง ๆ</li>
<li><b>EPC</b> ผู้รับเหมารับผิดชอบทั้งออกแบบ จัดซื้อ และก่อสร้าง · <b>EPC-M</b> ผู้รับเหมาบริหารจัดการ ส่วนเจ้าของเป็นผู้ทำสัญญาจัดซื้อเอง</li></ul>`,
    example: '<p><b>S1-Solar (EPC fixed price 18 ล้าน):</b> ค่าเงินบาทอ่อน → Envision แบกส่วนต่าง ถ้าตั้ง contingency สำหรับความเสี่ยงอัตราแลกเปลี่ยนไว้ ก็ดึงมาใช้ได้ทันที</p>',
  },
  {
    id: 'W3-2', week: 3, title: 'Risk Register และ Risk Response', ka: 'Risk',
    hook: 'ทีมรู้ตั้งแต่ต้นว่า valve SIL 3 มี lead time ยาว แต่ไม่มีใครเขียนไว้ในเอกสาร พอของส่งช้าจริงก็ไม่มีแผนรองรับเลย',
    core: `<ul><li>ประเมิน <b>Probability × Impact</b> เพื่อจัดลำดับ</li>
<li>Response ของ threat: <b>Avoid · Transfer · Mitigate · Accept · Escalate</b></li>
<li>ทุก risk ต้องมี <b>risk owner</b></li>
<li><b>Residual risk</b> = ความเสี่ยงที่เหลือหลังรับมือแล้ว · <b>Secondary risk</b> = ความเสี่ยงใหม่ที่เกิดจากวิธีรับมือ</li></ul>`,
    example: '<p><b>S5-HIPPS:</b> Valve ส่งช้า · P = สูง · I = สูง · Mitigate = สั่งซื้อเร็ว + หาผู้ขายสำรองที่มี SIL 3 cert · Owner = Procurement lead · Secondary risk = ราคาผู้ขายสำรองสูงกว่า</p>',
  },
  {
    id: 'W4-1', week: 4, title: 'Integrated Change Control', ka: 'Integration',
    hook: 'กรรมการตรวจรับขอรายงานเพิ่มที่ไม่มีใน TOR วิศวกรรับปากด้วยวาจา ผ่านไปสามเดือน งานเพิ่มนี้กินเวลาทีมไปสองสัปดาห์โดยไม่มีใครจ่าย',
    core: `<p><b>ลำดับ:</b> Change Request → <b>Impact analysis</b> (scope / time / cost / quality / risk) → <b>CCB</b> อนุมัติหรือปฏิเสธ → ปรับ baseline → แจ้ง stakeholder → บันทึก change log</p>
<p>ทุก change ต้องผ่านกระบวนการนี้ <b>แม้ไม่เพิ่มเงิน</b> เพราะอาจกระทบเวลาหรือความเสี่ยง</p>`,
    example: '<p><b>S1-Solar:</b> PEA เปลี่ยน grid code ต้องเพิ่ม PPC → CR + impact (+1.2 ล้าน, +3 สัปดาห์, เสี่ยงกระทบ COD) → CCB อนุมัติ → ปรับ baseline → ลูกค้าเซ็น variation order</p>',
  },
  {
    id: 'W4-2', week: 4, title: 'Escalation อย่างมืออาชีพ และ OPA/EEF', ka: 'Integration / Communications',
    hook: 'PM เดินเข้าห้องผู้อำนวยการแล้วพูดว่า "มีปัญหาครับ จะให้ทำยังไงดี" ผู้อำนวยการถามกลับทันทีว่า "แล้วคุณเสนออะไร"',
    core: `<p>Escalate เมื่อปัญหา<b>เกินอำนาจ</b>ของ PM โดยต้องมาพร้อม</p>
<ol><li>ปัญหาและสาเหตุ</li><li>ทางเลือก ≥ 2 ทาง</li><li>ผลกระทบของแต่ละทาง (เวลา/เงิน/คุณภาพ/ความเสี่ยง)</li><li><b>ข้อเสนอของ PM</b></li><li>สิ่งที่ต้องการให้ตัดสิน และภายในเมื่อไร</li></ol>
<p><b>OPA</b> = แผน แม่แบบ และบทเรียนเดิมขององค์กร · <b>EEF</b> = ปัจจัยภายนอก เช่น กฎหมาย ตลาด มาตรฐาน</p>`,
    example: '<p><b>S5-HIPPS:</b> "PFDavg ไม่ถึง SIL 3 มี 2 ทาง: (1) ลด proof test interval เหลือ 1 ปี +0.3 ล้าน ไม่กระทบเวลา แต่โรงงานต้องทดสอบทุกปี (2) 1oo2 valve +1.8 ล้าน +4 สัปดาห์ ผมเสนอทาง (1) พร้อม partial stroke testing ขออนุมัติภายในวันศุกร์"</p>',
  },
  {
    id: 'W5-1', week: 5, title: 'EVM พื้นฐาน: PV, EV, AC, SV, CV, SPI, CPI', ka: 'Cost / Schedule',
    hook: 'CFO ถามว่า "HIPPS เดือนที่ 6 เป็นยังไง" ถ้าตอบว่า "ช้านิดหน่อย" จะโดนถามต่อทันทีว่า "นิดหน่อยคือเท่าไร"',
    core: `<table><tr><th>ตัว</th><th>สูตร</th><th>อ่านผล</th></tr>
<tr><td>SV</td><td>EV − PV</td><td>ลบ = ช้า</td></tr>
<tr><td>CV</td><td>EV − AC</td><td>ลบ = เกินงบ</td></tr>
<tr><td>SPI</td><td>EV / PV</td><td>&lt; 1 = ช้า</td></tr>
<tr><td>CPI</td><td>EV / AC</td><td>&lt; 1 = เกินงบ</td></tr></table>
<p><b>EV เทียบ PV บอกเรื่องเวลา · EV เทียบ AC บอกเรื่องเงิน</b></p>`,
    example: '<p><b>S5-HIPPS:</b> BAC 30 · PV 20 · EV 16 · AC 18 (ล้านบาท) → SV = −4 · CV = −2 · SPI = 0.80 · CPI ≈ 0.89</p>',
  },
  {
    id: 'W5-2', week: 5, title: 'Forecasting: EAC, ETC, VAC, TCPI', ka: 'Cost',
    hook: 'หลังจากรายงาน SPI และ CPI แล้ว CFO ถามต่อว่า "แล้วโครงการนี้จบที่เท่าไร ขาดทุนไหม"',
    core: `<table><tr><th>ตัว</th><th>ตอบคำถาม</th><th>สูตร</th></tr>
<tr><td>EAC</td><td>จบแล้วใช้เงินทั้งหมดเท่าไร</td><td>BAC / CPI</td></tr>
<tr><td>ETC</td><td>จากนี้ไปต้องใช้อีกเท่าไร</td><td>EAC − AC</td></tr>
<tr><td>VAC</td><td>จบแล้วเกินหรือเหลือเท่าไร</td><td>BAC − EAC</td></tr>
<tr><td>TCPI</td><td>งานที่เหลือต้องคุ้มค่าแค่ไหน</td><td>(BAC − EV) / (BAC − AC)</td></tr></table>`,
    example: '<p><b>S5-HIPPS:</b> EAC = 30/0.889 ≈ 33.75 · ETC = 15.75 · VAC = −3.75 · TCPI = 14/12 ≈ 1.17</p>',
  },
  {
    id: 'W6-1', week: 6, title: 'QA vs QC, ITP, FAT/SAT', ka: 'Quality',
    hook: 'ลูกค้าขอข้าม FAT บางส่วนเพื่อให้ทัน turnaround "ไปเจอปัญหาที่หน้างานค่อยแก้ก็ได้" ฟังดูประหยัดเวลา แต่จริงหรือ',
    core: `<ul><li><b>QA</b> = กระบวนการเพื่อ<b>ป้องกัน</b>ข้อผิดพลาด · <b>QC</b> = ตรวจผลงานเพื่อ<b>ค้นหา</b>ข้อผิดพลาด</li>
<li><b>ITP</b> (Inspection &amp; Test Plan) กำหนดว่าจะตรวจอะไร เมื่อไร และใครเป็นพยาน</li>
<li><b>FAT</b> ทดสอบที่โรงงานผู้ผลิต · <b>SAT</b> ทดสอบที่หน้างานหลังติดตั้ง</li>
<li><b>Cost of quality:</b> แก้ที่หน้างานแพงกว่าแก้ตอน FAT หลายเท่า</li></ul>`,
    example: '<p><b>S4-CEMS:</b> RATA รอบแรกไม่ผ่านที่หน้างาน ต้องเรียกผู้ผลิตกลับมา เสียเวลา 3 สัปดาห์ ถ้า FAT ตรวจ calibration ของ analyzer ครบตาม ITP ปัญหานี้จะถูกพบตั้งแต่ที่โรงงาน</p>',
  },
  {
    id: 'W6-2', week: 6, title: 'Safety Lifecycle ในแผนโครงการ (IEC 61511)', ka: 'Quality / Risk / Ethics',
    hook: 'ผู้จัดการโรงงานบอกว่า "ใส่ valve ที่ไม่มี certificate ไปก่อน ผมเซ็นรับผิดชอบเอง" คำถามคือความรับผิดชอบทางวิชาชีพโอนให้คนอื่นได้หรือไม่',
    core: `<p><b>Safety lifecycle:</b> HAZOP/LOPA → <b>SRS</b> → Design → <b>SIL verification</b> (PFDavg, architecture, proof test interval) → <b>FAT</b> → <b>SAT</b> → Validation → O&amp;M/<b>proof test</b></p>
<ul><li>ขั้นตอนเหล่านี้คือ <b>constraint ของ schedule</b> ไม่ใช่ตัวแปรที่ตัดทิ้งได้</li>
<li>อุปกรณ์ต้องมีหลักฐานความเหมาะสม เช่น certificate ตาม IEC 61508 หรือ prior use ที่มีข้อมูลรองรับ "สเปกใกล้กัน" ยังไม่พอ</li>
<li>SIL 3 (low demand): PFDavg ต้องอยู่ระหว่าง 10⁻⁴ ถึง &lt; 10⁻³</li></ul>`,
    example: '<p><b>S5-HIPPS:</b> PFDavg = 1.4×10⁻³ ไม่ถึง SIL 3 ทางเลือก: ลด proof test interval หรือเปลี่ยนเป็น 1oo2 valve → ทำ CR + re-verification ก่อน SAT</p>',
  },
  {
    id: 'W7-1', week: 7, title: 'Handover และ Contract Closure', ka: 'Integration / Procurement',
    hook: 'SAT ผ่านแล้ว ทีมเฮกันและย้ายไปโครงการใหม่ สามเดือนต่อมา ลูกค้ายังไม่ยอมจ่ายงวดสุดท้าย เพราะยังไม่ได้รับ as-built และ O&M manual',
    core: `<ul><li><b>Punch list:</b> Category A ต้องแก้ก่อนส่งมอบ · Category B แก้หลังส่งมอบได้ตามที่ตกลง</li>
<li>ส่งมอบ: as-built drawing, O&amp;M manual, การฝึกอบรม, spare parts</li>
<li><b>Acceptance certificate</b> จากลูกค้า → เริ่มนับระยะ warranty</li>
<li>ปิดสัญญาผู้รับเหมาช่วง และปิดบัญชีโครงการ</li></ul>
<p>SAT ผ่าน ≠ จบโครงการ</p>`,
    example: '<p><b>S4-CEMS:</b> ส่ง DAHS as-built + อบรมผู้ปฏิบัติงาน 2 กะ + punch list B 4 รายการ (แก้ภายใน 30 วัน) → ลูกค้าออก acceptance certificate → รับงวดสุดท้าย</p>',
  },
  {
    id: 'W7-2', week: 7, title: 'Lessons Learned และการอัปเดต OPA', ka: 'Integration',
    hook: 'โครงการ HIPPS ครั้งที่แล้ว valve ส่งช้า ครั้งนี้ก็ส่งช้าอีก เพราะไม่มีใครบันทึกบทเรียนไว้ในที่ที่ทีมใหม่จะหาเจอ',
    core: `<ul><li>เก็บ lessons learned <b>ตลอดโครงการ</b> ไม่ใช่แค่ตอนจบ</li>
<li>รูปแบบ: <b>เหตุการณ์ → ผลกระทบ → สาเหตุราก → สิ่งที่จะทำต่างไป</b></li>
<li>บันทึกลง <b>OPA</b> ขององค์กร เช่น checklist หรือแม่แบบ risk register เพื่อให้โครงการหน้าใช้ได้</li>
<li>เน้นหาสาเหตุเชิงระบบ <b>ไม่ใช่หาคนผิด</b></li></ul>`,
    example: '<p><b>S5-HIPPS:</b> Valve SIL 3 ส่งช้า 6 สัปดาห์ → schedule เลื่อน → สาเหตุราก: ไม่มี long-lead item ใน risk register แม่แบบ → ครั้งหน้า: เพิ่ม "SIL-certified final element" ใน checklist long-lead และสั่งซื้อตั้งแต่ FEED</p>',
  },
];

// Questions live in unit-questions.js (options written to similar length and detail).
const Q = require('./unit-questions');
units.forEach(u => { u.questions = Q[u.id]; });

const byId = Object.fromEntries(units.map(u => [u.id, u]));

function seededOrder(seed, n) {
  let h = 2166136261;
  for (const ch of seed) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619); }
  const idx = [...Array(n).keys()];
  for (let i = n - 1; i > 0; i--) {
    h ^= h << 13; h ^= h >>> 17; h ^= h << 5;
    const j = Math.abs(h) % (i + 1);
    [idx[i], idx[j]] = [idx[j], idx[i]];
  }
  return idx;
}

// What the browser is allowed to see. Option order is shuffled per student and unit;
// each option keeps its original index `i`, which is what the client sends back.
function publicUnit(u, seed = '') {
  return {
    id: u.id, week: u.week, title: u.title, ka: u.ka, hook: u.hook, core: u.core, example: u.example,
    questions: u.questions.map((q, qi) => ({
      index: qi, kind: q.kind, q: q.q,
      options: seededOrder(`${seed}:${u.id}:${qi}`, q.options.length).map(i => ({ i, text: q.options[i] })),
    })),
  };
}

function gradeUnit(u, answers) {
  let retrieval = 0, retrievalMax = 0, applyPass = 0;
  const feedback = u.questions.map((q, i) => {
    const given = Number.isInteger(answers[i]) ? answers[i] : -1;
    const correct = given === q.answer;
    if (q.kind === 'retrieval') { retrievalMax++; if (correct) retrieval++; }
    if (q.kind === 'apply' && correct) applyPass = 1;
    return { index: i, given, correct, answer: q.answer, explain: q.explain };
  });
  return { retrieval, retrievalMax, applyPass, feedback };
}

module.exports = { units, byId, publicUnit, gradeUnit };
