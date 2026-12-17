// video-128 « Skip » — the reel Dg9bJQrtFyO redone in 2D on its own soundtrack (times = the reel's, in seconds).
// A stone skipped across the sea sinks because it slows down; every skip (studying, the gym, a real meal) is a bounce that
// steals speed. Ours: on « One hour of studying » his phone locks (red padlock, 59:59); then the end card.
import { g, W, H, HOT, RED, seg, ss, eo, clamp, lerp, pop, env, bg, ground, water, figure, P, lerpPose, walkPose, phone, lockBeat,
  chair, gauge, tag, big, subtitle, setWords, wordsFrom, loadJSON, ell, rr, rrs, ln, circ, glow, rgba, setGlow, noGlow, run, h2, fadeBlack } from './kit.js';

const T = { card: 65.8 }; T.logo = T.card + .25; const DUR = T.card + 3.3;
const LOCK = 56.5;
const GY = 1250, WY = 1330, EDGE = 560;   // ground, water line, cliff edge
const EVENTS = [{ t: 0, type: 'audio', cuts: [], end: 65.71, fade: .35 }, { t: LOCK, type: 'lock' }, { t: T.card, type: 'card' }, { t: T.logo, type: 'end' }];

// big headlines [from, to, lines, y, size] — '*' marks the red words
const BIG = [
  [2.2, 6.0, ['IT DOESN\'T SINK', 'BECAUSE IT\'S *HEAVY.*'], 560, 84],
  [7.2, 8.16, ['*YOU DO.*'], 760, 150],
  [11.34, 12.52, ['YOU *SCROLL*', 'INSTEAD.'], 560, 100],
  [13.48, 14.56, ['YOU *GAME*', 'INSTEAD.'], 560, 100],
  [15.9, 16.84, ['*FAST FOOD*', 'AGAIN.'], 560, 100],
  [16.84, 20.62, ['EVERY SKIP', '*FEELS LIKE A BOUNCE.*'], 560, 84],
  [21.9, 23.34, ['YOUR *DOWNFALL.*'], 560, 100],
  [33.82, 36.54, ['PEOPLE *FEAR* ME...'], 560, 96],
  [38.16, 42.84, ['EVERY BOUNCE', '*STEALS SPEED.*'], 540, 92],
  [46.2, 48.3, ['*MISSING 1 DAY...*', 'BARELY CHANGED.'], 540, 84],
  [48.3, 51.36, ['ONE SKIP', 'DOESN\'T SINK YOU.'], 560, 92],
  [55.28, 56.18, ['BUT IT *WORKS*', 'BOTH WAYS.'], 560, 96],
  [56.18, 61.54, ['*1 HOUR* OF STUDYING.'], 540, 84],
  [63.52, 65.8, ['A STONE ONLY *SINKS*', 'WHEN IT *STOPS.*'], 560, 80],
];
function headlines(t) {
  const out = [];
  for (const [a, b, lines, y, size] of BIG) if (t >= a && t < b) {
    big(lines, y, size, pop(t, a));
    out.push({ id: 'big', text: lines.join(' ').replaceAll('*', ''), x0: 70, y0: y - size * .6, x1: 1010, y1: y + size * (lines.length - .4) });
  }
  return out;
}

