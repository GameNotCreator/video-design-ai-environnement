// video-101 « Assez fort » — page contract (render(t), DUR, READY, EV, TEXTS) for the lemo-opuscar render tools.
// Pure function of t, drawn in 2D: the reference reel's shots in its own look (glowing white stick figure at a dark desk,
// a pool of light, the captions above), recomposed for 9:16.
import * as ST from './story.js';
import { seg, ss, eo, eio, clamp, lerp, hash } from '/core/lib.js';
const { CLIPS, capEnd, T, DUR, shotAt, LOCK, BILL, PICK, MOM } = ST;

const W = 1080, H = 1920;
const cv = document.getElementById('c'); cv.width = W; cv.height = H;
cv.style.width = (innerWidth || W) + 'px'; cv.style.height = (innerHeight || H) + 'px';
const g = cv.getContext('2d');
const WHITE = '#f3f3f3', BACK = '#c9c9c9', RED = '#C41919';
const WOOD = '#262a24', WOOD_E = 'rgba(165,175,155,.75)', CREAM = '#F5F0E8', LOGO_BG = '#F9EBDE';
const CTA = 'Download now';
let logo, badge;

function glow(c, b) { g.shadowColor = c; g.shadowBlur = b; }
function noGlow() { g.shadowBlur = 0; g.shadowColor = 'rgba(0,0,0,0)'; g.shadowOffsetY = 0; }
function line(pts, w = 3, c = 'rgba(235,235,235,.85)', b = 0) {
  g.beginPath(); g.moveTo(pts[0], pts[1]); for (let i = 2; i < pts.length; i += 2) g.lineTo(pts[i], pts[i + 1]);
  g.strokeStyle = c; g.lineWidth = w; g.lineCap = 'round'; g.lineJoin = 'round'; if (b) glow('rgba(255,255,255,.5)', b); g.stroke(); noGlow();
}
const hex = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16));
const mixc = (a, b, u) => { const A = hex(a), B = hex(b); return `rgb(${A.map((v, i) => Math.round(lerp(v, B[i], u))).join(',')})`; };

// —— the stick figure: joints in units (feet at 0, up is negative, facing +x), drawn thick and glowing ——
const TYPE = { hip: [-4, -34], neck: [6, -72], head: [12, -86], kL: [20, -36], fL: [22, 0], kR: [16, -35], fR: [16, 0],
  eL: [16, -50], hL: [36, -50], eR: [12, -52], hR: [33, -52] };
const THINK = { ...TYPE, eL: [30, -50], hL: [21, -74] };
const LEAN = { ...TYPE, neck: [12, -70], head: [20, -83], eL: [34, -58], hL: [55, -57] };
const CALLSIT = { ...TYPE, eL: [26, -62], hL: [24, -84] };
const UP = { hip: [0, -48], neck: [2, -90], head: [3, -104], kL: [3, -24], fL: [4, 0], kR: [-2, -24], fR: [-4, 0],
  eL: [6, -69], hL: [7, -49], eR: [-3, -69], hR: [-4, -49] };
