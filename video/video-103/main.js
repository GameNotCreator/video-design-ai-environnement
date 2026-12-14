// video-103 « Break the pattern » — page contract (render(t), DUR, READY, EV, TEXTS) for the lemo-opuscar render tools.
// Pure function of t, drawn in 2D: the reference reel's shots in a 16:9 frame inside the 9:16 one (an eye opening,
// pages turning, a finger tapping an app, a pen, the building, a hand at the switch), its words popping on the beat,
// then the desk filling the whole screen. Ours: the hand that reaches the phone locks it.
import * as ST from './story.js';
import { seg, ss, eo, eio, clamp, lerp, hash } from '/core/lib.js';
const { SHOT, BEAT, LIGHT, LOCK, SHELF, GROUPS, T, DUR } = ST;

const W = 1080, H = 1920, FY = 656, FH = 608;   // the 16:9 frame
const cv = document.getElementById('c'); cv.width = W; cv.height = H;
cv.style.width = (innerWidth || W) + 'px'; cv.style.height = (innerHeight || H) + 'px';
const g = cv.getContext('2d');
const RED = '#C41919', CREAM = '#F5F0E8', LOGO_BG = '#F9EBDE', CTA = 'Download now', SKIN = '#dba582', SKIN2 = '#c98d68';
let logo, badge;
function noGlow() { g.shadowBlur = 0; g.shadowColor = 'rgba(0,0,0,0)'; g.shadowOffsetY = 0; }
function ln(pts, w, c) {
  g.beginPath(); g.moveTo(pts[0], pts[1]); for (let i = 2; i < pts.length; i += 2) g.lineTo(pts[i], pts[i + 1]);
  g.strokeStyle = c; g.lineWidth = w; g.lineCap = 'round'; g.lineJoin = 'round'; g.stroke();
}
function rr(x, y, w, h, r, fill, stroke, lw = 3) { g.beginPath(); g.roundRect(x, y, w, h, r); if (fill) { g.fillStyle = fill; g.fill(); } if (stroke) { g.strokeStyle = stroke; g.lineWidth = lw; g.stroke(); } }
function ell(x, y, rx, ry, rot, fill) { g.beginPath(); g.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2); g.fillStyle = fill; g.fill(); }
function lin(x0, y0, x1, y1, stops) { const gr = g.createLinearGradient(x0, y0, x1, y1); stops.forEach((c, i) => gr.addColorStop(i / (stops.length - 1), c)); return gr; }
function limb(x0, y0, x1, y1, w0, w1, col) {   // a tapered capsule (arm, finger, pen)
  const a = Math.atan2(y1 - y0, x1 - x0), n = a + Math.PI / 2;
  g.beginPath(); g.moveTo(x0 + Math.cos(n) * w0 / 2, y0 + Math.sin(n) * w0 / 2); g.lineTo(x1 + Math.cos(n) * w1 / 2, y1 + Math.sin(n) * w1 / 2);
  g.arc(x1, y1, w1 / 2, n, n + Math.PI, true); g.lineTo(x0 - Math.cos(n) * w0 / 2, y0 - Math.sin(n) * w0 / 2); g.arc(x0, y0, w0 / 2, n + Math.PI, n, true);
  g.fillStyle = col; g.fill();
}
function hand(x, y, s, rot, pinch = 0) {   // a back-of-hand view: palm, four fingers, thumb
  g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s);
  ell(0, 0, 52, 44, 0, SKIN);
  for (let i = 0; i < 4; i++) { const fx = -30 + i * 20, l = [48, 58, 54, 44][i] * (1 - .35 * pinch); limb(fx, -26, fx + 2 - pinch * (fx + 8) * .4, -26 - l, 19, 15, i % 2 ? SKIN : '#d49d79'); }
  limb(-44, 6, -70 + pinch * 30, -30 - pinch * 20, 22, 17, '#d09774');
  ell(10, 8, 40, 28, 0, 'rgba(160,90,60,.12)');
  g.restore();
}

