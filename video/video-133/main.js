// video-133 « Push-ups » — the reel Dg_J8n8K4-j redone in 2D on its own soundtrack (times = the reel's, in seconds).
// A Jenga tower falls one pulled block at a time: every 10 minutes of scrolling. New rule: 10 minutes = 1 push-up, and every
// push-up puts a block back. The reel's app section (rep counting, country battles, its download line) is cut from the audio.
// Ours: on « put the phone down » his phone locks (red padlock, 59:59); then the end card.
import { g, W, H, HOT, seg, ss, eo, clamp, lerp, pop, bg, ground, figure, P, lerpPose, phone, lockBeat, tag, big, subtitle,
  setWords, wordsFrom, loadJSON, ell, rr, rrs, ln, circ, glow, rgba, setGlow, noGlow, run, fadeBlack, cutMap, fmtTimer } from './kit.js';

const CUTS = [[28.24, 37.24]], f = rt => cutMap(CUTS)(rt) ?? CUTS[0][0];
const T = { card: f(39.5) }; T.logo = T.card + .25; const DUR = T.card + 3.3;
const LOCK = f(37.72);
const GY = 1300;
const EVENTS = [{ t: 0, type: 'audio', cuts: CUTS, end: 39.36, fade: .3 }, { t: LOCK, type: 'lock' }, { t: T.card, type: 'card' }, { t: T.logo, type: 'end' }];

const BIG = [   // reel times
  [2.76, 4.34, ['ONE DAY', 'IT *FALLS.*'], 520, 110],
  [4.34, 6.14, ['IT\'S NEVER THE', '*LAST BLOCK.*'], 540, 96],
  [6.14, 7.98, ['IT\'S EVERY', '*10 MINUTES*'], 540, 104],
  [7.98, 9.64, ['LYING THERE...', '*SCROLLING.*'], 540, 96],
  [11.04, 11.86, ['*GET UP.*'], 560, 140],
  [12.58, 15.4, ['10 MIN', '= *1 PUSH-UP*'], 520, 110],
  [15.4, 17.46, ['*1 HOUR*'], 520, 120],
  [17.46, 20.46, ['AVERAGE PERSON:', 'OVER *2 HOURS* A DAY'], 520, 80],
  [20.46, 22.0, ['*14* PUSH-UPS'], 520, 110],
  [22.0, 22.98, ['< *1 MINUTE*'], 520, 120],
  [22.98, 24.78, ['CHECK YOUR', '*SCREEN TIME.*'], 520, 96],
  [24.78, 26.52, ['HOW MANY', 'DO YOU *OWE?*'], 520, 100],
  [26.52, 28.24, ['EVERY PUSH-UP =', '*1 BLOCK BACK.*'], 520, 90],
  [37.24, 38.48, ['PHONE *DOWN.*'], 520, 120],
  [38.48, 39.5, ['GET *DOWN.*'], 520, 120],
];
function headlines(t) {
  const out = [];
  for (const [ra, rb, lines, y, size] of BIG) { const a = f(ra), b = f(rb); if (t >= a && t < b) {
    big(lines, y, size, pop(t, a));
    out.push({ id: 'big', text: lines.join(' ').replaceAll('*', ''), x0: 70, y0: y - size * .6, x1: 1010, y1: y + size * (lines.length - .4) }); } }
  return out;
}

// ---- the tower: 16 rows, 3 blocks each (front: alternating 3 ends / 1 long side); `gone` = set of pulled blocks
const TX = 700, BW = 210, BH = 34;
function tower(x, y, gone = new Set(), fall = 0, back = 0) {
  g.save(); setGlow('rgba(255,255,255,.6)', 10);
  for (let r = 0; r < 16; r++) {
    const yy = y - (r + 1) * BH; let ox = 0, oy = 0, rot = 0;
    if (fall > 0) { const k = eo(clamp(fall * 1.6 - (15 - r) * .03)); ox = k * (60 + r * 26); oy = k * (r * BH * .9 + 20 * Math.sin(r)); rot = k * (.4 + r * .05); }
    g.save(); g.translate(x + ox, yy + oy + BH / 2); g.rotate(rot);
    if (r % 2 === 0) for (let i = 0; i < 3; i++) { if (gone.has(r * 3 + i)) continue; rrs(-BW / 2 + i * BW / 3 + 3, -BH / 2 + 2, BW / 3 - 6, BH - 4, 4, '#f6f6f4', 4); }
    else if (!gone.has(r * 3 + 1)) rrs(-BW / 2 + 3, -BH / 2 + 2, BW - 6, BH - 4, 4, '#f6f6f4', 4);
    g.restore();
  }
  noGlow(); g.restore();
}
const PULLED = [7, 13, 22, 4, 28, 34, 16, 40];   // pulled in this order, every ~0.3 s from 0.86
function pulledAt(t, t0 = .86, dt = .3) { const s = new Set(); PULLED.forEach((b, i) => { if (t >= t0 + i * dt) s.add(b); }); return s; }
// a push-up rep: period p, starting t0 (plankUp ↔ plankDown)
function pushup(x, y, s, t, t0, p = .7, opt = {}) { const k = t < t0 ? 0 : .5 - .5 * Math.cos((t - t0) / p * Math.PI * 2); return figure(x, y, s, lerpPose(P.plankUp, P.plankDown, k), opt); }
function miniPush(x, y, s, t, ph) { const k = .5 - .5 * Math.cos(t * 6 + ph); figure(x, y, s, lerpPose(P.plankUp, P.plankDown, k), { w: 22 }); }