const CALL = { ...UP, eL: [18, -74], hL: [15, -97] };
const REACH = { ...UP, eL: [20, -92], hL: [36, -104] };
const HOLD = { ...UP, eL: [14, -70], hL: [26, -82] };
const PHONE = { ...UP, eL: [12, -66], hL: [24, -76] };
const blend = (A, B, u) => { const o = {}; for (const k in A) o[k] = [lerp(A[k][0], B[k][0], u), lerp(A[k][1], B[k][1], u)]; return o; };
function typing(J, t) { const o = { ...J }; o.hL = [J.hL[0], J.hL[1] + Math.sin(t * 31) * .8]; o.hR = [J.hR[0], J.hR[1] + Math.sin(t * 27 + 1) * .8]; return o; }
function fig(x, y, s, J, o = {}) {
  const f = o.f ?? 1, P = ([u, v]) => [x + f * u * s, y + v * s];
  g.save(); g.globalAlpha = o.alpha ?? 1; g.lineCap = 'round'; g.lineJoin = 'round';
  const col = o.ghost ? 'rgba(150,150,150,1)' : WHITE, back = o.ghost ? 'rgba(105,105,105,1)' : BACK;
  if (!o.ghost) glow('rgba(255,255,255,.75)', 18 * Math.min(s, 2.5));
  const limb = (a, b, c, w, cl) => { const [p, q, r] = [P(a), P(b), P(c)]; g.strokeStyle = cl; g.lineWidth = w * s; g.beginPath(); g.moveTo(...p); g.lineTo(...q); g.lineTo(...r); g.stroke(); };
  limb(J.hip, J.kR, J.fR, 9, back); limb(J.neck.map((v, i) => v + [0, 7][i]), J.eR, J.hR, 8, back);
  g.strokeStyle = col; g.lineWidth = 13 * s; g.beginPath(); g.moveTo(...P(J.hip)); g.lineTo(...P(J.neck)); g.stroke();
  limb(J.hip, J.kL, J.fL, 9, col);
  if (o.body) o.body(P, s);
  if (o.prop) o.prop(P(J.hL), s);
  limb(J.neck.map((v, i) => v + [0, 7][i]), J.eL, J.hL, 8, col);
  g.fillStyle = col; g.beginPath(); g.arc(...P(J.head), 12.5 * s, 0, Math.PI * 2); g.fill();
  noGlow(); g.restore();
  return P;
}
// his phone: a lit screen, then the red padlock (WeLockIn)
function phone([x, y], s, lit, lock, rot = 0) {
  g.save(); g.translate(x, y); g.rotate(rot); const w = 8 * s, h = 14 * s;
  g.fillStyle = '#0a0a0a'; g.fillRect(-w / 2, -h / 2, w, h);
  if (lit > 0 && lock < 1) { g.globalAlpha = lit * (1 - lock); glow('rgba(170,200,255,.9)', 16); g.fillStyle = '#cfdcf5'; g.fillRect(-w / 2 + 1.5, -h / 2 + 1.5, w - 3, h - 3); noGlow(); g.globalAlpha = 1; }
  if (lock > 0) { g.globalAlpha = lock; glow('rgba(196,25,25,.95)', 18); g.fillStyle = '#2a0606'; g.fillRect(-w / 2 + 1.5, -h / 2 + 1.5, w - 3, h - 3);
    g.fillStyle = RED; g.fillRect(-w * .24, -h * .02, w * .48, h * .26); g.strokeStyle = RED; g.lineWidth = s * 1.1; g.beginPath(); g.arc(0, -h * .02, w * .16, Math.PI, 0); g.stroke(); noGlow(); g.globalAlpha = 1; }
  g.strokeStyle = 'rgba(240,240,240,.8)'; g.lineWidth = 1.5; g.strokeRect(-w / 2, -h / 2, w, h);
  g.restore();
}

// —— the room: a desk scene in units around his feet (x0, FY) ——
const X0 = 400, FY = 1180, SC = 3;
const U = (u, v) => [X0 + u * SC, FY + v * SC];
function floorGlow() {
  const fl = g.createRadialGradient(540, FY, 10, 540, FY, 420); fl.addColorStop(0, 'rgba(255,255,255,.09)'); fl.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = fl; g.fillRect(80, FY - 300, 920, 520);
  line([180, FY, 900, FY], 2.5, 'rgba(200,200,200,.28)');
}
function chair() {
  const c = 'rgba(150,160,140,.75)';
  line([...U(-24, -30), ...U(6, -30)], 3.2 * SC, c); line([...U(-23, -30), ...U(-27, -70)], 2.6 * SC, c);
  line([...U(-20, -30), ...U(-21, 0)], 2 * SC, c); line([...U(3, -30), ...U(4, 0)], 2 * SC, c);
}
function desk() {
  const [ax, ay] = U(24, -47), [bx] = U(100, -47);
  g.fillStyle = WOOD; g.fillRect(ax, ay, bx - ax, 3 * SC);
  g.strokeStyle = WOOD_E; g.lineWidth = 2; g.strokeRect(ax, ay, bx - ax, 3 * SC);
  for (const u of [28, 96]) line([...U(u, -44), ...U(u, 0)], 2.2 * SC, 'rgba(150,160,140,.75)');
}
function laptop(t) {
  line([...U(28, -48), ...U(52, -48)], 2.2 * SC, 'rgba(200,205,195,.9)');
  line([...U(53, -48), ...U(58, -71)], 2.4 * SC, 'rgba(185,190,180,.95)');
  // the screen's light on him
  const [sx, sy] = U(50, -62), l = g.createRadialGradient(sx, sy, 5, sx, sy, 130);
  l.addColorStop(0, 'rgba(200,215,240,.10)'); l.addColorStop(1, 'rgba(200,215,240,0)'); g.fillStyle = l; g.fillRect(sx - 140, sy - 140, 280, 280);
}
function mug() { const [x, y] = U(72, -47), w = 6 * SC, h = 7 * SC;
  g.fillStyle = '#3a3e38'; g.fillRect(x, y - h, w, h); g.strokeStyle = 'rgba(200,205,195,.7)'; g.lineWidth = 2; g.strokeRect(x, y - h, w, h);
  g.beginPath(); g.arc(x + w + 3, y - h / 2, 4.5, -1.3, 1.3); g.stroke(); }
