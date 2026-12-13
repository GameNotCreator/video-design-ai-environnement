// video-100 « Une photo de ta vie » — page contract (render(t), DUR, READY, EV, TEXTS) for the lemo-opuscar render tools.
// Pure function of t, drawn in 2D: the reference reel's shots in its own look (glowing white stick figures and frames on
// black, a soft beam of light from the top, the captions above), recomposed for 9:16.
import * as ST from './story.js';
import { seg, ss, eo, eio, clamp, lerp } from '/core/lib.js';
const { CLIPS, capEnd, T, DUR, shotAt, LOCK, STAND, WALK_OUT } = ST;

const W = 1080, H = 1920;
const cv = document.getElementById('c'); cv.width = W; cv.height = H;
cv.style.width = (innerWidth || W) + 'px'; cv.style.height = (innerHeight || H) + 'px';
const g = cv.getContext('2d');
const WHITE = '#f3f3f3', BACK = '#c9c9c9', LINE = 'rgba(235,235,235,.85)', DIM = 'rgba(200,200,200,.35)', RED = '#C41919';
const CREAM = '#F5F0E8', ACC = '#F3EBA5', LOGO_BG = '#F9EBDE';
const CTA = 'Download now';
let logo, badge;

function glow(c, b) { g.shadowColor = c; g.shadowBlur = b; }
function noGlow() { g.shadowBlur = 0; g.shadowColor = 'rgba(0,0,0,0)'; g.shadowOffsetY = 0; }
function line(pts, w = 3, c = LINE, b = 8) {
  g.beginPath(); g.moveTo(pts[0], pts[1]); for (let i = 2; i < pts.length; i += 2) g.lineTo(pts[i], pts[i + 1]);
  g.strokeStyle = c; g.lineWidth = w; g.lineCap = 'round'; g.lineJoin = 'round'; glow('rgba(255,255,255,.5)', b); g.stroke(); noGlow();
}

// —— the stick figure: joints in units (feet at 0, up is negative, facing +x), drawn thick and glowing ——
const SIT = { hip: [-6, -32], neck: [14, -66], head: [25, -79], kL: [17, -35], fL: [19, 0], kR: [12, -33], fR: [11, 0],
  eL: [22, -45], hL: [31, -51], eR: [17, -46], hR: [29, -54] };
const UP = { hip: [0, -48], neck: [2, -90], head: [3, -104], kL: [3, -24], fL: [4, 0], kR: [-2, -24], fR: [-4, 0],
  eL: [6, -69], hL: [7, -49], eR: [-3, -69], hR: [-4, -49] };
const LIFT = { hip: [0, -41], neck: [0, -83], head: [0, -97], kL: [11, -21], fL: [13, 0], kR: [-11, -21], fR: [-13, 0],
  eL: [22, -78], hL: [25, -88], eR: [-22, -78], hR: [-25, -88] };
const BROKE = { hip: [0, -48], neck: [3, -90], head: [5, -104], kL: [4, -24], fL: [6, 0], kR: [-3, -24], fR: [-6, 0],
  eL: [18, -78], hL: [33, -76], eR: [-3, -69], hR: [-4, -49] };
