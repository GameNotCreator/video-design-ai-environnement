// video-109 « La veille de l'examen » — page contract (render(t), DUR, READY, EV, TEXTS) for the lemo-opuscar render tools.
// Pure function of t, drawn in 2D: the reference reel's 26 shots (a student who scrolled all semester, the night before
// the exam: the town, the countdown, the feed, the 3x lecture, the cans, the search history, the notes, the exam).
// Its one-word captions, the reel's own voice. Ours: in the exam hall his phone locks on the desk (red padlock).
import * as ST from './story.js';
import { seg, ss, eo, eio, clamp, lerp, hash } from '/core/lib.js';
const { SH, WORDS, LOCK, T, DUR } = ST;

const W = 1080, H = 1920;
const cv = document.getElementById('c'); cv.width = W; cv.height = H;
cv.style.width = (innerWidth || W) + 'px'; cv.style.height = (innerHeight || H) + 'px';
const g = cv.getContext('2d');
const RED = '#C41919', LED = '#FF3B3B', SKIN = '#F2C8A2', HAIR = '#2B2433', HOOD = '#C9CCD6', CREAM = '#F5F0E8', LOGO_BG = '#F9EBDE', CTA = 'Download now';
let logo, badge;
function noGlow() { g.shadowBlur = 0; g.shadowColor = 'rgba(0,0,0,0)'; g.shadowOffsetY = 0; }
function glow(x, y, r, col, a) { const gr = g.createRadialGradient(x, y, 1, x, y, r); gr.addColorStop(0, col.replace('A', a)); gr.addColorStop(1, col.replace('A', 0)); g.fillStyle = gr; g.fillRect(x - r, y - r, 2 * r, 2 * r); }
function lin(x0, y0, x1, y1, st) { const gr = g.createLinearGradient(x0, y0, x1, y1); st.forEach((c, i) => gr.addColorStop(i / (st.length - 1), c)); return gr; }
function rr(x, y, w, h, r, f) { g.beginPath(); g.roundRect(x, y, w, h, r); g.fillStyle = f; g.fill(); }
function ell(x, y, rx, ry, f, rot = 0) { g.beginPath(); g.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2); g.fillStyle = f; g.fill(); }
function ln(p, w, c) { g.beginPath(); g.moveTo(p[0], p[1]); for (let i = 2; i < p.length; i += 2) g.lineTo(p[i], p[i + 1]); g.strokeStyle = c; g.lineWidth = w; g.lineCap = 'round'; g.lineJoin = 'round'; g.stroke(); }
function txt(s, x, y, font, col, align = 'left', a = 1, gc = null, ls = 0) { g.save(); g.globalAlpha *= a; g.font = font; g.fillStyle = col; g.textAlign = align; g.textBaseline = 'middle'; g.letterSpacing = ls + 'px'; if (gc) { g.shadowColor = gc; g.shadowBlur = 26; } g.fillText(s, x, y); g.restore(); }
function cam(k, z0, z1, cx = 540, cy = 960, rot = 0) { const z = lerp(z0, z1, k); g.translate(cx, cy); g.rotate(rot); g.scale(z, z); g.translate(-cx, -cy); }
function snow(t, n = 70, a = .9) { for (let i = 0; i < n; i++) { const x = (hash(i) * 1180 + Math.sin(t * .8 + i) * 26) % 1120 - 20, y = (hash(i + 99) * 2100 + t * 140 * (.5 + hash(i + 7))) % 2100 - 90; ell(x, y, 3 + 4 * hash(i + 3), 3 + 4 * hash(i + 3), `rgba(255,255,255,${a * (.5 + .5 * hash(i + 5))})`); } }

