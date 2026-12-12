// video-99 « Le peintre au milieu » — page contract (render(t), DUR, READY, EV, TEXTS) for the lemo-opuscar render tools.
// Pure function of t, drawn in 2D: the reference reel's shots redrawn (court painters seen from above in wet paint, then
// black with stacked words, then a desk at night seen from above), with format B's glowing white figures (video-98).
import * as ST from './story.js';
import { seg, ss, eo, eio, clamp, lerp, hash } from '/core/lib.js';
const { WORDS, STACK, STACK_OUT, T, DUR, shotAt, NOW, MOVE } = ST;

const W = 1080, H = 1920;
const cv = document.getElementById('c'); cv.width = W; cv.height = H;
cv.style.width = (innerWidth || W) + 'px'; cv.style.height = (innerHeight || H) + 'px';
const g = cv.getContext('2d');
const WHITE = '#f3f3f3', LINE = 'rgba(235,235,235,.82)', DIM = 'rgba(200,200,200,.4)', FILL = '#121212', RED = '#C41919';
const CREAM = '#F5F0E8', LOGO_BG = '#F9EBDE';
// the reel's paints, a little quieter: court green, red, teal, yellow; the bare ground; the court's white line
const COURT = '#2f7a52', ISLE = '#3d9163', PAINT_R = '#c9443a', PAINT_T = '#2f9894', PAINT_Y = '#cf9a2c', BARE = '#6e5a46', CLINE = '#ecebe4';
const CTA = 'Download now';
let logo, badge;

// —— drawing helpers ——
function glow(c, b) { g.shadowColor = c; g.shadowBlur = b; }
function noGlow() { g.shadowBlur = 0; g.shadowColor = 'rgba(0,0,0,0)'; g.shadowOffsetY = 0; }
function line(pts, w = 3, c = LINE, b = 8) {
  g.beginPath(); g.moveTo(pts[0], pts[1]); for (let i = 2; i < pts.length; i += 2) g.lineTo(pts[i], pts[i + 1]);
  g.strokeStyle = c; g.lineWidth = w; g.lineCap = 'round'; g.lineJoin = 'round'; glow('rgba(255,255,255,.5)', b); g.stroke(); noGlow();
}
function box(x, y, w, h, fill = FILL, c = LINE, lw = 3, r = 0) {
  g.beginPath(); r ? g.roundRect(x, y, w, h, r) : g.rect(x, y, w, h);
  g.fillStyle = fill; g.fill(); if (c) { g.strokeStyle = c; g.lineWidth = lw; glow('rgba(255,255,255,.3)', 8); g.stroke(); noGlow(); }
}
function ell(x, y, rx, ry, fill) { g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2); g.fillStyle = fill; g.fill(); }

// a figure seen from a high angle: a round head on a rounded body, glowing, no face (format B); the painters wear a sun hat
function blob(x, y, s, o = {}) {
  const f = o.face ?? 1;
  g.save();
  // its shadow on the ground
  ell(x, y, 34 * s, 9 * s, 'rgba(0,0,0,.28)');
  glow('rgba(255,255,255,.8)', 22 * Math.min(s, 2));
  g.fillStyle = WHITE; g.beginPath(); g.roundRect(x - 30 * s, y - 70 * s, 60 * s, 70 * s, [28 * s, 28 * s, 7 * s, 7 * s]); g.fill();
  const hx = x, hy = y - 93 * s;
  g.beginPath(); g.arc(hx, hy, 22 * s, 0, Math.PI * 2); g.fill();
  if (o.hand) {   // the arm, from the front shoulder to the hand on the pole
    g.beginPath(); g.moveTo(x + f * 14 * s, y - 54 * s); g.lineTo(o.hand[0], o.hand[1]);
    g.strokeStyle = WHITE; g.lineWidth = 11 * s; g.lineCap = 'round'; g.stroke();
  }
  noGlow();
  if (o.hat) {   // a sun hat: the brim, then the crown
    ell(hx, hy - 12 * s, 36 * s, 11 * s, '#d9cba6'); ell(hx, hy - 12 * s, 36 * s, 11 * s, 'rgba(0,0,0,0)');
    g.fillStyle = '#e6d9b6'; g.beginPath(); g.roundRect(hx - 19 * s, hy - 31 * s, 38 * s, 20 * s, [10 * s, 10 * s, 3 * s, 3 * s]); g.fill();
    g.fillStyle = 'rgba(120,100,70,.35)'; g.fillRect(hx - 19 * s, hy - 16 * s, 38 * s, 4 * s);
  }
  g.restore();
}