const blend = (A, B, u) => { const o = {}; for (const k in A) o[k] = [lerp(A[k][0], B[k][0], u), lerp(A[k][1], B[k][1], u)]; return o; };
function walk(p) {
  const bob = -Math.abs(Math.sin(p)) * 2.5, hip = [0, -47 + bob], neck = [6, -89 + bob], head = [8, -103 + bob];
  const leg = ph => { const th = .42 * Math.sin(ph), bend = .6 * Math.max(0, Math.sin(ph + 1.6));
    const k = [hip[0] + 24 * Math.sin(th), hip[1] + 24 * Math.cos(th)]; return [k, [k[0] + 24 * Math.sin(th - bend), Math.min(0, k[1] + 24 * Math.cos(th - bend))]]; };
  const sh = [neck[0] - 1, neck[1] + 7];
  const arm = ph => { const f = -.4 * Math.sin(ph), e = [sh[0] + 20 * Math.sin(f), sh[1] + 20 * Math.cos(f)]; return [e, [e[0] + 19 * Math.sin(f + .4), e[1] + 19 * Math.cos(f + .4)]]; };
  const [kL, fL] = leg(p), [kR, fR] = leg(p + Math.PI), [eL, hL] = arm(p + Math.PI), [eR, hR] = arm(p);
  return { hip, neck, head, kL, fL, kR, fR, eL, hL, eR, hR };
}
function fig(x, y, s, J, o = {}) {
  const f = o.f ?? 1, P = ([u, v]) => [x + f * u * s, y + v * s];
  g.save(); g.globalAlpha = o.alpha ?? 1; g.lineCap = 'round'; g.lineJoin = 'round';
  const col = o.ghost ? 'rgba(150,150,150,.9)' : WHITE, back = o.ghost ? 'rgba(110,110,110,.9)' : BACK;
  if (!o.ghost) glow('rgba(255,255,255,.75)', 18 * Math.min(s, 2.5));
  const limb = (a, b, c, w, cl) => { const [p, q, r] = [P(a), P(b), P(c)]; g.strokeStyle = cl; g.lineWidth = w * s; g.beginPath(); g.moveTo(...p); g.lineTo(...q); g.lineTo(...r); g.stroke(); };
  limb(J.hip, J.kR, J.fR, 9, back); limb(J.neck.map((v, i) => v + [0, 7][i]), J.eR, J.hR, 8, back);
  g.strokeStyle = col; g.lineWidth = 13 * s; g.beginPath(); g.moveTo(...P(J.hip)); g.lineTo(...P(J.neck)); g.stroke();
  limb(J.hip, J.kL, J.fL, 9, col);
  if (o.prop) o.prop(P(J.hL), s);
  limb(J.neck.map((v, i) => v + [0, 7][i]), J.eL, J.hL, 8, col);
  g.fillStyle = col; g.beginPath(); g.arc(...P(J.head), 12.5 * s, 0, Math.PI * 2); g.fill();
  noGlow(); g.restore();
}
// his phone, in his hand or on the box: a lit screen, then the red padlock (WeLockIn)
function phone([x, y], s, lit, lock, rot = -.5) {
  g.save(); g.translate(x, y); g.rotate(rot); const w = 8 * s, h = 14 * s;
  g.fillStyle = '#0a0a0a'; g.fillRect(-w / 2, -h / 2, w, h);
  if (lit > 0 && lock < 1) { g.globalAlpha = lit * (1 - lock); glow('rgba(170,200,255,.9)', 16); g.fillStyle = '#cfdcf5'; g.fillRect(-w / 2 + 1.5, -h / 2 + 1.5, w - 3, h - 3); noGlow(); g.globalAlpha = 1; }
  if (lock > 0) { g.globalAlpha = lock; glow('rgba(196,25,25,.95)', 16); g.fillStyle = '#2a0606'; g.fillRect(-w / 2 + 1.5, -h / 2 + 1.5, w - 3, h - 3);
    g.fillStyle = RED; g.fillRect(-w * .24, -h * .02, w * .48, h * .26); g.strokeStyle = RED; g.lineWidth = s * 1.1; g.beginPath(); g.arc(0, -h * .02, w * .16, Math.PI, 0); g.stroke(); noGlow(); g.globalAlpha = 1; }
  g.strokeStyle = 'rgba(240,240,240,.8)'; g.lineWidth = 1.5; g.strokeRect(-w / 2, -h / 2, w, h);
  g.restore();
}
function crate(x, y, s, a = 1) {   // the box he sits on
  g.save(); g.globalAlpha = a; g.fillStyle = '#3c3c3c'; g.fillRect(x - 30 * s, y - 30 * s, 36 * s, 30 * s);
  g.strokeStyle = 'rgba(220,220,220,.5)'; g.lineWidth = 2; g.strokeRect(x - 30 * s, y - 30 * s, 36 * s, 30 * s); g.restore();
}
// him on his box on his phone (the picture); `up` 0..1 = standing up, the phone left locked on the box
function sitting(t, x, y, s, o = {}) {
  const up = o.up ?? 0, lock = o.lock ?? 0;
  crate(x, y, s);
  if (o.ghost) fig(x, y, s, SIT, { ghost: true, alpha: o.ghost });
  const onBox = up > .15, ph = onBox ? [x - 6 * s, y - 33 * s] : null;
  if (ph) phone(ph, s, 0, lock, 0);
  if (o.hide) return;
  const J = blend(SIT, UP, eio(up));
  fig(x + (o.dx ?? 0), y, s, J, { prop: onBox ? null : (p, s2) => phone([p[0] + 2 * s2, p[1] - 3 * s2], s2, 1, lock) });
}
function frame(cx, cy, w, h, rot, inner, a = 1, bright = 1) {
  g.save(); g.translate(cx, cy); g.rotate(rot); g.globalAlpha = a;
  g.fillStyle = '#060606'; g.fillRect(-w / 2, -h / 2, w, h);
  g.save(); g.beginPath(); g.rect(-w / 2, -h / 2, w, h); g.clip(); inner(); g.restore();
  g.strokeStyle = `rgba(240,240,240,${.85 * bright})`; g.lineWidth = 3.5; glow('rgba(255,255,255,.55)', 12); g.strokeRect(-w / 2, -h / 2, w, h); noGlow();
  g.restore();
}
const FL = 150;   // the floor inside a picture, from its centre
function pictureInner(t, s, o = {}) { line([-260, FL, 260, FL], 2, DIM, 0); sitting(t, 14, FL, s, o); }

