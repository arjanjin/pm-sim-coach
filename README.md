# PM Sim Coach — 01068018

เว็บแอป (PWA) สำหรับรายวิชา 01068018 การบริหารโครงการทางวิศวกรรมการวัดคุม

- **Micro learning:** 14 unit (W1-1 ถึง W7-2) แต่ละ unit มี retrieval 3 ข้อและ apply 1 ข้อ
- **Role play แบบ branching:** S5-HIPPS ระดับ 2 จำนวน 6 รอบ ให้คะแนนตาม rubric C1–C5 (60 คะแนน)
- **กันแก้ผล:** ตรวจคำตอบและคำนวณคะแนนบน server เท่านั้น เฉลยและคะแนนของแต่ละตัวเลือกไม่ถูกส่งไปที่เบราว์เซอร์ ตารางผลเป็นแบบเพิ่มได้อย่างเดียว (SQLite trigger กัน UPDATE และ DELETE) role play เลือกแล้วเปลี่ยนไม่ได้ และตัวเลือกถูกสลับลำดับต่อ session
- **Login:** รหัสนักศึกษา + PIN 6 หลัก (เก็บเป็น scrypt hash) ล็อก 15 นาทีเมื่อกรอกผิด 5 ครั้ง
- **หน้าอาจารย์** `/admin.html`: เพิ่มนักศึกษาและสร้าง PIN, รีเซ็ต PIN, สรุปผลทั้งชั้น, ดาวน์โหลด CSV

ไม่ใช้ AI API ระบบจึงไม่มีค่าใช้จ่ายต่อการใช้งาน

## ตัวแปรที่ต้องตั้งใน Railway

| ตัวแปร | ค่า |
|---|---|
| `ADMIN_PASSWORD` | รหัสผ่านหน้าอาจารย์ |
| `SESSION_SECRET` | สตริงสุ่มยาว ๆ (อย่างน้อย 32 ตัวอักษร) |
| `DATA_DIR` | `/data` (path ที่ mount volume) |
| `NODE_ENV` | `production` |

ต้องแนบ **volume** ที่ `/data` ไม่อย่างนั้นข้อมูลจะหายทุกครั้งที่ deploy

## รันในเครื่อง

```bash
npm install
ADMIN_PASSWORD=pw npm start   # http://localhost:3000
npm test                      # 16 tests รวม tamper tests
```

## โครงสร้าง

```
server.js            API และ static files
db.js                SQLite + append-only triggers
auth.js              PIN login, signed cookies, lockout
content/units.js     14 micro units (มีเฉลย อยู่ฝั่ง server)
content/scenarios.js role play แบบ branching (คะแนนต่อตัวเลือก อยู่ฝั่ง server)
public/              หน้าเว็บนักศึกษา หน้าอาจารย์ และ PWA
scripts/test.js      end-to-end tests
```

## เพิ่ม scenario ใหม่

เพิ่ม object ใน `content/scenarios.js` ตามแบบ `hipps` ให้ตัวเลือก `best` ของทุกรอบรวมกันได้ 12 คะแนนในแต่ละเกณฑ์ แล้วรัน `npm test`
