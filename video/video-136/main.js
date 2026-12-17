// video-136 « Time » — the reel DaqUNHLso5d redone in 2D on its own soundtrack (times = the reel's, in seconds).
// « The problem is, you think you have time. » An eye, close; a night spent on a phone while the clock slips; the screen says
// YOUR TIME. Ours: the phone locks (red padlock, 59:59) — it's your time; then the end card.
import { g, W, H, HOT, seg, ss, eo, clamp, lerp, pop, bg, ground, figure, P, phone, lockBeat, big, subtitle, setWords, wordsFrom,
  loadJSON, ell, rr, rrs, ln, circ, glow, rgba, setGlow, noGlow, run, fadeBlack, h2 } from './kit.js';

const T = { card: 12.6 }; T.logo = T.card + .25; const DUR = T.card + 3.3;
const LOCK = 10.1;
const GY = 1300;
const EVENTS = [{ t: 0, type: 'audio', cuts: [], end: 12.55, fade: .5 }, { t: LOCK, type: 'lock' }, { t: T.card, type: 'card' }, { t: T.logo, type: 'end' }];

const BIG = [
  [0.22, 1.10, ['THE *PROBLEM* IS,'], 560, 100],
  [1.10, 2.12, ['YOU THINK'], 560, 120],
  [2.12, 5.0, ['YOU HAVE *TIME.*'], 560, 120],
  [10.3, 12.6, ['IT\'S *YOUR* TIME.'], 520, 110],
];
function headlines(t) {
  const out = [];
  for (const [a, b, lines, y, size] of BIG) if (t >= a && t < b) {
    big(lines, y, size, pop(t, a));
    out.push({ id: 'big', text: lines.join(' ').replaceAll('*', ''), x0: 70, y0: y - size * .6, x1: 1010, y1: y + size * (lines.length - .4) });
  }
  return out;
}

