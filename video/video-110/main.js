// video-110 « Dehors » — page contract (render(t), DUR, READY, EV, TEXTS) for the lemo-opuscar render tools.
// Pure function of t, drawn in 2D (static layers are painted once at load, from a seeded hash, then only composed):
// the reference reel's short film, recomposed in 9:16. Ours: the scrolling phone locks (red padlock) before she goes out.
import * as ST from './story.js';
import { seg, ss, eo, eio, clamp, lerp, hash } from '/core/lib.js';
const { SH, LOCK, T, DUR } = ST;

const W = 1080, H = 1920;
const cv = document.getElementById('c'); cv.width = W; cv.height = H;
cv.style.width = (innerWidth || W) + 'px'; cv.style.height = (innerHeight || H) + 'px';
const g0 = cv.getContext('2d'); let g = g0;
const RED = '#C41919', SKIN = '#F0C6A8', SKIN2 = '#DDA98A', HAIR = '#7A3518', HAIR2 = '#A84E25', NAVY = '#1E2440', GREEN = '#1F8A5B', CUFF = '#EFE8DA';
const CREAM = '#F5F0E8', LOGO_BG = '#F9EBDE', CTA = 'Download now';
let logo, badge; const L = {};
function noGlow() { g.shadowBlur = 0; g.shadowColor = 'rgba(0,0,0,0)'; g.shadowOffsetY = 0; }
function glow(x, y, r, col, a) { const gr = g.createRadialGradient(x, y, 1, x, y, r); gr.addColorStop(0, col.replace('A', a)); gr.addColorStop(1, col.replace('A', 0)); g.fillStyle = gr; g.fillRect(x - r, y - r, 2 * r, 2 * r); }
function lin(x0, y0, x1, y1, st) { const gr = g.createLinearGradient(x0, y0, x1, y1); st.forEach((c, i) => gr.addColorStop(i / (st.length - 1), c)); return gr; }
function rr(x, y, w, h, r, f) { g.beginPath(); g.roundRect(x, y, w, h, r); g.fillStyle = f; g.fill(); }
function ell(x, y, rx, ry, f, rot = 0) { g.beginPath(); g.ellipse(x, y, Math.max(.1, rx), Math.max(.1, ry), rot, 0, Math.PI * 2); g.fillStyle = f; g.fill(); }
function ln(p, w, c) { g.beginPath(); g.moveTo(p[0], p[1]); for (let i = 2; i < p.length; i += 2) g.lineTo(p[i], p[i + 1]); g.strokeStyle = c; g.lineWidth = w; g.lineCap = 'round'; g.lineJoin = 'round'; g.stroke(); }
function layer(name, fn, blur = 0) {   // paint sharp, then blur once (a filter set while painting would blur every shape)
  const c = document.createElement('canvas'); c.width = W; c.height = H; const prev = g; g = c.getContext('2d'); fn(); g = prev;
  if (blur) { const d = document.createElement('canvas'); d.width = W; d.height = H; const x = d.getContext('2d'); x.filter = `blur(${blur}px)`; x.drawImage(c, 0, 0); L[name] = d; } else L[name] = c; }
function cam(k, z0, z1, cx = 540, cy = 960, dx = 0, dy = 0, rot = 0) { const z = lerp(z0, z1, k); g.translate(cx + dx, cy + dy); g.rotate(rot); g.scale(z, z); g.translate(-cx, -cy); }
const GREENS = ['#2c4325', '#3a5a2e', '#4d6e37', '#5f8243', '#6f9150', '#26391f'];

