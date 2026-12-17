// video-138 « The trampoline » — the reel Dg-idkWtLcQ redone in 2D on its own soundtrack (times = the reel's, in seconds).
// A rocket fired into a trampoline comes back; so do you: every time life pushed you down you weren't breaking, you were
// stretching. Ours: on « So stop waiting for a sign » his phone locks (red padlock, 59:59); then the end card.
import { g, W, H, HOT, seg, ss, eo, clamp, lerp, pop, bg, ground, figure, ghost, P, lerpPose, phone, lockBeat, tag, big, subtitle,
  setWords, wordsFrom, loadJSON, ell, rr, rrs, ln, circ, glow, rgba, setGlow, noGlow, run, fadeBlack } from './kit.js';

const T = { card: 62.2 }; T.logo = T.card + .25; const DUR = T.card + 3.3;
const LOCK = 53.3;
const GY = 1300;
const EVENTS = [{ t: 0, type: 'audio', cuts: [], end: 62.1, fade: .3 }, { t: LOCK, type: 'lock' }, { t: T.card, type: 'card' }, { t: T.logo, type: 'end' }];

const BIG = [
  [2.64, 3.82, ['IT *COMES BACK.*'], 560, 100],
  [3.96, 5.4, ['WHAT NEEDS TO', 'COME BACK...'], 760, 96],
  [5.4, 6.76, ['IS *YOU.*'], 760, 140],
  [7.66, 9.36, ['THE ONE ABOUT', 'TO *SCROLL AWAY.*'], 540, 90],
  [9.76, 11.14, ['« I GOT *THIS.* »'], 540, 100],
  [11.84, 12.6, ['« WE\'LL *SEE.* »'], 540, 100],
  [12.96, 14.4, ['PLANS FOR', '*NEXT YEAR.*'], 540, 100],
  [14.8, 15.76, ['NOW YOU JUST', '*HOPE.*'], 540, 100],
  [17.72, 18.78, ['NOW YOU DON\'T', '*PICK UP.*'], 540, 100],
  [20.74, 22.06, ['YOU THOUGHT YOU', 'WERE *BREAKING.*'], 520, 90],
  [22.9, 24.08, ['YOU WERE', '*STRETCHING.*'], 520, 104],
  [24.44, 26.38, ['1 BAD MONTH', '→ *1 BAD YEAR.*'], 520, 96],
  [27.82, 29.02, ['« THAT\'S JUST', '*WHO I AM NOW.* »'], 520, 84],
  [29.28, 30.98, ['BUT PHYSICS SAYS', '*SOMETHING ELSE.*'], 520, 84],
  [33.16, 34.94, ['*4×* THE ENERGY.'], 520, 100],
  [37.76, 39.64, ['BARELY *MISSED*', 'A BIG GRANT'], 520, 96],
  [40.86, 44.84, ['*21%* MORE LIKELY', 'TO PUBLISH A HIT'], 520, 86],
  [46.52, 49.58, ['IT FEELS LIKE', '*FALLING.*'], 520, 104],
  [51.3, 52.86, ['AT THE BOTTOM.', '*LOADED.*'], 520, 100],
  [52.96, 54.56, ['STOP WAITING', 'FOR A *SIGN.*'], 520, 100],
  [54.56, 55.62, ['STOP WAITING', 'FOR *JANUARY.*'], 520, 100],
  [55.62, 57.74, ['EVERYONE WHO', '*COUNTED YOU OUT*'], 520, 90],
  [57.74, 59.08, ['IS ABOUT TO', '*WATCH IT FLY.*'], 520, 96],
  [59.08, 60.78, ['THE DEEPER YOU', 'GET PUSHED,'], 520, 96],
  [60.78, 62.2, ['THE HARDER YOU', '*COME BACK.*'], 520, 100],
];
function headlines(t) {
  const out = [];
  for (const [a, b, lines, y, size] of BIG) if (t >= a && t < b) {
    big(lines, y, size, pop(t, a));
    out.push({ id: 'big', text: lines.join(' ').replaceAll('*', ''), x0: 70, y0: y - size * .6, x1: 1010, y1: y + size * (lines.length - .4) });
  }
  return out;
}