const STAND = [62, -55];
function stand(lock, lit = 0) {   // his phone on its little stand, at the end of the keyboard
  line([...U(64, -48), ...U(66, -55)], 1.2 * SC, 'rgba(150,160,140,.8)');
  phone(U(...STAND), SC, lit, lock, .14);
}
// the window, high on the wall: night (moon) → dawn (the sun comes up, light on the floor)
function windowW(a, dawn) {
  if (a <= 0) return;
  const [cx, cy] = U(84, -150), w = 27 * SC, h = 37 * SC;
  g.save(); g.globalAlpha = a;
  if (dawn > 0) {   // the morning light falling across the desk and floor
    g.save(); g.globalAlpha = a * dawn * .5; const bm = g.createLinearGradient(cx, cy, cx - 260, FY);
    bm.addColorStop(0, 'rgba(240,226,180,.32)'); bm.addColorStop(1, 'rgba(240,226,180,0)'); g.fillStyle = bm;
    g.beginPath(); g.moveTo(cx - w / 2, cy - h / 2); g.lineTo(cx + w / 2, cy + h / 2); g.lineTo(cx - 120, FY); g.lineTo(cx - 420, FY); g.closePath(); g.fill(); g.restore();
  }
  g.fillStyle = mixc('#121a15', '#6e6546', dawn); if (dawn > 0) glow(`rgba(240,226,180,${.6 * dawn})`, 30 * dawn);
  g.fillRect(cx - w / 2, cy - h / 2, w, h); noGlow();
  g.save(); g.beginPath(); g.rect(cx - w / 2, cy - h / 2, w, h); g.clip();
  // the moon sets, the sun rises
  const mx = cx - w * .18, my = cy - h * .22 + dawn * h * .8, mr = 4.6 * SC;
  g.globalAlpha = a * (1 - dawn); g.fillStyle = '#dfe2d2'; glow('rgba(230,235,215,.8)', 10); g.beginPath(); g.arc(mx, my, mr, 0, Math.PI * 2); g.fill(); noGlow();
  g.fillStyle = '#121a15'; g.beginPath(); g.arc(mx + mr * .45, my - mr * .25, mr * .9, 0, Math.PI * 2); g.fill();
  if (dawn > 0) { g.globalAlpha = a * dawn; g.fillStyle = '#f2e9c2'; glow('rgba(245,232,180,.9)', 22); g.beginPath(); g.arc(cx + w * .1, cy + h * .55 - dawn * h * .62, 5 * SC, 0, Math.PI * 2); g.fill(); noGlow(); }
  g.restore();
  g.strokeStyle = 'rgba(120,135,120,.9)'; g.lineWidth = 4; g.strokeRect(cx - w / 2, cy - h / 2, w, h);
  line([cx, cy - h / 2, cx, cy + h / 2], 3, 'rgba(120,135,120,.9)');
  g.restore();
}
// a banknote, pale and desaturated (the reel's)
function bill(x, y, rot, k = 1, a = 1) {
  g.save(); g.translate(x, y); g.rotate(rot); g.scale(k, k * .92); g.globalAlpha = a;
  g.fillStyle = '#c3ccb0'; glow('rgba(220,230,200,.5)', 8); g.fillRect(-17, -8, 34, 16); noGlow();
  g.strokeStyle = 'rgba(80,95,70,.9)'; g.lineWidth = 1.6; g.strokeRect(-13, -5, 26, 10);
  g.fillStyle = 'rgba(80,95,70,.9)'; g.beginPath(); g.arc(0, 0, 3.2, 0, Math.PI * 2); g.fill();
  g.restore();
}
function deskScene(t, J, o = {}) {
  floorGlow(); windowW(o.win ?? 1, o.dawn ?? 0);
  chair(); desk(); laptop(t);
  if (o.mug) mug();
  if (o.stand) stand(o.lock ?? 1, o.lit ?? 0);
  fig(X0, FY, SC, J, { prop: o.prop });
}

