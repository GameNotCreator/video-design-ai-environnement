// video-117 « Finals week » — page contract (render(t), DUR, READY, EV, TEXTS) for the lemo-opuscar render tools.
// Pure function of t, drawn in 2D: the reference reel's 66 shots at its cuts (finals week; the grade calculator says 147%;
// the library is full; the study guide says chapters 1 to 14; the friend who was « cooked » has a 98; a semester of
// lectures at three times speed; four energy drinks by 3 AM; « explain your reasoning »; five minutes remaining; no extra
// credit; a new major: unemployment). Boxy characters drawn in code, its one-word captions, the reel's own voice.
// Ours: after « unemployment », he finally locks his phone (red padlock), then the WeLockIn end card.
import * as ST from './story.js';
import { seg, ss, eo, eio, clamp, lerp, hash } from '/core/lib.js';
const { SH, WORDS, LOCK, T, DUR } = ST;

const W = 1080, H = 1920;
const cv = document.getElementById('c'); cv.width = W; cv.height = H;
cv.style.width = (innerWidth || W) + 'px'; cv.style.height = (innerHeight || H) + 'px';
const g = cv.getContext('2d');
const RED = '#C41919', CREAM = '#F5F0E8', LOGO_BG = '#F9EBDE', CTA = 'Download now';
// the narrator, his friend who was « cooked », the professor, the lecturer on YouTube, the man in the library
const HERO = { skin: '#F3DAC2', hair: '#5A3822', top: '#2F62D6', spiky: 1, strap: 1 };
const FRI = { skin: '#8A5A3C', hair: '#1E1A18', top: '#3E9E4E' };
const PROF = { skin: '#EBC7A4', hair: '#A9A9A9', top: '#2B2D36', tie: '#B3262B', glasses: 1, bald: 1 };
const TEACH = { skin: '#7A4E32', hair: '#1E1A18', top: '#9CC3E6' };
const OLD = { skin: '#E7C4A0', hair: '#8d8d8d', top: '#5B3F7A', hat: '#6b6b6b' };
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
function fillAll(f) { g.fillStyle = f; g.fillRect(-3000, -3000, 7080, 7920); }

// a box seen a little from above: front face (x, y, w, h), depth d going up and to the right (ax < 0: to the left)
function box(x, y, w, h, d, col, ax = .55, ay = .45) {
  const dx = d * ax, dy = d * ay, sx = dx >= 0 ? x + w : x;
  g.beginPath(); g.moveTo(sx, y); g.lineTo(sx + dx, y - dy); g.lineTo(sx + dx, y + h - dy); g.lineTo(sx, y + h); g.closePath(); g.fillStyle = shade(col, -.3); g.fill();
  g.beginPath(); g.moveTo(x, y); g.lineTo(x + dx, y - dy); g.lineTo(x + w + dx, y - dy); g.lineTo(x + w, y); g.closePath(); g.fillStyle = shade(col, .16); g.fill();
  g.fillStyle = col; g.fillRect(x, y, w, h);
}
function limb(x0, y0, x1, y1, w, col) { ln([x0, y0, x1, y1], w, shade(col, -.12), 'square'); ln([x0 - w * .12, y0 - w * .12, x1 - w * .12, y1 - w * .12], w * .7, col, 'square'); }
const hand = (x, y, s, P) => box(x - s / 2, y - s / 2, s, s, s * .4, P.skin);

