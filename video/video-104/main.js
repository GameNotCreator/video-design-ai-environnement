// video-104 « Locked in » — page contract (render(t), DUR, READY, EV, TEXTS) for the lemo-opuscar render tools.
// Pure function of t, drawn in 2D: the reference reel's cards (white words on black, black on white) and its dark desk
// in red light, recomposed for 9:16. Ours: the hand that picks up the phone locks it and sets it down, padlock up.
import * as ST from './story.js';
import { seg, ss, eo, eio, clamp, lerp, hash } from '/core/lib.js';
const { SHOT, CARDS, PICK, HOLD, LOCK, PUT, BOOK, T, DUR } = ST;

const W = 1080, H = 1920;
const cv = document.getElementById('c'); cv.width = W; cv.height = H;
cv.style.width = (innerWidth || W) + 'px'; cv.style.height = (innerHeight || H) + 'px';
const g = cv.getContext('2d');
const RED = '#C41919', CREAM = '#F5F0E8', LOGO_BG = '#F9EBDE', CTA = 'Download now', SKIN = '#7a4b33', SKIN2 = '#5f3926', LED = '#ff6a2a';
let logo, badge;
function noGlow() { g.shadowBlur = 0; g.shadowColor = 'rgba(0,0,0,0)'; g.shadowOffsetY = 0; }
function ln(pts, w, c) { g.beginPath(); g.moveTo(pts[0], pts[1]); for (let i = 2; i < pts.length; i += 2) g.lineTo(pts[i], pts[i + 1]); g.strokeStyle = c; g.lineWidth = w; g.lineCap = 'round'; g.lineJoin = 'round'; g.stroke(); }
function rr(x, y, w, h, r, fill, stroke, lw = 3) { g.beginPath(); g.roundRect(x, y, w, h, r); if (fill) { g.fillStyle = fill; g.fill(); } if (stroke) { g.strokeStyle = stroke; g.lineWidth = lw; g.stroke(); } }
function ell(x, y, rx, ry, rot, fill) { g.beginPath(); g.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2); g.fillStyle = fill; g.fill(); }
function lin(x0, y0, x1, y1, stops) { const gr = g.createLinearGradient(x0, y0, x1, y1); stops.forEach((c, i) => gr.addColorStop(i / (stops.length - 1), c)); return gr; }
function glow(x, y, r, col, a) { const gr = g.createRadialGradient(x, y, 1, x, y, r); gr.addColorStop(0, col.replace('A', a)); gr.addColorStop(1, col.replace('A', 0)); g.fillStyle = gr; g.fillRect(x - r, y - r, 2 * r, 2 * r); }
function limb(x0, y0, x1, y1, w0, w1, col) {
  const a = Math.atan2(y1 - y0, x1 - x0), n = a + Math.PI / 2;
  g.beginPath(); g.moveTo(x0 + Math.cos(n) * w0 / 2, y0 + Math.sin(n) * w0 / 2); g.lineTo(x1 + Math.cos(n) * w1 / 2, y1 + Math.sin(n) * w1 / 2);
  g.arc(x1, y1, w1 / 2, n, n + Math.PI, true); g.lineTo(x0 - Math.cos(n) * w0 / 2, y0 - Math.sin(n) * w0 / 2); g.arc(x0, y0, w0 / 2, n + Math.PI, n, true);
  g.fillStyle = col; g.fill();
}
function hand(x, y, s, rot, curl = 0, tap = 0) {   // back of the hand, fingers toward -y
  g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s);
  ell(0, 0, 50, 42, 0, SKIN);
  for (let i = 0; i < 4; i++) { const fx = -30 + i * 20, l = [46, 56, 52, 42][i] * (1 - .4 * curl) * (1 - (i === 1 ? tap : 0) * .3); limb(fx, -24, fx + 1, -24 - l, 18, 14, i % 2 ? SKIN : '#6e432d'); }
  limb(-42, 6, -66, -26, 21, 16, '#6a402b');
  g.fillStyle = 'rgba(255,90,60,.18)'; g.beginPath(); g.ellipse(-14, -10, 34, 26, 0, 0, Math.PI * 2); g.fill();   // the red light on the knuckles
  g.restore();
}
function phoneTop(x, y, rot, t, s = 1) {   // the phone lying on the desk, seen from above
  g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s);
  rr(-58, -108, 116, 216, 20, '#0b0b0d');
  const k = ss(seg(t, LOCK, LOCK + .16));
  g.fillStyle = k > 0 ? `rgb(${Math.round(lerp(30, 46, k))},${Math.round(lerp(40, 7, k))},${Math.round(lerp(60, 7, k))})` : '#1d2838';
  g.beginPath(); g.roundRect(-52, -102, 104, 204, 16); g.fill();
  if (k <= 0) for (let i = 0; i < 4; i++) rr(-40, -82 + i * 46, 80, 34, 6, 'rgba(150,180,220,.18)');   // a feed, waiting
  else {
    g.save(); g.globalAlpha = k; g.shadowColor = 'rgba(196,25,25,.95)'; g.shadowBlur = 26;
    g.fillStyle = RED; g.fillRect(-18, -34, 36, 30); g.strokeStyle = RED; g.lineWidth = 7; g.beginPath(); g.arc(0, -34, 12, Math.PI, 0); g.stroke(); noGlow();
    const left = 3600 - Math.max(0, t - LOCK);
    g.font = '800 26px Figtree'; g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillText(`${String(Math.floor(left / 60) % 60).padStart(2, '0')}:${String(Math.floor(left % 60)).padStart(2, '0')}`, 0, 30);
    g.restore();
  }
  g.restore();
}