// —— the court, from above: ground units x (right) and y (away from us), squashed by K on screen ——
const K = .5;
function cam(cx, cy, z) { return { cx, cy, z, P: (x, y) => [cx + x * z, cy + y * z * K] }; }
function onGround(C, fn) { g.save(); g.translate(C.cx, C.cy); g.scale(C.z, C.z * K); fn(); g.restore(); }
// the squeegee: a pole from the hands to a dark blade lying across the paint
function squeegee(C, hand, bx, by, ang, len = 130) {
  const [px, py] = C.P(bx, by);
  line([hand[0], hand[1], px, py - 6], 7 * C.z, '#e3dccb', 4);
  onGround(C, () => {
    g.save(); g.translate(bx, by); g.rotate(ang);
    g.fillStyle = '#1d1b19'; g.beginPath(); g.roundRect(-len / 2, -11, len, 22, 8); g.fill();
    g.strokeStyle = 'rgba(240,240,240,.55)'; g.lineWidth = 3; g.stroke();
    g.restore();
  });
}
// the gloss of wet paint: soft pale sweeps, and the squeegee's curved marks
function sheen(C, arcs, a = .07) {
  onGround(C, () => {
    g.lineCap = 'round';
    for (const [r, a0, a1, w] of arcs) { g.strokeStyle = `rgba(255,255,255,${a})`; g.lineWidth = w; g.beginPath(); g.arc(0, 0, r, a0, a1); g.stroke(); }
  });
}

function redShot(t, S) {
  const u = seg(t, S.a, S.b), C = cam(540, 1010, lerp(1.12, 1.2, ss(u)));
  g.fillStyle = COURT; g.fillRect(0, 0, W, H);
  onGround(C, () => {
    // the court's lines: a straight one far away, the white ring round the painted circle
    g.strokeStyle = CLINE; g.lineWidth = 12; g.beginPath(); g.moveTo(-1400, -1340); g.lineTo(1400, -1340); g.stroke();
    g.fillStyle = PAINT_R; g.beginPath(); g.arc(0, 0, 940, 0, 7); g.fill();
    g.strokeStyle = CLINE; g.lineWidth = 14; g.beginPath(); g.arc(0, 0, 952, 0, 7); g.stroke();
  });
  // the island he stands on shrinks as he paints round it
  const r = lerp(250, 66, eio(u)), th = .4 + 2.35 * (t - S.a), rb = r + 50;
  onGround(C, () => {
    const wet = g.createRadialGradient(0, 0, r, 0, 0, r + 220);
    wet.addColorStop(0, 'rgba(255,140,120,.32)'); wet.addColorStop(1, 'rgba(255,140,120,0)');
    g.fillStyle = wet; g.beginPath(); g.arc(0, 0, r + 220, 0, 7); g.fill();
    g.fillStyle = ISLE; g.beginPath(); g.arc(0, 0, r, 0, 7); g.fill();
    g.strokeStyle = 'rgba(20,60,35,.5)'; g.lineWidth = 6; g.stroke();
  });
  sheen(C, [[r + 120, 3.6, 5.2, 26], [r + 260, 3.9, 5.6, 34], [430, .3, 1.4, 30], [620, 3.3, 4.3, 40], [780, 5.2, 6.0, 40]]);
  // someone watching from the edge of the court
  blob(150, 455, 1.15, { hat: true, face: 1 });
  // the painter: the blade circles him at the island's edge; when it's behind him it's drawn first
  const s = 2.7, [fx, fy] = C.P(0, 0), f = Math.cos(th) >= 0 ? 1 : -1, hand = [fx + f * 34 * s, fy - 50 * s];
  const behind = Math.sin(th) < 0, sq = () => squeegee(C, hand, Math.cos(th) * rb, Math.sin(th) * rb, th + Math.PI / 2);
  if (behind) sq();
  blob(fx, fy, s, { hat: true, face: f, hand });
  if (!behind) sq();
}

