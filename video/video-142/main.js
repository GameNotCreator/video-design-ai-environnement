// video-142 « I will be champion » — the reel DfR1TCesoK8 redone in 2D on its own soundtrack (times = the reel's).
// A 4:3 window over the wireframe head: late-night work (a desk by the city window, a laptop, an energy drink), a white
// car in a garage, his face in blue light; one word at a time: « Maybe not today, maybe not tomorrow, and maybe not the
// next month, but only one thing is true. I will be champion one day, I promise. » Then what he works for: night drives,
// a watch, a villa, cars, the hills. Ours: on « I promise » his phone rises into the frame and locks (red padlock, 59:59),
// the brain turns red; then the end card. Nothing branded: the cars, the watch and its box are generic.
import { g, W, H, HOT, RED, seg, eo, lerp, clamp, h2, ln, ell, rr, rrs, glow, run, fadeBlack, figure, P, phone, fmtTimer } from './kit.js';
import { head } from './head.js';
import { setWin, inWin, grad, font, txt, dark, POSE, car, carFront, carRear, face } from './cards.js';

const T = { card: 20.9 }; T.logo = T.card + .25; const DUR = T.card + 3.3;
const UP = 10.05, LOCK = 10.7;
const EVENTS = [{ t: 0, type: 'audio', cuts: [], end: 20.9, fade: .3 }, { t: LOCK, type: 'lock' }, { t: T.card, type: 'card' }, { t: T.logo, type: 'end' }];
setWin({ x: 96, y: 642, w: 848, h: 634 });