// ———————————————————— the desk from above ————————————————————
function topDesk(t, dim) {
  g.fillStyle = '#1c0e0c'; g.fillRect(0, 0, W, H);
  for (let y = 0; y < H; y += 74) { g.fillStyle = (y / 74) % 2 ? '#26130f' : '#21100d'; g.fillRect(0, y, W, 72); }
  glow(80, 200, 900, 'rgba(255,40,25,A)', .28); glow(1000, 1300, 800, 'rgba(255,40,25,A)', .2);
  rr(40, 290, 1000, 1000, 18, '#18171a');
  g.save(); g.shadowColor = LED; g.shadowBlur = 40; ln([40, 1290, 1040, 1290], 8, LED); noGlow(); g.restore();
  // monitor from above, lamps, headphones
  rr(190, 310, 700, 46, 10, '#0c0c0e'); ell(540, 400, 120, 36, 0, '#101012');
  for (const [x, a] of [[130, .5], [950, -.5]]) { g.save(); g.translate(x, 340); g.rotate(a); rr(-60, -36, 120, 72, 14, '#4a4a4f'); rr(-50, -26, 100, 52, 10, '#6a6a70'); g.restore(); }
  g.beginPath(); g.arc(930, 620, 56, 0, Math.PI * 2); g.strokeStyle = '#2c2c30'; g.lineWidth = 22; g.stroke();
  // the mat, the keyboard, the mouse
  rr(140, 500, 800, 560, 22, '#111113');
  rr(300, 700, 420, 150, 12, '#29292d'); for (let r = 0; r < 5; r++) for (let c = 0; c < 14; c++) rr(312 + c * 29.3, 712 + r * 27, 24, 21, 4, '#38383e');
  ell(820, 770, 32, 50, 0, '#29292d');
  // the notebook: closed on the left, then open in front of the keyboard
  const bk = eio(seg(t, BOOK[0], BOOK[1])), open = t >= BOOK[0] + (BOOK[1] - BOOK[0]) * .5;
  const nx = lerp(210, 520, bk), ny = lerp(760, 1000, bk), nr = lerp(-.5, -.06, bk);
  g.save(); g.translate(nx, ny); g.rotate(nr);
  if (!open) { rr(-90, -125, 180, 250, 8, '#232326'); ln([-70, -105, -70, 105], 3, '#2e2e32'); }
  else { rr(-210, -120, 420, 240, 6, '#ecebe6'); ln([0, -118, 0, 118], 3, 'rgba(0,0,0,.18)'); for (let i = 0; i < 6; i++) { ln([-190, -80 + i * 32, -20, -80 + i * 32], 2, 'rgba(90,110,150,.25)'); ln([20, -80 + i * 32, 190, -80 + i * 32], 2, 'rgba(90,110,150,.25)'); }
    const wr = seg(t, BOOK[1], SHOT.top[1]); if (wr > 0) { const pts = []; for (let x = 30; x <= 30 + 150 * wr; x += 5) pts.push(x, -48 + Math.sin(x * .2) * 5); if (pts.length > 2) ln(pts, 3, '#2a2a2e'); } }
  g.restore();
  // the phone: on the mat, picked up, held, locked, set down at the top left
  const pk = eio(seg(t, PICK[0], PICK[1])), hd = eio(seg(t, PICK[1], HOLD[0])), pu = eio(seg(t, PUT[0], PUT[1]));
  let px = 850, py = 960, pr = .15;
  if (t >= PICK[0]) { px = lerp(850, 850, pk); py = lerp(960, 940, pk); }
  if (t >= PICK[1]) { px = lerp(850, 560, hd); py = lerp(940, 1060, hd); pr = lerp(.15, 0, hd); }
  if (t >= PUT[0]) { px = lerp(560, 270, pu); py = lerp(1060, 600, pu); pr = lerp(0, -.12, pu); }
  const lifted = t >= PICK[0] && t < PUT[1];
  if (!lifted) phoneTop(px, py, pr, t);
  // him, from above: shoulders, locs, two arms to the hands
  let L = [440, 900], R = [640, 900], cl = 0, tp = 0;
  if (dim) { L = [400, 1230]; R = [690, 1230]; }
  else {
    tp = Math.max(0, Math.sin(t * 26)) * (t < PICK[0] ? 1 : 0);
    if (t >= PICK[0]) R = [lerp(640, 850, pk), lerp(900, 980, pk)];
    if (t >= PICK[1]) { R = [lerp(850, 610, hd), lerp(980, 1110, hd)]; L = [lerp(440, 510, hd), lerp(900, 1110, hd)]; }
    if (t >= HOLD[1]) { L = [lerp(510, 440, ss(seg(t, HOLD[1], PUT[1]))), lerp(1110, 1000, ss(seg(t, HOLD[1], PUT[1])))]; }
    if (t >= PUT[0]) R = [lerp(610, 300, pu), lerp(1110, 670, pu)];
    if (t >= PUT[1]) { const b = eio(seg(t, PUT[1], BOOK[1])); R = [lerp(300, 610, b), lerp(670, 1020, b)]; L = [lerp(440, 380, b), lerp(1000, 1060, b)]; cl = .5; }
    if (t >= BOOK[1]) R = [610 + Math.sin(t * 9) * 12, 1010 + Math.cos(t * 7) * 4];
  }
  limb(360, 1500, L[0], L[1] + 40, 92, 64, '#0f0f11'); limb(720, 1500, R[0], R[1] + 40, 92, 64, '#0f0f11');
  hand(L[0], L[1], 1, -.12, cl, tp * .5); hand(R[0], R[1], 1, .12, cl, tp);
  if (lifted) phoneTop(px, py - 40, pr, t, 1.05);
  ell(540, 1600, 360, 170, 0, '#0d0d0e');
  ell(540, 1470, 118, 126, 0, '#120e0d');
  for (let i = 0; i < 22; i++) { const a = 6.2832 * i / 22 + .1 * hash(i); ln([540 + Math.cos(a) * 40, 1470 + Math.sin(a) * 40, 540 + Math.cos(a) * (120 + 30 * hash(i + 4)), 1470 + Math.sin(a) * (128 + 40 * hash(i + 9))], 18, i % 2 ? '#1a1412' : '#231a16'); }
  if (dim) { g.fillStyle = 'rgba(0,0,0,.45)'; g.fillRect(0, 0, W, H); }
}

