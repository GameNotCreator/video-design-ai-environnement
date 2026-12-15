// video-119 « Love me » — page contract (render(t), DUR, READY, EV, TEXTS) for the lemo-opuscar render tools.
// Pure function of t, drawn in 2D: the reel's opening (the bullet fired into a round tube comes back: video-115's shots,
// remapped to this reel's cuts), the sentence on black, four « LOVE ME » flash montages over study desks, the lecture hall,
// the books, the empty classroom, the student who is the one taking the exam, the slides, his eyes. The creator's pitch for
// its own website (the end of the reel) is cut. Ours: his phone scrolls under « scrolling reels », and at the end it locks.
import * as ST from './story.js';
import { seg, ss, eo, eio, clamp, lerp, hash } from '/core/lib.js';
const { CUT, FIRE, ENTER, REMAP, CAPS, SEC, WORDS, FEED, LOCK, T, DUR } = ST;

const W = 1080, H = 1920;
const NOCAP = new URLSearchParams(location.search).get('nocap') === '1';
const cv = document.getElementById('c'); cv.width = W; cv.height = H;
cv.style.width = (innerWidth || W) + 'px'; cv.style.height = (innerHeight || H) + 'px';
const g0 = cv.getContext('2d'); let g = g0;
const RED = '#C41919', CREAM = '#F5F0E8', LOGO_BG = '#F9EBDE', CTA = 'Download now';
const INK = '#14202a', SHIRT = '#4ba3d3', SHIRT_D = '#3687b6', SKIN = '#e2aa86', SKIN_D = '#c48a68', HAIR = '#5b3b22', PANTS = '#cdb48c', GUN = '#1c1d21';
const TUBE = '#9aa1a8', TUBE_D = '#5f666d', TUBE_L = '#dfe4e8', COPPER = '#b8673d';
let logo, badge;
function noGlow() { g.shadowBlur = 0; g.shadowColor = 'rgba(0,0,0,0)'; g.shadowOffsetY = 0; }
function rgba(hex, a) { const n = parseInt(hex.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`; }
function rr(x, y, w, h, r, f) { g.beginPath(); g.roundRect(x, y, w, h, r); g.fillStyle = f; g.fill(); }
function ell(x, y, rx, ry, f, rot = 0) { g.beginPath(); g.ellipse(x, y, Math.max(.1, rx), Math.max(.1, ry), rot, 0, Math.PI * 2); g.fillStyle = f; g.fill(); }
function poly(p) { g.beginPath(); g.moveTo(p[0], p[1]); for (let i = 2; i < p.length; i += 2) g.lineTo(p[i], p[i + 1]); g.closePath(); }
function ln(p, w, c) { g.beginPath(); g.moveTo(p[0], p[1]); for (let i = 2; i < p.length; i += 2) g.lineTo(p[i], p[i + 1]); g.strokeStyle = c; g.lineWidth = w; g.lineCap = 'round'; g.lineJoin = 'round'; g.stroke(); }
function limb(p, w, col) { ln(p, w + 8, INK); ln(p, w, col); }
function fs(f, w = 5) { g.fillStyle = f; g.fill(); g.strokeStyle = INK; g.lineWidth = w; g.lineJoin = 'round'; g.stroke(); }
function glow(x, y, r, col, a) { const gr = g.createRadialGradient(x, y, 1, x, y, r); gr.addColorStop(0, rgba(col, a)); gr.addColorStop(.45, rgba(col, a * .4)); gr.addColorStop(1, rgba(col, 0)); g.fillStyle = gr; g.fillRect(x - r, y - r, 2 * r, 2 * r); }
function cam(cx, cy, z) { g.translate(W / 2, H / 2); g.scale(z, z); g.translate(-cx, -cy); }

// ———————————————————— the simulation void: navy above, a light-blue floor with a white grid ————————————————————
function voidBg(hy, vx, drift = 0) {
  let gr = g.createLinearGradient(0, 0, 0, hy); gr.addColorStop(0, '#06141f'); gr.addColorStop(1, '#17496b');
  g.fillStyle = gr; g.fillRect(-4000, -4000, W + 8000, hy + 4000);
  g.strokeStyle = 'rgba(110,175,220,.22)'; g.lineWidth = 2;
  for (let k = 1; k < 14; k++) { const y = hy - 900 / (k * .55 + .4) + 60; if (y < -3000) continue; g.beginPath(); g.moveTo(-4000, y); g.lineTo(W + 4000, y); g.stroke(); }
  for (let i = -14; i <= 14; i++) { g.beginPath(); g.moveTo(vx + i * 40, hy); g.lineTo(vx + i * 260 * 4 - drift * .3, -3600); g.stroke(); }
  gr = g.createLinearGradient(0, hy, 0, H + 400); gr.addColorStop(0, '#2a78ad'); gr.addColorStop(1, '#79c0ea');
  g.fillStyle = gr; g.fillRect(-4000, hy, W + 8000, H + 8000 - hy);
  g.save(); g.beginPath(); g.rect(-4000, hy, W + 8000, H + 8000); g.clip();
  g.strokeStyle = 'rgba(240,250,255,.85)';
  for (let k = 0; k < 30; k++) {   // depth lines, moving toward us with the drift
    const z = (k + 1 - ((drift / 300) % 1)) * .5; const y = hy + 560 / z; if (y > H + 3000) continue;
    g.lineWidth = clamp(10 / z, 1, 9); g.beginPath(); g.moveTo(-4000, y); g.lineTo(W + 4000, y); g.stroke();
  }
  for (let i = -40; i <= 40; i++) { g.lineWidth = 3 + Math.min(12, Math.abs(i)) * .25; g.beginPath(); g.moveTo(vx + i * 30, hy); g.lineTo(vx + i * 420 * 3, hy + 7200); g.stroke(); }
  g.restore();
}
// a steel tube seen end-on: the octagonal mouth, the body going back toward (bx, by)
function tubeEnd(cx, cy, R, bx, by, inner = null, ia = 0) {
  const oct = (r, o = Math.PI / 8) => { g.beginPath(); for (let i = 0; i < 8; i++) { const a = o + i * Math.PI / 4; g.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r * 1.05); } g.closePath(); };
  const br = R * .5, dx = bx - cx, dy = by - cy, n = Math.hypot(dx, dy), px = -dy / n, py = dx / n;
  g.beginPath(); g.moveTo(cx + px * R, cy + py * R); g.lineTo(bx + px * br, by + py * br); g.lineTo(bx - px * br, by - py * br); g.lineTo(cx - px * R, cy - py * R); g.closePath();
  const gr = g.createLinearGradient(cx + px * R, cy + py * R, cx - px * R, cy - py * R); gr.addColorStop(0, TUBE_D); gr.addColorStop(.45, TUBE_L); gr.addColorStop(1, TUBE);
  fs(gr, 5);
  oct(R); fs(TUBE_L, 5);
  oct(R * .8); const ig = g.createRadialGradient(cx - R * .2, cy + R * .2, 2, cx, cy, R * .8); ig.addColorStop(0, '#3c4247'); ig.addColorStop(.7, '#6b7279'); ig.addColorStop(1, '#c9ced3');
  fs(ig, 4);
  if (inner && ia > 0) { g.save(); oct(R * .8); g.clip(); glow(cx + R * .05, cy + R * .05, R * .9, inner, ia); g.restore(); }
}
function farRing(y, x0, x1, w) {   // the far side of the ring, a thin tube across the frame
  ln([x0, y, x1, y + 10], w + 6, INK); ln([x0, y, x1, y + 10], w, TUBE); ln([x0, y - w * .22, x1, y + 10 - w * .22], w * .3, TUBE_L);
}
function bullet(x, y, s, a = 0) {   // seen from behind and the side, flying to the right
  g.save(); g.translate(x, y); g.rotate(a); g.scale(s, s);
  g.globalAlpha = .25; rr(-260, -18, 220, 36, 18, '#ffe2c8'); g.globalAlpha = 1;
  g.beginPath(); g.moveTo(-60, -30); g.lineTo(20, -30); g.bezierCurveTo(62, -30, 74, -6, 74, 0); g.bezierCurveTo(74, 6, 62, 30, 20, 30); g.lineTo(-60, 30); g.closePath();
  const gr = g.createLinearGradient(0, -30, 0, 30); gr.addColorStop(0, '#e9a57a'); gr.addColorStop(.35, COPPER); gr.addColorStop(1, '#6e3519'); fs(gr, 4 / s);
  g.beginPath(); g.ellipse(-60, 0, 14, 30, 0, 0, Math.PI * 2); fs('#8f4a26', 4 / s);
  g.restore();
}
function pistol(x, y, s, a = 0) {   // pointing along +x
  g.save(); g.translate(x, y); g.rotate(a); g.scale(s, s);
  poly([-40, -26, 120, -26, 120, 4, -40, 4]); fs(GUN, 4 / s);
  poly([-34, 0, 4, 0, -6, 86, -44, 80]); fs(GUN, 4 / s);
  g.beginPath(); g.moveTo(8, 4); g.quadraticCurveTo(30, 40, 4, 40); g.strokeStyle = GUN; g.lineWidth = 7; g.stroke();
  rr(-30, -22, 140, 6, 3, '#3a3c42');
  g.restore();
}
function hand(x, y, r, rot = 0) { g.beginPath(); g.ellipse(x, y, r, r * .8, rot, 0, Math.PI * 2); fs(SKIN, 5); }

// ———————————————————— 0 – 0.45: his arm across the frame, the pistol at the right edge ————————————————————
function shotArm(t) {
  g.save(); cam(540, 960, lerp(1, 1.04, t / CUT.chase));
  voidBg(760, 520, t * 120); farRing(620, -400, 1500, 22);
  // him, mostly out of frame on the left: his shoulder in the blue T-shirt, his arm straight out
  const rec = Math.max(0, 1 - seg(t, FIRE, FIRE + .15)) * (t > FIRE ? 1 : 0);
  g.beginPath(); g.ellipse(-30, 330, 120, 140, .1, 0, Math.PI * 2); fs(SKIN, 6); ell(-10, 230, 120, 70, HAIR);
  g.beginPath(); g.ellipse(70, 330, 22, 34, 0, 0, Math.PI * 2); fs(SKIN_D, 5);
  poly([-200, 520, 170, 520, 250, 1000, 230, 2000, -200, 2000]); fs(SHIRT, 7);
  limb([170, 1010, 560, 990, 930, 975 - 10 * rec], 118, SKIN);
  poly([110, 900, 260, 920, 290, 1080, 150, 1110]); fs(SHIRT, 6);
  pistol(960 - 14 * rec, 930, 1.6);
  hand(960 - 14 * rec, 990, 62);
  if (t > FIRE && t < FIRE + .1) { g.save(); g.globalCompositeOperation = 'screen'; glow(1180, 900, 260, '#ffd27a', 1 - seg(t, FIRE, FIRE + .1)); g.restore(); }
  g.restore();
}
// ———————————————————— 0.45 – 3.1: the bullet into the mouth of the tube, then the camera backs off ————————————————————
const MOUTH = { x: 800, y: 880, R: 270 };
function shotChase(t) {
  const back = eio(seg(t, 2.3, CUT.back)), z = lerp(lerp(1, 1.12, eo(seg(t, CUT.chase, 2.3))), .42, back);
  g.save(); cam(lerp(620, 760, back), lerp(900, 930, back), z);
  voidBg(lerp(760, 820, back), 520, t * 300 * (1 - back));
  farRing(lerp(380, 560, back), -1400, 2400, lerp(26, 40, back));
  const inside = seg(t, ENTER, ENTER + .25);
  tubeEnd(MOUTH.x, MOUTH.y, MOUTH.R, MOUTH.x + 5200, MOUTH.y - 360, '#ff4a3a', .75 * ss(inside));
  if (t < ENTER + .05) {
    const k = eio(seg(t, CUT.chase, ENTER));
    const x = lerp(140, MOUTH.x - 10, k), y = lerp(900, MOUTH.y + 6, k), s = lerp(1.7, .42, k);
    if (t > ENTER - .05) { g.save(); g.beginPath(); g.rect(-2000, -2000, MOUTH.x - MOUTH.R * .6 + 2000, 6000); g.clip(); bullet(x, y, s); g.restore(); } else bullet(x, y, s);
  }
  g.restore();
}
// ———————————————————— 3.1 – 4.0: the other end of the tube, curving back ————————————————————
function shotBack(t) {
  const k = seg(t, CUT.back, CUT.ring);
  g.save(); cam(540, 960, lerp(1.06, 1.16, k));
  voidBg(980, 560, 40 * k); farRing(980, 520, 2400, 30);
  tubeEnd(lerp(400, 420, k), 960, 150, 1400, 900);
  g.restore();
}
// ———————————————————— 4.0 – 7.2: from above. The ring, him in the gap, the bullet going all the way round ————————————————————
const RING = { x: 540, y: 860, R: 430, a0: 74, a1: 408 }, deg = Math.PI / 180;
const ME = { x: RING.x + RING.R * Math.cos(61 * deg) + 18, y: RING.y + RING.R * Math.sin(61 * deg) + 12, a: -42 * deg };
function topFloor() {
  g.fillStyle = '#5ea9dc'; g.fillRect(-1200, -1200, W + 2400, H + 2400);
  g.save(); g.translate(540, 900); g.rotate(-28 * deg); g.strokeStyle = 'rgba(245,252,255,.9)'; g.lineWidth = 9;
  for (let i = -12; i <= 12; i++) { g.beginPath(); g.moveTo(i * 240, -2400); g.lineTo(i * 240, 2400); g.stroke(); g.beginPath(); g.moveTo(-2400, i * 240); g.lineTo(2400, i * 240); g.stroke(); }
  g.restore();
  const v = g.createRadialGradient(540, 900, 300, 540, 900, 1400); v.addColorStop(0, 'rgba(20,60,100,0)'); v.addColorStop(1, 'rgba(20,60,100,.35)'); g.fillStyle = v; g.fillRect(-1200, -1200, W + 2400, H + 2400);
}
function ringTube(bulletPhi, glowA) {
  const { x, y, R, a0, a1 } = RING;
  g.beginPath(); g.arc(x + 20, y + 30, R, a0 * deg, a1 * deg); g.strokeStyle = 'rgba(16,50,84,.32)'; g.lineWidth = 34; g.lineCap = 'butt'; g.stroke();
  g.beginPath(); g.arc(x, y, R, a0 * deg, a1 * deg); g.strokeStyle = INK; g.lineWidth = 40; g.stroke();
  g.strokeStyle = TUBE; g.lineWidth = 31; g.stroke();
  if (bulletPhi != null) {   // the bullet, a hot glow travelling inside the steel
    g.save(); g.beginPath(); g.arc(x, y, R, (bulletPhi - 9) * deg, (bulletPhi + 2) * deg); g.strokeStyle = rgba('#ff5a6a', .85 * glowA); g.lineWidth = 31; g.stroke(); g.restore();
    const px = x + R * Math.cos(bulletPhi * deg), py = y + R * Math.sin(bulletPhi * deg);
    g.save(); g.globalCompositeOperation = 'screen'; glow(px, py, 70, '#ff7080', .8 * glowA); g.restore();
  }
  g.beginPath(); g.arc(x, y, R - 7, a0 * deg, a1 * deg); g.strokeStyle = TUBE_L; g.lineWidth = 8; g.stroke();
  for (const a of [a0, a1]) {   // the two open ends
    const ex = x + R * Math.cos(a * deg), ey = y + R * Math.sin(a * deg);
    g.beginPath(); g.ellipse(ex, ey, 21, 8, a * deg, 0, Math.PI * 2); g.fillStyle = '#3a4046'; g.fill(); g.strokeStyle = INK; g.lineWidth = 4; g.stroke();
  }
}
function meTop(t) {   // him from above, both hands on the pistol pushed into the mouth of the tube
  g.save(); g.translate(ME.x, ME.y); g.rotate(ME.a);
  ell(10, 18, 60, 90, 'rgba(16,50,84,.3)');
  ell(-36, -24, 26, 16, PANTS); ell(-36, 24, 26, 16, PANTS);
  g.beginPath(); g.ellipse(0, 0, 38, 76, 0, 0, Math.PI * 2); fs(SHIRT, 5);
  limb([4, -58, 60, -20, 92, -4], 24, SKIN); limb([4, 58, 60, 20, 92, 4], 24, SKIN);
  rr(88, -8, 52, 16, 4, GUN); hand(92, 0, 17);
  g.beginPath(); g.arc(-4, 0, 31, 0, Math.PI * 2); fs(HAIR, 5); ell(22, 0, 9, 12, SKIN);
  g.restore();
}
function shotRing(t) {
  const k0 = eio(seg(t, CUT.ring, 4.55)), k1 = eio(seg(t, 6.55, CUT.side));
  const z = lerp(lerp(2.3, 1, k0), 1.7, k1) * lerp(1, 1.05, seg(t, 4.55, 6.55)), cx = lerp(lerp(ME.x, 540, k0), 640, k1), cy = lerp(lerp(ME.y, 920, k0), 1200, k1);
  g.save(); cam(cx, cy, z); g.translate(540, 900); g.rotate(lerp(-.08, .05, seg(t, CUT.ring, CUT.side))); g.translate(-540, -900);
  topFloor();
  const e = seg(t, 4.05, CUT.side), phi = t < 4.05 ? null : RING.a1 - (RING.a1 - RING.a0 - 2) * (e * .82 + e * e * .18);
  ringTube(phi, 1);
  meTop(t);
  g.restore();
}
// ———————————————————— 7.2 – 7.67: from the side. The far end of the tube points at him; it's coming ————————————————————
function shotSide(t) {
  const k = seg(t, CUT.side, CUT.black);
  g.save(); cam(540, 960, lerp(1, 1.07, k));
  voidBg(1020, 300, 0);
  ln([-200, 470, 700, 520], 46, INK); ln([-200, 470, 700, 520], 38, TUBE); ln([-200, 462, 700, 512], 10, TUBE_L);
  tubeEnd(250, 1080, 120, -300, 980, '#ff4a3a', .25 + .75 * ss(k));
  // him on the right, the pistol in the near mouth
  poly([830, 700, 1140, 700, 1160, 1500, 820, 1500]); fs(SHIRT, 6);
  poly([840, 1480, 1150, 1480, 1150, 2000, 860, 2000]); fs(PANTS, 6);
  limb([900, 760, 820, 640, 760, 540], 64, SKIN); pistol(700, 540, .9, Math.PI); hand(760, 548, 36);
  g.beginPath(); g.ellipse(990, 560, 84, 104, 0, 0, Math.PI * 2); fs(SKIN, 6); g.beginPath(); g.ellipse(1000, 488, 90, 56, 0, Math.PI, 0); fs(HAIR, 5);
  ell(930, 570, 8, 6, INK);
  g.restore();
}

// ———————————————————— this reel ————————————————————
const LOVE = '#D01A1F', HOOD = '#2e3238', HOOD_D = '#1f2226', GREYSKIN = '#c9a58c';
function remap(t) { for (let i = 0; i < REMAP.length - 1; i++) { const [a, ua] = REMAP[i], [b, ub] = REMAP[i + 1]; if (t <= b) return lerp(ua, ub, (t - a) / (b - a)); } return REMAP[REMAP.length - 1][1]; }
function txtc(s, x, y, font, col, a = 1) { g.save(); g.globalAlpha *= a; g.font = font; g.fillStyle = col; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(s, x, y); g.restore(); }
function sheet(x, y, w, h, rot, col = '#f3f1ec', lines = 8, inkc = 'rgba(60,70,90,.5)') {
  g.save(); g.translate(x, y); g.rotate(rot); g.shadowColor = 'rgba(0,0,0,.18)'; g.shadowBlur = 16; rr(-w / 2, -h / 2, w, h, 4, col); noGlow();
  for (let i = 0; i < lines; i++) { const yy = -h / 2 + 50 + i * (h - 80) / lines; g.beginPath(); for (let xx = -w / 2 + 30; xx < w / 2 - 30 - hash(i * 3 + x) * w * .3; xx += 10) g.lineTo(xx, yy + Math.sin(xx * .25 + i) * 3); g.strokeStyle = inkc; g.lineWidth = 3; g.stroke(); }
  g.restore();
}
function phoneFeed(px, py, s, t, base) {
  const pw = 250 * s, ph = 480 * s, locked = t >= LOCK, k = ss(seg(t, LOCK, LOCK + .08));
  const col = locked ? RED : ['#ff3a6a', '#ffd23a', '#3ac8ff', '#a44cff', '#3ae08a'][Math.floor(Math.max(0, t - base) / .3) % 5];
  g.save(); g.globalCompositeOperation = 'screen'; glow(px, py, 420 * s, col, locked ? .35 : .45); g.restore();
  rr(px - pw / 2, py - ph / 2, pw, ph, 36 * s, '#1b1b1f'); g.beginPath(); g.roundRect(px - pw / 2, py - ph / 2, pw, ph, 36 * s); g.strokeStyle = '#3a3a40'; g.lineWidth = 4; g.stroke();
  const sw = pw - 20 * s, sh = ph - 20 * s;
  g.save(); g.beginPath(); g.roundRect(px - sw / 2, py - sh / 2, sw, sh, 28 * s); g.clip();
  if (!locked || k < 1) {
    g.fillStyle = col; g.fillRect(px - sw / 2, py - sh / 2, sw, sh);
    const off = (Math.max(0, t - base) % .3) / .3;
    ell(px - 10 * s, py - 30 * s - off * 60 * s, 70 * s, 70 * s, 'rgba(255,255,255,.3)');
    for (let j = 0; j < 3; j++) ell(px + sw / 2 - 26 * s, py + (j * 52 - 30) * s, 13 * s, 13 * s, 'rgba(255,255,255,.85)');
    rr(px - sw / 2 + 22 * s, py + sh / 2 - 90 * s, 130 * s, 12 * s, 6 * s, 'rgba(255,255,255,.85)');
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
// a head facing us, drawn like the opening's man (ink outline): o.eyes 'open' | 'down' | 'half'; o.beard; o.grey
function face(x, y, r, o = {}) {
  const sk = o.skin || SKIN;
  g.beginPath(); g.ellipse(x, y, r * .82, r, 0, 0, Math.PI * 2); fs(sk, 5);
  if (o.beard) { g.beginPath(); g.ellipse(x, y + r * .45, r * .7, r * .55, 0, 0, Math.PI); fs(o.hair, 4); }
  g.beginPath(); g.ellipse(x, y - r * .62, r * .86, r * .5, 0, Math.PI, 0); fs(o.hair || HAIR, 4);
  for (const sx of [-1, 1]) {
    const ex = x + sx * r * .32, ey = y - r * .05;
    if (o.eyes === 'down' || o.eyes === 'half') { ell(ex, ey + r * .04, r * .1, r * .05, INK); ln([ex - r * .14, ey - r * .02, ex + r * .14, ey - r * .02], 4, INK); }
    else { ell(ex, ey, r * .12, r * .08, '#f2eee8'); ell(ex, ey, r * .06, r * .07, INK); }
    ln([ex - r * .16 * sx, ey - r * .2 - (o.sad ? sx * 0 : 0), ex + r * .14 * sx, ey - r * .26 + (o.sad ? r * .08 : 0)], 5, o.hair || HAIR);
  }
  ln([x - r * .14, y + r * .4, x + r * .14, y + r * .42], 4, '#7a3a2a');
}
function torso(x, y, w, h, col) { g.beginPath(); g.moveTo(x - w * .38, y); g.quadraticCurveTo(x - w * .5, y + h * .1, x - w * .52, y + h); g.lineTo(x + w * .52, y + h); g.quadraticCurveTo(x + w * .5, y + h * .1, x + w * .38, y); g.closePath(); fs(col, 5); }
function vignette(a = .55) { const gr = g.createRadialGradient(540, 900, 300, 540, 960, 1300); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, `rgba(0,0,0,${a})`); g.fillStyle = gr; g.fillRect(0, 0, W, H); }

// the « LOVE ME » flash montages: a new study desk seen from above every 1/15 s, the words in red in a new style
function flatlay(v, j) {
  const h = i => hash(j * 17 + i);
  g.fillStyle = ['#d9d4ca', '#cfc8bb', '#e4e0d8', '#8a6f55', '#d6d0c4', '#c9c3b8'][v]; g.fillRect(0, 0, W, H);
  if (v === 0) { sheet(380, 700, 620, 820, -.12 + h(1) * .1); sheet(720, 1250, 600, 800, .1, '#faf8f2'); ln([200, 1500, 520, 1240], 22, '#2a2a30'); }
  if (v === 1) { rr(80, 200, 920, 560, 20, '#b9bcc2'); for (let r = 0; r < 5; r++) for (let c = 0; c < 12; c++) rr(110 + c * 74, 230 + r * 100, 64, 84, 8, '#e9eaee'); sheet(640, 1250, 620, 760, .08); ell(250, 1400, 150, 150, '#f4f4f2'); ell(250, 1400, 110, 110, '#5a3a22'); }
  if (v === 2) { sheet(540, 960, 860, 1400, .04 + h(2) * .06, '#fbfaf6', 14); for (let i = 0; i < 9; i++) rr(150 + h(i + 3) * 200, 360 + i * 130, 320 + h(i) * 260, 34, 4, ['rgba(255,120,170,.45)', 'rgba(255,230,60,.5)', 'rgba(120,220,140,.45)'][i % 3]); }
  if (v === 3) { rr(220, 300, 640, 400, 10, '#1c1e22'); rr(240, 320, 600, 340, 6, '#c9d6e2'); ln([140, 820, 140, 520, 300, 470], 14, '#2a2a30'); g.fillStyle = '#6a5440'; g.fillRect(0, 900, W, 1020); rr(300, 1050, 480, 300, 16, '#2b2d33'); sheet(820, 1300, 300, 400, .2); }
  if (v === 4) { sheet(330, 960, 520, 900, -.04); sheet(760, 960, 500, 880, .03); rr(760, 1500, 170, 120, 40, '#f2f2f0'); ell(280, 400, 120, 120, 'rgba(255,255,255,.5)'); ln([600, 1500, 840, 1700], 16, '#c9a03a'); }
  if (v === 5) { rr(140, 300, 560, 760, 30, '#222327'); rr(165, 325, 510, 710, 18, '#e8ecf0'); for (let i = 0; i < 6; i++) rr(200, 380 + i * 100, 380 - h(i) * 120, 22, 6, '#b8c2cc'); sheet(700, 1350, 560, 700, -.1); for (let i = 0; i < 10; i++) ell(440, 1030 + i * 66, 12, 12, '#666'); }
  g.save(); g.globalCompositeOperation = 'screen'; glow(300 + h(9) * 500, 500 + h(8) * 700, 700, '#ffffff', .18); g.restore();
}
function loveText(st, j) {
  g.save(); g.translate(540 + (hash(j + 3) - .5) * 70, 930 + (hash(j + 4) - .5) * 140); g.fillStyle = LOVE; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.shadowColor = 'rgba(0,0,0,.22)'; g.shadowBlur = 14;
  if (st === 0) { g.scale(.72, 1); g.font = '900 310px Figtree'; g.fillText('LOVE', 0, -140); g.fillText('ME', 0, 150); }
  if (st === 1) { g.font = '700 250px Crimson'; g.fillText('LOVE', 0, -110); g.fillText('ME', 0, 120); }
  if (st === 2) { g.scale(.68, 1); g.font = '900 220px Figtree'; g.fillText('LOVE ME', 0, 0); }
  if (st === 3) { g.rotate(-.1); g.font = 'italic 700 200px Crimson'; g.fillText('Love me', 0, 0); }
  if (st === 4) { g.font = '400 180px Lilita'; g.fillText('LOVE ME', 0, 0); }
  g.restore();
}
function secLove(t, a) { const j = Math.floor((t - a) * 15) + Math.round(a * 10); flatlay(Math.floor(hash(j * 3 + 1) * 6), j); loveText(Math.floor(hash(j * 5 + 2) * 5), j); }

function secLecture(t, k) {
  g.save(); cam(540, 900, lerp(1, 1.07, k));
  g.fillStyle = '#20262d'; g.fillRect(-400, -400, 1880, 2720);
  rr(250, 300, 580, 330, 4, '#aeb4bb'); g.save(); g.globalCompositeOperation = 'screen'; glow(540, 470, 500, '#9fb4c8', .25); g.restore();
  for (let i = 0; i < 4; i++) rr(320, 360 + i * 60, 300 - i * 40, 16, 6, '#8d949c');
  // the professor at the front, grey hair and beard, one hand explaining
  const gx = Math.sin(t * 2.2) * 40;
  torso(700, 720, 260, 360, '#2a2d33'); limb([800, 760, 880 + gx, 700, 930 + gx, 640], 34, '#2a2d33'); g.beginPath(); g.ellipse(935 + gx, 630, 22, 18, 0, 0, Math.PI * 2); fs(GREYSKIN, 4);
  face(700, 640, 80, { hair: '#b9bcbf', beard: 1, skin: GREYSKIN, eyes: 'open' });
  rr(520, 860, 170, 200, 4, '#3a2e26');
  // the rows of seats, dark, closer and closer
  for (let r = 0; r < 6; r++) { const y = 1000 + r * 150 + r * r * 26, s = .6 + r * .2; g.fillStyle = `rgb(${24 + r * 3},${28 + r * 3},${33 + r * 3})`; g.beginPath(); g.moveTo(-300, y); g.quadraticCurveTo(540, y - 60 * s, 1380, y); g.lineTo(1380, y + 140 * s); g.quadraticCurveTo(540, y + 80 * s, -300, y + 140 * s); g.fill();
    for (let c = -4; c < 10; c++) rr(c * 130 * s + 60, y - 70 * s, 110 * s, 80 * s, 10 * s, `rgb(${34 + r * 4},${38 + r * 4},${45 + r * 4})`); }
  g.restore(); vignette(.6);
}
function secBooks(t, k) {
  g.save(); cam(540, 960, lerp(1, 1.05, k));
  g.fillStyle = '#121519'; g.fillRect(-300, -300, 1680, 2520); g.fillStyle = '#1e2227'; g.beginPath(); g.moveTo(-300, 700); g.lineTo(1380, 700); g.lineTo(1380, 2300); g.lineTo(-300, 2300); g.fill();
  for (let i = 0; i < 9; i++) sheet(100 + hash(i) * 880, 1300 + hash(i + 9) * 500, 300, 380, (hash(i + 4) - .5) * 1.2, '#3a4048', 0);
  torso(540, -200, 760, 900, HOOD);
  const dy = -40 * eo(k);
  for (let b = 0; b < 7; b++) { const y = 1150 - b * 58 + dy; rr(300 - b * 4, y, 480 + b * 8, 54, 6, '#0d0f12'); rr(320, y + 8, 440, 6, 2, '#5d636b'); }
  limb([230, 500, 210, 900, 290, 1000 + dy], 120, HOOD); limb([850, 500, 870, 900, 790, 1000 + dy], 120, HOOD);
  g.beginPath(); g.ellipse(300, 1010 + dy, 60, 46, .4, 0, Math.PI * 2); fs('#a8876e', 5); g.beginPath(); g.ellipse(780, 1010 + dy, 60, 46, -.4, 0, Math.PI * 2); fs('#a8876e', 5);
  g.restore(); vignette(.5);
}
function secClassroom(t, k) {
  g.save(); cam(540, 960, lerp(1, 1.06, k));
  g.fillStyle = '#2a3038'; g.fillRect(-300, -300, 1680, 2520);
  for (let i = 0; i < 3; i++) { const x = 40 + i * 260; rr(x, 220, 200, 520, 4, '#8d99a5'); ln([x + 100, 220, x + 100, 740], 8, '#2a3038'); ln([x, 480, x + 200, 480], 8, '#2a3038'); }
  g.save(); g.globalCompositeOperation = 'screen'; g.globalAlpha = .12; g.fillStyle = '#c8d4e0'; g.beginPath(); g.moveTo(40, 220); g.lineTo(760, 220); g.lineTo(1200, 1700); g.lineTo(300, 1700); g.fill(); g.restore();
  g.fillStyle = '#3a3f46'; g.fillRect(-300, 780, 1680, 1600);
  for (let r = 0; r < 7; r++) { const s = .35 + r * .17, y = 820 + r * 120 + r * r * 22;
    for (let c = -3; c <= 3; c++) { const x = 540 + c * 300 * s; g.fillStyle = '#1d2126'; g.beginPath(); g.moveTo(x - 110 * s, y); g.lineTo(x + 110 * s, y); g.lineTo(x + 120 * s, y + 30 * s); g.lineTo(x - 120 * s, y + 30 * s); g.fill();
      rr(x - 8 * s, y + 30 * s, 16 * s, 90 * s, 2, '#15181c'); rr(x - 80 * s, y - 110 * s, 160 * s, 70 * s, 8 * s, '#23272d'); } }
  g.restore(); vignette(.55);
}
function hallBack() {
  g.fillStyle = '#262c33'; g.fillRect(-300, -300, 1680, 2520);
  for (let i = 0; i < 4; i++) { const x = -60 + i * 300; rr(x, 160, 220, 520, 4, '#7d8994'); ln([x + 110, 160, x + 110, 680], 8, '#262c33'); }
  g.fillStyle = '#30363d'; g.fillRect(-300, 700, 1680, 1600);
  for (let r = 0; r < 3; r++) for (let c = -2; c <= 3; c++) { const s = .4 + r * .15, x = c * 360 * s + 300, y = 760 + r * 90; rr(x - 100 * s, y, 200 * s, 26 * s, 4, '#1b1f24'); rr(x - 70 * s, y - 90 * s, 140 * s, 70 * s, 8 * s, '#20252b'); }
}
function secStudent(t, k) {
  g.save(); cam(540, 900, lerp(1, 1.08, eo(k)));
  hallBack();
  torso(540, 900, 560, 700, HOOD); ln([470, 905, 480, 1100], 6, '#8a9096'); ln([610, 905, 600, 1100], 6, '#8a9096');
  face(540, 760, 150, { eyes: 'open', hair: '#3a2618' });
  rr(80, 1200, 920, 60, 4, '#2a2420'); g.fillStyle = '#211c19'; g.fillRect(80, 1258, 920, 700);
  sheet(560, 1190, 420, 120, .02, '#d9dbd8', 3);
  limb([360, 1050, 420, 1180, 520, 1200], 80, HOOD); g.beginPath(); g.ellipse(530, 1196, 44, 32, 0, 0, Math.PI * 2); fs('#b08c72', 4); ln([540, 1190, 600, 1140], 10, '#e8e8e8');
  g.restore(); vignette(.55);
}
function secWriting(t, k) {
  g.save(); cam(540, 960, lerp(1.05, 1.12, k));
  hallBack(); g.fillStyle = '#2a2420'; g.fillRect(-300, 1000, 1680, 1300);
  sheet(560, 1350, 760, 600, -.05, '#e6e7e3', 9, 'rgba(70,80,100,.45)');
  const hl = eo(seg(t, 33.2, 35.4));
  for (let i = 0; i < 3; i++) { const p = clamp(hl * 3 - i, 0, 1); if (p > 0) rr(240, 1150 + i * 64, 560 * p, 30, 4, 'rgba(240,230,60,.55)'); }
  const hx = 240 + 560 * ((hl * 3) % 1), hy = 1160 + Math.min(2, Math.floor(hl * 3)) * 64;
  torso(500, 520, 620, 700, HOOD); g.beginPath(); g.ellipse(520, 560, 150, 130, .15, 0, Math.PI * 2); fs('#2c1f15', 5);
  g.beginPath(); g.ellipse(560, 640, 90, 50, .1, 0, Math.PI); fs('#a3826a', 4);
  limb([700, 760, 800, 1000, hx + 40, hy - 20], 84, HOOD); g.beginPath(); g.ellipse(hx + 30, hy - 10, 44, 34, 0, 0, Math.PI * 2); fs('#b08c72', 4); ln([hx, hy, hx + 60, hy - 70], 18, '#e8d43a');
  g.restore(); vignette(.5);
}
function secEyes(t, k) {
  g.save(); cam(540, 900, lerp(1, 1.06, k));
  const sk = '#b49278'; g.fillStyle = sk; g.fillRect(-300, -300, 1680, 2520);
  g.fillStyle = '#2b1d14'; g.fillRect(-300, -300, 1680, 560); for (let i = 0; i < 14; i++) { g.beginPath(); g.moveTo(-40 + i * 90, 240); g.lineTo(10 + i * 90 + (hash(i) - .5) * 60, 420 + hash(i + 3) * 120); g.lineTo(60 + i * 90, 240); g.fillStyle = '#2b1d14'; g.fill(); }
  const blink = t > 37.1 && t < 37.28 ? 1 : 0;
  for (const sx of [-1, 1]) {
    const ex = 540 + sx * 250, ey = 900;
    ln([ex - 170 * sx, 700, ex + 150 * sx, 650 + 30], 30, '#3a2618');
    g.beginPath(); g.ellipse(ex, ey, 150, blink ? 10 : 62, 0, 0, Math.PI * 2); g.fillStyle = '#e8e2da'; g.fill();
    if (!blink) { g.save(); g.beginPath(); g.ellipse(ex, ey, 150, 62, 0, 0, Math.PI * 2); g.clip(); ell(ex + 10 * sx, ey + 30, 62, 62, '#4a3424'); ell(ex + 10 * sx, ey + 30, 28, 28, '#120c08'); g.fillStyle = sk; g.fillRect(ex - 170, ey - 90, 340, 70); g.restore(); }
    ln([ex - 150, ey - 22, ex - 60, ey - 40, ex + 60, ey - 40, ex + 150, ey - 18], 10, '#3a2618');
    g.beginPath(); g.arc(ex, ey + 80, 120, Math.PI * .2, Math.PI * .8); g.strokeStyle = 'rgba(90,60,60,.35)'; g.lineWidth = 12; g.stroke();
  }
  g.beginPath(); g.moveTo(540, 900); g.quadraticCurveTo(500, 1200, 540, 1400); g.strokeStyle = 'rgba(90,60,40,.35)'; g.lineWidth = 14; g.stroke();
  g.restore();
  g.fillStyle = 'rgba(20,28,40,.35)'; g.fillRect(0, 0, W, H); vignette(.6);
}
function secBlack(t) { if (t >= FEED) { g.save(); g.globalAlpha = ss(seg(t, FEED, FEED + .2)); phoneFeed(540, 1260, .85, t, FEED); g.restore(); } }
function secLockShot(t, k) {
  g.fillStyle = '#2a2420'; g.fillRect(0, 0, W, H);
  sheet(300, 700, 500, 640, -.15, '#d8d9d5', 9); sheet(820, 1300, 480, 600, .12, '#d0d2ce', 8);
  for (let i = 0; i < 3; i++) rr(140, 560 + i * 64, 300, 26, 4, 'rgba(240,230,60,.45)');
  phoneFeed(560, 940, 1.15, t, 38.05);
  vignette(.5);
}
function words(t, sec) {
  if (NOCAP) return;
  const w = [...WORDS].reverse().find(w => t >= w[0]); if (!w || !w[1]) return;
  const y = sec === 'black' ? (t >= FEED ? 860 : 960) : sec === 'eyes' ? 1440 : 1190;
  g.save(); g.font = '800 86px Figtree'; const mw = g.measureText(w[1]).width, sc = Math.min(1, 880 / mw);
  g.translate(540, y); g.scale(sc, sc); g.textAlign = 'center'; g.textBaseline = 'middle';
  g.shadowColor = 'rgba(0,0,0,.8)'; g.shadowBlur = 18; g.fillStyle = '#fff'; g.fillText(w[1], 0, 0); g.restore();
}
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
function caption(t) {   // the reel's captions: white bold on a teal band, low in the frame
  const c = CAPS.find(c => t >= c[0] && t < c[1]); if (!c || NOCAP) return;
  g.save(); g.font = '800 62px Figtree'; g.textAlign = 'center'; g.textBaseline = 'middle';
  const w = g.measureText(c[2]).width; rr(540 - w / 2 - 26, 1378, w + 52, 94, 6, 'rgba(26,104,138,.94)');
  g.lineWidth = 7; g.strokeStyle = 'rgba(0,0,0,.55)'; g.lineJoin = 'round'; g.strokeText(c[2], 540, 1426); g.fillStyle = '#fff'; g.fillText(c[2], 540, 1426);
  g.restore();
}


window.DUR = DUR;
const SECF = { black: secBlack, love: null, lecture: secLecture, books: secBooks, classroom: secClassroom, student: secStudent, writing: secWriting, eyes: secEyes, lockShot: secLockShot };
window.render = t => {
  g = g0; g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; noGlow(); g.filter = 'none'; g.globalCompositeOperation = 'source-over'; g.fillStyle = '#000'; g.fillRect(0, 0, W, H);
  if (t >= T.card) { endCard(t); return; }
  if (t < SEC[0][1]) {   // the opening, on video-115's clock
    const u = remap(t);
    if (u < CUT.chase) shotArm(u); else if (u < CUT.back) shotChase(u); else if (u < CUT.ring) shotBack(u); else if (u < CUT.side) shotRing(u); else shotSide(u);
    g.setTransform(1, 0, 0, 1, 0, 0); caption(t);
  } else {
    const s = SEC.find(s => t >= s[1] && t < s[2]) || SEC[SEC.length - 1], k = clamp((t - s[1]) / (s[2] - s[1]), 0, 1);
    g.save(); if (s[0] === 'love') secLove(t, s[1]); else SECF[s[0]](t, k); g.restore();
    g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; noGlow();
    words(t, s[0]);
  }
  g.save(); g.font = 'italic 400 40px Crimson'; g.fillStyle = 'rgba(255,255,255,.75)'; g.shadowColor = 'rgba(0,0,0,.6)'; g.shadowBlur = 8; g.textBaseline = 'middle'; g.fillText('welock.in', 64, 236); g.restore();
};
window.TEXTS = t => {
  // the words follow the reel's voice (its own timing): readcheck.mjs is told only the call to action
  const out = [];
  if (t >= T.logo + .2) out.push({ id: 'cta', text: CTA, x0: 100, y0: CTA_Y - 70, x1: 980, y1: CTA_Y + 20 });
  return out;
};
window.EV = ST.EVENTS.slice().sort((a, b) => a.t - b.t);

await Promise.all(['800 66px Figtree', '800 62px Figtree', '800 86px Figtree', '900 220px Figtree', '800 48px Figtree', '700 250px Crimson', 'italic 700 200px Crimson', 'italic 400 40px Crimson', '400 180px Lilita'].map(f => document.fonts.load(f)));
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