// ———————————————————— static layers (painted once) ————————————————————
function leafCluster(x, y, r, n, seed, light = 0) { for (let i = 0; i < n; i++) { const a = hash(seed + i) * 6.28, d = Math.sqrt(hash(seed + i + 500)) * r; ell(x + Math.cos(a) * d, y + Math.sin(a) * d * .8, 12 + 16 * hash(seed + i + 9), 8 + 10 * hash(seed + i + 11), GREENS[Math.floor(hash(seed + i + 3) * (5 - light)) + light], hash(seed + i + 7) * 3); } }
function branch(x0, y0, x1, y1, w0, w1, col = '#2b2620') { const a = Math.atan2(y1 - y0, x1 - x0) + Math.PI / 2; g.beginPath(); g.moveTo(x0 + Math.cos(a) * w0, y0 + Math.sin(a) * w0); g.quadraticCurveTo((x0 + x1) / 2 + 40, (y0 + y1) / 2 - 30, x1 + Math.cos(a) * w1, y1 + Math.sin(a) * w1); g.lineTo(x1 - Math.cos(a) * w1, y1 - Math.sin(a) * w1); g.quadraticCurveTo((x0 + x1) / 2 + 40, (y0 + y1) / 2 - 30, x0 - Math.cos(a) * w0, y0 - Math.sin(a) * w0); g.fillStyle = col; g.fill(); }
function mkCanopy() {   // looking up: dark branches from the edges, leaf clusters, the sky between (transparent)
  const B = [[-40, 1900, 520, 900, 60, 14], [1120, 1700, 640, 820, 70, 12], [-60, 300, 420, 620, 40, 10], [1100, 200, 700, 560, 46, 10], [520, 900, 300, 300, 14, 5], [640, 820, 900, 380, 14, 5], [420, 620, 560, 120, 10, 4]];
  for (const b of B) branch(...b);
  for (let i = 0; i < 70; i++) { const e = hash(i * 3), x = e < .5 ? hash(i + 40) * 420 - 60 : 700 + hash(i + 40) * 440, y = hash(i + 80) * 2000 - 40; leafCluster(x, y, 90 + 90 * hash(i + 5), 46, i * 100); }
  for (let i = 0; i < 26; i++) leafCluster(200 + hash(i + 300) * 680, hash(i + 330) * 1900, 70, 30, 9000 + i * 50, 1);
}
function mkBark() {
  g.fillStyle = lin(0, 0, W, 0, ['#3d372e', '#4f483c', '#443d33', '#57503f', '#3a342b']); g.fillRect(0, 0, W, H);
  for (let i = 0; i < 90; i++) { const x = hash(i) * W; g.beginPath(); g.moveTo(x, -20); for (let y = 0; y <= H + 40; y += 80) g.lineTo(x + Math.sin(y * .006 + i) * 26 + (hash(i * 7 + y) - .5) * 18, y); g.strokeStyle = hash(i + 3) > .5 ? 'rgba(28,24,19,.75)' : 'rgba(120,110,90,.35)'; g.lineWidth = 3 + 9 * hash(i + 9); g.stroke(); }
  for (let i = 0; i < 18; i++) ell(hash(i + 70) * W, hash(i + 90) * H, 60 + 90 * hash(i + 2), 120 + 140 * hash(i + 4), 'rgba(95,110,55,.28)');
}
function mkLeaves() {
  g.fillStyle = lin(0, 0, 0, H, ['#e9ece4', '#c9d3be']); g.fillRect(0, 0, W, H);
  for (let i = 0; i < 40; i++) ell(hash(i) * W, hash(i + 20) * H, 60 + 100 * hash(i + 5), 60 + 100 * hash(i + 5), `rgba(${60 + 40 * hash(i)},${100 + 40 * hash(i + 1)},50,.5)`);
}
function heartLeaf(x, y, s, rot, col) {
  g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s);
  g.beginPath(); g.moveTo(0, 0); g.bezierCurveTo(-90, -30, -110, -170, 0, -230); g.bezierCurveTo(110, -170, 90, -30, 0, 0); g.fillStyle = col; g.fill();
  g.strokeStyle = 'rgba(220,240,190,.35)'; g.lineWidth = 3; g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -220); for (let i = 1; i < 5; i++) { g.moveTo(0, -i * 45); g.lineTo(-50 + i * 6, -i * 45 - 40); g.moveTo(0, -i * 45); g.lineTo(50 - i * 6, -i * 45 - 40); } g.stroke();
  g.restore();
}
function mkTown() {   // low angle: the stone tower, the old building, two road signs from behind, a big trunk, foliage
  g.fillStyle = lin(0, 0, 0, H, ['#f2f2ee', '#e2e5df']); g.fillRect(0, 0, W, H);
  g.fillStyle = '#d8c79e'; g.fillRect(330, 120, 290, 1500); g.fillStyle = '#c7b48a'; g.fillRect(560, 120, 60, 1500);
  for (let y = 200; y < 1500; y += 60) ln([330, y, 620, y], 2, 'rgba(120,100,70,.25)');
  ell(475, 400, 26, 26, '#f6f4ee'); rr(430, 700, 60, 120, 30, '#a99670'); rr(430, 1050, 60, 120, 30, '#a99670');
  g.fillStyle = '#d9d1bd'; g.fillRect(620, 820, 460, 800); g.fillStyle = '#c9bfa8'; g.fillRect(620, 820, 460, 60);
  for (let i = 0; i < 5; i++) { rr(650 + i * 90, 900, 34, 700, 6, '#e6dfcc'); } for (let i = 0; i < 4; i++) rr(660 + i * 110, 760, 30, 70, 12, '#b9af98');
  ln([300, 1650, 300, 420], 16, '#6c6f74');
  g.save(); g.translate(300, 520); g.rotate(Math.PI / 4); rr(-90, -90, 180, 180, 14, '#8b8f95'); rr(-78, -78, 156, 156, 10, '#9fa3a8'); g.restore();
  g.beginPath(); g.moveTo(170, 690); g.lineTo(430, 690); g.lineTo(300, 900); g.closePath(); g.fillStyle = '#8b8f95'; g.fill();
  g.beginPath(); g.moveTo(820, 1900); g.bezierCurveTo(760, 1300, 980, 900, 900, 0); g.lineTo(1080, 0); g.lineTo(1080, 1900); g.fillStyle = '#2f2a23'; g.fill();
  for (let i = 0; i < 30; i++) ln([840 + hash(i) * 240, hash(i + 3) * 1900, 850 + hash(i) * 240, hash(i + 3) * 1900 + 140], 4, 'rgba(0,0,0,.3)');
  for (let i = 0; i < 26; i++) leafCluster(hash(i + 7) * 420 - 80, hash(i + 9) * 500 - 60, 110, 40, 3000 + i * 60);
  for (let i = 0; i < 18; i++) leafCluster(700 + hash(i + 17) * 420, hash(i + 19) * 520 - 80, 110, 40, 5000 + i * 60);
  g.fillStyle = '#3b4d2c'; g.fillRect(0, 1600, W, 320); for (let i = 0; i < 16; i++) leafCluster(hash(i + 50) * W, 1640 + hash(i + 60) * 160, 90, 30, 7000 + i * 40);
}
function mkPark() {
  g.fillStyle = lin(0, 0, 0, 1100, ['#eef0ec', '#dde2da']); g.fillRect(0, 0, W, 1100);
  g.fillStyle = '#d8c79e'; g.fillRect(250, 560, 150, 480); g.fillStyle = '#d9d1bd'; g.fillRect(400, 760, 380, 280); for (let i = 0; i < 4; i++) rr(420 + i * 90, 800, 24, 240, 4, '#e7e0cd');
  for (const [x, r] of [[80, 300], [940, 320], [620, 200]]) { ln([x, 1100, x + 10, 700], 46, '#2f2a23'); for (let i = 0; i < 22; i++) leafCluster(x + (hash(i + x) - .5) * r * 1.6, 560 + (hash(i + x + 9) - .5) * r, 120, 40, x * 100 + i * 50); }
  g.fillStyle = '#7d8183'; g.fillRect(0, 1080, W, 70);
  g.fillStyle = lin(0, 1150, 0, H, ['#5b7c39', '#3f5c28']); g.fillRect(0, 1150, W, 770);
  for (let i = 0; i < 400; i++) ln([hash(i) * W, 1170 + hash(i + 1) * 750, hash(i) * W + 4, 1150 + hash(i + 1) * 750], 3, 'rgba(120,160,70,.35)');
  ln([1010, 1900, 1000, 1240], 70, '#2f2a23'); for (let i = 0; i < 16; i++) leafCluster(1010 + (hash(i + 900) - .5) * 420, 900 + (hash(i + 920) - .5) * 320, 120, 40, 90000 + i * 50);
}
function mkTable() {
  g.fillStyle = lin(0, 0, 0, H, ['#3a2410', '#6a4318', '#2a1a0c']); g.fillRect(0, 0, W, H);
  for (let i = 0; i < 14; i++) glow(hash(i) * W, 650 + hash(i + 4) * 500, 60 + 70 * hash(i + 2), 'rgba(255,200,110,A)', .55);
  for (let i = 0; i < 9; i++) ln([180 + i * 14, 980, 150 + i * 30 + hash(i) * 40, 520 - hash(i + 3) * 200], 6, 'rgba(60,35,15,.8)');
  rr(150, 900, 110, 140, 30, 'rgba(70,45,20,.9)');
}