// ———————————————————— the student's big face (close-ups) ————————————————————
// o: cx, cy, R, look [x, y], open (eye opening), brow (1 worried, 0 flat, -1 raised), mouth (flat|frown|open|o|grin), light, dark, skin
function face(o) {
  const { cx = 540, cy = 1080, R = 600, look = [0, 0], open = .7, brow = 0, mouth = 'flat', light = null, dark = 0, skin = SKIN } = o;
  g.save(); g.translate(cx, cy); g.scale(R, R);
  rr(-1.25, .82, 2.5, 1, .3, HOOD); ln([-.45, .86, -.2, 1.1], .03, '#9fa3b2'); ln([.45, .86, .2, 1.1], .03, '#9fa3b2');
  ell(0, 0, 1, .98, skin);
  ell(-.62, .3, .16, .09, 'rgba(230,120,110,.18)'); ell(.62, .3, .16, .09, 'rgba(230,120,110,.18)');
  for (const s of [-1, 1]) {
    const ex = .37 * s, ey = -.02, w = .25, h = .16 * open;
    g.save(); g.beginPath(); g.ellipse(ex, ey, w, Math.max(.01, h), 0, 0, Math.PI * 2); g.fillStyle = '#f7f3ee'; g.fill(); g.clip();
    ell(ex + look[0] * .1, ey + look[1] * .07 + .02, .12, .12, '#6a4a34'); ell(ex + look[0] * .1, ey + look[1] * .07 + .02, .06, .06, '#1a120d');
    ell(ex + look[0] * .1 - .04, ey + look[1] * .07 - .02, .025, .025, '#fff'); g.restore();
    g.beginPath(); g.ellipse(ex, ey, w, Math.max(.01, h), 0, Math.PI * 1.05, Math.PI * 1.95); g.strokeStyle = '#2a1d16'; g.lineWidth = .035; g.stroke();
    const bi = Math.max(0, brow) * .09, up = brow < 0 ? -.07 : 0; ln([ex - .2 * s, -.3 - bi + up, ex + .22 * s, -.28 + up], .045, '#3a2a22');
  }
  const my = .45;
  if (mouth === 'flat') ln([-.12, my, .12, my], .03, '#6b3b30');
  if (mouth === 'frown') { g.beginPath(); g.arc(0, my + .12, .14, Math.PI * 1.2, Math.PI * 1.8); g.strokeStyle = '#6b3b30'; g.lineWidth = .03; g.stroke(); }
  if (mouth === 'o') ell(0, my, .05, .06, '#5a2620');
  if (mouth === 'open') { ell(0, my, .2, .12, '#4a1c18'); g.save(); g.beginPath(); g.ellipse(0, my, .2, .12, 0, 0, 7); g.clip(); g.fillStyle = '#f4f0ea'; g.fillRect(-.2, my - .12, .4, .05); g.fillRect(-.2, my + .08, .4, .05); g.restore(); }
  // hair: a dark cap with spiky bangs
  g.fillStyle = HAIR; g.beginPath(); g.moveTo(-1.05, .15); g.quadraticCurveTo(-1.15, -1.0, 0, -1.08); g.quadraticCurveTo(1.15, -1.0, 1.05, .15);
  const bang = [[.95, -.2], [.78, -.5], [.6, -.28], [.42, -.55], [.2, -.32], [0, -.58], [-.22, -.3], [-.45, -.56], [-.62, -.26], [-.8, -.5], [-.98, -.1]];
  for (const [x, y] of bang) g.lineTo(x, y); g.closePath(); g.fill();
  g.restore();
  if (light === 'phone') { g.save(); g.globalCompositeOperation = 'multiply'; g.fillStyle = lin(0, 300, 0, 1920, ['rgba(40,50,110,1)', 'rgba(120,150,230,1)', 'rgba(160,190,255,1)']); g.fillRect(0, 0, W, H); g.restore(); glow(cx + R * .5, cy + R * 1.1, R, 'rgba(120,170,255,A)', .35); }
  if (dark) { g.fillStyle = `rgba(10,8,20,${dark})`; g.fillRect(0, 0, W, H); }
}
function bgRoom(top = '#2d3a63', bot = '#141a30') { g.fillStyle = lin(0, 0, 0, H, [top, bot]); g.fillRect(0, 0, W, H); }