// —— the shots ——
const CY = 930;
function snapShot(t, S) {
  const u = seg(t, S.a, S.b), k = lerp(300, 272, eo(u));
  frame(540, CY, 470, 470, 0, () => pictureInner(t, 2.3));
  g.strokeStyle = 'rgba(235,235,235,.8)'; g.lineWidth = 4; g.lineCap = 'square';
  for (const [sx, sy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { const x = 540 + sx * k, y = CY + sy * k;
    g.beginPath(); g.moveTo(x, y - sy * 40); g.lineTo(x, y); g.lineTo(x - sx * 40, y); g.stroke(); }
}
function photoShot(t, S) {
  const u = eo(seg(t, S.a + .05, S.a + .8)), sc = lerp(1, .95, u);
  frame(540, CY + 10 * u, 470 * sc, 470 * sc, -.065 * u, () => { g.scale(sc, sc); pictureInner(t, 2.3); });
}
function floorLine(y) { line([180, y, 900, y], 2.5, DIM, 4); }
function brokeShot(t, S) {
  const y = 1130; floorLine(y);
  const sh = Math.sin(t * 52) * 2.2 * (1 - seg(t, 6.9, 7.2));
  const J = blend(BROKE, BROKE, 0); J.hL = [33, -76 + sh]; J.eL = [18, -78 + sh * .4];
  fig(470, y, 2.6, J, { prop: (p, s) => { g.save(); g.translate(p[0] + 6 * s, p[1] - 2 * s); g.rotate(-.35 + sh * .03);
    g.fillStyle = '#1a1a1a'; g.fillRect(-9 * s, -6 * s, 18 * s, 12 * s); g.strokeStyle = 'rgba(240,240,240,.85)'; g.lineWidth = 2.5; g.strokeRect(-9 * s, -6 * s, 18 * s, 12 * s);
    g.beginPath(); g.moveTo(-9 * s, -1 * s); g.lineTo(9 * s, -1 * s); g.stroke(); g.restore(); } });
  // one coin falls out and rolls to a stop
  const c0 = 6.25, fall = seg(t, c0, c0 + .42), roll = eo(seg(t, c0 + .42, c0 + 1.1));
  if (t >= c0) { const x = 470 + 42 * 2.6 + roll * 40, yy = lerp(1130 - 76 * 2.6, y - 7, fall * fall);
    glow('rgba(243,235,165,.9)', 12); g.fillStyle = ACC; g.beginPath(); g.ellipse(x, yy, 7, 7, 0, 0, Math.PI * 2); g.fill(); noGlow(); }
}
function shapeShot(t, S) {
  const y = 1130; floorLine(y);
  const k = Math.sin(t * 40) * 1.4, J = blend(LIFT, LIFT, 0); J.kL = [11 + k, -21]; J.kR = [-11 - k, -21];
  const x = 540, s = 2.6, by = y - 88 * s - 2, tilt = Math.sin(t * 3.1) * .03;
  fig(x, y, s, J);
  g.save(); g.translate(x, by); g.rotate(tilt); glow('rgba(255,255,255,.7)', 14); g.fillStyle = WHITE;
  g.fillRect(-150, -5, 300, 10);
  for (const sx of [-1, 1]) for (const [dx, hh] of [[118, 92], [134, 72], [148, 52]]) g.fillRect(sx * dx - 6, -hh / 2, 12, hh);
  noGlow(); g.restore();
}
const FLIPS = [9.25, 9.85, 10.4, 10.85, 11.25, 11.6, 11.9, 12.15, 12.38, 12.58, 12.76, 12.92, 13.07, 13.2];
const DAYS = [1, 2, 4, 9, 23, 41, 78, 120, 217, 300, 365, 412, 497, 604, 730];
function somedayShot(t, S) {
  const y = 1130; floorLine(y);
  sitting(t, 400, y, 2.5);
  const n = FLIPS.filter(f => t >= f).length, cx = 735, cy = 900, w = 210, h = 230;
  const page = (num, a = 1) => { g.save(); g.globalAlpha *= a; g.fillStyle = '#0d0d0d'; g.fillRect(-w / 2, -h / 2, w, h);
    g.strokeStyle = 'rgba(240,240,240,.85)'; g.lineWidth = 3; g.strokeRect(-w / 2, -h / 2, w, h);
    g.fillStyle = WHITE; g.font = `900 ${num > 99 ? 96 : 112}px Figtree`; g.textAlign = 'center'; g.textBaseline = 'middle'; glow('rgba(255,255,255,.5)', 12); g.fillText(String(num), 0, 18); noGlow(); g.restore(); };
  g.save(); g.translate(cx, cy); page(DAYS[n]); g.restore();
  for (const [x0, x1] of [[-50, -50], [50, 50]]) { line([cx + x0, cy - h / 2 - 22, cx + x1, cy - h / 2 + 14], 6, WHITE, 8); }
  for (let i = Math.max(0, n - 3); i < n; i++) {   // the torn pages fall away
    const u = seg(t, FLIPS[i], FLIPS[i] + .6); if (u >= 1) continue;
    g.save(); g.translate(cx + u * 120, cy + u * u * 520); g.rotate(u * .9); page(DAYS[i], 1 - u); g.restore();
  }
}
function heldShot(t, S) {
  const rise = eo(seg(t, S.a + .05, S.a + .6)), z = lerp(1, 1.05, ss(seg(t, S.a, S.b)));
  const cx = 540, cy = 900, sz = 440 * z;
  frame(cx, cy, sz, sz, -.03, () => { g.scale(z * .94, z * .94); pictureInner(t, 2.3); });
  // two arms come up from below and hold the picture by its sides
  for (const sx of [-1, 1]) {
    const hx = cx + sx * (sz / 2 + 6), hy = cy + 30, bx = cx + sx * 380, by = 1980;
    const x = lerp(bx, hx, rise), y = lerp(by, hy, rise);
    line([bx, by, lerp(bx, hx - sx * 10, rise), lerp(by, hy + 60, rise), x, y], 30, WHITE, 18);
    glow('rgba(255,255,255,.8)', 14); g.fillStyle = WHITE; g.beginPath(); g.arc(x, y, 21, 0, Math.PI * 2); g.fill(); noGlow();
  }
}
function getupShot(t, S) {
  const lock = ss(seg(t, LOCK, LOCK + .18)), up = seg(t, STAND[0], STAND[1]), out = eio(seg(t, WALK_OUT[0], WALK_OUT[1]));
  const fx = lerp(540, 400, eio(seg(t, 21.78, 22.9))), cy = 900, sz = 440;
  const walking = t >= WALK_OUT[0];
  frame(fx, cy, sz, sz, 0, () => { g.scale(.94, .94); line([-260, FL, 260, FL], 2, DIM, 0); sitting(t, 14, FL, 2.3, { up, lock, ghost: .45 * ss(seg(t, STAND[0] + .2, STAND[1])), hide: walking }); });
  if (walking) {   // he walks out of the picture, into the room
    const x0 = fx + 14 * .94, x = lerp(x0, 820, out), s = lerp(2.3 * .94, 2.6, out), y = lerp(cy + FL * .94, 1150, out);
    if (out < 1) fig(x, y, s, walk((t - WALK_OUT[0]) * 7.5));
    else fig(x, y, s, UP);
    if (out > .25) line([fx + sz / 2 + 10, 1150, 960, 1150], 2.5, `rgba(200,200,200,${.35 * ss(seg(out, .25, .6))})`, 4);
  }
}
const BARS = [[255, 130, 170], [420, 145, 240], [595, 160, 320], [785, 175, 410]];
function climbShot(t, S) {
  const y = 1150, u = seg(t, S.a + .05, S.b - .1), x = lerp(170, 860, u), s = lerp(1.5, 2.75, u);
  line([150, y, 930, y], 2.5, DIM, 4);
  for (const [cx, w, h] of BARS) { const lit = ss(1 - Math.abs(x - cx) / 160);
    g.strokeStyle = `rgba(235,235,235,${.45 + .45 * lit})`; g.lineWidth = 3.5; glow('rgba(255,255,255,.5)', 6 + 14 * lit); g.strokeRect(cx - w / 2, y - h, w, h); noGlow(); }
  fig(x, y, s, walk((t - S.a) * 7.5));
}
function doorShot(t, S) {
  const u = seg(t, S.a, 33.2), bright = 1 + .35 * ss(seg(t, 30.8, 31.3));
  const F = { x0: 330, x1: 750, y0: 640, y1: 1200 }, B = { x0: 450, x1: 800, y0: 590, y1: 1060 };
  // the light it throws on the floor
  const fl = g.createRadialGradient(560, 1200, 10, 560, 1200, 420); fl.addColorStop(0, `rgba(255,255,255,${.16 * bright})`); fl.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = fl; g.fillRect(100, 1000, 900, 420);
  const beam = (pts, w, a) => line(pts, w, `rgba(240,240,240,${Math.min(1, a * bright)})`, 22 * bright);
  beam([B.x0, B.y1, B.x0, B.y0, B.x1, B.y0, B.x1, B.y1], 16, .55);
  beam([B.x0, B.y0, F.x0, F.y0], 14, .6); beam([B.x1, B.y0, F.x1, F.y0], 14, .6); beam([B.x1, B.y1, F.x1, F.y1], 14, .6); beam([B.x0, B.y1, F.x0, F.y1], 10, .4);
  // he walks in from the back and out through the front
  const p = eio(u), x = lerp(520, 800, p), y = lerp(1060, 1290, p), s = lerp(1.55, 2.7, p);
  const front = () => beam([F.x0, F.y1, F.x0, F.y0, F.x1, F.y0, F.x1, F.y1], 26, .95);
  const him = () => fig(x, y, s, u < 1 ? walk((t - S.a) * 6.5) : UP);
  if (p < .62) { him(); front(); } else { front(); him(); }
}

// —— captions: the pill above the big line (the reel's) ——
const CAP = { x: 500, pill: 306, big: 404, maxW: 880 };
function fitBig(text) {
  for (let s = 88; s >= 64; s -= 2) { g.font = `900 ${s}px Figtree`; if (g.measureText(text).width <= CAP.maxW) return { s, lines: [text] }; }
  const w = text.split(' '), m = Math.ceil(w.length / 2); g.font = '900 70px Figtree'; return { s: 70, lines: [w.slice(0, m).join(' '), w.slice(m).join(' ')] };
}
function capAt(t) { for (let k = CLIPS.length - 1; k >= 0; k--) if (t >= CLIPS[k].a - .04 || k === 0) return t < capEnd(k) ? k : -1; return -1; }
const NOCAP = new URLSearchParams(location.search).has('nocap');   // a clean frame for the cover
function captions(t) {
  if (NOCAP) return;
  const k = capAt(t); if (k < 0) return; const c = CLIPS[k];
  const u = k === 0 ? 1 : eo(seg(t, c.a - .04, c.a + .1)), sc = lerp(.94, 1, u);
  g.save(); g.textAlign = 'center'; g.textBaseline = 'middle';
  if (c.pill) {
    g.font = '800 25px Figtree'; g.letterSpacing = '2.5px'; const pw = g.measureText(c.pill).width + 40;
    g.strokeStyle = 'rgba(255,255,255,.9)'; g.lineWidth = 2.4; g.fillStyle = '#000';
    g.beginPath(); g.roundRect(CAP.x - pw / 2, CAP.pill - 22, pw, 44, 22); g.fill(); g.stroke();
    g.fillStyle = WHITE; g.fillText(c.pill, CAP.x, CAP.pill + 1); g.letterSpacing = '0px';
  }
  const F = fitBig(c.big); g.font = `900 ${F.s}px Figtree`;
  g.translate(CAP.x, CAP.big); g.scale(sc, sc); g.globalAlpha = u;
  g.fillStyle = c.accent ? ACC : WHITE; glow(c.accent ? 'rgba(243,235,165,.7)' : 'rgba(255,255,255,.45)', 22);
  F.lines.forEach((L, i) => g.fillText(L, 0, (i - (F.lines.length - 1) / 2) * F.s * 1.08));
  g.restore(); noGlow();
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

const SCENES = { snap: snapShot, photo: photoShot, broke: brokeShot, shape: shapeShot, someday: somedayShot, held: heldShot, getup: getupShot, climb: climbShot, door: doorShot };
const ZOOM = { snap: 1.35, photo: 1.35, broke: 1.35, shape: 1.35, someday: 1.28, held: 1.25, getup: 1.3, climb: 1.12, door: 1.2 };
window.DUR = DUR;
window.render = t => {
  g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; noGlow();
  g.fillStyle = '#000'; g.fillRect(0, 0, W, H);
  if (t < T.card) {
    // the soft beam of light from the top, as in the reel
    const bm = g.createLinearGradient(400, 0, 680, 0); bm.addColorStop(0, 'rgba(255,255,255,0)'); bm.addColorStop(.5, 'rgba(255,255,255,.06)'); bm.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = bm; g.fillRect(400, 0, 280, 1300);
    // each shot fills the 9:16 frame between the captions and the bottom bar (the reel is 16:9)
    const S = shotAt(t), Z = ZOOM[S.id]; g.setTransform(Z, 0, 0, Z, 540 - 540 * Z, 930 - 930 * Z); SCENES[S.id](t, S);
    g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; noGlow();
    const vg = g.createRadialGradient(540, 930, 360, 540, 930, 1000); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,.6)');
    g.fillStyle = vg; g.fillRect(0, 0, W, H);
    // the camera's flash (the reel's cut to white at 1.13 s)
    const fl = seg(t, 1.13, 1.45); if (fl > 0 && fl < 1) { g.fillStyle = `rgba(255,255,255,${1 - eo(fl)})`; g.fillRect(0, 0, W, H); }
    captions(t);
    const fo = seg(t, T.card - .35, T.card); if (fo > 0) { g.fillStyle = `rgba(0,0,0,${ss(fo)})`; g.fillRect(0, 0, W, H); }
  }
  endCard(t);
};
window.TEXTS = t => {
  // the captions are the subtitle bar (each holds while its words are said): readcheck.mjs is told only the call to action
  const out = [];
  if (t >= T.logo + .2) out.push({ id: 'cta', text: CTA, x0: 100, y0: CTA_Y - 70, x1: 980, y1: CTA_Y + 20 });
  return out;
};
window.EV = ST.EVENTS.slice().sort((a, b) => a.t - b.t);

await Promise.all([document.fonts.load('900 80px Figtree'), document.fonts.load('800 25px Figtree'), document.fonts.load('800 66px Figtree')]);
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