function tealShot(t, S) {
  const u = seg(t, S.a, S.b), C = cam(540, 1050, lerp(1.26, 1.1, ss(u)));   // pulling back: how far he is from the edge
  const sky = g.createLinearGradient(0, 0, 0, H); sky.addColorStop(0, '#1f6f6c'); sky.addColorStop(.4, PAINT_T); sky.addColorStop(1, '#2a8a86');
  g.fillStyle = sky; g.fillRect(0, 0, W, H);
  sheen(C, [[420, 3.4, 4.6, 40], [640, 3.7, 5.1, 50], [900, 4.0, 5.4, 60], [520, .2, 1.1, 36], [760, 1.9, 2.7, 46]], .08);
  // a ripple leaves the island now and then
  onGround(C, () => {
    for (let k = 0; k < 2; k++) {
      const v = ((t - S.a) / 1.1 + k * .5) % 1; g.strokeStyle = `rgba(230,255,252,${.16 * (1 - v)})`; g.lineWidth = 5;
      g.beginPath(); g.arc(0, 0, 190 + v * 300, 0, 7); g.stroke();
    }
    // the bare island, uneven
    g.fillStyle = BARE; g.beginPath();
    for (let i = 0; i <= 64; i++) { const a = i / 64 * Math.PI * 2, rr = 170 * (1 + .09 * Math.sin(3 * a + .7) + .05 * Math.sin(5 * a + 2.1));
      i ? g.lineTo(Math.cos(a) * rr, Math.sin(a) * rr) : g.moveTo(Math.cos(a) * rr, Math.sin(a) * rr); }
    g.closePath(); g.fill(); g.strokeStyle = 'rgba(30,25,20,.5)'; g.lineWidth = 6; g.stroke();
  });
  // the long pole: he pulls the blade towards him
  const s = 2.6, [fx, fy] = C.P(0, 0), hand = [fx - 34 * s, fy - 52 * s];
  const bx = lerp(-560, -400, eio(u)), by = -300;
  squeegee(C, hand, bx, by, Math.atan2(by, bx) + Math.PI / 2, 150);
  blob(fx, fy, s, { hat: true, face: -1, hand });
}

function yellowShot(t, S) {
  const u = seg(t, S.a, S.b), C = cam(540, 1060, lerp(1.12, 1.18, ss(u)));
  const bg = g.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#b9861f'); bg.addColorStop(.45, PAINT_Y); bg.addColorStop(1, '#c08d25');
  g.fillStyle = bg; g.fillRect(0, 0, W, H);
  sheen(C, [[380, 3.5, 4.7, 36], [600, 3.8, 5.3, 46], [820, 4.1, 5.5, 56], [480, .1, 1.0, 34]], .09);
  onGround(C, () => {   // the board he stands on, paint licking its edges
    g.save(); g.rotate(-.08);
    g.fillStyle = '#2b2622'; g.beginPath(); g.roundRect(-150, -95, 300, 190, 18); g.fill();
    g.strokeStyle = 'rgba(245,225,170,.5)'; g.lineWidth = 6; g.stroke(); g.restore();
  });
  const s = 2.7, [fx, fy] = C.P(0, 0), hand = [fx + 34 * s, fy - 50 * s];
  const bx = lerp(420, 470, eio(u)), by = 150;
  squeegee(C, hand, bx, by, Math.atan2(by, bx) + Math.PI / 2, 150);
  blob(fx, fy, s, { hat: true, face: 1, hand });
}

// —— the desk at night, from above (screen units) ——
function phoneAt(cx, cy, ang, lit, lock, t, scroll) {
  g.save(); g.translate(cx, cy); g.rotate(ang);
  const w = 72, h = 130;
  glow(lock > .5 ? 'rgba(196,25,25,.7)' : `rgba(170,200,255,${.8 * lit})`, 26 * Math.max(lit, lock));
  g.fillStyle = '#0a0a0a'; g.beginPath(); g.roundRect(-w / 2, -h / 2, w, h, 10); g.fill(); noGlow();
  g.strokeStyle = 'rgba(235,235,235,.85)'; g.lineWidth = 2.5; g.stroke();
  g.save(); g.beginPath(); g.roundRect(-w / 2 + 4, -h / 2 + 5, w - 8, h - 10, 7); g.clip();
  if (lit > 0 && lock < 1) {   // the feed: blocks scrolling up under his thumb
    g.globalAlpha = lit * (1 - lock); g.fillStyle = '#c9d8f2'; g.fillRect(-w / 2, -h / 2, w, h);
    const off = scroll % 48;
    for (let k = -1; k < 4; k++) { const y = -h / 2 + 8 + k * 48 - off; g.fillStyle = k % 2 ? '#7f93b8' : '#9aa9c6'; g.fillRect(-w / 2 + 8, y, w - 16, 30); g.fillStyle = '#5d6f92'; g.fillRect(-w / 2 + 8, y + 34, (w - 16) * .6, 5); }
    g.globalAlpha = 1;
  }
  if (lock > 0) {   // WeLockIn: the screen turns dark red, a red padlock in a ring
    g.globalAlpha = lock; g.fillStyle = '#1c0505'; g.fillRect(-w / 2, -h / 2, w, h);
    glow('rgba(196,25,25,.95)', 14); g.fillStyle = RED; g.fillRect(-11, -4, 22, 17);
    g.strokeStyle = RED; g.lineWidth = 4.5; g.beginPath(); g.arc(0, -4, 7.5, Math.PI, 0); g.stroke();
    g.lineWidth = 2.5; g.strokeStyle = 'rgba(196,25,25,.8)'; g.beginPath(); g.arc(0, 2, 24, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * lock); g.stroke(); noGlow();
    g.globalAlpha = 1;
  }
  g.restore(); g.restore();
}

