// video-144 « One step too early » — the reel DhBDGBmo6RN redone in 2D on its own soundtrack (times = the reel's).
// Dominoes stop one short of the last; two people fail the same way, one walks away, the other tries again, fails again,
// then sees the gap: he moves the last domino closer and everything falls. « Sometimes the distance between failure and
// success isn't a thousand steps. It's one step in a different direction. » Ours: the reel's « follow » card is cut; at
// the door of light his phone locks (red padlock, 59:59); then the end card. The scarf and the accents are our red.
import { g, W, H, HOT, RED, seg, eo, ss, lerp, clamp, h2, ln, ell, rr, rrs, circ, glow, rgba, setGlow, noGlow, run, fadeBlack, bg, figure, P, lerpPose,
  walkPose, big, lockBeat } from './kit.js';
import { POSE } from './cards.js';

const T = { card: 38.6 }; T.logo = T.card + .25; const DUR = T.card + 3.3;
const LOCK = 37.5;
const EVENTS = [{ t: 0, type: 'audio', cuts: [], end: 38.6, fade: .35 }, { t: LOCK, type: 'lock' }, { t: T.card, type: 'card' }, { t: T.logo, type: 'end' }];
const GY = 1380, DOM = '#f2f0f6';

// ---------- dominoes: (x, y) = bottom of the face it falls over (it tips to the right)
const PIPS = { 1: [[.5, .5]], 2: [[.28, .28], [.72, .72]], 3: [[.25, .25], [.5, .5], [.75, .75]], 4: [[.28, .28], [.72, .28], [.28, .72], [.72, .72]],
  5: [[.26, .26], [.74, .26], [.5, .5], [.26, .74], [.74, .74]], 6: [[.28, .22], [.72, .22], [.28, .5], [.72, .5], [.28, .78], [.72, .78]] };