// ———————————————————— the shots in the 16:9 frame (local pixels 1080 × 608) ————————————————————
function eye(t) {
  g.fillStyle = (() => { const r = g.createRadialGradient(540, 300, 40, 540, 300, 720); r.addColorStop(0, '#efc5a7'); r.addColorStop(1, '#c48c6c'); return r; })(); g.fillRect(0, 0, W, FH);
  ell(540, 40, 420, 46, 0, 'rgba(70,40,28,.22)');
  const o = eo(seg(t, .16, .3)), cy = 320, x0 = 270, x1 = 810, top = lerp(cy - 4, 60, o), bot = lerp(cy + 14, 520, o);
  g.beginPath(); g.moveTo(240, 290); g.quadraticCurveTo(540, lerp(230, 60, o), 840, 290); g.strokeStyle = 'rgba(120,64,42,.35)'; g.lineWidth = 7; g.stroke();
  g.save(); g.beginPath(); g.moveTo(x0, cy); g.quadraticCurveTo(540, top, x1, cy); g.quadraticCurveTo(540, bot, x0, cy); g.closePath();
  g.fillStyle = '#efe7de'; g.fill(); g.clip();
  const ir = g.createRadialGradient(540, 318, 10, 540, 318, 122); ir.addColorStop(0, '#7a4c33'); ir.addColorStop(.7, '#3f2416'); ir.addColorStop(1, '#1d0f08');
  g.fillStyle = ir; g.beginPath(); g.arc(540, 318, 122, 0, Math.PI * 2); g.fill();
  g.fillStyle = '#070403'; g.beginPath(); g.arc(540, 318, 52, 0, Math.PI * 2); g.fill();
  g.fillStyle = 'rgba(255,255,255,.9)'; g.beginPath(); g.arc(500, 280, 20, 0, Math.PI * 2); g.fill(); g.beginPath(); g.arc(588, 350, 8, 0, Math.PI * 2); g.fill();
  g.fillStyle = lin(0, 180, 0, 300, ['rgba(40,20,10,.45)', 'rgba(40,20,10,0)']); g.fillRect(0, 0, W, 300);
  g.restore();
  g.beginPath(); g.moveTo(x0 - 14, cy + 4); g.quadraticCurveTo(540, top - 6, x1 + 14, cy - 6); g.strokeStyle = '#1a0e09'; g.lineWidth = 11; g.stroke();
  g.beginPath(); g.moveTo(x0 + 10, cy + 6); g.quadraticCurveTo(540, bot + 4, x1 - 10, cy + 2); g.strokeStyle = 'rgba(110,60,40,.45)'; g.lineWidth = 3; g.stroke();
}
function page(th, a, dots) {   // one page turning about the spine (x 545), th 0 → π
  const c = Math.cos(th), s = Math.sin(th), ox = 545 + 250 * c, oy = -290 * s;
  g.save(); g.globalAlpha = a;
  g.beginPath(); g.moveTo(545, 498); g.lineTo(ox, 498 + oy * .95); g.lineTo(ox + 12 * c, 556 + oy); g.lineTo(545, 556); g.closePath();
  g.fillStyle = s > .2 ? '#fbf9f4' : '#f3efe6'; g.fill(); g.strokeStyle = 'rgba(80,70,60,.25)'; g.lineWidth = 2; g.stroke();
  if (dots) for (let i = 0; i < 7; i++) { const u = .2 + .7 * hash(i + 3), v = .2 + .6 * hash(i + 8);
    const px = lerp(545, ox, u), py = lerp(498, 556, v) + oy * u * (.95 + .05 * v); g.fillStyle = ['#86b7dc', '#8fcaa2', '#a9cbe8'][i % 3]; g.beginPath(); g.ellipse(px, py, 16 * Math.abs(c) + 4, 9, 0, 0, Math.PI * 2); g.fill(); }
  g.restore();
  return [ox + 6 * c, 527 + oy * .97];
}
function flip(t) {
  for (let i = 0; i < 9; i++) { g.fillStyle = i % 2 ? '#33241b' : '#2b1e16'; g.fillRect(i * 76, 0, 76, FH); ln([i * 76, 0, i * 76, FH], 2, 'rgba(0,0,0,.35)'); }
  g.fillStyle = lin(600, 0, 1080, 0, ['#5f574e', '#9b9286', '#aaa194']); g.fillRect(640, 0, 440, FH);
  // him: black tee, chin out of frame
  g.fillStyle = lin(0, 0, 0, 40, ['#d29a78', '#c48a66']); g.beginPath(); g.moveTo(468, -10); g.lineTo(612, -10); g.lineTo(600, 38); g.lineTo(480, 38); g.fill();
  g.fillStyle = lin(220, 0, 880, 0, ['#121214', '#1b1b1e', '#2a2a2e']);
  g.beginPath(); g.moveTo(200, 470); g.lineTo(232, 90); g.quadraticCurveTo(260, 22, 470, 14); g.quadraticCurveTo(540, 60, 612, 14);
  g.quadraticCurveTo(820, 22, 850, 90); g.lineTo(880, 470); g.closePath(); g.fill();
  // the desk
  g.fillStyle = lin(0, 452, 1080, 452, ['#b9a98f', '#d6c7ae', '#e2d5bf']); g.fillRect(0, 452, W, FH - 452);
  g.fillStyle = 'rgba(0,0,0,.12)'; g.fillRect(0, 452, W, 10);
  // the notebook
  g.fillStyle = '#e7e1d5'; g.beginPath(); g.moveTo(296, 506); g.lineTo(794, 506); g.lineTo(816, 572); g.lineTo(274, 572); g.fill();
  page(0, 1, false); page(Math.PI, 1, false);
  ln([545, 498, 545, 556], 2, 'rgba(80,70,60,.3)');
  hand(250, 540, .9, .4);
  const k = (t - SHOT.flip[0]) / BEAT, p = k % 1, th = Math.PI * eio(clamp(p * 1.2, 0, 1));
  page(Math.max(0, th - .55), .18, true); page(Math.max(0, th - .28), .32, true);
  const [hx, hy] = page(th, 1, true);
  hand(hx + 10, hy + 6, .85, -.3 + th * .25, .3);
}
function tabs(t) {
  const u = seg(t, SHOT.tabs[0], SHOT.tabs[1]);
  g.fillStyle = lin(0, 0, 0, FH, ['#c9bfb1', '#b7ad9f']); g.fillRect(0, 0, W, FH);
  g.save(); g.translate(560, 330); g.rotate(-.1);
  ['#7aa3cf', '#86b993', '#d9a45b', '#9b84c6', '#cdbd5c', '#7aa3cf'].forEach((c, i) => { g.fillStyle = c; g.fillRect(-470 + i * 160, -150 + (i % 2) * 8, 100, 80); });
  g.fillStyle = '#f2ede3'; g.fillRect(-560, -90, 1120, 300);
  for (let i = 0; i < 64; i++) { const y = -90 + ((i * 4.7 + u * 60) % 300); ln([-560, y, 560, y + 3], 1.5, 'rgba(120,110,95,.35)'); }
  g.restore();
  ell(930, 520, 150, 80, -.4, SKIN); ell(900, 500, 60, 34, -.4, '#e8b896');
}
const ICON = [196, 398];   // where the app icon sits on the phone (frame pixels)
function phone(t) {
  g.fillStyle = lin(0, 0, 0, FH, ['#e9ddcc', '#d9ccb9']); g.fillRect(0, 0, W, FH);
  g.save(); g.translate(560, 330); g.rotate(-.07);
  rr(-580, -250, 1160, 500, 80, '#d7d4ce'); rr(-574, -244, 1148, 488, 76, null, 'rgba(255,255,255,.7)', 3);
  g.save(); g.beginPath(); g.roundRect(-556, -228, 1112, 456, 62); g.clip();
  g.fillStyle = '#5aa4de'; g.fillRect(-560, -230, 1120, 460);
  ['#7fc8a9', '#f2d16b', '#efa766', '#e48e8e', '#b48ad6', '#6d8fe0'].forEach((c, i) => { g.save(); g.translate(60 + i * 120, 0); g.rotate(.62); g.fillStyle = c; g.fillRect(-60, -700, 120, 1400); g.restore(); });
  rr(-520, -64, 40, 128, 20, '#0b0b0c');
  g.restore();
  for (const x of [-300, -170, -40]) rr(x, 244, 90, 12, 6, '#bcb8b1');
  g.restore();
  // the app: a loop
  const [ix, iy] = ICON, k = (t - SHOT.phone[0]) / BEAT, p = k % 1, press = 1 - eo(clamp(p * 3.5, 0, 1));
  g.save(); g.translate(ix, iy); g.rotate(-.07); g.scale(1 - .06 * press, 1 - .06 * press);
  g.fillStyle = lin(-60, -60, 60, 60, ['#6b55e8', '#c45bb0', '#f08a5d']); g.beginPath(); g.roundRect(-62, -62, 124, 124, 30); g.fill();
  g.font = '900 92px Figtree'; g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('∞', 0, 6);
  g.restore();
  // the finger, tapping on the beat
  const lift = 46 * (1 - press), tx = ix + 14, ty = iy - 30 - lift;
  limb(tx + 230, -40, tx, ty, 110, 92, lin(tx, ty, tx + 200, -40, ['#e2ad8b', '#cf9472']));
  ell(tx + 10, ty - 8, 30, 22, -1.1, 'rgba(255,235,220,.55)');
}
function pen(t) {
  const u = seg(t, SHOT.pen[0], SHOT.pen[1]);
  g.fillStyle = '#f6f3ec'; g.fillRect(0, 0, W, FH);
  for (let y = 60; y < FH; y += 56) ln([0, y, W, y], 2, 'rgba(110,140,190,.22)');
  ln([150, 0, 150, FH], 2, 'rgba(196,25,25,.25)');
  const pts = [], xe = 260 + 440 * (.35 + .65 * u);
  for (let x = 260; x <= xe; x += 6) pts.push(x, 340 + Math.sin(x * .09) * 16 + Math.sin(x * .023) * 8 - (Math.floor((x - 260) / 70) % 2) * 6);
  ln(pts, 5, '#26262a');
  const ex = pts[pts.length - 2], ey = pts[pts.length - 1];
  limb(ex + 260, ey - 420, ex + 8, ey - 14, 46, 30, '#1c1c1f'); limb(ex + 8, ey - 14, ex, ey, 14, 6, '#9a9a9a');
  hand(ex + 230, ey - 300, 1.25, -2.4, .6);
}
function bldA(t) {
  const u = seg(t, SHOT.bldA[0], SHOT.bldA[1]);
  g.fillStyle = '#e6e6e6'; g.fillRect(0, 0, W, FH);
  g.save(); g.translate(0, -24 * u);
  g.fillStyle = '#8e8e8e'; g.fillRect(0, 70, W, 600);
  for (let r = 0; r < 3; r++) for (let c = 0; c < 6; c++) { const x = 40 + c * 175, y = 120 + r * 170; g.fillStyle = '#bdbdbd'; g.fillRect(x, y, 150, 120); g.fillStyle = r === 1 ? '#5e5e5e' : '#4a4a4a'; g.fillRect(x + 8, y + 8, 64, 104); g.fillRect(x + 78, y + 8, 64, 104); }
  for (let i = 0; i < 6; i++) ln([0, 250 + i * 8, W, 250 + i * 8], 2, 'rgba(230,230,230,.6)');
  g.restore();
}
function bldB(t) {
  const u = seg(t, SHOT.bldB[0], SHOT.bldB[1]);
  g.fillStyle = '#efefef'; g.fillRect(0, 0, W, FH);
  g.save(); g.translate(-30 * u, 0);
  g.fillStyle = '#7b7b7b'; g.beginPath(); g.moveTo(560, FH); g.lineTo(560, 170); g.lineTo(1120, 70); g.lineTo(1120, FH); g.fill();
  for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) { const x = 600 + c * 160, y = 200 + r * 100 - c * 26; g.fillStyle = '#4d4d4d'; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 120, y - 20); g.lineTo(x + 120, y + 50); g.lineTo(x, y + 70); g.fill(); }
  g.fillStyle = '#a3a3a3'; g.beginPath(); g.moveTo(0, 400); g.lineTo(520, 430); g.lineTo(520, FH); g.lineTo(0, FH); g.fill();
  ln([430, 20, 430, FH], 14, '#555');
  for (let i = 0; i < 3; i++) { g.beginPath(); g.moveTo(430, 70 + i * 18); g.quadraticCurveTo(760, 150 + i * 30, 1120, 40 + i * 26); g.strokeStyle = '#3f3f3f'; g.lineWidth = 2; g.stroke(); }
  g.restore();
}
function lockScreen(x, y, w, h, t, rot = 0) {   // a phone face: dark until LOCK, then the red padlock and the timer
  g.save(); g.translate(x, y); g.rotate(rot);
  rr(-w / 2 - 8, -h / 2 - 8, w + 16, h + 16, Math.min(w, h) * .2, '#0c0c0e');
  const k = ss(seg(t, LOCK, LOCK + .18));
  g.fillStyle = k > 0 ? `rgb(${Math.round(lerp(22, 44, k))},${Math.round(lerp(22, 7, k))},${Math.round(lerp(26, 7, k))})` : '#16161a';
  g.beginPath(); g.roundRect(-w / 2, -h / 2, w, h, Math.min(w, h) * .16); g.fill();
  if (k > 0) {
    const s = Math.min(w, h) / 200;
    g.save(); g.globalAlpha = k; g.shadowColor = 'rgba(196,25,25,.95)'; g.shadowBlur = 30 * s;
    g.fillStyle = RED; g.fillRect(-30 * s, -50 * s, 60 * s, 48 * s); g.strokeStyle = RED; g.lineWidth = 10 * s; g.beginPath(); g.arc(0, -50 * s, 20 * s, Math.PI, 0); g.stroke(); noGlow();
    const left = 3600 - Math.max(0, t - LOCK);
    g.font = `800 ${Math.round(40 * s)}px Figtree`; g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillText(`${String(Math.floor(left / 60) % 60).padStart(2, '0')}:${String(Math.floor(left % 60)).padStart(2, '0')}`, 0, 32 * s);
    g.restore();
  }
  g.restore();
}
function wall(t) {
  const lit = ss(seg(t, LIGHT, LIGHT + .25));
  g.fillStyle = lin(0, 0, 1080, 0, ['#c9c0b3', '#d6cdc0']); g.fillRect(0, 0, W, FH);
  if (lit > 0) { g.save(); g.globalAlpha = lit; const r = g.createRadialGradient(560, 120, 20, 560, 120, 760); r.addColorStop(0, 'rgba(255,240,210,.75)'); r.addColorStop(1, 'rgba(255,240,210,0)'); g.fillStyle = r; g.fillRect(0, 0, W, FH); g.restore(); }
  rr(70, 140, 130, 176, 12, '#f1eee8'); g.fillStyle = 'rgba(0,0,0,.1)'; g.fillRect(70, 316, 130, 8);
  rr(92, 166, 38, 124, 8, '#e2ded6', 'rgba(0,0,0,.12)', 2); rr(140, 166, 38, 124, 8, lit > .5 ? '#d6d1c8' : '#e2ded6', 'rgba(0,0,0,.12)', 2);
  g.fillStyle = lit > .5 ? 'rgba(0,0,0,.14)' : 'rgba(0,0,0,.05)'; g.fillRect(140, lit > .5 ? 226 : 166, 38, 64);
  // the desk, its rounded corner, the phone lying on it
  g.fillStyle = lin(0, 470, 0, FH, ['#ecdfc8', '#dccbae']); g.beginPath(); g.moveTo(0, 520); g.quadraticCurveTo(10, 470, 120, 468); g.lineTo(W, 462); g.lineTo(W, FH); g.lineTo(0, FH); g.fill();
  lockScreen(440, 548, 220, 84, t, -.05);
  // the hand: to the switch, then to the phone
  const P = [[6.717, 600, 280], [7.0, 236, 236], [7.75, 250, 240], [8.4, 452, 500], [8.62, 446, 510], [9.083, 560, 430]];
  let hx = P[0][1], hy = P[0][2];
  for (let i = 0; i < P.length - 1; i++) if (t >= P[i][0]) { const u = eio(seg(t, P[i][0], P[i + 1][0])); hx = lerp(P[i][1], P[i + 1][1], u); hy = lerp(P[i][2], P[i + 1][2], u); }
  const pin = t < 7.8 ? .5 + .3 * Math.sin(t * 9) * (t > 7.1 ? 1 : 0) : .2;
  limb(1140, hy + 140, hx + 70, hy + 20, 120, 92, lin(hx, hy, 1140, hy, ['#d9a17e', '#c98b66']));
  hand(hx, hy, 1.15, -1.9, pin);
}