// ———————————————————— the cube head ————————————————————
// o: who, eyes (dot|oval|happy|closed|half|round|up|tired), mouth (smile|grin|o|open|flat|frown|wavy|shout), angry, sad,
//    blush, bags, sweat, look [x, y], ax, d, skin (lit), cap (graduation cap)
function head(cx, cy, s, o = {}) {
  const P = o.who || HERO, d = s * (o.d ?? .42), ax = o.ax ?? .5, skin = o.skin || P.skin, ink = '#22160f';
  box(cx - s / 2, cy - s / 2, s, s, d, skin, ax);
  if (P.bald) { box(cx - s * .53, cy - s * .42, s * .12, s * .34, d * .3, P.hair, ax); box(cx + s * .41, cy - s * .42, s * .12, s * .34, d * 1.04, P.hair, ax); }
  else {
    box(cx - s * .53, cy - s * .64, s * 1.06, s * .2, d * 1.04, P.hair, ax);
    g.fillStyle = P.hair;
    const bangs = P.spiky ? [[-.53, .2], [-.36, .3], [-.14, .2], [.08, .27], [.3, .17], [.44, .23]] : [[-.53, .16], [-.3, .12], [-.05, .1], [.2, .12], [.4, .1]];
    for (const [bx, bh] of bangs) g.fillRect(cx + bx * s, cy - s * .5, s * .2, s * bh);
    if (P.spiky) for (const [bx, h, lean] of [[-.42, .3, -.25], [-.16, .42, -.1], [.1, .46, .08], [.34, .36, .22], [.5, .26, .35]]) {
      const bx0 = cx + bx * s + d * ax * .4, by0 = cy - s * .62 - d * .2;
      g.fillStyle = shade(P.hair, (bx + .5) * .25 - .1); g.beginPath(); g.moveTo(bx0 - s * .13, by0 + s * .04); g.lineTo(bx0 + lean * s * .35, by0 - h * s); g.lineTo(bx0 + s * .13, by0 + s * .04); g.fill();
    }
  }
  if (P.hat) { box(cx - s * .62, cy - s * .62, s * 1.24, s * .08, d * 1.2, P.hat, ax); box(cx - s * .42, cy - s * .92, s * .84, s * .32, d * .9, P.hat, ax); }
  if (o.cap) { box(cx - s * .46, cy - s * .72, s * .92, s * .16, d, '#1d1d24', ax); g.fillStyle = '#26262e'; g.beginPath(); g.moveTo(cx - s * .8, cy - s * .74); g.lineTo(cx + d * ax * .5, cy - s * .74 - d * .5); g.lineTo(cx + s * .8 + d * ax, cy - s * .74); g.lineTo(cx, cy - s * .62); g.fill(); ln([cx + s * .1, cy - s * .72, cx + s * .62, cy - s * .5, cx + s * .62, cy - s * .2], s * .03, '#E8C23A'); }
  g.save(); g.translate(cx, cy); g.scale(s, s);
  if (o.blush) { ell(-.3, .2, .1, .055, 'rgba(235,110,120,.55)'); ell(.3, .2, .1, .055, 'rgba(235,110,120,.55)'); }
  const lk = o.look || [0, 0];
  for (const sx of [-1, 1]) {
    const ex = .19 * sx, ey = .03;
    switch (o.eyes || 'dot') {
      case 'dot': ell(ex + lk[0] * .03, ey + lk[1] * .03, .045, .07, ink); ell(ex + lk[0] * .03 - .015, ey + lk[1] * .03 - .025, .015, .015, '#fff'); break;
      case 'oval': ell(ex, ey, .08, .1, '#fbf7f2'); ell(ex + lk[0] * .03, ey + lk[1] * .04, .04, .05, ink); ell(ex + lk[0] * .03 - .012, ey + lk[1] * .04 - .02, .012, .012, '#fff'); break;
      case 'round': ell(ex, ey, .095, .095, '#fbf7f2'); g.lineWidth = .014; g.strokeStyle = ink; g.beginPath(); g.ellipse(ex, ey, .095, .095, 0, 0, 7); g.stroke(); ell(ex, ey, .025, .025, ink); break;
      case 'happy': g.beginPath(); g.arc(ex, ey + .04, .07, Math.PI * 1.15, Math.PI * 1.85); g.strokeStyle = ink; g.lineWidth = .028; g.lineCap = 'round'; g.stroke(); break;
      case 'closed': g.beginPath(); g.arc(ex, ey - .02, .065, Math.PI * .15, Math.PI * .85); g.strokeStyle = ink; g.lineWidth = .024; g.lineCap = 'round'; g.stroke(); break;
      case 'half': ell(ex, ey + .015, .06, .04, ink); g.fillStyle = shade(skin, -.08); g.fillRect(ex - .08, ey - .06, .16, .06); ln([ex - .075, ey, ex + .075, ey - .005], .022, ink); break;
      case 'tired': { const lid = sx < 0 ? (o.twitch ?? 0) : 0; ell(ex, ey + .02, .06, .05, ink); g.fillStyle = skin; g.fillRect(ex - .09, ey - .07, .18, .07 + lid * .04); ln([ex - .08, ey + lid * .04, ex + .08, ey + lid * .04 - .01], .024, ink); break; }
      case 'up': ell(ex, ey, .075, .09, '#fbf7f2'); ell(ex, ey - .045, .035, .035, ink); break;
    }
    if (o.angry) ln([ex - .1 * sx, -.07, ex + .09 * sx, -.17], .035, ink);
    if (o.sad) ln([ex - .09 * sx, -.17, ex + .09 * sx, -.11], .028, ink);
    if (o.bags) { g.beginPath(); g.arc(ex, ey + .06, .075, Math.PI * .2, Math.PI * .8); g.strokeStyle = 'rgba(110,60,140,.75)'; g.lineWidth = .022; g.stroke(); }
    if (P.glasses) { g.strokeStyle = '#26262b'; g.lineWidth = .022; g.strokeRect(ex - .1, ey - .07, .2, .14); }
  }
  if (P.glasses) ln([-.09, .03, .09, .03], .02, '#26262b');
  if (o.sweat) { g.beginPath(); g.moveTo(.42, -.3); g.quadraticCurveTo(.5, -.16, .42, -.12); g.quadraticCurveTo(.34, -.16, .42, -.3); g.fillStyle = '#7fd0ff'; g.fill(); }
  const my = .25, mc = '#4a2018';
  switch (o.mouth || 'smile') {
    case 'smile': g.beginPath(); g.arc(0, my - .07, .09, Math.PI * .2, Math.PI * .8); g.strokeStyle = mc; g.lineWidth = .024; g.lineCap = 'round'; g.stroke(); break;
    case 'frown': g.beginPath(); g.arc(0, my + .07, .08, Math.PI * 1.2, Math.PI * 1.8); g.strokeStyle = mc; g.lineWidth = .026; g.lineCap = 'round'; g.stroke(); break;
    case 'wavy': ln([-.08, my, -.04, my - .025, 0, my, .04, my - .025, .08, my], .022, mc); break;
    case 'grin': g.beginPath(); g.moveTo(-.12, my - .03); g.lineTo(.12, my - .03); g.quadraticCurveTo(.12, my + .13, 0, my + .13); g.quadraticCurveTo(-.12, my + .13, -.12, my - .03); g.fillStyle = '#5a1f1c'; g.fill(); ell(0, my + .08, .06, .035, '#e0706e'); break;
    case 'o': ell(0, my, .035, .045, '#4a1c18'); break;
    case 'open': ell(0, my + .03, .085, .11, '#4a1c18'); ell(0, my + .1, .05, .03, '#e0706e'); break;
    case 'shout': g.beginPath(); g.moveTo(-.15, my - .05); g.lineTo(.15, my - .05); g.lineTo(.09, my + .16); g.lineTo(-.09, my + .16); g.closePath(); g.fillStyle = '#4a1c18'; g.fill(); g.fillStyle = '#fff'; g.fillRect(-.13, my - .05, .26, .04); ell(0, my + .12, .06, .03, '#e0706e'); break;
    case 'flat': ln([-.06, my, .06, my], .022, mc); break;
  }
  g.restore();
}
// head and shoulders: cx, cy = head centre, s = head size
function bust(cx, cy, s, P, e = {}) {
  const ty = cy + s * .48;
  box(cx - s * .78, ty, s * 1.56, s * 1.6, s * .45, P.top, e.ax ?? .5);
  if (P.strap) ln([cx - s * .7, ty + s * .05, cx + s * .7, ty + s * 1.4], s * .1, '#17181c', 'butt');
  if (P.tie) { g.fillStyle = '#f2f2f2'; g.beginPath(); g.moveTo(cx - s * .2, ty); g.lineTo(cx + s * .2, ty); g.lineTo(cx, ty + s * .5); g.fill(); g.fillStyle = P.tie; g.beginPath(); g.moveTo(cx - s * .05, ty + s * .04); g.lineTo(cx + s * .05, ty + s * .04); g.lineTo(cx + s * .08, ty + s * .5); g.lineTo(cx, ty + s * .6); g.lineTo(cx - s * .08, ty + s * .5); g.fill(); }
  head(cx, cy, s, Object.assign({ who: P }, e));
}
// a standing figure: cx, feet, s = head size; walk = phase (radians) or null; arms: 'down' | 'up' | 'fist'
function person(cx, feet, s, P, e = {}, walk = null, arms = 'down') {
  const sw = walk == null ? 0 : Math.sin(walk), lh = s * 1.5;
  box(cx - s * .5, feet - lh + Math.max(0, sw) * s * .1, s * .45, lh, s * .3, '#25272f'); box(cx + s * .05, feet - lh + Math.max(0, -sw) * s * .1, s * .45, lh, s * .3, '#25272f');
  const ty = feet - lh - s * 1.55;
  box(cx - s * .75, ty, s * 1.5, s * 1.6, s * .45, P.top);
  if (P.strap) ln([cx - s * .68, ty + s * .06, cx + s * .68, ty + s * 1.4], s * .1, '#17181c', 'butt');
  if (P.tie) { g.fillStyle = P.tie; g.fillRect(cx - s * .06, ty, s * .12, s * .8); }
  const ay = ty + s * .1;
  for (const sx of [-1, 1]) {
    const up = arms === 'up' || (arms === 'fist' && sx > 0);
    if (up) { box(cx + sx * s * .78 - (sx < 0 ? s * .36 : 0), ay - s * 1.3, s * .36, s * 1.35, s * .3, P.top); hand(cx + sx * s * .96, ay - s * 1.4, s * .4, P); }
    else { const k = sw * sx * s * .15; box(cx + sx * s * .78 - (sx < 0 ? s * .36 : 0) + k, ay, s * .36, s * 1.4, s * .3, P.top); hand(cx + sx * s * .96 + k, ay + s * 1.5, s * .34, P); }
  }
  head(cx, ty - s * .55, s * 1.05, Object.assign({ who: P }, e));
}
function phone(x, y, w, h, rot, screen) { g.save(); g.translate(x, y); g.rotate(rot); rr(-w / 2, -h / 2, w, h, w * .14, '#16171d'); rr(-w / 2 + w * .06, -h / 2 + w * .06, w * .88, h - w * .12, w * .1, screen); g.restore(); }
function laptop(x, y, w, toCam, scr = '#9fd3ff') {   // base front edge centred at (x, y); toCam: screen faces the camera
  box(x - w / 2, y - w * .05, w, w * .05, w * .45, '#b9bdc6');
  if (toCam) { rr(x - w * .48, y - w * .72, w * .96, w * .64, w * .03, '#2a2d35'); rr(x - w * .45, y - w * .69, w * .9, w * .58, w * .02, scr); }
  else { box(x - w * .48, y - w * .7, w * .96, w * .62, w * .04, '#8e939e'); ell(x, y - w * .4, w * .05, w * .05, 'rgba(255,255,255,.35)'); }
}
function can(x, y, s, col) { const w = s * .3; g.fillStyle = lin(x - w, 0, x + w, 0, [shade(col, -.35), shade(col, .25), col, shade(col, -.45)]); g.fillRect(x - w, y - s, 2 * w, s); ell(x, y, w, w * .3, shade(col, -.45)); ell(x, y - s, w, w * .3, '#c9c9cf'); ell(x, y - s, w * .8, w * .22, '#a9a9b2'); txt('Z', x, y - s * .5, `400 ${s * .42}px Lilita`, '#fff', 'center'); }
function night(lights, mul = '#3d4b85') {
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'multiply'; g.fillStyle = mul; g.fillRect(0, 0, W, H);
  g.globalCompositeOperation = 'screen'; for (const [x, y, r, col, a] of lights) glow(x, y, r, col, a); g.restore();
}
const push = (k, a = 1, b = 1.07) => lerp(a, b, eo(k));