// ———————————————————— the shots ————————————————————
function building(t, tilt = 0, sign = false) {
  g.fillStyle = lin(0, 0, 0, H, ['#070a1c', '#1a1d3c']); g.fillRect(0, 0, W, H);
  g.save(); g.translate(540, 900); g.rotate(tilt); g.translate(-540, -900);
  rr(40, 60, 1000, 1500, 6, '#3d2329'); ln([40, 60, 1040, 60], 14, '#2a171c');
  for (let r = 0; r < 7; r++) for (let c = 0; c < 4; c++) {
    const x = 120 + c * 225, y = 140 + r * 195, me = c === 2 && r === 4;
    if (sign && r < 4 && c > 0 && c < 4) continue;
    rr(x, y, 130, 165, 4, me ? '#0d1638' : '#f1d9a6'); rr(x - 8, y + 165, 146, 12, 3, '#e8e3da');
    const b = Math.sin(t * 3 + r + c * 2) * 3;
    ell(x + 65, y + 112 + b, 18, 19, me ? '#4d6fd0' : '#4a3328'); rr(x + 35, y + 130 + b, 60, 40, 12, me ? '#33539f' : '#4a3328');
    if (me) glow(x + 65, y + 120, 90, 'rgba(110,160,255,A)', .5);
  }
  if (sign) {
    rr(230, 300, 660, 330, 20, '#0b0b0f'); ln([230, 300, 890, 300, 890, 630, 230, 630, 230, 300], 6, '#2c2c34');
    txt('FINALS WEEK', 560, 390, '800 44px Figtree', LED, 'center', 1, 'rgba(255,59,59,.9)', 6);
    txt('EXAM IN 14:00:00', 560, 520, '900 78px Figtree', LED, 'center', 1, 'rgba(255,59,59,.9)', 2);
  }
  g.restore();
  g.fillStyle = lin(0, 1500, 0, H, ['#e7ebf4', '#c9d0e0']); g.beginPath(); g.moveTo(0, 1560); g.quadraticCurveTo(540, 1500, 1080, 1580); g.lineTo(1080, H); g.lineTo(0, H); g.fill();
  for (const [x, s] of sign ? [[120, 1.1], [980, .9]] : [[930, 1]]) tree(x, 1600, s);
  snow(t);
}
function tree(x, y, s) { for (let i = 0; i < 4; i++) { const w = (230 - i * 45) * s, yy = y - i * 120 * s; g.beginPath(); g.moveTo(x - w / 2, yy); g.lineTo(x, yy - 210 * s); g.lineTo(x + w / 2, yy); g.fillStyle = '#18302a'; g.fill(); g.beginPath(); g.moveTo(x - w / 2, yy); g.lineTo(x - w / 4, yy - 40 * s); g.lineTo(x + w / 4, yy - 40 * s); g.lineTo(x + w / 2, yy); g.fillStyle = '#e8edf6'; g.fill(); } }
function town(t) { const k = eio(seg(t, 0, 2.37)); g.save(); cam(k, 1, 1.45, 615, 1040); building(t); g.restore(); }
function sign(t) { g.save(); cam(seg(t, 3.23, 4.57), 1, 1.08, 560, 460); building(t, -.12, true); g.restore(); }
function hunched(x, y, s, t) {
  g.save(); g.translate(x, y); g.scale(s, s);
  rr(-170, 60, 340, 380, 90, HOOD); rr(-150, 420, 300, 160, 40, '#2e3550');
  ln([-120, 140, -60, 300, 40, 240], 70, HOOD); ln([120, 140, 90, 300, 60, 250], 70, HOOD);
  rr(-10, 190, 110, 70, 14, '#11131c'); glow(45, 200, 160, 'rgba(110,160,255,A)', .55);
  ell(0, -40, 130, 125, SKIN); g.save(); g.globalCompositeOperation = 'multiply'; ell(0, -40, 130, 125, 'rgba(120,150,230,.9)'); g.restore();
  ell(-40, -10, 22, 8, '#2a1d16'); ell(40, -10, 22, 8, '#2a1d16');
  g.fillStyle = HAIR; g.beginPath(); g.ellipse(0, -90, 150, 105, 0, Math.PI, 0); g.lineTo(140, -50); g.lineTo(90, -80); g.lineTo(40, -40); g.lineTo(-10, -85); g.lineTo(-60, -45); g.lineTo(-110, -80); g.lineTo(-140, -40); g.fill();
  g.restore();
}
function room(t) { bgRoom('#2e2242', '#171126'); rr(150, 330, 300, 380, 8, '#f2c14e'); rr(170, 350, 260, 340, 6, '#e9b437'); rr(0, 1350, W, 570, 30, '#2c2a55'); rr(0, 1300, W, 120, 30, '#4a3d7a'); hunched(560, 1080, 1.35, t); }
function face1(t) { bgRoom('#1d2542', '#0b0f1f'); face({ cy: 1000, look: [.35, .7], open: .5, light: 'phone' }); rr(640, 1420, 260, 460, 30, '#111420'); rr(655, 1435, 230, 430, 24, '#3f6fe0'); ell(700, 1700, 120, 70, SKIN); }
function feed(t) {
  bgRoom('#1f6f78', '#174e57'); g.save(); g.translate(540, 960); g.rotate(-.04); g.translate(-540, -960);
  rr(190, 200, 700, 1520, 60, '#20232e'); g.save(); g.beginPath(); g.roundRect(212, 222, 656, 1476, 46); g.clip();
  g.fillStyle = lin(0, 222, 0, 1698, ['#f39a92', '#c47bb0', '#7c5aa8']); g.fillRect(212, 222, 656, 1476);
  txt('3:47 AM', 250, 275, '800 34px Figtree', '#fff'); rr(780, 262, 56, 26, 6, 'rgba(255,255,255,.85)'); rr(784, 266, 20, 18, 3, '#e33');
  txt('For You', 250, 340, '800 30px Figtree', '#fff');
  const b = Math.abs(Math.sin(t * 13)) * 40, sw = Math.sin(t * 13) * .15;
  g.save(); g.translate(520, 1200 - b); g.rotate(sw); rr(-90, -340, 180, 170, 20, '#f2dcc0'); rr(-110, -160, 220, 260, 16, '#ef5a4b'); rr(-100, 100, 85, 260, 10, '#1d2a55'); rr(15, 100, 85, 260, 10, '#1d2a55'); ln([-110, -140, -190, -40 + b], 50, '#ef5a4b'); ln([110, -140, 190, -260 + b], 50, '#ef5a4b'); g.restore();
  for (let i = 0; i < 4; i++) { g.beginPath(); g.arc(800, 1000 + i * 120, 34, 0, 7); g.strokeStyle = '#fff'; g.lineWidth = 5; g.stroke(); }
  rr(250, 1560, 380, 18, 9, 'rgba(255,255,255,.8)'); rr(250, 1600, 260, 18, 9, 'rgba(255,255,255,.6)');
  const pa = ss(seg(t, 5.8, 5.95));
  g.globalAlpha = pa; rr(260, 430, 560, 250, 28, '#fff'); txt('Screen Time', 300, 485, '700 30px Figtree', '#888'); txt('You’ve been scrolling', 300, 550, '800 40px Figtree', '#222'); txt('for 4h 45m', 300, 615, '800 40px Figtree', '#e03a3a'); g.globalAlpha = 1;
  g.restore(); g.restore();
}
function clock(t, a, b, digits) {
  bgRoom('#22305a', '#0e1428'); rr(0, 1350, W, 570, 0, '#141a2e');
  g.save(); cam(eo(seg(t, a, b)), 1, 1.12, 540, 960, -.03);
  rr(170, 700, 740, 520, 40, '#0b0b10'); rr(190, 720, 700, 480, 30, '#121219');
  txt('EXAM IN', 540, 800, '800 50px Figtree', '#d8dbe4', 'center', 1, null, 4);
  txt(digits, 540, 1000, '900 210px Figtree', LED, 'center', 1, 'rgba(255,59,59,.95)', 8);
  g.restore();
}
function laptop(t) {
  bgRoom('#34467a', '#1a2546'); rr(0, 1380, W, 540, 0, '#2a1e1a');
  rr(780, 900, 240, 480, 14, '#3fb3a0'); rr(790, 1000, 220, 30, 6, '#e05a8a');
  g.save(); cam(seg(t, 7.27, 8.63), 1, 1.08, 600, 1100);
  rr(330, 760, 560, 380, 22, '#2b2e38'); rr(350, 780, 520, 340, 10, '#f2f3f6'); rr(370, 800, 480, 230, 6, '#1d2a55');
  rr(560, 900 + Math.sin(t * 40) * 6, 60, 120, 8, '#d23b3b'); ell(590 + Math.sin(t * 35) * 6, 880, 26, 26, '#f2dcc0'); rr(410, 820, 160, 60, 4, '#fff');
  rr(370, 1055, 480 * seg(t, 7.27, 10.8), 10, 5, '#e33'); txt('3X', 800, 1080, '900 34px Figtree', '#e33', 'center');
  g.beginPath(); g.moveTo(290, 1150); g.lineTo(930, 1150); g.lineTo(980, 1230); g.lineTo(240, 1230); g.fillStyle = '#3a3e4a'; g.fill();
  g.restore();
  ell(130, 700, 360, 330, HAIR); rr(-200, 1000, 620, 1000, 200, HOOD);
}
function lecture(t) {
  g.fillStyle = '#e9ebf0'; g.fillRect(0, 0, W, H); txt('Lecture recording · Week 3', 60, 520, '700 30px Figtree', '#777');
  rr(0, 600, W, 1000, 0, '#1b2546'); rr(220, 660, 600, 270, 8, '#fafafa');
  txt('WEEK 3', 520, 715, '900 58px Figtree', '#1b2546', 'center'); txt('d/dx xⁿ = n·xⁿ⁻¹', 520, 800, '700 46px Figtree', '#2a50c8', 'center'); txt('(ON THE EXAM)', 520, 875, '800 30px Figtree', '#d33', 'center');
  rr(870, 960, 90, 54, 10, '#e33'); txt('3x', 915, 988, '900 34px Figtree', '#fff', 'center');
  const jx = Math.sin(t * 41) * 26 + Math.sin(t * 23) * 18, x = 560 + jx, m = Math.sin(t * 60) > 0;
  rr(x - 95, 1030, 190, 190, 26, '#f2dcc0'); rr(x - 105, 1010, 210, 50, 20, '#cfcfd6');
  ln([x - 70, 1110, x - 20, 1110], 8, '#222'); ln([x + 20, 1110, x + 70, 1110], 8, '#222'); ell(x - 45, 1110, 28, 24, 'rgba(255,255,255,.25)'); ell(x + 45, 1110, 28, 24, 'rgba(255,255,255,.25)');
  ell(x, 1180, 26, m ? 22 : 6, '#5a2620');
  rr(x - 130, 1230, 260, 240, 24, '#d23b3b'); rr(x - 115, 1460, 100, 130, 10, '#1d2a55'); rr(x + 15, 1460, 100, 130, 10, '#1d2a55');
  ln([x - 130, 1260, x - 200, 1380 + Math.sin(t * 50) * 40], 54, '#d23b3b'); ln([x + 130, 1260, x + 220, 1200 + Math.cos(t * 47) * 50], 54, '#d23b3b');
  rr(0, 1600, W, 320, 0, '#dfe2e8'); rr(0, 1585, W * seg(t, 7.27, 10.8), 14, 0, '#e33');
}
function can(x, y, w, h, rot, c1, c2) {
  g.save(); g.translate(x, y); g.rotate(rot);
  g.fillStyle = lin(-w / 2, 0, w / 2, 0, [c2, c1, '#ffffff', c1, c2]); g.beginPath(); g.roundRect(-w / 2, -h, w, h, w * .12); g.fill();
  ell(0, -h, w / 2, w * .14, '#c9ced8'); ell(0, -h, w * .38, w * .09, '#e5e8ee'); rr(-w / 2, -h * .62, w, h * .16, 0, 'rgba(255,255,255,.18)');
  g.restore();
}
function cans(t) { bgRoom('#2a3150', '#0f1324'); face({ cx: 640, cy: 760, R: 430, look: [-.1, -1], open: .75, mouth: 'flat' }); can(250, 1960, 360, 900, -.06, '#1f5ad6', '#0d2a75'); can(640, 2000, 330, 820, .04, '#2a6cf0', '#0f2f80'); can(930, 1980, 300, 760, .1, '#1f5ad6', '#0d2a75'); }
function face2(t) { bgRoom('#2a3150', '#0f1324'); face({ cy: 1040, look: [0, 0], open: 1.15, brow: -1, mouth: 'o' }); }
function colors(t) {
  bgRoom('#ff3fa4', '#5a1fb0'); face({ cx: 600, cy: 1080, look: [.6, -.2], open: .9, brow: -1, mouth: 'open' });
  g.save(); g.globalCompositeOperation = 'multiply'; const h = t * 2; g.fillStyle = lin(0, 0, W * (1 + Math.sin(h) * .3), H, ['#ff4fb0', '#b04cff', '#ff7a3c', '#5a6bff']); g.fillRect(0, 0, W, H); g.restore();
}
function history(t) {
  g.fillStyle = '#d9dde6'; g.fillRect(0, 0, W, H);
  g.save(); cam(seg(t, 13.17, 16.8), 1.12, 1.2, 520, 900, -.03);
  rr(40, 380, 1100, 1300, 18, '#f6f7fa'); txt('History', 110, 560, '900 64px Figtree', '#222'); txt('Today', 110, 625, '700 30px Figtree', '#999');
  const base = ['calculus for dummies pdf free', 'how long is 14 hours actually', 'tiktok'], ins = [[14.02, 'learn a whole semester in 9 hours'], [16.0, 'is my heart supposed to sound like that']];
  let rows = base.map((s, i) => ({ s, y: i, a: 1, hi: 0 }));
  for (const [ti, s] of ins) { if (t < ti - .15) continue; const k = eo(seg(t, ti - .15, ti + .15)); rows.forEach(r => { r.y += k; r.hi = 0; }); rows.unshift({ s, y: k - 1 + 1 - 1 + 0, a: k, hi: 1 }); rows[0].y = 0; }
  rows.forEach((r, i) => { const y = 720 + r.y * 100; if (r.hi) rr(90, y - 42, 1000, 84, 10, `rgba(253,239,196,${r.a})`); txt(['3:12 AM', '2:58 AM', '2:41 AM', '2:30 AM', '2:02 AM'][i], 110, y, '600 26px Figtree', '#aaa', 'left', r.a); txt(r.s, 290, y, '600 40px Figtree', '#3a3a3a', 'left', r.a); });
  g.restore();
}
function face3(t) { bgRoom('#2a3150', '#0f1324'); face({ cy: 1060, look: [0, .1], open: 1.1, brow: -1, mouth: 'open' }); }
function side(t) { bgRoom('#0b1128', '#05070f'); face({ cx: 640, cy: 900, R: 560, look: [-.6, .8], open: .45, light: 'phone', dark: .35 }); rr(80, 1500, 300, 160, 30, '#0b0e18'); glow(230, 1520, 260, 'rgba(110,160,255,A)', .5); }
function notes(t) {
  bgRoom('#1b2546', '#0c1226'); g.save(); cam(seg(t, 21.07, 22.33), 1, 1.07, 540, 900, .04);
  rr(190, 150, 700, 1560, 56, '#2a2d38'); rr(212, 172, 656, 1516, 44, '#fbfbfc');
  ell(300, 300, 38, 38, '#f5a3b8'); txt('Maya', 360, 300, '800 44px Figtree', '#222');
  rr(270, 400, 400, 74, 37, '#eceef2'); txt('sending u my notes', 300, 437, '600 32px Figtree', '#333');
  rr(270, 500, 480, 74, 16, '#eceef2'); rr(290, 515, 34, 44, 4, '#e44'); txt('FINALS NOTES.pdf · 1 page', 340, 537, '700 28px Figtree', '#555');
  rr(270, 620, 540, 560, 26, '#ffffff'); g.strokeStyle = '#dde0e6'; g.lineWidth = 4; g.beginPath(); g.roundRect(270, 620, 540, 560, 26); g.stroke();
  txt('good luck', 540, 860, '700 88px Comic', '#222', 'center'); txt(':)', 540, 980, '700 80px Comic', '#222', 'center');
  g.restore();
}
function face4(t) { bgRoom('#2a3150', '#0f1324'); face({ cy: 1060, look: [-.5, .5], open: .6, brow: 1, mouth: 'frown' }); }
function cans2(t) {
  bgRoom('#253058', '#0d1226'); rr(380, 640, 520, 330, 16, '#2b2e38'); rr(396, 656, 488, 298, 8, '#dfe6f5'); rr(0, 1180, W, 740, 0, '#1a1414');
  const k = eio(seg(t, 23.35, 23.95));
  can(330, 1500, 250, 560, -1.2 * k, '#1f5ad6', '#0d2a75'); can(560, 1480, 230, 520, -1.0 * seg(t, 23.5, 24.0), '#f08a24', '#a04a0a'); can(760, 1500, 230, 520, -.6 * k, '#3cc070', '#14663a');
  ell(lerp(1100, 860, k), 1300, 160, 120, '#d5d8e0');
}
function mom(t) {
  bgRoom('#3a2c48', '#1d1426'); const v = t < 25.1 ? Math.sin(t * 70) * 5 : 0;
  g.save(); g.translate(560 + v, 1000); g.rotate(-.6);
  rr(-260, -480, 520, 960, 50, '#14161f'); rr(-240, -460, 480, 920, 40, '#24335f');
  ell(0, -200, 70, 70, '#f3b6a0'); txt('Mom', 0, -60, '800 70px Figtree', '#fff', 'center'); txt('mobile', 0, 10, '600 32px Figtree', '#b8c2dc', 'center');
  ell(-130, 300, 60, 60, '#e5484d'); ell(130, 300, 60, 60, '#3fbf5f');
  g.restore();
  for (let i = 0; i < 3; i++) { const r = (t * 1.5 + i / 3) % 1; g.beginPath(); g.arc(560, 1000, 520 + 220 * r, 0, 7); g.strokeStyle = `rgba(255,255,255,${.25 * (1 - r)})`; g.lineWidth = 4; g.stroke(); }
}
function face5(t) { bgRoom('#2a3150', '#0f1324'); g.save(); cam(seg(t, 25.17, 27.63), 1, 1.06, 540, 1000); face({ cy: 1080, look: [.3, -.55], open: .48, mouth: 'flat' }); g.restore(); }
function hall(t) {
  g.fillStyle = '#a5abb6'; g.fillRect(0, 0, W, 1000); rr(640, 420, 360, 420, 6, '#eef3ff'); rr(660, 440, 150, 380, 4, '#ffffff'); rr(830, 440, 150, 380, 4, '#ffffff'); rr(330, 300, 420, 40, 6, '#f8fbff');
  g.fillStyle = lin(0, 1000, 0, H, ['#7a5640', '#5a3c2c']); g.fillRect(0, 1000, W, 920);
  for (let i = 0; i < 12; i++) ln([540 + (i - 6) * 40, 1000, 540 + (i - 6) * 260, H], 3, 'rgba(0,0,0,.15)');
  const cols = ['#e05a5a', '#5aa0e0', '#9a6ae0', '#5ac08a', '#e0b05a', '#7a7f8c'];
  for (let r = 0; r < 5; r++) { const s = .45 + r * .2, y = 1040 + r * r * 34 + r * 120;
    for (let c = 0; c < 4; c++) { const x = 540 + (c - 1.5) * 290 * s + (r % 2) * 20;
      rr(x - 100 * s, y - 40 * s, 200 * s, 26 * s, 4 * s, '#d8b98e'); rr(x - 90 * s, y - 14 * s, 10 * s, 90 * s, 2, '#555'); rr(x + 80 * s, y - 14 * s, 10 * s, 90 * s, 2, '#555');
      const bob = Math.sin(t * 4 + r + c) * 3 * s;
      rr(x - 44 * s, y - 120 * s + bob, 88 * s, 90 * s, 16 * s, cols[(r * 4 + c) % 6]); ell(x, y - 140 * s + bob, 34 * s, 32 * s, (r + c) % 3 ? '#f2c8a2' : '#b07a52'); ell(x, y - 160 * s + bob, 36 * s, 20 * s, ['#2b2433', '#6a3f22', '#d9b25a'][(r + c) % 3]);
    } }
}
function phoneOnDesk(t, x, y, s, rot) {
  g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s);
  rr(-95, -170, 190, 340, 28, '#14161f'); const k = ss(seg(t, LOCK, LOCK + .25));
  rr(-84, -159, 168, 318, 20, k > 0 ? `rgb(${Math.round(lerp(26, 60, k))},10,12)` : '#1a1d28');
  if (k > 0) { glow(0, 0, 220, 'rgba(196,25,25,A)', .5 * k); g.save(); g.globalAlpha = k; g.shadowColor = 'rgba(196,25,25,1)'; g.shadowBlur = 24; rr(-34, -10, 68, 56, 10, RED); g.beginPath(); g.arc(0, -10, 24, Math.PI, 0); g.strokeStyle = RED; g.lineWidth = 12; g.stroke(); g.restore(); }
  g.restore();
}
function paperSheet(head) {
  rr(0, 0, 900, 1250, 8, '#ecebe6'); for (let i = 0; i < 14; i++) ln([40, 300 + i * 70, 860, 300 + i * 70], 2, 'rgba(90,110,160,.18)');
  if (head) { txt('FINAL EXAM – CALC 101', 60, 90, '800 30px Figtree', '#333'); txt('1.  Explain what the professor', 60, 170, '800 46px Figtree', '#222'); txt('said in week 3.', 112, 228, '800 46px Figtree', '#222'); txt('(20 marks)', 840, 280, '600 24px Figtree', '#888', 'right'); }
}
function wood() { g.fillStyle = lin(0, 0, W, 0, ['#b48a5f', '#c99c6c', '#a97f55']); g.fillRect(0, 0, W, H); for (let i = 0; i < 9; i++) ln([0, 120 + i * 230, W, 140 + i * 230], 3, 'rgba(70,40,20,.25)'); }
function flip(t) {
  wood(); const k = eio(seg(t, 28.66, 28.95)), sy = Math.cos(k * Math.PI);
  g.save(); g.translate(560, 920); g.rotate(-.05); g.scale(.7, .7 * Math.max(.03, Math.abs(sy))); g.translate(-450, -625); paperSheet(sy < 0); g.restore();
  phoneOnDesk(t, 190, 1330, 1, -.25);
}
function paper(t) {
  wood(); g.save(); cam(seg(t, 29.57, 32.6), 1.18, 1.28, 420, 780, -.05); g.translate(90, 480); paperSheet(true); g.restore();
  phoneOnDesk(t, 120, 1420, .9, -.3);
}
function face6(t) { bgRoom('#3a2a22', '#140d0a'); face({ cy: 1080, look: [-.4, -.5], open: .62, brow: 1, mouth: 'flat', skin: '#c89272', dark: .15 }); }
function squeak(t) {
  wood(); const pan = eio(seg(t, 36.35, 36.75));
  g.save(); g.translate(0, -520 * pan); g.translate(540, 960); g.rotate(-.12); g.translate(-540, -960); g.translate(90, 380); paperSheet(true);
  const lines = [[35.08, 'Squeak', 60, 420], [35.4, 'squeak.', 330, 420], [35.96, 'Squeak.', 60, 530]];
  let px = 60, py = 420;
  for (const [ti, s, x, y] of lines) { const k = seg(t, ti - .05, ti + .3); if (k <= 0) continue; g.save(); g.font = '700 110px Caveat'; const w = g.measureText(s).width; g.beginPath(); g.rect(x - 10, y - 90, (w + 20) * k, 180); g.clip(); txt(s, x, y, '700 110px Caveat', '#2b3a8f'); g.restore(); if (k < 1) { px = x + w * k; py = y; } else { px = x + w; py = y; } }
  // the drawing: a chipmunk with a little hat (the professor)
  const d = seg(t, 36.68, 37.45), cx = 440, cy = 960;
  g.save(); g.strokeStyle = '#2b3a8f'; g.lineWidth = 9; g.lineCap = 'round'; g.setLineDash([2400 * d, 3000]);
  g.beginPath(); g.arc(cx, cy + 190, 150, 0, Math.PI * 2); g.moveTo(cx + 95, cy); g.arc(cx, cy, 95, 0, Math.PI * 2);
  g.moveTo(cx - 60, cy - 70); g.arc(cx - 70, cy - 80, 26, 0, Math.PI * 2); g.moveTo(cx + 96, cy - 80); g.arc(cx + 70, cy - 80, 26, 0, Math.PI * 2);
  g.moveTo(cx - 70, cy - 120); g.lineTo(cx + 70, cy - 120); g.rect(cx - 45, cy - 230, 90, 110); g.moveTo(cx - 10, cy + 20); g.lineTo(cx + 10, cy + 20); g.lineTo(cx, cy + 40); g.closePath();
  g.stroke(); g.restore();
  if (d > 0) { ell(cx - 32, cy - 10, 9, 9, '#2b3a8f'); ell(cx + 32, cy - 10, 9, 9, '#2b3a8f'); txt('(the professor)', 640, 1220, '700 64px Caveat', '#2b3a8f', 'left', ss(seg(t, 37.2, 37.45))); }
  if (t > 36.6) { px = cx + 120 * Math.cos(d * 12); py = cy + 120 * Math.sin(d * 12); }
  g.restore();
  const hy = py - 520 * pan + 380 - 110 * 0;
  ell(px + 170, hy + 120, 120, 90, '#c7cad3'); ln([px + 20, hy + 30, px + 130, hy + 110], 16, '#2a2a30');
}
function handin(t) {
  g.fillStyle = '#bfc3c9'; g.fillRect(0, 0, W, H); rr(700, 260, 420, 700, 6, '#f4f5f7');
  g.save(); g.translate(900, 600); g.rotate(-.3); txt('FINAL EXAM', 0, -200, '900 64px Figtree', '#c33', 'center'); txt('NO TALKING', 0, -110, '900 54px Figtree', '#c33', 'center'); txt('9:30', 0, -20, '800 54px Figtree', '#333', 'center'); g.restore();
  g.fillStyle = lin(0, 1300, 0, H, ['#6b4a35', '#4a3224']); g.fillRect(0, 1300, W, 620);
  rr(330, 1050, 420, 460, 10, '#7a4a2c'); rr(330, 1050, 420, 40, 8, '#8f5a38'); rr(470, 1060, 140, 14, 6, '#2a1a10');
  rr(760, 760, 330, 760, 110, '#6b4a2e'); ell(925, 700, 120, 115, '#b07a52'); ell(925, 650, 150, 100, '#5a3a22'); ln([830, 900, 720, 1100], 70, '#6b4a2e');
  const k = eio(seg(t, 37.85, 38.3)), x = lerp(-80, 170, k);
  rr(x - 110, 820, 220, 420, 70, HOOD); ell(x, 730, 95, 92, SKIN); ell(x, 690, 100, 60, HAIR); rr(x - 90, 1220, 80, 280, 20, '#2e3550'); rr(x + 10, 1220, 80, 280, 20, '#2e3550');
  const p = eio(seg(t, 38.2, 38.6)); ln([x + 80, 900, lerp(x + 230, 540, p), lerp(950, 1040, p)], 56, HOOD);
  g.save(); g.translate(lerp(x + 250, 540, p), lerp(930, 1035, p)); g.rotate(lerp(-.3, 0, p)); rr(-80, -14, 160, 20, 3, '#f2f1ec'); g.restore();
}

