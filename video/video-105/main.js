// video-105 « Pas au même endroit » — page contract (render(t), DUR, READY, EV, TEXTS) for the lemo-opuscar render tools.
// Pure function of t, drawn in 2D: the reference reel's three parts (an axe thrown and stuck, in a 16:9 band with small
// captions; big white words on black; a montage of the year cut on the music), recomposed for 9:16. Ours: the year is a
// student's year that moves on, and the locked phone (red padlock) comes back in it.
import * as ST from './story.js';
import { seg, ss, eo, eio, clamp, lerp, hash } from '/core/lib.js';
const { SHOT, FY, FH, CAPS, BIG, CUTS, ORDER, LOCK, T, DUR } = ST;

const W = 1080, H = 1920;
const cv = document.getElementById('c'); cv.width = W; cv.height = H;
cv.style.width = (innerWidth || W) + 'px'; cv.style.height = (innerHeight || H) + 'px';
const g = cv.getContext('2d');
const RED = '#C41919', CREAM = '#F5F0E8', LOGO_BG = '#F9EBDE', CTA = 'Download now';
let logo, badge;
function noGlow() { g.shadowBlur = 0; g.shadowColor = 'rgba(0,0,0,0)'; g.shadowOffsetY = 0; }
function ln(pts, w, c) { g.beginPath(); g.moveTo(pts[0], pts[1]); for (let i = 2; i < pts.length; i += 2) g.lineTo(pts[i], pts[i + 1]); g.strokeStyle = c; g.lineWidth = w; g.lineCap = 'round'; g.lineJoin = 'round'; g.stroke(); }
function rr(x, y, w, h, r, fill, stroke, lw = 3) { g.beginPath(); g.roundRect(x, y, w, h, r); if (fill) { g.fillStyle = fill; g.fill(); } if (stroke) { g.strokeStyle = stroke; g.lineWidth = lw; g.stroke(); } }
function ell(x, y, rx, ry, rot, fill) { g.beginPath(); g.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2); g.fillStyle = fill; g.fill(); }
function lin(x0, y0, x1, y1, stops) { const gr = g.createLinearGradient(x0, y0, x1, y1); stops.forEach((c, i) => gr.addColorStop(i / (stops.length - 1), c)); return gr; }
function glow(x, y, r, col, a) { const gr = g.createRadialGradient(x, y, 1, x, y, r); gr.addColorStop(0, col.replace('A', a)); gr.addColorStop(1, col.replace('A', 0)); g.fillStyle = gr; g.fillRect(x - r, y - r, 2 * r, 2 * r); }
function poly(pts, fill) { g.beginPath(); for (let i = 0; i < pts.length; i += 2) i ? g.lineTo(pts[i], pts[i + 1]) : g.moveTo(pts[0], pts[1]); g.closePath(); g.fillStyle = fill; g.fill(); }
function padlock(x, y, s, a = 1) { g.save(); g.globalAlpha = a; g.shadowColor = 'rgba(196,25,25,.95)'; g.shadowBlur = 30 * s; g.fillStyle = RED; g.fillRect(x - 30 * s, y - 4 * s, 60 * s, 48 * s); g.strokeStyle = RED; g.lineWidth = 10 * s; g.beginPath(); g.arc(x, y - 4 * s, 20 * s, Math.PI, 0); g.stroke(); noGlow(); g.restore(); }
function clock(left) { return `${Math.floor(left / 3600)}:${String(Math.floor(left / 60) % 60).padStart(2, '0')}:${String(Math.floor(left % 60)).padStart(2, '0')}`; }

