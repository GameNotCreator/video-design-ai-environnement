// video-112 « HUSS College » — page contract (render(t), DUR, READY, EV, TEXTS) for the lemo-opuscar render tools.
// Pure function of t, drawn in 2D: the reference reel's shots (two best friends who scroll every night; the night before
// the exam « I haven't even opened the book »; in the exam hall the friend asks for an extra sheet: he was writing notes
// with his other hand; results day: him topper, me failed; three months later I'm still standing outside the hall).
// Boxy characters drawn in code, its one-word captions, the reel's own voice. Ours: « Processing. » — he finally
// locks his phone (red padlock), then the WeLockIn end card.
import * as ST from './story.js';
import { seg, ss, eo, eio, clamp, lerp, hash } from '/core/lib.js';
const { SH, WORDS, LOCK, T, DUR } = ST;

const W = 1080, H = 1920;
const cv = document.getElementById('c'); cv.width = W; cv.height = H;
cv.style.width = (innerWidth || W) + 'px'; cv.style.height = (innerHeight || H) + 'px';
const g = cv.getContext('2d');
const RED = '#C41919', CREAM = '#F5F0E8', LOGO_BG = '#F9EBDE', CTA = 'Download now';
// the narrator (Rohan) and his best friend (Aarav)
const NAR = { skin: '#E9B48A', hair: '#6B4026', top: '#2E8A8F' };
const FRI = { skin: '#B98259', hair: '#1F1A1A', top: '#C23A40' };
let logo, badge;
const noGlow = () => { g.shadowBlur = 0; g.shadowColor = 'rgba(0,0,0,0)'; g.shadowOffsetY = 0; };
function glow(x, y, r, col, a) { const gr = g.createRadialGradient(x, y, 1, x, y, r); gr.addColorStop(0, col.replace('A', a)); gr.addColorStop(1, col.replace('A', 0)); g.fillStyle = gr; g.fillRect(x - r, y - r, 2 * r, 2 * r); }
function lin(x0, y0, x1, y1, st) { const gr = g.createLinearGradient(x0, y0, x1, y1); st.forEach((c, i) => gr.addColorStop(i / (st.length - 1), c)); return gr; }
function rr(x, y, w, h, r, f) { g.beginPath(); g.roundRect(x, y, w, h, r); g.fillStyle = f; g.fill(); }
function ell(x, y, rx, ry, f, rot = 0) { g.beginPath(); g.ellipse(x, y, Math.max(.01, rx), Math.max(.01, ry), rot, 0, Math.PI * 2); g.fillStyle = f; g.fill(); }
function ln(p, w, c, cap = 'round') { g.beginPath(); g.moveTo(p[0], p[1]); for (let i = 2; i < p.length; i += 2) g.lineTo(p[i], p[i + 1]); g.strokeStyle = c; g.lineWidth = w; g.lineCap = cap; g.lineJoin = 'round'; g.stroke(); }
function txt(s, x, y, font, col, align = 'left', a = 1, ls = 0) { g.save(); g.globalAlpha *= a; g.font = font; g.fillStyle = col; g.textAlign = align; g.textBaseline = 'middle'; g.letterSpacing = ls + 'px'; g.fillText(s, x, y); g.restore(); }
function view(z, fx, fy, rot = 0) { g.translate(540, 960); g.rotate(rot); g.scale(z, z); g.translate(-fx, -fy); }   // world point (fx, fy) at the centre
function shade(hex, k) { const n = parseInt(hex.slice(1), 16), c = [n >> 16, (n >> 8) & 255, n & 255].map(v => Math.round(k > 0 ? v + (255 - v) * k : v * (1 + k))); return `rgb(${c[0]},${c[1]},${c[2]})`; }
function fillAll(f) { g.fillStyle = f; g.fillRect(-2000, -2000, 5080, 5920); }

// a box seen a little from above: front face (x, y, w, h), depth d going up and to the right (ax < 0: to the left)
function box(x, y, w, h, d, col, ax = .55, ay = .45) {
  const dx = d * ax, dy = d * ay, sx = dx >= 0 ? x + w : x;
  g.beginPath(); g.moveTo(sx, y); g.lineTo(sx + dx, y - dy); g.lineTo(sx + dx, y + h - dy); g.lineTo(sx, y + h); g.closePath(); g.fillStyle = shade(col, -.3); g.fill();
  g.beginPath(); g.moveTo(x, y); g.lineTo(x + dx, y - dy); g.lineTo(x + w + dx, y - dy); g.lineTo(x + w, y); g.closePath(); g.fillStyle = shade(col, .16); g.fill();
  g.fillStyle = col; g.fillRect(x, y, w, h);
}
function limb(x0, y0, x1, y1, w, col) { ln([x0, y0, x1, y1], w, shade(col, -.12), 'square'); ln([x0 - w * .12, y0 - w * .12, x1 - w * .12, y1 - w * .12], w * .7, col, 'square'); }

