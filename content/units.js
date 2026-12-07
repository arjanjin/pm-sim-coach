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
    questions: [
      { kind: 'retrieval', q: 'Project Charter มีหน้าที่หลักคืออะไร', options: ['อนุมัติให้โครงการเริ่ม และให้อำนาจ PM', 'กำหนดกิจกรรมทุกอย่างพร้อมวันที่', 'บันทึกบทเรียนหลังปิดโครงการ', 'ใช้เป็นสัญญากับผู้รับเหมาช่วง'], answer: 0, explain: 'Charter อนุมัติให้เริ่มและกำหนดอำนาจ PM ส่วนรายละเอียดกิจกรรมอยู่ในแผนโครงการ' },
      { kind: 'retrieval', q: 'เรียงลำดับ lifecycle ใดถูกต้อง', options: ['FEED → FS → Detailed → EPC', 'FS → Conceptual → FEED → Detailed → EPC', 'Conceptual → EPC → FEED → O&M', 'Detailed → FEED → FS → EPC'], answer: 1, explain: 'เริ่มจากศึกษาความเป็นไปได้ (FS) แล้วค่อยลงรายละเอียดขึ้นเรื่อย ๆ จนถึงก่อสร้าง' },
      { kind: 'retrieval', q: 'ข้อใด "ไม่ควร" อยู่ใน charter', options: ['ชื่อ sponsor', 'งบประมาณโดยรวม', 'Loop diagram ของทุก instrument', 'เป้าหมายของโครงการ'], answer: 2, explain: 'Loop diagram เป็น deliverable ระดับ detailed design ไม่ใช่เนื้อหาของ charter' },
      { kind: 'apply', q: 'ลูกค้าขอให้ทีมเริ่มเขียน SRS ทันที ทั้งที่ยังไม่มี charter คุณในฐานะ PM ควรทำอะไร', options: ['เริ่มเขียน SRS เลยเพื่อไม่ให้เสียเวลา', 'เสนอร่าง charter ให้ sponsor อนุมัติก่อน แล้วค่อยเริ่มงาน', 'รอจนกว่าลูกค้าจะส่งเอกสารมาเอง', 'ให้ทีมขายรับผิดชอบแทน'], answer: 1, explain: 'ไม่มี charter = ไม่มีอำนาจใช้ทรัพยากร และไม่มีขอบเขตชัดเจน ควรให้ sponsor อนุมัติก่อน' },
    ],
  },
  {
    id: 'W1-2', week: 1, title: 'Stakeholder Register และ Power/Interest Grid', ka: 'Stakeholder',
    hook: 'โครงการ HIPPS มีทั้งผู้จัดการโรงงาน Owner\'s Engineer ผู้ตรวจประเมินด้าน safety และหน่วยงานกำกับ ถ้าสื่อสารกับทุกคนแบบเดียวกัน จะมีคนรู้สึกถูกละเลย และมีคนที่ได้ข้อมูลมากเกินจำเป็น',
    core: `<p><b>ขั้นตอน:</b> ระบุ → วิเคราะห์ (Power × Interest) → วางกลยุทธ์</p>
<table><tr><th></th><th>Interest ต่ำ</th><th>Interest สูง</th></tr>
<tr><th>Power สูง</th><td>Keep satisfied</td><td>Manage closely</td></tr>
<tr><th>Power ต่ำ</th><td>Monitor</td><td>Keep informed</td></tr></table>`,
    example: '<p><b>S5-HIPPS:</b> ผู้จัดการโรงงาน = power สูง/interest สูง → manage closely · หน่วยงานกำกับ = power สูง/interest ปานกลาง → keep satisfied · ช่างเทคนิคกะ = power ต่ำ/interest สูง → keep informed</p>',
    questions: [
      { kind: 'retrieval', q: 'Stakeholder ที่มี power สูงและ interest สูงควรใช้กลยุทธ์ใด', options: ['Monitor', 'Keep informed', 'Keep satisfied', 'Manage closely'], answer: 3, explain: 'กลุ่มนี้มีผลต่อโครงการมากและสนใจมาก ต้องดูแลใกล้ชิด' },
      { kind: 'retrieval', q: 'ช่างเทคนิคประจำกะที่ต้องใช้ระบบทุกวัน แต่ไม่มีอำนาจตัดสินใจ ควรอยู่กลุ่มใด', options: ['Keep informed', 'Manage closely', 'Monitor', 'Keep satisfied'], answer: 0, explain: 'Power ต่ำแต่ interest สูง ควรได้รับข้อมูลสม่ำเสมอ' },
      { kind: 'retrieval', q: 'ข้อใดถูกต้องเกี่ยวกับ stakeholder register', options: ['ทำครั้งเดียวตอนเริ่มโครงการ', 'ปรับปรุงตลอดโครงการเมื่อมี stakeholder ใหม่หรือเปลี่ยนท่าที', 'ใช้เฉพาะโครงการภาครัฐ', 'ใส่เฉพาะคนในบริษัท'], answer: 1, explain: 'Stakeholder เปลี่ยนได้ตลอด เช่น ลูกค้าเปลี่ยนผู้ประสานงาน register จึงต้องอัปเดตเสมอ' },
      { kind: 'apply', q: 'ลูกค้าเปลี่ยนผู้ประสานงานคนใหม่ และเขาไม่ยอมรับข้อตกลงด้วยวาจาเดิม คุณควรทำอะไรก่อน', options: ['ยืนยันข้อตกลงเดิมด้วยเสียงที่ดังขึ้น', 'อัปเดต stakeholder register นัดประชุมแนะนำ และยืนยันข้อตกลงเป็นลายลักษณ์อักษร', 'ข้ามไปคุยกับผู้บริหารลูกค้าทันที', 'รอให้เขาเปลี่ยนใจเอง'], answer: 1, explain: 'เริ่มจากทำความรู้จัก stakeholder คนใหม่ แล้วทำข้อตกลงให้เป็นเอกสาร ซึ่งเป็นบทเรียนว่าข้อตกลงด้วยวาจาไม่พอ' },
    ],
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
    questions: [
      { kind: 'retrieval', q: 'WBS ควรแตกงานตามอะไร', options: ['ตามสัปดาห์', 'ตาม deliverable', 'ตามชื่อพนักงาน', 'ตามลำดับการจ่ายเงิน'], answer: 1, explain: 'WBS แตกตามผลงานที่ต้องส่งมอบ ส่วนเวลาอยู่ใน schedule' },
      { kind: 'retrieval', q: '100% rule หมายถึงอะไร', options: ['ทุก work package ต้องเสร็จ 100% ก่อนเริ่มงานถัดไป', 'งานย่อยรวมกันต้องเท่ากับงานแม่พอดี', 'งบต้องใช้ให้หมด 100%', 'ทีมต้องทำงานเต็มเวลา'], answer: 1, explain: 'กฎนี้กันไม่ให้มีงานตกหล่นหรือมีงานที่อยู่นอก scope' },
      { kind: 'retrieval', q: 'ข้อใดคือ "ความเข้าใจผิด" เกี่ยวกับ WBS', options: ['WBS คือ Gantt chart', 'WBS มี work package ระดับล่างสุด', 'WBS ควรมี dictionary', 'WBS ใช้เป็นฐานของการประมาณต้นทุน'], answer: 0, explain: 'Gantt chart แสดงเวลา ส่วน WBS แสดงโครงสร้างของงาน เป็นคนละเรื่องกัน' },
      { kind: 'apply', q: 'ลูกค้า Solar ขอเพิ่ม power plant controller กลางโครงการ คุณควรทำอะไรกับ WBS', options: ['เพิ่มลง WBS เลยเพราะลูกค้าขอ', 'ออก Change Request พร้อม impact analysis เมื่ออนุมัติแล้วจึงเพิ่มลง WBS และ baseline', 'ไม่ต้องทำอะไร ให้ทีมทำเพิ่มนอก WBS', 'ลบงานอื่นออกเพื่อให้ scope เท่าเดิม'], answer: 1, explain: 'Scope เพิ่มต้องผ่าน change control ก่อน แล้วจึงปรับ WBS และ baseline' },
    ],
  },
  {
    id: 'W2-2', week: 2, title: 'CPM: Critical Path, Float, Crashing vs Fast-tracking', ka: 'Schedule',
    hook: 'HIPPS ช้ากว่าแผน ลูกค้าถามว่า "เร่งได้ไหม" ถ้าไม่รู้ว่างานไหนอยู่บน critical path การเร่งอาจไม่ช่วยอะไรเลย',
    core: `<ul><li><b>Forward pass</b> หา ES/EF, <b>backward pass</b> หา LS/LF</li>
<li><b>Total float</b> = LS − ES; งานที่ float = 0 อยู่บน <b>critical path</b></li>
<li><b>Crashing:</b> เพิ่มทรัพยากรให้งานบน critical path → <b>เสียเงินเพิ่ม</b></li>
<li><b>Fast-tracking:</b> ทำงานที่เคยต่อกันให้ขนานกัน → <b>เสี่ยง rework</b></li></ul>`,
    example: '<p><b>S5-HIPPS:</b> SRS (4 สัปดาห์) → Design (6) → SIL verification (3) → FAT (2) → SAT (2) เป็นเส้นทางวิกฤต · ส่วน procurement ขนาน (8 สัปดาห์) มี float 5 สัปดาห์ · <b>ห้าม</b> fast-track FAT ก่อน SIL verification ปิด เพราะถ้าผลไม่ผ่าน ต้องแก้ design แล้วทำ FAT ใหม่ทั้งหมด</p>',
    questions: [
      { kind: 'retrieval', q: 'งานที่อยู่บน critical path มี total float เท่าไร', options: ['มากที่สุดในโครงการ', '0', 'เท่ากับระยะเวลาของงานนั้น', 'ติดลบเสมอ'], answer: 1, explain: 'Float = 0 หมายความว่างานนั้นเลื่อนไม่ได้โดยไม่ทำให้โครงการทั้งหมดเลื่อน' },
      { kind: 'retrieval', q: 'งาน X มี ES = 5, LS = 9 total float เท่ากับเท่าไร', options: ['4', '14', '9', '5'], answer: 0, explain: 'Total float = LS − ES = 9 − 5 = 4' },
      { kind: 'retrieval', q: 'ความเสี่ยงหลักของ fast-tracking คืออะไร', options: ['ต้นทุนแรงงานเพิ่ม', 'Rework เมื่องานก่อนหน้าเปลี่ยน', 'ผู้ขายส่งของช้า', 'ไม่มีความเสี่ยง'], answer: 1, explain: 'ทำงานขนานกันก่อนที่ข้อมูลจากงานก่อนหน้าจะนิ่ง ถ้าข้อมูลเปลี่ยนต้องทำใหม่' },
      { kind: 'apply', q: 'คุณต้องเร่ง HIPPS 3 สัปดาห์ ข้อใดเหมาะสมที่สุด', options: ['เริ่ม FAT พร้อมกับ SIL verification', 'เพิ่มวิศวกรที่ผ่านการอบรม FS ในงาน design (crashing) และทำ procurement ขนานกับ design ที่ใช้ float ได้', 'เพิ่มคนในงาน procurement ซึ่งมี float อยู่แล้ว', 'ตัด SAT ออก'], answer: 1, explain: 'เร่งงานบน critical path ด้วยคนที่มีคุณสมบัติ และไม่ fast-track ข้ามขั้นตอน safety' },
    ],
  },
  {
    id: 'W3-1', week: 3, title: 'Cost Baseline, Reserve และประเภทสัญญา', ka: 'Cost / Procurement',
    hook: 'ค่าเงินบาทอ่อน 8% อุปกรณ์นำเข้าแพงขึ้น ใครจ่ายส่วนต่างขึ้นอยู่กับว่าเซ็นสัญญาแบบไหน และตั้ง reserve ไว้หรือเปล่า',
    core: `<ul><li><b>Contingency reserve:</b> สำหรับความเสี่ยงที่ระบุแล้ว (known-unknowns) อยู่<b>ใน</b> cost baseline</li>
<li><b>Management reserve:</b> สำหรับความเสี่ยงที่ไม่รู้ล่วงหน้า (unknown-unknowns) อยู่<b>นอก</b> baseline ต้องขออนุมัติก่อนใช้</li>
<li><b>Fixed price:</b> ผู้รับเหมาแบกความเสี่ยงต้นทุน · <b>Cost-plus:</b> ผู้ซื้อแบก · <b>T&amp;M:</b> อยู่กลาง ๆ</li>
<li><b>EPC</b> ผู้รับเหมารับผิดชอบทั้งออกแบบ จัดซื้อ และก่อสร้าง · <b>EPC-M</b> ผู้รับเหมาบริหารจัดการ ส่วนเจ้าของเป็นผู้ทำสัญญาจัดซื้อเอง</li></ul>`,
    example: '<p><b>S1-Solar (EPC fixed price 18 ล้าน):</b> ค่าเงินบาทอ่อน → Envision แบกส่วนต่าง ถ้าตั้ง contingency สำหรับความเสี่ยงอัตราแลกเปลี่ยนไว้ ก็ดึงมาใช้ได้ทันที</p>',
    questions: [
      { kind: 'retrieval', q: 'Management reserve อยู่ที่ไหนเทียบกับ cost baseline', options: ['อยู่ใน baseline', 'อยู่นอก baseline', 'แทน baseline', 'ไม่มีความสัมพันธ์กัน'], answer: 1, explain: 'Management reserve อยู่นอก baseline และต้องได้รับอนุมัติก่อนใช้' },
      { kind: 'retrieval', q: 'ในสัญญา fixed price ใครแบกความเสี่ยงต้นทุนเกินเป็นหลัก', options: ['ผู้ซื้อ', 'ผู้รับเหมา', 'หน่วยงานกำกับ', 'ธนาคาร'], answer: 1, explain: 'ราคาคงที่ ถ้าต้นทุนจริงสูงกว่า ผู้รับเหมาเป็นคนรับส่วนต่าง' },
      { kind: 'retrieval', q: 'Contingency reserve ใช้กับความเสี่ยงประเภทใด', options: ['ความเสี่ยงที่ระบุไว้ใน risk register แล้ว', 'เหตุการณ์ที่ไม่มีใครคาดถึง', 'ค่าปรับจากลูกค้า', 'โบนัสพนักงาน'], answer: 0, explain: 'Contingency ใช้กับ known-unknowns ที่ระบุและประเมินไว้แล้ว' },
      { kind: 'apply', q: 'Biogas: gas analyzer เลิกผลิต รุ่นใหม่แพงขึ้น 30% ความเสี่ยงนี้อยู่ใน risk register แล้ว คุณควรทำอะไร', options: ['ขอ management reserve จากผู้บริหารทันที', 'ใช้ contingency reserve ที่ตั้งไว้สำหรับความเสี่ยงนี้ แล้วบันทึกใน risk register และ cost report', 'เรียกเก็บจากลูกค้าเลยโดยไม่ต้องแจ้ง', 'เลือกรุ่นที่ถูกกว่าแม้ spec ไม่ผ่าน'], answer: 1, explain: 'ความเสี่ยงที่ระบุแล้วใช้ contingency และต้องบันทึกให้ตรวจสอบได้' },
    ],
  },
  {
    id: 'W3-2', week: 3, title: 'Risk Register และ Risk Response', ka: 'Risk',
    hook: 'ทีมรู้ตั้งแต่ต้นว่า valve SIL 3 มี lead time ยาว แต่ไม่มีใครเขียนไว้ในเอกสาร พอของส่งช้าจริงก็ไม่มีแผนรองรับเลย',
    core: `<ul><li>ประเมิน <b>Probability × Impact</b> เพื่อจัดลำดับ</li>
<li>Response ของ threat: <b>Avoid · Transfer · Mitigate · Accept · Escalate</b></li>
<li>ทุก risk ต้องมี <b>risk owner</b></li>
<li><b>Residual risk</b> = ความเสี่ยงที่เหลือหลังรับมือแล้ว · <b>Secondary risk</b> = ความเสี่ยงใหม่ที่เกิดจากวิธีรับมือ</li></ul>`,
    example: '<p><b>S5-HIPPS:</b> Valve ส่งช้า · P = สูง · I = สูง · Mitigate = สั่งซื้อเร็ว + หาผู้ขายสำรองที่มี SIL 3 cert · Owner = Procurement lead · Secondary risk = ราคาผู้ขายสำรองสูงกว่า</p>',
    questions: [
      { kind: 'retrieval', q: 'การซื้อประกันเพื่อรับมือความเสี่ยงคือ response แบบใด', options: ['Avoid', 'Transfer', 'Mitigate', 'Accept'], answer: 1, explain: 'การทำประกันโอนผลกระทบทางการเงินไปให้บุคคลที่สาม' },
      { kind: 'retrieval', q: 'Secondary risk คืออะไร', options: ['ความเสี่ยงที่เหลืออยู่หลังรับมือ', 'ความเสี่ยงใหม่ที่เกิดจากวิธีรับมือ', 'ความเสี่ยงลำดับที่สองในตาราง', 'ความเสี่ยงที่ไม่สำคัญ'], answer: 1, explain: 'เช่น การหาผู้ขายสำรองทำให้เกิดความเสี่ยงใหม่เรื่องราคาที่สูงขึ้น' },
      { kind: 'retrieval', q: 'ข้อใดถูกต้องเกี่ยวกับ risk register', options: ['ทำครั้งเดียวตอนเริ่มโครงการ', 'ต้องทบทวนตลอดโครงการ', 'ใส่เฉพาะความเสี่ยงที่เกิดขึ้นแล้ว', 'ไม่ต้องระบุ owner'], answer: 1, explain: 'ความเสี่ยงเปลี่ยนตลอด register จึงต้องทบทวนสม่ำเสมอ' },
      { kind: 'apply', q: 'Water: 12 สถานีอาจไม่มีสัญญาณ 4G (P สูง, I สูง) response ใดดีที่สุดตอนวางแผน', options: ['Accept แล้วค่อยแก้ตอนติดตั้ง', 'Mitigate: สำรวจสัญญาณก่อนออกแบบ และเตรียมทางเลือก LoRaWAN สำหรับสถานีเสี่ยง โดยกำหนด owner ชัดเจน', 'Transfer ให้ลูกค้ารับผิดชอบทั้งหมดโดยไม่แจ้ง', 'ไม่ต้องใส่ใน register เพราะยังไม่เกิด'], answer: 1, explain: 'ความเสี่ยงสูงทั้ง P และ I ควรลดลงตั้งแต่ตอนออกแบบ และมี owner ติดตาม' },
    ],
  },
  {
    id: 'W4-1', week: 4, title: 'Integrated Change Control', ka: 'Integration',
    hook: 'กรรมการตรวจรับขอรายงานเพิ่มที่ไม่มีใน TOR วิศวกรรับปากด้วยวาจา ผ่านไปสามเดือน งานเพิ่มนี้กินเวลาทีมไปสองสัปดาห์โดยไม่มีใครจ่าย',
    core: `<p><b>ลำดับ:</b> Change Request → <b>Impact analysis</b> (scope / time / cost / quality / risk) → <b>CCB</b> อนุมัติหรือปฏิเสธ → ปรับ baseline → แจ้ง stakeholder → บันทึก change log</p>
<p>ทุก change ต้องผ่านกระบวนการนี้ <b>แม้ไม่เพิ่มเงิน</b> เพราะอาจกระทบเวลาหรือความเสี่ยง</p>`,
    example: '<p><b>S1-Solar:</b> PEA เปลี่ยน grid code ต้องเพิ่ม PPC → CR + impact (+1.2 ล้าน, +3 สัปดาห์, เสี่ยงกระทบ COD) → CCB อนุมัติ → ปรับ baseline → ลูกค้าเซ็น variation order</p>',
    questions: [
      { kind: 'retrieval', q: 'ใครเป็นผู้อนุมัติหรือปฏิเสธ change request', options: ['วิศวกรผู้รับเรื่อง', 'CCB (Change Control Board)', 'ลูกค้าคนเดียว', 'ฝ่ายบัญชี'], answer: 1, explain: 'CCB พิจารณาจาก impact analysis แล้วตัดสินใจ' },
      { kind: 'retrieval', q: 'Impact analysis ควรครอบคลุมอะไร', options: ['เฉพาะต้นทุน', 'Scope, เวลา, ต้นทุน, คุณภาพ และความเสี่ยง', 'เฉพาะความพึงพอใจของลูกค้า', 'เฉพาะเวลา'], answer: 1, explain: 'Change หนึ่งเรื่องกระทบหลายมิติพร้อมกัน' },
      { kind: 'retrieval', q: 'Change ที่ "ไม่เพิ่มเงิน" ต้องผ่าน change control หรือไม่', options: ['ไม่ต้อง', 'ต้อง เพราะอาจกระทบเวลา คุณภาพ หรือความเสี่ยง', 'แล้วแต่ลูกค้า', 'เฉพาะงานภาครัฐ'], answer: 1, explain: 'การไม่เพิ่มเงินไม่ได้แปลว่าไม่มีผลกระทบ' },
      { kind: 'apply', q: 'ลูกค้าโทรมาขอเปลี่ยน architecture ของ final element ใน HIPPS "ด่วน" คุณควรตอบอย่างไร', options: ['"ได้ครับ เดี๋ยวให้ทีมแก้เลย"', '"รับทราบครับ ผมจะทำ CR พร้อม impact ต่อเวลา ต้นทุน และ SIL verification แล้วเสนอ CCB ภายในพรุ่งนี้"', '"เปลี่ยนไม่ได้ครับ สัญญาเซ็นแล้ว"', '"ขอให้คุยกับฝ่ายขายครับ"'], answer: 1, explain: 'รับเรื่องอย่างมืออาชีพ บอกขั้นตอนและกรอบเวลาชัดเจน ไม่รับปากหรือปฏิเสธทันที' },
    ],
  },
  {
    id: 'W4-2', week: 4, title: 'Escalation อย่างมืออาชีพ และ OPA/EEF', ka: 'Integration / Communications',
    hook: 'PM เดินเข้าห้องผู้อำนวยการแล้วพูดว่า "มีปัญหาครับ จะให้ทำยังไงดี" ผู้อำนวยการถามกลับทันทีว่า "แล้วคุณเสนออะไร"',
    core: `<p>Escalate เมื่อปัญหา<b>เกินอำนาจ</b>ของ PM โดยต้องมาพร้อม</p>
<ol><li>ปัญหาและสาเหตุ</li><li>ทางเลือก ≥ 2 ทาง</li><li>ผลกระทบของแต่ละทาง (เวลา/เงิน/คุณภาพ/ความเสี่ยง)</li><li><b>ข้อเสนอของ PM</b></li><li>สิ่งที่ต้องการให้ตัดสิน และภายในเมื่อไร</li></ol>
<p><b>OPA</b> = แผน แม่แบบ และบทเรียนเดิมขององค์กร · <b>EEF</b> = ปัจจัยภายนอก เช่น กฎหมาย ตลาด มาตรฐาน</p>`,
    example: '<p><b>S5-HIPPS:</b> "PFDavg ไม่ถึง SIL 3 มี 2 ทาง: (1) ลด proof test interval เหลือ 1 ปี +0.3 ล้าน ไม่กระทบเวลา แต่โรงงานต้องทดสอบทุกปี (2) 1oo2 valve +1.8 ล้าน +4 สัปดาห์ ผมเสนอทาง (1) พร้อม partial stroke testing ขออนุมัติภายในวันศุกร์"</p>',
    questions: [
      { kind: 'retrieval', q: 'สิ่งที่ "ขาดไม่ได้" เมื่อ escalate คืออะไร', options: ['คำขอโทษ', 'ทางเลือกพร้อมผลกระทบ และข้อเสนอของ PM', 'รายชื่อคนที่ทำผิด', 'อีเมลยาว ๆ'], answer: 1, explain: 'ผู้บริหารต้องการข้อมูลเพื่อตัดสินใจ ไม่ใช่แค่รับรู้ว่ามีปัญหา' },
      { kind: 'retrieval', q: 'ข้อใดเป็น EEF', options: ['แม่แบบรายงานของบริษัท', 'บทเรียนจากโครงการเก่า', 'มาตรฐาน IEC 61511 และกฎหมาย', 'แผนสำรองที่บริษัทเคยทำ'], answer: 2, explain: 'EEF คือปัจจัยแวดล้อมภายนอกที่ทีมควบคุมไม่ได้ ส่วนตัวเลือกอื่นเป็น OPA' },
      { kind: 'retrieval', q: 'เมื่อไรที่ PM ควร escalate', options: ['ทุกครั้งที่มีปัญหา', 'เมื่อการตัดสินใจเกินอำนาจที่ได้รับใน charter', 'ไม่ควร escalate เลย', 'เมื่อทีมไม่ชอบ'], answer: 1, explain: 'ปัญหาที่อยู่ในอำนาจ PM ให้ PM ตัดสินเอง ส่วนที่เกินอำนาจจึง escalate' },
      { kind: 'apply', q: 'เลือกประโยคเปิดที่ดีที่สุดเมื่อ escalate ปัญหา valve ส่งช้า 6 สัปดาห์', options: ['"มีปัญหาใหญ่ครับ ไม่รู้จะทำยังไง"', '"Valve ส่งช้า 6 สัปดาห์ ผมมี 2 ทาง พร้อมผลกระทบ และขอเสนอทาง A เพราะ… ต้องการคำตัดสินภายในวันพุธครับ"', '"ฝ่ายจัดซื้อทำพลาดครับ"', '"ขอเลื่อนโครงการ 6 สัปดาห์ครับ"'], answer: 1, explain: 'มีข้อเท็จจริง ทางเลือก ข้อเสนอ และกำหนดเวลาตัดสินใจ' },
    ],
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
    questions: [
      { kind: 'retrieval', q: 'ถ้า EV > PV แปลว่าอะไร', options: ['เกินงบ', 'เร็วกว่าแผน', 'เงินเหลือ', 'ช้ากว่าแผน'], answer: 1, explain: 'EV เทียบ PV บอกเรื่องเวลาเท่านั้น สรุปเรื่องเงินไม่ได้' },
      { kind: 'retrieval', q: 'S3-Water: PV 12.5, EV 10, AC 10 ค่า SPI และ CPI คือข้อใด', options: ['SPI 0.80, CPI 1.00', 'SPI 1.25, CPI 1.00', 'SPI 0.80, CPI 0.80', 'SPI 1.00, CPI 0.80'], answer: 0, explain: 'SPI = 10/12.5 = 0.80 และ CPI = 10/10 = 1.00 คือช้า แต่ไม่เกินงบ' },
      { kind: 'retrieval', q: 'โครงการที่ SPI ต่ำ แต่ CPI = 1.00 มักเกิดจากอะไร', options: ['ใช้เงินฟุ่มเฟือย', 'รออุปกรณ์ รออนุญาต หรือขาดคน', 'ราคาวัสดุขึ้น', 'จ่ายค่า OT มาก'], answer: 1, explain: 'งานเดินช้า แต่เงินที่จ่ายไปได้งานคืนมาเต็มมูลค่า มักเป็นปัญหาเรื่องการรอ' },
      { kind: 'apply', q: 'เลือกรายงานถึง CFO สำหรับ S5-HIPPS ที่ดีที่สุด', options: ['"ช้านิดหน่อยครับ แต่จะเร่งให้ทัน"', '"SPI 0.80 และ CPI 0.89 คือช้ากว่าแผน 20% และใช้เงินเกินมูลค่างานที่ได้ 2 ล้าน ปัญหาหลักคือเวลา แต่ถ้าเร่งงาน ต้นทุนจะเพิ่มขึ้นอีก"', '"งบยังเหลือ 12 ล้านครับ ไม่มีปัญหา"', '"CPI ดีกว่า SPI แปลว่าโครงการไปได้ดีครับ"'], answer: 1, explain: 'มีตัวเลข ระบุปัญหาหลัก และบอกผลที่จะตามมา' },
    ],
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
    questions: [
      { kind: 'retrieval', q: 'VAC เป็นค่าลบหมายความว่าอะไร', options: ['คาดว่าจะเกินงบเมื่อจบ', 'คาดว่าจะเสร็จช้า', 'คาดว่าจะเหลืองบ', 'โครงการเร็วกว่าแผน'], answer: 0, explain: 'VAC = BAC − EAC ถ้าค่าลบ แปลว่า EAC มากกว่างบ' },
      { kind: 'retrieval', q: 'S2-Biogas: BAC 12, CPI 0.80 ค่า EAC เท่าไร', options: ['9.6 ล้าน', '15 ล้าน', '12.8 ล้าน', '14.4 ล้าน'], answer: 1, explain: 'EAC = 12 / 0.80 = 15 ล้าน และ VAC = −3 ล้าน' },
      { kind: 'retrieval', q: 'TCPI = 1.17 หมายความว่าอะไร', options: ['โครงการดีมาก', 'งานที่เหลือต้องคุ้มค่ากว่าที่ผ่านมา 17% ถึงจะจบในงบ', 'เกินงบ 17%', 'เร็วกว่าแผน 17%'], answer: 1, explain: 'TCPI > 1 แปลว่าต้องทำงานคุ้มค่ากว่าเดิม ซึ่งมักทำได้ยากเมื่อ CPI ปัจจุบันเพียง 0.89' },
      { kind: 'apply', q: 'BOD ถามว่า "HIPPS จะขาดทุนไหม" คำตอบใดดีที่สุด', options: ['"ไม่ขาดทุนครับ เดี๋ยวกู้คืนได้"', '"ถ้าทำงานแบบนี้ต่อไป EAC จะอยู่ประมาณ 33.75 ล้าน เกินงบ 3.75 ล้าน งานที่เหลือต้องได้ TCPI 1.17 ถึงจะจบในงบ ซึ่งยาก ผมเสนอให้ใช้ contingency และทบทวนทางเลือก"', '"ยังไม่รู้ครับ ต้องรอจบก่อน"', '"ขาดทุน 18 ล้านครับ"'], answer: 1, explain: 'ตอบด้วย EAC, VAC และ TCPI ประเมินความเป็นไปได้ตรง ๆ แล้วเสนอทางเลือก' },
    ],
  },
  {
    id: 'W6-1', week: 6, title: 'QA vs QC, ITP, FAT/SAT', ka: 'Quality',
    hook: 'ลูกค้าขอข้าม FAT บางส่วนเพื่อให้ทัน turnaround "ไปเจอปัญหาที่หน้างานค่อยแก้ก็ได้" ฟังดูประหยัดเวลา แต่จริงหรือ',
    core: `<ul><li><b>QA</b> = กระบวนการเพื่อ<b>ป้องกัน</b>ข้อผิดพลาด · <b>QC</b> = ตรวจผลงานเพื่อ<b>ค้นหา</b>ข้อผิดพลาด</li>
<li><b>ITP</b> (Inspection &amp; Test Plan) กำหนดว่าจะตรวจอะไร เมื่อไร และใครเป็นพยาน</li>
<li><b>FAT</b> ทดสอบที่โรงงานผู้ผลิต · <b>SAT</b> ทดสอบที่หน้างานหลังติดตั้ง</li>
<li><b>Cost of quality:</b> แก้ที่หน้างานแพงกว่าแก้ตอน FAT หลายเท่า</li></ul>`,
    example: '<p><b>S4-CEMS:</b> RATA รอบแรกไม่ผ่านที่หน้างาน ต้องเรียกผู้ผลิตกลับมา เสียเวลา 3 สัปดาห์ ถ้า FAT ตรวจ calibration ของ analyzer ครบตาม ITP ปัญหานี้จะถูกพบตั้งแต่ที่โรงงาน</p>',
    questions: [
      { kind: 'retrieval', q: 'การ audit กระบวนการทำงานของทีมเป็น QA หรือ QC', options: ['QA', 'QC', 'ไม่ใช่ทั้งสอง', 'เป็นทั้งสอง'], answer: 0, explain: 'การตรวจกระบวนการเพื่อป้องกันปัญหาเป็น QA' },
      { kind: 'retrieval', q: 'FAT ทำที่ไหน', options: ['หน้างานลูกค้า', 'โรงงานผู้ผลิตหรือผู้ประกอบ', 'สำนักงาน PM', 'หน่วยงานกำกับ'], answer: 1, explain: 'Factory Acceptance Test ทำก่อนส่งของ' },
      { kind: 'retrieval', q: 'ทำไมไม่ควรข้าม FAT ไปแก้ที่ SAT', options: ['เพราะกฎหมายห้าม', 'เพราะการแก้ที่หน้างานแพงและเสี่ยงต่อ schedule มากกว่า', 'เพราะลูกค้าไม่ชอบ', 'ไม่มีเหตุผล ข้ามได้'], answer: 1, explain: 'Cost of quality: ยิ่งพบปัญหาช้า ต้นทุนการแก้ยิ่งสูง' },
      { kind: 'apply', q: 'ลูกค้าขอข้าม FAT ของ logic solver ใน HIPPS เพื่อให้ทัน turnaround คุณควรทำอย่างไร', options: ['ตกลงข้ามไป', 'ปฏิเสธการข้าม และเสนอให้ทำ FAT แบบเร่ง เช่น ทำเป็นกะ หรือให้ลูกค้าส่งตัวแทนเป็นพยานทางออนไลน์ เพื่อลดเวลาโดยไม่ลดขอบเขตการทดสอบ', 'ข้ามเฉพาะส่วนที่ยาก', 'ให้ลูกค้าเซ็นรับผิดชอบแล้วข้าม'], answer: 1, explain: 'ลดเวลาด้วยการจัดการ ไม่ใช่ด้วยการลดการทดสอบที่เป็นข้อกำหนดด้าน safety' },
    ],
  },
  {
    id: 'W6-2', week: 6, title: 'Safety Lifecycle ในแผนโครงการ (IEC 61511)', ka: 'Quality / Risk / Ethics',
    hook: 'ผู้จัดการโรงงานบอกว่า "ใส่ valve ที่ไม่มี certificate ไปก่อน ผมเซ็นรับผิดชอบเอง" คำถามคือความรับผิดชอบทางวิชาชีพโอนให้คนอื่นได้หรือไม่',
    core: `<p><b>Safety lifecycle:</b> HAZOP/LOPA → <b>SRS</b> → Design → <b>SIL verification</b> (PFDavg, architecture, proof test interval) → <b>FAT</b> → <b>SAT</b> → Validation → O&amp;M/<b>proof test</b></p>
<ul><li>ขั้นตอนเหล่านี้คือ <b>constraint ของ schedule</b> ไม่ใช่ตัวแปรที่ตัดทิ้งได้</li>
<li>อุปกรณ์ต้องมีหลักฐานความเหมาะสม เช่น certificate ตาม IEC 61508 หรือ prior use ที่มีข้อมูลรองรับ "สเปกใกล้กัน" ยังไม่พอ</li>
<li>SIL 3 (low demand): PFDavg ต้องอยู่ระหว่าง 10⁻⁴ ถึง &lt; 10⁻³</li></ul>`,
    example: '<p><b>S5-HIPPS:</b> PFDavg = 1.4×10⁻³ ไม่ถึง SIL 3 ทางเลือก: ลด proof test interval หรือเปลี่ยนเป็น 1oo2 valve → ทำ CR + re-verification ก่อน SAT</p>',
    questions: [
      { kind: 'retrieval', q: 'SRS ย่อมาจากอะไร และมาก่อนหรือหลัง design', options: ['Safety Requirements Specification, มาก่อน design', 'System Review Sheet, มาหลัง FAT', 'Safety Risk Score, มาหลัง SAT', 'Site Readiness Survey, มาก่อน HAZOP'], answer: 0, explain: 'SRS ระบุข้อกำหนดของ SIF ซึ่งเป็นฐานของการออกแบบ' },
      { kind: 'retrieval', q: 'PFDavg = 1.4×10⁻³ ผ่าน SIL 3 (low demand) หรือไม่', options: ['ผ่าน', 'ไม่ผ่าน เพราะ SIL 3 ต้องต่ำกว่า 10⁻³', 'ผ่าน ถ้าลูกค้ายอมรับ', 'ไม่เกี่ยวกับ SIL'], answer: 1, explain: 'SIL 3 ต้องมี PFDavg < 10⁻³ ค่า 1.4×10⁻³ อยู่ในช่วงของ SIL 2' },
      { kind: 'retrieval', q: 'การลด proof test interval ส่งผลต่อ PFDavg อย่างไร', options: ['PFDavg สูงขึ้น', 'PFDavg ลดลง', 'ไม่มีผล', 'ทำให้ต้องเปลี่ยน SIL'], answer: 1, explain: 'ทดสอบบ่อยขึ้น ความล้มเหลวแฝงถูกพบเร็วขึ้น PFDavg จึงลดลง แต่โรงงานต้องรับภาระทดสอบเพิ่ม' },
      { kind: 'apply', q: 'ลูกค้าเสนอเซ็นรับผิดชอบเพื่อใช้ valve ที่ไม่มี SIL certificate คุณในฐานะ PM ตอบอย่างไร', options: ['"ได้ครับ ถ้าคุณเซ็น"', '"ขอบคุณครับ แต่ใช้ไม่ได้ เพราะระบบออกแบบเป็น SIL 3 ผมเสนอ expedite กับผู้ผลิต หาผู้ขายรายอื่นที่มี cert และทำ FAT ส่วนอื่นไปก่อนครับ"', '"ขอเวลาคิดก่อนครับ"', '"ใช้ไปก่อนแล้วไม่ต้องบอกใคร"'], answer: 1, explain: 'ปฏิเสธชัดเจนพร้อมเหตุผล แล้วเสนอทางออกที่ไม่ลดระดับความปลอดภัย' },
    ],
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
    questions: [
      { kind: 'retrieval', q: 'Punch list Category A คืออะไร', options: ['รายการที่ต้องแก้ก่อนส่งมอบ', 'รายการที่แก้หลังส่งมอบได้', 'รายการที่ลูกค้าไม่สนใจ', 'รายการที่ยกเลิกแล้ว'], answer: 0, explain: 'Category A คือสิ่งที่กระทบการใช้งานหรือความปลอดภัย ต้องแก้ก่อนส่งมอบ' },
      { kind: 'retrieval', q: 'Warranty มักเริ่มนับเมื่อไร', options: ['วันเซ็นสัญญา', 'วันที่ลูกค้าออก acceptance certificate', 'วันส่งของถึงหน้างาน', 'วันเริ่ม FAT'], answer: 1, explain: 'การยอมรับอย่างเป็นทางการคือจุดเริ่มของ warranty' },
      { kind: 'retrieval', q: 'ข้อใดไม่ใช่เอกสารส่งมอบทั่วไป', options: ['As-built drawing', 'O&M manual', 'ใบเสนอราคาเริ่มต้น', 'บันทึกการฝึกอบรม'], answer: 2, explain: 'ใบเสนอราคาเป็นเอกสารช่วงเริ่มโครงการ' },
      { kind: 'apply', q: 'SAT ผ่านแล้ว แต่ as-built ยังไม่เสร็จ และทีมถูกเรียกไปโครงการใหม่ คุณควรทำอย่างไร', options: ['ปล่อยทีมไปทั้งหมด as-built ค่อยทำทีหลัง', 'คงคนที่จำเป็นไว้ทำ as-built, O&M manual และ punch list A ให้เสร็จ วางกำหนดส่งที่ชัดเจน แล้วจึงปล่อยทีมที่เหลือ', 'ส่ง drawing เดิมตอนออกแบบแทน as-built', 'ขอให้ลูกค้าทำ as-built เอง'], answer: 1, explain: 'การปิดโครงการเป็นงานที่ต้องมีทรัพยากรรองรับ ไม่อย่างนั้นจะไม่ได้รับเงินงวดสุดท้าย' },
    ],
  },
  {
    id: 'W7-2', week: 7, title: 'Lessons Learned และการอัปเดต OPA', ka: 'Integration',
    hook: 'โครงการ HIPPS ครั้งที่แล้ว valve ส่งช้า ครั้งนี้ก็ส่งช้าอีก เพราะไม่มีใครบันทึกบทเรียนไว้ในที่ที่ทีมใหม่จะหาเจอ',
    core: `<ul><li>เก็บ lessons learned <b>ตลอดโครงการ</b> ไม่ใช่แค่ตอนจบ</li>
<li>รูปแบบ: <b>เหตุการณ์ → ผลกระทบ → สาเหตุราก → สิ่งที่จะทำต่างไป</b></li>
<li>บันทึกลง <b>OPA</b> ขององค์กร เช่น checklist หรือแม่แบบ risk register เพื่อให้โครงการหน้าใช้ได้</li>
<li>เน้นหาสาเหตุเชิงระบบ <b>ไม่ใช่หาคนผิด</b></li></ul>`,
    example: '<p><b>S5-HIPPS:</b> Valve SIL 3 ส่งช้า 6 สัปดาห์ → schedule เลื่อน → สาเหตุราก: ไม่มี long-lead item ใน risk register แม่แบบ → ครั้งหน้า: เพิ่ม "SIL-certified final element" ใน checklist long-lead และสั่งซื้อตั้งแต่ FEED</p>',
    questions: [
      { kind: 'retrieval', q: 'ควรเก็บ lessons learned เมื่อไร', options: ['ตอนปิดโครงการเท่านั้น', 'ตลอดโครงการ', 'เมื่อลูกค้าขอ', 'ไม่จำเป็นต้องเก็บ'], answer: 1, explain: 'ถ้ารอจนจบโครงการ รายละเอียดจะหายไปมาก' },
      { kind: 'retrieval', q: 'บทเรียนที่ดีควรเน้นอะไร', options: ['หาคนรับผิด', 'สาเหตุรากเชิงระบบ และสิ่งที่จะทำต่างไป', 'ความรู้สึกของทีม', 'ตัวเลขกำไร'], answer: 1, explain: 'บทเรียนต้องนำไปใช้ได้จริงในโครงการถัดไป' },
      { kind: 'retrieval', q: 'Lessons learned ควรถูกเก็บไว้ที่ไหน', options: ['อีเมลส่วนตัวของ PM', 'OPA ขององค์กร เช่น คลังบทเรียน checklist และแม่แบบ', 'ไม่ต้องเก็บ', 'ในหัวของทีม'], answer: 1, explain: 'ต้องอยู่ในที่ที่ทีมใหม่ค้นเจอได้' },
      { kind: 'apply', q: 'เลือก lessons learned ที่เขียนได้ดีที่สุด', options: ['"ฝ่ายจัดซื้อทำงานช้า"', '"Valve SIL 3 ส่งช้า 6 สัปดาห์ ทำให้ schedule เลื่อน สาเหตุรากคือไม่มี long-lead item ใน checklist ครั้งหน้าจะเพิ่มลง checklist และสั่งซื้อตั้งแต่ FEED"', '"โครงการนี้ยากมาก"', '"ควรทำงานให้ดีขึ้น"'], answer: 1, explain: 'มีเหตุการณ์ ผลกระทบ สาเหตุราก และการกระทำที่เป็นรูปธรรม' },
    ],
  },
];

const byId = Object.fromEntries(units.map(u => [u.id, u]));

// What the browser is allowed to see.
function publicUnit(u) {
  return {
    id: u.id, week: u.week, title: u.title, ka: u.ka, hook: u.hook, core: u.core, example: u.example,
    questions: u.questions.map((q, i) => ({ index: i, kind: q.kind, q: q.q, options: q.options })),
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