// ———————————————————— her ————————————————————
function face(o) {   // a big face: turn (−1 left … 1 right), open (eyes), look [x, y], brow (1 frown), mouth (0 closed … 1 open)
  const { cx, cy, s = 1, turn = 0, open = .8, look = [0, 0], brow = 0, mouth = 0, tilt = 0 } = o;
  g.save(); g.translate(cx, cy); g.rotate(tilt); g.scale(s, s);
  g.fillStyle = HAIR; g.beginPath(); g.moveTo(-340, -260); g.quadraticCurveTo(-60 * turn, -520, 340, -260); g.lineTo(360, 560); g.lineTo(-360, 560); g.closePath(); g.fill();
  rr(-110 + 40 * turn, 300, 220, 320, 60, SKIN2);
  const fx = 70 * turn;
  g.fillStyle = SKIN; g.beginPath(); g.ellipse(fx * .4, 0, 285 - 50 * Math.abs(turn), 370, 0, 0, Math.PI * 2); g.fill();
  g.fillStyle = 'rgba(190,120,95,.18)'; g.beginPath(); g.ellipse(fx * .4 - 240 * Math.sign(turn || 1) * .9, 40, 60, 260, 0, 0, Math.PI * 2); g.fill();
  for (const sd of [-1, 1]) {
    const far = turn * sd < 0 ? 1 - .45 * Math.abs(turn) : 1, ex = sd * 125 * (1 - .35 * Math.abs(turn)) + fx * 1.3, ey = -60, w = 62 * far, h = 30 * open * far;
    g.save(); g.beginPath(); g.ellipse(ex, ey, w, Math.max(1.5, h), 0, 0, Math.PI * 2); g.fillStyle = '#f7f1ea'; g.fill(); g.clip();
    ell(ex + look[0] * 26 * far, ey + look[1] * 14, 24 * far, 24, '#5b3a22'); ell(ex + look[0] * 26 * far, ey + look[1] * 14, 11 * far, 11, '#140c07'); ell(ex + look[0] * 26 * far - 7, ey + look[1] * 14 - 8, 5, 5, '#fff'); g.restore();
    g.beginPath(); g.ellipse(ex, ey, w, Math.max(1.5, h), 0, Math.PI * 1.05, Math.PI * 1.95); g.strokeStyle = '#3a2418'; g.lineWidth = 6; g.stroke();
    if (open < .35) { ln([ex - w, ey + 4, ex - w - 16 * sd * -1, ey - 12], 3, 'rgba(120,70,50,.5)'); ln([ex - 40, ey - 34, ex + 40, ey - 30], 3, 'rgba(150,90,70,.35)'); }
    const by = -150 + brow * 22, inn = brow * 18; ln([ex - sd * 60 * far, by - 10 * (1 - brow), ex + sd * 8, by + inn - 6, ex + sd * 62 * far, by + 4], 13, '#6a3318');
  }
  ln([fx * 1.5, -40, fx * 1.5 - 22 + 30 * turn, 120, fx * 1.5 + 14, 128], 5, 'rgba(160,100,80,.6)');
  g.fillStyle = '#c4786c'; g.beginPath(); g.ellipse(fx * 1.3, 220, 62 - 18 * Math.abs(turn), 14 + 26 * mouth, 0, 0, Math.PI * 2); g.fill();
  if (mouth > .2) ell(fx * 1.3, 222, 44 - 14 * Math.abs(turn), 18 * mouth, '#5a2a24');
  ln([fx * 1.3 - 58, 218, fx * 1.3 + 58, 218], 3, 'rgba(120,60,50,.5)');
  g.fillStyle = HAIR2; g.beginPath(); g.moveTo(-300 + 40 * turn, -300); g.quadraticCurveTo(-380, 100, -300, 560); g.lineTo(-210 + 30 * turn, 560); g.quadraticCurveTo(-270, 60, -130 + 50 * turn, -330); g.fill();
  g.fillStyle = HAIR; g.beginPath(); g.moveTo(300 + 40 * turn, -300); g.quadraticCurveTo(390, 100, 320, 560); g.lineTo(230 + 30 * turn, 560); g.quadraticCurveTo(280, 60, 130 + 50 * turn, -330); g.fill();
  g.beginPath(); g.moveTo(-330, -230); g.quadraticCurveTo(-40 + 80 * turn, -470, 330, -230); g.quadraticCurveTo(60 + 60 * turn, -330, -330, -230); g.fill();
  g.beginPath(); g.arc(-272 + 60 * turn, 90, 16, 0, Math.PI * 2); g.strokeStyle = '#d9b45a'; g.lineWidth = 6; if (turn > -.5) g.stroke();
  g.restore();
}
function sweater(x, y, w, h) {   // navy with green stripes, cream rib
  g.save(); g.beginPath(); g.roundRect(x, y, w, h, 60); g.clip(); g.fillStyle = NAVY; g.fillRect(x, y, w, h);
  for (let i = 0; i < 12; i++) { g.fillStyle = GREEN; g.fillRect(x, y + 30 + i * 70, w, 32); } g.restore();
}
function hand(x, y, s, rot, spread = 1, cuff = true) {
  g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s);
  if (cuff) { rr(-70, 60, 140, 160, 20, CUFF); for (let i = 0; i < 2; i++) rr(-70, 90 + i * 50, 140, 22, 0, GREEN); }
  ell(0, 0, 62, 74, SKIN);
  const F = [[-44, -60, -70 * spread, -170], [-14, -72, -22 * spread, -210], [16, -70, 22 * spread, -205], [42, -58, 62 * spread, -160]];
  for (const [x0, y0, x1, y1] of F) { ln([x0, y0, x1, y1], 34, SKIN); ell(x1, y1 + 6, 11, 14, '#f6dccb'); }
  ln([-56, 10, -120, -40], 36, SKIN);
  g.restore();
}
function person(x, y, s, pose, t) {   // small, full length: 'look' (head back), 'walk', 'sit'
  g.save(); g.translate(x, y); g.scale(s, s);
  const ph = t * 7;
  if (pose === 'sit') { rr(-60, -170, 130, 160, 20, '#16161a'); rr(40, -120, 150, 60, 20, '#16161a'); rr(170, -110, 70, 110, 20, '#16161a'); ell(210, 0, 44, 20, '#f2f2f2'); }
  else { const a = pose === 'walk' ? Math.sin(ph) * 30 : 0; ln([-18, -250, -24 - a, -20], 46, '#16161a'); ln([18, -250, 24 + a, -20], 46, '#16161a'); ell(-26 - a, 0, 34, 16, '#f2f2f2'); ell(26 + a, 0, 34, 16, '#f2f2f2'); }
  const by = pose === 'sit' ? -170 : -250;
  sweater(-85, by - 260, 170, 280);
  const sw = pose === 'walk' ? Math.sin(ph) * 30 : 0;
  ln([-80, by - 230, -100 - sw, by - 30], 44, NAVY); ln([80, by - 230, 100 + sw, by - 30], 44, NAVY); ell(-100 - sw, by - 20, 22, 22, CUFF); ell(100 + sw, by - 20, 22, 22, CUFF);
  const hb = pose === 'look' || pose === 'sit' ? -.35 : 0;
  g.save(); g.translate(0, by - 300); g.rotate(hb * .3); ell(0, 0, 62, 74, HAIR); ell(0, 8, 46, 58, SKIN); if (hb) { ell(-14, -18, 6, 4, '#3a2418'); ell(16, -18, 6, 4, '#3a2418'); } g.fillStyle = HAIR; g.beginPath(); g.ellipse(0, -30, 60, 44, 0, Math.PI, 0); g.fill(); rr(-66, -20, 26, 150, 12, HAIR); rr(40, -20, 26, 150, 12, HAIR); g.restore();
  g.restore();
}