// ---- shots (film time = f(reel time))
function jenga(t) {   // 0–2.76: he pulls blocks from the tower, one after another
  bg(t); ground(GY);
  tower(TX, GY, pulledAt(t));
  const reach = .5 + .5 * Math.sin(t * Math.PI / .3); const F = figure(390, GY, 1.2, lerpPose(P.stand, P.point, .55 + .45 * reach));
  const last = PULLED.findLastIndex((b, i) => t >= .86 + i * .3); if (last >= 0) { const age = t - (.86 + last * .3); if (age < .3) rr(F.hand[0] - 10 - age * 200, F.hand[1] - 10 + age * 300, 60, 26, 4, '#f6f6f4'); }
}
function falls(t) {   // 2.76–4.34: one day it falls
  bg(t); ground(GY); tower(TX, GY, pulledAt(t), seg(t, 3.2, 4.2)); figure(330, GY, 1.2, lerpPose(P.stand, P.slump, ss(seg(t, 3.4, 3.9))));
}
function lastBlock(t) {   // 4.34–6.14: never the last block — the rubble, one block in the light
  bg(t); ground(GY);
  for (let i = 0; i < 22; i++) { const x = 230 + ((i * 137) % 620), y = GY - 18 - (i % 4) * 30; g.save(); g.translate(x, y); g.rotate((i * 1.7) % 1.2 - .6); rrs(-50, -14, i % 3 ? 100 : 200, 28, 4, 'rgba(246,246,244,.55)', 4); g.restore(); }
}
function scrolling(t) {   // 6.14–11.86: lying there, scrolling; every 10 minutes a block slides out; « get up »
  bg(t); ground(GY);
  const n = Math.floor((t - 6.3) / .6) + 1, s = new Set(PULLED.slice(0, clamp(n, 0, 8)));
  tower(820, GY, s);
  const up = ss(seg(t, 11.1, 11.6)); const F = figure(330, GY, 1.2, lerpPose(P.lie, P.plankUp, up));
  if (up < .5) phone(F.hand[0] + 10, F.hand[1] - 40, .5, .2, { t });
  else phone(560, GY - 14, .4, Math.PI / 2, { t });
  if (t >= 9.64 && t < 11.04) { g.save(); g.globalAlpha = pop(t, 9.64); tag(330, GY - 260, 'BRO.', { size: 34, red: true }); g.restore(); }
}
function rule(t) {   // 11.86–15.4: new rule — 10 minutes of screen time = 1 push-up
  bg(t); ground(GY); pushup(440, GY, 1.4, t, 12.6, .8);
  g.save(); setGlow('rgba(255,255,255,.6)', 10); rrs(150, 760, 780, 90, 20, '#f6f6f4', 5); rr(160, 770, 760 * seg(t, 12.58, 13.56), 70, 14, HOT); noGlow();
  g.fillStyle = '#f6f6f4'; g.font = '900 40px Figtree'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('10:00', 540, 900); g.restore();
}
function hour(t) {   // 15.4–17.46: one hour on your phone = six push-ups
  bg(t); ground(GY);
  for (let i = 0; i < 6; i++) { const x = 150 + i * 132, on = t >= 15.5 + i * .17; g.save(); setGlow(on ? rgba(HOT, .8) : 'rgba(255,255,255,.5)', 12); rrs(x, 640, 116, 64, 12, '#f6f6f4', 4); if (on) rr(x + 6, 646, 104, 52, 8, i === 5 ? HOT : '#f6f6f4'); noGlow();
    g.fillStyle = on && i < 5 ? '#111' : '#f6f6f4'; g.font = '900 28px Figtree'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('10', x + 58, 672); g.restore(); }
  for (let i = 0; i < 6; i++) if (t >= 16.54 + i * .03) miniPush(170 + i * 150, 960, .55, t, i);
  const n = t < 16.54 ? 0 : 6; g.save(); g.fillStyle = '#f6f6f4'; g.font = '900 40px Figtree'; g.textAlign = 'center'; g.fillText('PUSH-UPS', 540, 1080); g.fillStyle = HOT; g.font = '900 150px Figtree'; g.fillText(String(n), 540, 1230); g.restore();
}
function average(t) {   // 17.46–20.46: the average person, over two hours a day on social media
  bg(t);
  const k = seg(t, 18.58, 19.9); g.save(); setGlow('rgba(255,255,255,.6)', 12);
  g.beginPath(); g.arc(540, 1050, 230, 0, Math.PI * 2); g.strokeStyle = 'rgba(246,246,244,.3)'; g.lineWidth = 34; g.stroke();
  g.beginPath(); g.arc(540, 1050, 230, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * (2 / 24) * eo(k) * 1.15); g.strokeStyle = HOT; g.lineWidth = 34; g.stroke(); noGlow();
  g.fillStyle = '#f6f6f4'; g.font = '900 64px Figtree'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('24 H', 540, 1050);
  g.fillStyle = 'rgba(246,246,244,.55)'; g.font = '600 26px Figtree'; g.fillText('Global average, DataReportal (Digital report)', 540, 1360); g.restore();
}
function fourteen(t) {   // 20.46–22.98: that's 14 push-ups, less than one minute
  bg(t);
  for (let i = 0; i < 14; i++) if (t >= 20.7 + i * .05) miniPush(150 + (i % 7) * 130, 760 + Math.floor(i / 7) * 130, .5, t, i);
  if (t >= 22.0) { const k = seg(t, 22.0, 22.98); g.save(); setGlow('rgba(255,255,255,.6)', 12); circ(540, 1180, 170, '#f6f6f4', 8); noGlow();
    const a = -Math.PI / 2 + k * Math.PI * 2 * .25; ln([540, 1180, 540 + Math.cos(a) * 140, 1180 + Math.sin(a) * 140], 8, HOT); ell(540, 1180, 12, 12, '#f6f6f4');
    g.fillStyle = '#f6f6f4'; g.font = '900 44px Figtree'; g.textAlign = 'center'; g.fillText('0:' + String(Math.floor(k * 15)).padStart(2, '0'), 540, 1290); g.restore(); }
}
function screenTime(t) {   // 22.98–26.52: check your screen time right now — how many do you owe?
  bg(t); const k = pop(t, 23.1);
  g.save(); g.globalAlpha = k; setGlow('rgba(255,255,255,.7)', 16); rr(330, 760, 420, 640, 40, '#0d0d10'); rrs(330, 760, 420, 640, 40, '#f6f6f4', 6); noGlow();
  g.fillStyle = '#f6f6f4'; g.font = '800 34px Figtree'; g.textAlign = 'left'; g.fillText('Screen Time', 375, 840); g.fillStyle = 'rgba(246,246,244,.6)'; g.font = '700 22px Figtree'; g.fillText('DAILY AVERAGE', 375, 880);
  g.fillStyle = '#f6f6f4'; g.font = '900 64px Figtree'; g.fillText('?h ??m', 375, 950);
  const hs = [.5, .7, .45, .9, .6, .75, 1]; hs.forEach((h, i) => { const hh = 300 * h * seg(t, 23.4 + i * .08, 23.9 + i * .08); rr(380 + i * 50, 1340 - hh, 30, hh, 6, i === 6 ? HOT : '#f6f6f4'); });
  g.restore();
}
function blockBack(t) {   // 26.52–28.24: every push-up puts a block back
  bg(t); ground(GY);
  const s = new Set(PULLED); const reps = [26.9, 27.5, 28.1]; reps.forEach((r, i) => { if (t >= r + .25) s.delete(PULLED[7 - i]); });
  tower(780, GY, s); pushup(330, GY, 1.2, t, 26.55, .6);
  reps.forEach((r, i) => { const k = seg(t, r - .1, r + .25); if (k > 0 && k < 1) { const b = PULLED[7 - i], row = Math.floor(b / 3); rr(lerp(560, 780 - 30, eo(k)), lerp(GY - 300, GY - (row + 1) * BH + 4, eo(k)), 60, 26, 4, '#f6f6f4'); } });
}
function phoneDown(t) {   // film 28.24 →: « So put the phone down » — the phone locks; « and get down » — he drops into a push-up
  bg(t); ground(GY);
  const drop = f(38.48);
  if (t < drop) { lockBeat(t, LOCK, 540, 1000, 1.9, 0); return; }
  phone(760, GY - 16, .5, Math.PI / 2, { screen: 'lock', timer: fmtTimer(3599 - Math.floor(Math.max(0, t - LOCK - .6))) });
  pushup(400, GY, 1.3, t, drop + .3, .7);
}

const SHOTS = [[0, jenga], [2.76, falls], [4.34, lastBlock], [6.14, scrolling], [11.86, rule], [15.4, hour], [17.46, average], [20.46, fourteen],
  [22.98, screenTime], [26.52, blockBack], [37.24, phoneDown]].map(([a, fn]) => [f(a), fn]);
function draw(t) {
  let s = SHOTS[0][1]; for (const [a, fn] of SHOTS) if (t >= a) s = fn; s(t);
  fadeBlack(t, T.card - .35, .35, true);
  const boxes = headlines(t); boxes.push(subtitle(t, 300));
  return boxes;
}

const asr = await loadJSON('assets/words.json');
setWords(wordsFrom(asr, CUTS, 39.4, { 'pushup.': 'push-up.', 'pushups.': 'push-ups.', 'pushups,': 'push-ups,', 'pushup': 'push-up', 'pushups': 'push-ups' }));
run({ DUR, T, EVENTS, draw });