// ———————————————————— the desk, full screen ————————————————————
function desk(t) {
  const u = seg(t, SHOT.desk[0], SHOT.desk[1]), z = 1 + .035 * u;
  g.save(); g.translate(640, 1300); g.scale(z, z); g.translate(-640, -1300);
  g.fillStyle = lin(0, 0, 0, 1500, ['#cbc2b5', '#d9d0c3', '#c5bcaf']); g.fillRect(-40, -40, W + 80, H + 80);
  const r = g.createRadialGradient(480, 820, 30, 480, 820, 780); r.addColorStop(0, 'rgba(255,247,228,.9)'); r.addColorStop(1, 'rgba(255,247,228,0)'); g.fillStyle = r; g.fillRect(-40, 0, W + 80, 1600);
  rr(150, -20, 600, 150, 10, '#f2f0eb'); for (let i = 0; i < 5; i++) ln([180, 80 + i * 9, 720, 80 + i * 9], 2, 'rgba(0,0,0,.08)'); g.fillStyle = 'rgba(0,0,0,.08)'; g.fillRect(150, 130, 600, 14);
  // the lamp: a bar of light on a thin arm
  ln([300, 720, 300, 1046], 10, '#e8e6e1');
  rr(240, 694, 500, 26, 13, '#f7f6f3'); g.save(); g.shadowColor = 'rgba(255,250,235,1)'; g.shadowBlur = 40; rr(250, 714, 480, 8, 4, '#ffffff'); noGlow(); g.restore();
  // the hutch and its books
  g.fillStyle = '#efe6d8'; g.fillRect(190, 1060, 900, 300); g.fillStyle = '#e2d5c0'; g.fillRect(180, 1040, 910, 26); ln([540, 1066, 540, 1360], 6, '#e2d5c0');
  let x = 560; for (let i = 0; x < 1080; i++) { const w = 22 + 22 * hash(i + 31), h = 200 + 70 * hash(i + 7), c = ['#c9d6e3', '#dde6d3', '#f4f1ea', '#b9c7d8', '#e6d5b6', '#f7f7f5', '#d5dbe6'][i % 7];
    g.fillStyle = c; g.fillRect(x, 1360 - h, w, h); ln([x, 1360 - h, x, 1360], 1.5, 'rgba(0,0,0,.12)'); x += w + 2; }
  // the laptop and the phone on its stand
  rr(214, 1214, 220, 140, 10, '#33363c'); rr(226, 1226, 196, 116, 6, '#454a52'); g.fillStyle = '#d4d2cd'; g.fillRect(200, 1350, 250, 12);
  g.fillStyle = '#d9d4cb'; g.beginPath(); g.moveTo(462, 1366); g.lineTo(566, 1366); g.lineTo(546, 1320); g.lineTo(482, 1320); g.fill();
  lockScreen(514, 1214, 124, 216, t);
  // the desk top and its front
  g.fillStyle = lin(0, 1360, 0, 1440, ['#ecdfc9', '#e2d3ba']); g.fillRect(-40, 1360, W + 80, 80);
  g.fillStyle = '#d7c6aa'; g.fillRect(-40, 1438, W + 80, 26);
  g.fillStyle = lin(0, 1462, 0, 1960, ['#e3d3b8', '#cdbb9d']); g.fillRect(-40, 1462, W + 80, 500);
  ln([150, 1470, 150, 1960], 3, 'rgba(0,0,0,.08)'); rr(40, 1590, 90, 12, 6, '#c2b08f');
  // papers
  g.fillStyle = '#fbfaf6'; g.beginPath(); g.moveTo(560, 1376); g.lineTo(820, 1372); g.lineTo(840, 1420); g.lineTo(540, 1426); g.fill();
  student(t);
  g.restore();
}
function student(t) {   // seated at the desk, seen from behind and to the right, bent over the page
  const rch = ss(seg(t, SHELF[0], SHELF[0] + .55)) * (1 - ss(seg(t, SHELF[1] - .6, SHELF[1]))), wob = Math.sin(t * 11) * 7 * (1 - rch), bob = Math.sin(t * 2.2) * 3;
  // the reaching arm goes behind his head: drawn first
  if (rch > 0) {
    const sx = 770, sy = 1350, ex = lerp(760, 820, rch), ey = lerp(1350, 1230, rch), hx = lerp(740, 900, rch), hy = lerp(1380, 1150, rch);
    limb(sx, sy, ex, ey, 64, 54, '#17171a'); limb(ex, ey, hx, hy, 50, 42, SKIN2); hand(hx, hy, .7, -2.2, .4);
  }
  // body: the back of a black tee, from the shoulders to the bottom of the frame
  g.fillStyle = lin(690, 0, 1060, 0, ['#121214', '#1e1e21', '#141416']);
  g.beginPath(); g.moveTo(700, 1960); g.lineTo(706, 1440); g.quadraticCurveTo(712, 1352, 790, 1338 - rch * 12); g.lineTo(960, 1342);
  g.quadraticCurveTo(1036, 1356, 1044, 1450); g.lineTo(1060, 1960); g.fill();
  // the nape, the head bent forward over the page
  ell(842, 1336 - rch * 10, 44, 22, 0, SKIN2);
  const hx = 820 - 14 * (1 - rch), hy = 1268 + bob - rch * 40;
  ell(hx, hy, 80, 84, -.5 + rch * .3, '#1f1913'); ell(hx + 56, hy + 26, 15, 22, -.2, SKIN2); ell(hx - 18, hy - 34, 56, 26, -.6, '#2c241c');
  ln([hx + 40, hy + 18, hx + 80, hy + 12], 4, '#3a3a3e');
  // the writing arm: sleeve, forearm on the desk, the hand and its pen on the paper
  if (rch < .99) {
    const k = 1 - rch, hx2 = 650 + wob, hy2 = 1392 + Math.abs(wob) * .3;
    g.save(); g.globalAlpha = k;
    limb(748, 1372, 704, 1402, 58, 50, '#17171a'); limb(704, 1402, hx2, hy2, 44, 36, SKIN2); hand(hx2, hy2, .62, -1.35, .55);
    limb(hx2 - 8, hy2 - 10, hx2 - 46, hy2 + 22, 9, 5, '#202024');
    g.restore();
  }
}