// ———————————————————— the cube head ————————————————————
// o: who (NAR|FRI), eyes (dot|oval|happy|closed|half|round|up), mouth (smile|grin|o|open|flat|smirk), blush, bags, look [x, y], ax, d, band
function head(cx, cy, s, o) {
  const P = o.who || NAR, d = s * (o.d ?? .42), ax = o.ax ?? .5, skin = o.skin || P.skin;
  box(cx - s / 2, cy - s / 2, s, s, d, skin, ax);
  // hair: a slab on top and blocky bangs over the forehead
  box(cx - s * .53, cy - s * .64, s * 1.06, s * .2, d * 1.04, P.hair, ax);
  g.fillStyle = P.hair;
  const bangs = P === FRI ? [[-.53, .2], [-.3, .16], [-.05, .13], [.2, .16], [.4, .12]] : [[-.53, .22], [-.36, .28], [-.14, .18], [.08, .25], [.3, .17], [.44, .21]];
  for (const [bx, bh] of bangs) g.fillRect(cx + bx * s, cy - s * .5, s * .2, s * bh);
  if (o.band) { g.fillStyle = o.band; g.fillRect(cx - s * .53, cy - s * .38, s * 1.06, s * .13); g.fillStyle = shade(o.band, -.3); g.beginPath(); g.moveTo(cx + s * .53, cy - s * .38); g.lineTo(cx + s * .53 + d * ax, cy - s * .38 - d * .45); g.lineTo(cx + s * .53 + d * ax, cy - s * .25 - d * .45); g.lineTo(cx + s * .53, cy - s * .25); g.fill(); }
  // face
  g.save(); g.translate(cx, cy); g.scale(s, s);
  if (o.blush) { ell(-.3, .2, .1, .055, 'rgba(235,110,120,.55)'); ell(.3, .2, .1, .055, 'rgba(235,110,120,.55)'); }
  const lk = o.look || [0, 0], ink = '#22160f';
  for (const sx of [-1, 1]) {
    const ex = .19 * sx, ey = .03;
    switch (o.eyes || 'dot') {
      case 'dot': ell(ex + lk[0] * .03, ey + lk[1] * .03, .045, .07, ink); ell(ex + lk[0] * .03 - .015, ey + lk[1] * .03 - .025, .015, .015, '#fff'); break;
      case 'oval': ell(ex, ey, .08, .1, '#fbf7f2'); ell(ex + lk[0] * .03, ey + lk[1] * .04, .04, .05, ink); ell(ex + lk[0] * .03 - .012, ey + lk[1] * .04 - .02, .012, .012, '#fff'); break;
      case 'round': ell(ex, ey, .095, .095, '#fbf7f2'); ell(ex, ey, .095, .095, 'rgba(0,0,0,0)'); g.lineWidth = .014; g.strokeStyle = ink; g.beginPath(); g.ellipse(ex, ey, .095, .095, 0, 0, 7); g.stroke(); ell(ex, ey, .025, .025, ink); break;
      case 'happy': g.beginPath(); g.arc(ex, ey + .04, .07, Math.PI * 1.15, Math.PI * 1.85); g.strokeStyle = ink; g.lineWidth = .028; g.lineCap = 'round'; g.stroke(); break;
      case 'closed': g.beginPath(); g.arc(ex, ey - .02, .065, Math.PI * .15, Math.PI * .85); g.strokeStyle = ink; g.lineWidth = .024; g.lineCap = 'round'; g.stroke(); break;
      case 'half': ell(ex, ey + .015, .06, .04, ink); g.fillStyle = shade(skin, -.08); g.fillRect(ex - .08, ey - .06, .16, .06); ln([ex - .075, ey, ex + .075, ey - .005], .022, ink); break;
      case 'up': ell(ex, ey, .075, .09, '#fbf7f2'); ell(ex, ey - .045, .035, .035, ink); break;
    }
    if (o.brows) ln([ex - .07 * sx, -.13 - o.brows * .05, ex + .07 * sx, -.14 - o.brows * .02], .022, ink);
    if (o.bags) { g.beginPath(); g.arc(ex, ey + .06, .075, Math.PI * .2, Math.PI * .8); g.strokeStyle = 'rgba(110,60,140,.75)'; g.lineWidth = .02; g.stroke(); }
  }
  const my = .25;
  switch (o.mouth || 'smile') {
    case 'smile': g.beginPath(); g.arc(0, my - .07, .09, Math.PI * .2, Math.PI * .8); g.strokeStyle = '#4a2018'; g.lineWidth = .024; g.lineCap = 'round'; g.stroke(); break;
    case 'smirk': g.beginPath(); g.moveTo(-.08, my); g.quadraticCurveTo(.02, my + .04, .1, my - .03); g.strokeStyle = '#4a2018'; g.lineWidth = .024; g.lineCap = 'round'; g.stroke(); break;
    case 'grin': g.beginPath(); g.moveTo(-.12, my - .03); g.lineTo(.12, my - .03); g.quadraticCurveTo(.12, my + .13, 0, my + .13); g.quadraticCurveTo(-.12, my + .13, -.12, my - .03); g.fillStyle = '#5a1f1c'; g.fill(); ell(0, my + .08, .06, .035, '#e0706e'); break;
    case 'o': ell(0, my, .035, .045, '#4a1c18'); break;
    case 'open': ell(0, my + .03, .085, .11, '#4a1c18'); ell(0, my + .1, .05, .03, '#e0706e'); break;
    case 'flat': ln([-.06, my, .06, my], .022, '#4a2018'); break;
  }
  g.restore();
}
// a seated / standing boxy person: x, y = middle of the shoulders; s = head size
function torso(x, y, s, col, ax = .5) { box(x - s * .75, y, s * 1.5, s * 1.5, s * .45, col, ax); }

// light: the night grade (everything blue and dark) with the phone's light around (px, py)
function night(lights, mul = '#3d4b85') {
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'multiply'; g.fillStyle = mul; g.fillRect(0, 0, W, H);
  g.globalCompositeOperation = 'screen'; for (const [x, y, r, col, a] of lights) glow(x, y, r, col, a); g.restore();
}
const toScr = (x, y, z, fx, fy) => [540 + (x - fx) * z, 960 + (y - fy) * z];
function phone(x, y, w, h, rot, screen) {
  g.save(); g.translate(x, y); g.rotate(rot); rr(-w / 2, -h / 2, w, h, w * .14, '#16171d'); rr(-w / 2 + w * .06, -h / 2 + w * .06, w * .88, h - w * .12, w * .1, screen); g.restore();
}

