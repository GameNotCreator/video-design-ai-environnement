// video-106 « Tout ce que tu crois » — page contract (render(t), DUR, READY, EV, TEXTS) for the lemo-opuscar render tools.
// Pure function of t, drawn in 2D: the reference reel's one selfie shot at night (she talks straight into the phone,
// leans in, points, then steps back), her mouth driven by the loudness of the voice (mouth.json, 30 per second).
// Ours: a pointing finger where the reel shows the middle one; at the end she locks her phone before raising her arms.
import * as ST from './story.js';
import { seg, ss, eo, eio, clamp, lerp, hash } from '/core/lib.js';
const { CAPS, NODS, POSE, BACK, SHADES, LOCK, ARMS, T, DUR } = ST;

const W = 1080, H = 1920;
const cv = document.getElementById('c'); cv.width = W; cv.height = H;
cv.style.width = (innerWidth || W) + 'px'; cv.style.height = (innerHeight || H) + 'px';
const g = cv.getContext('2d');
const RED = '#C41919', CREAM = '#F5F0E8', LOGO_BG = '#F9EBDE', CTA = 'Download now';
const SKIN = '#e9bb9b', SKIN2 = '#d9a383', HAIR = '#5b3a24', HAIR2 = '#8a5d38', JKT = '#141416', JKT2 = '#24242a';
let logo, badge, MOUTH = [];
function noGlow() { g.shadowBlur = 0; g.shadowColor = 'rgba(0,0,0,0)'; g.shadowOffsetY = 0; }
function ln(pts, w, c) { g.beginPath(); g.moveTo(pts[0], pts[1]); for (let i = 2; i < pts.length; i += 2) g.lineTo(pts[i], pts[i + 1]); g.strokeStyle = c; g.lineWidth = w; g.lineCap = 'round'; g.lineJoin = 'round'; g.stroke(); }
function rr(x, y, w, h, r, fill) { g.beginPath(); g.roundRect(x, y, w, h, r); g.fillStyle = fill; g.fill(); }
function ell(x, y, rx, ry, rot, fill) { g.beginPath(); g.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2); g.fillStyle = fill; g.fill(); }
function lin(x0, y0, x1, y1, stops) { const gr = g.createLinearGradient(x0, y0, x1, y1); stops.forEach((c, i) => gr.addColorStop(i / (stops.length - 1), c)); return gr; }
function glow(x, y, r, col, a) { const gr = g.createRadialGradient(x, y, 1, x, y, r); gr.addColorStop(0, col.replace('A', a)); gr.addColorStop(1, col.replace('A', 0)); g.fillStyle = gr; g.fillRect(x - r, y - r, 2 * r, 2 * r); }
function limb(x0, y0, x1, y1, w0, w1, col) {
  const a = Math.atan2(y1 - y0, x1 - x0), n = a + Math.PI / 2;
  g.beginPath(); g.moveTo(x0 + Math.cos(n) * w0 / 2, y0 + Math.sin(n) * w0 / 2); g.lineTo(x1 + Math.cos(n) * w1 / 2, y1 + Math.sin(n) * w1 / 2);
  g.arc(x1, y1, w1 / 2, n, n + Math.PI, true); g.lineTo(x0 - Math.cos(n) * w0 / 2, y0 - Math.sin(n) * w0 / 2); g.arc(x0, y0, w0 / 2, n + Math.PI, n, true);
  g.fillStyle = col; g.fill();
}
const mouthAt = t => { const i = clamp(t * 30, 0, MOUTH.length - 1), a = MOUTH[Math.floor(i)] || 0, b = MOUTH[Math.ceil(i)] || 0; return lerp(a, b, i % 1); };

