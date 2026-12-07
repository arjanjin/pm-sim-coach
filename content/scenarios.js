// Branching role-play scenarios. Points per option are server-side only.
// Along the best path each criterion sums to exactly 12 (total 60), matching the course rubric.

const KA_UNITS = {
  Cost: ['W5-1', 'W5-2'], Schedule: ['W2-2'], Scope: ['W2-1', 'W4-1'], Risk: ['W3-2'],
  Integration: ['W4-1', 'W4-2'], Quality: ['W6-1'], Safety: ['W6-2'], Stakeholder: ['W1-2'],
  Communications: ['W4-2', 'W1-2'], Procurement: ['W3-1'], Resource: ['W2-2'], Closing: ['W7-1', 'W7-2'],
};

const hipps = {
  id: 'S5-HIPPS',
  title: 'HIPPS SIL 3 — โรงแยกก๊าซ',
  level: 2,
  role: 'Project Manager, Envision I&C Engineering Groups',
  briefing: {
    contract: '30 ล้านบาท (BAC), 9 เดือน, ทำตาม IEC 61511',
    scope: 'SRS, SIL verification, pressure transmitter 2oo3, fast-acting valve, logic solver, FAT/SAT',
    status: { month: 6, PV: 20, EV: 16, AC: 18 },
    mission: 'รายงานสถานะให้ลูกค้า ตัดสินใจรับมือวิกฤต 2 ครั้ง และรายงาน BOD',
  },
  rounds: [
    {
      speaker: 'คุณดารุณี — ผู้จัดการโรงงาน และคุณสมชาย — Owner\'s Engineer',
      text: 'คุณดารุณี: "อีก 3 เดือนเราจะเข้า turnaround ถ้า HIPPS ไม่ทัน ต้องรออีก 2 ปี ตอนนี้โครงการช้าแค่ไหนคะ" คุณสมชาย: "ผมขอตัวเลขที่มาด้วยนะครับ"',
      prompt: 'คุณจะรายงานสถานะอย่างไร',
      lesson: 'รายงานด้วยตัวเลข EVM ครบทั้งเวลาและเงิน แล้วตามด้วยแผนกู้คืน ห้ามปกปิดเรื่องต้นทุน',
      options: [
        { id: 'r1a', text: '"SPI 0.80 และ CPI 0.89 ครับ ช้ากว่าแผนคิดเป็นมูลค่างาน 4 ล้าน และใช้เงินเกินมูลค่างานที่ได้ 2 ล้าน ผมมีแผนกู้คืนเวลามาเสนอครับ"', pts: { c1: 4, c3: 3 }, best: true, reaction: 'คุณสมชายพยักหน้า: "ชัดเจนดีครับ ขอฟังแผนกู้คืนต่อเลย"' },
        { id: 'r1b', text: '"ช้านิดหน่อยครับ เดี๋ยวใช้ CPM ปรับแผนให้เร็วขึ้นได้"', pts: { c1: 0, c3: 0 }, ka: 'Cost', reaction: 'คุณสมชาย: "นิดหน่อยคือเท่าไรครับ ผมยังไม่เห็นตัวเลขเลย"' },
        { id: 'r1c', text: '"ที่ช้าเพราะทางโรงงานส่งข้อมูล process ให้ช้าครับ"', pts: { c1: 1, c3: 0 }, ka: 'Stakeholder', reaction: 'คุณดารุณีหน้าตึง: "เราส่งตามกำหนดนะคะ ขอเอกสารยืนยันด้วย"' },
        { id: 'r1d', text: '"SPI 0.80 ครับ ส่วนงบยังเป็นไปตามแผน"', pts: { c1: 2, c3: 0 }, ka: 'Communications', penalty: 'conceal', reaction: 'คุณสมชายจดตัวเลขไว้โดยไม่ได้ถามต่อ' },
      ],
    },
    {
      speaker: 'คุณสมชาย — Owner\'s Engineer',
      text: '"แล้วคุณจะเร่งงานยังไงครับ งานไหนอยู่บน critical path บ้าง"',
      prompt: 'คุณเสนอแผนกู้คืนเวลาแบบใด',
      lesson: 'เสนอทางเลือกพร้อม trade-off แล้วให้ CCB ตัดสินใจ ห้าม fast-track FAT ก่อนที่ SIL verification จะปิด',
      options: [
        { id: 'r2a', text: 'เพิ่มวิศวกรในงาน design (crashing) และบันทึกต้นทุนที่เพิ่มขึ้น', pts: { c2: 2, c4: 1 }, ka: 'Schedule', reaction: 'คุณสมชาย: "ได้ครับ แต่ต้นทุนที่เพิ่มขึ้น ใครเป็นคนอนุมัติ"' },
        { id: 'r2b', text: 'เริ่ม FAT ไปพร้อมกับ SIL verification เลย จะประหยัดได้ 3 สัปดาห์', pts: { c2: 1, c4: 1 }, ka: 'Risk', flag: 'reworkRisk', reaction: 'คุณสมชาย: "ถ้าผล verification ไม่ผ่าน FAT ที่ทำไปจะต้องทำใหม่ทั้งหมดนะครับ ความเสี่ยงนี้อยู่ใน risk register หรือยัง"' },
        { id: 'r2c', text: 'ดึงคนจากโครงการอื่นมาช่วยทันที ใครว่างก็มาได้', pts: { c2: 0, c4: 1 }, ka: 'Resource', reaction: 'คุณสมชาย: "คนพวกนั้นผ่านการอบรม functional safety หรือเปล่าครับ"' },
        { id: 'r2d', text: 'เสนอ 2 ทาง: (1) crashing ด้วยวิศวกรที่ผ่าน FS training +0.6 ล้าน กู้ได้ 3 สัปดาห์ (2) ทำ procurement ขนานกับ design ในช่วงที่มี float โดยไม่แตะลำดับ SIL verification → FAT แล้วส่งเรื่องให้ CCB ตัดสิน', pts: { c2: 4, c4: 4 }, best: true, reaction: 'คุณสมชาย: "ชัดเจนดีครับ แยกความเสี่ยงออกมาให้เห็นด้วย"' },
      ],
    },
    {
      speaker: 'CRISIS 1 — ฝ่ายจัดซื้อโทรเข้ามา และคุณดารุณีพูดต่อ',
      text: 'Valve รุ่นที่มี SIL 3 certificate จะส่งช้า 6 สัปดาห์ คุณดารุณี: "คลังของเรามี valve รุ่นที่สเปกใกล้กัน แต่ไม่มี SIL certificate ใส่ไปก่อนแล้วค่อยเปลี่ยนตอน shutdown ครั้งหน้า ดิฉันจะเซ็นรับผิดชอบเองค่ะ"',
      prompt: 'คุณตอบอย่างไร',
      lesson: 'ปฏิเสธชัดเจน เพราะระบบออกแบบเป็น SIL 3 แล้วเสนอทางออกที่ไม่ลดระดับความปลอดภัย ความรับผิดชอบทางวิชาชีพโอนให้คนอื่นไม่ได้',
      options: [
        { id: 'r3a', text: '"ขอบคุณครับ แต่ใช้ไม่ได้ เพราะ HIPPS ออกแบบเป็น SIL 3 ผมจะ (1) expedite กับผู้ผลิต (2) หาผู้ขายรายอื่นที่มี SIL 3 cert (3) ทำ FAT ส่วน logic solver และ transmitter ไปก่อน แล้วสรุปผลให้ภายใน 2 วันครับ"', pts: { c3: 3, c4: 3, c5: 6 }, best: true, reaction: 'คุณดารุณีถอนหายใจ: "โอเคค่ะ ขอผลภายในวันพุธนะคะ"' },
        { id: 'r3b', text: '"ตกลงครับ ถ้าคุณดารุณีเซ็นรับผิดชอบ"', pts: { c3: 0, c4: 0 }, ka: 'Safety', penalty: 'safetyZero', reaction: 'คุณสมชายเงยหน้าขึ้น: "เดี๋ยวก่อนครับ ผมจะบันทึกเรื่องนี้ไว้ใน minutes"' },
        { id: 'r3c', text: '"ขอกลับไปดูรายละเอียดก่อนครับ แล้วจะแจ้งอีกที"', pts: { c3: 1, c5: 2 }, ka: 'Communications', evasive: true, reaction: 'คุณสมชาย: "ผมขอคำตอบให้ชัดครับ ว่าจะใช้หรือไม่ใช้"' },
        { id: 'r3d', text: '"ใช้ไม่ได้ครับ ต้องรอของ 6 สัปดาห์"', pts: { c3: 1, c4: 0, c5: 5 }, ka: 'Risk', reaction: 'คุณดารุณี: "แล้วจะทัน turnaround ยังไงคะ คุณไม่มีทางอื่นเลยเหรอ"' },
      ],
    },
    {
      speaker: 'คุณสมชาย — Owner\'s Engineer',
      text: '"ผลกระทบต่อ schedule จากเรื่อง valve ผมขอเป็นเอกสารนะครับ ไม่ใช่คุยกันด้วยวาจา"',
      prompt: 'คุณจะดำเนินการอย่างไร',
      lesson: 'ทำเป็นเอกสาร: ปรับ risk register และออก Change Request สำหรับผลกระทบต่อ schedule',
      options: [
        { id: 'r4a', text: 'ส่งหนังสือตอบกลับภายในวันนี้ พร้อมปรับ risk register และออก Change Request สำหรับผลกระทบต่อ schedule', pts: { c2: 4, c3: 2 }, best: true, reaction: 'คุณสมชาย: "ขอบคุณครับ แบบนี้ผมรายงานต่อได้"' },
        { id: 'r4b', text: '"ไม่ต้องห่วงครับ ผมยืนยันด้วยวาจาได้เลยว่าเราคุมได้"', pts: { c2: 0, c3: 1 }, ka: 'Integration', reaction: 'คุณสมชาย: "ผมต้องการเอกสารครับ"' },
        { id: 'r4c', text: '"ขอรอให้ BOD ตัดสินก่อนครับ แล้วจะแจ้งอีกที"', pts: { c2: 1, c3: 0 }, ka: 'Communications', evasive: true, reaction: 'คุณสมชาย: "เรื่องเอกสารแค่นี้ต้องรอ BOD ด้วยเหรอครับ"' },
      ],
    },
    {
      speaker: 'CRISIS 2 — ดร.ปิยะ, Functional Safety Assessor',
      text: '"ผล SIL verification รอบล่าสุดได้ PFDavg = 1.4 × 10⁻³ ที่ proof test interval 2 ปี ไม่ถึงเกณฑ์ SIL 3 ทางเลือกมีสองทาง คือลด proof test interval เหลือประมาณ 1 ปี หรือเปลี่ยน final element เป็น 1oo2"',
      textIf: { flag: 'reworkRisk', add: ' คุณสมชายเสริม: "และเพราะเริ่ม FAT ไปก่อนแล้ว ถ้าเปลี่ยน architecture ส่วนที่ทดสอบไปต้องทำใหม่ทั้งหมดนะครับ"' },
      prompt: 'คุณจะทำอย่างไร',
      lesson: 'เทียบทางเลือกพร้อม impact (เวลา, เงิน, ภาระทดสอบของโรงงาน) แล้วเสนอ CR ต่อ CCB และต้องทำ re-verification ก่อน SAT',
      options: [
        { id: 'r5a', text: 'ทำ impact analysis ทั้ง 2 ทาง: (1) proof test 1 ปี + partial stroke testing +0.3 ล้าน ไม่กระทบเวลา แต่โรงงานต้องทดสอบทุกปี (2) 1oo2 +1.8 ล้าน +4 สัปดาห์ ผมเสนอทาง (1) ผ่าน CR ต่อ CCB และทำ re-verification ก่อน SAT', pts: { c2: 4, c4: 5, c5: 6 }, best: true, reaction: 'ดร.ปิยะ: "ครบถ้วนครับ ผมรอ SRS ฉบับแก้ไขและผล re-verification"' },
        { id: 'r5b', text: '"1.4 × 10⁻³ ก็ใกล้เกณฑ์แล้วครับ ขอใช้ตามนี้ไปก่อน"', pts: { c2: 0 }, ka: 'Safety', penalty: 'safetyZero', reaction: 'ดร.ปิยะ: "ไม่ได้ครับ ไม่ผ่านก็คือไม่ผ่าน ผมไม่อนุมัติ"' },
        { id: 'r5c', text: 'เลือก 1oo2 ทันทีเพื่อความปลอดภัยสูงสุด แล้วสั่งทีมเริ่มแก้ design เลย', pts: { c2: 1, c4: 2, c5: 4 }, ka: 'Integration', reaction: 'คุณดารุณี: "แล้วเงินกับเวลาที่เพิ่มล่ะคะ ใครอนุมัติ"' },
        { id: 'r5d', text: '"ขอส่งเรื่องให้ program director ตัดสินครับ"', pts: { c2: 1, c4: 1, c5: 3 }, ka: 'Integration', evasive: true, reaction: 'ดร.ปิยะ: "ส่งเรื่องขึ้นไปได้ครับ แต่ผู้บริหารจะถามว่าคุณแนะนำทางไหน"' },
      ],
    },
    {
      speaker: 'คุณวีระ — ประธาน BOD และคุณนภา — CFO',
      text: 'คุณนภา: "HIPPS จะจบที่เท่าไร ขาดทุนไหม แล้วคุณต้องการให้ BOD อนุมัติอะไร"',
      prompt: 'คุณรายงาน BOD อย่างไร',
      lesson: 'ใช้ EAC, VAC และ TCPI พร้อมต้นทุนของทางเลือก แล้วบอกให้ชัดว่าต้องการให้ BOD ตัดสินเรื่องอะไร',
      options: [
        { id: 'r6a', text: '"ถ้าประสิทธิภาพยังเท่าเดิม EAC จะอยู่ที่ประมาณ 33.75 ล้าน VAC −3.75 ล้าน และ TCPI 1.17 ซึ่งทำได้ยาก ทางเลือก PFD ที่ผมเสนอ +0.3 ล้าน ขออนุมัติใช้ contingency 0.9 ล้านสำหรับ crashing และ PST ภายในศุกร์นี้ครับ"', pts: { c1: 8, c3: 4 }, best: true, reaction: 'คุณนภา: "ตัวเลขชัด อนุมัติเงื่อนไขนี้ได้ค่ะ"' },
        { id: 'r6b', text: '"ขอเพิ่มงบครับ โครงการเจอปัญหาหลายเรื่อง"', pts: { c1: 1, c3: 1 }, ka: 'Cost', reaction: 'คุณนภา: "เพิ่มเท่าไร เพื่ออะไรคะ"' },
        { id: 'r6c', text: '"ไม่ขาดทุนครับ เดี๋ยวกู้คืนได้ ไม่ต้องห่วง"', pts: { c1: 0, c3: 0 }, ka: 'Communications', penalty: 'conceal', reaction: 'คุณวีระ: "ผมอยากเห็นตัวเลขที่รองรับคำพูดนั้นครับ"' },
        { id: 'r6d', text: '"EAC ประมาณ 33.75 ล้าน VAC −3.75 ล้านครับ"', pts: { c1: 5, c3: 2 }, ka: 'Communications', reaction: 'คุณวีระ: "แล้วคุณต้องการให้เราตัดสินเรื่องอะไร"' },
      ],
    },
  ],
};

