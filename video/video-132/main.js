// video-132 « Half of you » — the reel Dg_9TwDN7V6 redone in 2D on its own soundtrack (times = the reel's, in seconds).
// A bullet fired into a blade splits in two and the centre of the target gets nothing: that's you, half at dinner, half in
// your phone. Ours: on « Phone in another room » his phone locks (red padlock, 59:59); then the end card.
import { g, W, H, HOT, seg, ss, eo, clamp, lerp, pop, bg, ground, figure, ghost, P, lerpPose, phone, lockBeat, chair, desk, bed,
  target, people, bubble, tag, big, subtitle, setWords, wordsFrom, loadJSON, ell, rr, rrs, ln, circ, glow, rgba, setGlow, noGlow, run, fadeBlack, flash } from './kit.js';

const T = { card: 62.9 }; T.logo = T.card + .25; const DUR = T.card + 3.3;
const LOCK = 55.0;
const GY = 1260;
const EVENTS = [{ t: 0, type: 'audio', cuts: [], end: 62.75, fade: .3 }, { t: LOCK, type: 'lock' }, { t: T.card, type: 'card' }, { t: T.logo, type: 'end' }];

const BIG = [
  [2.26, 3.48, ['IT *SPLITS* IN TWO.'], 560, 92],
  [4.68, 6.0, ['NOTHING', '*TOUCHED IT.*'], 520, 96],
  [6.0, 8.48, ['THAT\'S *YOU.*'], 560, 130],
  [9.92, 11.6, ['*HALF* OF YOU'], 560, 110],
  [13.34, 15.46, ['*HALF* OF YOU'], 560, 110],
  [17.76, 19.88, ['*HALF* OF YOU'], 560, 110],
  [21.74, 23.42, ['THE CENTER', 'GETS *NOTHING.*'], 540, 96],
  [26.18, 27.72, ['A YEAR YOU WERE', '*HALF* THERE FOR.'], 540, 80],
  [28.6, 31.96, ['PINGED *2,000+*', 'PEOPLE'], 500, 86],
  [31.96, 35.4, ['*47%*'], 500, 200],
  [36.94, 38.88, ['NOT EVEN', 'SOMEWHERE *NICE.*'], 540, 88],
  [41.0, 42.34, ['SOMETHING', '*STOOD* IN THE WAY.'], 540, 86],
  [47.42, 48.88, ['IT FEELS LIKE', '*MULTITASKING.*'], 540, 84],
  [48.88, 52.6, ['UNTIL YOU LOOK', 'AT THE *CENTER.*'], 540, 88],
  [52.6, 53.66, ['THIS *CHRISTMAS,*'], 540, 100],
  [53.66, 54.56, ['TAKE THE *BLADE*', 'AWAY.'], 540, 96],
  [54.56, 56.12, ['PHONE IN', '*ANOTHER ROOM.*'], 520, 88],
  [56.12, 57.86, ['ONE THING.', 'ONE PERSON.'], 540, 96],
  [57.86, 58.54, ['*ALL OF YOU.*'], 560, 110],
  [60.74, 62.9, ['ONLY SOMETHING', '*WHOLE* HITS THE CENTER.'], 540, 74],
];
function headlines(t) {
  const out = [];
  for (const [a, b, lines, y, size] of BIG) if (t >= a && t < b) {
    big(lines, y, size, pop(t, a));
    out.push({ id: 'big', text: lines.join(' ').replaceAll('*', ''), x0: 70, y0: y - size * .6, x1: 1010, y1: y + size * (lines.length - .4) });
  }
  return out;
}