// ———————————————————— the night street behind her ————————————————————
function street(t, far) {
  g.fillStyle = lin(0, 0, 0, 1100, ['#070912', '#121528']); g.fillRect(0, 0, W, H);
  const px = Math.sin(t * .7) * 10 * (1 - far);
  g.save(); g.translate(px, 0);
  // the old building, its lit windows
  g.fillStyle = '#2a2420'; g.beginPath(); g.moveTo(170, 980); g.lineTo(170, 420); g.lineTo(300, 360); g.lineTo(330, 250); g.lineTo(380, 360); g.lineTo(720, 360); g.lineTo(760, 230); g.lineTo(800, 360); g.lineTo(920, 420); g.lineTo(920, 980); g.fill();
  for (let r = 0; r < 6; r++) for (let c = 0; c < 9; c++) { const x = 200 + c * 80, y = 430 + r * 88, on = hash(r * 9 + c) > .25; rr(x, y, 44, 60, 6, on ? 'rgba(255,205,120,.85)' : '#1a1512'); }
  glow(540, 650, 600, 'rgba(255,190,110,A)', .18);
  for (const x of [60, 1000]) { ln([x, 1000, x, 520], 8, '#3a3a40'); glow(x, 520, 90, 'rgba(255,225,170,A)', .9); }
  // the fair: a lit barrier, colour bulbs
  g.fillStyle = '#1b1d26'; g.fillRect(0, 930, W, 120);
  for (let i = 0; i < 40; i++) { const x = 14 + i * 27, c = ['#ffd27a', '#7ad0ff', '#ff9ad0', '#9cf29a'][i % 4]; ell(x, 950 + (i % 2) * 8, 6, 6, 0, c); glow(x, 950, 22, 'rgba(255,230,180,A)', .25); }
  for (let i = 0; i < 8; i++) { ln([i * 150 + 20, 1000, i * 150 + 20, 1050], 6, '#c9c9cf'); ln([i * 150 + 20, 1010, i * 150 + 150, 1010], 4, '#c9c9cf'); }
  for (let i = 0; i < 6; i++) { const x = 90 + i * 180 + 40 * hash(i + 3); ell(x, 980, 16, 18, 0, '#0a0a10'); rr(x - 20, 996, 40, 90, 14, '#0a0a10'); }
  g.restore();
  g.fillStyle = lin(0, 1050, 0, H, ['#2a2a30', '#18181c']); g.fillRect(0, 1050, W, H - 1050);
  for (let i = 0; i < 5; i++) ln([0, 1180 + i * 150, W, 1150 + i * 150], 2, 'rgba(255,255,255,.04)');
}