// ---- the eye, close: warm, then cold blue as the phone light takes over; the words reflected in the pupil
function eye(t) {
  const cold = ss(seg(t, 2.9, 3.4)), open = 1 - Math.max(0, 1 - Math.abs(t - 4.4) / .12);   // one blink at 4.4
  bg(t, { warm: cold < .5 }); if (cold > 0) { g.fillStyle = `rgba(20,60,110,${.35 * cold})`; g.fillRect(0, 0, W, H); }
  const cy = 1050, A = 430, B = 230 * open;
  g.save(); g.beginPath(); g.moveTo(540 - A, cy); g.quadraticCurveTo(540, cy - B * 1.7, 540 + A, cy); g.quadraticCurveTo(540, cy + B * 1.5, 540 - A, cy); g.closePath();
  g.fillStyle = '#d9d4cb'; g.fill(); g.clip();
  const ir = 175, px = 540 + Math.sin(t * .8) * 10, pr = lerp(58, 82, cold);
  ell(px, cy, ir, ir, cold ? '#2c4a66' : '#6b4630');
  for (let i = 0; i < 40; i++) { const a = i / 40 * Math.PI * 2; ln([px + Math.cos(a) * pr * 1.2, cy + Math.sin(a) * pr * 1.2, px + Math.cos(a) * ir * .92, cy + Math.sin(a) * ir * .92], 3, cold ? 'rgba(160,200,240,.25)' : 'rgba(240,190,130,.22)'); }
  ell(px, cy, pr, pr, '#050506');
  const word = t < 1.1 ? 'The problem' : t < 2.12 ? 'is you think' : t < 3.0 ? 'you have time' : '';
  if (cold > 0) { rr(px + 20, cy - 60, 34, 56, 6, `rgba(220,235,255,${.75 * cold})`); }   // the phone, reflected
  if (word) { g.save(); g.fillStyle = 'rgba(255,255,255,.85)'; g.font = 'italic 600 26px Figtree'; g.textAlign = 'center'; g.fillText(word, px, cy - pr - 16); g.restore(); }
  ell(px - 60, cy - 60, 18, 18, 'rgba(255,255,255,.85)');
  g.restore();
  g.save(); setGlow('rgba(255,255,255,.5)', 10); g.beginPath(); g.moveTo(540 - A, cy); g.quadraticCurveTo(540, cy - B * 1.7, 540 + A, cy); g.strokeStyle = '#f6f6f4'; g.lineWidth = 7; g.stroke();
  g.beginPath(); g.moveTo(540 - A - 30, cy - 40); g.quadraticCurveTo(540, cy - B * 2.3 - 40, 540 + A + 30, cy - 40); g.strokeStyle = 'rgba(246,246,244,.45)'; g.lineWidth = 5; g.stroke(); noGlow(); g.restore();
}
// ---- night: she sits on the bed by the window, phone in hand, while the clock slips (01:12 → 03:47)
function night(t) {
  bg(t); g.fillStyle = 'rgba(20,40,80,.25)'; g.fillRect(0, 0, W, H); ground(GY);
  g.save(); setGlow('rgba(255,255,255,.5)', 10); rrs(560, 700, 380, 480, 12, '#f6f6f4', 6); ln([750, 700, 750, 1180], 4, '#f6f6f4'); ln([560, 940, 940, 940], 4, '#f6f6f4'); noGlow(); g.restore();
  g.save(); g.beginPath(); g.rect(566, 706, 368, 468); g.clip(); for (let i = 0; i < 60; i++) { const x = 566 + h2(i, 1) * 368, y = 900 + h2(i, 2) * 270, a = .3 + .5 * h2(i, 3) * (.7 + .3 * Math.sin(t * 2 + i)); ell(x, y, 3, 3, `rgba(255,214,150,${a})`); } g.restore();
  const F = figure(330, GY - 60, 1.3, P.phone); rrs(140, GY - 60, 380, 60, 8, '#f6f6f4', 5);
  phone(F.hand[0] + 14, F.hand[1] - 24, .45, -.15, { t }); glow(F.hand[0] + 10, F.hand[1] - 30, 200, '#9cc4ff', .22);
  const mins = Math.floor(lerp(72, 227, ss(seg(t, 5.3, 7.9)))); const s = `0${Math.floor(mins / 60)}:${String(mins % 60).padStart(2, '0')}`;
  g.save(); g.fillStyle = '#f6f6f4'; g.font = '800 64px Figtree'; g.textAlign = 'center'; g.fillText(s, 300, 860); g.restore();
}
// ---- the screen, close: YOUR … TIME, the feed, then it locks
function screen(t) {
  bg(t); g.fillStyle = 'rgba(20,40,80,.25)'; g.fillRect(0, 0, W, H);
  if (t >= 9.6) { lockBeat(t, LOCK, 540, 1060, 2.1, 0); return; }
  phone(540, 1060, 2.1, 0, { t: t * 2.2, screen: t < 8.9 ? (x, y, w, h) => { g.fillStyle = '#f2f2f2'; g.fillRect(x, y, w, h); g.fillStyle = '#111'; g.font = '900 64px Figtree'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('YOUR', x + w / 2, y + h / 2 - (t >= 8.4 ? 40 : 0)); if (t >= 8.4) g.fillText('TIME', x + w / 2, y + h / 2 + 40); } : 'feed' });
}
function table(t) {   // after the lock: the phone face down, the clock stops slipping
  bg(t); ground(GY); phone(560, GY - 16, .6, Math.PI / 2, { screen: 'lock', timer: '' });
  g.save(); g.fillStyle = '#f6f6f4'; g.font = '800 64px Figtree'; g.textAlign = 'center'; g.fillText('59:5' + Math.max(0, 9 - Math.floor(t - LOCK - .6)), 540, 940); g.restore();
}

const SHOTS = [[0, eye], [5.0, night], [8.0, screen], [11.0, table]];
function draw(t) {
  let s = SHOTS[0][1]; for (const [a, f] of SHOTS) if (t >= a) s = f; s(t);
  fadeBlack(t, T.card - .35, .35, true);
  const boxes = headlines(t); boxes.push(subtitle(t, 300));
  return boxes;
}

const asr = await loadJSON('assets/words.json');
setWords(wordsFrom(asr, [], 1e9, { 'to...': 'time.' }));
run({ DUR, T, EVENTS, draw });