// ---- the net, seen from slightly above: a rim and a funnel pulled down to (cx, rim + depth)
function net(cx, rim, rx, depth, opt = {}) {
  const ry = rx * .16; g.save(); setGlow('rgba(255,255,255,.6)', 12);
  for (let i = 0; i < 28; i++) { const a = i / 28 * Math.PI * 2, x = cx + Math.cos(a) * rx, y = rim + Math.sin(a) * ry;
    g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(lerp(x, cx, .55), lerp(y, rim + depth, .25), cx, rim + depth); g.strokeStyle = opt.red && i % 3 === 0 ? rgba('#E8383D', .8) : 'rgba(246,246,244,.45)'; g.lineWidth = 2.5; g.stroke(); }
  g.beginPath(); g.ellipse(cx, rim, rx, ry, 0, 0, Math.PI * 2); g.strokeStyle = '#f6f6f4'; g.lineWidth = 6; g.stroke(); noGlow(); g.restore();
}
function rocket(x, y, s, rot) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); setGlow('rgba(255,255,255,.8)', 16);
  g.beginPath(); g.moveTo(0, -70); g.quadraticCurveTo(26, -34, 20, 40); g.lineTo(-20, 40); g.quadraticCurveTo(-26, -34, 0, -70); g.fillStyle = '#f6f6f4'; g.fill();
  ln([-20, 20, -36, 50, -18, 40], 5, '#f6f6f4'); ln([20, 20, 36, 50, 18, 40], 5, '#f6f6f4'); noGlow(); ell(0, -20, 8, 8, '#111'); g.restore(); }
function box(x, y, text, red = false, s = 1) { g.save(); setGlow(red ? rgba(HOT, .9) : 'rgba(255,255,255,.7)', 16); rr(x - 120 * s, y - 40 * s, 240 * s, 80 * s, 10 * s, red ? HOT : '#0d0d10'); rrs(x - 120 * s, y - 40 * s, 240 * s, 80 * s, 10 * s, red ? HOT : '#f6f6f4', 4); noGlow();
  g.fillStyle = '#f6f6f4'; g.font = `900 ${34 * s}px Figtree`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, x, y + 2); g.restore(); }
// him, standing at the bottom of the stretched net, arms up
function inNet(cx, by, s, a = 1) { figure(cx, by, s, P.arms, { alpha: a }); }

