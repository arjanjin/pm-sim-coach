// Role-play engine: option shuffling, round view for the browser, and scoring.
// Scenario data (with points, server-side only) lives in scenarios-data.js.

const KA_UNITS = {
  Cost: ['W5-1', 'W5-2'], Schedule: ['W2-2'], Scope: ['W2-1', 'W4-1'], Risk: ['W3-2'],
  Integration: ['W4-1', 'W4-2'], Quality: ['W6-1'], Safety: ['W6-2'], Stakeholder: ['W1-2'],
  Communications: ['W4-2', 'W1-2'], Procurement: ['W3-1'], Resource: ['W2-2'], Closing: ['W7-1', 'W7-2'],
};

const D = require('./scenarios-data');
const scenarios = Object.fromEntries([D.solar, D.biogas, D.water, D.cems, D.hipps].map(s => [s.id, s]));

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