// ———————————————————— words ————————————————————
const FS = { big: ['400 124px Gloock', RED], mid: ['400 78px Gloock', '#fff'], caps: ['900 62px Figtree', '#fff'], thin: ['300 68px Figtree', '#fff'], small: ['600 58px Figtree', '#fff'], ital: ['italic 400 68px Crimson', '#fff'] };
function words(t) {
  if (NOCAP) return;
  const grp = GROUPS.find(G => t >= G.a && t < G.b); if (!grp) return;
  let px = 0;
  for (const [a, s, st, x, y, al] of grp.w) {
    const [f, c] = FS[st]; g.font = f; g.letterSpacing = st === 'thin' ? '6px' : '0px';
    const wd = g.measureText(s).width, x0 = x === '+' ? px + 16 : (al === 'right' ? x - wd : x); px = x0 + wd;
    if (t < a) continue;
    const k = ss(seg(t, a, a + .08)), sc = lerp(1.08, 1, eo(seg(t, a, a + .14)));
    g.save(); g.translate(x0 + wd / 2, y - 20); g.scale(sc, sc); g.globalAlpha = k;
    g.shadowColor = 'rgba(0,0,0,.5)'; g.shadowBlur = 14; g.shadowOffsetY = 2;
    g.fillStyle = c; g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.fillText(s, 0, 20);
    g.restore();
  }
  g.letterSpacing = '0px';
}