function office(w, h, t) {   // his desk by a big window at night, seen from behind
  grad(w, h, '#0d1a26', '#04070a');
  g.fillStyle = '#0a2233'; g.fillRect(w * .05, h * .06, w * .9, h * .56);
  for (let i = 0; i < 60; i++) ell(w * .07 + h2(i, 1) * w * .86, h * .1 + h2(i, 2) * h * .5, 2 + 4 * h2(i, 3), 2 + 4 * h2(i, 3), `rgba(140,200,255,${.2 + .4 * h2(i, 4)})`);
  for (let i = 0; i < 5; i++) g.fillRect(w * (.05 + i * .225), h * .06, 10, h * .56);
  g.fillStyle = '#05080b'; g.fillRect(0, h * .62, w, h * .38); rr(w * .3, h * .5, w * .4, h * .06, 4, '#1a2a36');
  rr(w * .42, h * .3, w * .16, h * .2, 4, '#0b1116'); rr(w * .43, h * .31, w * .14, h * .17, 2, '#9fd6ff'); glow(w * .5, h * .4, 200, '#7cc8ff', .25);
  figure(w * .5, h * .9, .9, { ...P.write, hd: .2 }, { ink: '#03050a', glowC: 'rgba(120,200,255,.35)' });
}
function hallway(w, h, t) {   // a pale corridor; he walks with his phone
  grad(w, h, '#c9c6bf', '#8d8a83');
  ln([0, h * .2, w * .35, h * .38], 3, 'rgba(0,0,0,.15)'); ln([w, h * .2, w * .65, h * .38], 3, 'rgba(0,0,0,.15)'); ln([0, h * .95, w * .35, h * .7], 3, 'rgba(0,0,0,.15)'); ln([w, h * .95, w * .65, h * .7], 3, 'rgba(0,0,0,.15)');
  g.fillStyle = '#b3b0a8'; g.fillRect(w * .35, h * .38, w * .3, h * .32);
  dark(w * .5, h * 1.12, 1.5, P.standPhone, { w: 26 });
}
function canLaptop(w, h, t) {   // an energy drink and a hand on the laptop
  grad(w, h, '#1d2a33', '#0a0f13');
  g.save(); g.translate(w * .55, h * .62); g.rotate(-.08); rr(-w * .5, -h * .18, w, h * .5, 16, '#c7ccd1');
  for (let r = 0; r < 4; r++) for (let c = 0; c < 12; c++) rr(-w * .46 + c * w * .077, -h * .14 + r * 44, w * .065, 36, 4, '#9aa1a8'); g.restore();
  const gr = g.createLinearGradient(w * .1, 0, w * .26, 0); gr.addColorStop(0, '#7a5a18'); gr.addColorStop(.5, '#f0c25a'); gr.addColorStop(1, '#6e4f12'); g.fillStyle = gr;
  rr(w * .1, h * .05, w * .16, h * .52, 14, gr); rr(w * .1, h * .05, w * .16, 20, 8, '#d9d9d9');
  ell(w * .8, h * .5, 90, 60, '#b98b6e'); rr(w * .8, h * .44, 260, 120, 50, '#b98b6e');
}
function tunnel(w, h, t, lit = 1) {   // a concrete garage tunnel, a car's headlights at the end
  grad(w, h, '#3a3f44', '#121518');
  for (let i = 0; i < 6; i++) { const k = i / 6, y = lerp(h * .05, h * .4, k), x = lerp(0, w * .38, k); rrs(x, y, w - 2 * x, h - 2 * y + h * .05, 0, 'rgba(255,255,255,.12)', 3); rr(w * .5 - 60 * (1 - k), y + 6, 120 * (1 - k), 8, 3, 'rgba(255,255,255,.6)'); }
  carFront(w * .5, h * .74, .55, '#d9dadc', lit);
}
function faceShot(w, h, t, lock = false) {   // his face in profile, blue light; ours: the phone rises and locks
  grad(w, h, '#0c1a24', '#030507'); glow(w * .9, h * .3, 420, '#4fb8ff', .18);
  face(w * .5, h * .52, 1.15);
  if (!lock || t < UP) return;
  const k = eo(seg(t, UP, UP + .35)), y = lerp(h + 260, h * .66, k), lk = seg(t, LOCK - .25, LOCK);
  phone(w * .8, y, 1.45, -.12, { t, screen: lk <= 0 ? 'feed' : 'lock', lockK: lk, timer: t < LOCK ? '' : fmtTimer(3599 - Math.floor(Math.max(0, t - LOCK - .6))) });
  if (t > LOCK && t < LOCK + .6) glow(w * .8, y, 320, HOT, .35 * (1 - seg(t, LOCK, LOCK + .6)));
}
function garageCar(w, h, t, rear = false) {   // the white car in a bright garage
  grad(w, h, '#8a8f93', '#3b3f42'); g.fillStyle = '#2b2e31'; g.fillRect(0, h * .72, w, h * .28);
  for (let i = 0; i < 4; i++) rr(w * (.1 + i * .22), h * .08, w * .14, 10, 3, 'rgba(255,255,255,.8)');
  if (rear) carRear(w * .5, h * .86, 1.2); else carFront(w * .5, h * .86, 1.1, '#e9e9e6', .6);
}
function laptopBack(w, h, t) {   // at the laptop late, its screen the only light
  grad(w, h, '#0b141b', '#030507'); rr(w * .35, h * .2, w * .3, h * .34, 6, '#dfeefa'); glow(w * .5, h * .37, 380, '#bfe3ff', .35);
  g.fillStyle = '#05080b'; g.fillRect(0, h * .6, w, h * .4);
  figure(w * .45, h * 1.0, 1.1, { ...P.write, hd: .3 }, { ink: '#020305', glowC: 'rgba(190,230,255,.5)' });
}
function nightDrive(w, h, t) {   // driving at night: streetlights streak past, the dashboard glows
  grad(w, h, '#0a0b0e', '#1a1206');
  for (let i = 0; i < 9; i++) { const k = ((t * 1.6 + i / 9) % 1), x = lerp(w * .55, i % 2 ? w * 1.3 : -w * .3, k * k), y = lerp(h * .4, h * .1, k * k); ln([x, y, x + (i % 2 ? 60 : -60) * k, y - 20 * k], 8 * k + 2, `rgba(255,170,80,${.8 * k})`); }
  g.fillStyle = '#050506'; g.beginPath(); g.moveTo(0, h); g.quadraticCurveTo(w * .5, h * .62, w, h); g.fill();
  rr(w * .38, h * .78, w * .24, h * .1, 12, '#0d1d26'); glow(w * .5, h * .83, 140, '#7fd4ff', .3); txt('120', w * .5, h * .83, font(700, 40), '#bfe9ff');
}
function watch(w, h, t) {   // a two-tone watch on a white box (no brand)
  grad(w, h, '#0d3b45', '#06171b'); rr(w * .18, h * .15, w * .5, h * .7, 10, '#f2f2ef');
  g.save(); g.translate(w * .43, h * .5); rr(-60, -250, 120, 500, 30, '#c8a24a'); for (let i = -4; i <= 4; i++) rr(-56, i * 56 - 22, 112, 40, 8, i % 2 ? '#d9d9d9' : '#b8902e');
  ell(0, 0, 112, 112, '#d9d9d9'); ell(0, 0, 96, 96, '#c8a24a'); ell(0, 0, 84, 84, '#101418');
  for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283; ln([Math.cos(a) * 66, Math.sin(a) * 66, Math.cos(a) * 76, Math.sin(a) * 76], 5, '#e7d39c'); }
  ln([0, 0, 0, -56], 6, '#eee'); ln([0, 0, 40, 18], 6, '#eee'); g.restore();
}
function box(w, h, t) {   // its closed box, deep green-blue, no logo
  grad(w, h, '#0c4a57', '#062a31'); rr(w * .12, h * .2, w * .76, h * .62, 8, '#0f5f6e'); rr(w * .12, h * .2, w * .76, h * .14, 8, '#137385');
  ln([w * .12, h * .34, w * .88, h * .34], 3, 'rgba(0,0,0,.3)');
}
function villa(w, h, t) {   // a white modern house and its pool at dusk
  grad(w, h, '#7fb3d9', '#f0d6b0');
  [[.08, .3, .34, .32, '#2a2d31'], [.4, .2, .3, .42, '#e9e7e2'], [.68, .34, .28, .28, '#2a2d31']].forEach(([x, y, ww, hh, c]) => { g.fillStyle = c; g.fillRect(w * x, h * y, w * ww, h * hh); });
  for (let i = 0; i < 6; i++) rr(w * (.44 + (i % 3) * .08), h * (.26 + Math.floor(i / 3) * .16), w * .06, h * .1, 2, '#9cc7e6');
  const pg = g.createLinearGradient(0, h * .66, 0, h); pg.addColorStop(0, '#3fc7e3'); pg.addColorStop(1, '#0d7fa0'); g.fillStyle = pg; g.fillRect(0, h * .66, w, h * .34);
  for (let i = 0; i < 14; i++) ln([h2(i, 1) * w, h * .7 + h2(i, 2) * h * .28, h2(i, 1) * w + 60, h * .7 + h2(i, 2) * h * .28], 3, 'rgba(255,255,255,.45)');
  [[.05, .62], [.92, .6]].forEach(([x, y]) => { ln([w * x, h * y, w * x + 10, h * .12], 8, '#1e2a22'); for (let i = 0; i < 6; i++) { const a = i / 6 * 6.283; ln([w * x + 10, h * .12, w * x + 10 + Math.cos(a) * 70, h * .12 + Math.sin(a) * 30 + 20], 6, '#1e2a22'); } });
}
function roadCar(w, h, t, col = '#e8762e', night = true) {   // a car on the road (seen from another car's window at night, or in the sun)
  if (night) grad(w, h, '#0b0d12', '#1c1f26'); else grad(w, h, '#d8c7a8', '#7a6a55');
  g.fillStyle = night ? '#16181d' : '#5e5a52'; g.fillRect(0, h * .6, w, h * .4); for (let i = 0; i < 6; i++) rr(((i * 200 - t * 900) % (w + 200) + w + 200) % (w + 200) - 100, h * .78, 90, 8, 2, 'rgba(255,255,255,.5)');
  if (night) for (let i = 0; i < 4; i++) { ln([w * (.15 + i * .25), h * .6, w * (.15 + i * .25), h * .1], 4, '#222'); glow(w * (.15 + i * .25), h * .1, 90, '#ffd9a0', .5); }
  car(w * .5 + 20 * Math.sin(t * 3), h * .74, 1.3, col, { lights: night });
}
function hood(w, h, t) {   // a long cream bonnet under an orange sky (no badge)
  grad(w, h, '#ff9a3c', '#7a2e0c');
  g.fillStyle = '#e8e3d6'; g.beginPath(); g.moveTo(w * .1, h); g.quadraticCurveTo(w * .2, h * .45, w * .5, h * .42); g.quadraticCurveTo(w * .8, h * .45, w * .9, h); g.fill();
  for (let i = 0; i < 9; i++) ln([w * (.4 + i * .025), h * .46, w * (.4 + i * .025), h * .62], 4, '#a8a397');
  ln([w * .5, h * .42, w * .5, h * .34], 6, '#cfcabe');
}
function twoCars(w, h, t) {   // two cars parked on patterned tiles in the sun
  grad(w, h, '#f0efe9', '#cfcdc6');
  for (let r = 0; r < 6; r++) for (let c = 0; c < 10; c++) { const x = c * 96 + (r % 2) * 48, y = h * .55 + r * 48; g.save(); g.translate(x, y); g.rotate(.785); rrs(-18, -18, 36, 36, 2, 'rgba(20,30,40,.6)', 4); g.restore(); }
  carFront(w * .3, h * .82, .85, '#1a3a44', 0); carFront(w * .72, h * .84, .78, '#f2f2f0', 0);
}
function hills(w, h, t, pool = true) {   // a terrace over the hills at golden hour
  grad(w, h, '#c9d8e6', '#f4d7a8');
  g.fillStyle = '#6f7a5c'; g.beginPath(); g.moveTo(0, h * .5); for (let x = 0; x <= w; x += 40) g.lineTo(x, h * .45 - 40 * Math.sin(x * .008) - 20 * Math.sin(x * .02)); g.lineTo(w, h); g.lineTo(0, h); g.fill();
  g.fillStyle = '#4b5640'; g.beginPath(); g.moveTo(0, h * .62); for (let x = 0; x <= w; x += 40) g.lineTo(x, h * .58 - 26 * Math.sin(x * .012 + 1)); g.lineTo(w, h); g.lineTo(0, h); g.fill();
  if (pool) { g.fillStyle = '#3fc7e3'; g.beginPath(); g.moveTo(w * .45, h); g.lineTo(w * .55, h * .76); g.lineTo(w, h * .76); g.lineTo(w, h); g.fill(); }
  g.fillStyle = '#2b2b2b'; g.fillRect(0, h * .9, w * .5, h * .1); rr(w * .08, h * .78, w * .2, h * .12, 4, '#3a3a3a');
}
const SHOTS = [[0, office], [1.6, hallway], [2.1, canLaptop], [2.6, tunnel], [2.9, faceShot], [3.4, garageCar], [3.9, office], [4.4, (w, h, t) => garageCar(w, h, t, true)],
  [4.9, laptopBack], [5.4, (w, h, t) => garageCar(w, h, t, true)], [5.9, laptopBack], [6.4, (w, h, t) => garageCar(w, h, t, true)], [6.9, office],
  [7.6, (w, h, t) => faceShot(w, h, t, true)], [11.4, nightDrive], [12.4, watch], [12.9, box], [13.4, villa], [14.1, roadCar], [15.1, hood], [16.1, twoCars],
  [17.1, (w, h, t) => roadCar(w, h, t, '#e8762e', false)], [18.1, (w, h, t) => hills(w, h, t, false)], [19.1, (w, h, t) => roadCar(w, h, t, '#f2f2f0', true)], [19.9, hills]];
