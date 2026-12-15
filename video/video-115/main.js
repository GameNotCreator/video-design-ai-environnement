// video-115 « La balle qui revient » — page contract (render(t), DUR, READY, EV, TEXTS) for the lemo-opuscar render tools.
// Pure function of t, drawn in 2D: the reel's simulation look (navy void, light-blue floor with a white grid, a steel tube bent
// into a ring), then the sentence on black, then the night workout. Ours: the phone under « doing the opposite » locks.
import * as ST from './story.js';
import { seg, ss, eo, eio, clamp, lerp, hash } from '/core/lib.js';
const { CUT, FIRE, ENTER, CAPS, WORDS, PHONE, LOCK, T, DUR } = ST;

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
// ———————————————————— 7.67 – 11.9: the sentence on black, one word at a time; our phone under « doing the opposite » ————————————————————
function phoneFeed(px, py, s, t) {
  const pw = 250 * s, ph = 480 * s, locked = t >= LOCK, k = ss(seg(t, LOCK, LOCK + .08));
  const col = locked ? RED : ['#ff3a6a', '#ffd23a', '#3ac8ff', '#a44cff', '#3ae08a'][Math.floor((t - PHONE) / .3) % 5];
  g.save(); g.globalCompositeOperation = 'screen'; glow(px, py, 420 * s, col, locked ? .35 : .5); g.restore();
  rr(px - pw / 2, py - ph / 2, pw, ph, 36 * s, '#1b1b1f'); g.beginPath(); g.roundRect(px - pw / 2, py - ph / 2, pw, ph, 36 * s); g.strokeStyle = '#3a3a40'; g.lineWidth = 4; g.stroke();
  const sw = pw - 20 * s, sh = ph - 20 * s;
  g.save(); g.beginPath(); g.roundRect(px - sw / 2, py - sh / 2, sw, sh, 28 * s); g.clip();
  if (!locked || k < 1) {
    g.fillStyle = col; g.fillRect(px - sw / 2, py - sh / 2, sw, sh);
    const off = ((t - PHONE) % .3) / .3;   // the thumb flicking to the next one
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
function shotBlack(t) {
  g.fillStyle = '#000'; g.fillRect(0, 0, W, H);
  const pa = ss(seg(t, PHONE, PHONE + .2));
  if (pa > 0) { g.save(); g.globalAlpha = pa; phoneFeed(540, 1250, 1, t); g.restore(); }
  if (NOCAP) return;
  const w = [...WORDS].reverse().find(w => t >= w[0]); if (!w) return;
  g.save(); g.font = '800 96px Figtree'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#fff'; g.fillText(w[1], 540, pa > 0 ? 860 : 960); g.restore();
}
// ———————————————————— 11.9 – 17: the night workout (push-ups, then pull-ups) ————————————————————
function nightPark(hy, lamp) {
  let gr = g.createLinearGradient(0, 0, 0, hy); gr.addColorStop(0, '#07080b'); gr.addColorStop(1, '#171a21'); g.fillStyle = gr; g.fillRect(-300, -300, W + 600, hy + 300);
  for (let i = 0; i < 40; i++) ell(hash(i + 10) * W, hy - 30 - 40 * hash(i + 30), 3, 3, rgba(i % 3 ? '#ffcf8a' : '#cfe3ff', .55 + .4 * hash(i + 50)));
  gr = g.createLinearGradient(0, hy, 0, H); gr.addColorStop(0, '#26272c'); gr.addColorStop(1, '#3b3c42'); g.fillStyle = gr; g.fillRect(-300, hy, W + 600, H - hy + 400);
  for (let i = 0; i < 260; i++) { const y = hy + Math.pow(hash(i + 200), 1.6) * (H - hy); ell(hash(i + 100) * W, y, 1.5 + (y - hy) / 260, 1 + (y - hy) / 400, hash(i + 300) > .5 ? '#4d4e55' : '#1d1e22'); }
  if (lamp) { g.save(); g.globalCompositeOperation = 'screen'; glow(lamp[0], lamp[1], lamp[2], '#ffe6b8', .55); g.restore(); }
}
function rig(x0, x1, top, bottom, bars) {
  for (const x of [x0, (x0 + x1) / 2, x1]) { ln([x, top, x, bottom], 22, '#121317'); ln([x - 4, top, x - 4, bottom], 5, '#3b3e46'); }
  for (const y of bars) { ln([x0, y, x1, y], 12, '#121317'); ln([x0, y - 3, x1, y - 3], 3, '#4a4e57'); }
}
function shotPush(t) {
  g.save(); cam(540, 1000, lerp(1, 1.06, seg(t, CUT.push, CUT.pull)));
  nightPark(1060, [540, 1150, 700]);
  rig(170, 910, 360, 1090, [470, 610]);
  const d = (1 + Math.cos(2 * Math.PI * (t - 12.0))) / 2, sy = lerp(1080, 1210, d);
  // the locked phone on the ground, under him
  g.save(); g.globalCompositeOperation = 'screen'; glow(196, 1240, 190, RED, .4); g.restore();
  g.save(); g.translate(196, 1236); g.rotate(-.2); rr(-62, -104, 124, 208, 18, '#141416'); g.beginPath(); g.roundRect(-62, -104, 124, 208, 18); g.strokeStyle = '#3a3a40'; g.lineWidth = 4; g.stroke(); rr(-54, -96, 108, 192, 12, '#12070a'); g.translate(0, 8); g.scale(.8, .8); g.shadowColor = 'rgba(196,25,25,.9)'; g.shadowBlur = 20;
  g.beginPath(); g.arc(0, -30, 22, Math.PI, 0); g.strokeStyle = RED; g.lineWidth = 10; g.stroke(); rr(-34, -30, 68, 56, 10, RED); noGlow(); g.restore();
  // him, from the side: a straight plank from his head to his heels, the arms doing the work
  const shx = 470, hx = 452, gy = 1330, fx = 930, shy = lerp(1150, 1262, d), ex = lerp(hx + 6, shx + 78, d), ey = lerp((shy + gy) / 2, (shy + gy) / 2 + 8, d);
  g.save(); g.globalCompositeOperation = 'screen'; glow(540, 1300, 420, '#ffe6b8', .18); g.restore();
  limb([shx + 330, shy + (gy - 16 - shy) * .55, fx, gy - 18], 58, PANTS); ell(fx + 18, gy - 12, 34, 16, '#24252a');
  limb([shx - 10, shy, ex, ey, hx, gy - 10], 50, SKIN_D);
  g.beginPath(); g.moveTo(shx - 40, shy - 40); g.lineTo(shx + 340, shy - 40 + (gy - shy) * .42); g.lineTo(shx + 340, shy + 34 + (gy - shy) * .42); g.lineTo(shx - 40, shy + 44); g.closePath(); fs(SHIRT, 6);
  limb([shx + 10, shy + 6, ex + 14, ey, hx + 20, gy - 10], 50, SKIN); hand(hx + 26, gy - 8, 28, 0);
  const hdx = shx - 110, hdy = shy - 18 + 10 * d;
  g.beginPath(); g.ellipse(hdx, hdy, 62, 70, 0, 0, Math.PI * 2); fs(SKIN, 6);
  g.beginPath(); g.ellipse(hdx + 14, hdy - 24, 62, 52, .5, Math.PI * .9, Math.PI * 1.9); fs(HAIR, 5);
  ell(hdx - 30, hdy + 4, 7, 7, INK); ln([hdx - 44, hdy + 36, hdx - 22, hdy + 36], 5, INK);
  g.restore();
}
function shotPull(t) {
  g.save(); cam(540, 960, lerp(1.02, 1.08, seg(t, CUT.pull, T.card)));
  nightPark(1180, [930, 640, 420]);
  ln([930, 600, 930, 1300], 10, '#2a2c31'); ell(930, 600, 30, 14, '#fff6dc');
  for (const x of [170, 820]) { ln([x, 420, x, 1500], 26, '#121317'); ln([x - 5, 420, x - 5, 1500], 6, '#4a4e57'); }
  ln([150, 520, 840, 520], 16, '#121317'); ln([150, 515, 840, 515], 5, '#8a8f99');
  const u = (1 - Math.cos(2 * Math.PI * (t - 14.6) / 1.3)) / 2, hy = lerp(800, 470, u), sy = hy + 110;
  // legs hanging, crossed at the ankles
  limb([505, sy + 300, 490, sy + 500, 520, sy + 640], 66, PANTS); limb([575, sy + 300, 590, sy + 500, 548, sy + 650], 66, PANTS);
  poly([458, sy + 230, 622, sy + 230, 630, sy + 330, 450, sy + 330]); fs(PANTS, 6);
  poly([430, sy - 10, 650, sy - 10, 626, sy + 250, 454, sy + 250]); fs(SHIRT, 6);
  for (const s of [-1, 1]) {
    const sx = 495 + s * 120 + 45, hx = 495 + s * 150 + 45, ex = sx + s * (20 + 90 * u), ey = lerp((sy + 520) / 2, sy + 40, u);
    limb([sx, sy + 10, ex, ey, hx, 520], 48, SKIN); hand(hx, 522, 30);
  }
  g.beginPath(); g.ellipse(540, hy, 64, 74, 0, 0, Math.PI * 2); fs(SKIN, 6);
  g.beginPath(); g.ellipse(540, hy - 34, 66, 44, 0, Math.PI, 0); fs(HAIR, 5);
  ln([514, hy + 4, 526, hy + 4], 6, INK); ln([554, hy + 4, 566, hy + 4], 6, INK); ln([524, hy + 40, 556, hy + 40], 5, INK);
  g.restore();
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
function caption(t) {   // the reel's captions: white bold on a teal band, low in the frame
  const c = CAPS.find(c => t >= c[0] && t < c[1]); if (!c || NOCAP) return;
  g.save(); g.font = '800 62px Figtree'; g.textAlign = 'center'; g.textBaseline = 'middle';
  const w = g.measureText(c[2]).width; rr(540 - w / 2 - 26, 1378, w + 52, 94, 6, 'rgba(26,104,138,.94)');
  g.lineWidth = 7; g.strokeStyle = 'rgba(0,0,0,.55)'; g.lineJoin = 'round'; g.strokeText(c[2], 540, 1426); g.fillStyle = '#fff'; g.fillText(c[2], 540, 1426);
  g.restore();
}

window.DUR = DUR;
window.render = t => {
  g = g0; g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; noGlow(); g.filter = 'none'; g.globalCompositeOperation = 'source-over'; g.fillStyle = '#000'; g.fillRect(0, 0, W, H);
  if (t >= T.card) { endCard(t); return; }
  if (t < CUT.chase) shotArm(t);
  else if (t < CUT.back) shotChase(t);
  else if (t < CUT.ring) shotBack(t);
  else if (t < CUT.side) shotRing(t);
  else if (t < CUT.black) shotSide(t);
  else if (t < CUT.push) shotBlack(t);
  else if (t < CUT.pull) shotPush(t);
  else shotPull(t);
  caption(t);
  g.save(); g.font = 'italic 400 40px Crimson'; g.fillStyle = 'rgba(255,255,255,.75)'; g.shadowColor = 'rgba(0,0,0,.6)'; g.shadowBlur = 8; g.textBaseline = 'middle'; g.fillText('welock.in', 64, 236); g.restore();
};
window.TEXTS = t => {
  // the captions follow the reel's voice (its own timing): readcheck.mjs is told only the call to action
  const out = [];
  if (t >= T.logo + .2) out.push({ id: 'cta', text: CTA, x0: 100, y0: CTA_Y - 70, x1: 980, y1: CTA_Y + 20 });
  return out;
};
window.EV = ST.EVENTS.slice().sort((a, b) => a.t - b.t);

await Promise.all(['800 66px Figtree', '800 62px Figtree', '800 96px Figtree', '800 48px Figtree', 'italic 400 40px Crimson'].map(f => document.fonts.load(f)));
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