function deskShot(t) {
  const lit = ss(seg(t, MOVE + .45, MOVE + .85));     // the monitor wakes as he starts
  const lock = ss(seg(t, NOW, NOW + .18));            // « now »: the phone locks
  const put = eio(seg(t, MOVE + .02, MOVE + .45));    // « move »: the phone goes down on the desk
  const reach = eio(seg(t, MOVE + .3, MOVE + .7));    // his hands go to the keyboard
  const typing = seg(t, 20.5, 21.3);
  // the floor; the monitor's light on the desk
  g.fillStyle = '#0c0c0e'; g.fillRect(-300, -300, W + 600, H + 600);
  for (let k = 0; k < 9; k++) line([-200, 220 + k * 190, W + 200, 160 + k * 190], 1.5, 'rgba(255,255,255,.05)', 0);
  box(90, 300, 900, 590, '#17130f', LINE, 3, 12);
  const pool = g.createRadialGradient(540, 600, 20, 540, 640, 470);
  pool.addColorStop(0, `rgba(185,205,250,${.07 + .2 * lit})`); pool.addColorStop(1, 'rgba(185,205,250,0)');
  g.fillStyle = pool; g.fillRect(90, 300, 900, 590);
  // the mug, the notebook, the closed laptop
  g.save(); g.translate(205, 400);
  box(-36, -36, 72, 72, '#121212', LINE, 2.5, 36); ell(0, 0, 26, 26, '#2c1e14');
  g.strokeStyle = LINE; g.lineWidth = 6; g.beginPath(); g.arc(46, 0, 13, -1.3, 1.3); g.stroke(); g.restore();
  g.save(); g.translate(235, 600); g.rotate(.07); box(-85, -105, 170, 210, '#1b1b1d', LINE, 2.5, 6);
  for (let k = 0; k < 7; k++) line([-62, -70 + k * 24, 62, -70 + k * 24], 1.5, DIM, 0); g.restore();
  g.save(); g.translate(865, 520); g.rotate(-.12); box(-95, -120, 190, 240, '#161618', LINE, 2.5, 12); line([-95, 100, 95, 100], 2, DIM, 0); g.restore();
  // the monitor: dark, then a page he writes on
  box(285, 318, 510, 290, '#080808', LINE, 3, 10);
  const scr = { x: 303, y: 334, w: 474, h: 258 };
  g.fillStyle = '#121519'; g.fillRect(scr.x, scr.y, scr.w, scr.h);
  if (lit > 0) {
    g.globalAlpha = lit; glow('rgba(200,215,255,.8)', 30); g.fillStyle = '#e4e9f1'; g.fillRect(scr.x, scr.y, scr.w, scr.h); noGlow();
    g.fillStyle = '#2a3140'; g.fillRect(scr.x + 40, scr.y + 30, 190, 14);
    const n = 3 + Math.floor(typing * 6);
    for (let k = 0; k < n && k < 8; k++) { const wl = k === n - 1 && n < 9 ? (typing * 6 % 1) : 1; g.fillStyle = '#7b8496'; g.fillRect(scr.x + 40, scr.y + 66 + k * 22, (330 + 60 * hash(k + 3)) * wl, 8); }
    g.globalAlpha = 1;
  }
  box(505, 608, 70, 22, '#101010', LINE, 2, 4);
  // keyboard and mouse
  box(365, 650, 350, 86, '#0f0f10', LINE, 2.5, 9);
  for (let r = 0; r < 3; r++) for (let c = 0; c < 13; c++) { g.fillStyle = 'rgba(255,255,255,.12)'; g.fillRect(380 + c * 25.5, 663 + r * 22, 19, 15); }
  box(758, 668, 40, 62, '#101010', LINE, 2.5, 20);
  // the phone: in his hands, then down on the desk, locked
  const ph = [lerp(540, 255, put), lerp(858, 812, put)], pa = lerp(0, -.22, put);
  const onDesk = put > .98;
  if (onDesk) phoneAt(ph[0], ph[1], pa, 0, lock, t, 0);
  // the chair behind him, then him: arms, shoulders, head
  box(390, 1095, 300, 120, '#131313', LINE, 3, 50);
  const sh = [[438, 1018], [642, 1018]];
  const tj = k => typing > 0 ? Math.sin(t * 34 + k * 2.1) * 3.5 * (Math.sin(t * 7 + k) > 0 ? 1 : 0) : 0;
  const kbL = [478, 716 + tj(0)], kbR = [602, 716 + tj(1)];
  const handL = [lerp(lerp(508, ph[0] + 26, put), kbL[0], reach), lerp(lerp(880, ph[1] + 40, put), kbL[1], reach)];
  const handR = [lerp(572, kbR[0], eio(seg(t, MOVE, MOVE + .4))), lerp(880, kbR[1], eio(seg(t, MOVE, MOVE + .4)))];
  g.save(); glow('rgba(255,255,255,.75)', 22); g.strokeStyle = WHITE; g.lineCap = 'round'; g.lineWidth = 34;
  for (const [s, h] of [[sh[0], handL], [sh[1], handR]]) { g.beginPath(); g.moveTo(s[0], s[1]); g.lineTo(h[0], h[1]); g.stroke(); }
  g.fillStyle = WHITE; g.beginPath(); g.ellipse(540, 1048, 168, 74, 0, 0, Math.PI * 2); g.fill(); noGlow();
  // the head, a little shadow under it on his shoulders so it reads from above
  g.shadowColor = 'rgba(0,0,0,.55)'; g.shadowBlur = 18; g.shadowOffsetY = 10; g.beginPath(); g.arc(540, 978, 58, 0, Math.PI * 2); g.fill(); noGlow();
  glow('rgba(255,255,255,.6)', 16); g.beginPath(); g.arc(540, 978, 58, 0, Math.PI * 2); g.fill(); noGlow();
  // the phone's cold light on his head while he scrolls
  const pl = 1 - put; if (pl > 0) { const hl = g.createRadialGradient(540, 925, 5, 540, 955, 90); hl.addColorStop(0, `rgba(150,185,255,${.45 * pl})`); hl.addColorStop(1, 'rgba(150,185,255,0)'); g.fillStyle = hl; g.beginPath(); g.arc(540, 978, 58, 0, Math.PI * 2); g.fill(); }
  g.restore();
  if (!onDesk) phoneAt(ph[0], ph[1], pa, 1, lock, t, t < NOW ? (t - 10.2) * 34 - (t > 14.86 ? (t - 14.86) * 26 : 0) : (NOW - 10.2) * 34 - (NOW - 14.86) * 26);
  // his hands over the phone's edges
  g.fillStyle = WHITE; glow('rgba(255,255,255,.7)', 14);
  for (const h of [handL, handR]) { g.beginPath(); g.arc(h[0], h[1], 19, 0, Math.PI * 2); g.fill(); } noGlow();
}