// —— the shots ——
function moneyShot(t, S) {
  deskScene(t, typing(TYPE, t), { win: 0 });
  // the banknotes swirl around him (the line he is told: « if you want it bad enough, you'll get it »)
  for (let i = 0; i < 30; i++) {
    const r = 140 + 230 * hash(i + 1), a0 = 6.283 * hash(i + 7), w = .35 + .35 * hash(i + 13), dir = i % 2 ? 1 : -1;
    const ang = a0 + dir * w * t, x = 520 + r * Math.cos(ang) * 1.2, y = 1010 + r * .42 * Math.sin(ang) + 20 * Math.sin(t * 1.7 + i);
    bill(x, y, ang * .7 + hash(i + 3) * 3, .8 + .5 * hash(i + 21), clamp(1.2 - Math.abs(Math.sin(ang)) * .2));
  }
}
function deskShot(t, S) {
  const think = eio(seg(t, 6.5, 6.95));
  deskScene(t, blend(typing(TYPE, t), THINK, think), { win: ss(seg(t, 4.56, 5.05)) });
}
function callShot(t, S) {
  floorGlow();
  const hx = 360, P = fig(hx, FY, SC, CALL, { prop: (p, s) => phone([p[0] + 1 * s, p[1] - 3 * s], s, 1, 0, -.15) });
  const ma = ss(seg(t, 9.4, 9.85)), mx = 760;
  if (ma > 0) {
    mother(mx, FY, ma);
    // the dotted line between their two phones
    const [ax, ay] = [hx + 18 * SC, FY - 104 * SC], [bx, by] = [mx - 18 * SC, FY - 104 * SC];
    g.save(); g.globalAlpha = ma * .9; g.setLineDash([4, 10]); g.lineDashOffset = -t * 26; g.strokeStyle = 'rgba(230,230,230,.9)'; g.lineWidth = 2.4;
    g.beginPath(); g.moveTo(ax, ay); g.quadraticCurveTo((ax + bx) / 2, ay - 120, bx, by); g.stroke(); g.restore();
  }
}
function mother(x, y, a) {   // his mother, grey, phone to her ear, facing him
  fig(x, y, SC, CALL, { f: -1, ghost: true, alpha: a, prop: (p, s) => phone([p[0] - 1 * s, p[1] - 3 * s], s, .8, 0, .15),
    body: (P, s) => { const [nx, ny] = P([2, -84]); g.fillStyle = '#4a4a4a'; g.strokeStyle = 'rgba(170,170,170,.9)'; g.lineWidth = 2;
      g.beginPath(); g.roundRect(nx - 10 * s, ny + 10 * s, 20 * s, 26 * s, 3 * s); g.fill(); g.stroke();
      g.beginPath(); g.arc(nx, ny + 27 * s, 4 * s, .1, Math.PI - .1); g.stroke(); } });
  const [hx, hy] = [x - 3 * SC + 11 * SC, y - 104 * SC - 6 * SC];   // her bun, at the back of her head
  g.save(); g.globalAlpha = a; g.fillStyle = 'rgba(150,150,150,1)'; g.beginPath(); g.arc(hx, hy, 6.5 * SC, 0, Math.PI * 2); g.fill(); g.restore();
}
function dawnShot(t, S) {
  deskScene(t, THINK, { dawn: ss(seg(t, 14.2, 15.7)) });
}
// the coat rack and his hoodie (units around his feet)
const RX = 430;
function rack() {
  const R = (u, v) => [RX + u * SC, FY + v * SC], c = 'rgba(160,170,150,.85)';
  line([...R(58, 0), ...R(58, -112)], 2 * SC, c); line([...R(40, -112), ...R(60, -112)], 2 * SC, c);
  line([...R(48, 0), ...R(68, 0)], 2 * SC, c);
}
function hoodie([x, y], a = 1) {   // hung from its hanger at (x, y)
  const s = SC; g.save(); g.globalAlpha = a;
  line([x, y - 6 * s, x, y], 1.2 * s, 'rgba(180,185,175,.9)');
  line([x - 13 * s, y + 6 * s, x, y, x + 13 * s, y + 6 * s], 1.2 * s, 'rgba(180,185,175,.9)');
  g.fillStyle = '#353a34'; g.strokeStyle = 'rgba(190,198,185,.7)'; g.lineWidth = 2;
  g.beginPath(); g.roundRect(x - 13 * s, y + 5 * s, 26 * s, 40 * s, 3 * s); g.fill(); g.stroke();   // body
  for (const sx of [-1, 1]) { g.beginPath(); g.roundRect(x + sx * 13 * s - (sx < 0 ? 6 * s : 0), y + 6 * s, 6 * s, 34 * s, 2 * s); g.fill(); g.stroke(); }   // sleeves
  g.beginPath(); g.arc(x, y + 9 * s, 7 * s, Math.PI * .1, Math.PI * .9); g.stroke();   // the hood
  g.beginPath(); g.roundRect(x - 8 * s, y + 28 * s, 16 * s, 9 * s, 2 * s); g.stroke();   // pocket
  g.restore();
}
const HANGER = [36, -104];
function rackShot(t, S) {
  floorGlow(); rack();
  const reach = eio(seg(t, 18.42, 18.85)), lift = eio(seg(t, 19.0, 19.55));
  const J = lift > 0 ? blend(REACH, HOLD, lift) : blend(UP, REACH, reach);
  const hang = lift > 0 ? [RX + J.hL[0] * SC, FY + J.hL[1] * SC] : [RX + HANGER[0] * SC, FY + HANGER[1] * SC];
  if (lift <= 0) hoodie(hang);
  fig(RX, FY, SC, J, { prop: lift > 0 ? p => hoodie(p) : null });
}
function dayShot(t, S) {
  deskScene(t, THINK, { mug: true, stand: true, lock: 1 });
}
function rack2Shot(t, S) {
  floorGlow(); rack(); hoodie([RX + HANGER[0] * SC, FY + HANGER[1] * SC]);
  const lock = ss(seg(t, LOCK, LOCK + .18));
  fig(RX, FY, SC, PHONE, { prop: (p, s) => phone([p[0] + 3 * s, p[1] - 4 * s], s * 1.15, 1, lock, -.25) });
}
function lastShot(t, S) {
  const lean = eio(seg(t, PICK[0], PICK[0] + .2)), toEar = eio(seg(t, PICK[0] + .2, PICK[1]));
  const inHand = t >= PICK[0] + .2, lock = 1 - ss(seg(t, PICK[0], PICK[0] + .2));
  const J = toEar > 0 ? blend(LEAN, CALLSIT, toEar) : blend(typing(TYPE, t), LEAN, lean);
  deskScene(t, J, { mug: true, stand: !inHand, lock, lit: 1,
    prop: inHand ? (p, s) => phone([p[0] + 1 * s, p[1] - 3 * s], s, 1, 0, lerp(.14, -.15, toEar)) : null });
  if (inHand) line([...U(64, -48), ...U(66, -55)], 1.2 * SC, 'rgba(150,160,140,.8)');
  // a banknote comes in by the window and lands on the desk
  if (t >= BILL[0]) {
    const u = seg(t, BILL[0], BILL[1]), [wx, wy] = U(84, -150), [dx, dy] = U(80, -49);
    const x = lerp(wx, dx, eo(u)) + Math.sin(u * 9) * 22 * (1 - u), y = lerp(wy, dy, u * u);
    bill(x, y, u < 1 ? Math.sin(u * 7) * .8 : .08, .85);
  }
  const ma = ss(seg(t, MOM, MOM + .45)); if (ma > 0) mother(X0 + 120 * SC, FY, ma);
}