// ---- shots
function trampoline(t) {   // 0–3.82: a rocket dives into a trampoline; the net stretches; it comes back
  bg(t); const hit = 1.5, back = 2.6, d = t < hit ? 0 : t < back ? Math.sin(Math.PI * seg(t, hit, back)) * 380 : 0;
  net(540, 1100, 340, 40 + d);
  let y; if (t < hit) y = lerp(420, 1100, eo(seg(t, 0, hit)) * .9 + seg(t, 0, hit) * .1); else if (t < back) y = 1100 + d - 70; else y = lerp(1100, 800, eo(seg(t, back, 3.4)));
  rocket(540, y, 1.6, t < back ? Math.PI : 0);
}
function onBlack(t) { bg(t); }
function scrollAway(t) {   // 6.76–9.36: you, the one about to scroll away
  bg(t); ground(GY); const F = figure(540, GY, 1.5, P.standPhone); phone(F.hand[0] + 30, F.hand[1] - 40, .7, -.1, { t });
}
function gotThis(t) {   // 9.36–12.6: you used to say « I got this »; now it's « we'll see »
  bg(t); ground(GY); const k = ss(seg(t, 11.1, 11.6)); figure(540, GY, 1.5, t < 10.3 ? P.stand : lerpPose(P.arms, P.slump, k));
}
function plans(t) {   // 12.6–15.76: plans for next year; now you just hope it's better
  bg(t); ground(GY); const k = ss(seg(t, 14.4, 14.9)); figure(380, GY, 1.4, lerpPose(P.point, P.slump, k));
  g.save(); g.globalAlpha = 1 - k * .6; rr(560, 760, 380, 320, 18, '#f3efe6'); g.fillStyle = '#111'; g.font = '900 36px Figtree'; g.textAlign = 'center'; g.fillText('NEXT YEAR', 750, 820);
  ['Get in shape', 'Learn Spanish', 'Top grades'].forEach((s, i) => { rrs(600, 860 + i * 66, 34, 34, 6, '#111', 4); g.textAlign = 'left'; g.font = '700 30px Figtree'; g.fillText(s, 652, 887 + i * 66); }); g.restore();
}
function missed(t) {   // 15.76–18.78: you used to be the one people called; now you don't even pick up
  bg(t); ground(GY); figure(420, GY, 1.4, t < 17.4 ? P.stand : P.slump);
  const ring = t < 17.46 ? Math.sin(t * 40) * 4 : 0; phone(760 + ring, GY - 16, .5, Math.PI / 2, { screen: 'off' });
  if (t >= 17.46) { g.save(); g.globalAlpha = pop(t, 17.46); tag(760, GY - 110, '3 MISSED CALLS', { size: 30, red: true }); g.restore(); }
  else if (Math.floor(t * 4) % 2) glow(760, GY - 16, 90, '#ffffff', .25);
}
function pushedDown(t) {   // 18.78–24.08: life pushed you down — breaking? no: stretching
  bg(t); const d = 120 + 300 * ss(seg(t, 19.3, 21.0)); net(540, 1000, 380, d, { red: t >= 21.44 && t < 22.9 });
  inNet(540, 1000 + d, 1.25); box(540, 1000 + d - 330, 'LIFE');
}
function badYear(t) {   // 24.08–29.02: one bad month becomes a bad year — « that's just who I am now »
  bg(t); const yr = t >= 25.5, d = (yr ? 470 : 260) * ss(seg(t, yr ? 25.5 : 24.2, yr ? 26.2 : 24.8)) + 80;
  net(540, 980, 380, d); inNet(540, 980 + d, 1.25); box(540, 980 + d - 340, yr ? '1 BAD YEAR' : '1 BAD MONTH', yr, yr ? 1.25 : 1);
  if (t >= 27.82) { g.save(); g.globalAlpha = pop(t, 27.82); tag(540, 980 + d + 120, 'WHO I AM NOW', { size: 30 }); g.restore(); }
}
function physics(t) {   // 29.02–34.94: push it twice as deep, it stores four times the energy
  bg(t);
  [[320, 1, 30.98], [760, 2, 31.68]].forEach(([x, m, a]) => { const d = 140 * m * ss(seg(t, a, a + .6)); net(x, 1040, 180, 30 + d); ell(x, 1040 + 30 + d - 20, 22, 22, '#f6f6f4');
    const n = t >= 33.16 ? m * m : 0; for (let i = 0; i < 4; i++) { g.save(); setGlow(i < n ? rgba(HOT, .8) : 'rgba(0,0,0,0)', 14); rrs(x - 40, 900 - i * 70, 80, 60, 8, 'rgba(246,246,244,.5)', 3); if (i < n) rr(x - 34, 906 - i * 70, 68, 48, 6, HOT); noGlow(); g.restore(); }
    g.save(); g.fillStyle = '#f6f6f4'; g.font = '900 36px Figtree'; g.textAlign = 'center'; g.fillText(m + '× DEEP', x, 1420); g.restore(); });
  g.save(); g.fillStyle = 'rgba(246,246,244,.55)'; g.font = '600 28px Figtree'; g.textAlign = 'center'; g.fillText('E = ½ k x²', 540, 1480); g.restore();
}
function grant(t) {   // 34.94–44.84: young scientists who barely missed a big grant — 21% more likely to publish a hit paper
  bg(t); ground(1300, 140, 940);
  const k = eo(seg(t, 40.0, 41.2)), base = 340;
  [[360, 'BARELY MISSED', 1.21, true], [720, 'BARELY GOT IT', 1, false]].forEach(([x, s, v, red]) => { const h = base * v * (t < 39.64 ? .15 : lerp(.15, 1, k));
    g.save(); setGlow(red ? rgba(HOT, .8) : 'rgba(255,255,255,.6)', 16); rr(x - 90, 1300 - h, 180, h, 8, red ? HOT : '#f6f6f4'); noGlow(); g.fillStyle = '#f6f6f4'; g.font = '800 28px Figtree'; g.textAlign = 'center'; g.fillText(s, x, 1350); g.restore(); });
  if (t >= 40.86) { g.save(); g.globalAlpha = pop(t, 40.86); tag(360, 1300 - base * 1.21 - 50, '+21%', { size: 34, red: true }); g.restore(); }
  g.save(); g.fillStyle = 'rgba(246,246,244,.7)'; g.font = '700 26px Figtree'; g.textAlign = 'center'; g.fillText('HIT PAPERS, YEARS AFTER', 540, 1400);
  g.fillStyle = 'rgba(246,246,244,.55)'; g.font = '600 24px Figtree'; g.fillText('Wang, Jones & Wang, Northwestern University, Nature Communications (2019)', 540, 1450); g.restore();
}
function falling(t) {   // 44.84–52.86: it feels like falling until the net stops going down — at the bottom, loaded
  bg(t); const d = 120 + 520 * ss(seg(t, 46.4, 48.8)); net(540, 900, 400, d);
  inNet(540, 900 + d, 1.25); if (t >= 51.3) glow(540, 900 + d, 200, HOT, .35 * pop(t, 51.3) + .05 * Math.sin(t * 6));
}
function sign(t) {   // 52.86–55.62: stop waiting for a sign — the phone locks; stop waiting for January
  bg(t);
  if (t < 54.56) { lockBeat(t, LOCK, 540, 1060, 1.9, 0); return; }
  phone(300, 1180, .7, 0, { screen: 'lock', timer: '59:5' + Math.max(0, 9 - Math.floor(t - LOCK - .6)) });
  const k = pop(t, 54.7); g.save(); g.globalAlpha = k; rr(560, 880, 340, 360, 18, '#f3efe6'); rr(560, 880, 340, 80, 18, HOT); g.fillRect(560, 940, 340, 20);
  g.fillStyle = '#fff'; g.font = '900 38px Figtree'; g.textAlign = 'center'; g.fillText('JANUARY', 730, 935); g.fillStyle = '#111'; g.font = '900 150px Figtree'; g.fillText('1', 730, 1160);
  if (t >= 55.1) { ln([590, 1000, 870, 1210], 12, HOT); ln([870, 1000, 590, 1210], 12, HOT); } g.restore();
}
function counted(t) {   // 55.62–59.08: everyone who counted you out is about to watch it fly
  bg(t); const d = 560; net(540, 900, 400, d, { red: true }); inNet(540, 900 + d, 1.25); glow(540, 900 + d, 220, HOT, .35);
  [[170, .7], [250, .75], [830, .75], [910, .7]].forEach(([x, s]) => ghost(x, 900 - 4, s, P.stand, .6));
}
function fly(t) {   // 59.08–62.2: the deeper you get pushed, the harder you come back
  bg(t); const k = eo(seg(t, 59.1, 60.6)), d = 560 * (1 - k);
  net(540, 900, 400, 40 + d);
  const y = t < 59.1 ? 900 + 560 : lerp(900 + 560, -300, eo(seg(t, 59.4, 61.4)));
  if (t > 59.4) { const gr = g.createLinearGradient(540, y, 540, y + 700); gr.addColorStop(0, rgba(HOT, .8)); gr.addColorStop(1, rgba(HOT, 0)); g.fillStyle = gr; g.fillRect(526, y + 40, 28, 700); }
  figure(540, y + 180, 1.1, P.arms);
}

const SHOTS = [[0, trampoline], [3.82, onBlack], [6.76, scrollAway], [9.36, gotThis], [12.6, plans], [15.76, missed], [18.78, pushedDown], [24.08, badYear],
  [29.02, physics], [34.94, grant], [44.84, falling], [52.86, sign], [55.62, counted], [59.08, fly]];
function draw(t) {
  let s = SHOTS[0][1]; for (const [a, f] of SHOTS) if (t >= a) s = f; s(t);
  fadeBlack(t, T.card - .35, .35, true);
  const boxes = headlines(t); boxes.push(subtitle(t, 300));
  return boxes;
}

const asr = await loadJSON('assets/words.json');
const words = []; for (const w of wordsFrom(asr)) { const s = w[2].trim(); if (s === '%' && words.length) { const p = words[words.length - 1]; p[2] = p[2].trim() + '%'; p[1] = w[1]; } else words.push(w); }
setWords(words);
run({ DUR, T, EVENTS, draw });