const SHOT = { town, room, sign, face1, feed, clock9: t => clock(t, 6.3, 7.27, '09:00'), laptop, lecture, cans, face2, colors, history, face3, clock3: t => clock(t, 17.73, 18.5, '03:00'), side, notes, face4, cans2, mom, face5, hall, flip, paper, face6, squeak, handin };

// one word at a time, as in the reel
function caption(t) {
  let w = null; for (let i = 0; i < WORDS.length; i++) { const nx = WORDS[i + 1] ? WORDS[i + 1][0] : 1e9; if (t >= WORDS[i][0] - .02 && t < Math.min(nx, WORDS[i][1] + .45)) { w = WORDS[i]; break; } }
  if (!w) return;
  g.save(); g.font = '800 70px Figtree'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round';
  g.lineWidth = 12; g.strokeStyle = 'rgba(0,0,0,.85)'; g.strokeText(w[2], 540, 1296); g.fillStyle = '#fff'; g.fillText(w[2], 540, 1296); g.restore();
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

const NOCAP = new URLSearchParams(location.search).has('nocap');   // a clean frame for the cover
window.DUR = DUR;
window.render = t => {
  g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; noGlow(); g.letterSpacing = '0px'; g.globalCompositeOperation = 'source-over';
  if (t >= T.card) { endCard(t); return; }
  const s = SH.find(s => t >= s[1] && t < s[2]) || SH[SH.length - 1];
  g.save(); SHOT[s[0]](t); g.restore();
  if (!NOCAP) caption(t);
  g.save(); g.shadowColor = 'rgba(0,0,0,.6)'; g.shadowBlur = 8; txt('welock.in', 64, 236, 'italic 400 40px Crimson', 'rgba(255,255,255,.7)'); g.restore();
};
window.TEXTS = t => {
  // the captions are the voice's (one word at a time): readcheck.mjs is told only the call to action
  const out = [];
  if (t >= T.logo + .2) out.push({ id: 'cta', text: CTA, x0: 100, y0: CTA_Y - 70, x1: 980, y1: CTA_Y + 20 });
  return out;
};
window.EV = ST.EVENTS.slice().sort((a, b) => a.t - b.t);

await Promise.all(['800 70px Figtree', '900 210px Figtree', '700 88px Comic', '700 110px Caveat', '800 66px Figtree', 'italic 400 40px Crimson'].map(f => document.fonts.load(f)));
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