// ---- props
function bullet(x, y, s = 1, rot = 0, half = 0) {   // a white bullet pointing right; half: 1 top half, -1 bottom half
  g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s);
  if (half) { g.beginPath(); g.rect(-80, half > 0 ? -40 : 0, 160, 40); g.clip(); }
  setGlow('rgba(255,255,255,.8)', 18); g.beginPath(); g.moveTo(-46, -20); g.lineTo(10, -20); g.quadraticCurveTo(52, -16, 62, 0); g.quadraticCurveTo(52, 16, 10, 20); g.lineTo(-46, 20); g.closePath();
  g.fillStyle = '#f6f6f4'; g.fill(); noGlow(); ln([-30, -20, -30, 20], 3, 'rgba(0,0,0,.35)'); g.restore();
}
function blade(x, y0, y1, red = false, a = 1) { g.save(); g.globalAlpha *= a; setGlow(red ? rgba(HOT, .9) : 'rgba(255,255,255,.8)', 18); ln([x, y0, x, y1], 10, red ? HOT : '#f6f6f4'); ln([x - 34, y1, x + 34, y1], 9, red ? HOT : '#f6f6f4'); ln([x, y1, x, y1 + 70], 12, red ? HOT : '#f6f6f4'); noGlow(); g.restore(); }
function hole(x, y, r = 20) { ell(x, y, r, r, '#050506'); circ(x, y, r + 6, 'rgba(246,246,244,.7)', 3); for (let i = 0; i < 8; i++) { const a = i * .785; ln([x + Math.cos(a) * (r + 8), y + Math.sin(a) * (r + 8), x + Math.cos(a) * (r + 20), y + Math.sin(a) * (r + 20)], 3, 'rgba(246,246,244,.6)'); } }
function dashRing(x, y, r, k) { g.save(); g.setLineDash([12, 10]); g.lineDashOffset = -k * 60; circ(x, y, r, HOT, 4); g.restore(); }
// a man split down the middle: his left half stays, his right half (a ghost) drifts away by (dx, dy)
function split(x, y, s, pose, dx, dy, opt = {}) {
  g.save(); g.beginPath(); g.rect(x - 400, 0, 400, H); g.clip(); const F = figure(x, y, s, pose, opt); g.restore();
  g.save(); g.beginPath(); g.rect(x + dx, 0, 400, H); g.clip(); ghost(x + dx, y + dy, s, pose, .55); g.restore();
  return F;
}
function laptop(x, y, s, label) { g.save(); setGlow('rgba(255,255,255,.7)', 12); rrs(x - 80 * s, y - 110 * s, 160 * s, 104 * s, 8 * s, '#f6f6f4', 5 * s); ln([x - 100 * s, y, x + 100 * s, y], 6 * s, '#f6f6f4'); noGlow();
  if (label) { g.fillStyle = HOT; g.font = `900 ${22 * s}px Figtree`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(label, x, y - 58 * s); } g.restore(); }
function heart(x, y, s, a = 1) { g.save(); g.globalAlpha *= a; g.translate(x, y); g.scale(s, s); setGlow(rgba(HOT, .9), 18); g.beginPath(); g.moveTo(0, 12); g.bezierCurveTo(-30, -8, -16, -30, 0, -14); g.bezierCurveTo(16, -30, 30, -8, 0, 12); g.fillStyle = HOT; g.fill(); noGlow(); g.restore(); }