// —— captions: a light line, then the bold line under it (the reel's) ——
const CAP = { x: 500, small: 296, big: 392, alone: 350, maxW: 860 };
function fitBig(text) {
  for (let s = 84; s >= 62; s -= 2) { g.font = `900 ${s}px Figtree`; if (g.measureText(text).width <= CAP.maxW) return { s, lines: [text] }; }
  const w = text.split(' '), m = Math.ceil(w.length / 2); return { s: 66, lines: [w.slice(0, m).join(' '), w.slice(m).join(' ')] };
}
function capAt(t) { for (let k = CLIPS.length - 1; k >= 0; k--) if (t >= CLIPS[k].a - .04 || k === 0) return t < capEnd(k) ? k : -1; return -1; }
const NOCAP = new URLSearchParams(location.search).has('nocap');   // a clean frame for the cover
function captions(t) {
  if (NOCAP) return;
  const k = capAt(t); if (k < 0) return; const c = CLIPS[k];
  g.save(); g.textAlign = 'center'; g.textBaseline = 'middle';
  if (c.small) {
    const u = k === 0 ? 1 : eo(seg(t, c.a - .04, c.a + .12));
    g.globalAlpha = u; g.font = '600 58px Figtree'; g.fillStyle = '#e9e9e9'; glow('rgba(255,255,255,.3)', 14);
    g.fillText(c.small, CAP.x, CAP.small + (1 - u) * 8); noGlow();
  }
  let cur = null; for (const [bt, tx] of c.big) if (t >= bt - .04) cur = [bt, tx];
  if (cur) {
    const u = eo(seg(t, cur[0] - .04, cur[0] + .1)), first = cur === c.big.find(b => t >= b[0] - .04) || c.big.length === 1;
    const sc = first ? lerp(.94, 1, u) : 1, F = fitBig(cur[1]), y = c.small ? CAP.big + (F.lines.length - 1) * F.s * .5 : CAP.alone;
    g.font = `900 ${F.s}px Figtree`; g.translate(CAP.x, y); g.scale(sc, sc); g.globalAlpha = first ? u : 1;
    g.fillStyle = WHITE; glow('rgba(255,255,255,.45)', 22);
    F.lines.forEach((L, i) => g.fillText(L, 0, (i - (F.lines.length - 1) / 2) * F.s * 1.08));
  }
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

const SCENES = { money: moneyShot, desk: deskShot, call: callShot, dawn: dawnShot, rack: rackShot, day: dayShot, rack2: rack2Shot, last: lastShot };
const ZOOM = { money: 1.45, desk: 1.55, call: 1.4, dawn: 1.55, rack: 1.55, day: 1.55, rack2: 1.75, last: 1.55 };
window.DUR = DUR;
window.render = t => {
  g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; noGlow();
  g.fillStyle = '#000'; g.fillRect(0, 0, W, H);
  if (t < T.card) {
    // a soft pool of light over the scene, as in the reel
    const pool = g.createRadialGradient(540, 980, 40, 540, 980, 760); pool.addColorStop(0, 'rgba(255,255,255,.07)'); pool.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = pool; g.fillRect(0, 200, W, 1500);
    // each shot fills the 9:16 frame between the captions and the bottom bar (the reel is 16:9); a slow push in
    const S = shotAt(t), Z = ZOOM[S.id] * (1 + .025 * ss(seg(t, S.a, Math.min(S.b, T.card))));
    const px = S.id.startsWith('rack') ? RX + 28 * SC : S.id === 'money' ? 540 : 560;
    g.setTransform(Z, 0, 0, Z, 540 - px * Z, 1000 - 1000 * Z); SCENES[S.id](t, S);
    g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; noGlow();
    const vg = g.createRadialGradient(540, 980, 380, 540, 980, 1050); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,.65)');
    g.fillStyle = vg; g.fillRect(0, 0, W, H);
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

await Promise.all([document.fonts.load('900 80px Figtree'), document.fonts.load('600 58px Figtree'), document.fonts.load('800 66px Figtree')]);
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