// ———————————————————— emoji, drawn ————————————————————
function face0(x, y, r) { const gr = g.createRadialGradient(x - r * .3, y - r * .3, r * .1, x, y, r); gr.addColorStop(0, '#ffe680'); gr.addColorStop(1, '#f5b818'); g.beginPath(); g.arc(x, y, r, 0, 7); g.fillStyle = gr; g.fill(); }
function laughEmoji(x, y, r, rot = 0) {
  g.save(); g.translate(x, y); g.rotate(rot); face0(0, 0, r);
  for (const s of [-1, 1]) { g.beginPath(); g.arc(.36 * r * s, -.18 * r, .2 * r, Math.PI * 1.15, Math.PI * 1.85); g.strokeStyle = '#5b3a10'; g.lineWidth = .09 * r; g.lineCap = 'round'; g.stroke(); ell(.72 * r * s, .02 * r, .16 * r, .26 * r, '#5fc3f0', s * .3); }
  g.beginPath(); g.moveTo(-.5 * r, .12 * r); g.lineTo(.5 * r, .12 * r); g.quadraticCurveTo(.5 * r, .72 * r, 0, .72 * r); g.quadraticCurveTo(-.5 * r, .72 * r, -.5 * r, .12 * r); g.fillStyle = '#6b2a12'; g.fill();
  ell(0, .5 * r, .28 * r, .16 * r, '#ef6a6a'); g.fillStyle = '#fff'; g.fillRect(-.42 * r, .14 * r, .84 * r, .1 * r); g.restore();
}
function dogEmoji(x, y, r) {
  ell(x - .82 * r, y - .1 * r, .3 * r, .6 * r, '#e88f84', .35); ell(x + .82 * r, y - .1 * r, .3 * r, .6 * r, '#e88f84', -.35);
  ell(x, y, .85 * r, .8 * r, '#fff4ea'); ell(x - .3 * r, y - .12 * r, .1 * r, .13 * r, '#2a1a14'); ell(x + .3 * r, y - .12 * r, .1 * r, .13 * r, '#2a1a14');
  ell(x, y + .18 * r, .16 * r, .11 * r, '#2a1a14'); rr(x - .14 * r, y + .32 * r, .28 * r, .34 * r, .12 * r, '#ef6a7a');
}
function smallFace(x, y, r, kind) {
  face0(x, y, r);
  if (kind === 'laugh') { laughEmoji(x, y, r); return; }
  if (kind === 'cool') { rr(x - .8 * r, y - .32 * r, .7 * r, .42 * r, .14 * r, '#1b1b1f'); rr(x + .1 * r, y - .32 * r, .7 * r, .42 * r, .14 * r, '#1b1b1f'); ln([x - .2 * r, y - .2 * r, x + .2 * r, y - .2 * r], .08 * r, '#1b1b1f'); g.beginPath(); g.arc(x, y + .1 * r, .4 * r, .3, Math.PI - .3); g.strokeStyle = '#5b3a10'; g.lineWidth = .09 * r; g.stroke(); }
  if (kind === 'sweat') { g.beginPath(); g.arc(x - .32 * r, y - .1 * r, .14 * r, Math.PI * 1.1, Math.PI * 1.9); g.arc(x + .32 * r, y - .1 * r, .14 * r, Math.PI * 1.1, Math.PI * 1.9); g.strokeStyle = '#5b3a10'; g.lineWidth = .09 * r; g.stroke(); g.beginPath(); g.arc(x, y + .15 * r, .42 * r, .15, Math.PI - .15); g.fillStyle = '#6b2a12'; g.fill(); ell(x + .72 * r, y - .5 * r, .16 * r, .24 * r, '#5fc3f0'); }
}