// —— words: one at a time, as in the reel (white, heavy, a soft shadow) ——
const CAP = { x: 500, y: 1300, mid: 960, maxW: 860 };
const show = w => w.replace(/[.,?!]/g, '');
function word(text, x, y, u, size, alpha = 1) {
  g.save(); g.textAlign = 'center'; g.textBaseline = 'middle';
  let s = size; g.font = `900 ${s}px Figtree`; while (g.measureText(text).width > CAP.maxW && s > 60) { s -= 4; g.font = `900 ${s}px Figtree`; }
  g.translate(x, y); const k = lerp(.9, 1, eo(u)); g.scale(k, k); g.globalAlpha = clamp(u * 2.5) * alpha;
  g.shadowColor = 'rgba(0,0,0,.6)'; g.shadowBlur = 18; g.shadowOffsetY = 5; g.fillStyle = WHITE; g.fillText(text, 0, 0);
  g.restore();
}
const NOCAP = new URLSearchParams(location.search).has('nocap');   // a clean frame for the cover
function captions(t) {
  if (NOCAP) return;
  for (let k = WORDS.length - 1; k >= 0; k--) {
    const w = WORDS[k];
    if (t >= w.a - .03 || k === 0) {   // the first word is on screen from frame 0
      if (t < w.end) word(show(w.w), CAP.x, w.centre ? CAP.mid : CAP.y, k === 0 ? 1 : seg(t, w.a - .03, w.a + .09), w.centre ? 116 : 100);
      break;
    }
  }
  const out = 1 - ss(seg(t, ...STACK_OUT));
  if (out > 0) STACK.forEach(([a, L], i) => { if (t >= a - .03) word(show(L), CAP.x, 660 + i * 140, seg(t, a - .03, a + .09), 80, out); });
}