// ———————————————————— the shots ————————————————————
function mkTorso(i) {   // a torso behind the phone, head out of frame, softly out of focus
  const o = OUTFIT[i];
  rr(470, 0, 140, 260, 50, SKIN2); ell(540, -40, 150, 190, HAIR);
  g.save(); g.beginPath(); g.moveTo(250, 1100); g.lineTo(240, 420); g.quadraticCurveTo(250, 250, 420, 230); g.lineTo(660, 230); g.quadraticCurveTo(830, 250, 840, 420); g.lineTo(830, 1100); g.closePath(); g.clip();
  g.fillStyle = o[0]; g.fillRect(200, 200, 700, 900); if (o[1] !== o[0]) for (let k = 0; k < 6; k++) { g.fillStyle = o[1]; g.fillRect(200, 300 + k * 120, 700, 50); }
  g.restore();
  ell(540, 236, 80, 30, SKIN2);
  for (const sd of [-1, 1]) { g.beginPath(); g.moveTo(540 + sd * 290, 330); g.quadraticCurveTo(540 + sd * 360, 700, 540 + sd * 300, 1060); g.lineTo(540 + sd * 210, 1060); g.quadraticCurveTo(540 + sd * 250, 700, 540 + sd * 230, 380); g.fillStyle = o[0]; g.fill(); }
  if (i === 1) rr(380, 230, 320, 30, 10, '#8a5a30');
}
const OUTFIT = [['#1E2440', GREEN, '#EFE8DA'], ['#EFE8DA', '#EFE8DA', '#8a5a30'], ['#9C4A2A', '#9C4A2A', '#151515'], ['#1E2440', GREEN, '#151515'], ['#EFE8DA', '#c9b28a', '#151515']];
function table(t) {
  g.drawImage(L.tableBg, 0, 0);
  g.drawImage(L['torso' + Math.floor(t / .5) % OUTFIT.length], Math.sin(t * 5) * 14, 0);
  g.fillStyle = lin(0, 1060, 0, H, ['#c98a3a', '#a86a26', '#6e4316']); g.fillRect(0, 1060, W, 860);
  glow(540, 1100, 600, 'rgba(255,210,140,A)', .25);
  // the phone, lying on the table: its feed scrolls by itself, then it locks
  const k = ss(seg(t, LOCK, LOCK + .25));
  g.save(); g.translate(540, 1330); g.scale(1.3, 1.3);
  g.beginPath(); g.moveTo(-300, -120); g.lineTo(300, -120); g.lineTo(360, 150); g.lineTo(-360, 150); g.closePath(); g.fillStyle = '#1f5a3c'; g.fill();
  g.beginPath(); g.moveTo(-282, -108); g.lineTo(282, -108); g.lineTo(336, 136); g.lineTo(-336, 136); g.closePath(); g.save(); g.clip();
  g.fillStyle = '#0e1116'; g.fillRect(-400, -130, 800, 300);
  if (k < 1) { g.globalAlpha = 1 - k; const off = (t * 520) % 160; for (let i = -1; i < 4; i++) for (let j = 0; j < 3; j++) { const c = ['#e9a0a0', '#8fc1e8', '#f0d38a', '#a8d8a0', '#c4a0e8'][(i + j + Math.floor(t * 3.25)) % 5 + (i < 0 ? 0 : 0)]; rr(-290 + j * 200, -110 + i * 80 + off * .5, 180, 66, 8, c); } g.globalAlpha = 1; }
  if (k > 0) { g.fillStyle = `rgba(60,8,10,${k})`; g.fillRect(-400, -130, 800, 300); glow(0, 10, 260, 'rgba(196,25,25,A)', .6 * k); g.globalAlpha = k; g.shadowColor = 'rgba(196,25,25,1)'; g.shadowBlur = 24; rr(-40, -6, 80, 64, 10, RED); g.beginPath(); g.arc(0, -6, 28, Math.PI, 0); g.strokeStyle = RED; g.lineWidth = 13; g.stroke(); }
  g.restore(); g.restore();
  g.fillStyle = lin(0, 1620, 0, H, ['rgba(40,20,5,0)', 'rgba(40,20,5,.6)']); g.fillRect(0, 1620, W, 300);
}
function faceShot(t) {
  g.drawImage(L.parkBlur, 0, 0);
  let turn = 0, open = .85, look = [0, 0], brow = 0;
  if (t < 5.25) { open = .08 + .05 * Math.sin(t * 9); brow = 1; }
  else if (t < 5.8) { const k = ss(seg(t, 5.25, 5.6)); open = lerp(.12, .75, k); look = [.7 * k, 0]; brow = lerp(1, .3, k); }
  else if (t < 7.2) { const k = eio(seg(t, 5.8, 6.35)); turn = -.75 * k; look = [lerp(.7, -.9, k), 0]; open = .8; brow = .2; }
  else { const k = eio(seg(t, 7.2, 7.6)); turn = lerp(-.75, 0, k); look = [lerp(-.9, .45, k), lerp(0, -.5, k)]; open = .78; brow = lerp(.2, 1, k); }
  const z = lerp(1, 1.06, seg(t, 4.27, 8.3));
  rr(140, 1500, 800, 520, 120, NAVY); for (let i = 0; i < 4; i++) rr(140, 1560 + i * 90, 800, 40, 0, GREEN);
  face({ cx: 540 + turn * 30, cy: 980, s: 1.25 * z, turn, open, look, brow, tilt: Math.sin(t * 1.3) * .03 });
}
function canopy(t, dome) {
  g.fillStyle = lin(0, 0, 0, H, ['#f3f4f0', '#e6e9e2']); g.fillRect(0, 0, W, H);
  if (dome) { g.save(); cam(seg(t, 17.23, 18.53), 1, 1.05); rr(340, 980, 420, 940, 0, '#d8c79e'); g.beginPath(); g.arc(550, 980, 210, Math.PI, 0); g.fillStyle = '#cbb98f'; g.fill(); rr(520, 640, 60, 140, 20, '#b9a77c'); g.restore(); }
  const j = dome ? 0 : (hash(Math.floor(t * 6)) - .5) * 30;
  g.save(); cam(seg(t, dome ? 17.23 : 8.3, dome ? 18.53 : 9.4), 1.12, 1.2, 540, 960, j, j * .6, (dome ? .05 : -.04) + t * .02); g.drawImage(L.canopy, 0, 0); g.restore();
}
function town(t) {
  g.save(); cam(eio(seg(t, 9.4, 11.3)), 1.08, 1.16, 520, 1300); g.drawImage(L.town, 0, 0); person(560, 1640, 1.0, 'look', t); g.restore();
}
function bark(t) {
  g.save(); cam(seg(t, 11.3, 12.73), 1.05, 1.1, 540, 900); g.drawImage(L.bark, 0, 0); g.restore();
  const p = eo(seg(t, 11.3, 11.9));
  hand(560 + 20 * Math.sin(t * .8), lerp(1500, 1080, p), 2.1, -.08, lerp(.7, 1, p));
}
function awe(t) {
  g.drawImage(L.townBlur, 0, 0);
  sweater(150, 1350, 780, 700);
  face({ cx: 540, cy: 860, s: .95, turn: .15, open: .9, look: [.2, -.85], brow: -.2, mouth: .35, tilt: -.12 + Math.sin(t) * .02 });
  hand(300, 1200, 1.25, .25, .6);
}
function leaves(t) {
  g.drawImage(L.leavesBg, 0, 0);
  for (let i = 0; i < 9; i++) heartLeaf(140 + hash(i + 3) * 800, 560 + hash(i + 7) * 1100, 1.1 + .9 * hash(i + 9), (hash(i + 2) - .5) * 2 + Math.sin(t * 1.2 + i) * .04, GREENS[1 + (i % 4)]);
  const p = eo(seg(t, 14.3, 15.2)), touch = ss(seg(t, 15.0, 15.4));
  heartLeaf(600, 1150 - 30 * touch, 2.0, .5 + .15 * touch, '#5f8243');
  hand(lerp(150, 430, p), lerp(1750, 1330, p), 1.7, .75, .55);
}
function park(t) {
  g.save(); cam(seg(t, 15.83, 17.23), 1, 1.04, 540, 1300); g.drawImage(L.park, 0, 0);
  person(lerp(500, 540, seg(t, 15.83, 17.23)), lerp(1500, 1440, seg(t, 15.83, 17.23)), .55, 'walk', t); g.restore();
}
function sit(t) {
  g.save(); cam(seg(t, 18.53, 20.95), 1.1, 1.16, 760, 1500, -120); g.drawImage(L.town, 0, 0); person(760, 1700, .95, 'sit', t); g.restore();
  const f = ss(seg(t, 20.25, 20.93)); if (f > 0) { g.fillStyle = `rgba(0,0,0,${f})`; g.fillRect(0, 0, W, H); }
}
const SHOT = { table, face: faceShot, canopy: t => canopy(t, false), town, bark, awe, leaves, park, dome: t => canopy(t, true), sit };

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