// ---- the stone and its ripples
function stone(x, y, s, a = 1) { setGlow('rgba(255,255,255,.8)', 16); ell(x, y, 26 * s, 12 * s, `rgba(246,246,244,${a})`); noGlow(); }
function ripple(x, y, age, s = 1) { if (age < 0 || age > 2.2) return; const k = age / 2.2; g.save(); g.globalAlpha = (1 - k) * .8; g.beginPath(); g.ellipse(x, y, (30 + 160 * eo(k)) * s, (8 + 30 * eo(k)) * s, 0, 0, Math.PI * 2); g.strokeStyle = '#ffffff'; g.lineWidth = 3 * s; g.stroke(); g.restore(); }
// a throw from (x0, y0): bounces on the water line, each hop shorter and lower; sinks after the last one
function skip(t, t0, x0, y0, n = 5, len = 150, up = 150, wy = WY) {
  const hops = []; let x = x0, tt = t0 + .45;   // first flight
  for (let i = 0; i < n; i++) { const L_ = len * Math.pow(.72, i); hops.push({ x0: x, x1: x + L_, t0: tt, t1: tt + .42 * Math.pow(.8, i), h: up * Math.pow(.55, i + 1) }); x += L_; tt = hops[i].t1; }
  const first = { x0: x0, x1: x0 + len * 1.3, t0, t1: t0 + .45 }; hops.forEach(h => { h.x0 += len * 1.3; h.x1 += len * 1.3; });
  hops.forEach(h => ripple(h.x0, wy, t - h.t0)); const end = hops[n - 1]; ripple(end.x1, wy, t - end.t1);
  if (t < t0) return; let px, py;
  if (t < first.t1) { const k = seg(t, first.t0, first.t1); px = lerp(first.x0, first.x1, k); py = lerp(y0, wy, k * k); }
  else { const h = hops.find(h_ => t < h_.t1); if (h) { const k = seg(t, h.t0, h.t1); px = lerp(h.x0, h.x1, k); py = wy - Math.sin(Math.PI * k) * h.h; }
    else { const k = seg(t, end.t1, end.t1 + .5); if (k >= 1) return; px = end.x1; py = wy + 6 + k * 30; stone(px, py, 1, 1 - k); return; } }
  stone(px, py, 1); return [px, py];
}
function cliff(t) { ground(GY, 0, EDGE); g.save(); setGlow('rgba(255,255,255,.6)', 12); ln([EDGE, GY, EDGE + 30, WY], 5, '#f6f6f4'); g.restore(); noGlow(); water(WY, t); }