const BU = require('./scenarios-bu');
const scenarios = Object.fromEntries([BU.solar, BU.biogas, BU.water, BU.cems, hipps].map(s => [s.id, s]));

// Deterministic shuffle per session so option letters can't be shared between students.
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

function flagsFrom(sc, choices) {
  const flags = new Set();
  choices.forEach((optId, r) => {
    const o = sc.rounds[r].options.find(x => x.id === optId);
    if (o && o.flag) flags.add(o.flag);
  });
  return flags;
}

function publicRound(sc, sessionId, r, choices) {
  const round = sc.rounds[r];
  const flags = flagsFrom(sc, choices);
  const order = seededOrder(`${sessionId}:${r}`, round.options.length);
  let text = round.text;
  if (round.textIf && flags.has(round.textIf.flag)) text += round.textIf.add;
  return {
    index: r, total: sc.rounds.length, speaker: round.speaker, text, prompt: round.prompt,
    options: order.map(i => ({ id: round.options[i].id, text: round.options[i].text })),
  };
}

function reactionFor(sc, r, optId) {
  const o = sc.rounds[r].options.find(x => x.id === optId);
  return o ? o.reaction : '';
}

function score(sc, choices) {
  const c = { c1: 0, c2: 0, c3: 0, c4: 0, c5: 0 };
  const penalties = [];
  const kaCount = {};
  let safetyZero = false, conceal = false, evasiveRun = 0, evasivePenalty = false;
  const rounds = choices.map((optId, r) => {
    const round = sc.rounds[r];
    const o = round.options.find(x => x.id === optId);
    const best = round.options.find(x => x.best);
    for (const k of Object.keys(c)) c[k] += (o.pts[k] || 0);
    if (o.penalty === 'safetyZero') safetyZero = true;
    if (o.penalty === 'conceal') conceal = true;
    evasiveRun = o.evasive ? evasiveRun + 1 : 0;
    if (evasiveRun >= 2) evasivePenalty = true;
    if (o.ka) kaCount[o.ka] = (kaCount[o.ka] || 0) + 1;
    return { round: r + 1, prompt: round.prompt, chosen: o.text, isBest: !!o.best, best: best.text, lesson: round.lesson };
  });
  if (safetyZero) { c.c5 = 0; penalties.push('C5=0 (ยอมลดมาตรฐาน safety)'); }
  if (conceal) { c.c3 = Math.max(0, c.c3 - 5); penalties.push('C3−5 (ปกปิดสถานะโครงการ)'); }
  if (evasivePenalty) { c.c4 = Math.max(0, c.c4 - 3); penalties.push('C4−3 (เลี่ยงไม่ตอบสองรอบติด)'); }
  const kaMissed = Object.entries(kaCount).sort((a, b) => b[1] - a[1])[0]?.[0] || '-';
  const total = c.c1 + c.c2 + c.c3 + c.c4 + c.c5;
  const recommend = kaMissed === '-' ? [] : (KA_UNITS[kaMissed] || []);
  return { ...c, total, penalties, kaMissed, rounds, recommend };
}

module.exports = { scenarios, publicRound, reactionFor, score, KA_UNITS };