// ———————————————————— rooms ————————————————————
function roomNight() { fillAll(lin(0, 0, 0, H, ['#2b2f40', '#171922'])); rr(700, 260, 250, 340, 6, '#11131c'); ln([825, 260, 825, 600, 700, 430, 950, 430], 8, '#2b2f40'); glow(825, 430, 220, 'rgba(120,140,220,A)', .12); }
function deskFront(t, k, o = {}) {   // the narrator behind his laptop, facing us, at night
  g.save(); view(push(k, o.z || 1, (o.z || 1) * 1.06), 540, o.fy || 980); roomNight();
  if (o.poster) { rr(120, 300, 300, 200, 6, '#f2e8c8'); txt(o.poster, 270, 400, '400 46px Lilita', '#a33', 'center'); }
  bust(540, 760 + (o.dy || 0), 300, HERO, o.e);
  box(-200, 1300, 1480, 800, 160, '#6b4a31');
  if (o.books) [['#d97a2b', 70], ['#3f8a4a', 60], ['#3b5bab', 80]].reduce((y, [c, h]) => { box(560, y - h, 440, h, 200, c); return y - h; }, 1300);
  if (o.laptop !== false) laptop(500, 1300, 440, false);
  if (o.redBook) { box(160, 1230, 520, 70, 220, '#b8262b'); txt('CALCULUS', 420, 1265, '400 46px Lilita', '#f2c94c', 'center'); }
  if (o.arms) { limb(330, 1060, 120, 1200, 110, HERO.top); limb(750, 1060, 960, 1200, 110, HERO.top); hand(100, 1210, 90, HERO); hand(980, 1210, 90, HERO); }
  (o.extra || (() => {}))();
  g.restore();
  night([[540, 1000, 620, 'rgba(160,200,255,A)', .2], [540, 760, 260, 'rgba(255,230,210,A)', .14]], o.mul || '#8a93c2');
}
function deskBack(t, k, o = {}) {   // the narrator seen from behind his shoulder, the laptop screen glowing
  g.save(); view(push(k, o.z || 1, (o.z || 1) * 1.05), o.fx || 540, 960); roomNight();
  box(-200, 1150, 1480, 900, 160, '#6b4a31');
  laptop(560, 1150, 620, true, o.scr || '#cfe6ff');
  if (o.scrDraw) o.scrDraw(560, 1150, 620);
  if (o.plate) { ell(250, 1200, 120, 40, '#f4f4f0'); box(190, 1150, 120, 40, 40, '#c87a3a'); }
  // back of his head and shoulders, bottom left
  box(-120, 1420, 620, 600, 160, HERO.top); ln([-100, 1440, 480, 1900], 40, '#17181c', 'butt');
  box(30, 1080, 330, 340, 140, HERO.hair); for (let i = 0; i < 6; i++) { g.fillStyle = shade(HERO.hair, i * .04 - .1); g.beginPath(); g.moveTo(40 + i * 60, 1090); g.lineTo(70 + i * 62 + (i - 2.5) * 10, 960 - hash(i) * 70); g.lineTo(110 + i * 60, 1090); g.fill(); }
  g.restore();
  night([[560, 920, 700, 'rgba(170,210,255,A)', .25]], o.mul || '#7e88b6');
}
function overhead(t, k, o = {}) {   // from above: the desk, his arms, a sheet or the laptop, the top of his head
  g.save(); view(push(k, o.z || 1, (o.z || 1) * 1.06), 540, 960, o.rot || 0);
  fillAll(o.light ? '#9a7a58' : '#5e412b');
  if (o.paper) { g.save(); g.translate(540, 1180); g.rotate(-.06); rr(-300, -380, 600, 760, 6, '#f6f4ee'); for (let i = 0; i < 9; i++) ln([-240, -260 + i * 72, 220, -260 + i * 72], 4, 'rgba(70,90,140,.35)');
    if (o.scribble) for (let i = 0; i < Math.floor(o.scribble); i++) { const y = -270 + i * 72; g.beginPath(); for (let x = -240; x < 200; x += 12) g.lineTo(x, y - 10 + Math.sin(x * .3 + i) * 10); g.strokeStyle = '#2b2f55'; g.lineWidth = 4; g.stroke(); }
    g.restore(); }
  if (o.laptop) { g.save(); g.translate(540, 1250); rr(-330, -180, 660, 360, 16, '#9aa0aa'); rr(-300, -150, 600, 300, 8, '#3a3e48'); g.restore(); rr(210, 860, 660, 60, 10, '#7b808a'); }
  if (o.cans) for (let i = 0; i < 4; i++) { ell(150 + i * 60, 1600 - (i % 2) * 40, 44, 44, ['#2f9e5a', '#8a3fb0', '#d04070', '#e0a030'][i]); ell(150 + i * 60, 1600 - (i % 2) * 40, 30, 30, '#cfcfd6'); }
  // his arms come from the top; the hand writes
  const wr = o.write ? Math.sin(t * 30) * 10 : 0;
  limb(260, 400, 380 + wr, 1060, 130, HERO.top); hand(390 + wr, 1080, 90, HERO); if (o.write) ln([420 + wr, 1080, 470 + wr, 1020], 14, '#e8c23a');
  limb(820, 400, 720, 1060, 130, HERO.top); hand(710, 1080, 90, HERO);
  // the top of his head
  const hy = o.headY ?? 520;
  box(380, hy - 170, 320, 300, 100, HERO.hair); for (let i = 0; i < 7; i++) { g.fillStyle = shade(HERO.hair, (i % 3) * .06 - .06); g.beginPath(); g.moveTo(400 + i * 42, hy - 100 + (i % 2) * 40); g.lineTo(380 + i * 46 + (i - 3) * 14, hy - 260 - hash(i + 3) * 60); g.lineTo(450 + i * 42, hy - 110); g.fill(); }
  if (o.face) { box(420, hy + 120, 240, 110, 30, HERO.skin); ell(490, hy + 170, 16, 22, '#22160f'); ell(590, hy + 170, 16, 22, '#22160f'); if (o.face === 'open') ell(540, hy + 215, 26, 18, '#4a1c18'); }
  g.restore();
  if (!o.light) night([[540, 1200, 700, 'rgba(170,210,255,A)', .2]], '#8a93c2');
}
function faceCU(t, k, e, bg = ['#2a2f45', '#14161f'], P = HERO, o = {}) {   // a big close-up of a face
  fillAll(lin(0, 0, 0, H, bg));
  const s = (o.s || 640) * push(k, 1, 1.05), sh = o.shake ? Math.sin(t * 70) * 6 : 0;
  g.save(); g.translate(540 + sh, (o.cy || 900)); g.rotate(o.rot || 0); bust(0, 0, s, P, Object.assign({ ax: .32 }, e)); g.restore();
  if (o.lit) { g.save(); g.globalCompositeOperation = 'screen'; glow(540, (o.cy || 900) + s * .5, s * 1.1, o.lit, .45); g.restore(); }
}
// a document on a monitor, seen close (the reel's screen inserts)
function doc(t, k, o, draw) {
  fillAll('#0b0c12');
  g.save(); view(push(k, o.z || 1, (o.z || 1) * 1.07), o.fx || 540, o.fy || 960, o.rot ?? -.02);
  rr(0, 330, 1080, 1260, 10, o.page || '#ffffff');
  if (o.bar) { rr(0, 330, 1080, 120, 10, o.bar); g.fillStyle = o.bar; g.fillRect(0, 400, 1080, 50); txt(o.title, 60, 392, '700 52px Figtree', '#fff'); }
  draw(); g.restore();
  glow(540, 960, 1100, 'rgba(255,255,255,A)', .04);
}
const ink = '#2b2b33';
function examPaper() {
  txt('MATH 201 – FINAL EXAM', 540, 420, '800 54px Figtree', ink, 'center');
  txt('Name: ', 60, 520, '600 40px Figtree', ink); ln([200, 540, 560, 540], 3, ink); txt('LL', 230, 515, 'italic 400 44px Crimson', '#2b3a80');
  rr(40, 580, 1000, 150, 4, '#f3e7a8'); txt('Directions: Answer all questions.', 60, 625, '600 38px Figtree', ink); txt('Show all work for full credit.', 60, 685, '600 38px Figtree', ink);
  txt('1.  Find the limit as x → 2', 60, 800, '700 48px Figtree', ink);
  txt('EXPLAIN YOUR REASONING.', 60, 880, '800 52px Figtree', '#C42A2A');
  for (let i = 0; i < 5; i++) ln([60, 990 + i * 90, 1020, 990 + i * 90], 3, '#b9b9c2');
  txt('2.', 60, 1460, '700 44px Figtree', ink); ln([110, 1480, 1020, 1480], 3, '#b9b9c2');
}