// ———————————————————— part 1: the axe (in the band, local pixels 1080 × 608) ————————————————————
function sky(dy = 0) {
  g.fillStyle = lin(0, 0, 0, FH, ['#2f6fd6', '#5d9aeb', '#86b8f2']); g.fillRect(0, 0, W, FH);
  g.strokeStyle = 'rgba(255,255,255,.22)'; g.lineWidth = 2;
  for (let x = 0; x <= W; x += 72) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, FH); g.stroke(); }
  for (let y = (dy % 72 + 72) % 72; y <= FH; y += 72) { g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); }
}
function axe(x, y, s, rot) {
  g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s);
  rr(-12, -150, 24, 300, 10, '#7a4a26'); rr(-12, -150, 10, 300, 6, '#8f5a30');
  poly([-14, -150, 70, -190, 96, -120, 70, -60, -14, -100], '#9aa3ad'); poly([70, -190, 96, -120, 70, -60, 84, -120], '#cfd6dd');
  g.restore();
}
function target(x, y, r) {
  ell(x, y + r * .1, r, r, 0, '#8a5a2e'); ell(x, y, r, r, 0, '#b07a42');
  [['#e8dcc2', .82], ['#e0663a', .62], ['#e8dcc2', .44], ['#f2c14c', .26]].forEach(([c, k]) => ell(x, y, r * k, r * k, 0, c));
  for (let i = 0; i < 8; i++) { const a = i * .78; ln([x + Math.cos(a) * r * .9, y + Math.sin(a) * r * .9, x + Math.cos(a) * r, y + Math.sin(a) * r], 3, 'rgba(70,40,20,.4)'); }
}
function thrower(x, y, arm) {   // low-poly: blue shirt, cap, from behind; arm angle in radians
  poly([x - 70, y + 200, x - 60, y + 40, x + 60, y + 40, x + 74, y + 200], '#4d8fcf');
  poly([x - 60, y + 40, x - 20, y + 20, x + 20, y + 20, x + 60, y + 40, x, y + 70], '#3d7cba');
  ell(x, y - 12, 44, 48, 0, '#e2b08a'); poly([x - 48, y - 20, x - 40, y - 60, x + 40, y - 60, x + 50, y - 20], '#8cc4ec'); rr(x - 8, y - 22, 80, 14, 6, '#7ab4e0');
  const sx = x + 50, sy = y + 50, ex = sx + Math.cos(arm) * 120, ey = sy + Math.sin(arm) * 120;
  ln([sx, sy, ex, ey], 34, '#4d8fcf'); ell(ex, ey, 22, 22, 0, '#e2b08a');
  return [ex, ey];
}
function axePart(t) {
  if (t < SHOT.throw[1]) {
    sky(); ell(540, 560, 700, 90, 0, '#6aa35a');
    target(840, 300, 170);
    const u = seg(t, 0, .9), arm = lerp(-2.6, -.4, eio(u));
    const [hx, hy] = thrower(250, 330, arm);
    if (t < .82) axe(hx, hy, .9, arm + 1.6);
    else axe(lerp(hx, 700, seg(t, .82, 1)), lerp(hy, 260, seg(t, .82, 1)), .9, arm + 1.6 + seg(t, .82, 1) * 4);
  } else if (t < SHOT.fly[1]) {
    const u = seg(t, SHOT.fly[0], SHOT.fly[1]); sky(u * 300);
    if (u > .6) { const k = eo(seg(u, .6, 1)); ell(lerp(1400, 980, k), 560, 420, 300, 0, '#b07a42'); }
    axe(lerp(260, 640, u), lerp(360, 300, u), 1.6, -1.2 + u * 7.5);
  } else if (t < SHOT.stuck[1]) {
    const u = t - SHOT.stuck[0], wob = Math.sin(u * 40) * Math.exp(-u * 5) * .06;
    sky(); g.save(); g.translate(560, 470); g.rotate(-.35);
    rr(-760, -40, 1500, 420, 30, '#9a6a3a'); for (let i = 0; i < 9; i++) ln([-740, -10 + i * 40, 720, -16 + i * 40 + Math.sin(i) * 8], 3, 'rgba(70,40,20,.35)');
    rr(-760, -40, 1500, 30, 14, '#b88450');
    g.restore();
    axe(500, 300, 2.0, -1.0 + wob);
  } else {
    const u = eio(seg(t, SHOT.sky[0], SHOT.sky[1])); sky(-u * 200);
    g.save(); g.translate(0, lerp(260, 0, u)); thrower(540, 520, -1.57); g.restore();
  }
}
function caption(t) {
  const c = [...CAPS].reverse().find(c => t >= c[0]); if (!c || NOCAP) return;
  g.save(); g.font = '700 58px Figtree'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round';
  g.strokeStyle = 'rgba(0,0,0,.85)'; g.lineWidth = 10; g.strokeText(c[1], 540, FY + FH - 64); g.fillStyle = '#fff'; g.fillText(c[1], 540, FY + FH - 64); g.restore();
}