// the end card (client, 08/12): the real logo on its cream rounded square, « Download now », Apple's badge
const ICON = { cx: 540, cy: 690, s: 320, r: .22 }, CTA_Y = 1000, BADGE = { w: 440, y: 1062 };
function endCard(t) {
  if (t < T.card) return;
  const { cx, cy } = ICON;
  const bg = g.createRadialGradient(cx, cy - 60, 30, cx, cy, 1300);
  bg.addColorStop(0, '#151215'); bg.addColorStop(.4, '#0C0A0C'); bg.addColorStop(1, '#040304');
  g.fillStyle = bg; g.fillRect(0, 0, W, H);
  const la = ss(seg(t, T.logo, T.logo + .45)), S = ICON.s * lerp(.97, 1, eo(seg(t, T.logo, T.logo + .6))), R = S * ICON.r;
  const gl = g.createRadialGradient(cx, cy + 240, 10, cx, cy + 240, 320);
  gl.addColorStop(0, `rgba(140,20,22,${.18 * la})`); gl.addColorStop(1, 'rgba(140,20,22,0)');
  g.fillStyle = gl; g.fillRect(0, cy - 120, W, 760);
  g.save(); g.globalAlpha = la; g.shadowColor = 'rgba(0,0,0,.8)'; g.shadowBlur = 80; g.shadowOffsetY = 20;
  g.fillStyle = LOGO_BG; g.beginPath(); g.roundRect(cx - S / 2, cy - S / 2, S, S, R); g.fill();
  g.shadowColor = 'rgba(0,0,0,0)'; g.shadowBlur = 0; g.shadowOffsetY = 0;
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

window.DUR = DUR;
window.render = t => {
  g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; noGlow();
  g.fillStyle = '#000'; g.fillRect(0, 0, W, H);
  if (t < T.card) {
    const S = shotAt(t);
    if (S.id === 'red') redShot(t, S);
    if (S.id === 'teal') tealShot(t, S);
    if (S.id === 'yellow') yellowShot(t, S);
    if (S.id === 'desk') {
      // the desk stays dim under the stacked words, so they read over it, and brightens as they go
      const dim = .55 * (1 - ss(seg(t, ...STACK_OUT)));
      const a = ss(seg(t, S.a, S.a + .35)) * (1 - ss(seg(t, 21.0, 21.3))) * (1 - dim), z = lerp(1.04, 1.12, ss(seg(t, S.a, 21.0)));
      g.save(); g.setTransform(z, 0, 0, z, 540 - 540 * z, 700 - 700 * z); deskShot(t); g.restore();
      g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; noGlow();
      if (a < 1) { g.fillStyle = `rgba(0,0,0,${1 - a})`; g.fillRect(0, 0, W, H); }   // fades from and to black
      // the rest of the frame stays night: a vignette
      const vg = g.createRadialGradient(540, 820, 380, 540, 820, 1150); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, `rgba(0,0,0,${.7 * a})`);
      g.fillStyle = vg; g.fillRect(0, 0, W, H);
    }
    if (['red', 'teal', 'yellow'].includes(S.id)) {   // daylight, softly darker at the edges so the words read
      const vg = g.createRadialGradient(540, 960, 500, 540, 960, 1250); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,.35)');
      g.fillStyle = vg; g.fillRect(0, 0, W, H);
    }
    captions(t);
  }
  endCard(t);
};
window.TEXTS = t => {
  // the words are the subtitle bar (each one is the reel's word, on screen while it is spoken): readcheck.mjs is told
  // only the call to action; the words' pace is the reel's (TREATMENT.md)
  const out = [];
  if (t >= T.logo + .2) out.push({ id: 'cta', text: CTA, x0: 100, y0: CTA_Y - 70, x1: 980, y1: CTA_Y + 20 });
  return out;
};
window.EV = ST.EVENTS.slice().sort((a, b) => a.t - b.t);

await Promise.all([document.fonts.load('900 80px Figtree'), document.fonts.load('800 66px Figtree')]);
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