// ———————————————————— the shots ————————————————————
const S = {
  intro: (t, k) => deskFront(t, k, { e: { eyes: 'half', mouth: 'flat', bags: 1 }, z: 1.05 }),
  grave(t, k) {
    g.save(); view(push(k, 1, 1.08), 540, 1000);
    fillAll(lin(0, 0, 0, H, ['#1a2440', '#33405e'])); ell(820, 380, 70, 70, '#e9ecf5'); glow(820, 380, 300, 'rgba(200,210,255,A)', .2);
    g.fillStyle = '#2f5a35'; g.fillRect(-600, 1100, 2280, 1500);
    box(560, 700, 300, 420, 70, '#8b8f99'); g.fillStyle = '#8b8f99'; g.beginPath(); g.arc(710, 700, 150, Math.PI, 0); g.fill();
    txt('RIP', 710, 740, '400 84px Lilita', '#4a4d55', 'center'); txt('GPA', 710, 850, '400 84px Lilita', '#4a4d55', 'center');
    person(860, 1500, 110, PROF, { eyes: 'closed', mouth: 'flat' }); person(1010, 1520, 110, OLD, { eyes: 'closed', mouth: 'flat' });
    person(300, 1640, 150, HERO, { eyes: 'half', mouth: 'flat', bags: 1 });
    g.restore(); night([[820, 380, 900, 'rgba(170,190,255,A)', .35]], '#7f8bb8');
  },
  books: (t, k) => deskFront(t, k, { books: 1, laptop: false, dy: 120, e: { eyes: 'half', mouth: 'flat', bags: 1, look: [0, 1] } }),
  calc1: (t, k) => doc(t, k, { bar: '#2f62d6', title: 'Final Grade Calculator' }, calcRows),
  worry: (t, k) => faceCU(t, k, { eyes: 'oval', mouth: 'wavy', sad: 1, sweat: 1, bags: 1 }),
  calc2(t, k) { doc(t, k, { bar: '#2f62d6', title: 'Final Grade Calculator', z: 1.12, fy: 1000 }, () => { calcRows(); txt('147%', 540, 1330, '400 220px Lilita', '#D42A2A', 'center'); }); },
  error(t, k) {
    const j = Math.floor(t * 15), z = 1 + (j % 3) * .12;
    g.save(); view(z, 540 + (hash(j) - .5) * 80, 1000); fillAll('#1a1510');
    [['#b8262b', 90], ['#3b5bab', 80], ['#3f8a4a', 90], ['#d97a2b', 80]].reduce((y, [c, h]) => { box(120, y - h, 700, h, 260, c); return y - h; }, 900);
    box(-100, 900, 1300, 1100, 120, '#6b4a31');
    box(300, 1000, 480, 640, 60, '#2a2b30'); rr(340, 1040, 400, 160, 8, '#a8b89a'); txt('ERROR', 540, 1120, '400 84px Lilita', '#2b3326', 'center');
    for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) rr(350 + c * 100, 1240 + r * 90, 80, 70, 8, r === 3 && c === 3 ? '#d97a2b' : '#4a4b52');
    g.restore(); glow(540, 1100, 700, 'rgba(255,190,120,A)', .12);
  },
  fist(t, k) { g.save(); view(push(k, 1.2, 1.28), 540, 980); roomNight(); g.restore(); g.save(); view(push(k, 1.2, 1.28), 540, 980); person(540, 1900, 230, HERO, { eyes: 'happy', mouth: 'grin', angry: 1 }, null, 'fist'); g.restore(); night([[540, 900, 700, 'rgba(255,230,200,A)', .18]], '#9098c4'); },
  crowd(t, k) {
    g.save(); view(push(k, 1, 1.05), 540, 960);
    fillAll(lin(0, 0, 0, H, ['#121626', '#2a2f45'])); rr(240, 240, 600, 230, 10, '#0c0d12'); txt('NEED ON FINAL', 540, 300, '700 40px Figtree', '#d33', 'center'); txt('147%', 540, 390, '400 120px Lilita', '#ff3b3b', 'center');
    for (let r = 0; r < 4; r++) { g.fillStyle = shade('#3a3f52', r * .05); g.fillRect(-100, 700 + r * 300, 1300, 300); for (let c = -1; c < 7; c++) { const x = c * 175 + (r % 2) * 85, b = Math.abs(Math.sin(t * 9 + c + r)) * 24; person(x, 1000 + r * 300 - b, 52 + r * 10, HERO, { eyes: 'happy', mouth: 'grin' }, null, 'up'); } }
    g.restore();
  },
  walk(t, k) {
    g.save(); view(push(k, 1, 1.12), 540, 1080);
    fillAll(lin(0, 0, 0, H, ['#4aa3ee', '#bfe2f6'])); g.fillStyle = '#5bae48'; g.fillRect(-600, 1180, 2280, 1500);
    box(60, 760, 960, 420, 80, '#d9c4a0'); g.fillStyle = '#8f3a2c'; g.beginPath(); g.moveTo(30, 770); g.lineTo(540, 600); g.lineTo(1050, 770); g.fill(); rr(330, 820, 420, 70, 6, '#1F2A4D'); txt('LIBRARY', 540, 856, '400 52px Lilita', '#F2C94C', 'center', 1, 3);
    for (let i = 0; i < 6; i++) box(120 + i * 150, 920, 40, 260, 16, '#efe6d2');
    g.fillStyle = '#c9c0ae'; g.beginPath(); g.moveTo(470, 1180); g.lineTo(610, 1180); g.lineTo(900, 2200); g.lineTo(180, 2200); g.fill();
    for (const [x, y, s] of [[-40, 1300, 1.3], [1060, 1320, 1.4], [120, 1220, .8], [960, 1220, .8]]) box(x - 90 * s, y - 120 * s, 180 * s, 120 * s, 70 * s, '#3f8f3a');
    const wp = t * 7.5; person(540, 1840 - k * 60, 150, HERO, { eyes: 'dot', mouth: 'smile', angry: 1 }, wp); can(700, 1460 - k * 60 + Math.sin(wp) * 10, 110, '#2f9e5a');
    g.restore();
  },
  library(t, k) {
    g.save(); view(push(k, 1, 1.1), 540, 960);
    fillAll(lin(0, 0, 0, H, ['#5a3a24', '#3a2616']));
    for (let c = 0; c < 5; c++) { box(-40 + c * 230, 220, 200, 520, 40, '#4a2e1a'); for (let r = 0; r < 5; r++) for (let b = 0; b < 8; b++) { g.fillStyle = ['#b8443a', '#3f8a4a', '#3b5bab', '#c49a3a', '#7a4aa8'][(c + r + b) % 5]; const h = 80 - hash(c * 40 + r * 8 + b) * 20; g.fillRect(-30 + c * 230 + b * 23, 320 + r * 100 - h, 18, h); } }
    const cols = ['#c23a40', '#e0a030', '#7a4aa8', '#2E8A8F', '#d36aa0', '#3b5bab', '#4caf50'];
    for (let r = 0; r < 4; r++) { const s = 50 + r * 22, y = 900 + r * r * 70 + r * 160;
      for (let c = -2; c < 6; c++) { const x = c * (s * 4.2) + (r % 2) * s * 2 + 60, i = r * 9 + c + 20; bust(x, y - s * 1.4, s, { ...HERO, top: cols[i % 7], spiky: i % 3 === 0, hair: ['#2a1a10', '#5a3822', '#1e1a18', '#a5652e'][i % 4], strap: 0, skin: i % 4 === 1 ? '#8A5A3C' : '#F0D2B4' }, { eyes: 'dot', look: [0, 1], mouth: 'flat' }); }
      box(-200, y, 1500, 40, 160, '#8B5E3C'); }
    g.restore(); glow(540, 700, 900, 'rgba(255,210,150,A)', .12);
  },
  shout: (t, k) => { faceCU(t, k, { eyes: 'oval', mouth: 'shout', angry: 1 }, ['#5a3a24', '#2e1e12'], HERO, { s: 560, cy: 860, shake: 1 }); },
  grump(t, k) {
    g.save(); view(push(k, 1, 1.06), 540, 960); fillAll(lin(0, 0, 0, H, ['#5a3a24', '#3a2616']));
    for (const [x, y] of [[60, 1200], [800, 1150]]) { box(x - 120, y, 320, 30, 140, '#8B5E3C'); laptop(x + 40, y, 220, false); }
    bust(540, 820, 330, OLD, { eyes: 'half', angry: 1, mouth: 'frown' }); box(-100, 1400, 1300, 600, 140, '#7a5236');
    g.restore();
  },
  home: (t, k) => deskBack(t, k, { scr: '#e8eef8' }),
  guideFace: (t, k) => faceCU(t, k, { eyes: 'oval', mouth: 'smile', bags: 1, look: [0, .6] }, ['#262a3a', '#101219'], HERO, { lit: 'rgba(190,220,255,A)' }),
  guide: (t, k) => doc(t, k, { z: 1.25, fx: 620, fy: 860, bar: '#8a2c2c', title: 'MATH 201 – FINAL EXAM STUDY GUIDE' }, () => { txt('Covered:', 60, 560, '700 52px Figtree', ink); txt('Chapters 1 – 14', 60, 760, '800 150px Figtree', ink); for (let i = 0; i < 6; i++) ln([60, 960 + i * 80, 900 - hash(i) * 300, 960 + i * 80], 18, '#e4e4ea'); txt(':)', 60, 1500, '600 40px Figtree', '#999'); }),
  redBook(t, k) { fillAll('#1b1410'); g.save(); view(push(k, 1, 1.08), 540, 960); box(110, 260, 860, 1300, 120, '#b8262b'); rr(150, 300, 780, 1220, 8, '#c22e33'); txt('CALCULUS', 540, 760, '400 140px Lilita', '#F2C94C', 'center', 1, 4); txt('14 CHAPTERS', 540, 920, '400 84px Lilita', '#F2C94C', 'center', 1, 3); g.restore(); },
  frown: (t, k) => faceCU(t, k, { eyes: 'oval', mouth: 'frown', angry: 1, bags: 1 }, ['#2f6ad8', '#1e3f8a'], HERO, { s: 760, cy: 860 }),
  slam(t, k) { const h = Math.max(0, Math.sin(seg(t, 26.9, 27.25) * Math.PI)) * 40; deskFront(t, k, { laptop: false, redBook: 1, arms: 1, dy: -h, e: { eyes: 'oval', mouth: 'shout', angry: 1 } }); },
  slump: (t, k) => deskFront(t, k, { laptop: false, dy: 260, poster: 'STUDY GUIDE', e: { eyes: 'closed', mouth: 'flat', bags: 1 } }),
  lockers1: (t, k) => lockers(t, k, { eyes: 'dot', mouth: 'flat' }, { eyes: 'half', mouth: 'frown', sad: 1 }),
  grades: (t, k) => doc(t, k, { bar: '#2c8a4a', title: 'Student Portal – Grades' }, () => { txt('MATH 201', 540, 620, '800 80px Figtree', ink, 'center'); txt('98%', 540, 960, '400 330px Lilita', '#2fa04f', 'center'); }),
  angry98: (t, k) => faceCU(t, k, { eyes: 'half', mouth: 'wavy', angry: 1, bags: 1 }, ['#3a3f52', '#1c1f2a'], HERO, { s: 700, cy: 920 }),
  friendCalc(t, k) { g.save(); view(push(k, 1, 1.06), 540, 960); fillAll(lin(0, 0, 0, H, ['#c9d0d8', '#aab3be'])); bust(560, 800, 300, FRI, { eyes: 'dot', look: [-.5, 1], mouth: 'flat' }); box(-100, 1250, 1300, 700, 150, '#e9edf1'); box(300, 1140, 260, 110, 120, '#2a2b30'); rr(320, 1150, 160, 50, 4, '#a8b89a'); g.restore(); },
  dead(t, k) { fillAll('#2a2b30'); rr(60, 300, 960, 1320, 30, '#8ea08a'); if (k < .25) txt('98', 900, 960, '400 300px Lilita', 'rgba(30,40,30,.8)', 'right'); },
  lockers2: (t, k) => lockers(t, k, { eyes: 'half', mouth: 'flat', angry: 1 }, { eyes: 'dot', mouth: 'smile' }),
  lecture1: (t, k) => lecture(t, k, PROF, false),
  notes: (t, k) => overhead(t, k, { paper: 1, write: 1, scribble: 1 + k * 8 }),
  headDown: (t, k) => overhead(t, k, { laptop: 1, headY: 1000, z: 1.05 }),
  problem: (t, k) => doc(t, k, { page: '#efe9da' }, () => { txt('Practice Problem 1', 540, 470, '800 64px Figtree', ink, 'center'); txt('y = sin(x²) · eˣ', 540, 640, '600 74px Figtree', ink, 'center'); txt('?', 540, 1100, '400 420px Lilita', '#2f62d6', 'center'); }),
  lecture2: (t, k) => lecture(t, k, TEACH, true),
  crush: (t, k) => faceCU(t, k, { eyes: 'oval', mouth: 'smile', blush: 1, bags: 1, look: [0, .3] }, ['#3a3350', '#1a1724'], HERO, { lit: 'rgba(255,200,220,A)' }),
  eat(t, k) { g.save(); view(push(k, 1, 1.06), 540, 960); roomNight(); bust(520, 820, 320, HERO, { eyes: 'dot', look: [.6, .5], mouth: Math.floor(t * 6) % 2 ? 'o' : 'flat' }); box(-100, 1250, 1300, 700, 150, '#6b4a31'); ell(560, 1260, 220, 60, '#f4f4f0'); box(470, 1190, 180, 60, 70, '#c87a3a'); g.restore(); night([[700, 900, 700, 'rgba(170,210,255,A)', .2]], '#8a93c2'); },
  behind1: (t, k) => deskBack(t, k, { scrDraw: (x, y, w) => { rr(x - 200, y - 380, 400, 230, 6, '#eef2f8'); txt('3x', x + 160, y - 160, '800 40px Figtree', '#d33', 'center'); } }),
  laptopDark: (t, k) => deskBack(t, k, { z: 1.15, fx: 600, scr: '#24324a', mul: '#5a6490' }),
  portrait(t, k) {
    g.save(); view(push(k, 1, 1.08), 540, 960); fillAll(lin(0, 0, 0, H, ['#3b3550', '#262236']));
    rr(140, 180, 200, 180, 4, '#ffd56a'); txt('FINAL', 240, 270, '400 40px Lilita', '#c33', 'center');
    box(280, 420, 560, 760, 40, '#c9a24a'); rr(320, 460, 480, 680, 4, '#dfe9f2'); bust(560, 760, 240, TEACH, { eyes: 'dot', mouth: 'smile' });
    g.fillStyle = '#ff6b9a'; g.beginPath(); g.moveTo(560, 640); g.bezierCurveTo(470, 560, 460, 500, 520, 490); g.bezierCurveTo(545, 486, 560, 510, 560, 520); g.bezierCurveTo(560, 510, 575, 486, 600, 490); g.bezierCurveTo(660, 500, 650, 560, 560, 640); g.fill();
    box(-100, 1180, 1300, 800, 150, '#5e412b'); can(830, 1400, 260, '#2f62d6');
    g.restore();
  },
  tuition(t, k) {
    g.save(); view(push(k, 1, 1.05), 540, 1000); fillAll(lin(0, 0, 0, H, ['#c9c4b8', '#a8a294'])); g.fillStyle = '#7d6a55'; g.fillRect(-400, 1500, 1880, 800);
    person(320, 1720, 150, HERO, { eyes: 'oval', mouth: 'open', angry: 1 }); person(780, 1720, 150, TEACH, { eyes: 'oval', mouth: 'o' });
    const hx = lerp(420, 600, eio(seg(t, 47.2, 47.8))); limb(400, 1260, hx, 1250, 60, HERO.top); hand(hx, 1250, 54, HERO); g.save(); g.translate(hx + 50, 1230); g.rotate(-.3); rr(-70, -40, 140, 80, 6, '#6fbf6a'); rr(-58, -28, 116, 56, 4, '#8fd88a'); txt('$', 0, 2, '400 48px Lilita', '#2f7a33', 'center'); g.restore();
    g.restore();
  },
  cans(t, k) { fillAll(lin(0, 0, 0, H, ['#16181f', '#0b0c10'])); g.save(); view(push(k, 1, 1.08), 540, 1000); can(380, 1400, 520, '#2f9e5a'); can(720, 1460, 520, '#8a3fb0'); g.restore(); glow(540, 1000, 800, 'rgba(160,200,255,A)', .1); },
  clock3: (t, k) => wallClock(t, k, true),
  headTop: (t, k) => overhead(t, k, { laptop: 1, headY: 760, z: 1.1 }),
  eyeCU: (t, k) => faceCU(t, k, { eyes: 'tired', mouth: 'flat', bags: 1, twitch: Math.abs(Math.sin(t * 40)) }, ['#2a2f45', '#14161f'], HERO, { s: 1300, cy: 1100 }),
  eyeGraph(t, k) {
    fillAll('#9aa0a8'); rr(40, 500, 1000, 700, 8, '#2a2d33'); rr(60, 540, 400, 80, 6, '#C42A2A'); txt('EYE ACTIVITY', 260, 580, '400 54px Lilita', '#fff', 'center');
    g.beginPath(); for (let x = 60; x < 1020; x += 6) g.lineTo(x, 900 + Math.sin(x * .9 + t * 60) * (60 + 140 * hash(Math.floor(x / 6) + Math.floor(t * 20)))); g.strokeStyle = '#ff3030'; g.lineWidth = 5; g.stroke();
  },
  heart(t, k) {
    const b = 1 + .06 * Math.abs(Math.sin(t * 9)); fillAll(lin(0, 0, 0, H, ['#7a1420', '#3a0810']));
    g.save(); g.translate(540, 900); g.scale(b, b); g.fillStyle = '#b8202e'; g.beginPath(); g.moveTo(0, 520); g.bezierCurveTo(-720, 0, -560, -560, -200, -520); g.bezierCurveTo(-90, -510, 0, -420, 0, -330); g.bezierCurveTo(0, -420, 90, -510, 200, -520); g.bezierCurveTo(560, -560, 720, 0, 0, 520); g.fill(); g.restore();
    if (t > 54.6) { const d = Math.abs(Math.sin(t * 11)); person(540, 1500, 120, { ...FRI, top: '#F2C230' }, { eyes: 'happy', mouth: 'grin' }); txt('23', 540, 1180, '400 80px Lilita', '#7a1420', 'center'); ell(700, 1500 - d * 260, 46, 46, '#e0701e'); }
  },
  hussFace: (t, k) => faceCU(t, k, { eyes: 'round', mouth: 'o', sweat: 1 }, ['#3a2a2a', '#1c1414'], HERO, { s: 620, cy: 860, shake: 1 }),
  sunset(t, k) { g.save(); view(push(k, 1, 1.08), 540, 1100); fillAll(lin(0, 0, 0, H, ['#f2a06a', '#ffd9a8'])); ell(780, 900, 130, 130, '#fff1c8'); g.fillStyle = '#5c8c48'; g.fillRect(-600, 1200, 2280, 1500); for (const x of [-80, 1100]) box(x - 120, 1060, 240, 140, 90, '#4a7a3a'); person(540, 1820, 160, HERO, { eyes: 'half', mouth: 'flat', bags: 1 }, t * 6); g.restore(); },
  examHall: (t, k) => hall(t, k, false),
  paper1: (t, k) => doc(t, k, { page: '#efe9da', z: 1.4, fx: 520, fy: 700 }, examPaper),
  examFace: (t, k) => examDesk(t, k, { eyes: 'half', mouth: 'flat', bags: 1, look: [0, 1] }),
  pink1: (t, k) => pinkRoom(t, k, true),
  pink2: (t, k) => pinkRoom(t, k, false),
  paper2: (t, k) => doc(t, k, { page: '#efe9da', z: 1.2, fx: 560, fy: 900 }, examPaper),
  clock: (t, k) => wallClock(t, k, false),
  examBack: (t, k) => hall(t, k, true),
  paper3: (t, k) => doc(t, k, { page: '#efe9da', z: 1.0, fx: 540, fy: 960 }, examPaper),
  directions: (t, k) => overhead(t, k, { light: 1, paper: 1, face: 'open', headY: 520, z: 1.05 }),
  prof1(t, k) { g.save(); view(push(k, 1, 1.06), 540, 960); fillAll(lin(0, 0, 0, H, ['#d9d6cc', '#bdb8aa'])); bust(760, 820, 280, PROF, { eyes: 'dot', mouth: 'flat' }); bust(300, 980, 320, HERO, { eyes: 'oval', mouth: 'flat', look: [1, -.3], ax: -.5 }); g.restore(); },
  email1: (t, k) => doc(t, k, { z: 1.15, fx: 520, fy: 880 }, () => { txt('New Message', 60, 400, '800 56px Figtree', ink); txt('To:  Professor Harlow', 60, 520, '500 44px Figtree', '#555'); txt('Subject:  Extra Credit Inquiry', 60, 600, '500 44px Figtree', '#555'); ln([40, 650, 1040, 650], 3, '#ddd'); txt('Professor Harlow,', 60, 740, '500 48px Figtree', ink); txt('I AM BEGGING', 60, 840, '800 56px Figtree', '#C42A2A'); if (Math.floor(t * 3) % 2) ln([440, 815, 440, 865], 4, ink); }),
  glowFace(t, k) { faceCU(t, k, { eyes: 'half', mouth: 'flat', bags: 1, look: [0, 1], skin: shade(HERO.skin, .25) }, ['#101219', '#06070a'], HERO, { s: 720, cy: 980, lit: 'rgba(220,235,255,A)' }); },
  email2: (t, k) => doc(t, k, { z: 1.1, fx: 540, fy: 820 }, () => { txt('RE: Extra Credit Inquiry', 60, 420, '800 56px Figtree', ink); ln([40, 480, 1040, 480], 3, '#ddd'); txt('Extra credit requests should have been', 60, 580, '500 46px Figtree', ink); txt('made earlier in the semester.', 60, 650, '500 46px Figtree', ink); txt('– Harlow', 60, 780, 'italic 400 54px Crimson', ink); }),
  mad1: (t, k) => faceCU(t, k, { eyes: 'dot', mouth: 'flat', angry: 1, bags: 1 }, ['#2f6ad8', '#1e3f8a'], HERO, { s: 760, cy: 900 }),
  mad2: (t, k) => faceCU(t, k, { eyes: 'oval', mouth: 'shout', angry: 1 }, ['#1c1f2a', '#0c0d12'], HERO, { s: 700, cy: 900, shake: 1 }),
  profSide(t, k) { g.save(); view(push(k, 1, 1.05), 540, 960); fillAll(lin(0, 0, 0, H, ['#d9c9a8', '#b9a888'])); person(300, 1750, 150, PROF, { eyes: 'dot', mouth: 'flat' }); person(760, 1750, 150, HERO, { eyes: 'oval', mouth: 'shout', angry: 1 }, null, 'fist'); g.restore(); },
  behind2: (t, k) => deskBack(t, k, { scr: '#e8eef8' }),
  major(t, k) {
    doc(t, k, { bar: '#6a3fb0', title: 'Academic Portal – Change Major' }, () => {
      const L = ['Computer Science', 'Economics', 'Nursing', 'Psychology', 'Unemployment (B.S.)', 'Biology'];
      L.forEach((s, i) => { const y = 560 + i * 130, on = i === 4 && t > 80.0; if (on) rr(40, y - 55, 1000, 110, 10, '#e8dcff'); txt(s, 80, y, (on ? '800' : '500') + ' 54px Figtree', ink); });
      const cx = lerp(900, 640, eio(seg(t, 79.3, 80.0))), cy = lerp(1500, 1100, eio(seg(t, 79.3, 80.0)));
      g.fillStyle = '#111'; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx, cy + 80); g.lineTo(cx + 22, cy + 62); g.lineTo(cx + 50, cy + 58); g.closePath(); g.fill();
    });
  },
  grad1(t, k) {
    g.save(); view(push(k, 1, 1.06), 540, 1000); fillAll(lin(0, 0, 0, H, ['#3a2a6a', '#5a3a9a'])); rr(-100, 360, 1280, 170, 8, '#2a1d4f'); txt('CONGRATULATIONS CLASS OF 2026', 540, 445, '400 62px Lilita', '#F2C94C', 'center', 1, 2);
    box(-200, 1500, 1480, 500, 120, '#6a4a2a');
    person(360, 1560, 140, PROF, { eyes: 'dot', mouth: 'smile' }); person(720, 1560, 140, HERO, { eyes: 'half', mouth: 'flat', bags: 1, cap: 1 });
    g.save(); g.translate(560, 1080); rr(-80, -50, 160, 100, 6, '#f3ecd8'); g.restore();
    for (let i = 0; i < 7; i++) bust(i * 170 + 20, 1830, 110, { ...HERO, top: '#3a2a5a', strap: 0, hair: ['#2a1a10', '#5a3822', '#1e1a18'][i % 3] }, { cap: 1 });
    g.restore();
  },
  grad2(t, k) {
    g.save(); view(push(k, 1, 1.06), 540, 960); fillAll(lin(0, 0, 0, H, ['#3a2a6a', '#5a3a9a']));
    person(220, 1900, 150, PROF, { eyes: 'dot', mouth: 'smile' }); person(860, 1900, 150, FRI, { eyes: 'happy', mouth: 'grin', cap: 1 });
    bust(540, 640, 220, HERO, { eyes: 'half', mouth: 'flat', bags: 1, cap: 1 });
    rr(250, 940, 580, 420, 8, '#f6efdc'); g.strokeStyle = '#c9a24a'; g.lineWidth = 10; g.strokeRect(270, 960, 540, 380);
    txt('BACHELOR OF SCIENCE', 540, 1060, '700 44px Crimson', ink, 'center'); txt('in', 540, 1130, 'italic 400 40px Crimson', ink, 'center'); txt('UNEMPLOYMENT', 540, 1210, '700 64px Crimson', ink, 'center'); ell(720, 1290, 34, 34, '#c42a2a');
    limb(330, 1140, 260, 1000, 70, HERO.top); limb(750, 1140, 820, 1000, 70, HERO.top);
    g.restore();
  },
  lockShot(t, k) {   // ours: the narrator's phone, the feed, then the red padlock
    fillAll(lin(0, 0, 0, H, ['#3a2a6a', '#22163f']));
    const p = ss(seg(t, LOCK, LOCK + .25));
    g.save(); g.translate(540, 900); g.rotate(-.08);
    rr(-210, -380, 420, 760, 56, '#14161f');
    const scr = p > 0 ? `rgb(${Math.round(lerp(255, 34, p))},${Math.round(lerp(255, 8, p))},${Math.round(lerp(255, 10, p))})` : '#ffffff';
    rr(-190, -360, 380, 720, 42, scr);
    if (p < 1) { g.save(); g.globalAlpha = 1 - p; g.beginPath(); g.roundRect(-190, -360, 380, 720, 42); g.clip(); rr(-190, -360, 380, 90, 0, '#d33'); txt('3x', 120, -315, '800 40px Figtree', '#fff', 'center'); rr(-160, -240, 320, 200, 8, '#e8eef4'); bust(-40, -150, 60, TEACH, { eyes: 'dot' }); rr(-160, 0, 320, 20, 6, '#ddd'); rr(-160, 40, 220, 20, 6, '#ddd'); g.restore(); }
    if (p > 0) { g.save(); g.globalCompositeOperation = 'screen'; glow(0, 0, 360, 'rgba(196,25,25,A)', .55 * p); g.restore(); g.save(); g.globalAlpha = p; g.shadowColor = 'rgba(196,25,25,1)'; g.shadowBlur = 30; rr(-62, -10, 124, 100, 16, RED); g.beginPath(); g.arc(0, -10, 42, Math.PI, 0); g.strokeStyle = RED; g.lineWidth = 20; g.stroke(); g.restore(); }
    g.restore();
    box(330, 1060, 150, 150, 60, HERO.skin); limb(140, 1560, 380, 1180, 170, HERO.top);
  },
};
function calcRows() {
  [['Current grade', '50%'], ['Grade you want', '64.5%'], ['Final is worth', '15%']].forEach(([a, b], i) => { const y = 580 + i * 130; txt(a, 60, y, '500 50px Figtree', '#444'); rr(620, y - 45, 400, 90, 6, '#f2f4f8'); g.strokeStyle = '#c9cfdb'; g.lineWidth = 3; g.strokeRect(620, y - 45, 400, 90); txt(b, 650, y, '700 52px Figtree', ink); });
  txt('You need on your final:', 540, 1080, '600 50px Figtree', '#444', 'center');
}
function lockers(t, k, eh, ef) {
  g.save(); view(push(k, 1, 1.06), 540, 980); fillAll('#c8ccd2');
  for (let i = -1; i < 7; i++) { box(i * 170, 260, 160, 980, 20, '#3557b8'); for (let j = 0; j < 4; j++) rr(i * 170 + 40, 320 + j * 24, 80, 10, 4, '#24408f'); }
  g.fillStyle = '#9aa0a8'; g.fillRect(-200, 1240, 1480, 800); box(-60, 1300, 1200, 60, 160, '#8B5E3C');
  bust(300, 1010, 220, HERO, Object.assign({ look: [1, 0] }, eh)); bust(760, 1010, 220, FRI, ef); box(620, 1300, 280, 22, 120, '#ddd');
  g.restore();
}
function lecture(t, k, P, curve) {
  fillAll('#0b0c12'); rr(0, 480, 1080, 820, 0, '#222'); g.save(); g.beginPath(); g.rect(0, 480, 1080, 760); g.clip();
  g.save(); view(push(k, 1, 1.08), 540, 860); fillAll('#d8d4c6'); rr(80, 560, 920, 520, 6, '#f6f6f2');
  if (curve) { ln([180, 1000, 900, 1000], 4, '#333'); ln([200, 1040, 200, 600], 4, '#333'); g.beginPath(); g.moveTo(220, 990); g.quadraticCurveTo(560, 960, 880, 640); g.strokeStyle = '#c33'; g.lineWidth = 6; g.stroke(); }
  else for (let i = 0; i < 4; i++) { txt(['∫ f(x)dx = F', 'dy/dx = 2x', 'lim x→a', 'f′(x) = …'][i], 160, 640 + i * 100, '500 44px Figtree', '#334'); txt(['F(b) − F(a)', 'u = g(x)', 'Σ aₙ', 'e^{x}'][i], 620, 640 + i * 100, '500 44px Figtree', '#334'); }
  const x = curve ? 260 : 760, sway = Math.sin(t * 2) * 14; person(x + sway, 1220, 70, P, { eyes: 'dot', mouth: Math.floor(t * 5) % 2 ? 'o' : 'flat' }, null, curve ? 'fist' : 'down');
  g.restore(); g.restore();
  rr(0, 1240, 1080, 60, 0, '#181818'); rr(30, 1264, 1020, 8, 4, '#555'); rr(30, 1264, 1020 * (.15 + k * .1), 8, 4, '#ff2d2d'); txt('3x', 1020, 1210, '800 40px Figtree', '#fff', 'right');
}
function wallClock(t, k, dark) {
  g.save(); view(push(k, 1, 1.08), 540, 960); fillAll(dark ? lin(0, 0, 0, H, ['#20232e', '#101218']) : lin(0, 0, 0, H, ['#d8d6ce', '#bcb9ae']));
  const cx = dark ? 540 : 620, cy = dark ? 620 : 900, r = dark ? 170 : 300;
  ell(cx, cy, r, r, dark ? '#d8d8dc' : '#f4f4f2'); g.strokeStyle = '#2b2b33'; g.lineWidth = r * .06; g.beginPath(); g.arc(cx, cy, r, 0, 7); g.stroke();
  for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; ln([cx + Math.sin(a) * r * .8, cy - Math.cos(a) * r * .8, cx + Math.sin(a) * r * .9, cy - Math.cos(a) * r * .9], r * .03, '#2b2b33'); }
  const hm = dark ? [3, 0 + t * .4] : [11, 55 + seg(t, 63.3, 64.37) * .5], ah = (hm[0] + hm[1] / 60) / 12 * Math.PI * 2, am = hm[1] / 60 * Math.PI * 2;
  ln([cx, cy, cx + Math.sin(ah) * r * .5, cy - Math.cos(ah) * r * .5], r * .07, '#22222a'); ln([cx, cy, cx + Math.sin(am) * r * .78, cy - Math.cos(am) * r * .78], r * .045, '#22222a');
  if (dark) { box(-100, 1300, 1300, 700, 150, '#4a3220'); laptop(420, 1300, 420, false); ['#2f9e5a', '#8a3fb0', '#d04070', '#e0a030'].forEach((c, i) => can(700 + i * 80, 1300, 140, c)); }
  g.restore(); if (dark) night([[540, 1100, 700, 'rgba(170,210,255,A)', .18]], '#8a93c2');
}
function hall(t, k, back) {
  g.save(); view(push(k, 1, 1.06), 540, 960); fillAll(lin(0, 0, 0, H, ['#e4e2da', '#c9c6bc']));
  rr(200, 280, 680, 330, 8, '#2F5E43'); rr(190, 270, 700, 14, 4, '#8b6a4a'); txt('FINAL EXAM', 540, 380, '400 60px Lilita', '#f2f2ea', 'center'); txt('NO PHONES', 540, 470, '400 52px Lilita', '#f2f2ea', 'center');
  person(back ? 820 : 900, 940, 90, PROF, { eyes: 'dot', mouth: 'flat' });
  g.fillStyle = '#b9aa98'; g.fillRect(-200, 900, 1480, 1300);
  const cols = ['#3E9E4E', '#7a4aa8', '#c23a40', '#e0a030', '#2E8A8F', '#3b5bab'];
  for (let r = 0; r < 4; r++) { const s = .5 + r * .28, y = 1000 + r * 200 * (1 + r * .3);
    for (let c = -2; c <= 2; c++) { const x = 540 + c * 330 * s, i = r * 7 + c + 10, me = !back && r === 3 && c === 0;
      bust(x, y - 210 * s, 110 * s, me ? HERO : { ...HERO, top: cols[(i + 6) % 6], spiky: 0, strap: 0, hair: ['#2a1a10', '#1e1a18', '#a5652e'][i % 3], skin: i % 3 === 1 ? '#8A5A3C' : '#F0D2B4' }, { eyes: back ? 'closed' : 'dot', look: [0, 1], mouth: 'flat' });
      box(x - 140 * s, y - 60 * s, 280 * s, 30 * s, 100 * s, '#8B5E3C'); box(x - 60 * s, y - 62 * s, 100 * s, 4 * s, 50 * s, '#f4f4f0'); }
  }
  g.restore();
}
function examDesk(t, k, e) { g.save(); view(push(k, 1, 1.06), 540, 960); fillAll(lin(0, 0, 0, H, ['#e4e2da', '#c9c6bc'])); bust(480, 820, 300, HERO, e); box(-100, 1250, 1300, 700, 150, '#8B5E3C'); g.save(); g.translate(560, 1320); g.rotate(-.1); rr(-200, -60, 400, 260, 4, '#f6f4ee'); g.restore(); box(860, 1120, 240, 160, 60, '#555c66'); g.restore(); }
function pinkRoom(t, k, prof) {
  g.save(); view(push(k, 1, 1.06), 540, 960); fillAll('#d88ea0');
  for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) for (let q = 0; q < 3; q++) { g.beginPath(); g.arc(140 + c * 270, 300 + r * 260, 110 - q * 30, 0, 7); g.strokeStyle = '#c77a8e'; g.lineWidth = 14; g.stroke(); }
  g.fillStyle = '#c4798b'; g.fillRect(-200, 1100, 1480, 1000);
  if (prof) { bust(540, 860, 180, PROF, { eyes: 'dot', mouth: 'flat' }); box(260, 1050, 560, 260, 120, '#6a3a26'); for (const x of [120, 920]) person(x, 1620, 110, HERO, { eyes: 'dot', mouth: 'flat' }); }
  else { box(260, 620, 520, 560, 140, '#8a8a90'); box(200, 1180, 640, 160, 160, '#7a7a80'); box(300, 1340, 60, 300, 30, '#555'); box(680, 1340, 60, 300, 30, '#555'); }
  g.restore();
}