// ———————————————————— the shots ————————————————————
function campus(t) {
  const k = eio(seg(t, 0, 2.15)), z = lerp(1, 3.1, k * k * (1.4 - .4 * k));
  g.save(); view(z, 540, lerp(980, 575, k));
  g.fillStyle = lin(0, -600, 0, 640, ['#5aa8e6', '#bfe2f6']); g.fillRect(-600, -1200, 2280, 1900);
  g.fillStyle = '#4f9a3f'; g.beginPath(); g.moveTo(-600, 640); g.quadraticCurveTo(200, 520, 540, 600); g.quadraticCurveTo(900, 520, 1680, 620); g.lineTo(1680, 760); g.lineTo(-600, 760); g.fill();
  g.fillStyle = lin(0, 740, 0, 2200, ['#63b54c', '#4c9a3c']); g.fillRect(-600, 740, 2280, 1600);
  // wings with rows of windows
  for (const [x0, x1] of [[-260, 300], [780, 1340]]) {
    box(x0, 600, x1 - x0, 300, 60, '#E5C28E'); g.fillStyle = '#93382b'; g.beginPath(); g.moveTo(x0 - 10, 600); g.lineTo(x0 + 30, 560); g.lineTo(x1 + 30, 560); g.lineTo(x1 + 10, 600); g.fill();
    for (let r = 0; r < 3; r++) for (let c = x0 + 30; c < x1 - 40; c += 70) { rr(c, 630 + r * 90, 40, 56, 3, '#f4ead7'); rr(c + 5, 635 + r * 90, 30, 46, 2, '#6d8fb6'); }
  }
  // the main building: columns, pediment, the sign
  box(300, 560, 480, 340, 70, '#EBCB98');
  g.fillStyle = '#9C3D2F'; g.beginPath(); g.moveTo(270, 566); g.lineTo(540, 420); g.lineTo(810, 566); g.fill();
  g.fillStyle = '#E8BE86'; g.beginPath(); g.moveTo(320, 552); g.lineTo(540, 446); g.lineTo(760, 552); g.fill();
  for (let i = 0; i < 6; i++) { box(318 + i * 82, 640, 32, 260, 14, '#F4E8D2'); }
  rr(370, 574, 340, 58, 6, '#1F2A4D'); txt('CITY COLLEGE', 540, 604, '400 40px Lilita', '#F2C94C', 'center', 1, 2);
  rr(505, 800, 70, 100, 4, '#4A3428'); for (let i = 0; i < 3; i++) box(470 - i * 20, 900 + i * 16, 140 + i * 40, 16, 10, '#d8d2c4');
  g.fillStyle = '#cfc6b2'; g.beginPath(); g.moveTo(480, 948); g.lineTo(600, 948); g.lineTo(900, 2200); g.lineTo(180, 2200); g.fill();
  // cube trees and students walking
  for (const [x, y, s] of [[-120, 1000, 1], [130, 1080, 1.2], [880, 1040, 1.1], [1150, 1000, .9], [40, 1500, 1.6], [1000, 1480, 1.5], [-200, 1250, 1.3], [1240, 1300, 1.3]]) {
    box(x - 10 * s, y - 60 * s, 20 * s, 60 * s, 10 * s, '#6b4a2e'); box(x - 60 * s, y - 170 * s, 120 * s, 110 * s, 60 * s, '#3f8f3a');
  }
  const cols = ['#2E8A8F', '#C23A40', '#3b5bab', '#e0a030', '#7a4aa8', '#444'];
  for (let i = 0; i < 14; i++) {
    const s = .6 + hash(i) * .7, x = 280 + hash(i + 3) * 520 + Math.sin(t * .8 + i) * 10, y = 1000 + hash(i + 9) * 700, b = Math.abs(Math.sin(t * 6 + i)) * 4;
    box(x - 11 * s, y - 52 * s - b, 22 * s, 30 * s, 10 * s, cols[i % 6]); box(x - 10 * s, y - 74 * s - b, 20 * s, 20 * s, 10 * s, i % 3 ? NAR.skin : FRI.skin); box(x - 10 * s, y - 22 * s - b, 20 * s, 22 * s, 8 * s, '#2b2f3a');
  }
  g.restore();
}
function classroomBg(dim = 0) {
  fillAll(lin(0, 0, 0, H, ['#c9d0d8', '#aab3be']));
  rr(40, 260, 260, 640, 6, '#e8eef2'); g.fillStyle = lin(0, 280, 0, 880, ['#8fd0ff', '#d9f0ff']); g.fillRect(56, 276, 228, 608); ln([170, 276, 170, 884], 10, '#e8eef2');
  g.save(); g.globalAlpha = .18; g.fillStyle = '#fff'; g.beginPath(); g.moveTo(56, 276); g.lineTo(284, 276); g.lineTo(760, 1500); g.lineTo(300, 1500); g.fill(); g.restore();
  g.fillStyle = '#7d5f45'; g.fillRect(0, 1300, W, 620);
  if (dim) { g.fillStyle = `rgba(20,24,40,${dim})`; g.fillRect(0, 0, W, H); }
}
function klass(t) {
  g.save(); view(lerp(1, 1.08, eo(seg(t, 2.33, 4.23))), 540, 960); classroomBg();
  // the friend behind, head on his arms on the desk, laughing
  box(560, 1010, 420, 50, 150, '#8B5E3C'); torso(760, 860, 170, FRI.top); limb(660, 990, 860, 990, 70, FRI.top);
  head(760, 900, 170, { who: FRI, eyes: 'happy', mouth: 'grin', blush: 1 });
  // the narrator in front, cheek on the desk, laughing
  box(20, 1330, 640, 70, 190, '#9A6A44');
  torso(330, 1060, 230, NAR.top, -.5); limb(120, 1290, 520, 1290, 90, NAR.top);
  g.save(); g.translate(330, 1110); g.rotate(-.2 + Math.sin(t * 14) * .03); head(0, 0, 290, { eyes: 'happy', mouth: 'grin', blush: 1, ax: -.5 }); g.restore();
  g.restore();
}
function bedroom(t, lit, who = NAR, z = 1, fx = 540, fy = 960, expr = {}) {
  g.save(); view(z, fx, fy);
  fillAll(lin(0, 0, 0, H, ['#d5dae1', '#b9c0ca'])); ln([780, 0, 780, 1150], 4, 'rgba(0,0,0,.08)');
  rr(120, 330, 240, 300, 8, '#f0e2c4'); rr(140, 350, 200, 260, 6, '#c9d8e4');
  box(-60, 1150, 1200, 830, 200, '#2D4FA3'); box(380, 960, 420, 150, 120, '#f2f0ec');
  const P = who;
  torso(660, 880, 190, P.top); limb(560, 1010, 610, 1150, 80, P.top); box(380, 1130, 560, 90, 80, '#3a5fb8');
  head(680, 800, 200, Object.assign({ who: P, eyes: 'dot', look: [-1, 1], mouth: 'smile', ax: .45 }, expr));
  limb(600, 960, 545, 1010, 64, P.top); box(510, 990, 42, 42, 20, P.skin);
  phone(545, 960, 60, 110, .25, '#7fe6ff');
  g.restore();
  if (!lit) { const [px, py] = toScr(545, 960, z, fx, fy), [hx, hy] = toScr(660, 810, z, fx, fy); night([[px, py, 460 * z, 'rgba(110,190,255,A)', .55], [hx, hy, 210 * z, 'rgba(255,226,200,A)', .5]]); }
}
function bed(t) { bedroom(t, true, NAR, lerp(1, 1.06, seg(t, 4.23, 5.93)), 600, 960); }
function off(t) { bedroom(t, false, NAR, 1.06, 600, 960, { look: [-1, 1] }); }
function glowFace(t, s, cx, cy, expr, scr, tilt = 0, who = NAR) {
  fillAll(lin(0, 0, 0, H, ['#121a36', '#0a0f22']));
  box(380, 1380, 900, 600, 120, '#a92f37'); box(-80, 1540, 600, 420, 80, who.top);
  glow(cx, cy, s * 1.3, 'rgba(255,236,214,A)', .35);
  g.save(); g.translate(cx, cy); g.rotate(tilt); head(0, 0, s, Object.assign({ who, skin: shade(who.skin, .35) }, expr)); g.restore();
  g.save(); g.globalCompositeOperation = 'screen'; glow(cx - s * .2, cy + s * .2, s * .8, 'rgba(255,240,220,A)', .45); g.restore();
  g.save(); g.translate(150, 1500); g.rotate(-.55); rr(-110, -190, 220, 380, 30, '#16171d'); rr(-98, -178, 196, 356, 22, scr); g.restore();
  glow(150, 1450, 420, scr.startsWith('#') ? 'rgba(120,240,255,A)' : scr, .3);
}
function glow1(t) { glowFace(t, lerp(520, 560, seg(t, 6.53, 8.03)), 610, 860, { eyes: 'oval', look: [-1, 1], mouth: 'smile' }, '#62f0e6', -.05); }
function glow2(t) { glowFace(t, 640, 600, 880, { eyes: 'oval', look: [-1, .6], mouth: 'grin', blush: 1 }, '#ffe46a', .04); }
function laugh(t, i) {
  const a = SH.find(s => s[0] === 'laugh' + (i + 1)), k = seg(t, a[1], a[2]), b = Math.abs(Math.sin(t * 16)) * 14;
  const E = [{ eyes: 'happy', mouth: 'grin', blush: 1 }, { eyes: 'half', mouth: 'smirk', blush: 1 }, { eyes: 'oval', mouth: 'smile', blush: 1, look: [-.5, .8] }][i];
  glowFace(t, 650 + k * 30, 590, 880 - b, E, ['#ff8fd8', '#ffd54a', '#b28aff'][i], [-.12, .1, -.06][i]);
}
function screenFrame(t, rot = 0) {
  fillAll(lin(0, 0, 0, H, ['#262833', '#17181f'])); g.save(); g.translate(540, 960); g.rotate(rot); g.translate(-540, -960);
  rr(70, 110, 940, 1720, 80, '#0e0f13'); g.beginPath(); g.roundRect(100, 140, 880, 1660, 58); g.clip();
}
function reel(t) {
  screenFrame(t, -.015); g.fillStyle = lin(0, 140, 0, 1800, ['#ffc4ee', '#e58ad6']); g.fillRect(100, 140, 880, 1660);
  txt('Reels', 150, 220, '800 44px Figtree', '#fff');
  laughEmoji(540, 820 + Math.sin(t * 9) * 12, 230, Math.sin(t * 7) * .08);
  for (let i = 0; i < 4; i++) { g.beginPath(); g.arc(900, 1080 + i * 120, 34, 0, 7); g.strokeStyle = '#fff'; g.lineWidth = 6; g.stroke(); }
  txt('@funny.reels', 150, 1590, '800 40px Figtree', '#fff'); txt('when the prof says “easy paper”', 150, 1650, '600 34px Figtree', '#fff');
  g.restore();
}
function chatScreen(t, bubbles) {
  screenFrame(t, Math.sin(t * .7) * .01 - .012);
  g.fillStyle = '#DCD6CB'; g.fillRect(100, 140, 880, 1660);
  for (let i = 0; i < 40; i++) ell(130 + hash(i) * 820, 380 + hash(i + 40) * 1300, 10, 10, 'rgba(120,110,95,.08)');
  g.fillStyle = '#1F6E55'; g.fillRect(100, 140, 880, 190); ell(190, 240, 46, 46, '#f2c94c'); ell(190, 228, 20, 20, '#d49a2a'); rr(165, 252, 50, 26, 12, '#d49a2a');
  txt('Aarav', 260, 220, '800 46px Figtree', '#fff'); txt('online', 260, 268, '500 32px Figtree', 'rgba(255,255,255,.85)');
  for (const b of bubbles) {
    const p = ss(seg(t, b.at, b.at + .18)); if (p <= 0) continue;
    g.save(); g.globalAlpha = p; g.translate(0, (1 - p) * 24);
    rr(b.x, b.y, b.w, b.h, 30, b.me ? '#D7F8C4' : '#fff'); b.draw(b.x, b.y); g.restore();
  }
  rr(130, 1690, 690, 76, 38, '#fff'); ell(895, 1728, 40, 40, '#1F9E6B');
  g.restore();
}
function chat1(t) {
  chatScreen(t, [
    { at: 11.3, x: 150, y: 400, w: 250, h: 100, draw: (x, y) => { rr(x + 28, y + 30, 54, 40, 8, '#555'); g.beginPath(); g.moveTo(x + 48, y + 38); g.lineTo(x + 68, y + 50); g.lineTo(x + 48, y + 62); g.fillStyle = '#fff'; g.fill(); txt('reel', x + 104, y + 52, '800 44px Figtree', '#333'); } },
    { at: 12.26, x: 150, y: 530, w: 560, h: 100, draw: (x, y) => { txt('bro', x + 30, y + 52, '700 44px Figtree', '#222'); laughEmoji(x + 150, y + 50, 26); laughEmoji(x + 212, y + 50, 26); txt('look at this', x + 260, y + 52, '700 44px Figtree', '#222'); } },
  ]);
}
function chat2(t) {
  chatScreen(t, [
    { at: 15.2, x: 150, y: 400, w: 620, h: 170, draw: (x, y) => { txt('Bro, I haven’t even', x + 30, y + 54, '700 46px Figtree', '#222'); txt('opened the book', x + 30, y + 118, '700 46px Figtree', '#222'); smallFace(x + 420, y + 118, 26, 'sweat'); } },
    { at: 15.7, me: 1, x: 640, y: 610, w: 290, h: 100, draw: (x, y) => { txt('same', x + 30, y + 52, '700 46px Figtree', '#222'); smallFace(x + 200, y + 50, 30, 'cool'); } },
  ]);
}
function friendBed(t) {
  const k = seg(t, 13.2, 15.2);
  bedroom(t, false, FRI, lerp(1.25, 1.4, k), 640, 900, { eyes: t < 14.0 ? 'dot' : 'oval', look: [-1, 1], mouth: t < 14.0 ? 'smile' : 'grin', blush: 1 });
}
function perfect(t) { bedroom(t, false, NAR, lerp(1.5, 1.6, seg(t, 18.6, 19.7)), 640, 900, { eyes: 'happy', mouth: 'grin', blush: 1 }); }
function under(t) {
  fillAll('#070a18'); g.save(); g.translate(560, 700); g.rotate(.55 + seg(t, 19.7, 21.33) * .05);
  box(-250, -180, 500, 360, 160, '#4a2c18', .3, .6); box(-200, 160, 400, 300, 120, '#1c3f55', .3, .6); g.restore();
  g.save(); g.globalCompositeOperation = 'screen'; glow(800, 520, 520, 'rgba(150,190,255,A)', .5); glow(760, 470, 120, 'rgba(255,255,255,A)', .6); g.restore();
}
function desksRows(t, rows, fy, people = true) {
  const cols = ['#2f4a8a', '#3d3d48', '#5a6d8a', '#2E8A8F', '#7a4aa8', '#8a3a3a'];
  for (let r = 0; r < rows; r++) {
    const s = .45 + r * .2, y = fy + r * 200 * (1 + r * .2);
    for (let c = -3; c <= 3; c++) {
      const x = 540 + c * 300 * s + (r % 2) * 40 * s;
      if (people) { const i = r * 9 + c + 30; torso(x, y - 190 * s, 70 * s, cols[i % 6]); head(x, y - 230 * s, 80 * s, { who: i % 3 ? NAR : FRI, eyes: 'dot', look: [0, 1], mouth: 'flat' }); }
      box(x - 120 * s, y - 70 * s, 240 * s, 30 * s, 90 * s, '#8B5E3C'); box(x - 60 * s, y - 72 * s, 90 * s, 4 * s, 40 * s, '#f4f4f0'); box(x - 100 * s, y - 40 * s, 14 * s, 110 * s, 10 * s, '#555');
    }
  }
}
function hall(t) {
  g.save(); view(lerp(1, 1.1, eo(seg(t, 21.33, 22.43))), 540, 900);
  fillAll(lin(0, 0, 0, H, ['#e9ecee', '#cfd4d8'])); for (let i = 0; i < 3; i++) rr(140 + i * 300, 120, 220, 26, 8, '#ffffff');
  rr(330, 300, 520, 260, 8, '#2F5E43'); rr(320, 290, 540, 12, 4, '#8b6a4a'); rr(880, 260, 150, 54, 6, '#2b2b2b'); txt('EXAM', 955, 288, '400 34px Lilita', '#fff', 'center');
  g.fillStyle = '#b9aa98'; g.fillRect(-200, 760, 1480, 1500);
  desksRows(t, 5, 860);
  g.restore();
}
function ceiling(t) {
  fillAll(lin(0, 0, 0, H, ['#dfe3e7', '#b8bec6'])); for (let i = 0; i < 3; i++) rr(120 + i * 300, 160, 240, 30, 10, '#fff');
  const calm = t >= 23.4;
  box(180, 1450, 720, 600, 120, NAR.top);
  g.save(); g.translate(540, 1010); g.rotate(-.05 + Math.sin(t * 1.5) * .01); head(0, 0, 650, { eyes: calm ? 'closed' : 'up', mouth: calm ? 'smile' : 'flat', blush: calm ? 1 : 0, ax: .35 }); g.restore();
}
function friendDesk(t, s, cx, cy, armK, expr) {
  torso(cx, cy, s, FRI.top);
  const sh = [cx + s * .7, cy + s * .2], hand = [lerp(cx + s * .9, cx + s * 1.1, armK), lerp(cy + s * 1.4, cy - s * 1.7, armK)];
  limb(sh[0], sh[1], hand[0], hand[1], s * .42, FRI.top); box(hand[0] - s * .22, hand[1] - s * .22, s * .44, s * .44, s * .2, FRI.skin);
  limb(cx - s * .7, cy + s * .3, cx - s * .2, cy + s * 1.45, s * .42, FRI.top);
  head(cx, cy - s * .62, s * 1.2, Object.assign({ who: FRI }, expr));
}
function raise(t) {
  g.save(); view(lerp(1, 1.06, seg(t, 24.13, 25.93)), 540, 1000); classroomBg(.05);
  desksRows(t, 2, 900);
  friendDesk(t, 220, 540, 1000, eio(seg(t, 24.95, 25.45)), { eyes: 'dot', mouth: 'smile', look: [0, -.4] });
  box(230, 1310, 620, 70, 170, '#8B5E3C'); box(420, 1306, 220, 6, 90, '#f4f4f0');
  g.restore();
}
function sheet(t) {
  g.save(); view(lerp(1.02, 1.1, seg(t, 25.93, 27.47)), 520, 900, -.03); classroomBg(.08);
  friendDesk(t, 330, 500, 980, 1, { eyes: 'half', mouth: 'smile', blush: 1 });
  for (let i = 0; i < 5; i++) box(40 + i * 6, 1520 - i * 22, 420, 20, 160, '#f6f5f0');
  box(-40, 1560, 1200, 400, 220, '#8B5E3C');
  g.restore();
}
function shock(t) {
  const w = t >= 28.02, z = w ? lerp(1.06, 1.12, ss(seg(t, 28.02, 28.25))) : lerp(1, 1.03, seg(t, 27.47, 28.02));
  g.save(); view(z, 540, 960);
  fillAll(lin(0, 0, 0, H, ['#3f5260', '#26323c'])); box(140, 1420, 800, 600, 120, NAR.top);
  head(540, 940, 700, { eyes: w ? 'round' : 'oval', mouth: w ? 'open' : 'o', blush: 1, brows: w ? 1 : .5, ax: .3 });
  g.restore();
}
function reels(t) {
  fillAll(lin(0, 0, 0, H, ['#2d2638', '#1a1622']));
  g.save(); g.translate(560, 900); g.rotate(.07 + Math.sin(t * 1.2) * .01);
  rr(-340, -660, 680, 1320, 70, '#121318');
  const sc = t < 29.0 ? ['#ffc4ee', '#e58ad6'] : t < 30.0 ? ['#8ff3f0', '#4fd6e0'] : ['#a5f7a0', '#5edb7a'];
  g.save(); g.beginPath(); g.roundRect(-312, -632, 624, 1264, 50); g.clip(); g.fillStyle = lin(0, -632, 0, 632, sc); g.fillRect(-312, -632, 624, 1264);
  txt('Reels', -270, -570, '800 38px Figtree', '#fff');
  if (t < 29.0) laughEmoji(0, -60, 190); else if (t < 30.0) dogEmoji(0, -60, 200); else laughEmoji(0, -60, 190, -.6 + Math.sin(t * 10) * .1);
  txt('“easy paper”', -270, 520, '700 34px Figtree', '#fff');
  g.restore(); g.restore();
  limb(-60, 2050, 190, 1380, 260, '#8E44C9'); box(150, 1250, 150, 190, 60, NAR.skin);
}
function notes(t) {
  const k = eio(seg(t, 31.2, 33.4)), wr = Math.sin(t * 22) * 8;
  g.save(); view(lerp(1.7, 1.0, k), lerp(560, 540, k), lerp(700, 1000, k));
  fillAll(lin(0, 0, 0, H, ['#1d2240', '#10142a'])); rr(80, 260, 260, 360, 6, '#2a3360');
  box(-100, 1240, 1300, 700, 160, '#7a5236');
  [['#b8443a', 40], ['#3f8a4a', 34], ['#3b5bab', 44], ['#c49a3a', 30]].reduce((y, [c, h]) => { box(60, y - h, 260, h, 120, c); return y - h; }, 1240);
  box(330, 1226, 460, 14, 150, '#f5f3ec'); for (let i = 0; i < 5; i++) ln([360, 1206 - i * 14, 760 - i * 6, 1206 - i * 14], 3, 'rgba(60,80,140,.35)');
  torso(560, 820, 220, '#6C3FA6');
  limb(410, 900, 470 + wr, 1180, 90, '#6C3FA6'); box(450 + wr, 1150, 60, 60, 26, FRI.skin); ln([500 + wr, 1150, 540 + wr, 1100], 10, '#222');
  limb(720, 880, 860, 700, 90, '#6C3FA6'); box(820, 660, 70, 70, 30, FRI.skin); phone(880, 620, 90, 160, .2, '#8ff3f0');
  head(560, 700, 300, { who: FRI, eyes: 'half', mouth: 'smirk', blush: 1, band: '#D2252B' });
  g.restore();
  const z = lerp(1.7, 1.0, k), fx = lerp(560, 540, k), fy = lerp(700, 1000, k), [px, py] = toScr(880, 620, z, fx, fy), [hx, hy] = toScr(560, 700, z, fx, fy);
  night([[px, py, 500 * z, 'rgba(140,230,255,A)', .5], [hx, hy, 260 * z, 'rgba(255,226,200,A)', .45]], '#7684bb');
}
function board(t, fx, fy, z, rot) {
  g.save(); view(z, fx, fy, rot);
  fillAll(lin(0, 0, 0, H, ['#7fb6dc', '#d0e3ee'])); g.fillStyle = '#6aa64f'; g.fillRect(-1000, 1500, 3080, 900);
  box(-60, 160, 1200, 1340, 60, '#8a6040'); rr(-30, 190, 1140, 1280, 6, '#F4EBD6');
  rr(-30, 190, 1140, 150, 6, '#1F2A4D'); txt('SEM RESULTS', 540, 268, '400 92px Lilita', '#F2C94C', 'center', 1, 4);
  const R = [['1. AARAV', '98%  TOPPER', '#B8860B'], ['2. PRIYA', '91%'], ['3. KABIR', '88%'], ['4. SANA', '85%'], ['…', ''], ['47. ROHAN', 'FAIL', '#D0302E']];
  R.forEach(([n, s, c], i) => { const y = 430 + i * 170; txt(n, 60, y, '400 64px Lilita', '#2b2b33'); txt(s, 1060, y, '400 64px Lilita', c || '#2b2b33', 'right'); if (i === 5) ln([40, y + 48, 1080, y + 48], 8, '#D0302E'); else ln([40, y + 60, 1080, y + 60], 3, 'rgba(0,0,0,.12)'); });
  g.restore();
}
function results(t) { const k = eio(seg(t, 34.23, 35.5)); board(t, lerp(600, 420, k), lerp(560, 760, k), 1.25, -.05); }
function topper(t) {
  board(t, 540, 900, 1.6, -.04); g.fillStyle = 'rgba(30,30,40,.25)'; g.fillRect(0, 0, W, H);
  const b = Math.abs(Math.sin(t * 12)) * 16;
  friendDesk(t, 300, 540, 1150 - b, 1, { eyes: 'happy', mouth: 'grin', blush: 1 });
  for (let i = 0; i < 46; i++) { const x = hash(i) * 1080, y = ((t - 35.5) * 700 * (.6 + hash(i + 5)) + hash(i + 2) * 1900) % 1900; g.save(); g.translate(x, y); g.rotate(t * 6 * (hash(i + 8) - .5) + i); g.fillStyle = ['#F2C94C', '#58c96b', '#ff6b8a', '#5aa8e6'][i % 4]; g.fillRect(-9, -15, 18, 30); g.restore(); }
}
function failRow(t) { const k = seg(t, 36.23, 36.77); board(t, lerp(820, 700, k), 1000, 2.1, -.04); }
function stunned(t) {
  g.save(); view(lerp(1, 1.04, seg(t, 36.77, 37.33)), 540, 960);
  fillAll(lin(0, 0, 0, H, ['#46352c', '#2a201b'])); box(140, 1440, 800, 600, 120, NAR.top);
  head(540, 920, 680, { eyes: 'round', mouth: 'flat', bags: 1, ax: .3 }); g.restore();
}
function hallFront(t, snowK) {
  fillAll(lin(0, 0, 0, H, ['#b9c4cf', '#9aa6b3']));
  g.fillStyle = '#6E4434'; g.fillRect(-400, 700, 1880, 900); for (let r = 0; r < 18; r++) for (let c = -4; c < 16; c++) g.fillRect(c * 120 + (r % 2) * 60 - 400, 700 + r * 50, 116, 3);
  g.fillStyle = '#efe6d6'; g.fillRect(-400, 120, 1880, 580);
  for (const x of [-200, 180, 760, 1140]) { rr(x, 220, 230, 300, 4, '#f7f3ea'); rr(x + 14, 234, 202, 272, 3, '#2a3040'); ln([x + 115, 234, x + 115, 506], 10, '#f7f3ea'); ln([x + 14, 370, x + 216, 370], 10, '#f7f3ea'); }
  rr(380, 560, 320, 70, 6, '#1F2A4D'); txt('EXAM HALL', 540, 596, '400 44px Lilita', '#F2C94C', 'center', 1, 2);
  g.fillStyle = snowK > 0 ? `rgb(${Math.round(lerp(140, 236, snowK))},${Math.round(lerp(140, 240, snowK))},${Math.round(lerp(140, 246, snowK))})` : '#8c8c8c'; g.fillRect(-400, 1600, 1880, 800);
}
function standing(t, cx, feet, s, snowK) {
  box(cx - s * .55, feet - s * 1.6, s * .5, s * 1.6, s * .3, '#2b2f3a'); box(cx + s * .05, feet - s * 1.6, s * .5, s * 1.6, s * .3, '#2b2f3a');
  box(cx - s * .8, feet - s * 3.2, s * 1.6, s * 1.65, s * .5, NAR.top); box(cx - s * 1.15, feet - s * 3.1, s * .36, s * 1.4, s * .3, NAR.top); box(cx + s * .8, feet - s * 3.1, s * .36, s * 1.4, s * .3, NAR.top);
  head(cx, feet - s * 3.75, s * 1.1, { eyes: 'dot', mouth: 'flat', bags: 1, d: .45 });
  if (snowK > 0) { box(cx - s * .6, feet - s * 4.42 - s * .22 * snowK, s * 1.2, s * .22 * snowK, s * .5, '#f4f7fb'); box(cx - s * .8, feet - s * 3.24 - s * .1 * snowK, s * 1.6, s * .1 * snowK, s * .5, '#f4f7fb'); }
}
function outside(t) {
  const late = t >= 38.9, snowK = ss(seg(t, 38.9, 40.4));
  g.save();
  if (!late) view(lerp(1.75, 1.85, seg(t, 37.33, 38.9)), 540, 1060); else view(lerp(1, 1.08, seg(t, 38.9, 40.6)), 540, 1100);
  hallFront(t, snowK); standing(t, 540, 1700, 170, snowK);
  g.restore();
  if (!late) for (let i = 0; i < 26; i++) { const x = (hash(i) * 1200 + Math.sin(t * 2 + i) * 60) % 1140 - 30, y = ((t - 37.33) * 420 * (.6 + hash(i + 3)) + hash(i + 7) * 1900) % 1950 - 30; g.save(); g.translate(x, y); g.rotate(t * 3 + i); ell(0, 0, 20, 9, ['#d9692e', '#e89a3a', '#b8472a'][i % 3]); ln([-18, 0, 18, 0], 2, 'rgba(90,40,10,.5)'); g.restore(); }
  else snow(t, 90);
}
function snow(t, n) { for (let i = 0; i < n; i++) { const x = (hash(i) * 1180 + Math.sin(t * .8 + i) * 26) % 1120 - 20, y = (hash(i + 99) * 2100 + t * 160 * (.5 + hash(i + 7))) % 2100 - 90, r = 5 + 7 * hash(i + 3); g.fillStyle = `rgba(255,255,255,${.6 + .4 * hash(i + 5)})`; g.fillRect(x - r, y - r, 2 * r, 2 * r); } }
function lockShot(t) {
  fillAll(lin(0, 0, 0, H, ['#aab5c2', '#e6ebf1'])); g.fillStyle = '#6E4434'; g.fillRect(0, 0, W, 700);
  box(-80, 1100, 1300, 900, 120, NAR.top);
  const k = ss(seg(t, LOCK, LOCK + .25));
  g.save(); g.translate(560, 900); g.rotate(-.12);
  rr(-200, -360, 400, 720, 54, '#14161f');
  const scr = k > 0 ? `rgb(${Math.round(lerp(255, 34, k))},${Math.round(lerp(170, 8, k))},${Math.round(lerp(230, 10, k))})` : '#ffaee6';
  rr(-180, -340, 360, 680, 40, scr);
  if (k < 1) { g.save(); g.globalAlpha = 1 - k; laughEmoji(0, -40, 110); g.restore(); }
  if (k > 0) { g.save(); g.globalCompositeOperation = 'screen'; glow(0, 0, 360, 'rgba(196,25,25,A)', .55 * k); g.restore(); g.save(); g.globalAlpha = k; g.shadowColor = 'rgba(196,25,25,1)'; g.shadowBlur = 30; rr(-62, -10, 124, 100, 16, RED); g.beginPath(); g.arc(0, -10, 42, Math.PI, 0); g.strokeStyle = RED; g.lineWidth = 20; g.stroke(); g.restore(); }
  g.restore();
  box(330, 1040, 150, 150, 60, NAR.skin); limb(120, 1500, 380, 1160, 170, NAR.top);
  snow(t, 70);
}

