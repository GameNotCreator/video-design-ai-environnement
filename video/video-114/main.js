// video-114 « Le mur de diamants » — page contract (render(t), DUR, READY, EV, TEXTS) for the lemo-opuscar render tools.
// Pure function of t, drawn in 2D in one world (the final wide frame, 1080×1920) seen through a camera; the gems are placed once
// at load (seeded hash) and drawn as vectors. Ours at the end: the phone locks (red padlock, 59:59), the music stops, he looks up.
import * as ST from './story.js';
import { seg, ss, eo, eio, clamp, lerp, hash } from '/core/lib.js';
const { SH, FLICK, LOCK, HOOK, T, DUR } = ST;

const W = 1080, H = 1920;
const NOCAP = new URLSearchParams(location.search).get('nocap') === '1';
const cv = document.getElementById('c'); cv.width = W; cv.height = H;
cv.style.width = (innerWidth || W) + 'px'; cv.style.height = (innerHeight || H) + 'px';
const g0 = cv.getContext('2d'); let g = g0;
const RED = '#C41919', CREAM = '#F5F0E8', LOGO_BG = '#F9EBDE', CTA = 'Download now';
const INK = '#1b1714', SKIN = '#f6f5f1', HOOD = '#8e8e8e', HOOD_D = '#777777', PANTS = '#1f1f21', ROCK = '#8b5a2c', ROCK_D = '#6c4420';
const LIGHT = [null, '#ff3a4c', '#2cc6ff', '#ffe92a'];   // the reel's cycle: off, red, blue, yellow
let logo, badge, gems = [], stars = [];
function noGlow() { g.shadowBlur = 0; g.shadowColor = 'rgba(0,0,0,0)'; g.shadowOffsetY = 0; }
function rgba(hex, a) { const n = parseInt(hex.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`; }
function rr(x, y, w, h, r, f) { g.beginPath(); g.roundRect(x, y, w, h, r); g.fillStyle = f; g.fill(); }
function ell(x, y, rx, ry, f, rot = 0) { g.beginPath(); g.ellipse(x, y, Math.max(.1, rx), Math.max(.1, ry), rot, 0, Math.PI * 2); g.fillStyle = f; g.fill(); }
function poly(p) { g.beginPath(); g.moveTo(p[0], p[1]); for (let i = 2; i < p.length; i += 2) g.lineTo(p[i], p[i + 1]); g.closePath(); }
function ln(p, w, c) { g.beginPath(); g.moveTo(p[0], p[1]); for (let i = 2; i < p.length; i += 2) g.lineTo(p[i], p[i + 1]); g.strokeStyle = c; g.lineWidth = w; g.lineCap = 'round'; g.lineJoin = 'round'; g.stroke(); }
function fs(f, w) { g.fillStyle = f; g.fill(); g.strokeStyle = INK; g.lineWidth = w; g.lineJoin = 'round'; g.lineCap = 'round'; g.stroke(); }
function glow(x, y, r, col, a, sy = 1) { g.save(); g.translate(x, y); g.scale(1, sy); const gr = g.createRadialGradient(0, 0, 1, 0, 0, r); gr.addColorStop(0, rgba(col, a)); gr.addColorStop(.45, rgba(col, a * .45)); gr.addColorStop(1, rgba(col, 0)); g.fillStyle = gr; g.fillRect(-r, -r, 2 * r, 2 * r); g.restore(); }
function lightAt(t) { return LIGHT[Math.floor(t / FLICK + 1e-6) % 4]; }

// ———————————————————— the world (the wide frame) ————————————————————
// the rock his gallery is dug in: everything outside it is diamonds
function rockPath() {
  g.beginPath(); g.moveTo(-80, 1030); g.bezierCurveTo(60, 1000, 170, 1040, 250, 1012); g.bezierCurveTo(320, 992, 356, 1040, 362, 1110);
  g.bezierCurveTo(368, 1210, 356, 1300, 364, 1390); g.bezierCurveTo(384, 1456, 520, 1470, 590, 1560);
  g.bezierCurveTo(650, 1650, 640, 1800, 700, 2000); g.lineTo(-80, 2000); g.closePath();
}
function galleryPath() {
  g.beginPath(); g.moveTo(-80, 1118); g.bezierCurveTo(40, 1100, 150, 1124, 240, 1106); g.bezierCurveTo(300, 1096, 330, 1130, 336, 1180);
  g.bezierCurveTo(344, 1260, 330, 1350, 338, 1446); g.lineTo(-80, 1446); g.closePath();
}
function mkWorld() {
  for (let j = 0; j < 48; j++) for (let i = 0; i < 27; i++) {
    const k = j * 27 + i, x = -40 + i * 44 + (hash(k * 3 + 1) - .5) * 40 + (j % 2) * 22, y = -40 + j * 43 + (hash(k * 3 + 2) - .5) * 36;
    gems.push([x, y, 48 + 22 * hash(k * 3 + 3), (hash(k * 7 + 5) - .5) * 6.28, hash(k * 11 + 9)]);
  }
  for (let i = 0; i < 24; i++) stars.push([60 + hash(i + 900) * 960, 40 + hash(i + 950) * 1000, hash(i + 990) * 6.28]);
}
function gem(x, y, s, a, v, lw) {   // a cut diamond seen from the side: crown, girdle, pavilion
  g.save(); g.translate(x, y); g.rotate(a); g.scale(s, s);
  const A = [-.3, -.42], M = [0, -.42], B = [.3, -.42], R = [.5, -.12], C = [0, .5], L = [-.5, -.12], P1 = [-.17, -.12], P2 = [.17, -.12];
  const f = (pts, col) => { g.beginPath(); g.moveTo(...pts[0]); for (const p of pts.slice(1)) g.lineTo(...p); g.closePath(); g.fillStyle = col; g.fill(); };
  const l = v * 14;
  f([A, M, P1, L], `hsl(193,62%,${86 - l / 2}%)`); f([M, P2, P1], `hsl(193,58%,${80 - l / 2}%)`); f([M, B, R, P2], `hsl(195,52%,${72 - l / 2}%)`);
  f([L, P1, C], `hsl(195,52%,${74 - l / 2}%)`); f([P1, P2, C], `hsl(193,58%,${82 - l / 2}%)`); f([P2, R, C], `hsl(197,48%,${64 - l / 2}%)`);
  g.strokeStyle = '#37677d'; g.lineWidth = lw / s; g.lineJoin = 'round';
  g.beginPath(); g.moveTo(...A); g.lineTo(...B); g.lineTo(...R); g.lineTo(...C); g.lineTo(...L); g.closePath(); g.stroke();
  g.lineWidth = lw * .6 / s; ln([...L, ...R], lw * .6 / s, '#37677d'); ln([...A, ...P1, ...M, ...P2, ...B], lw * .6 / s, '#37677d'); ln([...P1, ...C, ...P2], lw * .6 / s, '#37677d');
  g.restore();
}
function world(t, s, view, z) {
  const [vx0, vy0, vx1, vy1] = view;
  g.fillStyle = '#c3f1f4'; g.fillRect(vx0 - 10, vy0 - 10, vx1 - vx0 + 20, vy1 - vy0 + 20);
  const glw = 2.2 * Math.min(1, 1.7 / z);
  for (const [x, y, sz, a, v] of gems) if (x > vx0 - sz && x < vx1 + sz && y > vy0 - sz && y < vy1 + sz) gem(x, y, sz, a, v, glw);
  if (s === 'wide') for (const [x, y, ph] of stars) {   // light catching a facet now and then
    const a = Math.pow(Math.max(0, Math.sin(t * 1.7 + ph)), 14); if (a < .04) continue;
    g.globalAlpha = a; ln([x - 16, y, x + 16, y], 3, '#fff'); ln([x, y - 16, x, y + 16], 3, '#fff'); g.globalAlpha = 1;
  }
  const lw = Math.min(3.2, 5.5 / z);
  rockPath(); g.fillStyle = ROCK; g.fill(); g.strokeStyle = INK; g.lineWidth = lw * 1.2; g.stroke();
  g.save(); rockPath(); g.clip();
  for (const p of [[-40, 1060, 40, 1050, 110, 1072, 160, 1060], [210, 1040, 260, 1062, 300, 1050], [346, 1120, 352, 1180, 344, 1230], [352, 1280, 348, 1330],
    [60, 1028, 70, 1048, 120, 1056], [440, 1520, 500, 1560, 560, 1600], [520, 1700, 600, 1760]]) ln(p, lw * .8, '#4a2d14');
  for (let i = 0; i < 46; i++) {   // stones on the floor
    const x = i < 20 ? -20 + hash(i + 60) * 380 : 10 + hash(i + 60) * 600, y = i < 20 ? 1462 + hash(i + 80) * 120 : 1470 + hash(i + 80) * 440, r = (i < 20 ? 4 + 7 * hash(i + 100) : 9 + 16 * hash(i + 100));
    g.beginPath(); for (let k = 0; k < 6; k++) { const an = k / 6 * 6.28 + hash(i + 120); g.lineTo(x + Math.cos(an) * r * (.75 + .3 * hash(i * 6 + k)), y + Math.sin(an) * r * .7); } g.closePath();
    fs(i % 3 ? '#74471f' : '#5c3818', lw * .7);
  }
  g.restore();
  // the gallery: a grey hollow in the rock, a darker band under its ceiling
  galleryPath(); g.fillStyle = '#ababab'; g.fill();
  g.save(); galleryPath(); g.clip(); const gr = g.createLinearGradient(0, 1100, 0, 1200); gr.addColorStop(0, 'rgba(60,60,60,.35)'); gr.addColorStop(1, 'rgba(60,60,60,0)'); g.fillStyle = gr; g.fillRect(-80, 1090, 440, 120); g.restore();
  galleryPath(); g.strokeStyle = INK; g.lineWidth = lw; g.stroke();
  g.fillStyle = ROCK; g.fillRect(-80, 1440, 420, 10);   // floor edge (dirt)
  g.save(); g.beginPath(); g.moveTo(-80, 1446); g.lineTo(338, 1446); g.strokeStyle = INK; g.lineWidth = lw * .8; g.stroke(); g.restore();
}

// ———————————————————— him (local units: feet at 0, 1000 tall) ————————————————————
function man(t, st, col, lw) {
  // legs and shoes
  poly([-104, -402, -112, -44, -30, -44, -8, -300, 8, -300, 30, -44, 112, -44, 104, -402]); fs(PANTS, lw);
  rr(-104, -48, 70, 16, 3, '#e9e9e9'); rr(34, -48, 70, 16, 3, '#e9e9e9');
  g.beginPath(); g.moveTo(-34, -34); g.lineTo(-104, -34); g.bezierCurveTo(-150, -30, -158, -4, -140, 0); g.lineTo(-30, 0); g.bezierCurveTo(-22, -10, -24, -28, -34, -34); fs('#2c2c2e', lw);
  g.beginPath(); g.moveTo(34, -34); g.lineTo(104, -34); g.bezierCurveTo(150, -30, 158, -4, 140, 0); g.lineTo(30, 0); g.bezierCurveTo(22, -10, 24, -28, 34, -34); fs('#2c2c2e', lw);
  // hoodie
  g.beginPath(); g.moveTo(-44, -762); g.bezierCurveTo(-100, -752, -150, -740, -158, -690); g.lineTo(-162, -560); g.lineTo(-150, -392);
  g.lineTo(150, -392); g.lineTo(162, -560); g.lineTo(158, -690); g.bezierCurveTo(150, -740, 100, -752, 44, -762); g.closePath(); fs(HOOD, lw);
  rr(-150, -418, 300, 26, 6, HOOD_D); g.strokeStyle = INK; g.lineWidth = lw * .8; g.strokeRect(-150, -418, 300, 26);
  g.beginPath(); g.moveTo(-78, -530); g.lineTo(78, -530); g.lineTo(104, -430); g.lineTo(-104, -430); g.closePath(); g.strokeStyle = INK; g.lineWidth = lw * .8; g.stroke();
  ln([-78, -530, -96, -470], lw * .7, INK); ln([78, -530, 96, -470], lw * .7, INK);
  // the hood around the neck, the strings
  g.beginPath(); g.ellipse(0, -760, 82, 30, 0, 0, Math.PI * 2); fs('#9c9c9c', lw);
  rr(-24, -800, 48, 44, 10, SKIN); g.strokeStyle = INK; g.lineWidth = lw * .8; g.stroke();
  ln([-22, -742, -30, -640], lw * .7, '#d8d8d8'); ln([22, -742, 30, -650], lw * .7, '#d8d8d8');
  // his left arm (our right): hand in the pocket of his trousers
  ln([142, -712, 176, -560, 150, -440], 80, INK); ln([142, -712, 176, -560, 150, -440], 80 - 2 * lw, HOOD);
  // the pickaxe, leaning on his leg, the head on the ground
  ln([150, -430, 300, -50], 26, INK); ln([150, -430, 300, -50], 26 - 2 * lw, '#6a4424');
  g.beginPath(); g.moveTo(196, -6); g.quadraticCurveTo(300, -92, 452, -150); g.quadraticCurveTo(350, -50, 226, 16); g.closePath(); fs('#c9cbcf', lw);
  g.beginPath(); g.moveTo(282, -78); g.lineTo(320, -40); g.lineTo(306, -22); g.lineTo(268, -60); g.closePath(); fs('#9a9da3', lw * .8);
  // his right arm (our left): the phone, or lowered
  const up = st !== 'look';
  if (up) {
    ln([-142, -712, -186, -566, -96, -628], 80, INK); ln([-142, -712, -186, -566, -96, -628], 80 - 2 * lw, HOOD);
    g.save(); g.translate(-84, -668); g.rotate(-.22); rr(-26, -48, 52, 96, 10, '#2a2a2d'); g.strokeStyle = INK; g.lineWidth = lw; g.stroke();
    ell(-12, -34, 6, 6, '#555'); ell(-12, -20, 6, 6, '#555'); g.restore();
    g.beginPath(); g.ellipse(-90, -628, 30, 26, -.3, 0, Math.PI * 2); fs(SKIN, lw);
    ln([-70, -650, -56, -652], lw * .8, INK); ln([-68, -636, -54, -638], lw * .8, INK);
  } else {
    ln([-142, -712, -170, -560, -150, -446], 80, INK); ln([-142, -712, -170, -560, -150, -446], 80 - 2 * lw, HOOD);
    g.save(); g.translate(-150, -430); g.rotate(.1); rr(-22, -10, 44, 80, 9, '#2a2a2d'); g.strokeStyle = INK; g.lineWidth = lw; g.stroke(); g.restore();
    g.beginPath(); g.ellipse(-150, -432, 28, 24, 0, 0, Math.PI * 2); fs(SKIN, lw);
  }
  // the head
  g.beginPath(); g.ellipse(0, -884, 92, 112, 0, 0, Math.PI * 2); g.fillStyle = SKIN; g.fill();
  if (col) { g.save(); g.beginPath(); g.ellipse(0, -884, 92, 112, 0, 0, Math.PI * 2); g.clip(); const gr = g.createLinearGradient(0, -770, 0, -1000); gr.addColorStop(0, rgba(col, .95)); gr.addColorStop(1, rgba(col, .55)); g.fillStyle = gr; g.fillRect(-100, -1000, 200, 240); g.restore(); }
  face(t, st, lw, col);
  g.beginPath(); g.ellipse(0, -884, 92, 112, 0, 0, Math.PI * 2); g.strokeStyle = INK; g.lineWidth = lw; g.stroke();
  // the light of the screen between the phone and his face
  if (col && up) {
    g.save(); g.globalCompositeOperation = 'screen';
    glow(-70, -700, 150, col, .9, 1.5); glow(-30, -790, 110, col, .55, 1.2); glow(-84, -668, 70, '#ffffff', .35);
    g.restore();
  }
}
function face(t, st, lw, col) {
  const ink = col ? 'rgba(20,16,14,.9)' : INK;
  if (st !== 'look') {   // half-closed, pleased with himself, looking down at the phone
    for (const ex of [-38, 38]) {
      g.beginPath(); g.moveTo(ex - 24, -892); g.quadraticCurveTo(ex, -870, ex + 24, -892); g.closePath(); g.fillStyle = '#fff'; g.fill();
      g.save(); g.clip(); ell(ex - 10, -880, 10, 9, ink); g.restore();
      ln([ex - 26, -893, ex + 26, -893], lw * 1.3, ink); ln([ex - 22, -880, ex, -874, ex + 20, -882], lw * .6, ink);
    }
    ln([-24, -824, 0, -816, 22, -822, 34, -834], lw * .9, ink);
  } else {   // he looks up, toward the wall
    const k = eo(seg(t, 15.85, 16.15));
    for (const ex of [-38, 38]) {
      g.beginPath(); g.ellipse(ex, -888, 20, lerp(12, 22, k), 0, 0, Math.PI * 2); g.fillStyle = '#fff'; g.fill(); g.strokeStyle = INK; g.lineWidth = lw * .8; g.stroke();
      ell(ex + lerp(-8, 6, k), -888 + lerp(6, -9, k), 9, 9, INK); ell(ex + lerp(-5, 9, k), -888 + lerp(3, -13, k), 3, 3, '#bff4ff');
      ln([ex - 18, lerp(-912, -926, k), ex + 18, lerp(-914, -930, k)], lw * .8, INK);
    }
    g.beginPath(); g.ellipse(6, -820, lerp(14, 9, k), lerp(4, 12, k), 0, 0, Math.PI * 2); g.fillStyle = '#3a1f1f'; g.fill(); g.strokeStyle = INK; g.lineWidth = lw * .7; g.stroke();
  }
}
const MAN = { x: 190, y: 1440, s: .29 };
function camera(t, s) {
  if (s === 'full') return [226, 1300, lerp(3.3, 3.4, t / 2.67)];
  if (s === 'medium') return [200, 1232, lerp(5.6, 5.75, seg(t, 2.67, 4.13))];
  if (s === 'wide') return [540, 960, lerp(1, 1.035, eio(seg(t, 4.13, 15)))];
  return [198, 1212, lerp(7.0, 7.4, seg(t, 15.8, 17))];   // look
}

// ———————————————————— our insert: his phone, seen over his hands ————————————————————
function phoneShot(t) {
  const locked = t >= LOCK, k = ss(seg(t, LOCK, LOCK + .1)), off = ss(seg(t, LOCK + .25, LOCK + .55));
  const col = locked ? RED : (lightAt(t) || '#e8e8e8');
  // what is under the phone: the floor of the gallery, his shoes, out of focus
  g.fillStyle = '#7a4f28'; g.fillRect(0, 0, W, H);
  for (let i = 0; i < 18; i++) ell(hash(i + 400) * W, hash(i + 420) * H, 30 + 60 * hash(i + 440), 20 + 30 * hash(i + 460), i % 2 ? '#6a4321' : '#8a5c31');
  const lightA = locked ? .55 * (1 - off) : (lightAt(t) ? .6 : .18);
  g.save(); g.globalCompositeOperation = 'screen'; glow(540, 860, 760, col, lightA); g.restore();
  // the phone
  const px = 540, py = 860, pw = 470, ph = 900;
  g.save(); g.translate(px, py); g.rotate(-.05);
  g.shadowColor = 'rgba(0,0,0,.5)'; g.shadowBlur = 40; g.shadowOffsetY = 16; rr(-pw / 2, -ph / 2, pw, ph, 64, '#1d1d20'); noGlow();
  g.beginPath(); g.roundRect(-pw / 2, -ph / 2, pw, ph, 64); g.strokeStyle = INK; g.lineWidth = 8; g.stroke();
  const sw = pw - 36, sh = ph - 36;
  g.save(); g.beginPath(); g.roundRect(-sw / 2, -sh / 2, sw, sh, 48); g.clip();
  if (!locked || k < 1) {   // the feed: one full-screen video after another, a new one every flash of light
    const i = Math.floor(t / FLICK), c = lightAt(t) || '#141416';
    g.fillStyle = c; g.fillRect(-sw / 2, -sh / 2, sw, sh);
    if (lightAt(t)) {
      ell(-40 + 60 * hash(i), -60 + 80 * hash(i + 1), 120, 120, 'rgba(255,255,255,.28)');
      rr(-sw / 2 + 40, sh / 2 - 190, 240, 22, 11, 'rgba(255,255,255,.85)'); rr(-sw / 2 + 40, sh / 2 - 150, 320, 18, 9, 'rgba(255,255,255,.6)');
      for (let j = 0; j < 3; j++) ell(sw / 2 - 52, -40 + j * 96, 26, 26, 'rgba(255,255,255,.9)');
      rr(-sw / 2 + 30, sh / 2 - 60, sw - 60, 8, 4, 'rgba(255,255,255,.35)'); rr(-sw / 2 + 30, sh / 2 - 60, (sw - 60) * ((t / FLICK) % 1), 8, 4, '#fff');
    }
    if (k > 0) { g.fillStyle = `rgba(14,6,7,${k})`; g.fillRect(-sw / 2, -sh / 2, sw, sh); }
  }
  if (locked) {   // locked: the red padlock closes, the timer starts
    g.fillStyle = `rgba(14,6,7,${k})`; g.fillRect(-sw / 2, -sh / 2, sw, sh);
    const a = ss(seg(t, LOCK + .02, LOCK + .14)), drop = eo(seg(t, LOCK + .08, LOCK + .2));
    g.globalAlpha = a; g.save(); g.translate(0, -40); g.scale(lerp(.9, 1, a), lerp(.9, 1, a));
    g.shadowColor = 'rgba(196,25,25,.9)'; g.shadowBlur = 50;
    g.beginPath(); g.arc(0, -40 - 26 * (1 - drop), 62, Math.PI, 0); g.lineTo(62, -40 - 26 * (1 - drop) + 30); g.moveTo(-62, -40 - 26 * (1 - drop)); g.lineTo(-62, -40 - 26 * (1 - drop) + 30);
    g.strokeStyle = RED; g.lineWidth = 26; g.lineCap = 'round'; g.stroke();
    rr(-100, -30, 200, 160, 30, RED); noGlow(); ell(0, 34, 16, 16, '#3c080a'); rr(-6, 38, 12, 40, 5, '#3c080a');
    g.restore();
    const left = 3599 - Math.floor(Math.max(0, t - LOCK)), mm = String(Math.floor(left / 60)).padStart(2, '0'), s2 = String(left % 60).padStart(2, '0');
    g.font = '800 76px Figtree'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = CREAM; g.fillText(`${mm}:${s2}`, 0, 220);
    g.globalAlpha = 1;
  }
  g.restore();
  g.restore();
  // his hands: the left one under the phone, the right thumb on the screen
  g.save(); g.translate(px, py); g.rotate(-.05);
  g.beginPath(); g.ellipse(-pw / 2 + 20, 240, 70, 150, -.15, 0, Math.PI * 2); fs(SKIN, 8);
  g.beginPath(); g.ellipse(pw / 2 - 6, 140, 44, 64, .2, 0, Math.PI * 2); fs(SKIN, 8); g.beginPath(); g.ellipse(pw / 2 - 2, 260, 44, 62, .1, 0, Math.PI * 2); fs(SKIN, 8);
  const sy = locked ? 380 : lerp(300, 120, eio((t / FLICK / 2) % 1));
  g.beginPath(); g.ellipse(-pw / 2 + (locked ? 40 : 70), sy, 46, 78, -.5, 0, Math.PI * 2); fs(SKIN, 8);
  g.restore();
}

// the end card (client, 08/12): the real logo on its cream rounded square, « Download now », Apple's badge
const ICO = { cx: 540, cy: 690, s: 320, r: .22 }, CTA_Y = 1000, BADGE = { w: 440, y: 1062 };
function endCard(t) {
  const { cx, cy } = ICO;
  const bg = g.createRadialGradient(cx, cy - 60, 30, cx, cy, 1300);
  bg.addColorStop(0, '#151215'); bg.addColorStop(.4, '#0C0A0C'); bg.addColorStop(1, '#040304');
  g.fillStyle = bg; g.fillRect(0, 0, W, H);
  const la = ss(seg(t, T.logo, T.logo + .45)), S_ = ICO.s * lerp(.97, 1, eo(seg(t, T.logo, T.logo + .6))), R = S_ * ICO.r;
  const gl = g.createRadialGradient(cx, cy + 240, 10, cx, cy + 240, 320);
  gl.addColorStop(0, `rgba(140,20,22,${.18 * la})`); gl.addColorStop(1, 'rgba(140,20,22,0)');
  g.fillStyle = gl; g.fillRect(0, cy - 120, W, 760);
  g.save(); g.globalAlpha = la; g.shadowColor = 'rgba(0,0,0,.8)'; g.shadowBlur = 80; g.shadowOffsetY = 20;
  g.fillStyle = LOGO_BG; g.beginPath(); g.roundRect(cx - S_ / 2, cy - S_ / 2, S_, S_, R); g.fill();
  noGlow();
  g.beginPath(); g.roundRect(cx - S_ / 2, cy - S_ / 2, S_, S_, R); g.clip();
  g.imageSmoothingQuality = 'high'; g.drawImage(logo, cx - S_ / 2, cy - S_ / 2, S_, S_); g.restore();
  const ka = ss(seg(t, T.logo + .2, T.logo + .6)), kb = ss(seg(t, T.logo + .5, T.logo + .9));
  g.save(); g.globalAlpha = ka; g.fillStyle = CREAM; g.textAlign = 'center'; g.textBaseline = 'alphabetic';
  g.font = '800 66px Figtree'; g.fillText(CTA, W / 2, CTA_Y + (1 - eo(seg(t, T.logo + .2, T.logo + .7))) * 14); g.restore();
  const bw = BADGE.w, bh = bw * 40 / 135;
  g.save(); g.globalAlpha = kb; g.imageSmoothingQuality = 'high';
  g.drawImage(badge, W / 2 - bw / 2, BADGE.y + (1 - eo(seg(t, T.logo + .5, T.logo + 1.0))) * 14, bw, bh); g.restore();
  const fin = seg(t, T.card, T.card + .3); if (fin < 1) { g.fillStyle = `rgba(0,0,0,${1 - ss(fin)})`; g.fillRect(0, 0, W, H); }
}

function hook(t) {
  const ha = ss(seg(t, .1, .35)) * (1 - ss(seg(t, 3.85, 4.1)));
  if (ha <= 0 || NOCAP) return;
  g.save(); g.globalAlpha = ha; g.font = '800 70px Figtree'; g.textAlign = 'center'; g.textBaseline = 'middle';
  const w = Math.max(...HOOK.map(l => g.measureText(l).width));
  rr(540 - w / 2 - 40, 226, w + 80, 196, 32, 'rgba(0,0,0,.62)');
  g.fillStyle = '#fff'; HOOK.forEach((l, i) => g.fillText(l, 540, 280 + i * 88));
  g.restore();
}

window.DUR = DUR;
window.render = t => {
  g = g0; g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; noGlow(); g.filter = 'none'; g.globalCompositeOperation = 'source-over';
  if (t >= T.card) { endCard(t); return; }
  const s = (SH.find(s => t >= s[1] && t < s[2]) || SH[SH.length - 1])[0];
  if (s === 'phone') phoneShot(t);
  else {
    const [cx, cy, z] = camera(t, s), hw = W / 2 / z, hh = H / 2 / z;
    g.save(); g.translate(W / 2, H / 2); g.scale(z, z); g.translate(-cx, -cy);
    world(t, s, [cx - hw, cy - hh, cx + hw, cy + hh], z);
    g.save(); g.translate(MAN.x, MAN.y); g.scale(MAN.s, MAN.s);
    man(t, s === 'look' ? 'look' : 'scroll', s === 'look' ? null : lightAt(t), Math.min(7, 18 / z));
    g.restore(); g.restore();
  }
  hook(t);
  if (t > 4.1 && s !== 'phone') { g.save(); g.font = 'italic 400 40px Crimson'; const onGems = s === 'wide'; g.fillStyle = onGems ? 'rgba(18,52,66,.85)' : 'rgba(255,255,255,.75)'; g.shadowColor = onGems ? 'rgba(255,255,255,.7)' : 'rgba(0,0,0,.6)'; g.shadowBlur = 8; g.textBaseline = 'middle'; g.fillText('welock.in', 64, 236); g.restore(); }
};
window.TEXTS = t => {
  const out = [];
  if (t > .35 && t < 3.85) out.push({ id: 'hook', text: HOOK.join(' '), x0: 100, y0: 226, x1: 980, y1: 422 });
  if (t >= T.logo + .2) out.push({ id: 'cta', text: CTA, x0: 100, y0: CTA_Y - 70, x1: 980, y1: CTA_Y + 20 });
  return out;
};
window.EV = ST.EVENTS.slice().sort((a, b) => a.t - b.t);

await Promise.all(['800 66px Figtree', '800 70px Figtree', '800 76px Figtree', 'italic 400 40px Crimson'].map(f => document.fonts.load(f)));
await document.fonts.ready;
logo = new Image(); logo.src = 'assets/logo-mascot.png'; await logo.decode();
badge = new Image(); badge.src = 'assets/app-store-badge.svg'; await badge.decode();   // Apple's official badge, never redrawn
mkWorld();
window.render(0);
window.READY = true;
// preview by hand: space = pause, arrows = frame by frame
let pt = 0, play = true, last = null;
if (!navigator.webdriver) {
  addEventListener('keydown', e => { if (e.code === 'Space') play = !play; if (e.code === 'ArrowRight') pt += 1 / 30; if (e.code === 'ArrowLeft') pt -= 1 / 30; window.render(clamp(pt, 0, DUR)); });
  const loop = now => { if (last != null && play) pt = (pt + (now - last) / 1000) % DUR; last = now; window.render(pt); requestAnimationFrame(loop); };
  requestAnimationFrame(loop);
}