function domino(x, y, w, h, a, n = 3, m = 5, lit = 0) {
  g.save(); g.translate(x, y); g.rotate(a);
  const d = w * .22; g.fillStyle = mixLit('#9b98a6', lit); g.beginPath(); g.moveTo(-w, -h); g.lineTo(-w + d, -h - d * .7); g.lineTo(d, -h - d * .7); g.lineTo(d, -d * .7); g.lineTo(0, 0); g.lineTo(0, -h); g.closePath(); g.fill();
  setGlow(lit ? rgba(HOT, .8 * lit) : 'rgba(255,255,255,.35)', lit ? 30 : 16); rr(-w, -h, w, h, w * .12, mixLit(DOM, lit)); noGlow();
  ln([-w * .88, -h / 2, -w * .12, -h / 2], Math.max(2, w * .03), 'rgba(40,36,50,.5)');
  [[n, -h], [m, -h / 2]].forEach(([k, y0]) => PIPS[k].forEach(([px, py]) => ell(-w + px * w, y0 + py * h / 2, w * .07, w * .07, '#1a1724')));
  g.restore();
}
function mixLit(c, lit) { if (!lit) return c; const a = [parseInt(c.slice(1, 3), 16), parseInt(c.slice(3, 5), 16), parseInt(c.slice(5, 7), 16)], b = [255, 120, 124]; return `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * lit * .55)).join(',')})`; }
// a row of n dominoes from x0, spacing gap, the first tipped at t0; each one tips the next if it can reach it.
// stopAt: index of a domino left standing (the gap before it is too wide); lit: the fallen ones glow red
function row(t, x0, y, n, gap, w, h, t0, opt = {}) {
  const dt = opt.dt ?? .16, reach = Math.asin(clamp(gap / h, 0, 1));
  let start = t0;
  for (let i = 0; i < n; i++) {
    const standing = i >= (opt.stopAt ?? n), k = standing ? 0 : ss(seg(t, start, start + .26));
    const next = i + 1 < n && !(i + 1 >= (opt.stopAt ?? n)), a = k * (next ? reach : Math.PI / 2 - .04);
    domino(x0 + i * gap, y, w, h, a, 1 + (i * 2) % 6, 1 + (i * 5 + 3) % 6, opt.lit ? k * opt.lit : 0);
    start += dt;
  }
}
// ---------- the figure, with our red scarf
function scarf(f, t, s) {
  const [nx, ny] = f.neck; g.save(); setGlow(rgba(HOT, .8), 14);
  g.fillStyle = HOT; g.beginPath(); g.ellipse(nx, ny + 6 * s, 26 * s, 12 * s, 0, 0, 6.283); g.fill();
  g.strokeStyle = HOT; g.lineWidth = 12 * s; g.lineCap = 'round'; g.beginPath(); g.moveTo(nx - 10 * s, ny + 8 * s);
  g.quadraticCurveTo(nx - 60 * s, ny + 10 * s + 8 * s * Math.sin(t * 6), nx - 110 * s, ny + 4 * s + 16 * s * Math.sin(t * 6 + 1)); g.stroke(); noGlow(); g.restore();
}
function hero(x, y, s, pose, t, opt = {}) { const f = figure(x, y, s, pose, opt); scarf(f, t, s * (opt.flip ? -1 : 1) === s ? s : s); return f; }
function faceClose(t, mood) {   // close on his round head: worried, noticing, thinking, determined, happy
  bg(t); const cx = 540, cy = 1000, r = 230;
  g.save(); setGlow('rgba(255,255,255,.55)', 50); ell(cx, cy, r, r, '#f4f2f8'); noGlow();
  ln([cx - 40, cy + r - 10, cx - 60, cy + r + 300], 40, '#f4f2f8'); ln([cx + 40, cy + r - 10, cx + 90, cy + r + 300], 40, '#f4f2f8');
  const ey = cy - 20, ex = 70, blink = (t * 1.3) % 3 < .08 ? .15 : 1;
  [-1, 1].forEach(sd => ell(cx + sd * ex, ey, 18, 28 * blink, '#1a1724'));
  const brow = { worried: [.3, -1], noticing: [0, 0], thinking: [-.25, 1], determined: [-.4, 1], happy: [0, 0] }[mood];
  [-1, 1].forEach(sd => ln([cx + sd * (ex - 36), ey - 60 + sd * brow[0] * 20 * brow[1], cx + sd * (ex + 30), ey - 60 - sd * brow[0] * 20 * brow[1]], 9, '#1a1724'));
  g.strokeStyle = '#1a1724'; g.lineWidth = 9; g.lineCap = 'round'; g.beginPath();
  if (mood === 'happy') g.arc(cx, cy + 60, 60, .2, Math.PI - .2); else if (mood === 'noticing') g.ellipse(cx, cy + 90, 16, 22, 0, 0, 6.283); else if (mood === 'worried') g.arc(cx, cy + 130, 50, Math.PI + .5, -.5); else { g.moveTo(cx - 40, cy + 90); g.lineTo(cx + 40, cy + 84); }
  g.stroke();
  if (mood === 'noticing') [[-1, -1], [0, -1.3], [1, -1]].forEach(([dx, dy]) => ln([cx + r * .9 + dx * 30, cy - r * .9 + dy * 20, cx + r * .9 + dx * 50, cy - r * .9 + dy * 50], 6, '#f4f2f8'));
  scarf({ neck: [cx, cy + r + 10] }, t, 3.2);
  g.restore();
}
// ---------- the shots
function opening(t) {   // dominoes tip toward us, then the last one stays up: one step too early
  bg(t); const z = 1 + .04 * seg(t, 0, 4);
  g.save(); g.translate(540, 1100); g.scale(z, z); g.translate(-540, -1100);
  row(t, 170, 1500, 3, 150, 120, 320, -.5, { dt: .45 });
  domino(930, 1500, 120, 320, 0, 6, 2);
  g.restore();
}
function lane(t, y, s, walkAway) {   // one person, one row of dominoes that stops short
  ground(y, 60, 1020, .5); const t0 = 4.7;
  let fx = 150; if (walkAway && t > 7.3) fx = 150 - 500 * ss(seg(t, 7.3, 8.4));
  const push = t > t0 - .3 && t < t0 + .2 ? POSE.reach : P.stand;
  if (walkAway && t > 7.3) hero(fx, y, s, walkPose(t * 9), t, { flip: true }); else hero(fx, y, s, push, t);
  row(t, 300, y, 4, 70, 26, 130, t0, { stopAt: 3, dt: .22 }); domino(300 + 3 * 70 + 120, y, 26, 130, 0, 6, 6);
}
function ground(y, x0, x1, a) { g.save(); g.globalAlpha = a; setGlow('rgba(255,255,255,.5)', 12); ln([x0, y, x1, y], 4, '#f4f2f8'); noGlow(); g.restore(); }
function twoPeople(t) { bg(t); lane(t, 1060, .62, true); ln([60, 1150, 1020, 1150], 2, 'rgba(255,255,255,.15)'); lane(t, 1450, .62, false); }
function triesAgain(t) {   // he sets them up, pushes: they stop again (8.5), and again (11.2)
  bg(t); ground(GY, 60, 1020, .5); const t0 = t < 11.0 ? 9.5 : 11.4;
  const push = (t > t0 - .35 && t < t0 + .15) ? POSE.reach : P.stand;
  hero(170, GY, .8, push, t);
  row(t, 330, GY, 5, 80, 32, 170, t0, { stopAt: 4, dt: .18 }); domino(330 + 4 * 80 + 150, GY, 32, 170, 0, 6, 6);
}
function gap(t, label) {   // close on the gap: the last domino down, the next one standing, too far
  bg(t); const z = 1 + .05 * seg(t, 14, 15);
  g.save(); g.translate(540, 1300); g.scale(z, z); g.translate(-540, -1300);
  domino(150, 1480, 150, 400, Math.PI / 2 - .04, 4, 2); domino(900, 1480, 150, 400, 0, 6, 1);
  const k = seg(t, label + .2, label + .7); g.save(); g.setLineDash([22, 16]); setGlow(rgba(HOT, .9), 18);
  ln([560, 1520, lerp(560, 740, k), 1520], 8, HOT); noGlow(); g.restore();
  if (k > 0) { ln([560, 1490, 560, 1550], 8, HOT); if (k >= 1) ln([740, 1490, 740, 1550], 8, HOT); }
  g.restore();
}
function repeating(t) { bg(t); ground(GY, 60, 1020, .5); hero(170, GY, .8, t > 17.9 && t < 18.3 ? POSE.reach : P.stand, t); row(t, 330, GY, 5, 80, 32, 170, 18.2, { stopAt: 4, dt: .16 }); domino(330 + 4 * 80 + 150, GY, 32, 170, 0, 6, 6); }
function moveIt(t) {   // he picks the last domino up and carries it one step closer
  bg(t); ground(GY, 60, 1020, .5); for (let i = 0; i < 4; i++) domino(330 + i * 80, GY, 32, 170, 0, 1 + (i * 2) % 6, 1 + (i * 5 + 3) % 6);
  const far = 330 + 4 * 80 + 150, near = 330 + 4 * 80, k = ss(seg(t, 22.4, 24.2)), dx = lerp(far, near, k), lift = Math.sin(k * Math.PI) * 60;
  const fx = lerp(far + 120, near + 110, k); hero(fx, GY, .8, k > 0 && k < 1 ? { ...P.stand, uaR: 1.2, faR: 1.4, uaL: 1.1, faL: 1.3, to: .1 } : P.stand, t, { flip: true });
  domino(dx, GY - lift, 32, 170, 0, 6, 6);
  if (t > 23.5) { const a = pop1(t, 23.6); g.save(); g.globalAlpha = a; setGlow(rgba(HOT, .9), 16); ln([far - 70, GY - 230, near + 30, GY - 230], 7, HOT); ln([near + 30, GY - 230, near + 56, GY - 244, near + 30, GY - 230, near + 56, GY - 216], 7, HOT); noGlow(); g.restore(); }
}
const pop1 = (t, a) => eo(seg(t, a, a + .3));
function chainClose(t) {   // everything falls, close up, lit red as it goes
  bg(t, { warm: true }); g.save(); g.translate(540, 1200); g.scale(1.05 + .05 * seg(t, 25, 28), 1.05 + .05 * seg(t, 25, 28)); g.translate(-540, -1200);
  row(t, -60, 1560, 7, 200, 170, 440, 25.25, { dt: .32, lit: 1 }); g.restore();
}
function happy(t) { faceClose(t, 'happy'); }
function chainLong(t) {   // a long diagonal chain falling away into the distance
  bg(t, { warm: true }); const n = 34;
  for (let i = n - 1; i >= 0; i--) { const k = i / n, x = lerp(120, 860, k), y = lerp(1700, 780, Math.pow(k, .9)), s = lerp(1.15, .22, k);
    const a = ss(seg(t, 29.6 + i * .09, 29.6 + i * .09 + .25)) * .62; domino(x, y, 90 * s, 230 * s, a, 1 + (i * 2) % 6, 1 + (i * 5 + 3) % 6, a > 0 ? 1 : 0); }
}
function stairs(t, door) {   // he climbs stairs toward a big pale moon; then a door of light opens at the top
  bg(t); glow(540, 820, 620, '#ffffff', .18); ell(540, 820, 230, 230, '#e9e6f0');
  g.fillStyle = '#121016'; g.beginPath(); g.moveTo(0, 1100); for (let x = 0; x <= W; x += 60) g.lineTo(x, 1060 - 40 * Math.sin(x * .012) - 30 * h2(x, 2)); g.lineTo(W, H); g.lineTo(0, H); g.fill();
  const n = 10; for (let i = 0; i < n; i++) { const x = 160 + i * 70, y = 1640 - i * 52; g.fillStyle = '#1c1a22'; g.fillRect(x, y, 70, H - y); ln([x, y, x + 70, y], 4, 'rgba(255,255,255,.35)'); }
  if (door) { const k = ss(seg(t, 35.9, 36.6)), dx = 160 + n * 70 - 20, dy = 1640 - n * 52; glow(dx, dy - 130, 340 * k + 10, '#ffffff', .55 * k); rr(dx - 70 * k, dy - 280, 140 * k, 280, 6, `rgba(255,255,255,${.9 * k})`); }
  const k = door ? 1 : clamp((t - 33.0) / 3.0), i = Math.min(n - 1, k * (n - 1)), x = 190 + i * 70, y = 1640 - Math.floor(i) * 52 - (i % 1) * 52;
  hero(door ? 160 + (n - 1) * 70 + 10 : x, door ? 1640 - (n - 1) * 52 : y, .62, door ? { ...P.stand, hd: -.15 } : walkPose(t * 7), t);
}
function lockShot(t) {   // ours: at the door, his phone locks
  bg(t); glow(540, 900, 700, '#ffffff', .12);
  lockBeat(t, LOCK, 540, 1080, 3.6, -.03);
}
const SHOTS = [[0, opening], [4.0, twoPeople], [8.5, triesAgain], [12.5, t => faceClose(t, t < 13.28 ? 'worried' : 'noticing')], [14.0, t => gap(t, 14.08)],
  [15.0, t => faceClose(t, t < 16.4 ? 'thinking' : 'determined')], [17.8, repeating], [20.0, t => gap(t, 20.46)], [21.5, moveIt], [25.0, chainClose], [28.0, happy],
  [29.5, chainLong], [33.0, t => stairs(t, false)], [35.9, t => stairs(t, true)], [37.0, lockShot]];