const SHOT = { campus, klass, bed, off, glow1, glow2, laugh1: t => laugh(t, 0), laugh2: t => laugh(t, 1), laugh3: t => laugh(t, 2), reel, chat1, friendBed, chat2, perfect, under, hall, ceiling, raise, sheet, shock, reels, notes, results, topper, failRow, stunned, outside, lockShot };

// one word at a time, as in the reel: chunky yellow capitals, the laugh and the shocks in red
const REDW = new Set(['HUSS!', 'WHAT', 'FAILED']);
function caption(t) {
  let w = null; for (let i = 0; i < WORDS.length; i++) { const nx = WORDS[i + 1] ? WORDS[i + 1][0] : 1e9; if (t >= WORDS[i][0] - .02 && t < Math.min(nx, WORDS[i][1] + .45)) { w = WORDS[i]; break; } }
  if (!w) return;
  const s = w[2].toUpperCase().replace(/[.,?]/g, ''), p = eo(seg(t, w[0] - .02, w[0] + .1)), sc = lerp(.82, 1, p);
  const col = REDW.has(s) ? '#FF4040' : s === 'PROCESSING' ? '#CFE0FF' : '#FFD02A';
  g.save(); g.translate(540, 1330); g.scale(sc, sc); g.font = '400 112px Lilita'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.letterSpacing = '2px';
  g.lineWidth = 22; g.strokeStyle = '#2a1608'; g.strokeText(s, 0, 6); g.lineWidth = 16; g.strokeText(s, 0, 0); g.fillStyle = col; g.fillText(s, 0, 0); g.restore();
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
  g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over';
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

await Promise.all(['400 112px Lilita', '800 66px Figtree', '700 44px Figtree', 'italic 400 40px Crimson'].map(f => document.fonts.load(f)));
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
