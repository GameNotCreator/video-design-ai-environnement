// video-120 « Déjà vu » — page contract (render(t), DUR, READY, EV, TEXTS) for the lemo-opuscar render tools.
// Pure function of t, drawn in 2D: the reel's shots (a hand reaching for a mailbox, a butterfly landing on it; the same picture in
// a cloud as he looks up; the sentence on black; « Lock in. »: cycling, running, the gym; the last three drawn as in video-116).
// Ours: the phone under « It's December again » locks, and rides locked on his handlebar.
import * as ST from './story.js';
import { seg, ss, eo, eio, clamp, lerp, hash } from '/core/lib.js';
const { CUT, LAND, CAPS, WORDS, LOCKIN, PHONE, LOCK, T, DUR } = ST;

const W = 1080, H = 1920;
const NOCAP = new URLSearchParams(location.search).get('nocap') === '1';
const cv = document.getElementById('c'); cv.width = W; cv.height = H;
cv.style.width = (innerWidth || W) + 'px'; cv.style.height = (innerHeight || H) + 'px';
const g0 = cv.getContext('2d'); let g = g0;
const RED = '#C41919', CREAM = '#F5F0E8', LOGO_BG = '#F9EBDE', CTA = 'Download now';
const INK = '#16181c', SKIN = '#d9a07c', SKIN_D = '#b97f5e', KIT = '#1d1f24', KIT_L = '#34373e', TOP = '#8d9299', TOP_D = '#6f747b', PINK = '#ff3d6e';
let logo, badge;
function noGlow() { g.shadowBlur = 0; g.shadowColor = 'rgba(0,0,0,0)'; g.shadowOffsetY = 0; }
function rgba(hex, a) { const n = parseInt(hex.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`; }
function rr(x, y, w, h, r, f) { g.beginPath(); g.roundRect(x, y, w, h, r); g.fillStyle = f; g.fill(); }
function ell(x, y, rx, ry, f, rot = 0) { g.beginPath(); g.ellipse(x, y, Math.max(.1, rx), Math.max(.1, ry), rot, 0, Math.PI * 2); g.fillStyle = f; g.fill(); }
function poly(p) { g.beginPath(); g.moveTo(p[0], p[1]); for (let i = 2; i < p.length; i += 2) g.lineTo(p[i], p[i + 1]); g.closePath(); }
function ln(p, w, c) { g.beginPath(); g.moveTo(p[0], p[1]); for (let i = 2; i < p.length; i += 2) g.lineTo(p[i], p[i + 1]); g.strokeStyle = c; g.lineWidth = w; g.lineCap = 'round'; g.lineJoin = 'round'; g.stroke(); }
function limb(p, w, col) { ln(p, w + 7, INK); ln(p, w, col); }
function fs(f, w = 5) { g.fillStyle = f; g.fill(); g.strokeStyle = INK; g.lineWidth = w; g.lineJoin = 'round'; g.stroke(); }
function glow(x, y, r, col, a) { const gr = g.createRadialGradient(x, y, 1, x, y, r); gr.addColorStop(0, rgba(col, a)); gr.addColorStop(.45, rgba(col, a * .4)); gr.addColorStop(1, rgba(col, 0)); g.fillStyle = gr; g.fillRect(x - r, y - r, 2 * r, 2 * r); }
function cam(cx, cy, z) { g.translate(W / 2, H / 2); g.scale(z, z); g.translate(-cx, -cy); }
function knee(hx, hy, fx, fy, l1, l2, dir) {   // two-bone leg: the knee bends forward (dir = +1 toward +x)
  const d = Math.min(Math.hypot(fx - hx, fy - hy), l1 + l2 - 1), a = Math.atan2(fy - hy, fx - hx), c = Math.acos(clamp((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d), -1, 1));
  return [hx + Math.cos(a - dir * c) * l1, hy + Math.sin(a - dir * c) * l1];
}

// ———————————————————— 0 – 2.0: a hand reaches for a white mailbox in the grass; a butterfly lands on it ————————————————————
const SLEEVE = '#f2a9b8', SLEEVE_D = '#d98a9c';
function butterfly(x, y, s, t, rot = 0) {   // a monarch, its wings beating
  const f = .35 + .65 * Math.abs(Math.cos(t * 9));
  g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s);
  for (const sx of [-1, 1]) {
    g.save(); g.scale(sx * f, 1);
    g.beginPath(); g.moveTo(0, -6); g.bezierCurveTo(40, -90, 150, -100, 160, -40); g.bezierCurveTo(165, 0, 90, 20, 0, 8); fs('#f08a24', 4);
    g.beginPath(); g.moveTo(0, 8); g.bezierCurveTo(80, 20, 120, 70, 90, 110); g.bezierCurveTo(60, 130, 20, 90, 0, 20); fs('#ea7a1c', 4);
    ln([20, -20, 120, -60], 4, INK); ln([20, 10, 140, -10], 4, INK); ln([10, 30, 80, 90], 4, INK);
    for (let i = 0; i < 5; i++) ell(150 - i * 22, -40 - Math.sin(i) * 20, 5, 5, '#fff');
    g.restore();
  }
  rr(-7, -40, 14, 120, 7, INK); ln([0, -40, -18, -80], 3, INK); ln([0, -40, 18, -80], 3, INK);
  g.restore();
}
function mailbox(x, y, s, open) {   // a white mailbox, its door open (red inside), the red flag up
  g.save(); g.translate(x, y); g.scale(s, s);
  rr(-30, 120, 60, 500, 6, '#c9c9c4'); g.strokeStyle = INK; g.lineWidth = 5; g.strokeRect(-30, 120, 60, 500);
  g.beginPath(); g.moveTo(-170, 140); g.lineTo(-170, -80); g.arc(0, -80, 170, Math.PI, 0); g.lineTo(170, 140); g.closePath(); fs('#f4f4f2', 6);
  g.beginPath(); g.ellipse(0, 140, 170, 46, 0, 0, Math.PI * 2); fs('#e2e2de', 5);
  if (open) { g.beginPath(); g.moveTo(-150, 140); g.lineTo(-150, -40); g.arc(0, -40, 150, Math.PI, 0); g.lineTo(150, 140); g.closePath(); fs('#b8222a', 5); ell(0, 120, 120, 30, '#7a1218'); }
  ln([190, -60, 190, -260], 12, INK); rr(190, -270, 90, 60, 6, '#d42a2a'); g.strokeStyle = INK; g.lineWidth = 4; g.strokeRect(190, -270, 90, 60);
  g.restore();
}
function meadow(seed) {
  g.fillStyle = '#5c9a3a'; g.fillRect(-400, -400, W + 800, H + 800);
  for (let i = 0; i < 260; i++) { const x = hash(i + seed) * (W + 400) - 200, y = hash(i + seed + 1) * (H + 400) - 200; ln([x, y, x + (hash(i + 5) - .5) * 20, y - 30 - hash(i + 9) * 30], 5, i % 2 ? '#4a8a2c' : '#78b04a'); }
  for (let i = 0; i < 40; i++) { const x = hash(i + seed + 50) * (W + 300) - 150, y = hash(i + seed + 60) * (H + 300) - 150; for (let p = 0; p < 8; p++) ell(x + Math.cos(p) * 16, y + Math.sin(p) * 16, 9, 9, '#f6d23a'); ell(x, y, 10, 10, '#e0a020'); }
  g.fillStyle = '#9a9a96'; g.beginPath(); g.moveTo(820, -400); g.lineTo(1500, -400); g.lineTo(1500, H + 400); g.lineTo(980, H + 400); g.fill();
}
function reachScene(t, k) {   // the mailbox, the butterfly, the reaching hand — drawn in the frame's own units
  meadow(700);
  mailbox(470, 760, 1.25, true);
  const land = eo(seg(t, .2, LAND)), bx = lerp(950, 430, land), by = lerp(300, 830, land) - Math.sin(land * Math.PI) * 120;
  butterfly(bx, by, .9, t, lerp(.6, .2, land));
  // the hand: his pink sleeve from the bottom left, the fingers reaching for the box
  const r = eo(k), hx = lerp(220, 380, r), hy = lerp(1500, 1180, r);
  limb([-200, 2100, 60, 1700, hx, hy], 230, SLEEVE);
  g.beginPath(); g.ellipse(hx + 40, hy - 40, 120, 90, -.7, 0, Math.PI * 2); fs(SKIN, 6);
  for (let i = 0; i < 4; i++) limb([hx + 70 + i * 18, hy - 90 + i * 22, hx + 150 + i * 24, hy - 170 + i * 26], 34, SKIN);
}
function shotMailbox(t) {
  const k = seg(t, 0, CUT.cloud);
  g.save(); cam(lerp(520, 470, eo(k)), lerp(1000, 860, eo(k)), lerp(1, 1.45, eo(k))); reachScene(t, k); g.restore();
}
// ———————————————————— 2.0 – 5.07: the same picture, in a cloud; he looks up at it ————————————————————
function shotCloud(t) {
  const k = seg(t, CUT.cloud, CUT.black);
  g.save(); cam(540, 960, lerp(1, 1.06, k));
  const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, '#3f8fe0'); gr.addColorStop(1, '#a9d4f6'); g.fillStyle = gr; g.fillRect(-200, -200, W + 400, H + 400);
  // the cloud, and inside it the moment again
  const cx = 720, cy = 620;
  g.fillStyle = '#ffffff'; for (const [dx, dy, r] of [[-230, 40, 170], [-80, -120, 200], [120, -110, 190], [250, 40, 170], [0, 120, 220], [-170, 170, 150], [190, 180, 150]]) { g.beginPath(); g.arc(cx + dx, cy + dy, r, 0, Math.PI * 2); g.fill(); }
  g.save(); g.beginPath(); g.ellipse(cx, cy + 20, 280, 300, 0, 0, Math.PI * 2); g.clip();
  g.translate(cx - 300, cy - 560); g.scale(.55, .55); reachScene(t - CUT.cloud, 1); g.restore();
  g.save(); g.globalCompositeOperation = 'screen'; glow(cx, cy + 20, 360, '#ffffff', .55); g.restore();
  // him, bottom left, looking up at it, in his pink T-shirt
  g.beginPath(); g.moveTo(-100, 1500); g.quadraticCurveTo(150, 1300, 420, 1420); g.lineTo(480, 2100); g.lineTo(-100, 2100); g.closePath(); fs(SLEEVE, 6);
  g.beginPath(); g.ellipse(150, 1100, 190, 230, -.35, 0, Math.PI * 2); fs(SKIN, 6);
  g.beginPath(); g.ellipse(110, 920, 190, 120, -.35, Math.PI, 0); fs('#c9894a', 5);
  ell(220, 1040, 16, 20, INK); ell(300, 1010, 14, 18, INK); g.beginPath(); g.arc(280, 1140, 40, .2, Math.PI - .4); g.strokeStyle = INK; g.lineWidth = 6; g.stroke();
  g.restore();
}
// ———————————————————— 5.07 – 14.4: the sentence on black; our phone under « It's December again » ————————————————————
function phoneFeed(px, py, s, t) {
  const pw = 250 * s, ph = 480 * s, locked = t >= LOCK, k = ss(seg(t, LOCK, LOCK + .08));
  const col = locked ? RED : ['#ff3a6a', '#ffd23a', '#3ac8ff', '#a44cff', '#3ae08a'][Math.floor((t - PHONE) / .3) % 5];
  g.save(); g.globalCompositeOperation = 'screen'; glow(px, py, 420 * s, col, locked ? .35 : .5); g.restore();
  rr(px - pw / 2, py - ph / 2, pw, ph, 36 * s, '#1b1b1f'); g.beginPath(); g.roundRect(px - pw / 2, py - ph / 2, pw, ph, 36 * s); g.strokeStyle = '#3a3a40'; g.lineWidth = 4; g.stroke();
  const sw = pw - 20 * s, sh = ph - 20 * s;
  g.save(); g.beginPath(); g.roundRect(px - sw / 2, py - sh / 2, sw, sh, 28 * s); g.clip();
  if (!locked || k < 1) {
    g.fillStyle = col; g.fillRect(px - sw / 2, py - sh / 2, sw, sh);
    const off = ((t - PHONE) % .3) / .3;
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
  g.save(); g.font = '800 100px Figtree'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#fff'; g.fillText(w[1], 540, pa > 0 ? 820 : 900); g.restore();
}
// ———————————————————— outdoors: an overcast morning, a bare tree, grass, a path ————————————————————
function sky(hz) {
  const gr = g.createLinearGradient(0, 0, 0, hz); gr.addColorStop(0, '#8e979f'); gr.addColorStop(1, '#cfd3d6'); g.fillStyle = gr; g.fillRect(-300, -300, W + 600, hz + 300);
  for (let i = 0; i < 7; i++) { g.save(); g.globalAlpha = .25; g.filter = 'blur(30px)'; ell(hash(i + 70) * W, 150 + hash(i + 80) * 500, 260, 70, '#eef0f2'); g.restore(); }
}
function treeline(hz, off) {
  for (let i = 0; i < 46; i++) { const x = ((i * 47 - off) % 2200 + 2200) % 2200 - 560; ell(x, hz - 18 - 22 * hash(i + 5), 40 + 30 * hash(i + 6), 26 + 26 * hash(i + 7), i % 2 ? '#4d5550' : '#5b625c'); }
  g.fillStyle = '#4d5550'; g.fillRect(-300, hz - 20, W + 600, 24);
}
function bareTree(x, y, s, seed) {   // branching lines, seeded
  const br = (x0, y0, a, l, w, d) => {
    const x1 = x0 + Math.cos(a) * l, y1 = y0 + Math.sin(a) * l; ln([x0, y0, x1, y1], w, '#3b3a36');
    if (d > 5 || l < 14) return;
    const n = 2 + (hash(seed + d * 13 + Math.floor(x0)) > .6 ? 1 : 0);
    for (let i = 0; i < n; i++) br(x1, y1, a + (hash(seed + i * 7 + d * 31 + Math.floor(y0)) - .5) * 1.3, l * (.62 + .18 * hash(seed + i + d)), w * .62, d + 1);
  };
  br(x, y, -Math.PI / 2, 260 * s, 30 * s, 0);
}
// ———————————————————— 14.4 – 17.5: cycling, side on; the locked phone on his handlebar ————————————————————
function wheel(cx, cy, r, rot) {

  g.beginPath(); g.arc(cx, cy, r, 0, Math.PI * 2); g.strokeStyle = '#111214'; g.lineWidth = 18; g.stroke(); g.strokeStyle = '#3a3d42'; g.lineWidth = 4; g.beginPath(); g.arc(cx, cy, r - 12, 0, Math.PI * 2); g.stroke();
  for (let i = 0; i < 12; i++) { const a = rot + i * Math.PI / 6; ln([cx, cy, cx + Math.cos(a) * (r - 12), cy + Math.sin(a) * (r - 12)], 1.5, 'rgba(200,200,205,.7)'); }
  ell(cx, cy, 10, 10, '#9a9ea5');
}
function shotBike(t) {
  const k = seg(t, CUT.bike, CUT.run), dist = (t - CUT.bike) * 420;
  const gy = 1640, cx = lerp(470, 520, k) + 820 * Math.pow(seg(t, CUT.run - 1.15, CUT.run), 1.6);
  sky(1000); treeline(1000, dist * .15);
  g.fillStyle = '#5d8a3a'; g.fillRect(-300, 1000, W + 600, 190);
  for (let i = 0; i < 60; i++) ell(((hash(i + 400) * 1600 - dist * .5) % 1600 + 1600) % 1600 - 260, 1010 + hash(i + 410) * 170, 16, 4, 'rgba(70,110,40,.6)');
  bareTree(((260 - dist * .35) % 1700 + 1700) % 1700 - 300, 1010, 1.5, 11);
  const lp = ((900 - dist * .5) % 1800 + 1800) % 1800 - 300; ln([lp, 1180, lp, 420], 12, '#5a5d62');
  g.fillStyle = '#bdb9b0'; g.fillRect(-300, 1190, W + 600, 60); g.fillStyle = '#8f8b83'; g.fillRect(-300, 1246, W + 600, 10);
  const gr = g.createLinearGradient(0, 1256, 0, H); gr.addColorStop(0, '#5a5c60'); gr.addColorStop(1, '#3f4145'); g.fillStyle = gr; g.fillRect(-300, 1256, W + 600, H);
  for (let i = 0; i < 80; i++) ell(((hash(i + 500) * 1600 - dist) % 1600 + 1600) % 1600 - 260, 1270 + hash(i + 510) * 640, 3, 2, 'rgba(30,30,34,.5)');
  // the bike (and him), a bit bigger than life in the frame
  g.save(); g.translate(cx, gy); g.scale(1.3, 1.3); g.translate(-cx, -gy);
  const R = 150, rear = [cx - 270, gy - R], front = [cx + 270, gy - R], bb = [cx - 30, gy - 140], seat = [cx - 120, gy - 450], head = [cx + 190, gy - 430], rot = dist / R;
  wheel(...rear, R, rot); wheel(...front, R, rot);
  const th = (t - CUT.bike) * 2 * Math.PI * 1.3, pedal = s => [bb[0] + Math.cos(th + s * Math.PI) * 70, bb[1] + Math.sin(th + s * Math.PI) * 70];
  const hip = [cx - 110, gy - 500], sh = [cx + 90, gy - 650];
  const legDraw = (s, col) => { const p = pedal(s), kn = knee(hip[0], hip[1], p[0], p[1], 240, 250, 1); limb([hip[0], hip[1], kn[0], kn[1]], 66, col); limb([kn[0], kn[1], p[0], p[1] - 10], 52, s ? KIT_L : KIT); rr(p[0] - 10, p[1] - 30, 30, 26, 6, '#f2f2f2'); ell(p[0] + 12, p[1] - 2, 44, 16, '#f4f4f4'); };
  legDraw(1, KIT_L);
  for (const [a, b] of [[rear, bb], [bb, seat], [seat, rear], [bb, head], [seat, [head[0] - 20, head[1] + 10]], [head, front]]) ln([...a, ...b], 15, '#121316');
  ln([seat[0] - 50, seat[1] - 24, seat[0] + 30, seat[1] - 22], 16, '#121316');
  g.beginPath(); g.moveTo(head[0], head[1] - 10); g.lineTo(head[0] + 70, head[1] - 22); g.quadraticCurveTo(head[0] + 110, head[1] - 10, head[0] + 90, head[1] + 50); g.strokeStyle = '#121316'; g.lineWidth = 12; g.stroke();
  g.beginPath(); g.arc(...bb, 40, 0, Math.PI * 2); g.strokeStyle = '#2b2d31'; g.lineWidth = 8; g.stroke();
  // him: black kit, white helmet, face covered against the cold
  g.beginPath(); g.moveTo(hip[0] - 60, hip[1] + 30); g.lineTo(hip[0] + 40, hip[1] + 40); g.lineTo(sh[0] + 40, sh[1] + 50); g.lineTo(sh[0] - 10, sh[1] - 50); g.closePath(); fs(KIT, 6);
  legDraw(0, KIT);
  limb([sh[0], sh[1], sh[0] + 100, sh[1] + 110, head[0] + 70, head[1] - 4], 46, KIT_L); ell(head[0] + 72, head[1] - 4, 22, 18, '#0e0f12');
  const hx = sh[0] + 90, hy = sh[1] - 70;
  g.beginPath(); g.ellipse(hx, hy, 62, 66, 0, 0, Math.PI * 2); fs(KIT, 5);
  g.beginPath(); g.ellipse(hx - 6, hy - 34, 74, 46, -.15, Math.PI * .95, Math.PI * 2.05); fs('#f2f2f2', 5);
  ln([hx - 60, hy - 40, hx + 50, hy - 54], 4, '#b8bcc2'); rr(hx + 18, hy - 14, 46, 16, 6, '#2a2d33');
  // the phone on the stem: locked
  g.save(); g.translate(head[0] + 30, head[1] - 70); g.rotate(-.5); g.scale(1.4, 1.4); rr(-24, -40, 48, 80, 8, '#141416'); rr(-19, -34, 38, 68, 5, '#1a0709');
  g.shadowColor = 'rgba(196,25,25,1)'; g.shadowBlur = 14; rr(-9, -6, 18, 16, 3, RED); g.beginPath(); g.arc(0, -6, 6, Math.PI, 0); g.strokeStyle = RED; g.lineWidth = 3.5; g.stroke(); noGlow(); g.restore();
  g.save(); g.globalCompositeOperation = 'screen'; glow(head[0] + 30, head[1] - 70, 130, RED, .45); g.restore();
  g.restore();
}
// ———————————————————— 17.5 – 21.47: running along a path, toward us ————————————————————
function path(vx, hz) {
  sky(hz); treeline(hz, 0);
  bareTree(220, hz + 10, 1.6, 21); bareTree(900, hz + 10, 1.3, 33);
  g.fillStyle = '#5f8d3b'; g.fillRect(-300, hz, W + 600, H - hz + 300);
  for (let i = 0; i < 160; i++) { const y = hz + Math.pow(hash(i + 600), 1.5) * (H - hz); ell(hash(i + 610) * W, y, 6 + (y - hz) / 40, 3 + (y - hz) / 90, i % 3 ? '#8a5a2a' : '#a8743a'); }
  g.beginPath(); g.moveTo(vx - 40, hz); g.lineTo(vx + 40, hz); g.lineTo(vx + 620, H + 200); g.lineTo(vx - 620, H + 200); g.closePath(); g.fillStyle = '#7e8084'; g.fill();
}
function runner(x, y, s, t, back) {   // y = feet; front on (or from behind)
  g.save(); g.translate(x, y); g.scale(s, s);
  const p = (t / .36) * Math.PI, sw = Math.sin(p), bob = Math.abs(Math.cos(p)) * 10;
  g.translate(0, -bob);
  for (const side of [-1, 1]) {   // legs: the knee comes up toward us, the foot tucks under
    const lift = Math.max(0, side * sw), hx = side * 36;
    const kx = side * 40, ky = -200 - 120 * lift, fx = side * (34 - 8 * lift), fy = -12 - 170 * lift;
    limb([hx, -370, kx, ky], 58 + 14 * lift, SKIN); limb([kx, ky, fx, fy], 44, SKIN_D);
    ell(fx, fy + 4, 36, 18 + 6 * lift, PINK); g.strokeStyle = INK; g.lineWidth = 4; g.stroke();
  }
  poly([-78, -430, 78, -430, 72, -340, -72, -340]); fs(KIT, 5);
  g.beginPath(); g.moveTo(-88, -660); g.quadraticCurveTo(0, -690, 88, -660); g.lineTo(82, -420); g.lineTo(-82, -420); g.closePath(); fs(TOP, 5);
  for (const side of [-1, 1]) {   // arms bent, swinging opposite to the legs: the forward hand comes up to the chest
    const f = Math.max(0, -side * sw), b = Math.max(0, side * sw);
    const ex = side * (112 + 14 * b), ey = -545 + 30 * b - 20 * f, hx = side * lerp(96, 34, f) + side * 20 * b, hy = lerp(-470, -585, f) + 40 * b;
    limb([side * 84, -640, ex, ey, hx, hy], 36, TOP_D); ell(hx, hy, 22, 22, '#101114');
  }
  rr(-30, -712, 60, 52, 14, '#141518');
  g.beginPath(); g.ellipse(0, -770, 52, 60, 0, 0, Math.PI * 2); fs(back ? '#2a2420' : SKIN, 5);
  if (!back) { ell(-18, -770, 6, 6, INK); ell(18, -770, 6, 6, INK); ln([-14, -740, 14, -740], 4, INK); ell(0, -720, 52, 22, '#141518'); }
  g.beginPath(); g.ellipse(0, -800, 56, 40, 0, Math.PI, 0); fs('#141518', 5);
  if (!back) { g.beginPath(); g.ellipse(0, -798, 60, 12, 0, 0, Math.PI); g.fillStyle = '#141518'; g.fill(); }
  g.restore();
}
function shotRun(t) {
  const k = seg(t, CUT.run, CUT.back);
  path(560, 1000);
  const s = lerp(.42, 2.3, Math.pow(k, 1.8)), x = lerp(560, 300, Math.pow(k, 2)), y = lerp(1180, 2300, Math.pow(k, 1.8));
  runner(x, y, s, t, false);
}
function shotAway(t) {
  const k = seg(t, CUT.back, CUT.gym);
  path(540, 1040);
  if (t < 14.45) return;
  const kk = seg(t, 14.45, CUT.gym), s = lerp(1.25, .5, eo(kk)), y = lerp(1900, 1300, eo(kk));
  runner(lerp(620, 560, kk), y, s, t, true);
}
// ———————————————————— 21.47 – 23.48: the gym, from behind: an overhead cable pull ————————————————————
function shotGym(t) {
  g.save(); cam(540, 960, lerp(1, 1.05, seg(t, CUT.gym, T.card)));
  g.fillStyle = '#121014'; g.fillRect(-100, -100, W + 200, H + 200);
  rr(40, 40, 760, 300, 10, '#2a1d22'); g.save(); g.globalAlpha = .5; g.filter = 'blur(8px)'; ell(300, 200, 120, 90, '#7a3a2c'); ell(600, 180, 90, 110, '#5a2a3c'); g.restore();
  for (const x of [120, 300, 860, 1000]) { rr(x - 30, 380, 60, 1100, 6, '#24242a'); rr(x - 22, 380, 8, 1100, 2, '#3a3a42'); }
  for (let i = 0; i < 5; i++) { g.save(); g.globalCompositeOperation = 'screen'; glow(200 + i * 180, 420 + (i % 2) * 60, 120, i % 2 ? '#ff2f4f' : '#ffb070', .35); g.restore(); }
  ln([620, -50, 620, 400], 6, '#6a6d74');
  const u = (1 - Math.cos(2 * Math.PI * (t - CUT.gym) / 1.25)) / 2;   // 0 arms up, 1 hands behind his head
  const hand = [lerp(640, 690, u), lerp(470, 760, u)], shL = [500, 980], el = [lerp(560, 430, u), lerp(720, 700, u)];
  ln([660, 380, hand[0] + 45, hand[1] - 30], 5, '#9a9da4');
  rr(560, 1600, 420, 400, 30, '#8f9196');
  g.beginPath(); g.moveTo(470, 990); g.quadraticCurveTo(640, 930, 860, 1000); g.lineTo(900, 1640); g.lineTo(520, 1640); g.closePath(); fs('#1b1c20', 6);
  const hand2 = [hand[0] + 90, hand[1] + 10], el2 = [lerp(820, 930, u), lerp(700, 720, u)];
  limb([860, 1000, el2[0], el2[1]], 96, SKIN_D); limb([el2[0], el2[1], hand2[0], hand2[1]], 70, SKIN_D); ell(hand2[0], hand2[1], 40, 36, '#101114');
  ln([hand[0], hand[1], (hand[0] + hand2[0]) / 2, hand[1] - 30, hand2[0], hand2[1]], 12, '#2a2b30');
  limb([shL[0], shL[1], el[0], el[1]], 110, SKIN); limb([el[0], el[1], hand[0], hand[1]], 78, SKIN_D);
  ell(hand[0], hand[1], 46, 40, '#101114');
  g.beginPath(); g.ellipse(720, 860, 104, 116, 0, 0, Math.PI * 2); fs('#1a1512', 6);
  g.beginPath(); g.ellipse(808, 880, 22, 32, 0, 0, Math.PI * 2); fs(SKIN_D, 4);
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
function caption(t) {   // the reel's captions: white over the picture; then « Lock in. » in a serif, as the reel writes it
  if (t >= LOCKIN) { if (NOCAP) return; g.save(); g.font = '400 78px Crimson'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.shadowColor = 'rgba(0,0,0,.8)'; g.shadowBlur = 16; g.fillStyle = '#fff'; g.fillText(t < 15.0 ? 'Lock.' : 'Lock in.', 540, 700); g.restore(); return; }
  const c = CAPS.find(c => t >= c[0] && t < c[1]); if (!c || NOCAP) return;
  g.save(); g.font = '700 58px Figtree'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.shadowColor = 'rgba(0,0,0,.85)'; g.shadowBlur = 14; g.fillStyle = '#fff'; g.fillText(c[2], 540, 1400); g.restore();
}

window.DUR = DUR;
window.render = t => {
  g = g0; g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; noGlow(); g.filter = 'none'; g.globalCompositeOperation = 'source-over'; g.fillStyle = '#000'; g.fillRect(0, 0, W, H);
  if (t >= T.card) { endCard(t); return; }
  if (t < CUT.cloud) shotMailbox(t);
  else if (t < CUT.black) shotCloud(t);
  else if (t < CUT.bike) shotBlack(t);
  else if (t < CUT.run) shotBike(t);
  else if (t < CUT.back) shotRun(t);
  else if (t < CUT.gym) shotAway(t);
  else shotGym(t);
  g.filter = 'none';
  caption(t);
  g.save(); g.font = 'italic 400 40px Crimson'; g.fillStyle = 'rgba(255,255,255,.8)'; g.shadowColor = 'rgba(0,0,0,.7)'; g.shadowBlur = 8; g.textBaseline = 'middle'; g.fillText('welock.in', 64, 236); g.restore();
};
window.TEXTS = t => {
  // the captions and the words follow the reel's voice (its own timing): readcheck.mjs is told only the call to action
  const out = [];
  if (t >= 15.0 && t < T.card) out.push({ id: 'lockin', text: 'Lock in.', x0: 300, y0: 640, x1: 780, y1: 760 });
  if (t >= T.logo + .2) out.push({ id: 'cta', text: CTA, x0: 100, y0: CTA_Y - 70, x1: 980, y1: CTA_Y + 20 });
  return out;
};
window.EV = ST.EVENTS.slice().sort((a, b) => a.t - b.t);

await Promise.all(['800 66px Figtree', '700 58px Figtree', '800 100px Figtree', '800 48px Figtree', 'italic 400 40px Crimson', '400 78px Crimson'].map(f => document.fonts.load(f)));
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