window.DUR = DUR;
window.render = t => {
  g = g0; g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; noGlow(); g.filter = 'none';
  if (t >= T.card) { endCard(t); return; }
  const s = SH.find(s => t >= s[1] && t < s[2]) || SH[SH.length - 1];
  g.save(); SHOT[s[0]](t); g.restore(); g.filter = 'none';
  g.save(); g.font = 'italic 400 40px Crimson'; g.fillStyle = 'rgba(255,255,255,.7)'; g.shadowColor = 'rgba(0,0,0,.6)'; g.shadowBlur = 8; g.textBaseline = 'middle'; g.fillText('welock.in', 64, 236); g.restore();
};
window.TEXTS = t => {
  // the reel has no words: readcheck.mjs is told only the call to action
  const out = [];
  if (t >= T.logo + .2) out.push({ id: 'cta', text: CTA, x0: 100, y0: CTA_Y - 70, x1: 980, y1: CTA_Y + 20 });
  return out;
};
window.EV = ST.EVENTS.slice().sort((a, b) => a.t - b.t);

await Promise.all(['800 66px Figtree', 'italic 400 40px Crimson'].map(f => document.fonts.load(f)));
await document.fonts.ready;
logo = new Image(); logo.src = 'assets/logo-mascot.png'; await logo.decode();
badge = new Image(); badge.src = 'assets/app-store-badge.svg'; await badge.decode();   // Apple's official badge, never redrawn
OUTFIT.forEach((_, i) => layer('torso' + i, () => mkTorso(i), 7));
layer('canopy', mkCanopy); layer('bark', mkBark); layer('leavesBg', mkLeaves, 18); layer('town', mkTown); layer('townBlur', mkTown, 16);
layer('park', mkPark); layer('parkBlur', mkPark, 28); layer('tableBg', mkTable, 22);
window.render(0);
window.READY = true;
// preview by hand: space = pause, arrows = frame by frame
let pt = 0, play = true, last = null;
if (!navigator.webdriver) {
  addEventListener('keydown', e => { if (e.code === 'Space') play = !play; if (e.code === 'ArrowRight') pt += 1 / 30; if (e.code === 'ArrowLeft') pt -= 1 / 30; window.render(clamp(pt, 0, DUR)); });
  const loop = now => { if (last != null && play) pt = (pt + (now - last) / 1000) % DUR; last = now; window.render(pt); requestAnimationFrame(loop); };
  requestAnimationFrame(loop);
}