// the end card (client, 08/12): the real logo on its cream rounded square, « Download now », Apple's badge
const ICO = { cx: 540, cy: 690, s: 320, r: .22 }, CTA_Y = 1000, BADGE = { w: 440, y: 1062 };
function endCard(t) {
  if (t < T.card) return;
  const { cx, cy } = ICO;
  const bg = g.createRadialGradient(cx, cy - 60, 30, cx, cy, 1300);
  bg.addColorStop(0, '#151215'); bg.addColorStop(.4, '#0C0A0C'); bg.addColorStop(1, '#040304');
  g.fillStyle = bg; g.fillRect(0, 0, W, H);
  const la = ss(seg(t, T.logo, T.logo + .45)), S = ICO.s * lerp(.97, 1, eo(seg(t, T.logo, T.logo + .6))), R = S * ICO.r;
  const gl = g.createRadialGradient(cx, cy + 240, 10, cx, cy + 240, 320);
  gl.addColorStop(0, `rgba(140,20,22,${.18 * la})`); gl.addColorStop(1, 'rgba(140,20,22,0)');
  g.fillStyle = gl; g.fillRect(0, cy - 120, W, 760);
  g.save(); g.globalAlpha = la; g.shadowColor = 'rgba(0,0,0,.8)'; g.shadowBlur = 80; g.shadowOffsetY = 20;
  g.fillStyle = LOGO_BG; g.beginPath(); g.roundRect(cx - S / 2, cy - S / 2, S, S, R); g.fill();
  noGlow();
  g.beginPath(); g.roundRect(cx - S / 2, cy - S / 2, S, S, R); g.clip();
  g.imageSmoothingQuality = 'high'; g.drawImage(logo, cx - S / 2, cy - S / 2, S, S); g.restore();
  const ka = ss(seg(t, T.logo + .2, T.logo + .6)), kb = ss(seg(t, T.logo + .5, T.logo + .9));
  g.save(); g.globalAlpha = ka; g.fillStyle = CREAM; g.textAlign = 'center'; g.textBaseline = 'alphabetic';
  g.font = '800 66px Figtree'; g.fillText(CTA, W / 2, CTA_Y + (1 - eo(seg(t, T.logo + .2, T.logo + .7))) * 14); g.restore();
  const bw = BADGE.w, bh = bw * 40 / 135;
  g.save(); g.globalAlpha = kb; g.imageSmoothingQuality = 'high';
  g.drawImage(badge, W / 2 - bw / 2, BADGE.y + (1 - eo(seg(t, T.logo + .5, T.logo + 1.0))) * 14, bw, bh); g.restore();
  const fin = seg(t, T.card, T.card + .3); if (fin < 1) { g.fillStyle = `rgba(0,0,0,${1 - ss(fin)})`; g.fillRect(0, 0, W, H); }
}