// ---- shots
function sunset(t) {   // 0–6: the sea at sunset, a stone skipping toward the sun, slowing, sinking
  const sky = g.createLinearGradient(0, 0, 0, 1000); sky.addColorStop(0, '#24183a'); sky.addColorStop(.55, '#a4486a'); sky.addColorStop(1, '#f39a4a'); g.fillStyle = sky; g.fillRect(0, 0, W, 1000);
  glow(540, 960, 520, '#ffd89a', .55); ell(540, 990, 95, 95, '#fff1c8');
  const sea = g.createLinearGradient(0, 1000, 0, H); sea.addColorStop(0, '#c46a4d'); sea.addColorStop(.3, '#5a2f3e'); sea.addColorStop(1, '#170f1c'); g.fillStyle = sea; g.fillRect(0, 1000, W, H - 1000);
  for (let i = 0; i < 46; i++) { const y = 1010 + Math.pow(i / 46, 1.6) * 900, w = 40 + i * 5 + Math.sin(t * 2 + i) * 14; g.fillStyle = `rgba(255,214,150,${.5 - i / 110})`; g.fillRect(540 - w / 2 + Math.sin(i * 7 + t * 1.5) * 10, y, w, 3 + i * .12); }
  const C = [.7, 1.55, 2.3, 2.95, 3.5, 3.95, 4.3], X = [250, 380, 470, 535, 575, 600, 612], Y = [1600, 1390, 1250, 1160, 1100, 1065, 1048];
  C.forEach((c, i) => { const age = t - c; if (age > 0 && age < 2.2) { const k = age / 2.2, s = lerp(1, .25, i / 6); g.save(); g.globalAlpha = (1 - k) * .7; g.beginPath(); g.ellipse(X[i], Y[i], (20 + 150 * eo(k)) * s, (5 + 26 * eo(k)) * s, 0, 0, Math.PI * 2); g.strokeStyle = '#fff3dc'; g.lineWidth = 3; g.stroke(); g.restore(); } });
  let px, py, s, a = 1;
  if (t < C[0]) { const k = seg(t, 0, C[0]); px = lerp(90, X[0], k); py = lerp(1760, Y[0], k) - Math.sin(Math.PI * k) * 120; s = 1.1; }
  else if (t < C[6]) { let i = 0; while (t >= C[i + 1]) i++; const k = seg(t, C[i], C[i + 1]); px = lerp(X[i], X[i + 1], k); py = lerp(Y[i], Y[i + 1], k) - Math.sin(Math.PI * k) * 140 * Math.pow(.55, i); s = lerp(1, .25, (i + k) / 6); }
  else { const k = seg(t, C[6], C[6] + 1.2); px = X[6]; py = Y[6] + 4 + k * 10; s = .25; a = 1 - k; }
  if (a > 0) ell(px, py, 30 * s, 13 * s, `rgba(30,20,26,${a})`);
}
function onBlack(t) { g.fillStyle = '#060607'; g.fillRect(0, 0, W, H); }
function cliffFigure(t, pose, opt = {}) { const F = figure(400, GY, 1, pose, opt); return F; }
function skips(t) {   // 10.38–16.84: each skip leaves the cliff as a stone; what he does instead stays with him
  bg(t); cliff(t);
  const tags = [[10.38, 'STUDYING'], [12.52, 'THE GYM'], [14.56, 'REAL MEAL']];
  tags.forEach(([a, label]) => { const p = skip(t, a, 440, 1080, 5, 120, 120); if (p && t < a + 2.4) tag(p[0], p[1] - 60, label, { size: 26 }); });
  const pose = t < 11.34 ? lerpPose(P.stand, P.point, ss(seg(t, 10.1, 10.45))) : P.standPhone;
  const F = cliffFigure(t, pose);
  if (t >= 11.34) phone(F.hand[0] + 26, F.hand[1] - 30, .55, -.1, { t });
  if (t >= 13.48) { g.save(); setGlow('rgba(255,255,255,.7)', 14); rrs(170, 1170, 110, 64, 26, '#f6f6f4', 6); ell(200, 1202, 8, 8, '#f6f6f4'); ell(250, 1202, 8, 8, HOT); g.restore(); noGlow(); }   // a game pad at his feet
  if (t >= 15.9) burger(300, 1222, .8);
}
function burger(x, y, s) { g.save(); g.translate(x, y); g.scale(s, s); setGlow('rgba(255,255,255,.6)', 10); g.beginPath(); g.ellipse(0, -14, 44, 28, 0, Math.PI, 0); g.fillStyle = '#f6f6f4'; g.fill(); rr(-46, -12, 92, 10, 5, HOT); rr(-44, 2, 88, 12, 6, '#f6f6f4'); noGlow(); g.restore(); }
function bounce(t) {   // 16.84–20.62: one stone labelled SKIP, bouncing on and on, lightly
  bg(t); water(WY, t);
  const k = (t - 16.84) / 3.78, x = lerp(120, 980, k), hop = (t - 16.84) % .63, h = Math.sin(Math.PI * hop / .63) * 120;
  for (let i = 0; i < 6; i++) { const ct = 16.84 + i * .63; ripple(lerp(120, 980, (ct - 16.84) / 3.78), WY, t - ct); }
  stone(x, WY - h, 1.2); tag(x, WY - h - 64, 'SKIP', { size: 26 });
}
function comfy(t) {   // 20.62–33.82: reclined in a chair at the edge, phone up; what one night / one round / one burger becomes
  bg(t); cliff(t); chair(380, GY, 1, true);
  const F = figure(400, GY + 6, 1, P.recline, {}); phone(F.hand[0] + 22, F.hand[1] - 30, .55, -.35, { t });
  burger(250, GY - 6, .7);
  const cards = [[23.34, 'SCROLL', '1 NIGHT', 'SEMESTER', 25.0], [25.7, 'GAMES', '1 ROUND', 'WEEKEND', 26.9], [27.28, 'BURGER', '1 MEAL', 'NO BREATH', 28.9]];
  cards.forEach(([a, head, from, to, flip], i) => { if (t < a || t >= 30.44) return; const x = 200 + i * 340, y = 660, k = pop(t, a), f = ss(seg(t, flip, flip + .35));
    g.save(); g.globalAlpha = k; g.translate(x, y + (1 - k) * 30); rr(-140, 0, 280, 190, 18, '#f6f6f4'); rr(-140, 0, 280, 56, 18, HOT); g.fillRect(-140, 36, 280, 20);
    g.fillStyle = '#fff'; g.font = '900 34px Figtree'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(head, 0, 30);
    g.fillStyle = '#111'; g.font = '900 44px Figtree'; g.globalAlpha = k * (1 - f); g.fillText(from, 0, 124); g.globalAlpha = k * f; g.fillStyle = HOT; g.fillText(to, 0, 124); g.restore(); });
  if (t >= 30.44) {   // the comments: « not you again »
    const k = pop(t, 30.44); g.save(); g.globalAlpha = k; rr(130, 600, 820, 520, 30, '#121216'); rrs(130, 600, 820, 520, 30, '#f6f6f4', 4);
    g.fillStyle = '#f6f6f4'; g.font = '800 40px Figtree'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillText('Comments', 180, 660);
    ['not you again', 'NOT YOU AGAIN', 'bro not you again', 'why are you everywhere'].forEach((s, i) => { const a = pop(t, 32.94 + i * .22); if (a <= 0) return; g.globalAlpha = k * a; ell(205, 760 + i * 92, 28, 28, ['#555', '#777', '#666', '#888'][i]); g.fillStyle = '#f6f6f4'; g.font = '700 40px Figtree'; g.fillText(s, 260, 760 + i * 92); });
    g.restore();
  }
}
function spotlight(t) {   // 33.82–36.54
  bg(t); cliff(t); chair(380, GY, 1, true);
  g.save(); const gr = g.createLinearGradient(0, 0, 0, GY); gr.addColorStop(0, 'rgba(255,255,255,.04)'); gr.addColorStop(1, 'rgba(255,255,255,.22)');
  g.fillStyle = gr; g.beginPath(); g.moveTo(330, 0); g.lineTo(470, 0); g.lineTo(620, GY); g.lineTo(180, GY); g.fill(); g.restore();
  const F = figure(400, GY + 6, 1, P.recline); phone(F.hand[0] + 22, F.hand[1] - 30, .55, -.35, { t });
}
function speed(t) {   // 36.54–42.84: every bounce steals speed; below a certain speed the water swallows it
  bg(t); water(WY, t);
  const B = [37.2, 38.2, 39.1, 39.9, 40.6, 41.2], v = clamp(.95 - .14 * B.filter(b => t >= b).length + .0, .08, 1);
  gauge(540, 980, 200, lerp(v + .14, v, ss(seg(t, B.filter(b => t >= b).pop() ?? 0, (B.filter(b => t >= b).pop() ?? 0) + .3))));
  const x = lerp(140, 900, seg(t, 36.54, 41.6)); let y = WY - Math.abs(Math.sin((t - 36.54) * 3.1)) * 110 * (1 - seg(t, 36.54, 41.4));
  B.forEach(b => ripple(lerp(140, 900, seg(b, 36.54, 41.6)), WY, t - b));
  if (t > 41.6) { const k = seg(t, 41.6, 42.4); y = WY + 8 + k * 40; stone(900, y, 1.1, 1 - k); } else stone(x, y, 1.1);
}
function habit(t) {   // 42.84–48.3: habit strength over days (Lally et al., UCL, 2010): one missed day barely changes the curve
  bg(t);
  const x0 = 170, x1 = 930, y0 = 1300, y1 = 820, k = seg(t, 43.2, 46.0);
  g.save(); setGlow('rgba(255,255,255,.6)', 10); ln([x0, y1 - 40, x0, y0, x1, y0], 5, '#f6f6f4');
  g.fillStyle = '#f6f6f4'; g.font = '800 30px Figtree'; g.textAlign = 'left'; g.fillText('HABIT STRENGTH', x0, y1 - 70); g.textAlign = 'right'; g.fillText('DAYS', x1, y0 + 48);
  g.beginPath(); const n = Math.floor(80 * k); for (let i = 0; i <= n; i++) { const d = i / 80, dip = Math.exp(-Math.pow((d - .32) / .012, 2)) * .03; const yy = lerp(y0, y1, 1 - Math.exp(-d * 4) - dip); i ? g.lineTo(lerp(x0, x1, d), yy) : g.moveTo(lerp(x0, x1, d), yy); }
  g.strokeStyle = '#f6f6f4'; g.lineWidth = 7; g.stroke(); noGlow();
  if (t >= 46.2) { const yy = lerp(y0, y1, 1 - Math.exp(-.32 * 4)); circ(lerp(x0, x1, .32), yy, 34 * pop(t, 46.2), HOT, 5); g.fillStyle = HOT; g.font = '900 30px Figtree'; g.textAlign = 'left'; g.fillText('1 DAY MISSED', lerp(x0, x1, .32) + 48, yy + 60); }
  g.fillStyle = 'rgba(246,246,244,.55)'; g.font = '600 24px Figtree'; g.textAlign = 'center'; g.fillText('Lally et al., University College London (2010)', 540, y0 + 110); g.restore();
}
function sinking(t) {   // 48.3–55.28: the skip after the skip — the stone goes under, slowly, in the dark water
  const k = seg(t, 48.3, 55.28), gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, '#16202c'); gr.addColorStop(1, '#030405'); g.fillStyle = gr; g.fillRect(0, 0, W, H);
  for (let i = 0; i < 40; i++) { const x = h2(i, 5) * W, y = ((h2(i, 6) * H - (t - 48) * (60 + 60 * h2(i, 7))) % H + H) % H; ell(x, y, 3 + 4 * h2(i, 8), 3 + 4 * h2(i, 8), 'rgba(190,220,255,.18)'); }
  g.save(); g.filter = 'blur(2px)'; stone(540 + Math.sin(t * 1.4) * 30, lerp(900, 1500, eo(k)), 1.4); g.restore(); g.filter = 'none';
  g.fillStyle = 'rgba(150,190,230,.08)'; g.fillRect(0, 0, W, 140);
}
function bothWays(t) {   // 55.28–61.54: he stands; « one hour of studying » — his phone locks; the needle climbs back
  bg(t); cliff(t);
  const F = figure(400, GY, 1, t < LOCK + 1.6 ? P.standPhone : lerpPose(P.standPhone, P.stand, ss(seg(t, LOCK + 1.6, LOCK + 2.1))));
  if (t >= LOCK + 1.6) phone(250, GY - 12, .4, Math.PI / 2, { screen: 'lock', timer: '' });
  else if (t < 56.18) phone(F.hand[0] + 26, F.hand[1] - 30, .55, -.1, { t });
  if (t >= 56.18 && t < LOCK + 1.6) {   // close-up: his phone locks for the hour
    const k = pop(t, 56.18, .3) * (1 - seg(t, LOCK + 1.3, LOCK + 1.6)); g.save(); g.globalAlpha = k; g.fillStyle = 'rgba(5,5,6,.7)'; g.fillRect(0, 0, W, H);
    lockBeat(t, LOCK, 540, 1020, 1.9, 0); g.restore(); return;
  }
  if (t >= 56.18) { const steps = [56.4, 57.85, 58.6, 60.76].filter(s => t >= s).length; gauge(760, 980, 150, lerp(.15, .9, steps / 4)); }
  if (t >= 57.86) tag(760, 1130, 'WORKOUT', { size: 24 }); if (t >= 58.7) tag(760, 1180, 'REAL MEAL', { size: 24 });
}
function again(t) {   // 61.54–65.8: he throws again; it skips on and on
  bg(t); cliff(t);
  const thr = ss(seg(t, 61.5, 61.9)); const F = figure(400, GY, 1, lerpPose(P.stand, P.point, thr - ss(seg(t, 62.4, 62.9)) * .7));
  skip(t, 61.9, F.hand[0], F.hand[1], 7, 120, 150);
  if (t > 62.6) skip(t, 63.6, F.hand[0], F.hand[1], 7, 120, 150);
}

const SHOTS = [[0, sunset], [6.04, onBlack], [10.38, skips], [16.84, bounce], [20.62, comfy], [33.82, spotlight], [36.54, speed], [42.84, habit], [48.3, sinking], [55.28, bothWays], [61.54, again]];
function draw(t) {
  let s = SHOTS[0][1]; for (const [a, f] of SHOTS) if (t >= a) s = f; s(t);
  if (t >= 6.04 && t < 10.38 && t >= 8.16) { const F = figure(540, 1400, .9, P.stand, { alpha: pop(t, 8.4, .6) }); }
  fadeBlack(t, T.card - .35, .35, true);
  const boxes = headlines(t); boxes.push(subtitle(t, 300));
  return boxes;
}

const asr = await loadJSON('assets/words.json');
setWords(wordsFrom(asr));
run({ DUR, T, EVENTS, draw });