const HEAD = [[0, 'WHAT IF YOU'], [.64, 'WHAT IF YOU|*GAVE UP...*'], [1.18, '*ONE STEP*'], [2.44, '*ONE STEP*|TOO EARLY?'], [4.14, '*TWO PEOPLE*'], [5.3, 'EXACT SAME'],
  [6.2, 'EXACT SAME|*FAILURE.*'], [7.2, 'ONE WALKED'], [7.92, 'ONE WALKED|*AWAY.*'], [8.82, 'THE OTHER'], [9.26, 'THE OTHER|*TRIED AGAIN.*'], [10.06, 'AND FAILED.'], [11.18, '*AGAIN.*'],
  [12.86, 'BUT THEN...'], [13.28, 'HE NOTICED'], [14.08, 'HE NOTICED|*SOMETHING.*'], [15.14, 'HE WASN\'T'], [15.6, 'HE WASN\'T|*FAILING*'], [16.02, 'BECAUSE HE'],
  [16.54, 'BECAUSE HE|*LACKED TALENT.*'], [17.84, 'HE WAS|*FAILING*'], [18.52, 'BECAUSE HE KEPT'], [19.4, 'BECAUSE HE KEPT|*REPEATING*'], [19.88, 'THE SAME'],
  [20.46, 'THE SAME|*MISTAKE.*'], [21.58, 'SO INSTEAD OF'], [22.42, 'TRYING HARDER...'], [23.58, 'HE TRIED'], [24.06, 'HE TRIED|*DIFFERENTLY.*'], [25.2, 'AND SUDDENLY,'],
  [25.84, 'EVERYTHING'], [26.58, 'EVERYTHING|*STARTED MOVING.*'], [28.04, 'REMEMBER'], [28.46, 'REMEMBER|*THIS.*'], [29.54, 'SOMETIMES,'], [29.96, 'THE DISTANCE'],
  [30.84, 'THE DISTANCE|BETWEEN'], [31.26, 'FAILURE'], [31.76, 'FAILURE|*AND SUCCESS*'], [32.46, 'ISN\'T A'], [33.24, 'ISN\'T A|THOUSAND STEPS.'], [34.62, '*IT\'S ONE STEP...*'],
  [35.52, 'IN A DIFFERENT'], [36.18, 'IN A DIFFERENT|*DIRECTION.*']];
function headline(t) {
  let i = 0; while (i + 1 < HEAD.length && HEAD[i + 1][0] <= t) i++;
  const [a, s] = HEAD[i], lines = s.split('|'), prev = HEAD[i - 1]?.[1].split('|')[0], same = i > 0 && prev === lines[0];
  big(lines, 330, 86, same ? 1 : pop1(t, a));
}
function draw(t) {
  let i = 0; while (i + 1 < SHOTS.length && SHOTS[i + 1][0] <= t) i++; SHOTS[i][1](t);
  headline(t);
  fadeBlack(t, T.card - .35, .35, true);
  return [];
}
run({ DUR, T, EVENTS, draw, fonts: ['900 86px Figtree'] });