const NOCAP = new URLSearchParams(location.search).has('nocap');   // a clean frame for the cover
const FRAMED = [['eye', eye], ['flip', flip], ['tabs', tabs], ['phone', phone], ['pen', pen], ['phone2', phone], ['bldA', bldA], ['bldB', bldB], ['wall', wall]];
window.DUR = DUR;
window.render = t => {
  g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; noGlow();
  if (t < SHOT.desk[0]) {
    g.fillStyle = '#000'; g.fillRect(0, 0, W, H);
    const [name, fn] = FRAMED.find(([n]) => t >= SHOT[n][0] && t < SHOT[n][1]) || FRAMED[FRAMED.length - 1];
    const u = seg(t, SHOT[name][0], SHOT[name][1]), z = 1 + .03 * u;
    g.save(); g.beginPath(); g.rect(0, FY, W, FH); g.clip(); g.translate(0, FY);
    g.save(); g.translate(540, 304); g.scale(z, z); g.translate(-540, -304); fn(t); g.restore();
    words(t);
    g.restore();
  } else if (t < T.card) desk(t);
  if (t < T.card) { g.font = 'italic 400 40px Crimson'; g.fillStyle = t < SHOT.desk[0] ? 'rgba(255,255,255,.6)' : 'rgba(50,40,32,.55)'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillText('welock.in', 64, 236); }
  endCard(t);
};
window.TEXTS = t => {
  // the words are the song's (they hold on screen through their shot): readcheck.mjs is told only the call to action
  const out = [];
  if (t >= T.logo + .2) out.push({ id: 'cta', text: CTA, x0: 100, y0: CTA_Y - 70, x1: 980, y1: CTA_Y + 20 });
  return out;
};
window.EV = ST.EVENTS.slice().sort((a, b) => a.t - b.t);

await Promise.all(['400 124px Gloock', '900 62px Figtree', '600 58px Figtree', '300 68px Figtree', 'italic 400 68px Crimson', '800 66px Figtree'].map(f => document.fonts.load(f)));
await document.fonts.ready;
logo = new Image(); logo.src = 'assets/logo-mascot.png'; await logo.decode();
badge = new Image(); badge.src = 'assets/app-store-badge.svg'; await badge.decode();   // Apple's official badge, never redrawn
window.render(0);
window.READY = true;
// preview by hand: space = pause, arrows = frame by frame
let pt = 0, play = true, last = null;
if (!navigator.webdriver) {
  addEventListener('keydown', e => { if (e.code === 'Space') play = !play; if (e.code === 'ArrowRight') pt += 1 / 30; if (e.code === 'ArrowLeft') pt -= 1 / 30; window.render(clamp(pt, 0, DUR)); });
  const loop = now => { if (last != null && play) pt = (pt + (now - last) / 1000) % DUR; last = now; window.render(pt); requestAnimationFrame(loop); };
  requestAnimationFrame(loop);
}