// ———————————————————— part 2: the big words ————————————————————
function bigWords(t) {
  g.fillStyle = '#000'; g.fillRect(0, 0, W, H);
  const S = BIG.find(s => t >= s.a && t < s.b); if (!S || NOCAP) return;
  const lines = [];
  for (const [a, s, l] of S.w) if (t >= a) lines[l] = (lines[l] ? lines[l] + ' ' : '') + s;
  const n = Math.max(...S.w.map(w => w[2])) + 1;
  lines.forEach((s, i) => { if (!s) return;
    g.save(); g.font = '900 168px Figtree'; g.textAlign = 'center'; g.textBaseline = 'middle';
    while (g.measureText(s).width > 900) g.font = `900 ${parseInt(g.font) - 6}px Figtree`;
    g.shadowColor = 'rgba(255,255,255,.55)'; g.shadowBlur = 26; g.lineJoin = 'round'; g.strokeStyle = '#111'; g.lineWidth = 10;
    const y = 900 + (i - (n - 1) / 2) * 176; g.strokeText(s, 540, y); g.fillStyle = '#fff'; g.fillText(s, 540, y); g.restore(); });
}

// ———————————————————— part 3: the year, one photo per cut (drawn 1080 × 1920) ————————————————————
const P = {
  sunrise(v) { g.fillStyle = lin(0, 0, 0, H, v ? ['#2b3a6b', '#e0855a', '#f4c48a'] : ['#5b6fa8', '#f0a37a', '#f7d9a8']); g.fillRect(0, 0, W, H); glow(540, 1150, 500, 'rgba(255,230,170,A)', .8); ell(540, 1150, 90, 90, 0, '#fff1d0');
    for (let i = 0; i < 14; i++) { const w = 60 + 50 * hash(i + v * 9), h = 200 + 420 * hash(i + 3 + v); g.fillStyle = '#20223a'; g.fillRect(i * 80 - 20, 1500 - h, w, h + 420); } },
  plane(v) { g.fillStyle = '#d9d6cf'; g.fillRect(0, 0, W, H); g.save(); g.beginPath(); g.roundRect(240, 520, 600, 860, 300); g.clip();
    g.fillStyle = lin(0, 520, 0, 1380, v ? ['#f6b68a', '#f9d8b5', '#c9d7ea'] : ['#7fb0e8', '#cfe2f6', '#eef4fa']); g.fillRect(240, 520, 600, 860);
    for (let i = 0; i < 7; i++) ell(260 + 90 * i, 1180 + 40 * hash(i + v), 150, 60, 0, 'rgba(255,255,255,.9)'); g.restore();
    rr(240, 520, 600, 860, 300, null, '#b9b5ad', 26); rr(270, 550, 540, 800, 270, null, 'rgba(0,0,0,.12)', 6); },
  desk(v, t) { g.fillStyle = lin(0, 0, 0, H, ['#1b2235', '#2a2f44']); g.fillRect(0, 0, W, H); glow(380, 700, 700, 'rgba(255,214,150,A)', .55);
    ln([220, 500, 380, 640], 14, '#c9c4bb'); poly([300, 440, 470, 520, 430, 600, 260, 520], '#e6e1d8');
    poly([0, 1180, W, 1100, W, H, 0, H], '#8a6a4a'); poly([160, 1250, 640, 1200, 700, 1460, 200, 1520], '#f3efe6'); ln([420, 1228, 450, 1490], 3, 'rgba(0,0,0,.15)');
    for (let i = 0; i < 5; i++) ln([230, 1290 + i * 40, 400, 1280 + i * 40], 3, 'rgba(60,80,120,.35)');
    ell(840, 1240, 70, 40, 0, '#e9e4da'); ell(840, 1228, 56, 26, 0, '#5a3a22');
    g.save(); g.translate(780, 1480); g.rotate(-.15); rr(-90, -170, 180, 340, 26, '#0c0c0e'); rr(-80, -160, 160, 320, 20, '#2b0707');
    const k = v === 0 ? ss(seg(t, LOCK, LOCK + .1)) : 1; if (k > 0) { padlock(0, -40, 1, k); g.font = '800 40px Figtree'; g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(clock(7200 - 900 * v - (t - LOCK)), 0, 70); } g.restore(); },
  lockscreen(v, t) { g.fillStyle = lin(0, 0, 0, H, v ? ['#2a2a2e', '#4a4a50'] : ['#c9c2b6', '#a89f92']); g.fillRect(0, 0, W, H);
    ell(560, 1500, 260, 200, -.3, '#d9a47e'); rr(340, 420, 400, 820, 60, '#0b0b0d'); rr(356, 436, 368, 788, 48, '#2a0606');
    padlock(540, 700, 2.2); g.font = '800 92px Figtree'; g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(clock(v ? 3000 : 5400 - (t - 9)), 540, 960);
    g.font = '600 44px Figtree'; g.fillStyle = 'rgba(255,255,255,.7)'; g.fillText('locked in', 540, 1050); ell(330, 1100, 70, 120, -.4, '#d9a47e'); },
  booth(v) { g.fillStyle = v ? '#f2c6d3' : '#b9dccb'; g.fillRect(0, 0, W, H); rr(140, 300, 800, 1320, 20, '#fbf7f0');
    for (let i = 0; i < 3; i++) { const cx = 300 + i * 240, cy = 900 + (i - 1) * 40 * (v ? -1 : 1), sk = ['#e9bb98', '#b98260', '#7a4b33'][(i + v) % 3];
      ell(cx, cy - 60, 120, 130, 0, ['#2a1d17', '#4a3020', '#161210'][i]); ell(cx, cy, 95, 110, 0, sk); ln([cx - 40, cy - 10, cx - 15, cy - 10], 6, '#2a1a12'); ln([cx + 15, cy - 10, cx + 40, cy - 10], 6, '#2a1a12');
      g.beginPath(); g.arc(cx, cy + 35, 32, .2, Math.PI - .2); g.strokeStyle = '#7a2a2a'; g.lineWidth = 6; g.stroke(); ell(cx, cy + 300, 150, 140, 0, ['#f2f2f2', '#2f4f7a', '#d9c3a2'][i]); } },
  concert(v) { g.fillStyle = '#0d0a1a'; g.fillRect(0, 0, W, H); for (let i = 0; i < 5; i++) { g.save(); g.globalAlpha = .35; poly([540 + (i - 2) * 60, 300, 540 + (i - 2) * 300 - 120, 1500, 540 + (i - 2) * 300 + 120, 1500], v ? '#5aa0ff' : '#b07cff'); g.restore(); }
    rr(160, 700, 760, 260, 10, '#1d1830'); glow(540, 830, 400, v ? 'rgba(90,160,255,A)' : 'rgba(176,124,255,A)', .6);
    for (let i = 0; i < 16; i++) { const x = 40 + i * 68 + 20 * hash(i), y = 1450 + 60 * hash(i + 4); ell(x, y, 46, 54, 0, '#06050c'); ell(x, y + 260, 90, 220, 0, '#06050c'); if (hash(i + 7) > .6) { rr(x - 20, y - 190, 44, 80, 8, '#0b0b0d'); rr(x - 16, y - 186, 36, 72, 6, 'rgba(200,220,255,.8)'); } } },
  sunsea(v) { g.fillStyle = lin(0, 0, 0, 1000, v ? ['#3a3f78', '#e3876a', '#f6c27a'] : ['#7ba0d6', '#f2a97c', '#fbd9a0']); g.fillRect(0, 0, W, 1000); ell(540, 1000, 120, 120, 0, '#fff0c8');
    g.fillStyle = lin(0, 1000, 0, H, ['#3c5a86', '#1c2c48']); g.fillRect(0, 1000, W, 920); for (let i = 0; i < 14; i++) ln([540 - 100 + 30 * hash(i), 1030 + i * 40, 540 + 60 + 50 * hash(i + 3), 1030 + i * 40], 6, 'rgba(255,220,160,.5)'); },
  river(v) { g.fillStyle = lin(0, 0, 0, 900, ['#9cc3ea', '#dbe9f6']); g.fillRect(0, 0, W, 900); for (let i = 0; i < 9; i++) { const h = 260 + 200 * hash(i + v * 5); g.fillStyle = ['#d8cfc0', '#c9bda9', '#e6dccb'][i % 3]; g.fillRect(i * 124, 900 - h, 120, h); for (let r = 0; r < 4; r++) g.fillStyle = '#7a8aa0', g.fillRect(i * 124 + 20, 900 - h + 40 + r * 60, 80, 24); }
    g.fillStyle = '#4f6f8a'; g.fillRect(0, 900, W, 1020); g.fillStyle = '#c8bba6'; g.beginPath(); g.moveTo(0, 1080); for (let x = 0; x <= W; x += 270) g.quadraticCurveTo(x + 135, 960, x + 270, 1080); g.lineTo(W, 1140); g.lineTo(0, 1140); g.fill(); },
  mountain(v) { g.fillStyle = lin(0, 0, 0, 1000, ['#7aa6d6', '#c9dcef']); g.fillRect(0, 0, W, 1100); poly([0, 1000, 300, 640, 520, 760, 760, 560, 1080, 900, 1080, 1100, 0, 1100], v ? '#6a7a8a' : '#5f7184'); poly([660, 650, 760, 560, 860, 660, 800, 640, 740, 680], '#eef2f6');
    g.fillStyle = lin(0, 1100, 0, H, ['#3f6f9a', '#23476a']); g.fillRect(0, 1100, W, 820); },
  library(v) { g.fillStyle = '#6a4a32'; g.fillRect(0, 0, W, H); for (let r = 0; r < 6; r++) { g.fillStyle = '#4a3222'; g.fillRect(0, 160 + r * 230, W, 22); let x = 20; for (let i = 0; x < W; i++) { const w = 26 + 28 * hash(i + r * 31 + v), h = 150 + 50 * hash(i + r * 7);
      g.fillStyle = ['#8a3a2a', '#2f4f6a', '#c9a46a', '#3f6a4a', '#d9cfb8', '#6a4a7a'][(i + r) % 6]; g.fillRect(x, 182 + r * 230 + (208 - h), w, h); x += w + 3; } }
    glow(540, 1500, 600, 'rgba(255,220,160,A)', .4); poly([0, 1500, W, 1460, W, H, 0, H], '#a87a52'); rr(300, 1420, 420, 260, 14, '#d9d6cf'); rr(320, 1440, 380, 210, 8, '#3a4a5a'); },
  grade(v) { g.fillStyle = '#c7b89f'; g.fillRect(0, 0, W, H); g.save(); g.translate(540, 960); g.rotate(v ? .06 : -.05); rr(-380, -560, 760, 1100, 6, '#fbfaf5');
    g.font = '700 56px Figtree'; g.fillStyle = '#333'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillText(v ? 'Statistics · final' : 'Calculus II · final', -320, -460);
    for (let i = 0; i < 12; i++) ln([-320, -360 + i * 62, 300 - 160 * hash(i + v), -360 + i * 62], 5, 'rgba(60,60,80,.25)');
    g.beginPath(); g.arc(200, -300, 110, 0, Math.PI * 2); g.strokeStyle = '#2f8a57'; g.lineWidth = 10; g.stroke(); g.font = '800 120px Figtree'; g.fillStyle = '#2f8a57'; g.textAlign = 'center'; g.fillText(v ? 'A' : 'A−', 200, -292); g.restore(); },
  fireworks(v) { g.fillStyle = lin(0, 0, 0, H, ['#070a1c', '#141a36']); g.fillRect(0, 0, W, H);
    for (let k = 0; k < 3; k++) { const x = 250 + 300 * k + 80 * hash(k + v), y = 520 + 260 * hash(k + 5 + v), c = ['#ffd27a', '#9fd0ff', '#ffb0d0'][(k + v) % 3]; glow(x, y, 260, 'rgba(255,240,200,A)', .25);
      for (let i = 0; i < 26; i++) { const a = i / 26 * 6.283, r = 180 + 40 * hash(i + k); ln([x + Math.cos(a) * r * .3, y + Math.sin(a) * r * .3, x + Math.cos(a) * r, y + Math.sin(a) * r], 4, c); } }
    for (let i = 0; i < 12; i++) { const h = 200 + 260 * hash(i + 2); g.fillStyle = '#05060f'; g.fillRect(i * 92, H - h - 200, 90, h + 200); for (let j = 0; j < 6; j++) if (hash(i * 7 + j) > .5) { g.fillStyle = 'rgba(255,214,140,.8)'; g.fillRect(i * 92 + 20 + (j % 2) * 34, H - h - 160 + Math.floor(j / 2) * 60, 18, 26); } } },
  cafe(v) { g.fillStyle = v ? '#8a6a52' : '#b49274'; g.fillRect(0, 0, W, H); for (let i = 0; i < 12; i++) ln([0, 120 + i * 160, W, 100 + i * 160], 3, 'rgba(0,0,0,.08)');
    rr(160, 520, 620, 420, 20, '#c9c9cc'); rr(180, 540, 580, 380, 12, '#2d3a4a'); for (let i = 0; i < 5; i++) ln([220, 600 + i * 50, 600 - 80 * hash(i + v), 600 + i * 50], 8, 'rgba(200,220,255,.35)'); rr(140, 940, 660, 260, 18, '#b9b9bd');
    ell(800, 1400, 130, 130, 0, '#f4f2ee'); ell(800, 1400, 96, 96, 0, '#5a3522'); ell(800, 1400, 40, 30, 0, 'rgba(240,220,200,.7)'); poly([300, 1460, 520, 1380, 580, 1500, 360, 1560], '#e3b066'); },
  run(v) { g.fillStyle = lin(0, 0, 0, 1000, v ? ['#f2c08a', '#f9e3c4'] : ['#a7c4e6', '#f2dcc0']); g.fillRect(0, 0, W, 1000); poly([0, 1000, W, 1000, W, H, 0, H], '#8a8a86'); poly([470, 1000, 610, 1000, 1000, H, 80, H], '#5f5f60');
    for (let i = 0; i < 5; i++) { const y = 1080 + i * 180; ln([540, y, 540, y + 80 + i * 20], 10 + i * 4, '#e9e4d8'); }
    for (const [x, r] of [[380, -.2], [700, .25]]) { g.save(); g.translate(x, 1660); g.rotate(r); rr(-90, -40, 180, 90, 40, v ? '#e8e8ec' : '#2f3a4a'); rr(-90, 30, 190, 24, 12, '#f4f4f4'); g.restore(); } },
  flowers(v) { g.fillStyle = '#3a4a3a'; g.fillRect(0, 0, W, H); for (let i = 0; i < 90; i++) { const x = 40 + (i % 10) * 104 + 30 * hash(i), y = 640 + Math.floor(i / 10) * 70 + 30 * hash(i + 3);
      ell(x, y, 34, 30, 0, ['#f2b5c8', '#f7e3a0', '#f4f2ee', '#e8a07a', '#c9a8e8', '#f0c4a0'][(i + v) % 6]); ell(x, y, 10, 10, 0, 'rgba(0,0,0,.15)'); }
    for (let i = 0; i < 4; i++) rr(60 + i * 250, 1300, 210, 300, 10, '#7a8a8a'); },
  train(v) { g.fillStyle = '#d6d2ca'; g.fillRect(0, 0, W, H); rr(120, 560, 840, 760, 40, '#7fae6a'); g.save(); g.beginPath(); g.roundRect(120, 560, 840, 760, 40); g.clip();
    g.fillStyle = lin(0, 560, 0, 900, ['#9cc6ec', '#dfeaf2']); g.fillRect(120, 560, 840, 340); poly([120, 980, 400, 840, 700, 940, 960, 860, 960, 1320, 120, 1320], '#6f9e5a'); poly([120, 1100, 500, 1000, 960, 1080, 960, 1320, 120, 1320], '#5d8a4a');
    for (let i = 0; i < 6; i++) ln([120, 1180 + i * 22, 960, 1180 + i * 22], 3, 'rgba(255,255,255,.25)'); g.restore(); rr(120, 560, 840, 760, 40, null, '#9a958c', 24); },
  calendar(v) { g.fillStyle = '#e9e4da'; g.fillRect(0, 0, W, H); rr(140, 360, 800, 1100, 16, '#fbfaf6'); rr(140, 360, 800, 160, 16, '#3a3a40');
    g.font = '800 70px Figtree'; g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(v ? 'NOVEMBER' : 'MARCH', 540, 440);
    for (let i = 0; i < 35; i++) { const x = 190 + (i % 7) * 102, y = 590 + Math.floor(i / 7) * 160, on = i < (v ? 33 : 22); rr(x, y, 92, 130, 8, null, 'rgba(0,0,0,.12)', 2);
      if (on) { ln([x + 22, y + 70, x + 42, y + 92, x + 72, y + 44], 8, '#2f8a57'); } } },
  gym(v) { g.fillStyle = '#2a2b2e'; g.fillRect(0, 0, W, H); for (let r = 0; r < 3; r++) { rr(60, 560 + r * 360, 960, 30, 8, '#5a5b60'); for (let i = 0; i < 5; i++) { const x = 150 + i * 190; rr(x - 70, 470 + r * 360, 30, 110, 8, '#111'); rr(x + 40, 470 + r * 360, 30, 110, 8, '#111'); rr(x - 50, 515 + r * 360, 110, 20, 6, '#888'); } } glow(540, 300, 700, 'rgba(255,255,255,A)', .15); },
  grad(v) { g.fillStyle = lin(0, 0, 0, H, ['#5d93d8', '#bcd6f0']); g.fillRect(0, 0, W, H); for (let i = 0; i < 6; i++) { const x = 160 + 160 * i + 40 * hash(i), y = 500 + 600 * hash(i + 2), r = hash(i + 4) * 2;
      g.save(); g.translate(x, y); g.rotate(r); poly([-90, 0, 0, -45, 90, 0, 0, 45], '#16161a'); rr(-40, 0, 80, 40, 6, '#16161a'); ln([0, 0, 70, 60], 5, '#e9c46a'); g.restore(); } },
  keys(v) { g.fillStyle = '#d7d1c4'; g.fillRect(0, 0, W, H); rr(300, 200, 520, 1500, 10, '#6a4a3a'); ell(740, 960, 26, 26, 0, '#c9a66a'); rr(330, 230, 460, 680, 6, null, 'rgba(0,0,0,.2)', 6); rr(330, 1000, 460, 680, 6, null, 'rgba(0,0,0,.2)', 6);
    ell(520, 1300, 170, 130, -.3, '#d9a47e'); g.beginPath(); g.arc(560, 1150, 40, 0, 6.283); g.strokeStyle = '#c0c0c4'; g.lineWidth = 12; g.stroke(); rr(560, 1150, 160, 34, 10, '#c9a66a'); rr(600, 1180, 120, 30, 8, '#b8b8bc'); },
};
function montage(t) {
  let i = 0; for (let k = 0; k < CUTS.length; k++) if (t >= CUTS[k]) i = k;
  const [kind, v, small] = ORDER[i], u = seg(t, CUTS[i], i + 1 < CUTS.length ? CUTS[i + 1] : T.card), z = 1.02 + .03 * u;
  g.fillStyle = '#000'; g.fillRect(0, 0, W, H);
  g.save();
  if (small) { g.beginPath(); g.rect(0, FY, W, FH); g.clip(); g.translate(540, 960); g.scale(.62 * z, .62 * z); g.translate(-540, -960); }
  else { g.translate(540, 960); g.scale(z, z); g.translate(-540, -960); }
  P[kind](v, t);
  g.restore();
}

