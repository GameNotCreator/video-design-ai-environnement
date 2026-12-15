// video-122 « Break the pattern » — a copy of the reference reel (DgOsR6zBnQF, 16:9) re-framed for 9:16, every image drawn in
// code: MRI slices of a head, a macro eye, a man on a cliff over a stormy sea, smoke, then a beach, a camera lens, a book, a
// rear-view mirror, a red fishing boat. The reel's words where it puts them. Ours: on the closing black his phone's feed loops,
// then it locks (red padlock); then the end card. The MRI slices, the eye and the head are drawn once into caches at load.
import * as ST from './story.js';
import { seg, ss, eo, eio, clamp, lerp } from '/core/lib.js';
const { CUT, SLICES, MRI_WORDS, EYE_ARC, LOOP_ON, CLIFF_WORDS, LOOP_SPIN, FLASHES, PHONE, LOCK, T, DUR } = ST;

const W = 1080, H = 1920;
const NOCAP = new URLSearchParams(location.search).get('nocap') === '1';
const cv = document.getElementById('c'); cv.width = W; cv.height = H;
const g0 = cv.getContext('2d'); let g = g0;
const RED = '#C41919', CREAM = '#F5F0E8', LOGO_BG = '#F9EBDE', CTA = 'Download now';
let logo, badge;
function rgba(hex, a) { const n = parseInt(hex.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`; }
function noGlow() { g.shadowBlur = 0; g.shadowColor = 'rgba(0,0,0,0)'; g.shadowOffsetY = 0; }
function rr(x, y, w, h, r, f) { g.beginPath(); g.roundRect(x, y, w, h, r); g.fillStyle = f; g.fill(); }
function ell(x, y, rx, ry, f, rot = 0) { g.beginPath(); g.ellipse(x, y, Math.max(.1, rx), Math.max(.1, ry), rot, 0, Math.PI * 2); g.fillStyle = f; g.fill(); }
function glow(x, y, r, col, a) { const gr = g.createRadialGradient(x, y, 1, x, y, r); gr.addColorStop(0, rgba(col, a)); gr.addColorStop(.45, rgba(col, a * .4)); gr.addColorStop(1, rgba(col, 0)); g.fillStyle = gr; g.fillRect(x - r, y - r, 2 * r, 2 * r); }
function lin(y0, y1, stops) { const gr = g.createLinearGradient(0, y0, 0, y1); stops.forEach(([o, c]) => gr.addColorStop(o, c)); return gr; }
function vignette(a = .55) { const v = g.createRadialGradient(540, 960, 380, 540, 960, 1250); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, `rgba(0,0,0,${a})`); g.fillStyle = v; g.fillRect(0, 0, W, H); }
// seeded noise (no Math.random in the render)
function h2(x, y) { let n = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263); n = Math.imul(n ^ (n >>> 13), 1274126177); return ((n ^ (n >>> 16)) >>> 0) / 4294967296; }
function vn(x, y) { const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi, u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf); const a = h2(xi, yi), b = h2(xi + 1, yi), c = h2(xi, yi + 1), d = h2(xi + 1, yi + 1); return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v; }
function fbm(x, y, o = 4) { let s = 0, a = .5, f = 1; for (let i = 0; i < o; i++) { s += a * vn(x * f, y * f); a *= .5; f *= 2.03; } return s; }
function smooth(pts, s = 1) { const n = pts.length; g.beginPath(); for (let i = 0; i < n; i++) { const p0 = pts[(i - 1 + n) % n], p1 = pts[i], p2 = pts[(i + 1) % n], p3 = pts[(i + 2) % n]; if (!i) g.moveTo(p1[0] * s, p1[1] * s); g.bezierCurveTo((p1[0] + (p2[0] - p0[0]) / 6) * s, (p1[1] + (p2[1] - p0[1]) / 6) * s, (p2[0] - (p3[0] - p1[0]) / 6) * s, (p2[1] - (p3[1] - p1[1]) / 6) * s, p2[0] * s, p2[1] * s); } g.closePath(); }
function canvasOf(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
function word(s, x, y, st, a = 1, sc = 1) {   // the reel's type: white sans, red caps, red italic, white script, dark blue
  if (NOCAP || a <= 0) return;
  const F = { s: ['600 80px Figtree', '#fff'], R: ['900 168px Figtree', '#B3141B'], r: ['italic 800 138px Figtree', '#C4161E'], q: ['italic 400 124px Crimson', '#fff'], b: ['700 80px Figtree', '#2c3f98'], w: ['800 84px Figtree', '#fff'] }[st];
  g.save(); g.globalAlpha = a; g.translate(x, y); g.scale(sc, sc); g.font = F[0]; g.fillStyle = F[1]; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.shadowColor = 'rgba(0,0,0,.75)'; g.shadowBlur = 18; g.shadowOffsetY = 4; g.fillText(s, 0, 0); g.restore();
}

// ———————————————————— the MRI head (sagittal slice, face to the left), drawn once per variant ————————————————————
const HEAD = [[-150, -430], [60, -482], [290, -390], [368, -160], [345, 60], [262, 250], [242, 520], [-60, 520], [-150, 360], [-178, 300], [-245, 240],
  [-262, 190], [-258, 128], [-328, 96], [-262, -20], [-282, -102], [-262, -262]];
const BRAIN = [[-205, -250], [-120, -375], [60, -405], [240, -318], [300, -120], [252, 0], [140, 18], [20, -14], [-120, -40], [-212, -118]];
function drawHead(c, seed, opt = {}) {
  const prev = g; g = c.getContext('2d'); g.save(); g.translate(c.width / 2, 520);
  const hg = g.createRadialGradient(0, -40, 40, 0, 0, 560); hg.addColorStop(0, '#3e3e3e'); hg.addColorStop(1, '#151515');
  smooth(HEAD); g.fillStyle = hg; g.fill();
  g.save(); smooth(HEAD); g.clip();
  // the neck and face tissue: soft streaks
  for (let i = 0; i < 70; i++) { const x = -60 + h2(i, seed) * 300, w = 8 + h2(i, seed + 1) * 18; g.fillStyle = `rgba(150,150,150,${.05 + .08 * h2(i, seed + 2)})`; g.fillRect(x, 330 + h2(i, 3) * 60, w, 260); }
  ell(-205, -48, 56, 40, '#0b0b0b'); ell(-205, -48, 30, 24, '#4a4a4a'); ell(-160, 70, 48, 34, '#0e0e0e'); ell(-128, 252, 92, 44, '#6c6c6c', -.15);
  g.strokeStyle = '#dcdcdc'; g.lineWidth = 7; g.beginPath(); g.moveTo(-232, 300); g.quadraticCurveTo(-160, 345, -84, 330); g.stroke();
  // the brain: grey matter, folds traced along a noise flow, white matter, the callosum, a ventricle
  smooth(BRAIN); g.fillStyle = opt.deep ? '#6a6a6a' : '#7c7c7c'; g.fill();
  g.save(); smooth(BRAIN); g.clip();
  for (let k = 0; k < 170; k++) {
    let x = -220 + h2(k, seed * 7 + 1) * 530, y = -410 + h2(k, seed * 7 + 2) * 430;
    g.beginPath(); g.moveTo(x, y);
    for (let j = 0; j < 16; j++) { const a = fbm(x * .009 + seed * 3, y * .009, 3) * Math.PI * 5; x += Math.cos(a) * 8; y += Math.sin(a) * 8; g.lineTo(x, y); }
    g.strokeStyle = 'rgba(30,30,30,.9)'; g.lineWidth = 5; g.stroke(); g.strokeStyle = 'rgba(190,190,190,.45)'; g.lineWidth = 2.2; g.stroke();
  }
  ell(30, -190, 150, 70, 'rgba(200,200,200,.22)', -.1);
  g.restore();
  g.strokeStyle = '#d9d9d9'; g.lineWidth = 17; g.lineCap = 'round'; g.beginPath(); g.moveTo(-120, -150); g.quadraticCurveTo(20, -238, 172, -142); g.stroke();
  ell(32, -150, 82, 17, '#111', -.08);
  // the cerebellum (striped) and the brainstem down into the cord
  ell(232, 62, 96, 62, '#878787', -.2); g.save(); g.beginPath(); g.ellipse(232, 62, 96, 62, -.2, 0, Math.PI * 2); g.clip(); g.strokeStyle = 'rgba(25,25,25,.8)'; g.lineWidth = 3; for (let i = 0; i < 12; i++) { g.beginPath(); g.ellipse(232, 62 + (i - 6) * 10, 100, 30 + i * 2, -.2, Math.PI * 1.05, Math.PI * 1.95); g.stroke(); } g.restore();
  g.fillStyle = '#9a9a9a'; g.beginPath(); g.moveTo(85, -70); g.quadraticCurveTo(160, 100, 120, 330); g.lineTo(78, 520); g.lineTo(40, 520); g.lineTo(60, 330); g.quadraticCurveTo(70, 120, 30, -60); g.closePath(); g.fill();
  // grain
  for (let i = 0; i < 2600; i++) { const x = -380 + h2(i, seed + 11) * 760, y = -490 + h2(i, seed + 12) * 1010; g.fillStyle = h2(i, 13) > .5 ? 'rgba(255,255,255,.07)' : 'rgba(0,0,0,.12)'; g.fillRect(x, y, 3, 3); }
  g.restore();
  // the scalp: a bright rim; the skull: a dark band inside it
  g.save(); g.scale(.95, .95); smooth(HEAD); g.restore(); g.strokeStyle = 'rgba(20,20,20,.9)'; g.lineWidth = 16; g.stroke();
  smooth(HEAD); g.shadowColor = 'rgba(255,255,255,.9)'; g.shadowBlur = 16; g.strokeStyle = '#efefef'; g.lineWidth = 14; g.stroke(); noGlow();
  g.restore(); g = prev;
}
const HC = [];   // 0 full, 1 smaller/contrasty, 2 ghost, 3 deeper, 4 inverted (on white)
function buildHeads() {
  const base = canvasOf(820, 1080); drawHead(base, 1);
  const deep = canvasOf(820, 1080); drawHead(deep, 2, { deep: 1 });
  const hard = canvasOf(820, 1080), hx = hard.getContext('2d'); hx.filter = 'contrast(1.5) brightness(.85)'; hx.drawImage(base, 0, 0);
  const gh = canvasOf(820, 1080), gx = gh.getContext('2d'); gx.filter = 'blur(16px) brightness(1.6)'; gx.drawImage(deep, 0, 0); gx.filter = 'none';
  gx.globalCompositeOperation = 'destination-in'; const m = gx.createRadialGradient(430, 380, 20, 430, 380, 230); m.addColorStop(0, 'rgba(0,0,0,1)'); m.addColorStop(1, 'rgba(0,0,0,0)'); gx.fillStyle = m; gx.fillRect(0, 0, 820, 1080);
  const inv = canvasOf(820, 1080), ix = inv.getContext('2d'); ix.filter = 'invert(1) blur(1px)'; ix.drawImage(base, 0, 0);
  HC.push(base, hard, gh, deep, inv);
}
function shotMRI(t) {
  if (t < CUT.white) { g.fillStyle = '#000'; g.fillRect(0, 0, W, H); return; }
  if (t < CUT.mri) { g.fillStyle = '#fff'; g.fillRect(0, 0, W, H); g.drawImage(HC[4], 540 - 300, 940 - 380, 600, 790); return; }
  g.fillStyle = '#000'; g.fillRect(0, 0, W, H);
  let i = 0; while (i + 1 < SLICES.length && t >= SLICES[i + 1][0]) i++;
  const [t0, v] = SLICES[i], s = [.78, .62, .9, .74][v] * (1 + .03 * (t - t0)), jx = (h2(i, 5) - .5) * 70, jy = (h2(i, 6) - .5) * 50;
  g.drawImage(HC[v], 540 + jx - 410 * s, 960 + jy - 520 * s, 820 * s, 1080 * s);
  for (const [on, off, s_, st, x, y] of MRI_WORDS) if (t >= on && t < off) word(s_, x, y, st, 1, lerp(1.12, 1, eo(seg(t, on, on + .1))));
}

// ———————————————————— the eye (macro), drawn once ————————————————————
let EYE;
function buildEye() {
  EYE = canvasOf(1500, 2100); const prev = g; g = EYE.getContext('2d'); g.translate(750, 1050);
  const sk = g.createLinearGradient(0, -1050, 0, 1050); sk.addColorStop(0, '#6b5040'); sk.addColorStop(.45, '#8a6a55'); sk.addColorStop(1, '#5a4030'); g.fillStyle = sk; g.fillRect(-750, -1050, 1500, 2100);
  for (let i = 0; i < 1400; i++) { const x = -750 + h2(i, 21) * 1500, y = -1050 + h2(i, 22) * 2100; g.fillStyle = `rgba(${h2(i, 23) > .5 ? '40,25,15' : '170,130,105'},${.05 + .08 * h2(i, 24)})`; g.beginPath(); g.arc(x, y, 3 + h2(i, 25) * 14, 0, 7); g.fill(); }
  g.strokeStyle = 'rgba(60,38,26,.6)'; g.lineWidth = 9; g.beginPath(); g.moveTo(-600, -120); g.quadraticCurveTo(0, -700, 640, -150); g.stroke();
  const lid = () => { g.beginPath(); g.moveTo(-650, 40); g.quadraticCurveTo(0, -540, 670, -20); g.quadraticCurveTo(0, 570, -650, 40); g.closePath(); };
  g.save(); lid(); g.clip();
  const sc = g.createRadialGradient(0, 0, 100, 0, 0, 720); sc.addColorStop(0, '#eaf4ff'); sc.addColorStop(.55, '#b4d0ea'); sc.addColorStop(1, '#55759c'); g.fillStyle = sc; g.fillRect(-700, -600, 1400, 1200);
  for (let i = 0; i < 30; i++) { let x = (h2(i, 31) > .5 ? 1 : -1) * (420 + h2(i, 32) * 220), y = (h2(i, 33) - .5) * 300; g.beginPath(); g.moveTo(x, y); for (let j = 0; j < 12; j++) { x += -Math.sign(x) * 16; y += (h2(i * 13 + j, 34) - .5) * 26; g.lineTo(x, y); } g.strokeStyle = `rgba(185,40,50,${.25 + .3 * h2(i, 35)})`; g.lineWidth = 1 + 2 * h2(i, 36); g.stroke(); }
  const ir = g.createRadialGradient(0, 0, 70, 0, 0, 272); ir.addColorStop(0, '#2f2c0c'); ir.addColorStop(.3, '#7a6620'); ir.addColorStop(.55, '#77822e'); ir.addColorStop(.82, '#4d5c28'); ir.addColorStop(1, '#242d16');
  g.beginPath(); g.arc(0, 0, 272, 0, 7); g.fillStyle = ir; g.fill();
  for (let i = 0; i < 620; i++) { const a = h2(i, 41) * Math.PI * 2, r0 = 92 + h2(i, 42) * 40, r1 = 180 + h2(i, 43) * 88, bend = (h2(i, 44) - .5) * .25; g.beginPath(); g.moveTo(Math.cos(a) * r0, Math.sin(a) * r0); g.quadraticCurveTo(Math.cos(a + bend) * (r0 + r1) / 2, Math.sin(a + bend) * (r0 + r1) / 2, Math.cos(a) * r1, Math.sin(a) * r1); g.strokeStyle = h2(i, 45) > .55 ? `rgba(215,175,80,${.18 + .2 * h2(i, 46)})` : `rgba(30,32,10,${.2 + .2 * h2(i, 46)})`; g.lineWidth = 1.5 + 2 * h2(i, 47); g.stroke(); }
  g.beginPath(); g.arc(0, 0, 266, 0, 7); g.strokeStyle = 'rgba(20,26,12,.75)'; g.lineWidth = 16; g.stroke();
  const pu = g.createRadialGradient(0, 0, 10, 0, 0, 88); pu.addColorStop(0, '#0b1350'); pu.addColorStop(1, '#060a28'); g.beginPath(); g.arc(0, 0, 88, 0, 7); g.fillStyle = pu; g.fill();
  g.shadowColor = 'rgba(255,255,255,.9)'; g.shadowBlur = 26; rr(-178, -128, 50, 44, 8, '#fff'); rr(132, -136, 46, 40, 8, '#fff'); noGlow();
  const sh = g.createLinearGradient(0, -330, 0, -60); sh.addColorStop(0, 'rgba(20,10,5,.75)'); sh.addColorStop(1, 'rgba(20,10,5,0)'); g.fillStyle = sh; g.fillRect(-700, -400, 1400, 340);
  g.restore();
  lid(); g.strokeStyle = '#3b2418'; g.lineWidth = 12; g.stroke();
  for (let i = 0; i < 70; i++) { const u = i / 69, x = lerp(-600, 630, u), y = -255 * 4 * u * (1 - u) * .98 + lerp(40, -20, u) * (1 - 4 * u * (1 - u)); g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 8, y - 40, x + (u - .5) * 60, y - 70 - 20 * h2(i, 51)); g.strokeStyle = '#140b06'; g.lineWidth = 4; g.stroke(); }
  for (let i = 0; i < 40; i++) { const u = .05 + i / 44, x = lerp(-600, 630, u), y = 285 * 4 * u * (1 - u) * .98; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (u - .5) * 30, y + 34 + 10 * h2(i, 52)); g.strokeStyle = 'rgba(20,11,6,.8)'; g.lineWidth = 3; g.stroke(); }
  g = prev;
}
function arcText(s, cx, cy, r, a0, a1, font, col) {
  g.save(); g.font = font; g.fillStyle = col; g.textAlign = 'center'; g.textBaseline = 'middle'; g.shadowColor = 'rgba(0,0,0,.6)'; g.shadowBlur = 12;
  const ws = [...s].map(ch => g.measureText(ch).width), tot = ws.reduce((a, b) => a + b, 0); let acc = 0;
  [...s].forEach((ch, i) => { const a = lerp(a0, a1, (acc + ws[i] / 2) / tot); acc += ws[i]; g.save(); g.translate(cx + Math.cos(a) * r, cy + Math.sin(a) * r); g.rotate(a + Math.PI / 2); g.fillText(ch, 0, 0); g.restore(); });
  g.restore();
}
function shotEye(t) {
  const z = 1 + .05 * seg(t, CUT.eye, CUT.cliff), cx = 540, cy = 980;
  g.drawImage(EYE, cx - 750 * z, cy - 1050 * z, 1500 * z, 2100 * z);
  const fl = 1 - ss(seg(t, CUT.eye, CUT.eye + .2)); if (fl > 0) { g.save(); g.globalCompositeOperation = 'screen'; g.fillStyle = `rgba(235,245,255,${.85 * fl})`; g.fillRect(0, 0, W, H); g.restore(); }
  if (NOCAP) return;
  if (t >= EYE_ARC) arcText('or will repeat the', cx, cy, 430 * z, -Math.PI * .86, -Math.PI * .14, 'italic 400 104px Crimson', '#c9f3ff');
  if (t >= LOOP_ON) {
    const a = Math.PI / 180 * (lerp(-10, 100, eio(seg(t, LOOP_ON, LOOP_ON + .7))) + 12 * seg(t, LOOP_ON + .7, CUT.cliff));
    g.save(); g.font = '800 86px Figtree'; g.fillStyle = '#C4161E'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.shadowColor = 'rgba(0,0,0,.5)'; g.shadowBlur = 10;
    [...'LOOP'].forEach((ch, i) => { const b = a - i * .36; g.save(); g.translate(cx + Math.cos(b) * 178 * z, cy + Math.sin(b) * 178 * z); g.rotate(b - Math.PI / 2); g.fillText(ch, 0, 0); g.restore(); });
    g.restore();
  }
}

// ———————————————————— the cliff: a man in a hooded jacket over a stormy sea, at dusk, blue ————————————————————
function shotCliff(t) {
  g.fillStyle = lin(0, 1080, [[0, '#18235a'], [.6, '#34489a'], [1, '#5a72c0']]); g.fillRect(0, 0, W, 1080);
  for (let i = 0; i < 7; i++) ell(h2(i, 61) * 1080 + (t - CUT.cliff) * 12, 180 + h2(i, 62) * 650, 300 + 200 * h2(i, 63), 60 + 40 * h2(i, 64), 'rgba(140,160,220,.12)');
  g.fillStyle = lin(1060, 1560, [[0, '#2a3d8c'], [1, '#15214f']]); g.fillRect(0, 1060, W, 520);
  g.save(); for (let r = 0; r < 26; r++) { const y = 1075 + r * r * .75, a = .12 + .35 * (r / 26); g.strokeStyle = `rgba(210,225,255,${a * .6})`; g.lineWidth = 1 + r * .18; g.beginPath(); for (let x = -20; x <= 1100; x += 30) { const yy = y + Math.sin(x * .012 + r * 1.7 + t * (1.2 + r * .05)) * (2 + r * .4); x < 0 ? g.moveTo(x, yy) : g.lineTo(x, yy); } g.stroke(); } g.restore();
  const surf = .6 + .4 * Math.sin(t * 2.4);
  g.fillStyle = `rgba(225,235,255,${.55 * surf})`; g.beginPath(); g.moveTo(0, 1470); for (let x = 0; x <= 1080; x += 40) g.lineTo(x, 1452 - 30 * Math.sin(x * .006) + 14 * Math.sin(x * .05 + t * 3)); g.lineTo(1080, 1560); g.lineTo(0, 1560); g.closePath(); g.fill();
  g.fillStyle = '#0b1024'; g.beginPath(); g.moveTo(0, 1520); g.lineTo(220, 1480); g.lineTo(430, 1430); g.lineTo(560, 1392); g.lineTo(760, 1380); g.lineTo(900, 1410); g.lineTo(1080, 1395); g.lineTo(1080, 1920); g.lineTo(0, 1920); g.closePath(); g.fill();
  for (let i = 0; i < 60; i++) { g.fillStyle = `rgba(80,100,170,${.08 + .1 * h2(i, 71)})`; g.fillRect(h2(i, 72) * 1080, 1420 + h2(i, 73) * 480, 30 + 60 * h2(i, 74), 4); }
  // the man, from behind
  const mx = 700, my = 1386;
  g.fillStyle = '#0e1430'; g.fillRect(mx - 38, my - 150, 30, 150); g.fillRect(mx + 6, my - 150, 30, 150);
  g.fillStyle = '#22397a'; g.beginPath(); g.moveTo(mx - 64, my - 292); g.quadraticCurveTo(mx - 92, my - 280, mx - 88, my - 200); g.lineTo(mx - 80, my - 132); g.lineTo(mx - 58, my - 134); g.lineTo(mx - 56, my - 250); g.closePath(); g.fill();
  g.beginPath(); g.moveTo(mx + 64, my - 292); g.quadraticCurveTo(mx + 92, my - 280, mx + 88, my - 200); g.lineTo(mx + 80, my - 132); g.lineTo(mx + 58, my - 134); g.lineTo(mx + 56, my - 250); g.closePath(); g.fill();
  const jk = g.createLinearGradient(mx - 70, 0, mx + 70, 0); jk.addColorStop(0, '#24407e'); jk.addColorStop(.7, '#3256a8'); jk.addColorStop(1, '#4a70c4'); g.fillStyle = jk;
  g.beginPath(); g.moveTo(mx - 66, my - 290); g.quadraticCurveTo(mx, my - 322, mx + 66, my - 290); g.quadraticCurveTo(mx + 74, my - 210, mx + 66, my - 140); g.lineTo(mx - 66, my - 140); g.quadraticCurveTo(mx - 74, my - 210, mx - 66, my - 290); g.closePath(); g.fill();
  g.strokeStyle = 'rgba(15,25,60,.6)'; g.lineWidth = 3; g.beginPath(); g.moveTo(mx, my - 300); g.lineTo(mx, my - 145); g.stroke();
  g.fillStyle = '#1d3170'; g.beginPath(); g.ellipse(mx, my - 330, 38, 44, 0, 0, Math.PI * 2); g.fill(); ell(mx + 10, my - 336, 22, 30, '#2b4790'); ell(mx, my - 296, 46, 14, '#22397a');
  g.fillStyle = 'rgba(20,40,110,.25)'; g.fillRect(0, 0, W, H);
  vignette(.5);
  for (const [on, s, st, x, y] of CLIFF_WORDS) if (t >= on) word(s, x, y, st, 1, lerp(1.1, 1, eo(seg(t, on, on + .1))));
}
function shotSpin(t) {
  g.fillStyle = '#000'; g.fillRect(0, 0, W, H);
  if (NOCAP) return;
  g.save(); g.font = '800 84px Figtree'; g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.save(); g.translate(395, 1000); g.rotate(-Math.PI / 2); g.fillText('REPEAT', 0, 0); g.restore();
  g.save(); g.translate(690, 990); g.rotate(Math.PI / 2); g.fillText('WILL', 0, 0); g.restore();
  g.fillText('OR', 540, 985); g.fillText('THE', 540, 1075);
  if (t >= LOOP_SPIN) g.fillText('LOOP', 545, 895);
  g.restore();
}

// ———————————————————— smoke, a noise field drawn small and scaled up ————————————————————
const SM = canvasOf(108, 192), smx = SM.getContext('2d'), SMD = smx.createImageData(108, 192);
function shotSmoke(t) {
  const light = FLASHES.some(f => t >= f && t < f + .08), u = t - CUT.smoke, d = SMD.data;
  for (let y = 0; y < 192; y++) for (let x = 0; x < 108; x++) {
    const wx = fbm(x * .03 + u * .1, y * .03, 2) * 3, n = fbm(x * .028 + wx + u * .18, y * .028 - u * .3 + wx * .5, 4);
    const a = clamp((n - .38) * 2.6, 0, 1) * (light ? .85 : .7), i = (y * 108 + x) * 4;
    if (light) { d[i] = lerp(236, 96, a); d[i + 1] = lerp(230, 74, a); d[i + 2] = lerp(220, 52, a); } else { d[i] = 196 * a + 6; d[i + 1] = 206 * a + 8; d[i + 2] = 224 * a + 14; }
    d[i + 3] = 255;
  }
  smx.putImageData(SMD, 0, 0); g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high'; g.drawImage(SM, 0, 0, W, H);
  if (!light) vignette(.6);
}

// ———————————————————— a life in short shots ————————————————————
function grade(col, a) { g.fillStyle = rgba(col, a); g.fillRect(0, 0, W, H); }
function shotBeach(t) {
  g.fillStyle = lin(0, 1200, [[0, '#8f9c99'], [.25, '#6a7976'], [1, '#55635f']]); g.fillRect(0, 0, W, 1200);
  for (let r = 0; r < 30; r++) { const y = 300 + r * r * 1.0; g.strokeStyle = `rgba(200,210,205,${.08 + .12 * r / 30})`; g.lineWidth = 1 + r * .08; g.beginPath(); for (let x = -20; x <= 1100; x += 40) { const yy = y + Math.sin(x * .01 + r + t * 1.5) * 3; x < 0 ? g.moveTo(x, yy) : g.lineTo(x, yy); } g.stroke(); }
  const sw = Math.sin((t - CUT.beach) * 2.5) * 20;
  g.fillStyle = 'rgba(225,230,225,.75)'; g.beginPath(); g.moveTo(0, 1140 + sw); for (let x = 0; x <= 1080; x += 30) g.lineTo(x, 1130 + sw + 18 * Math.sin(x * .02)); g.lineTo(1080, 1180); g.lineTo(0, 1190); g.closePath(); g.fill();
  g.fillStyle = lin(1160, 1920, [[0, '#7c7869'], [.3, '#968f7d'], [1, '#aaa290']]); g.beginPath(); g.moveTo(0, 1180); for (let x = 0; x <= 1080; x += 30) g.lineTo(x, 1165 + sw * .5 + 18 * Math.sin(x * .02)); g.lineTo(1080, 1920); g.lineTo(0, 1920); g.closePath(); g.fill();
  for (const [x, y, l, w, r] of [[560, 1330, 560, 46, -.16], [300, 1250, 300, 30, .08], [820, 1480, 200, 24, .3]]) { g.save(); g.translate(x, y); g.rotate(r); rr(-l / 2, -w / 2, l, w, w / 2, '#4b4239'); g.fillStyle = 'rgba(200,190,170,.25)'; g.fillRect(-l / 2 + 10, -w / 2 + 4, l - 20, 5); g.restore(); }
  grade('#2a4a48', .12); vignette(.45);
}
function shotLens(t) {
  g.fillStyle = '#0d0d0f'; g.fillRect(0, 0, W, H); for (let i = 0; i < 8; i++) glow(h2(i, 81) * 1080, h2(i, 82) * 1920, 120, '#4b5a66', .25);
  const k = seg(t, CUT.lens, CUT.book);
  g.save(); g.translate(600 - 30 * k, 1040); g.rotate(-.55);
  const bar = g.createLinearGradient(0, -280, 0, 280); bar.addColorStop(0, '#2a2a2e'); bar.addColorStop(.35, '#111114'); bar.addColorStop(.7, '#070708'); bar.addColorStop(1, '#1d1d21'); g.fillStyle = bar; g.fillRect(-520, -280, 1040, 560);
  for (let i = 0; i < 26; i++) { g.fillStyle = 'rgba(90,90,96,.35)'; g.fillRect(-460 + i * 14, -280, 5, 560); }
  g.fillStyle = 'rgba(200,200,210,.5)'; g.fillRect(60, -280, 8, 560); g.font = '600 40px Figtree'; g.fillStyle = 'rgba(235,235,240,.85)'; g.textAlign = 'center'; g.save(); g.translate(240, 40); g.rotate(Math.PI / 2); g.fillText('4/18-105', 0, 0); g.restore();
  g.restore();
  g.save(); g.translate(560, 560); g.rotate(.62); const fg = g.createLinearGradient(0, -90, 0, 90); fg.addColorStop(0, '#d9ad97'); fg.addColorStop(.6, '#bf8f78'); fg.addColorStop(1, '#8e6352'); rr(-760, -88, 800, 176, 88, fg);
  rr(-70, -62, 96, 118, 40, '#e9c7b8'); g.fillStyle = 'rgba(255,255,255,.35)'; g.fillRect(-56, -50, 60, 10); g.strokeStyle = 'rgba(120,80,64,.5)'; g.lineWidth = 4; g.beginPath(); g.moveTo(-300, -60); g.quadraticCurveTo(-290, 0, -300, 60); g.stroke(); g.restore();
  vignette(.5);
}
function shotBook(t) {
  g.fillStyle = lin(0, 1920, [[0, '#f3efe6'], [1, '#e0d9ca']]); g.fillRect(0, 0, W, H);
  g.save(); g.translate(540, 960); g.rotate(-.42 + .02 * seg(t, CUT.book, CUT.mirror));
  for (let r = 0; r < 34; r++) for (let c = 0; c < 6; c++) { const x = -720 + c * 230 + (h2(r, c) - .5) * 40, w = 90 + 120 * h2(r * 7 + c, 91); g.fillStyle = `rgba(40,40,45,${.25 + .15 * h2(r, c + 9)})`; g.fillRect(x, -900 + r * 54, w, 11); }
  const gu = g.createLinearGradient(-120, 0, 160, 0); gu.addColorStop(0, 'rgba(80,70,60,0)'); gu.addColorStop(.5, 'rgba(80,70,60,.45)'); gu.addColorStop(1, 'rgba(80,70,60,0)'); g.fillStyle = gu; g.fillRect(-120, -1200, 280, 2400);
  g.restore();
  g.fillStyle = 'rgba(255,255,255,.35)'; g.fillRect(0, 0, W, H);   // shallow depth of field: the type stays soft
  vignette(.3);
}
function shotMirror(t) {
  g.fillStyle = lin(0, 1920, [[0, '#d3dbd6'], [.6, '#aab9b1'], [1, '#8b9c94']]); g.fillRect(0, 0, W, H);
  for (let i = 0; i < 90; i++) { g.fillStyle = `rgba(255,255,255,${.15 + .2 * h2(i, 101)})`; g.beginPath(); g.arc(h2(i, 102) * 1080, h2(i, 103) * 1920, 3 + 6 * h2(i, 104), 0, 7); g.fill(); }
  g.fillStyle = '#111414'; g.fillRect(610, 0, 34, 640);
  g.save(); g.translate(560, 820); g.rotate(-.08);
  rr(-400, -170, 800, 340, 120, '#0f1212'); const m = g.createLinearGradient(0, -150, 0, 150); m.addColorStop(0, '#46524f'); m.addColorStop(1, '#202826'); rr(-378, -148, 756, 296, 104, m);
  g.fillStyle = 'rgba(10,12,12,.75)'; g.beginPath(); g.ellipse(40, 20, 120, 150, 0, 0, Math.PI * 2); g.fill(); g.fillRect(-140, 90, 360, 80);
  g.restore();
  const wp = seg(t, CUT.mirror + .35, CUT.boat); if (wp > 0 && wp < 1) { g.save(); g.translate(1000, 1900); g.rotate(-Math.PI * (.12 + .55 * eio(wp))); g.fillStyle = '#121414'; g.fillRect(-1200, -14, 1200, 28); g.restore(); }
  grade('#2f4a3c', .1); vignette(.45);
}
function shotBoat(t) {
  const u = t - CUT.boat;
  g.fillStyle = lin(0, 900, [[0, '#c3ccc9'], [1, '#a7b3af']]); g.fillRect(0, 0, W, 900);
  g.fillStyle = '#2f4239'; g.beginPath(); g.moveTo(0, 880); for (let x = 0; x <= 1080; x += 20) g.lineTo(x, 700 + 120 * fbm(x * .004, 3, 3) - 40 * Math.sin(x * .003)); g.lineTo(1080, 900); g.lineTo(0, 900); g.closePath(); g.fill();
  g.fillStyle = 'rgba(190,200,196,.35)'; g.fillRect(0, 700, W, 120);
  for (let i = 0; i < 26; i++) { const x = h2(i, 111) * 1060, y = 850 + h2(i, 112) * 40; g.fillStyle = h2(i, 113) > .3 ? '#e8e8e2' : '#c9b9a0'; g.fillRect(x, y, 14 + 10 * h2(i, 114), 10 + 6 * h2(i, 115)); }
  g.fillStyle = lin(895, 1920, [[0, '#5d7b77'], [1, '#2f4a47']]); g.fillRect(0, 895, W, 1025);
  for (let r = 0; r < 40; r++) { const y = 905 + r * r * .62; g.strokeStyle = `rgba(210,225,220,${.06 + .14 * r / 40})`; g.lineWidth = 1 + r * .12; g.beginPath(); for (let x = -20; x <= 1100; x += 35) { const yy = y + Math.sin(x * .015 + r * 2.1 + t * 2) * (2 + r * .3); x < 0 ? g.moveTo(x, yy) : g.lineTo(x, yy); } g.stroke(); }
  // the red fishing boat, heading right
  const bx = 470 + u * 28, by = 1060 + Math.sin(t * 2.2) * 6;
  g.save(); g.translate(bx, by); g.rotate(Math.sin(t * 1.8) * .02);
  g.fillStyle = 'rgba(235,240,238,.6)'; g.beginPath(); g.ellipse(-120, 58, 220, 16, 0, 0, Math.PI * 2); g.fill();
  g.fillStyle = '#f2f2ef'; g.beginPath(); g.moveTo(-230, 0); g.lineTo(230, -6); g.lineTo(200, 40); g.lineTo(-210, 44); g.closePath(); g.fill();
  g.fillStyle = '#b81d22'; g.beginPath(); g.moveTo(-214, 26); g.lineTo(212, 22); g.lineTo(198, 44); g.lineTo(-208, 48); g.closePath(); g.fill();
  g.fillStyle = '#eeeeea'; g.fillRect(-60, -92, 170, 92); g.fillStyle = '#d8d8d2'; g.fillRect(-40, -130, 120, 40);
  g.fillStyle = '#3a4648'; for (let i = 0; i < 4; i++) g.fillRect(-48 + i * 40, -78, 28, 22); g.fillStyle = '#b81d22'; g.fillRect(-60, -10, 170, 8);
  g.strokeStyle = '#2b3335'; g.lineWidth = 5; g.beginPath(); g.moveTo(10, -130); g.lineTo(10, -260); g.moveTo(-150, 0); g.lineTo(-150, -200); g.moveTo(-150, -200); g.lineTo(10, -250); g.moveTo(60, -130); g.lineTo(60, -200); g.stroke();
  g.restore();
  grade('#2f4f4a', .1); vignette(.45);
}

// ———————————————————— ours: on the black, his feed loops; then it locks ————————————————————
function phoneFeed(px, py, s, t) {
  const pw = 250 * s, ph = 480 * s, locked = t >= LOCK, k = ss(seg(t, LOCK, LOCK + .08));
  const col = locked ? RED : ['#ff3a6a', '#ffd23a', '#3ac8ff', '#a44cff', '#3ae08a'][Math.floor((t - PHONE) / .2) % 5];
  g.save(); g.globalCompositeOperation = 'screen'; glow(px, py, 420 * s, col, locked ? .35 : .45); g.restore();
  rr(px - pw / 2, py - ph / 2, pw, ph, 36 * s, '#1b1b1f'); g.beginPath(); g.roundRect(px - pw / 2, py - ph / 2, pw, ph, 36 * s); g.strokeStyle = '#3a3a40'; g.lineWidth = 4; g.stroke();
  const sw = pw - 20 * s, sh = ph - 20 * s;
  g.save(); g.beginPath(); g.roundRect(px - sw / 2, py - sh / 2, sw, sh, 28 * s); g.clip();
  if (!locked || k < 1) {
    g.fillStyle = col; g.fillRect(px - sw / 2, py - sh / 2, sw, sh);
    const off = ((t - PHONE) % .2) / .2;
    ell(px - 10 * s, py - 30 * s - off * 60 * s, 70 * s, 70 * s, 'rgba(255,255,255,.3)');
    g.save(); g.translate(px, py + 120 * s); g.rotate((t - PHONE) * 9); g.strokeStyle = 'rgba(255,255,255,.85)'; g.lineWidth = 7 * s; g.beginPath(); g.arc(0, 0, 26 * s, .3, 5.4); g.stroke(); g.restore();   // the loop
  }
  if (locked) {
    g.fillStyle = `rgba(14,6,7,${k})`; g.fillRect(px - sw / 2, py - sh / 2, sw, sh);
    const a = ss(seg(t, LOCK + .01, LOCK + .1)), drop = eo(seg(t, LOCK + .05, LOCK + .16));
    g.globalAlpha = a; g.save(); g.translate(px, py - 30 * s); g.scale(s, s);
    g.shadowColor = 'rgba(196,25,25,.9)'; g.shadowBlur = 40;
    const sy = -40 - 18 * (1 - drop);
    g.beginPath(); g.moveTo(-40, sy + 22); g.lineTo(-40, sy); g.arc(0, sy, 40, Math.PI, 0); g.lineTo(40, sy + 22); g.strokeStyle = RED; g.lineWidth = 17; g.lineCap = 'round'; g.stroke();
    rr(-64, -24, 128, 104, 20, RED); noGlow(); ell(0, 18, 10, 10, '#3c080a'); rr(-4, 20, 8, 26, 3, '#3c080a');
    g.font = '800 48px Figtree'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = CREAM; g.fillText('59:59', 0, 150);
    g.restore(); g.globalAlpha = 1;
  }
  g.restore();
}
function shotBlack(t) { g.fillStyle = '#000'; g.fillRect(0, 0, W, H); const a = ss(seg(t, PHONE, PHONE + .2)); if (a > 0) { g.save(); g.globalAlpha = a; phoneFeed(540, 960, 1.1, t); g.restore(); } }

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

window.DUR = DUR;
window.render = t => {
  g = g0; g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; noGlow(); g.filter = 'none'; g.globalCompositeOperation = 'source-over'; g.fillStyle = '#000'; g.fillRect(0, 0, W, H);
  if (t >= T.card) { endCard(t); return; }
  if (t < CUT.eye) shotMRI(t);
  else if (t < CUT.cliff) shotEye(t);
  else if (t < CUT.spin) shotCliff(t);
  else if (t < CUT.smoke) shotSpin(t);
  else if (t < CUT.beach) shotSmoke(t);
  else if (t < CUT.lens) shotBeach(t);
  else if (t < CUT.book) shotLens(t);
  else if (t < CUT.mirror) shotBook(t);
  else if (t < CUT.boat) shotMirror(t);
  else if (t < CUT.black) shotBoat(t);
  else shotBlack(t);
  g.save(); g.font = 'italic 400 40px Crimson'; g.fillStyle = 'rgba(255,255,255,.8)'; g.shadowColor = 'rgba(0,0,0,.7)'; g.shadowBlur = 8; g.textBaseline = 'middle'; g.textAlign = 'left'; g.fillText('welock.in', 64, 236); g.restore();
};
window.TEXTS = t => {
  // the words follow the reel's voice (its own timing): readcheck.mjs is told only the call to action
  const out = [];
  if (t >= T.logo + .2) out.push({ id: 'cta', text: CTA, x0: 100, y0: CTA_Y - 70, x1: 980, y1: CTA_Y + 20 });
  return out;
};
window.EV = ST.EVENTS.slice().sort((a, b) => a.t - b.t);

await Promise.all(['800 66px Figtree', '600 80px Figtree', '900 168px Figtree', '800 86px Figtree', 'italic 400 124px Crimson', 'italic 400 40px Crimson', '800 48px Figtree'].map(f => document.fonts.load(f)));
await document.fonts.ready;
logo = new Image(); logo.src = 'assets/logo-mascot.png'; await logo.decode();
badge = new Image(); badge.src = 'assets/app-store-badge.svg'; await badge.decode();   // Apple's official badge, never redrawn
buildHeads(); buildEye();
window.render(0);
window.READY = true;
// preview by hand: space = pause, arrows = frame by frame
let pt = 0, play = true, last = null;
if (!navigator.webdriver) {
  addEventListener('keydown', e => { if (e.code === 'Space') play = !play; if (e.code === 'ArrowRight') pt += 1 / 30; if (e.code === 'ArrowLeft') pt -= 1 / 30; window.render(clamp(pt, 0, DUR)); });
  const loop = now => { if (last != null && play) pt = (pt + (now - last) / 1000) % DUR; last = now; window.render(pt); requestAnimationFrame(loop); };
  requestAnimationFrame(loop);
}