// ———————————————————— her (local units: head centre at 0,0; feet at y 1750) ————————————————————
function hand(x, y, s, rot, kind) {
  g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s);
  ell(0, 0, 44, 50, 0, SKIN2);
  if (kind === 'you') {   // pointing straight at the camera: fingertip and nail seen end-on, the other fingers curled under
    for (let i = 0; i < 3; i++) ell(-4 + i * 14, 30 + i * 4, 15, 12, 0, SKIN);
    ell(-6, -14, 30, 28, 0, SKIN); ell(-6, -20, 15, 12, 0, '#f6d6c4'); ln([-28, 4, -6, 12, 16, 4], 3, 'rgba(150,90,70,.45)');
    ell(-44, 14, 14, 26, .5, SKIN); g.restore(); return;
  }
  if (kind === 'point') { limb(-4, -40, -4, -130, 26, 22, SKIN); for (let i = 0; i < 3; i++) ell(14 + i * 4, -36 + i * 18, 18, 14, 0, SKIN2); }
  else if (kind === 'palm') { for (let i = 0; i < 4; i++) limb(-27 + i * 18, -40, -30 + i * 20, -100 - (i % 2) * 10, 17, 14, SKIN); ell(0, -6, 34, 30, 0, '#f2c7aa'); }
  else for (let i = 0; i < 4; i++) limb(-27 + i * 18, -40, -27 + i * 18, -80, 17, 14, SKIN);
  if (kind === 'point') ell(-30, -6, 16, 24, -.3, SKIN); else limb(-36, 10, -64, -30, 20, 16, SKIN);
  g.restore();
}
function phone(x, y, s, t) {
  const k = ss(seg(t, LOCK, LOCK + .15));
  g.save(); g.translate(x, y); g.scale(s, s);
  if (k > 0) glow(0, 0, 130, 'rgba(196,25,25,A)', .55 * k);
  rr(-36, -64, 72, 128, 12, '#0b0b0d'); rr(-31, -58, 62, 116, 9, k > 0 ? `rgb(${Math.round(lerp(30, 50, k))},8,8)` : '#1d2636');
  if (k > 0) { g.save(); g.globalAlpha = k; g.shadowColor = 'rgba(196,25,25,1)'; g.shadowBlur = 16; g.fillStyle = RED; g.fillRect(-13, -8, 26, 22); g.strokeStyle = RED; g.lineWidth = 5; g.beginPath(); g.arc(0, -8, 9, Math.PI, 0); g.stroke(); g.restore(); }
  g.restore();
}
function hairBack(t, nod, tilt) {
  const wind = Math.sin(t * 1.7) * 14 + Math.sin(t * 3.1) * 6;
  g.save(); g.rotate(tilt); g.translate(0, nod);
  g.fillStyle = HAIR; g.beginPath(); g.moveTo(-195, -80); g.quadraticCurveTo(-270 + wind, 200, -235 + wind * 1.3, 560); g.lineTo(-120, 560); g.lineTo(120, 560); g.lineTo(235 + wind * 1.3, 560); g.quadraticCurveTo(270 + wind, 200, 195, -80); g.quadraticCurveTo(0, -330, -195, -80); g.fill();
  g.restore();
}
function head(t, nod, tilt, shades) {
  const m = mouthAt(t), wind = Math.sin(t * 1.7) * 14 + Math.sin(t * 3.1) * 6;
  g.save(); g.rotate(tilt); g.translate(0, nod);
  // neck, face
  limb(0, 120, 0, 260, 120, 130, SKIN2);
  g.fillStyle = SKIN; g.beginPath(); g.moveTo(-165, -40); g.quadraticCurveTo(-170, 120, -60, 200); g.quadraticCurveTo(0, 228, 60, 200); g.quadraticCurveTo(170, 120, 165, -40); g.quadraticCurveTo(160, -210, 0, -215); g.quadraticCurveTo(-160, -210, -165, -40); g.fill();
  ell(-128, 70, 34, 22, 0, 'rgba(225,120,110,.18)'); ell(128, 70, 34, 22, 0, 'rgba(225,120,110,.18)');
  // brows (set, defiant), eyes, nose
  ln([-118, -70, -40, -60], 12, '#4a2e1c'); ln([40, -60, 118, -70], 12, '#4a2e1c');
  if (!shades) for (const s of [-1, 1]) { const x = 74 * s; g.save(); g.beginPath(); g.ellipse(x, -18, 40, 18, 0, 0, Math.PI * 2); g.fillStyle = '#f6efe8'; g.fill(); g.clip(); ell(x + 4 * s, -16, 17, 17, 0, '#5a3a22'); ell(x + 4 * s, -16, 8, 8, 0, '#120a06'); ell(x, -22, 4, 4, 0, '#fff'); g.restore(); ln([x - 42, -20, x, -38, x + 42, -22], 6, '#2a1a10'); }
  ln([-6, -4, -14, 62, 6, 68], 5, 'rgba(150,90,70,.55)');
  // mouth: open with the voice
  const mw = 52 + 22 * m, mh = 8 + 56 * m;
  g.fillStyle = '#b5605a'; g.beginPath(); g.ellipse(0, 118, mw, mh / 2 + 8, 0, 0, Math.PI * 2); g.fill();
  if (m > .08) { g.fillStyle = '#3a1210'; g.beginPath(); g.ellipse(0, 118, mw - 10, mh / 2, 0, 0, Math.PI * 2); g.fill(); if (m > .25) { g.save(); g.beginPath(); g.ellipse(0, 118, mw - 10, mh / 2, 0, 0, Math.PI * 2); g.clip(); g.fillStyle = '#f4f0ea'; g.fillRect(-mw, 118 - mh / 2, 2 * mw, 14); g.restore(); } }
  if (shades) { const k = shades; g.save(); g.globalAlpha = k; for (const s of [-1, 1]) rr(74 * s - 58, -52, 116, 70, 26, '#0c0c0e'); ln([-16, -30, 16, -30], 8, '#0c0c0e'); ln([-132, -30, -168, -36], 8, '#0c0c0e'); ln([132, -30, 168, -36], 8, '#0c0c0e'); g.restore(); }
  // front locks of hair
  g.fillStyle = HAIR2; g.beginPath(); g.moveTo(-150, -150); g.quadraticCurveTo(-210 + wind, 80, -175 + wind, 330); g.lineTo(-140 + wind, 330); g.quadraticCurveTo(-160, 60, -100, -170); g.fill();
  g.fillStyle = HAIR; g.beginPath(); g.moveTo(150, -150); g.quadraticCurveTo(215 + wind, 80, 185 + wind, 340); g.lineTo(150 + wind, 340); g.quadraticCurveTo(165, 60, 100, -170); g.fill();
  g.beginPath(); g.moveTo(-170, -60); g.quadraticCurveTo(-120, -250, 40, -225); g.quadraticCurveTo(160, -210, 175, -60); g.quadraticCurveTo(120, -170, 10, -170); g.quadraticCurveTo(-110, -160, -170, -60); g.fill();
  g.restore();
}
function body(t, close) {
  // legs (only seen once she has stepped back), the black puffer jacket
  limb(-80, 880, -90, 1700, 130, 110, '#1b1b1f'); limb(80, 880, 90, 1700, 130, 110, '#1b1b1f');
  rr(-160, 1680, 150, 70, 30, '#e9e9ec'); rr(20, 1680, 150, 70, 30, '#e9e9ec');
  g.fillStyle = JKT; g.beginPath(); g.moveTo(-300, 980); g.lineTo(-320, 420); g.quadraticCurveTo(-300, 290, -150, 250); g.lineTo(150, 250); g.quadraticCurveTo(300, 290, 320, 420); g.lineTo(300, 980); g.fill();
  for (let i = 0; i < 6; i++) ln([-300, 360 + i * 110, 300, 360 + i * 110], 5, JKT2);
  rr(-110, 200, 220, 120, 40, JKT); ln([0, 230, 0, 980], 6, '#9a9aa2'); ln([0, 230, 0, 330], 10, '#cfcfd6');
}
function arm(sx, sy, hx, hy, kind, rot, s = 1) {
  const ex = (sx + hx) / 2 + (sx < 0 ? -50 : 50), ey = (sy + hy) / 2 + 60;
  limb(sx, sy, ex, ey, 150, 130, JKT); limb(ex, ey, hx, hy + 20, 130, 100, JKT); hand(hx, hy, 1.3 * s, rot, kind);
}
function her(t) {
  const back = eio(seg(t, BACK[0], BACK[1]));
  let lean = 1, pose = 'down';
  for (const [a, b, l, p] of POSE) if (t >= a && t < b) { const k = ss(seg(t, a, a + .3)); lean = lerp(lean, l, k); pose = p; }
  if (t >= POSE[POSE.length - 1][1]) pose = 'down';
  let nod = 0; for (const n of NODS) nod += 26 * Math.max(0, 1 - Math.abs(t - n - .06) / .16);
  const sway = Math.sin(t * 2.3) * .05 + Math.sin(t * 1.1) * .03;
  // camera: close (head large, top of the frame) → far (all of her, standing)
  const S = lerp(1.25 * lean, .48, back), X = lerp(540 + Math.sin(t * 1.3) * 30, 540, back), Y = lerp(720, 820, back);
  g.save(); g.translate(X, Y); g.scale(S, S); g.rotate(sway * (1 - back));
  hairBack(t, nod * (1 - back), sway * .6);
  body(t, 1 - back);
  let front = null;
  if (back < 1) {
    const k = 1 - back;
    const P = { point: [-215, 330 + 20 * Math.sin(t * 5), 'you', .1], chop: [-230, 430 + 50 * Math.abs(Math.sin(t * 6)), 'flat', -.2], temple: [-218, -30, 'point', 1.25], wave: [-260 + 40 * Math.sin(t * 8), 300, 'palm', -.3], down: [-260, 900, 'flat', 0], palm: [-205, 230, 'palm', .1] }[pose];
    if (pose !== 'down') front = () => arm(-250, 330, lerp(-260, P[0], k), lerp(900, P[1], k), P[2], P[3], pose === 'point' ? 1.5 : 1);
  } else {
    const sh = eio(seg(t, SHADES[0], SHADES[1])), up = eio(seg(t, ARMS, ARMS + .35)), ph = ss(seg(t, SHADES[1], LOCK - .1)), tap = ss(seg(t, LOCK - .25, LOCK)) * (1 - up);
    const sx = lerp(-260, -120, sh * (1 - ph)), sy = lerp(900, -20, sh * (1 - ph));
    const lx = lerp(lerp(sx, -40, tap), -330, up), ly = lerp(lerp(sy, 470, tap), -420, up);
    const rx = lerp(lerp(lerp(260, 120, sh), 70, ph), 330, up), ry = lerp(lerp(lerp(900, -20, sh), 520, ph), -420, up);
    front = () => { arm(250, 330, rx, ry, 'flat', up * .3); if (ph > 0) phone(rx - 10, ry - 60, 1.9 + up * .3, t); arm(-250, 330, lx, ly, tap > .3 ? 'point' : 'flat', tap > .3 ? .5 : up * -.3); };
  }
  const shades = ss(seg(t, SHADES[0] + .25, SHADES[1]));
  head(t, nod * (1 - back), sway * .6, shades);
  if (front) front();
  g.restore();
}

