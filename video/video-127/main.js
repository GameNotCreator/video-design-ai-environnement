// video-127 « Due today » — page contract (render(t), DUR, READY, EV, TEXTS) for the lemo-opuscar render tools.
// Pure function of t, drawn in 2D in the reel's 720 space (x1.5 from y = 430): the calendar, the window, two students at their
// desks; then the reel's own Patrick Jane shots (frames in assets/jane, kept at the client's request); then the end card.
import * as ST from './story.js';
import { seg, ss, eo, eio, clamp, lerp, hash } from '/core/lib.js';
const { K, T, DAYS, SKY, LEFT, RIGHT, CAPTION, DUR } = ST;

const W = 1080, H = 1920;
const Q = new URLSearchParams(location.search), NOCAP = Q.get('nocap') === '1';
const Y0 = Q.get('cover') === '1' ? 1000 : ST.Y0;   // cover=1: the scene sits low, under the cover's hook
const cv = document.getElementById('c'); cv.width = W; cv.height = H;
cv.style.width = (innerWidth || W) + 'px'; cv.style.height = (innerHeight || H) + 'px';
const g = cv.getContext('2d');
const RED = '#C41919', CREAM = '#F5F0E8', LOGO_BG = '#F9EBDE', CTA = 'Download now';
const INK = '#0c0c0e', WHITE = '#f4f4f2';
let logo, badge; const JANE = [];
function noGlow() { g.shadowBlur = 0; g.shadowColor = 'rgba(0,0,0,0)'; g.shadowOffsetY = 0; }
function rgba(hex, a) { const n = parseInt(hex.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`; }
function mix(h1, h2, k) {
  const a = parseInt(h1.slice(1), 16), b = parseInt(h2.slice(1), 16), m = (x, y) => Math.round(lerp(x, y, k));
  return `rgb(${m(a >> 16, b >> 16)},${m((a >> 8) & 255, (b >> 8) & 255)},${m(a & 255, b & 255)})`;
}
function rr(x, y, w, h, r, f) { g.beginPath(); g.roundRect(x, y, w, h, r); g.fillStyle = f; g.fill(); }
function ell(x, y, rx, ry, f) { g.beginPath(); g.ellipse(x, y, Math.max(.1, rx), Math.max(.1, ry), 0, 0, Math.PI * 2); g.fillStyle = f; g.fill(); }
function ln(p, w, c) { g.beginPath(); g.moveTo(p[0], p[1]); for (let i = 2; i < p.length; i += 2) g.lineTo(p[i], p[i + 1]); g.strokeStyle = c; g.lineWidth = w; g.lineCap = 'round'; g.lineJoin = 'round'; g.stroke(); }
function limb(p, w) { ln(p, w + 6, INK); ln(p, w, WHITE); }
function glow(x, y, r, col, a) { const gr = g.createRadialGradient(x, y, 1, x, y, r); gr.addColorStop(0, rgba(col, a)); gr.addColorStop(.45, rgba(col, a * .4)); gr.addColorStop(1, rgba(col, 0)); g.fillStyle = gr; g.fillRect(x - r, y - r, 2 * r, 2 * r); }
const at = (list, t) => { let v = list[0]; for (const x of list) if (t >= x[0]) v = x; return v; };
const prevOf = (list, t) => { let p = null, v = list[0]; for (const x of list) if (t >= x[0]) { p = v; v = x; } return p; };

// ---- the calendar (binder bar with two rings, tear-off pages; the last two pages red)
function page(label, x, y, rot, a) {
  const red = label === '1' || label === 'DUE';
  g.save(); g.globalAlpha = a; g.translate(x, y); g.rotate(rot);
  g.shadowColor = 'rgba(0,0,0,.45)'; g.shadowBlur = 10; g.shadowOffsetY = 4;
  rr(-78, 0, 156, 168, 3, red ? RED : '#f1f1ef'); noGlow();
  g.fillStyle = red ? '#fff' : '#141414'; g.textAlign = 'center'; g.textBaseline = 'alphabetic';
  if (label === 'DUE') { g.font = '900 54px Figtree'; g.fillText('DUE', 0, 92); g.font = '800 17px Figtree'; g.fillText('T O D A Y', 0, 124); }
  else { g.font = '900 82px Figtree'; g.fillText(label, 0, 104); g.font = '800 17px Figtree'; g.fillText(label === '1' ? 'D A Y   L E F T' : 'D A Y S   L E F T', 0, 138); }
  g.restore();
}
function calendar(t) {
  rr(236, 2, 164, 30, 4, '#26272b');
  g.strokeStyle = '#d8d8d8'; g.lineWidth = 3; for (const x of [276, 360]) { g.beginPath(); g.ellipse(x, 16, 5, 8, 0, 0, Math.PI * 2); g.stroke(); }
  let i = 0; for (let k = 0; k < DAYS.length; k++) if (t >= DAYS[k][0]) i = k;
  page(DAYS[i][1], 318, 28, 0, 1);
  // the pages just torn off fall in front, turning and fading (the reel tears them fast: up to four at once)
  for (let k = Math.max(0, i - 4); k <= i; k++) {
    if (k === 0) continue;
    const tt = t - DAYS[k][0]; if (tt < 0 || tt > .5) continue;
    const s = tt / .5, dir = hash(k) > .5 ? 1 : -1;
    page(DAYS[k - 1][1], 318 + dir * (20 + 90 * s), 28 + 40 * s + 260 * s * s, dir * (.15 + 1.1 * s), 1 - ss(seg(s, .5, 1)));
  }
}

// ---- the window: four panes; the sky flickers by with the pages
const SKYC = { night: ['#0d1322', '#111a2e'], day: ['#4f6aa8', '#8ea6d8'], lav: ['#b9b2d6', '#e3dcef'], pink: ['#b98f98', '#e8c7c4'], dawn: ['#e49564', '#f6cf9f'] };
function windowPane(t) {
  const cur = at(SKY, t), prv = prevOf(SKY, t), k = prv ? ss(seg(t, cur[0], cur[0] + .08)) : 1;
  const c0 = prv ? SKYC[prv[1]] : SKYC[cur[1]], c1 = SKYC[cur[1]];
  rr(484, 10, 146, 206, 4, '#1d2024');
  const gr = g.createLinearGradient(0, 20, 0, 206); gr.addColorStop(0, mix(c0[0], c1[0], k)); gr.addColorStop(1, mix(c0[1], c1[1], k));
  g.fillStyle = gr; g.fillRect(494, 20, 126, 186);
  const night = (cur[1] === 'night' ? k : 0) + (prv && prv[1] === 'night' ? 1 - k : 0);
  if (night > 0) ell(518, 38, 4, 4, `rgba(255,255,255,${.9 * night})`);
  if (cur[1] === 'day' || cur[1] === 'lav') { g.save(); g.globalAlpha = .25 * k; ell(540, 150, 30, 9, '#fff'); ell(585, 95, 22, 7, '#fff'); g.restore(); }
  g.fillStyle = '#1d2024'; g.fillRect(554, 20, 6, 186); g.fillRect(494, 110, 126, 6);
  // light from the window on the wall below (dawn and day only)
  const lit = { day: .1, lav: .12, pink: .1, dawn: .16, night: 0 }[cur[1]] * k;
  if (lit > 0) glow(557, 260, 200, cur[1] === 'dawn' ? '#f3b27a' : '#c9d6f0', lit);
}

// ---- desks, chairs, feet
function desk(x0, x1, top, bot) {
  g.fillStyle = '#121214'; g.fillRect(x0 + 40, bot, 26, 60); g.fillRect(x1 - 66, bot, 26, 60);
  g.fillStyle = '#4a4a4d'; g.fillRect(x0 + 12, top + 58, x1 - x0 - 24, bot - top - 58);
  g.fillStyle = '#3a3a3d'; g.fillRect(x1 - 26, top + 58, 14, bot - top - 58);
  g.fillStyle = '#7b7b7e'; g.fillRect(x0, top + 14, x1 - x0, 44);
  g.fillStyle = '#9a9a9c'; g.fillRect(x0 + 4, top, x1 - x0 - 8, 14);
}
function chair(x, y, w, h) { rr(x, y, w, h, 8, '#3b3b3f'); rr(x + 6, y + 6, w - 12, 10, 4, '#48484c'); }
function feet(xs, y) { for (const x of xs) { ell(x, y, 15, 10, INK); ell(x, y, 12, 7.5, WHITE); } }

// ---- the stick figures: poses as joints relative to the hip (on the desk top); blended over .1 s
const P = {
  phone:   { head: [0, -132], neck: [0, -100], la: [[-14, -90], [-55, -56], [-6, -80]], ra: [[14, -90], [57, -56], [6, -80]] },
  selfie:  { head: [-4, -132], neck: [0, -100], la: [[-14, -90], [-50, -55], [-20, -64]], ra: [[14, -90], [62, -96], [104, -112]] },
  panic:   { head: [0, -128], neck: [0, -98], la: [[-14, -90], [-64, -140], [-22, -152]], ra: [[14, -90], [64, -140], [22, -152]] },
  hunch:   { head: [4, -80], neck: [2, -58], la: [[-10, -52], [-48, -10], [-4, -6]], ra: [[12, -52], [52, -12], [70, -6]] },
  write:   { head: [6, -84], neck: [3, -60], la: [[-10, -54], [-48, -10], [-4, -6]], ra: [[12, -54], [56, -16], [76, -6]] },
  hold:    { head: [-4, -132], neck: [0, -100], la: [[-14, -90], [-44, -46], [-18, -8]], ra: [[14, -90], [48, -62], [52, -122]] },
  raise:   { head: [-6, -132], neck: [0, -100], la: [[-14, -90], [-44, -46], [-18, -8]], ra: [[14, -90], [34, -152], [44, -206]] },
  study:   { head: [4, -98], neck: [-8, -70], la: [[-16, -64], [-36, -12], [18, -12]], ra: [[0, -64], [44, -8], [34, -16]] },
  stretch: { head: [0, -136], neck: [0, -104], la: [[-14, -94], [-64, -94], [-112, -100]], ra: [[14, -94], [64, -94], [112, -100]] },
  relax:   { head: [2, -132], neck: [0, -100], la: [[-14, -90], [-62, -138], [-16, -146]], ra: [[14, -90], [62, -138], [16, -146]] },
  lean:    { head: [14, -100], neck: [4, -72], la: [[-8, -66], [-24, -12], [28, -8]], ra: [[12, -66], [58, -22], [74, -8]] },
  rhold:   { head: [4, -132], neck: [0, -100], la: [[-14, -90], [-50, -62], [-56, -122]], ra: [[14, -90], [46, -44], [26, -8]] },
};
const L2 = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k)];
function poseAt(list, t, side) {
  const cur = at(list, t), prv = prevOf(list, t), name = n => side === 'R' && n === 'hold' ? 'rhold' : n;
  const p1 = P[name(cur[1])]; if (!prv) return { p: p1, name: cur[1] };
  const p0 = P[name(prv[1])], k = ss(seg(t, cur[0], cur[0] + .1));
  return { name: cur[1], p: { head: L2(p0.head, p1.head, k), neck: L2(p0.neck, p1.neck, k), la: p0.la.map((v, i) => L2(v, p1.la[i], k)), ra: p0.ra.map((v, i) => L2(v, p1.ra[i], k)) } };
}
function figure(ox, oy, pose, opts = {}) {
  const { p } = pose, j = opts.jitter || [0, 0];
  const A = (v, dx = 0, dy = 0) => [ox + v[0] + dx, oy + v[1] + dy];
  const ra = p.ra.map((v, i) => i === 2 ? A(v, j[0], j[1]) : A(v)), la = p.la.map(v => A(v));
  const nk = A(p.neck), hd = A(p.head), hip = [ox, oy + 6];
  const behind = pose.name === 'relax' || pose.name === 'panic';   // hands behind / on the head: arms first
  const arms = () => { limb([la[0][0], la[0][1], la[1][0], la[1][1], la[2][0], la[2][1]], 17); limb([ra[0][0], ra[0][1], ra[1][0], ra[1][1], ra[2][0], ra[2][1]], 17); };
  if (behind) arms();
  ln([nk[0], nk[1], hip[0], hip[1]], 38, INK); ln([nk[0], nk[1], hip[0], hip[1]], 32, WHITE);
  ell(hd[0], hd[1], 33, 33, INK); ell(hd[0], hd[1], 30, 30, WHITE);
  if (opts.beforeArms) opts.beforeArms(A);
  if (!behind) arms();
  return { la, ra, hd };
}

// ---- props
function paperSheet(x, y, rot, aplus, s = 1) {
  g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s);
  g.fillStyle = INK; g.fillRect(-30, -38, 60, 76); g.fillStyle = '#fbfbf8'; g.fillRect(-27, -35, 54, 70);
  g.fillStyle = '#b9b9b9'; for (let i = 0; i < 5; i++) g.fillRect(-18, -2 + i * 7, 36 - (i === 4 ? 14 : 0), 2.4);
  if (aplus) {
    g.strokeStyle = RED; g.lineWidth = 3; g.beginPath(); g.ellipse(-8, -20, 15, 12, 0, 0, Math.PI * 2); g.stroke();
    g.fillStyle = RED; g.font = '900 17px Figtree'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('A+', -8, -19);
  }
  g.restore();
}
function stack(x, y, h) {   // the pile of pages he writes in the night, at the left end of his desk
  g.fillStyle = INK; g.fillRect(x - 2, y - h - 2, 40, h + 2);
  for (let i = 0; i * 6 < h; i++) { g.fillStyle = i % 2 ? '#e9e6df' : '#fbfaf6'; g.fillRect(x + (hash(i) - .5) * 4, y - (i + 1) * 6, 36, 5); g.fillStyle = '#a98f78'; g.fillRect(x + (hash(i) - .5) * 4, y - (i + 1) * 6 + 4, 36, 1); }
}
function box(x, y) {   // his finished work, wrapped
  g.fillStyle = INK; g.fillRect(x - 3, y - 39, 52, 42);
  g.fillStyle = '#d9d9d6'; g.fillRect(x, y - 36, 46, 36); g.fillStyle = '#efefec'; g.fillRect(x, y - 36, 46, 9);
}
function stamp(x, y, k) {   // a rubber stamp comes down on the page
  const dy = -70 * (1 - k);
  g.save(); g.translate(x, y + dy);
  g.fillStyle = INK; g.fillRect(-22, -16, 44, 16); g.fillStyle = '#5a5a5e'; g.fillRect(-19, -13, 38, 11);
  g.fillStyle = '#6b4330'; g.fillRect(-5, -44, 10, 30); ell(0, -50, 13, 11, INK); ell(0, -50, 10.5, 8.5, '#7c4e36');
  g.restore();
}
function phoneOnDesk(t, x, y) {   // ours: his phone, propped on the desk, locks for the night
  const lk = ss(seg(t, T.lock, T.lock + .18));
  if (lk > 0) glow(x, y - 30, 70 + 10 * lk, RED, .28 * lk);
  g.fillStyle = INK; g.beginPath(); g.roundRect(x - 19, y - 64, 38, 66, 7); g.fill();
  const scr = lk > 0 ? mix('#cfe0ff', '#140707', lk) : '#cfe0ff';
  g.fillStyle = scr; g.beginPath(); g.roundRect(x - 15, y - 60, 30, 58, 5); g.fill();
  if (lk > 0) {
    const s = lerp(.85, 1, eo(seg(t, T.lock, T.lock + .2)));
    g.save(); g.globalAlpha = lk; g.translate(x, y - 31); g.scale(s, s);
    g.strokeStyle = RED; g.lineWidth = 3.4; g.beginPath(); g.arc(0, -5, 6.5, Math.PI, 0); g.lineTo(6.5, 0); g.moveTo(-6.5, 0); g.lineTo(-6.5, -5); g.stroke();
    rr(-10, -1, 20, 15, 3, RED); ell(0, 5, 2, 2, '#140707');
    g.restore();
  } else glow(x, y - 30, 50, '#dfe9ff', .3);
}
function cloud(t) {
  const grow = [[1.15, 0], [1.3, .26], [2.25, .42], [3.0, .58], [3.6, .7], [4.2, .78], [4.75, .85], [5.25, 1]];
  let s = 0; for (let i = 1; i < grow.length; i++) if (t >= grow[i - 1][0]) s = lerp(grow[i - 1][1], grow[i][1], ss(seg(t, grow[i - 1][0], grow[i][0])));
  const gone = ss(seg(t, T.raise, T.raise + .22)); s *= 1 - .4 * gone; const a = 1 - gone;
  if (s <= 0 || a <= 0) return null;
  const cx = lerp(70, 170, ss(seg(s, .2, .85))), cy = lerp(128, 140, ss(seg(s, .4, .85))) + 42 * ss(seg(t, 4.9, 5.3));
  const bolt = Math.max(0, 1 - Math.abs(t - (T.bolt + .06)) / .12);
  const top = mix('#808084', '#ffffff', bolt), bot = mix('#5b5b60', '#f0f0f0', bolt);
  g.save(); g.globalAlpha = a; g.translate(cx, cy); g.scale(s, s);
  const blobs = [[-70, 18, 42], [-30, -14, 50], [22, -24, 56], [68, 6, 44], [0, 22, 52], [-40, 26, 40], [44, 28, 40]];
  for (const [x, y, r] of blobs) ell(x, y, r + 3, r + 3, INK);
  for (const [x, y, r] of blobs) { const gr = g.createLinearGradient(0, y - r, 0, y + r); gr.addColorStop(0, top); gr.addColorStop(1, bot); g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fillStyle = gr; g.fill(); }
  if (bolt > 0) glow(0, 0, 160, '#ffffff', .35 * bolt);
  g.restore();
  return { cx, cy, s, a };
}
function rain(t, c) {
  if (!c) return;
  const n = t < 3.6 ? 0 : t < T.bolt ? 7 : 20; if (!n) return;
  g.save(); g.globalAlpha = .75 * c.a; g.strokeStyle = '#a7a7ad'; g.lineWidth = 2; g.lineCap = 'round';
  const y0 = c.cy + 40 * c.s, y1 = 405;
  for (let i = 0; i < n; i++) {
    const x = c.cx + (hash(i * 3.1) - .5) * 170 * c.s, ph = (t * 2.4 + hash(i * 7.7)) % 1, y = lerp(y0, y1, ph);
    g.beginPath(); g.moveTo(x, y); g.lineTo(x - 2, y + 14); g.stroke();
  }
  g.restore();
}

// ---- the scene, in the reel's 720 space
function scene(t) {
  const bolt = Math.max(0, 1 - Math.abs(t - (T.bolt + .06)) / .12);
  g.fillStyle = mix('#050506', '#4c4c50', bolt * .8); g.fillRect(0, 0, W, H);
  g.save(); g.translate(0, Y0); g.scale(K, K);
  windowPane(t);
  calendar(t);
  // right student's warm desk light while he is done early
  const lamp = Math.min(ss(seg(t, 2.45, 2.7)), 1 - ss(seg(t, 4.6, 4.85)));
  if (lamp > 0) glow(560, 360, 210, '#ffe2a8', .22 * lamp);
  // the phone's light on the left student's face
  const lp = poseAt(LEFT, t, 'L');
  const onPhone = t < T.red;
  if (onPhone) glow(163 + (lp.name === 'selfie' ? 60 : 0), 330, 95, '#e6eeff', .28 + .04 * Math.sin(t * 9));
  // chairs
  chair(102, 286, 124, 126);
  chair(452, 268, 140, 140);
  // figures (behind the desks: the desk top hides the hips)
  const jL = lp.name === 'write' ? [Math.sin(t * 41) * 5, Math.cos(t * 33) * 2.5] : [0, 0];
  const fl = figure(163, 410, lp, { jitter: jL });
  if (onPhone) {   // the phone in his hands
    const h = lp.name === 'selfie' ? fl.ra[2] : [(fl.la[2][0] + fl.ra[2][0]) / 2, (fl.la[2][1] + fl.ra[2][1]) / 2];
    g.fillStyle = INK; g.beginPath(); g.roundRect(h[0] - 9, h[1] - 16, 18, 30, 4); g.fill(); g.fillStyle = '#dfe9ff'; g.fillRect(h[0] - 6, h[1] - 13, 12, 24);
  }
  const rp = poseAt(RIGHT, t, 'R');
  const jR = rp.name === 'study' ? [Math.sin(t * 29) * 4, Math.cos(t * 23) * 2] : [0, 0];
  const fr = figure(525, 405, rp, { jitter: jR });
  // A+ pages in hand
  if (t >= T.aplus) {
    paperSheet(fl.ra[2][0] + 8, fl.ra[2][1] - 34, .08, true, 1);
    paperSheet(fr.la[2][0] - 8, fr.la[2][1] - 34, -.08, true, 1);
  }
  // desks
  desk(52, 292, 410, 600);
  desk(413, 668, 405, 595);
  feet([130, 208], 598); feet([492, 572], 593);
  // on the desks
  if (t < 2.55 || (t >= T.boxGone && t < T.aplus)) paperSheet(560, 400, 1.45, false, .8);
  if (t >= 2.55 && t < T.boxGone) box(585, 405);
  if (t >= T.write && t < T.aplus) {
    paperSheet(230, 404, -1.5, false, .78); paperSheet(212, 406, -1.35, false, .78);
    if (lp.name === 'write') { const r = fl.ra; limb([r[1][0], r[1][1], r[2][0], r[2][1]], 17); ln([r[2][0] + 4, r[2][1] - 4, r[2][0] + 14, r[2][1] + 6], 3, INK); }
  }
  const stH = t < T.write ? 0 : 150 * ss(seg(t, T.write + .1, 7.05));
  if (stH > 2) stack(60, 410, stH);
  // ours: the phone on the desk, locked from 5.0 s
  if (t >= T.drop) {
    const d = eo(seg(t, T.drop, T.drop + .14));
    const x = lerp(175, 262, d), y = lerp(345, 410, d);
    if (t < T.drop + .14) { g.save(); g.translate(x, y); g.rotate((1 - d) * .8); g.translate(-x, -y); }
    phoneOnDesk(t, x, y);
    if (t < T.drop + .14) g.restore();
  }
  // the stamps
  if (t >= T.stamp && t < T.aplus) {
    const k = eo(seg(t, T.stamp, T.stamp + .1)) - ss(seg(t, T.stamp + .17, T.aplus));
    g.save(); g.globalAlpha = Math.min(1, 1.6 * (1 - seg(t, T.stamp + .2, T.aplus))); stamp(206, 398, clamp(k)); stamp(560, 392, clamp(k)); g.restore();
  }
  // cloud and rain over the left student
  const c = cloud(t); rain(t, c);
  // « ! » and « ? »
  g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.font = '900 40px Figtree';
  if (t >= T.red && t < 5.4) g.fillText('!', t < 5.05 ? 168 : 172, t < 5.05 ? 222 : 252);
  if (t >= T.q) { g.save(); g.globalAlpha = ss(seg(t, T.q, T.q + .1)); g.font = '900 38px Figtree'; g.fillText('?', 598, 262); g.restore(); }
  g.restore();
  // fade in from black (the reel's first quarter second)
  const fi = seg(t, 0, .22); if (fi < 1) { g.fillStyle = `rgba(0,0,0,${1 - fi})`; g.fillRect(0, 0, W, H); }
}

// ---- the reel's Patrick Jane shots (kept as they are, client 15/12), 1080 x 1080 from y = 430
function jane(t) {
  g.fillStyle = '#000'; g.fillRect(0, 0, W, H);
  const i = clamp(Math.floor((t - T.jane) * 30 + 1e-6), 0, JANE.length - 1);
  g.imageSmoothingQuality = 'high'; g.drawImage(JANE[i], 0, Y0, 1080, 1080);
}
function flash(t, a0) {   // white flash with a soft vignette
  const k = 1 - seg(t, a0, a0 + .12);
  const gr = g.createRadialGradient(540, Y0 + 540, 100, 540, Y0 + 540, 1100);
  gr.addColorStop(0, `rgba(255,255,255,${k})`); gr.addColorStop(.55, `rgba(240,240,240,${k})`); gr.addColorStop(1, `rgba(150,150,150,${k})`);
  g.fillStyle = gr; g.fillRect(0, 0, W, H);
}
function caption(t) {   // ours: the line on top, as on a reposted meme
  if (NOCAP || t >= T.flash2) return;
  g.save(); g.font = '800 72px Figtree'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.lineJoin = 'round'; g.strokeStyle = 'rgba(0,0,0,.9)'; g.lineWidth = 10;
  CAPTION.forEach((s, i) => { g.strokeText(s, 540, 304 + i * 82); g.fillStyle = '#fff'; g.fillText(s, 540, 304 + i * 82); });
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

window.DUR = DUR;
window.render = t => {
  g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; noGlow(); g.globalCompositeOperation = 'source-over'; g.fillStyle = '#000'; g.fillRect(0, 0, W, H);
  if (t >= T.card) { endCard(t); return; }
  if (t < T.flash1) scene(t);
  else if (t < T.jane) { scene(T.flash1 - .001); flash(T.flash1, T.flash1); }
  else if (t < T.flash2) { jane(t); if (t < T.jane + .12) flash(t, T.jane); }
  else { g.fillStyle = '#000'; g.fillRect(0, 0, W, H); flash(t, T.flash2); }
  caption(t);
  g.save(); g.font = 'italic 400 40px Crimson'; g.fillStyle = 'rgba(255,255,255,.8)'; g.shadowColor = 'rgba(0,0,0,.7)'; g.shadowBlur = 8; g.textBaseline = 'middle'; g.fillText('welock.in', 64, 236); g.restore();
};
window.TEXTS = t => {
  const out = [];
  if (t < T.flash2) out.push({ id: 'hook', text: CAPTION.join(' '), x0: 120, y0: 260, x1: 960, y1: 430 });
  if (t >= T.logo + .2) out.push({ id: 'cta', text: CTA, x0: 100, y0: CTA_Y - 70, x1: 980, y1: CTA_Y + 20 });
  return out;
};
window.EV = ST.EVENTS.slice().sort((a, b) => a.t - b.t);

await Promise.all(['800 66px Figtree', '800 72px Figtree', '900 82px Figtree', '800 17px Figtree', 'italic 400 40px Crimson'].map(f => document.fonts.load(f)));
await document.fonts.ready;
logo = new Image(); logo.src = 'assets/logo-mascot.png'; await logo.decode();
badge = new Image(); badge.src = 'assets/app-store-badge.svg'; await badge.decode();   // Apple's official badge, never redrawn
await Promise.all(Array.from({ length: 270 }, (_, i) => { const im = new Image(); im.src = `assets/jane/${String(i + 4).padStart(3, '0')}.jpg`; JANE[i] = im; return im.decode(); }));
window.render(0);
window.READY = true;
// preview by hand: space = pause, arrows = frame by frame
let pt = 0, play = true, last = null;
if (!navigator.webdriver) {
  addEventListener('keydown', e => { if (e.code === 'Space') play = !play; if (e.code === 'ArrowRight') pt += 1 / 30; if (e.code === 'ArrowLeft') pt -= 1 / 30; window.render(clamp(pt, 0, DUR)); });
  const loop = now => { if (last != null && play) pt = (pt + (now - last) / 1000) % DUR; last = now; window.render(pt); requestAnimationFrame(loop); };
  requestAnimationFrame(loop);
}