// ———————————————————— the room, the keyboard, his profile, the screen ————————————————————
function room(t) {
  g.fillStyle = lin(0, 0, 0, H, ['#170a09', '#241010', '#140808']); g.fillRect(0, 0, W, H);
  g.save(); g.shadowColor = '#ff2a1a'; g.shadowBlur = 50; ln([110, 420, 110, 1500], 10, '#ff3b25'); noGlow(); g.restore();
  glow(140, 900, 600, 'rgba(255,40,25,A)', .3);
  for (const [x, y] of [[640, 380], [860, 430]]) { rr(x, y, 160, 210, 4, '#2a1412'); ell(x + 80, y + 100, 50, 60, 0, '#7a1a16'); }
  rr(240, 300, 200, 50, 10, '#e8e4de'); glow(340, 330, 220, 'rgba(255,240,225,A)', .35);
  rr(160, 1180, 820, 40, 6, '#1a1a1c'); rr(180, 1220, 30, 360, 4, '#141416'); rr(930, 1220, 30, 360, 4, '#141416');
  g.save(); g.shadowColor = 'rgba(255,225,205,.9)'; g.shadowBlur = 60; rr(300, 760, 480, 300, 12, '#f0d9cc'); noGlow(); g.restore();
  rr(520, 1060, 40, 120, 6, '#0e0e10');
  rr(820, 900, 130, 280, 10, '#101012'); for (let i = 0; i < 3; i++) { g.beginPath(); g.arc(885, 960 + i * 75, 26, 0, Math.PI * 2); g.strokeStyle = '#ff3b25'; g.lineWidth = 5; g.stroke(); }
  g.save(); g.translate(250, 1160); g.rotate(-.1); rr(-40, -12, 80, 24, 6, '#2a0606'); glow(0, 0, 70, 'rgba(196,25,25,A)', .55); g.restore();
  ell(560, 1430, 170, 230, 0, '#0b0b0c'); ell(560, 1160, 80, 88, 0, '#0b0808');
  g.save(); g.shadowColor = LED; g.shadowBlur = 30; ln([160, 1222, 980, 1222], 5, LED); noGlow(); g.restore();
}
function keys(t) {
  g.fillStyle = lin(0, 0, 0, H, ['#1a0b0a', '#2a1210', '#120807']); g.fillRect(0, 0, W, H);
  glow(150, 700, 700, 'rgba(255,40,25,A)', .35);
  rr(-40, 560, 1160, 120, 10, '#1a1a1d'); for (let i = 0; i < 12; i++) rr(30 + i * 88, 590, 60, 40, 6, '#3a0c0a');
  g.fillStyle = '#111113'; g.beginPath(); g.moveTo(-60, 1500); g.lineTo(1140, 1500); g.lineTo(1000, 760); g.lineTo(80, 760); g.fill();
  const kb = [[160, 1250], [940, 1250], [820, 900], [260, 900]];
  g.fillStyle = '#26262b'; g.beginPath(); kb.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.fill();
  for (let r = 0; r < 5; r++) for (let c = 0; c < 13; c++) { const v = (r + .5) / 5, u0 = c / 13, u1 = (c + .85) / 13, y0 = lerp(912, 1238, r / 5), y1 = lerp(912, 1238, (r + .8) / 5);
    const xl = v0 => lerp(lerp(260, 160, v0), lerp(820, 940, v0), 0); const x0 = (vv, uu) => lerp(lerp(260, 160, vv), lerp(820, 940, vv), uu);
    g.fillStyle = '#3a3a42'; g.beginPath(); g.moveTo(x0(r / 5, u0), y0); g.lineTo(x0(r / 5, u1), y0); g.lineTo(x0((r + .8) / 5, u1), y1); g.lineTo(x0((r + .8) / 5, u0), y1); g.fill(); }
  g.save(); g.shadowColor = LED; g.shadowBlur = 50; ln([-40, 1510, 1120, 1510], 14, LED); noGlow(); g.restore();
  const w1 = Math.sin(t * 24) * 10, w2 = Math.sin(t * 21 + 1) * 10;
  limb(1140, 1520, 700, 1110, 130, 96, SKIN2); hand(660, 1060 + w1, 1.3, -.6, .2, Math.max(0, Math.sin(t * 24)));
  limb(-60, 1560, 360, 1130, 130, 96, SKIN2); hand(400, 1080 + w2, 1.3, .5, .2, Math.max(0, Math.sin(t * 21 + 1)));
}
function side(t) {
  const dk = ss(seg(t, 12.0, 12.2));
  g.fillStyle = lin(0, 0, W, 0, ['#2a0d0b', '#160807']); g.fillRect(0, 0, W, H);
  for (const [x, y] of [[600, 470], [820, 560]]) { rr(x, y, 170, 220, 4, '#2c1210'); ell(x + 85, y + 105, 55, 66, 0, '#6e1813'); }
  g.save(); g.shadowColor = 'rgba(255,60,40,.8)'; g.shadowBlur = 80; rr(-80, 700, 300, 460, 10, '#3a0d0a'); noGlow(); g.restore();
  const x = 640, y = 960 + Math.sin(t * 2) * 4, RIM = 'rgba(255,80,55,.85)';
  // him, in profile, facing the screen on the left: back, arm to the keyboard, neck, face, locs
  g.fillStyle = '#0d0c0c'; g.beginPath(); g.moveTo(x - 170, 1920); g.lineTo(x - 150, y + 260); g.quadraticCurveTo(x - 120, y + 150, x - 10, y + 140); g.lineTo(x + 120, y + 160); g.quadraticCurveTo(x + 240, y + 230, x + 260, 1920); g.fill();
  g.beginPath(); g.moveTo(x - 150, y + 260); g.quadraticCurveTo(x - 120, y + 150, x - 10, y + 140); g.strokeStyle = RIM; g.lineWidth = 6; g.stroke();
  limb(x - 90, y + 250, x - 300, y + 430, 96, 74, '#121010'); ln([x - 120, y + 212, x - 318, y + 396], 5, RIM);
  hand(x - 330, y + 450, 1.1, -1.9, .3);
  limb(x - 20, y + 50, x - 10, y + 160, 76, 80, SKIN2);
  const F = [[x + 10, y - 125], [x - 78, y - 108], [x - 106, y - 52], [x - 104, y - 30], [x - 138, y + 2], [x - 106, y + 14], [x - 114, y + 32], [x - 100, y + 46], [x - 104, y + 62], [x - 92, y + 84], [x - 40, y + 108], [x + 24, y + 92], [x + 96, y - 10]];
  g.fillStyle = SKIN2; g.beginPath(); F.forEach(([px, py], i) => i ? g.lineTo(px, py) : g.moveTo(px, py)); g.closePath(); g.fill();
  g.beginPath(); F.slice(1, 11).forEach(([px, py], i) => i ? g.lineTo(px, py) : g.moveTo(px, py)); g.strokeStyle = RIM; g.lineWidth = 6; g.lineJoin = 'round'; g.stroke();
  ln([x - 82, y - 40, x - 62, y - 42], 5, '#140c09');
  ell(x + 30, y - 92, 112, 64, -.1, '#151110');
  for (let i = 0; i < 14; i++) { const sx = x - 40 + i * 11, ex = x + 40 + i * 14 + 20 * hash(i), ey = y + 150 + 110 * hash(i + 3); g.beginPath(); g.moveTo(sx, y - 110 + i * 2); g.quadraticCurveTo(sx + 60, y - 40, ex, ey); g.strokeStyle = i % 2 ? '#1b1412' : '#241a16'; g.lineWidth = 20; g.lineCap = 'round'; g.stroke(); }
  if (dk > 0) { g.fillStyle = `rgba(0,0,0,${.35 * dk})`; g.fillRect(0, 0, W, H); }
}
function screen(t) {
  g.fillStyle = '#0b0f0d'; g.fillRect(0, 0, W, H);
  rr(90, 360, 900, 1100, 18, '#111714', 'rgba(255,255,255,.08)', 2);
  g.beginPath(); g.arc(190, 470, 42, 0, Math.PI * 2); g.fillStyle = '#3aa86b'; g.fill();
  g.font = '800 64px Figtree'; g.fillStyle = '#e8eee9'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillText('day 32 / 50', 150, 590);
  const items = ['read chapter 6', 'problem set 4', 'flashcards · 40', 'phone locked · 1 h', 'review notes'];
  items.forEach((s, i) => { const y = 720 + i * 120, on = i < 4; rr(150, y - 26, 52, 52, 10, on ? '#3aa86b' : null, on ? null : 'rgba(255,255,255,.4)', 3);
    if (on) ln([162, y, 174, y + 13, 192, y - 12], 6, '#0b0f0d');
    g.font = '600 58px Figtree'; g.fillStyle = on ? 'rgba(232,238,233,.85)' : 'rgba(232,238,233,.6)'; g.textAlign = 'left'; g.fillText(s, 236, y); if (i === 3) { const lx = 236 + g.measureText(s).width + 44; g.fillStyle = RED; g.fillRect(lx - 16, y - 8, 32, 26); g.strokeStyle = RED; g.lineWidth = 6; g.beginPath(); g.arc(lx, y - 8, 11, Math.PI, 0); g.stroke(); } });
}
function card(t, name) {
  const [s, white] = CARDS[name];
  if (name !== 'dim') { g.fillStyle = white ? '#fff' : '#000'; g.fillRect(0, 0, W, H); }
  if (NOCAP) return;
  const lines = s.split('|');
  let f = '800 92px Figtree';
  if (name === 'dim') { const it = t < .25 || t >= 1.2; f = it ? 'italic 400 104px Crimson' : '800 92px Figtree'; }
  g.font = f; g.fillStyle = white ? '#0a0a0a' : '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle';
  if (name === 'dim') { g.shadowColor = 'rgba(0,0,0,.7)'; g.shadowBlur = 20; }
  lines.forEach((l, i) => g.fillText(l, 540, 900 + (i - (lines.length - 1) / 2) * 112));
  noGlow();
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
const inS = (t, n) => t >= SHOT[n][0] && t < SHOT[n][1];
window.DUR = DUR;
window.render = t => {
  g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; noGlow();
  if (t >= T.card) { endCard(t); return; }
  const name = Object.keys(SHOT).find(n => inS(t, n)) || 'e2';
  const u = seg(t, SHOT[name][0], SHOT[name][1]), z = 1 + .04 * u;
  g.save(); g.translate(540, 960); g.scale(z, z); g.translate(-540, -960);
  if (name === 'dim') topDesk(t, true);
  else if (name === 'top') topDesk(t, false);
  else if (name === 'room') room(t);
  else if (name === 'keys' || name === 'keys2') keys(t);
  else if (name === 'side') side(t);
  else if (name === 'screen') screen(t);
  g.restore();
  if (CARDS[name]) card(t, name);
  g.font = 'italic 400 40px Crimson'; g.fillStyle = CARDS[name] && CARDS[name][1] ? 'rgba(0,0,0,.45)' : 'rgba(255,255,255,.55)'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillText('welock.in', 64, 236);
};
window.TEXTS = t => {
  // the cards are the film (each holds for its shot): readcheck.mjs is told only the call to action
  const out = [];
  if (t >= T.logo + .2) out.push({ id: 'cta', text: CTA, x0: 100, y0: CTA_Y - 70, x1: 980, y1: CTA_Y + 20 });
  return out;
};
window.EV = ST.EVENTS.slice().sort((a, b) => a.t - b.t);

await Promise.all(['800 92px Figtree', '600 58px Figtree', 'italic 400 104px Crimson', '800 66px Figtree', '400 40px Crimson'].map(f => document.fonts.load(f)));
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
