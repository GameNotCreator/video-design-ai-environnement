// video-124 « Show it » — a copy of the reference reel (DebCuXGsUe-, a 4:3 motion edit) re-composed for 9:16, every image
// drawn in code: the big words, the typed line and its icons, the eye in its star, the glowing head, the cube of little
// stickers that bursts and comes back, the motorbike, the book, the record, the two hands, the four cubes that spell LOVE.
// Ours: on the closing drift a phone in the middle locks (red padlock, 59:59); then the end card.
import * as ST from './story.js';
import { seg, ss, eo, eio, clamp, lerp } from '/core/lib.js';
const { CUT, HEAD_WORDS, LINE, LOVE, PHONE, LOCK, T, DUR } = ST;

const W = 1080, H = 1920;
const NOCAP = new URLSearchParams(location.search).get('nocap') === '1';
const cv = document.getElementById('c'); cv.width = W; cv.height = H;
const g0 = cv.getContext('2d'); let g = g0;
const RED = '#C41919', CREAM = '#F5F0E8', LOGO_BG = '#F9EBDE', CTA = 'Download now', INK = '#141414';
const NEON = ['#59f2ea', '#f7f25e', '#ff7ad9', '#a77bff', '#7dffb0', '#ffb45e'];
let logo, badge;

// ———————————————————— helpers ————————————————————
function rgba(hex, a) { const n = parseInt(hex.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`; }
function noGlow() { g.shadowBlur = 0; g.shadowColor = 'rgba(0,0,0,0)'; g.shadowOffsetY = 0; }
function rr(x, y, w, h, r, f) { g.beginPath(); g.roundRect(x, y, w, h, r); g.fillStyle = f; g.fill(); }
function ell(x, y, rx, ry, f, rot = 0) { g.beginPath(); g.ellipse(x, y, Math.max(.1, rx), Math.max(.1, ry), rot, 0, Math.PI * 2); g.fillStyle = f; g.fill(); }
function glow(x, y, r, col, a) { const gr = g.createRadialGradient(x, y, 1, x, y, r); gr.addColorStop(0, rgba(col, a)); gr.addColorStop(.45, rgba(col, a * .4)); gr.addColorStop(1, rgba(col, 0)); g.fillStyle = gr; g.fillRect(x - r, y - r, 2 * r, 2 * r); }
function h2(x, y) { let n = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263); n = Math.imul(n ^ (n >>> 13), 1274126177); return ((n ^ (n >>> 16)) >>> 0) / 4294967296; }
function canvasOf(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
function bgLight() { const gr = g.createRadialGradient(540, 960, 60, 540, 960, 1250); gr.addColorStop(0, '#ffffff'); gr.addColorStop(.38, '#f3f3f3'); gr.addColorStop(1, '#9d9d9d'); g.fillStyle = gr; g.fillRect(0, 0, W, H); }
function bgDark() { const gr = g.createRadialGradient(540, 960, 60, 540, 960, 1300); gr.addColorStop(0, '#141414'); gr.addColorStop(1, '#030303'); g.fillStyle = gr; g.fillRect(0, 0, W, H); }
function txt(s, x, y, size, col, a = 1, w = 800, align = 'center') {
  if (NOCAP || a <= 0) return;
  g.save(); g.globalAlpha = a; g.font = `${w} ${size}px Figtree`; g.fillStyle = col; g.textAlign = align; g.textBaseline = 'middle'; g.fillText(s, x, y); g.restore();
}
function typed(s, x, y, size, col, t, t0, cursor = true) {   // the reel's typing: a bright block, then the word, then a blinking bar
  if (NOCAP || t < t0) return;
  g.save(); g.font = `800 ${size}px Figtree`; const w = g.measureText(s).width; g.restore();
  const k = eo(seg(t, t0, t0 + .14));
  txt(s, x, y, size, col);
  if (k < 1) { g.fillStyle = col === INK ? '#ffffff' : '#f4f4f4'; g.fillRect(x - w / 2 + w * k, y - size * .55, w * (1 - k) + 6, size * 1.1); }
  if (cursor && Math.floor((t - t0) * 2.4) % 2 === 0) { g.fillStyle = col; g.fillRect(x + w / 2 + size * .3, y - size * .5, size * .07, size); }
}

// ———————————————————— the icons (our own drawings) ————————————————————
function iHeart(s) { g.save(); g.scale(s / 100, s / 100); g.beginPath(); g.moveTo(0, 34); g.bezierCurveTo(-60, -6, -46, -58, -12, -44); g.bezierCurveTo(-4, -40, 0, -32, 0, -28); g.bezierCurveTo(0, -32, 4, -40, 12, -44); g.bezierCurveTo(46, -58, 60, -6, 0, 34); g.fillStyle = '#ff3b5c'; g.fill(); ell(-22, -24, 9, 6, 'rgba(255,255,255,.55)', -.6); g.restore(); }
function iPad(s) { g.save(); g.scale(s / 100, s / 100); rr(-34, -34, 68, 68, 16, '#e2e2ea'); rr(-24, -6, 16, 5, 2, '#444'); rr(-18.5, -12, 5, 16, 2, '#444'); ell(14, -8, 5, 5, '#ff4d5e'); ell(24, 0, 5, 5, '#3c8bff'); rr(-30, 30, 60, 6, 3, 'rgba(0,0,0,.12)'); g.restore(); }
function iMoto(s, rider = false) {
  g.save(); g.scale(s / 100, s / 100); g.lineCap = 'round';
  const wheel = (x, y) => { ell(x, y, 22, 22, '#1d1d22'); ell(x, y, 13, 13, '#b9bcc4'); ell(x, y, 5, 5, '#1d1d22'); };
  wheel(-34, 18); wheel(36, 18);
  g.fillStyle = '#e8242e'; g.beginPath(); g.moveTo(-30, 8); g.lineTo(-8, -14); g.lineTo(22, -14); g.lineTo(36, 10); g.lineTo(6, 14); g.closePath(); g.fill();
  rr(-16, -22, 30, 9, 4, '#222'); g.strokeStyle = '#555'; g.lineWidth = 5; g.beginPath(); g.moveTo(22, -14); g.lineTo(30, -32); g.moveTo(26, -32); g.lineTo(38, -34); g.stroke();
  rr(-6, 0, 22, 10, 3, '#9aa0aa');
  if (rider) {
    g.strokeStyle = '#2f6fd8'; g.lineWidth = 11; g.beginPath(); g.moveTo(-4, -18); g.lineTo(8, -48); g.lineTo(28, -34); g.stroke();
    g.beginPath(); g.moveTo(-2, -18); g.lineTo(10, 2); g.stroke();
    ell(12, -62, 13, 13, '#e9e9ee'); rr(14, -66, 12, 7, 3, '#30343c');
  }
  g.restore();
}
function iCash(s) { g.save(); g.scale(s / 100, s / 100); for (let i = 2; i >= 0; i--) { rr(-40 + i * 4, -22 - i * 6, 80, 44, 6, i ? '#3f9d4a' : '#5fc26a'); } g.strokeStyle = '#2d7a37'; g.lineWidth = 3; g.strokeRect(-32, -16, 64, 32); ell(0, 0, 11, 11, '#2d7a37'); g.font = '900 16px Figtree'; g.fillStyle = '#d6f5d9'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('$', 0, 1); g.restore(); }
function iVinyl(s, rot = 0) { g.save(); g.scale(s / 100, s / 100); g.rotate(rot); ell(0, 0, 44, 44, '#141416'); g.strokeStyle = 'rgba(255,255,255,.12)'; g.lineWidth = 1.4; for (let r = 18; r < 43; r += 3.5) { g.beginPath(); g.arc(0, 0, r, 0, Math.PI * 2); g.stroke(); } g.strokeStyle = 'rgba(255,255,255,.35)'; g.lineWidth = 3; g.beginPath(); g.arc(0, 0, 34, -.9, -.4); g.stroke(); ell(0, 0, 15, 15, '#e8202c'); ell(-4, -5, 4, 2, 'rgba(255,255,255,.5)'); ell(0, 0, 2.5, 2.5, '#111'); g.restore(); }
function iBook(s) {
  g.save(); g.scale(s / 100, s / 100);
  g.fillStyle = '#2d5bd8'; g.beginPath(); g.moveTo(-46, -24); g.lineTo(0, -16); g.lineTo(46, -24); g.lineTo(46, 26); g.lineTo(0, 34); g.lineTo(-46, 26); g.closePath(); g.fill();
  g.fillStyle = '#ffffff'; g.beginPath(); g.moveTo(-42, -28); g.quadraticCurveTo(-20, -34, 0, -20); g.lineTo(0, 28); g.quadraticCurveTo(-20, 16, -42, 22); g.closePath(); g.fill();
  g.beginPath(); g.moveTo(42, -28); g.quadraticCurveTo(20, -34, 0, -20); g.lineTo(0, 28); g.quadraticCurveTo(20, 16, 42, 22); g.closePath(); g.fillStyle = '#f4f4f4'; g.fill();
  g.strokeStyle = '#c9cfdc'; g.lineWidth = 2.5; for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(-34, -14 + i * 10); g.quadraticCurveTo(-18, -18 + i * 10, -6, -10 + i * 10); g.moveTo(6, -10 + i * 10); g.quadraticCurveTo(18, -18 + i * 10, 34, -14 + i * 10); g.stroke(); }
  g.restore();
}
function iCoin(s) { g.save(); g.scale(s / 100, s / 100); ell(0, 0, 32, 32, '#f2b82f'); ell(0, 0, 24, 24, '#ffd45c'); g.font = '900 30px Figtree'; g.fillStyle = '#c98a12'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('1', 0, 2); g.restore(); }
function iNote(s, col = '#e8202c') { g.save(); g.scale(s / 100, s / 100); ell(-12, 22, 15, 11, col, -.4); g.fillStyle = col; g.fillRect(0, -34, 6, 56); g.beginPath(); g.moveTo(6, -34); g.quadraticCurveTo(30, -26, 24, -2); g.quadraticCurveTo(22, -16, 6, -18); g.closePath(); g.fill(); g.restore(); }
function iMic(s) { g.save(); g.scale(s / 100, s / 100); g.rotate(-.35); rr(-17, -48, 34, 46, 17, '#9da3ad'); g.strokeStyle = '#6d727b'; g.lineWidth = 2; for (let i = -40; i < -6; i += 7) { g.beginPath(); g.moveTo(-14, i); g.lineTo(14, i); g.stroke(); } rr(-9, -4, 18, 44, 7, '#1f1f24'); g.strokeStyle = '#1f1f24'; g.lineWidth = 5; g.beginPath(); g.moveTo(0, 40); g.bezierCurveTo(4, 60, 26, 56, 20, 74); g.stroke(); g.restore(); }
function iNotepad(s) { g.save(); g.scale(s / 100, s / 100); rr(-36, -40, 72, 84, 6, '#ffffff'); g.strokeStyle = '#222'; g.lineWidth = 3; g.strokeRect(-36, -40, 72, 84); g.strokeStyle = '#8fb6f0'; g.lineWidth = 2; for (let y = -22; y < 40; y += 10) { g.beginPath(); g.moveTo(-28, y); g.lineTo(28, y); g.stroke(); } g.fillStyle = '#555'; for (let x = -28; x <= 28; x += 9) ell(x, -40, 3, 6, '#555'); g.save(); g.translate(16, 2); g.rotate(.75); rr(-7, -40, 14, 62, 2, '#f7c843'); g.fillStyle = '#f3c9a8'; g.beginPath(); g.moveTo(-7, 22); g.lineTo(7, 22); g.lineTo(0, 36); g.fill(); ell(0, 34, 2, 3, '#333'); rr(-7, -46, 14, 8, 2, '#ef7f9a'); g.restore(); g.restore(); }
const ICONS = [iHeart, iPad, s => iMoto(s), iCash, s => iVinyl(s), iBook, iCoin, s => iNote(s)];

// sticker tiles for the cube, drawn once
const TILES = [];
function buildTiles() {
  const prev = g;
  for (let i = 0; i < 24; i++) {
    const c = canvasOf(160, 160); g = c.getContext('2d');
    const col = NEON[i % NEON.length]; rr(0, 0, 160, 160, 18, col);
    const hl = g.createLinearGradient(0, 0, 160, 160); hl.addColorStop(0, 'rgba(255,255,255,.45)'); hl.addColorStop(.5, 'rgba(255,255,255,0)'); g.fillStyle = hl; g.fillRect(0, 0, 160, 160);
    g.save(); g.translate(80, 82); ICONS[(i * 5 + (i >> 2)) % ICONS.length](92); g.restore();
    TILES.push(c);
  }
  g = prev;
}

// ———————————————————— the cube of stickers (3×3×3), in 3D ————————————————————
const FACES = [
  { n: [0, 0, 1], o: [-1, -1, 1], u: [2, 0, 0], v: [0, 2, 0] }, { n: [0, 0, -1], o: [1, -1, -1], u: [-2, 0, 0], v: [0, 2, 0] },
  { n: [1, 0, 0], o: [1, -1, 1], u: [0, 0, -2], v: [0, 2, 0] }, { n: [-1, 0, 0], o: [-1, -1, -1], u: [0, 0, 2], v: [0, 2, 0] },
  { n: [0, -1, 0], o: [-1, -1, -1], u: [2, 0, 0], v: [0, 0, 2] }, { n: [0, 1, 0], o: [-1, 1, 1], u: [2, 0, 0], v: [0, 0, -2] }];
function rot(p, ax, ay, az = 0) {
  let [x, y, z] = p, c = Math.cos(ay), s = Math.sin(ay); [x, z] = [x * c + z * s, -x * s + z * c];
  c = Math.cos(ax); s = Math.sin(ax); [y, z] = [y * c - z * s, y * s + z * c];
  if (az) { c = Math.cos(az); s = Math.sin(az); [x, y] = [x * c - y * s, x * s + y * c]; }
  return [x, y, z];
}
const CUBIES = []; for (let x = -1; x <= 1; x++) for (let y = -1; y <= 1; y++) for (let z = -1; z <= 1; z++) CUBIES.push([x, y, z]);
// draws cubies: list of { c: centre (world units), ax, ay, az: own spin, s: size, outer: [bool per face] }; view rotation vx, vy
function drawCubies(list, vx, vy, cx, cy, S, opt = {}) {
  const D = 9, faces = [];
  list.forEach((q, qi) => FACES.forEach((f, fi) => {
    const local = p => rot([p[0] * q.s * .5, p[1] * q.s * .5, p[2] * q.s * .5], q.ax, q.ay, q.az);
    const tr = p => { const l = local(p); return rot([q.c[0] + l[0], q.c[1] + l[1], q.c[2] + l[2]], vx, vy); };
    const n = rot(rot(f.n, q.ax, q.ay, q.az), vx, vy); if (n[2] <= .02) return;
    const P = [f.o, [f.o[0] + f.u[0], f.o[1] + f.u[1], f.o[2] + f.u[2]], [f.o[0] + f.u[0] + f.v[0], f.o[1] + f.u[1] + f.v[1], f.o[2] + f.u[2] + f.v[2]], [f.o[0] + f.v[0], f.o[1] + f.v[1], f.o[2] + f.v[2]]].map(tr);
    if (P.some(p => p[2] > D - .9)) return;   // flown past the camera
    const z = (P[0][2] + P[1][2] + P[2][2] + P[3][2]) / 4;
    const scr = P.map(p => { const k = D / (D - p[2]); return [cx + p[0] * S * k, cy + p[1] * S * k]; });
    faces.push({ z, scr, nz: n[2], tile: q.outer[fi] ? q.tiles[fi] : -1, a: q.a ?? 1 });
  }));
  faces.sort((a, b) => a.z - b.z);
  faces.forEach(f => {
    const [p0, p1, , p3] = f.scr; g.save(); g.globalAlpha = f.a;
    g.beginPath(); f.scr.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.closePath();
    if (f.tile < 0) { g.fillStyle = '#2a2a30'; g.fill(); }
    else { g.save(); g.clip(); g.transform(p1[0] - p0[0], p1[1] - p0[1], p3[0] - p0[0], p3[1] - p0[1], p0[0], p0[1]); g.drawImage(TILES[f.tile], 0, 0, 1, 1); g.restore(); }
    g.beginPath(); f.scr.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.closePath();
    g.fillStyle = `rgba(0,0,0,${(1 - f.nz) * .28})`; g.fill();
    g.strokeStyle = opt.edge || 'rgba(255,255,255,.85)'; g.lineWidth = opt.lw || 3; g.stroke();
    g.restore();
  });
}
function bigCube(spread, t, seed = 0) {   // the 27 cubies; spread 0 = assembled, 1 = burst toward the camera
  return CUBIES.map((p, i) => {
    const r1 = h2(i, 11 + seed), r2 = h2(i, 12 + seed), r3 = h2(i, 13 + seed);
    const out = [p[0] === 1 ? 0 : p[0] === -1 ? 0 : -1, 0, 0];
    const outer = FACES.map(() => true);   // every face a sticker, as in the reel's burst
    const k = spread, dir = [p[0] + (r1 - .5) * 1.4, p[1] + (r2 - .5) * 1.4, p[2] + .6 + r3 * 1.6];
    return { c: [p[0] * 1.08 + dir[0] * k * 3.2, p[1] * 1.08 + dir[1] * k * 3.2, p[2] * 1.08 + dir[2] * k * 3.4], s: 1, ax: k * (r1 - .5) * 6, ay: k * (r2 - .5) * 6, az: k * (r3 - .5) * 4, outer, tiles: FACES.map((f, fi) => Math.floor(h2(i * 6 + fi, 7 + seed) * 24)) };
  });
}
function scattered(t, t0, seed, n, spreadX = 4.2, spreadY = 6.5) {   // loose cubies tumbling across the white
  return Array.from({ length: n }, (_, i) => {
    const r = j => h2(i * 7 + j, seed), age = t - t0;
    return { c: [(r(1) - .5) * spreadX + (r(2) - .5) * age * 1.2, (r(3) - .5) * spreadY - age * .5 * (r(4) - .3), (r(5) - .2) * 3 + age * 1.6 * r(6)], s: .55 + r(7) * .55,
      ax: r(8) * 6 + age * (r(9) - .5) * 4, ay: r(10) * 6 + age * (r(11) - .5) * 4, az: r(12) * 3, outer: [1, 1, 1, 1, 1, 1], tiles: [0, 1, 2, 3, 4, 5].map(f => Math.floor(r(13 + f) * 24)) };
  });
}

// ———————————————————— the glowing silhouettes: head and hands, drawn once with their glow ————————————————————
let HEADC, HANDC;
function glowCache(w, h, draw, blur, coreCols) {
  const base = canvasOf(w, h), bx = base.getContext('2d'); const prev = g; g = bx; draw(coreCols); g = prev;
  const out = canvasOf(w, h), ox = out.getContext('2d');
  ox.filter = `blur(${blur}px)`; ox.drawImage(base, 0, 0); ox.filter = `blur(${blur * .35}px)`; ox.drawImage(base, 0, 0); ox.filter = 'none'; ox.globalAlpha = .9; ox.drawImage(base, 0, 0);
  return out;
}
function headPath() {
  g.beginPath(); g.moveTo(40, 800); g.bezierCurveTo(60, 700, 170, 660, 200, 600); g.quadraticCurveTo(205, 560, 182, 530);
  g.quadraticCurveTo(160, 520, 165, 495); g.quadraticCurveTo(140, 482, 150, 462); g.quadraticCurveTo(142, 448, 152, 440);
  g.quadraticCurveTo(118, 420, 112, 398); g.quadraticCurveTo(120, 380, 150, 372); g.quadraticCurveTo(150, 330, 165, 290);
  g.bezierCurveTo(175, 200, 250, 140, 330, 140); g.bezierCurveTo(430, 140, 480, 220, 470, 320); g.bezierCurveTo(465, 400, 440, 440, 430, 480);
  g.quadraticCurveTo(420, 560, 430, 600); g.bezierCurveTo(500, 660, 600, 690, 620, 800); g.closePath();
}
function buildGlows() {
  HEADC = glowCache(660, 820, () => {
    const gr = g.createRadialGradient(300, 430, 20, 300, 460, 420); gr.addColorStop(0, '#fff6cf'); gr.addColorStop(.3, '#ffd34d'); gr.addColorStop(.62, '#ff8d22'); gr.addColorStop(1, '#c2410c');
    headPath(); g.fillStyle = gr; g.fill();
  }, 26);
  HANDC = glowCache(760, 300, () => {
    const gr = g.createLinearGradient(0, 0, 760, 0); gr.addColorStop(0, '#ff7a1a'); gr.addColorStop(.6, '#ffc24a'); gr.addColorStop(1, '#fff0b5');
    g.fillStyle = gr; g.strokeStyle = gr; g.lineCap = 'round';
    g.beginPath(); g.moveTo(0, 120); g.lineTo(430, 130); g.lineTo(440, 200); g.lineTo(0, 210); g.closePath(); g.fill();   // forearm
    ell(500, 160, 95, 62, gr, -.05);                                                                                   // palm
    const finger = (x0, y0, x1, y1, w) => { g.lineWidth = w; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke(); };
    finger(560, 118, 720, 108, 34); finger(570, 150, 690, 168, 32); finger(560, 182, 660, 205, 30); finger(540, 208, 620, 236, 26); finger(470, 110, 540, 70, 34);
  }, 18);
}

// ———————————————————— the shots ————————————————————
function shotWords(t) { bgLight(); if (t < .3) txt('how', 540, 960, 240, INK, 1, 900); else txt('do you', 540, 960, 240, INK, 1, 900); }
function shotLine(t) {
  bgLight(); typed('how do you com', 540, 660, 64, INK, t, CUT.line, false);
  g.save(); g.setLineDash([12, 9]); g.strokeStyle = '#555'; g.lineWidth = 3; g.strokeRect(380, 860, 320, 320); g.restore();
  g.save(); g.translate(540, 1020); (t < .85 ? iMic : iNotepad)(270); g.restore();
}
function shotType(t) {
  bgLight(); const shown = LINE.filter(([a]) => t >= a);
  const rows = [['how', 'do', 'you'], ['communicate', 'that'], ["you're", 'going', 'through']];
  rows.forEach((row, ri) => {
    const words = row.filter(w => ['how', 'do', 'you'].includes(w) || shown.some(([, s]) => s === w));
    if (!words.length) return; const s = words.join(' ');
    const fresh = shown.length && shown[shown.length - 1][1] === words[words.length - 1] && ri === 2 ? ss(seg(t, shown[shown.length - 1][0], shown[shown.length - 1][0] + .25)) : 1;
    if (fresh < 1 && words.length > 1) { const head = words.slice(0, -1).join(' '); g.save(); g.font = '800 70px Figtree'; const wh = g.measureText(head + ' ').width, wa = g.measureText(s).width; g.restore(); txt(head, 540 - wa / 2, 830 + ri * 96, 70, INK, 1, 800, 'left'); txt(words[words.length - 1], 540 - wa / 2 + wh, 830 + ri * 96, 70, '#9a9a9a', .4 + .6 * fresh, 800, 'left'); }
    else txt(s, 540, 830 + ri * 96, 70, INK);
  });
}
function star(R, r, n = 6) { g.beginPath(); for (let i = 0; i < n * 2; i++) { const a = -Math.PI / 2 + i * Math.PI / n, rad = i % 2 ? r : R; g.lineTo(Math.cos(a) * rad, Math.sin(a) * rad); } g.closePath(); }
function shotEye(t) {
  bgLight();
  const k = eo(seg(t, CUT.eye, CUT.eye + .35)), sc = lerp(2.3, 1, k), sway = Math.sin((t - CUT.eye) * 2) * .05;
  if (k < 1) { g.save(); g.globalCompositeOperation = 'lighter'; glow(540, 960, 900, '#ffffff', .8 * (1 - k)); g.restore(); }
  g.save(); g.translate(540, 960); g.scale(sc, sc); g.rotate(sway); g.lineJoin = 'round';
  [['#f7f25e', -14, 10], ['#59f2ea', 14, -10], ['#ff5fa8', 0, 0]].forEach(([c, dx, dy]) => { g.save(); g.translate(dx, dy); star(250, 165); g.fillStyle = c; g.fill(); g.lineWidth = 60; g.strokeStyle = c; g.stroke(); g.restore(); });
  g.beginPath(); g.moveTo(-200, 0); g.quadraticCurveTo(0, -150, 200, 0); g.quadraticCurveTo(0, 150, -200, 0); g.closePath(); g.fillStyle = '#ffffff'; g.fill(); g.lineWidth = 16; g.strokeStyle = '#e0245e'; g.stroke();
  const ir = g.createRadialGradient(-20, -20, 6, 0, 0, 80); ir.addColorStop(0, '#f2f4ff'); ir.addColorStop(.5, '#9aa6d6'); ir.addColorStop(1, '#3b4675'); ell(0, 0, 76, 76, ir); ell(0, 0, 30, 30, '#121626'); ell(-22, -24, 14, 10, 'rgba(255,255,255,.9)');
  g.restore();
  txt('how do you communicate', 540, 520, 58, INK); txt('through a change?', 540, 1400, 58, INK);
}
function shotFlash(t) {
  g.fillStyle = '#000'; g.fillRect(0, 0, W, H); const k = seg(t, CUT.flash, CUT.head);
  g.save(); g.globalCompositeOperation = 'lighter'; glow(540, 960, 700 + 300 * k, '#ffd9a8', .7); g.translate(540, 960); g.rotate(k * .6); star(260 * (1 - k * .3), 90, 6); g.fillStyle = 'rgba(220,250,255,.95)'; g.fill(); glow(0, 0, 360, '#9ff6ff', .9); g.restore();
}
function shotHead(t) {
  bgDark();
  const br = .75 + .25 * ss(seg(t, 5.9, 6.25)), k = eo(seg(t, CUT.head, CUT.head + .5));
  g.save(); g.globalAlpha = lerp(.4, 1, k) * br; g.globalCompositeOperation = 'lighter'; g.drawImage(HEADC, 540 - 0.78 * 330, 590, 660 * .78, 820 * .78); g.restore();
  if (t >= 4.3 && t < 4.75) { const r = seg(t, 4.3, 4.75); g.save(); g.translate(540, 900); g.rotate(-.35); g.strokeStyle = `rgba(255,255,255,${.8 * (1 - r)})`; g.lineWidth = 4; g.beginPath(); g.ellipse(0, 0, 330, 120, 0, -1 + r * 6, 2.4 + r * 6); g.stroke(); g.restore(); }
  const L = HEAD_WORDS.filter(([a, , s]) => t >= a && s === 'L').pop(), R = HEAD_WORDS.filter(([a, , s]) => t >= a && s === 'R').pop();
  if (L) txt(L[1], 190, 900, 58, '#ffffff'); if (R) txt(R[1], 812, 900, 58, '#ffffff');
}
function shotCube(t) {
  bgLight(); glow(540, 960, 520, '#c9fbff', .5);
  const spread = Math.pow(eio(seg(t, 7.55, 8.33)), 1.2);
  const vy = .6 + (t - CUT.cube) * 1.6, vx = -.45 + Math.sin((t - CUT.cube) * 1.3) * .2;
  const pop = eo(seg(t, CUT.cube, CUT.cube + .3));
  drawCubies(bigCube(spread, t), vx, vy, 540, 960, 118 * lerp(.6, 1, pop));
}
function shotFly(t, t0, seed) { bgLight(); glow(540, 960, 600, '#f6ffb0', .35); drawCubies(scattered(t, t0, seed, 14), .3, .2, 540, 960, 120, { edge: 'rgba(255,255,255,.9)', lw: 4 }); }
function darkWord(t, word, t0, drawIcon) { bgDark(); drawIcon(); typed(word, 540, 1250, 92, '#ffffff', t, t0); }
function shotMoto(t) {
  darkWord(t, 'action.', CUT.moto, () => {
    const k = seg(t, CUT.moto, CUT.fly1);
    g.save(); g.translate(250, 1060); g.fillStyle = '#9a6a3a'; g.beginPath(); g.moveTo(-200, 60); g.lineTo(160, 60); g.lineTo(40, -40); g.closePath(); g.fill(); g.restore();   // the ramp
    for (let i = 0; i < 6; i++) ell(240 + i * 22 - k * 60, 1110 - h2(i, 3) * 30, 26 + h2(i, 4) * 18, 18, `rgba(220,220,220,${.5 * (1 - k)})`);
    g.save(); g.translate(lerp(420, 600, k), lerp(900, 760, eo(k))); g.rotate(-.45 - .25 * k); iMoto(420, true); g.restore();
    if (k < .2) { g.strokeStyle = 'rgba(255,255,255,.7)'; g.lineWidth = 4; for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(150 + i * 30, 700 + i * 40); g.lineTo(220 + i * 30, 690 + i * 40); g.stroke(); } }
  });
}
function shotBook(t) {
  darkWord(t, 'intention.', CUT.book, () => {
    g.save(); g.strokeStyle = '#1238f0'; g.lineCap = 'round'; g.lineWidth = 150; g.beginPath(); g.moveTo(-80, 1300); g.bezierCurveTo(240, 980, 260, 820, 520, 560); g.lineTo(760, 300); g.stroke(); g.restore();
    g.save(); g.translate(500, 830); g.rotate(-.12 + (t - CUT.book) * .2); iBook(440); g.restore();
  });
}
function shotVinyl(t) {
  darkWord(t, 'curiosity.', CUT.vinyl, () => {
    g.save(); g.translate(540, 820); iVinyl(460, (t - CUT.vinyl) * 4); g.restore();
    [[800, 520, 0], [250, 560, .2], [830, 1040, .4], [290, 1060, .6]].forEach(([x, y, d], i) => { const a = ss(seg(t, CUT.vinyl + d, CUT.vinyl + d + .2)); g.save(); g.globalAlpha = a; g.translate(x, y - Math.sin((t - CUT.vinyl) * 5 + i) * 10); g.rotate(i % 2 ? .25 : -.2); iNote(130); g.restore(); });
    if (t < CUT.vinyl + .2) { g.strokeStyle = 'rgba(255,255,255,.75)'; g.lineWidth = 4; [[-.5, 340], [.4, 360], [2.6, 330], [3.4, 350]].forEach(([a, r]) => { g.beginPath(); g.moveTo(540 + Math.cos(a) * r, 820 + Math.sin(a) * r); g.lineTo(540 + Math.cos(a) * (r + 120), 820 + Math.sin(a) * (r + 120)); g.stroke(); }); }
  });
}
function shotCube2(t) {
  bgLight();
  const back = 1 - eo(seg(t, CUT.cube2, CUT.cube2 + .45)), vy = 2.2 + (t - CUT.cube2) * 1.9, vx = -.5;
  const draw = (dx, a) => { g.save(); g.globalAlpha = a; drawCubies(bigCube(back * .6, t, 3), vx, vy, 540 + dx, 960, 118); g.restore(); };
  const sm = ss(seg(t, 12.9, 13.45));
  if (sm > 0) { for (let i = 5; i >= 1; i--) draw(-i * 70 * sm, .16); }
  draw(0, 1 - .5 * sm);
  const ring = ss(seg(t, 12.2, 12.5)) * (1 - sm);
  if (ring > 0) { g.save(); g.translate(540, 960); g.rotate(-.3); g.strokeStyle = rgba('#e01e3c', .9 * ring); g.lineWidth = 7; g.beginPath(); g.ellipse(0, 0, 430, 150, 0, (t - 12.2) * 2.5, (t - 12.2) * 2.5 + 3.8); g.stroke(); g.restore(); }
  const wo = ss(seg(t, 13.35, CUT.through)); if (wo > 0) { g.fillStyle = `rgba(255,255,255,${wo})`; g.fillRect(0, 0, W, H); }
}
function shotThrough(t) {
  g.fillStyle = '#000'; g.fillRect(0, 0, W, H);
  const gr = g.createRadialGradient(540, 960, 200, 540, 960, 560); gr.addColorStop(0, '#ffffff'); gr.addColorStop(.85, '#f2f2f2'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, W, H);
  typed('through', 540, 960, 64, '#555555', t, CUT.through);
}
function shotHands(t) {
  bgDark();
  const k = eo(seg(t, CUT.hands, CUT.hands + .5)), drift = (t - CUT.hands) * 12;
  g.save(); g.globalCompositeOperation = 'lighter';
  g.save(); g.translate(lerp(-260, -120, k) + drift, lerp(260, 380, k) + drift * .6); g.rotate(.62); g.drawImage(HANDC, 0, -150); g.restore();
  g.save(); g.translate(lerp(1340, 1200, k), lerp(1720, 1600, k)); g.rotate(Math.PI + .62); g.scale(1, -1); g.drawImage(HANDC, 0, -150); g.restore();
  g.restore();
  if (NOCAP) return;
  const words = [['through', CUT.hands], ['ones', CUT.hands], ['own', 14.2], ['ability', 14.33]];
  g.save(); g.font = '800 62px Figtree'; const sp = g.measureText(' ').width * 1.6; const ws = words.map(([w]) => g.measureText(w).width); g.restore();
  let x = 540 - (ws.reduce((a, b) => a + b) + sp * 3) / 2;
  words.forEach(([w, a], i) => { if (t >= a) { const kk = eo(seg(t, a, a + .12)); txt(w, x + ws[i] / 2, 960, 62, '#ffffff'); if (kk < 1) { g.fillStyle = '#ffffff'; g.fillRect(x + ws[i] * kk, 925, ws[i] * (1 - kk) + 4, 70); } } x += ws[i] + sp; });
}
function loveCube(x, y, s, col, draw) {
  const d = s * .16;
  g.fillStyle = rgba(col, 1); g.beginPath(); g.moveTo(x - s / 2, y - s / 2); g.lineTo(x - s / 2 + d, y - s / 2 - d); g.lineTo(x + s / 2 + d, y - s / 2 - d); g.lineTo(x + s / 2, y - s / 2); g.closePath(); g.fill();
  g.fillStyle = 'rgba(255,255,255,.35)'; g.fill();
  g.fillStyle = col; g.beginPath(); g.moveTo(x + s / 2, y - s / 2); g.lineTo(x + s / 2 + d, y - s / 2 - d); g.lineTo(x + s / 2 + d, y + s / 2 - d); g.lineTo(x + s / 2, y + s / 2); g.closePath(); g.fill(); g.fillStyle = 'rgba(0,0,0,.25)'; g.fill();
  rr(x - s / 2, y - s / 2, s, s, 10, col); g.strokeStyle = 'rgba(255,255,255,.8)'; g.lineWidth = 4; g.beginPath(); g.roundRect(x - s / 2, y - s / 2, s, s, 10); g.stroke();
  g.save(); g.translate(x, y); draw(); g.restore();
}
function shotLove(t) {
  const n = LOVE.filter(a => t >= a).length, bgs = ['#bff8f5', '#f6a6f2', '#fbfbdc', '#e8defa'];
  g.fillStyle = bgs[n - 1]; g.fillRect(0, 0, W, H);
  if (n === 1) glow(80, 960, 900, '#5cf3f0', .55);
  const cols = ['#f0404e', '#c25cf0', '#f2b24a', '#8a6cf0'], letters = 'LOVE', icons = [null, s => iMoto(s), iBook, s => iVinyl(s)];
  const S = 168, gap = 30, x0 = 540 - (4 * S + 3 * gap) / 2 + S / 2 - 10;
  for (let i = 0; i < 4; i++) {
    const on = i < n, flip = on ? ss(seg(t, LOVE[i], LOVE[i] + .12)) : 0;
    loveCube(x0 + i * (S + gap), 960, S, on ? cols[i] : '#d7d2e6', () => {
      if (on) { g.globalAlpha = flip; g.font = '800 100px Figtree'; g.fillStyle = '#ffffff'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(letters[i], 0, 4); g.globalAlpha = 1; }
      else if (icons[i]) icons[i](120);
    });
  }
}
function phone(px, py, s, t) {
  const pw = 250 * s, ph = 480 * s, locked = t >= LOCK, kL = ss(seg(t, LOCK, LOCK + .08));
  g.save(); g.shadowColor = 'rgba(0,0,0,.35)'; g.shadowBlur = 60 * s; g.shadowOffsetY = 24 * s; rr(px - pw / 2, py - ph / 2, pw, ph, 36 * s, '#1b1b1f'); g.restore();
  if (locked) { g.save(); g.globalAlpha = .28 * kL; glow(px, py, 520 * s, RED, 1); g.restore(); }
  const sw = pw - 20 * s, sh = ph - 20 * s;
  g.save(); g.beginPath(); g.roundRect(px - sw / 2, py - sh / 2, sw, sh, 28 * s); g.clip();
  const col = NEON[Math.floor((t - PHONE) / .18) % NEON.length];
  g.fillStyle = col; g.fillRect(px - sw / 2, py - sh / 2, sw, sh);
  const off = ((t - PHONE) % .18) / .18; for (let i = -1; i < 3; i++) rr(px - sw / 2 + 18 * s, py - sh / 2 + (30 + i * 150 - off * 150) * s, sw - 36 * s, 120 * s, 14 * s, 'rgba(255,255,255,.45)');
  if (locked) {
    g.fillStyle = `rgba(14,6,7,${kL})`; g.fillRect(px - sw / 2, py - sh / 2, sw, sh);
    const a = ss(seg(t, LOCK + .01, LOCK + .1)), drop = eo(seg(t, LOCK + .05, LOCK + .16));
    g.globalAlpha = a; g.save(); g.translate(px, py - 30 * s); g.scale(s, s);
    g.shadowColor = 'rgba(196,25,25,.9)'; g.shadowBlur = 40;
    const sy = -40 - 18 * (1 - drop);
    g.beginPath(); g.moveTo(-40, sy + 22); g.lineTo(-40, sy); g.arc(0, sy, 40, Math.PI, 0); g.lineTo(40, sy + 22); g.strokeStyle = RED; g.lineWidth = 17; g.lineCap = 'round'; g.stroke();
    rr(-64, -24, 128, 104, 20, RED); noGlow(); ell(0, 18, 10, 10, '#3c080a'); rr(-4, 20, 8, 26, 3, '#3c080a');
    const rem = 3599 - Math.floor(Math.max(0, t - LOCK - .4));
    g.font = '800 48px Figtree'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = CREAM; g.fillText(`${Math.floor(rem / 60)}:${String(rem % 60).padStart(2, '0')}`, 0, 150);
    g.restore(); g.globalAlpha = 1;
  }
  g.restore();
}
function shotDrift(t) {
  bgLight();
  const k = t - CUT.drift, list = CUBIES.map((p, i) => {
    const r = j => h2(i * 5 + j, 41), sp = .9 + k * .55;
    return { c: [(p[0] * 1.6 + (r(1) - .5) * 1.4) * sp * 1.3, (p[1] * 2.4 + (r(2) - .5) * 1.6) * sp * 1.3, p[2] * .6 - 1.5], s: .35, ax: r(3) * 6 + k * .8, ay: r(4) * 6 + k * .7, az: 0, outer: [1, 1, 1, 1, 1, 1], tiles: [0, 1, 2, 3, 4, 5].map(f => Math.floor(r(5 + f) * 24)) };
  });
  drawCubies(list, 0, 0, 540, 960, 120, { lw: 2 });
  const a = eo(seg(t, PHONE, PHONE + .35));
  if (a > 0) { g.save(); g.globalAlpha = a; phone(540, 960, lerp(.85, 1, a), t); g.restore(); }
}

// ———————————————————— the end card ————————————————————
const ICO = { cx: 540, cy: 690, s: 320, r: .22 }, CTA_Y = 1000, BADGE = { w: 440, y: 1062 };
function endCard(t) {
  const { cx, cy } = ICO;
  const bgc = g.createRadialGradient(cx, cy - 60, 30, cx, cy, 1300); bgc.addColorStop(0, '#151215'); bgc.addColorStop(.4, '#0C0A0C'); bgc.addColorStop(1, '#040304');
  g.fillStyle = bgc; g.fillRect(0, 0, W, H);
  const la = ss(seg(t, T.logo, T.logo + .45)), S_ = ICO.s * lerp(.97, 1, eo(seg(t, T.logo, T.logo + .6))), R = S_ * ICO.r;
  const gl = g.createRadialGradient(cx, cy + 240, 10, cx, cy + 240, 320); gl.addColorStop(0, `rgba(140,20,22,${.18 * la})`); gl.addColorStop(1, 'rgba(140,20,22,0)');
  g.fillStyle = gl; g.fillRect(0, cy - 120, W, 760);
  g.save(); g.globalAlpha = la; g.shadowColor = 'rgba(0,0,0,.8)'; g.shadowBlur = 80; g.shadowOffsetY = 20;
  g.fillStyle = LOGO_BG; g.beginPath(); g.roundRect(cx - S_ / 2, cy - S_ / 2, S_, S_, R); g.fill(); noGlow();
  g.beginPath(); g.roundRect(cx - S_ / 2, cy - S_ / 2, S_, S_, R); g.clip(); g.imageSmoothingQuality = 'high'; g.drawImage(logo, cx - S_ / 2, cy - S_ / 2, S_, S_); g.restore();
  const ka = ss(seg(t, T.logo + .2, T.logo + .6)), kb = ss(seg(t, T.logo + .5, T.logo + .9));
  g.save(); g.globalAlpha = ka; g.fillStyle = CREAM; g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.font = '800 66px Figtree'; g.fillText(CTA, W / 2, CTA_Y + (1 - eo(seg(t, T.logo + .2, T.logo + .7))) * 14); g.restore();
  const bw = BADGE.w, bh = bw * 40 / 135; g.save(); g.globalAlpha = kb; g.imageSmoothingQuality = 'high'; g.drawImage(badge, W / 2 - bw / 2, BADGE.y + (1 - eo(seg(t, T.logo + .5, T.logo + 1.0))) * 14, bw, bh); g.restore();
  const fin = seg(t, T.card, T.card + .3); if (fin < 1) { g.fillStyle = `rgba(0,0,0,${1 - ss(fin)})`; g.fillRect(0, 0, W, H); }
}

const DARK = new Set(['flash', 'head', 'moto', 'book', 'vinyl', 'through', 'hands']);
window.DUR = DUR;
window.render = t => {
  g = g0; g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; noGlow(); g.filter = 'none'; g.globalCompositeOperation = 'source-over';
  if (t >= T.card) { endCard(t); return; }
  const name = Object.keys(CUT).filter(k => t >= CUT[k]).pop();
  ({ words: shotWords, line: shotLine, type: shotType, eye: shotEye, flash: shotFlash, head: shotHead, cube: shotCube, moto: shotMoto,
    fly1: t => shotFly(t, CUT.fly1, 21), book: shotBook, fly2: t => shotFly(t, CUT.fly2, 33), vinyl: shotVinyl, cube2: shotCube2,
    through: shotThrough, hands: shotHands, love: shotLove, drift: shotDrift })[name](t);
  g.save(); g.font = 'italic 400 40px Crimson'; g.fillStyle = DARK.has(name) ? 'rgba(255,255,255,.75)' : 'rgba(20,20,20,.55)'; g.textBaseline = 'middle'; g.textAlign = 'left'; g.fillText('welock.in', 64, 236); g.restore();
};
window.TEXTS = t => {
  // the words follow the reel's voice and cuts (its own timing): readcheck.mjs is told only the call to action
  const out = [];
  if (t >= T.logo + .2) out.push({ id: 'cta', text: CTA, x0: 100, y0: CTA_Y - 70, x1: 980, y1: CTA_Y + 20 });
  return out;
};
window.EV = ST.EVENTS.slice().sort((a, b) => a.t - b.t);

await Promise.all(['800 66px Figtree', '900 240px Figtree', '800 70px Figtree', '800 48px Figtree', '900 16px Figtree', 'italic 400 40px Crimson'].map(f => document.fonts.load(f)));
await document.fonts.ready;
logo = new Image(); logo.src = 'assets/logo-mascot.png'; await logo.decode();
badge = new Image(); badge.src = 'assets/app-store-badge.svg'; await badge.decode();   // Apple's official badge, never redrawn
buildTiles(); buildGlows();
window.render(0);
window.READY = true;
// preview by hand: space = pause, arrows = frame by frame
let pt = 0, play = true, last = null;
if (!navigator.webdriver) {
  addEventListener('keydown', e => { if (e.code === 'Space') play = !play; if (e.code === 'ArrowRight') pt += 1 / 30; if (e.code === 'ArrowLeft') pt -= 1 / 30; window.render(clamp(pt, 0, DUR)); });
  const loop = now => { if (last != null && play) pt = (pt + (now - last) / 1000) % DUR; last = now; window.render(pt); requestAnimationFrame(loop); };
  requestAnimationFrame(loop);
}
