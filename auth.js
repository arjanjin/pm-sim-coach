// Student ID + PIN login, admin password login, HMAC-signed session cookies,
// and a simple lockout after repeated failed logins.
const crypto = require('crypto');

const SECRET = process.env.SESSION_SECRET || (() => {
  if (process.env.NODE_ENV === 'production') throw new Error('SESSION_SECRET is required in production');
  return 'dev-secret-change-me';
})();
const COOKIE = 'pmsim';
const MAX_AGE_MS = 1000 * 60 * 60 * 12; // 12 hours

function hashPin(pin) {
  const salt = crypto.randomBytes(16);
  const key = crypto.scryptSync(String(pin), salt, 32);
  return `${salt.toString('hex')}:${key.toString('hex')}`;
}
function verifyPin(pin, stored) {
  const [saltHex, keyHex] = String(stored).split(':');
  if (!saltHex || !keyHex) return false;
  const key = crypto.scryptSync(String(pin), Buffer.from(saltHex, 'hex'), 32);
  return crypto.timingSafeEqual(key, Buffer.from(keyHex, 'hex'));
}
function newPin() {
  return String(crypto.randomInt(0, 1000000)).padStart(6, '0');
}

function sign(payload) {
  const body = Buffer.from(JSON.stringify(payload)).toString('base64url');
  const mac = crypto.createHmac('sha256', SECRET).update(body).digest('base64url');
  return `${body}.${mac}`;
}
function unsign(token) {
  if (!token || !token.includes('.')) return null;
  const [body, mac] = token.split('.');
  const expect = crypto.createHmac('sha256', SECRET).update(body).digest('base64url');
  if (mac.length !== expect.length || !crypto.timingSafeEqual(Buffer.from(mac), Buffer.from(expect))) return null;
  try {
    const p = JSON.parse(Buffer.from(body, 'base64url').toString());
    if (!p.exp || p.exp < Date.now()) return null;
    return p;
  } catch { return null; }
}

function parseCookies(req) {
  const out = {};
  for (const part of String(req.headers.cookie || '').split(';')) {
    const i = part.indexOf('=');
    if (i > 0) out[part.slice(0, i).trim()] = decodeURIComponent(part.slice(i + 1).trim());
  }
  return out;
}
// Students and the admin use separate cookies, so the instructor can test as a student
// in the same browser without being logged out of the admin page.
const cookieFor = role => role === 'admin' ? `${COOKIE}_admin` : COOKIE;
function setSession(res, payload) {
  const token = sign({ ...payload, exp: Date.now() + MAX_AGE_MS });
  const secure = process.env.NODE_ENV === 'production' ? '; Secure' : '';
  res.setHeader('Set-Cookie', `${cookieFor(payload.role)}=${encodeURIComponent(token)}; HttpOnly; Path=/; SameSite=Lax; Max-Age=${MAX_AGE_MS / 1000}${secure}`);
}
function clearSession(res) {
  res.setHeader('Set-Cookie', `${COOKIE}=; HttpOnly; Path=/; SameSite=Lax; Max-Age=0`);
}
function getSession(req, role = 'student') {
  const p = unsign(parseCookies(req)[cookieFor(role)]);
  return p && p.role === role ? p : null;
}

function requireStudent(req, res, next) {
  const s = getSession(req);
  if (!s || s.role !== 'student') return res.status(401).json({ error: 'กรุณาเข้าสู่ระบบ' });
  req.studentId = s.sub;
  next();
}
function requireAdmin(req, res, next) {
  const s = getSession(req, 'admin');
  if (!s) return res.status(401).json({ error: 'สำหรับอาจารย์เท่านั้น' });
  next();
}

// Lockout: 5 failures within 15 minutes locks a student ID for 15 minutes.
// Per-IP the limit is much higher, because a whole classroom shares one NAT address.
const fails = new Map();
const WINDOW = 15 * 60 * 1000;
function isLocked(key) {
  const f = fails.get(key);
  const limit = key.startsWith('ip:') ? 40 : 5;
  return f && f.count >= limit && Date.now() - f.first < WINDOW;
}
function recordFail(key) {
  const f = fails.get(key);
  if (!f || Date.now() - f.first > WINDOW) fails.set(key, { count: 1, first: Date.now() });
  else f.count++;
}
function clearFails(key) { fails.delete(key); }

function checkAdminPassword(pw) {
  const expected = process.env.ADMIN_PASSWORD;
  if (!expected) return false;
  const a = crypto.createHash('sha256').update(String(pw)).digest();
  const b = crypto.createHash('sha256').update(expected).digest();
  return crypto.timingSafeEqual(a, b);
}

module.exports = {
  hashPin, verifyPin, newPin, setSession, clearSession, getSession,
  requireStudent, requireAdmin, isLocked, recordFail, clearFails, checkAdminPassword,
};