// ———————————————————— captions ————————————————————
function caption(t) {
  const c = [...CAPS].reverse().find(c => t >= c[0]); if (!c || !c[1] || NOCAP) return;
  g.save(); g.font = c[2] ? '600 58px Figtree' : '800 70px Figtree'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.shadowColor = 'rgba(0,0,0,.85)'; g.shadowBlur = 16; g.shadowOffsetY = 3; g.fillStyle = '#fff'; g.fillText(c[1], 540, 1290); g.restore();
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
  const far = eio(seg(t, BACK[0], BACK[1]));
  g.save(); const sh = 1 - far; g.translate(Math.sin(t * 9) * 3 * sh, Math.cos(t * 7) * 3 * sh);
  street(t, far); her(t); g.restore();
  caption(t);
  g.font = 'italic 400 40px Crimson'; g.fillStyle = 'rgba(255,255,255,.6)'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillText('welock.in', 64, 236);
};
window.TEXTS = t => {
  // the captions are the voice's (each holds while its words are said): readcheck.mjs is told only the call to action
  const out = [];
  if (t >= T.logo + .2) out.push({ id: 'cta', text: CTA, x0: 100, y0: CTA_Y - 70, x1: 980, y1: CTA_Y + 20 });
  return out;
};
window.EV = ST.EVENTS.slice().sort((a, b) => a.t - b.t);

MOUTH = await (await fetch('mouth.json')).json();   // the voice's loudness, 30 values a second (from the reel's audio)
await Promise.all(['800 70px Figtree', '600 58px Figtree', '800 66px Figtree', 'italic 400 40px Crimson'].map(f => document.fonts.load(f)));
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