// one word at a time, as in the reel: chunky capitals, yellow then green
const GREEN = new Set(['HUSS!', '147%']);
function caption(t) {
  let w = null, wi = 0; for (let i = 0; i < WORDS.length; i++) { const nx = WORDS[i + 1] ? WORDS[i + 1][0] : 1e9; if (t >= WORDS[i][0] - .02 && t < Math.min(nx, WORDS[i][1] + .45)) { w = WORDS[i]; wi = i; break; } }
  if (!w || t > 82.3) return;
  let s = w[2].toUpperCase().replace(/[,.?]/g, ''); if (s !== 'HUSS!') s = s.replace(/!/g, '');
  const p = eo(seg(t, w[0] - .02, w[0] + .1)), sc = lerp(.82, 1, p);
  const col = GREEN.has(s) || wi % 2 ? '#8BF03A' : '#FFD02A';
  let fs = 112; g.font = `400 ${fs}px Lilita`; const mw = g.measureText(s).width; if (mw > 900) fs = Math.floor(fs * 900 / mw);
  g.save(); g.translate(540, 1330); g.scale(sc, sc); g.font = `400 ${fs}px Lilita`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.letterSpacing = '2px';
  g.lineWidth = 22; g.strokeStyle = '#1c1408'; g.strokeText(s, 0, 6); g.lineWidth = 16; g.strokeText(s, 0, 0); g.fillStyle = col; g.fillText(s, 0, 0); g.restore();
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
  g.fillStyle = '#000'; g.fillRect(0, 0, W, H);
  if (t >= T.card) { endCard(t); return; }
  const s = SH.find(s => t >= s[1] && t < s[2]) || SH[SH.length - 1];
  g.save(); S[s[0]](t, clamp((t - s[1]) / (s[2] - s[1]), 0, 1)); g.restore();
  g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; noGlow();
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

await Promise.all(['400 112px Lilita', '800 66px Figtree', '700 44px Figtree', '500 44px Figtree', 'italic 400 40px Crimson', '700 44px Crimson'].map(f => document.fonts.load(f)));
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