// the end card (client, 08/12): the real logo on its cream rounded square, « Download now », Apple's badge
const ICO = { cx: 540, cy: 690, s: 320, r: .22 }, CTA_Y = 1000, BADGE = { w: 440, y: 1062 };
function endCard(t) {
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
window.DUR = DUR;
window.render = t => {
  g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; noGlow();
  if (t >= T.card) { endCard(t); return; }
  if (t < SHOT.words[0]) {
    g.fillStyle = '#000'; g.fillRect(0, 0, W, H);
    g.save(); g.beginPath(); g.rect(0, FY, W, FH); g.clip(); g.translate(0, FY); axePart(t); g.restore();
    caption(t);
  } else if (t < SHOT.words[1]) bigWords(t);
  else montage(t);
  g.font = 'italic 400 40px Crimson'; g.fillStyle = 'rgba(255,255,255,.6)'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillText('welock.in', 64, 236);
};
window.TEXTS = t => {
  // the captions are the voice's (each holds while its words are said): readcheck.mjs is told only the call to action
  const out = [];
  if (t >= T.logo + .2) out.push({ id: 'cta', text: CTA, x0: 100, y0: CTA_Y - 70, x1: 980, y1: CTA_Y + 20 });
  return out;
};
window.EV = ST.EVENTS.slice().sort((a, b) => a.t - b.t);

await Promise.all(['900 168px Figtree', '700 58px Figtree', '800 92px Figtree', '600 44px Figtree', '800 66px Figtree', 'italic 400 40px Crimson'].map(f => document.fonts.load(f)));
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