// ---- shots
function sword(t) {   // 0–3.48: a bullet meets the edge of a blade and splits in two
  bg(t); blade(540, 760, 1260);
  const hit = 2.3;
  if (t < hit) { const k = seg(t, 0, hit); bullet(lerp(80, 480, k), 1010, 1.4); for (let i = 1; i < 5; i++) ln([lerp(80, 480, k) - 90 - i * 40, 1010 - 10 + i * 5, lerp(80, 480, k) - 120 - i * 40, 1010 - 10 + i * 5], 3, `rgba(246,246,244,${.4 - i * .07})`); }
  else { const k = eo(seg(t, hit, hit + 1.2)), x = lerp(540, 1000, k); bullet(x, 1010 - k * 220, 1.4, -.45 * k, 1); bullet(x, 1010 + k * 220, 1.4, .45 * k, -1); }
  flash(t, hit, .18);
}
function centre(t) {   // 3.48–6.0: the target — two holes, left and right; the centre, untouched
  bg(t); target(540, 1000, 300, { rings: 6, ring: false });
  hole(300, 1000); hole(780, 1000); if (t >= 4.68) dashRing(540, 1000, 92, t);
}
function you(t) {   // 6.0–8.48: that's you — split down the middle
  bg(t); ground(GY);
  const d = ss(seg(t, 6.6, 7.6)); split(540, GY, 1.7, P.stand, d * 70, -d * 20);
  if (t > 6.4) { g.save(); g.globalAlpha = .35 * (1 - d); ln([540, 760, 540, GY + 20], 4, HOT); g.restore(); }
}
function dinner(t) {   // 8.48–11.6: dinner with the family; half of him is in his phone
  bg(t); ground(GY);
  ln([280, GY - 120, 800, GY - 120], 8, '#f6f6f4'); ln([320, GY - 120, 320, GY], 6, '#f6f6f4'); ln([760, GY - 120, 760, GY], 6, '#f6f6f4');
  [[300, 0, .9, false], [820, 1, .9, true]].forEach(([x, _, s, f]) => { chair(x, GY, s, f); figure(x + (f ? 20 : -20), GY - 4, s, P.sit, { flip: f, ink: '#9a9aa0' }); });
  ell(460, GY - 132, 46, 12, 'rgba(246,246,244,.7)'); ell(640, GY - 132, 46, 12, 'rgba(246,246,244,.7)');
  const d = ss(seg(t, 9.9, 10.8)); chair(540, GY, 1); const F = split(540, GY - 4, 1, P.phone, d * 60, -d * 120);
  phone(F.hand[0] + 18, F.hand[1] - 22, .4, -.2, { t });
}
function sofa(t) {   // 11.6–15.46: next to the person he loves; half of him is still replaying work
  bg(t); ground(GY); bed(260, GY, 560, 1);
  figure(640, GY - 70, 1, P.sit, { flip: true, ink: '#9a9aa0' });
  if (t < 13.0) heart(560, GY - 330, 1.3, pop(t, 11.9));
  const d = ss(seg(t, 13.3, 14.2)); split(470, GY - 70, 1, P.sit, d * 40, -d * 260);
  if (d > .3) { g.save(); g.globalAlpha = d; laptop(800, GY - 380 - 60 * d, .9, 'WORK'); g.restore(); }
}
function myThing(t) {   // 15.46–19.88: he sits down to build his thing; half of him checks everyone else's
  bg(t); ground(GY); desk(520, GY, 340, 1.1); chair(430, GY, 1);
  laptop(690, GY - 165, 1.1, 'MY THING');
  const d = ss(seg(t, 17.7, 18.6)); const F = split(440, GY - 4, 1, P.write, d * 30, -d * 300);
  if (d > .2) { g.save(); g.globalAlpha = d; phone(800, GY - 440, .7, .1, { t }); tag(800, GY - 580, 'EVERYONE ELSE\'S', { size: 26 }); g.restore(); }
}
function twoHoles(t) {   // 19.88–23.42: two halves, two holes, and the centre gets nothing
  bg(t); target(540, 1040, 300, { rings: 6, ring: false });
  if (t >= 20.08) hole(300, 1040); if (t >= 20.94) hole(780, 1040);
  if (t >= 21.92) { dashRing(540, 1040, 92, t); g.save(); g.globalAlpha = .5 + .5 * Math.sin(t * 8); ell(540, 1040, 60, 60, 'rgba(5,5,6,.25)'); g.restore(); }
}
function habit(t) {   // 23.42–27.72: half becomes a habit, a habit becomes a year — 52 weeks, each half there
  bg(t);
  if (t < 24.84) { for (let i = 0; i < 7; i++) { const x = 160 + i * 128, a = pop(t, 23.5 + i * .1); g.save(); g.globalAlpha = a; rrs(x - 50, 980, 100, 100, 10, '#f6f6f4', 5); if (i % 2 === 0 || t > 24.56) rr(x - 50, 980, 50, 100, 10, '#f6f6f4'); g.restore(); } return; }
  for (let i = 0; i < 52; i++) { const c = i % 8, r = Math.floor(i / 8), x = 155 + c * 110, y = 780 + r * 110, a = pop(t, 24.9 + i * .03);
    if (a <= 0) continue; g.save(); g.globalAlpha = a; rrs(x - 42, y - 42, 84, 84, 10, '#f6f6f4', 4); rr(x - 42, y - 42, 42, 84, 10, '#f6f6f4'); g.restore(); }
  g.save(); g.fillStyle = 'rgba(246,246,244,.7)'; g.font = '800 30px Figtree'; g.textAlign = 'center'; g.fillText('52 WEEKS', 540, 1520); g.restore();
}
function harvard(t) {   // 27.72–35.4: pinged at random moments; 47% of the time the mind was elsewhere
  bg(t);
  const k = t < 31.96 ? 0 : eo(seg(t, 31.96, 33.0)) * .47;
  for (let i = 0; i < 12; i++) if (t > 28.6 + i * .12 && t < 31.96) { const c = (i * 7) % 10, r = (i * 5) % 8; circ(170 + c * 82, 760 + r * 98 - 22, 26 + 10 * Math.sin((t - i) * 6), 'rgba(246,246,244,.5)', 3); }
  people(170, 760, 10, 8, 82, k);
  g.save(); g.fillStyle = 'rgba(246,246,244,.55)'; g.font = '600 24px Figtree'; g.textAlign = 'center'; g.fillText('Killingsworth & Gilbert, Harvard University, Science (2010)', 540, 1530); g.restore();
}
function happier(t) {   // 35.4–38.88: a wandering mind never made them happier — not even somewhere nice
  bg(t); ground(GY);
  figure(620, GY, 1.2, P.stand);
  [[600, GY - 240, 12], [585, GY - 280, 18], [565, GY - 330, 24]].forEach(([x, y, r], i) => { if (t > 35.6 + i * .15) bubble(x, y, r, r); });
  if (t > 36.0) { bubble(560, GY - 460, 150, 100, pop(t, 36.0)); g.save(); g.globalAlpha = pop(t, 36.0); g.beginPath(); for (let i = 0; i < 30; i++) { const a = i * 2.4, r = 30 + (i * 37 % 80); g.lineTo(560 + Math.cos(a) * r * 1.2, GY - 460 + Math.sin(a) * r * .8); } g.strokeStyle = '#f6f6f4'; g.lineWidth = 3; g.stroke(); g.restore(); }
  rrs(220, GY - 420, 70, 400, 12, '#f6f6f4', 5); const v = .16 + .06 * Math.sin(t * 3) * seg(t, 37.0, 38.2); rr(232, GY - 32 - 376 * v, 46, 376 * v, 8, '#f6f6f4');
  g.save(); g.fillStyle = '#f6f6f4'; g.font = '800 26px Figtree'; g.textAlign = 'center'; g.fillText('HAPPY', 255, GY + 40); g.restore();
}
function inTheWay(t) {   // 38.88–42.34: the bullet didn't miss because it was weak — something stood in the way
  bg(t); ground(GY); figure(170, GY, 1, P.point);
  blade(540, 820, 1130, t >= 41.0); target(860, 1000, 150, { rings: 5, ring: false }); hole(790, 1000, 12); hole(930, 1000, 12);
  if (t >= 41.0) glow(540, 980, 220, HOT, .2 * pop(t, 41.0));
}
function excuses(t) {   // 42.34–48.88: for you it's a notification, a worry, a what if — the beam splits on the blade
  bg(t); ground(GY); const F = figure(170, GY, 1, P.point);
  blade(540, 820, 1130, true); target(860, 1000, 150, { rings: 5, ring: false });
  const k = seg(t, 42.6, 43.0); g.save(); setGlow('rgba(255,255,255,.9)', 20);
  ln([F.hand[0], F.hand[1], lerp(F.hand[0], 540, k), lerp(F.hand[1], 1000, k)], 6, '#f6f6f4');
  if (k >= 1) { ln([540, 1000, 1080, 900], 5, 'rgba(246,246,244,.8)'); ln([540, 1000, 1080, 1100], 5, 'rgba(246,246,244,.8)'); }
  noGlow(); g.restore();
  [[43.16, 'NOTIFICATION', 900], [44.2, 'WORRY', 830], [44.96, 'WHAT IF?', 760]].forEach(([a, s, y]) => { if (t >= a) { g.save(); g.globalAlpha = pop(t, a); tag(540, y, s, { size: 28, red: s === 'WHAT IF?' }); g.restore(); } });
}
function stopped(t) {   // 48.88–52.6: the centre, seen low — the people he loves stood there; they stop waiting
  bg(t);
  for (let i = 5; i >= 0; i--) { g.save(); g.beginPath(); g.ellipse(540, 1260, 120 + i * 80, 36 + i * 24, 0, 0, Math.PI * 2); g.strokeStyle = i ? 'rgba(246,246,244,.75)' : HOT; g.lineWidth = 4; g.stroke(); g.restore(); }
  glow(540, 1260, 160, HOT, .3); ell(540, 1260, 50, 15, HOT);
  const fade = 1 - seg(t, 51.38, 52.3);
  [[470, .8], [540, .95], [610, .8]].forEach(([x, s], i) => ghost(x, 1260 - 4 + i % 2 * 6, s, P.stand, .6 * fade * pop(t, 49.0 + i * .15)));
  figure(150, 1500, 1.3, lerpPose(P.stand, P.slump, ss(seg(t, 50.2, 51.4))));
}
function christmas(t) {   // 52.6–54.56: take the blade away
  bg(t); ground(GY); figure(170, GY, 1, P.stand);
  const up = eo(seg(t, 53.7, 54.5)); blade(540, 820 - up * 900, 1130 - up * 900, true, 1 - up * .6);
  target(860, 1000, 150, { rings: 5, ring: false });
  for (let i = 0; i < 18; i++) { const x = (i * 197) % 1080, y = ((i * 311 + (t - 52.6) * 40) % 700) + 160; ell(x, y, 3, 3, 'rgba(246,246,244,.35)'); }   // snow falling
}
function lockShot(t) {   // 54.56–56.12: phone in another room — it locks for the hour
  bg(t); lockBeat(t, LOCK, 540, 1040, 1.9, 0);
}
function whole(t) {   // 56.12–62.9: one thing, one person, all of you — the whole beam hits the centre
  bg(t); ground(GY); const F = figure(170, GY, 1, t < 58.6 ? P.stand : P.point);
  target(860, 1000, 150, { rings: 5, ring: false });
  if (t >= 58.6) { const k = seg(t, 59.1, 61.78); g.save(); setGlow('rgba(255,255,255,.9)', 24); ln([F.hand[0], F.hand[1], lerp(F.hand[0], 860, k), lerp(F.hand[1], 1000, k)], 8, '#f6f6f4'); noGlow(); g.restore();
    if (t >= 61.78) { glow(860, 1000, 260, HOT, .5 * (1 - seg(t, 61.78, 62.6)) + .15); } }
}

const SHOTS = [[0, sword], [3.48, centre], [6.0, you], [8.48, dinner], [11.6, sofa], [15.46, myThing], [19.88, twoHoles], [23.42, habit],
  [27.72, harvard], [35.4, happier], [38.88, inTheWay], [42.34, excuses], [48.88, stopped], [52.6, christmas], [54.56, lockShot], [56.12, whole]];
function draw(t) {
  let s = SHOTS[0][1]; for (const [a, f] of SHOTS) if (t >= a) s = f; s(t);
  fadeBlack(t, T.card - .35, .35, true);
  const boxes = headlines(t); boxes.push(subtitle(t, 300));
  return boxes;
}

const asr = await loadJSON('assets/words.json');
const words = []; for (const w of wordsFrom(asr)) { const s = w[2].trim(); if ((s === ',000' || s === '%') && words.length) { const p = words[words.length - 1]; p[2] = p[2].trim() + s; p[1] = w[1]; } else words.push(w); }
setWords(words);
run({ DUR, T, EVENTS, draw });