const WORDS = [['Maybe', 0], ['not', .52], ['today,', .7], ['maybe', 1.9], ['not', 1.96], ['tomorrow,', 2.22], ['and', 2.94], ['maybe', 3.08], ['not', 3.34], ['the', 3.62], ['next', 3.76],
  ['month,', 3.94], ['but', 4.72], ['only', 4.82], ['one', 6.06], ['thing', 7.04], ['is', 7.24], ['true.', 7.42], ['I', 8.4], ['will', 8.9], ['be', 9.08], ['champion', 9.28],
  ['one', 9.48], ['day,', 9.76], ['I', 10.06], ['promise.', 10.2]];
function word(t) {   // one word at a time in the middle of the window, as in the reel (bigger, for sound-off viewing)
  if (t > 11.3) return; let i = -1; for (let j = 0; j < WORDS.length; j++) if (WORDS[j][1] <= t) i = j; if (i < 0) return;
  g.save(); g.shadowColor = 'rgba(0,0,0,.9)'; g.shadowBlur = 14; txt(WORDS[i][0], 540, 642 + 634 * .5, font(800, 62), '#ffffff'); g.restore();
}
function draw(t) {
  g.fillStyle = '#000'; g.fillRect(0, 0, W, H);
  head(t, t >= LOCK ? { glowC: HOT, glowA: .34, brainCols: [HOT, '#ff6f5e', '#ffd6cc', RED, '#ff9a7a'] } : {});
  let i = 0; while (i + 1 < SHOTS.length && SHOTS[i + 1][0] <= t) i++;
  const [a, f] = SHOTS[i], b = SHOTS[i + 1]?.[0] ?? T.card;
  inWin(seg(t, a, b), (w, h) => f(w, h, t), '#05070a', .05);
  word(t);
  if (t >= LOCK && t < LOCK + .3) { g.fillStyle = `rgba(232,56,61,${.25 * (1 - seg(t, LOCK, LOCK + .3))})`; g.fillRect(0, 0, W, H); }
  fadeBlack(t, T.card - .35, .35, true);
  return [];
}
run({ DUR, T, EVENTS, draw, fonts: ['800 62px Figtree'] });
