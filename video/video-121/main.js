// video-121 « No time » — a copy of the reference reel (Dg8ljpPhN-S): a stick figure in a dark room drawn in white lines, red
// for what hurts, one picture per phrase (dissolves), the captions word by word at the top. Drawn in the reel's own units
// (720 × 1280, scaled ×1.5 to 1080 × 1920) so every picture sits where the reel puts it. Ours: on « Set a timer » the timer is
// his phone, and it locks (red padlock); « One hour » counts down on it; then the end card.
import * as ST from './story.js';
import { seg, ss, eo, eio, clamp, lerp } from '/core/lib.js';
const { LOCK, T, DUR, XF, SCENES, CAPS } = ST;

const W = 1080, H = 1920, K = 1.5, FY = 755;   // FY: the floor line, in reel units
const NOCAP = new URLSearchParams(location.search).get('nocap') === '1';
const cv = document.getElementById('c'); cv.width = W; cv.height = H;
const g0 = cv.getContext('2d'); let g = g0;
const OC = document.createElement('canvas'); OC.width = W; OC.height = H; const og = OC.getContext('2d');
const RED = '#D01E26', CREAM = '#F5F0E8', LOGO_BG = '#F9EBDE', CTA = 'Download now';
const WL = 'rgba(242,242,242,.95)', FL = 'rgba(210,210,214,.55)', GR = 'rgba(210,210,214,.32)';
let logo, badge;
function rgba(hex, a) { const n = parseInt(hex.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`; }
function noGlow() { g.shadowBlur = 0; g.shadowColor = 'rgba(0,0,0,0)'; }
function pl(p, c, w) { if (c) g.strokeStyle = c; if (w) g.lineWidth = w; g.beginPath(); g.moveTo(p[0][0], p[0][1]); for (let i = 1; i < p.length; i++) g.lineTo(p[i][0], p[i][1]); g.stroke(); }
function sty(c = FL, w = 1.5) { g.strokeStyle = c; g.lineWidth = w; g.lineCap = 'round'; g.lineJoin = 'round'; g.setLineDash([]); }
function box(x, y, w, h, r = 0, c, lw, fill) { g.beginPath(); g.roundRect(x, y, w, h, r); if (fill) { g.fillStyle = fill; g.fill(); } if (c !== null) { sty(c || FL, lw || 1.5); g.stroke(); } }
function circ(x, y, r, c, lw, fill) { g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); if (fill) { g.fillStyle = fill; g.fill(); } if (c !== null) { sty(c || FL, lw || 1.5); g.stroke(); } }
function txt(s, x, y, size, col, font = '800 {}px Figtree', align = 'center') { g.font = font.replace('{}', size); g.fillStyle = col; g.textAlign = align; g.textBaseline = 'middle'; g.fillText(s, x, y); }
function glowAt(x, y, r, col, a) { if (a <= 0) return; const gr = g.createRadialGradient(x, y, 1, x, y, r); gr.addColorStop(0, rgba(col, a)); gr.addColorStop(.5, rgba(col, a * .35)); gr.addColorStop(1, rgba(col, 0)); g.fillStyle = gr; g.fillRect(x - r, y - r, 2 * r, 2 * r); }
const D2R = d => (d - 90) * Math.PI / 180;   // clock degrees (0 = top, clockwise) to canvas radians

// ———————————————————— the backdrop: near black, a red heat behind the figure when the voice gets angry ————————————————————
function bg(a, gx = 360, gy = 690) {
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0);
  g.fillStyle = '#0c0c0d'; g.fillRect(0, 0, W, H);
  const c = g.createRadialGradient(540, 1020, 40, 540, 1020, 900); c.addColorStop(0, 'rgba(34,34,36,.55)'); c.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = c; g.fillRect(0, 0, W, H);
  if (a > 0) { const r = g.createRadialGradient(gx * K, gy * K, 10, gx * K, gy * K, 620); r.addColorStop(0, `rgba(150,14,20,${.42 * a})`); r.addColorStop(.6, `rgba(110,10,14,${.16 * a})`); r.addColorStop(1, 'rgba(80,0,0,0)'); g.fillStyle = r; g.fillRect(0, 0, W, H); }
  const v = g.createLinearGradient(0, 0, 0, H); v.addColorStop(0, 'rgba(0,0,0,.7)'); v.addColorStop(.3, 'rgba(0,0,0,0)'); v.addColorStop(.72, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,.75)');
  g.fillStyle = v; g.fillRect(0, 0, W, H);
  g.restore();
}

// ———————————————————— the room (reel units): bookshelf, plant, window, clock, shelf, lamp, picture, side table ————————————————————
function room(night, o = {}) {
  sty(FL, 1.4);
  pl([[-30, FY], [750, FY]]);
  if (!o.noShelf) {   // the bookshelf
    box(27, 592, 73, FY - 592, 1);
    for (const y of [633, 674, 715]) pl([[27, y], [100, y]]);
    for (let s = 0; s < 4; s++) { const y0 = [592, 633, 674, 715][s] + 4, y1 = [633, 674, 715, FY][s]; for (let i = 0; i < 9; i++) { const x = 32 + i * 7.4, hh = 9 + ((i * 7 + s * 3) % 5) * 4; if (x < 96) pl([[x, y1 - 1], [x, Math.max(y0, y1 - hh)]], GR, 1.2); } }
  }
  if (!o.noPlant) { sty(FL, 1.4); pl([[191, 733], [211, 733], [208, FY], [194, FY], [191, 733]]); for (const [x, y] of [[184, 700], [194, 693], [206, 696], [217, 704], [200, 688]]) pl([[201, 733], [x, y]]); }
  // the window, with the moon (night) or the sun (day)
  sty(FL, 1.4); box(210, 523, 86, 104, 1); pl([[253, 523], [253, 627]]); pl([[210, 575], [296, 575]]); pl([[206, 628], [300, 628]]);
  if (night) {
    g.beginPath(); g.arc(274, 548, 9, .9, 5.4, false); g.arc(279, 548, 7.03, 4.81, 1.48, true); g.closePath(); g.fillStyle = 'rgba(240,240,240,.9)'; g.fill();
    g.fillStyle = 'rgba(230,230,235,.6)'; for (const [x, y] of [[226, 540], [238, 560], [229, 596], [266, 600], [281, 612], [240, 612]]) { g.beginPath(); g.arc(x, y, .9, 0, 7); g.fill(); }
  } else {
    circ(274, 550, 5.5, WL, 1.3); sty(WL, 1.2); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; pl([[274 + Math.cos(a) * 8.5, 550 + Math.sin(a) * 8.5], [274 + Math.cos(a) * 12, 550 + Math.sin(a) * 12]]); }
  }
  if (!o.noClock) { circ(462, 545, 14, FL, 1.4); sty(RED, 1.6); pl([[462, 545], [474, 541]]); sty(WL, 1.3); pl([[462, 545], [457, 538]]); }
  if (!o.noBars) { sty(FL, 1.2); pl([[384, 600], [458, 600]]); [12, 17, 11, 15, 9, 14, 12].forEach((h, i) => box(387 + i * 7.2, 600 - h, 5, h, 0, FL, 1.1)); pl([[447, 600], [452, 590], [457, 600]]); }
  if (!o.noLamp) { sty(FL, 1.4); pl([[498, 641], [508, 641], [513, 661], [493, 661], [498, 641]]); pl([[503, 661], [503, FY]]); pl([[494, FY], [512, FY]]); }
  sty(FL, 1.4); box(604, 557, 52, 45, 1); pl([[610, 596], [624, 580], [633, 589], [642, 576], [651, 596]]); circ(645, 567, 3.5, FL, 1.2);
  sty(FL, 1.4); pl([[596, 712], [657, 712]]); pl([[601, 712], [601, FY]]); pl([[652, 712], [652, FY]]); pl([[620, 712], [622, 700], [632, 700], [634, 712]]);
  for (const [x, y] of [[617, 684], [626, 680], [636, 686], [627, 688]]) pl([[627, 700], [x, y]]);
}

// ———————————————————— the stick figure ————————————————————
const STAND = { aL: [[-7, -58], [-11, -44]], aR: [[7, -58], [11, -44]], lL: [[-5, -21], [-9, 0]], lR: [[5, -21], [9, 0]] };
const P = o => Object.assign({}, STAND, o);
const SHRUG = P({ aL: [[-12, -63], [-16, -77]], aR: [[12, -63], [16, -77]] });
const HIPS = P({ aL: [[-12, -62], [-5, -50]], aR: [[12, -62], [5, -50]], lL: [[-6, -21], [-11, 0]], lR: [[6, -21], [11, 0]] });
const POINT = P({ aR: [[13, -70], [28, -72]] });
const FISTS = P({ aL: [[-11, -59], [-15, -48]], aR: [[11, -59], [15, -48]], lL: [[-7, -21], [-12, 0]], lR: [[7, -21], [12, 0]] });
const CHIN = P({ aR: [[10, -60], [3, -80]] });
const PHONEUP = P({ aR: [[10, -62], [9, -79]] });
const VICT = P({ aL: [[-9, -86], [-15, -101]], aR: [[9, -86], [15, -101]], lL: [[-7, -21], [-12, 0]], lR: [[7, -21], [12, 0]] });
const KICK = P({ aL: [[-12, -66], [-22, -62]], aR: [[11, -64], [18, -75]], lL: [[-3, -21], [-6, 0]], lR: [[13, -33], [28, -38]] });
const LIFT = P({ aL: [[-13, -80], [-12, -100]], aR: [[13, -80], [12, -100]] });
const PULL = P({ aL: [[10, -64], [24, -60]], aR: [[12, -62], [26, -57]], lL: [[-8, -20], [-15, 0]], lR: [[6, -21], [10, 0]] });
const HUG = { hip: [0, -6], sh: [-4, -34], hd: [-5, -50], lL: [[12, -22], [16, 0]], lR: [[13, -21], [18, 0]], aL: [[6, -27], [12, -21]], aR: [[7, -28], [13, -20]] };
const LIE = { hip: [0, 0], sh: [-30, -1], hd: [-46, -3], lL: [[21, 0], [42, 0]], lR: [[21, -2], [42, -2]], aL: [[-20, 3], [-8, 4]], aR: [[-25, -10], [-27, -22]] };
function walkP(ph) { const a = Math.sin(ph) * 9; return P({ lL: [[a * .5, -21], [a, 0]], lR: [[-a * .5, -21], [-a, 0]], aL: [[-a * .4, -58], [-a * .8, -45]], aR: [[a * .4, -58], [a * .8, -45]] }); }
function sitP(L, arms) { return Object.assign({ hip: [0, 0], sh: [0, -30], hd: [0, -46], lL: [[15, 0], [15, L]], lR: [[16, -1], [17, L]], aL: [[6, -16], [13, -8]], aR: [[7, -17], [15, -10]] }, arms); }
function fig(x, y, Pz, o = {}) {
  const s = o.s || 1;
  g.save(); g.translate(x, y); if (o.rot) g.rotate(o.rot); g.scale(o.flip ? -s : s, s);
  sty(o.col || WL, o.lw || 2.1); if (o.dash) g.setLineDash([3, 2.6]);
  const hd = Pz.hd || [0, -88], sh = Pz.sh || [0, -72], hip = Pz.hip || [0, -42];
  const dx = sh[0] - hd[0], dy = sh[1] - hd[1], d = Math.hypot(dx, dy) || 1, nk = [hd[0] + dx / d * 8.5, hd[1] + dy / d * 8.5];
  g.beginPath(); g.arc(hd[0], hd[1], 8.5, 0, Math.PI * 2); g.stroke();
  pl([nk, sh, hip]); pl([sh, ...Pz.aL]); pl([sh, ...Pz.aR]); pl([hip, ...Pz.lL]); pl([hip, ...Pz.lR]);
  if (o.extra) o.extra();
  g.restore();
}
function phoneS(x, y, rot = 0, on = 1, s = 1) {   // a small phone in a hand, its screen lit
  g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s);
  if (on) glowAt(0, 0, 26, '#dfe6ff', .18 * on);
  box(-4, -7, 8, 14, 1.6, WL, 1.4, '#101012'); if (on) { g.fillStyle = `rgba(220,228,255,${.35 * on})`; g.fillRect(-2.6, -5.4, 5.2, 10.8); }
  g.restore();
}

// ———————————————————— furniture ————————————————————
function couch(x0, x1) {
  sty(FL, 1.5); box(x0 + 7, 694, x1 - x0 - 14, 30, 6); box(x0, 708, 10, FY - 8 - 708, 4); box(x1 - 10, 708, 10, FY - 8 - 708, 4);
  box(x0 + 8, 722, x1 - x0 - 16, FY - 8 - 722, 2); pl([[x0 + 4, FY - 8], [x0 + 4, FY]]); pl([[x1 - 4, FY - 8], [x1 - 4, FY]]);
  g.beginPath(); g.arc(x0 + 32, 713, 9, D2R(-60), D2R(60)); g.stroke();
}
function bed(x0, x1) {
  sty(FL, 1.5); pl([[x0, 706], [x0, FY]]); box(x0, 732, x1 - x0, 10, 1); pl([[x1 - 3, 742], [x1 - 3, FY]]); pl([[x0 + 3, 742], [x0 + 3, FY]]);
  g.beginPath(); g.ellipse(x0 + 16, 727, 11, 5, 0, 0, Math.PI * 2); g.stroke();
}
function table(x0, x1, top = 712) { sty(FL, 1.5); pl([[x0, top], [x1, top]]); pl([[x0 + 5, top], [x0 + 5, FY]]); pl([[x1 - 5, top], [x1 - 5, FY]]); }
function door(x0, open, light = 0) {
  sty(FL, 1.5); box(x0, 652, 32, FY - 652, 0);
  if (light > 0) { g.save(); g.globalCompositeOperation = 'screen'; const gr = g.createLinearGradient(x0, 0, x0 - 70, 0); gr.addColorStop(0, `rgba(200,200,205,${.22 * light})`); gr.addColorStop(1, 'rgba(200,200,205,0)'); g.fillStyle = gr; g.beginPath(); g.moveTo(x0, 652); g.lineTo(x0 + 32, 652); g.lineTo(x0 + 32, FY); g.lineTo(x0 - 70, FY + 18); g.lineTo(x0 - 40, FY); g.closePath(); g.fill(); g.restore(); g.fillStyle = `rgba(220,220,225,${.12 * light})`; g.fillRect(x0, 652, 32, FY - 652); }
  const w = 32 * Math.cos(open * 1.25);
  sty(WL, 1.6); pl([[x0 + 32, 652], [x0 + 32 + (32 - w) * .55, 646], [x0 + 32 + (32 - w) * .55, FY + 6], [x0 + 32, FY]]);
  if (open < .05) { box(x0, 652, 32, FY - 652, 0, WL, 1.6); circ(x0 + 26, 706, 1.4, WL, 1.2); } else circ(x0 + 32 + (32 - w) * .5 - 3, 706, 1.4, WL, 1.2);
}

// ———————————————————— the pictures (each gets absolute time t) ————————————————————
const S = {};
S.question = t => {
  bg(.3, 360, 660); room(1); fig(360, FY, SHRUG);
  for (const [x, y, t0, r] of [[333, 628, .15, -.25], [388, 621, .45, .2]]) { const a = ss(seg(t, t0, t0 + .15)); if (a > 0) { g.save(); g.globalAlpha = a; g.translate(x, y - 4 * (1 - a) + Math.sin(t * 5 + x) * 1.2); g.rotate(r); txt('?', 0, 0, 13, RED); g.restore(); } }
};
S.screentime = t => {
  bg(.25, 360, 650);
  const m = Math.round(360 * eio(seg(t, 1.6, 3.1))), lbl = `${Math.floor(m / 60)}h ${String(m % 60).padStart(2, '0')}m`, rot = -.04 + Math.sin(t * 2.2) * .015;
  g.save(); g.translate(360, 672); g.rotate(rot);
  box(-54, -112, 108, 224, 14, WL, 2.2, '#0e0e10'); pl([[-12, -104], [12, -104]], WL, 1.6);
  txt('SCREEN TIME · TODAY', 0, -88, 6.5, 'rgba(230,230,235,.8)');
  txt(lbl, 0, -66, 19, m > 0 ? RED : WL);
  for (let i = 0; i < 16; i++) { const h = (6 + ((i * 37) % 11) * 1.6) * eo(seg(t, 1.6 + i * .06, 2.4 + i * .06)); g.fillStyle = i > 9 ? RED : 'rgba(235,235,240,.85)'; g.fillRect(-40 + i * 5.2, -34 - h, 3.2, h); }
  sty(RED, 2.2); pl([[-40, -26], [-40 + 80 * eo(seg(t, 1.8, 3.0)), -26]]);
  for (let i = 0; i < 5; i++) { const y = -10 + i * 17; box(-41, y - 4.5, 9, 9, 2, i === 0 ? RED : WL, 1.3); sty(i === 0 ? RED : 'rgba(235,235,240,.7)', 2.4); pl([[-26, y], [-26 + [52, 38, 30, 22, 14][i] * eo(seg(t, 1.9 + i * .1, 2.8 + i * .1)), y]]); }
  g.restore();
  box(330, 540, 60, 10, 5, FL, 1.2); g.fillStyle = RED; g.beginPath(); g.arc(338, 545, 2.2, 0, 7); g.fill();
};
S.nose = t => {
  const n = eo(seg(t, 4.05, 4.7));
  bg(.2 + .55 * n, 380, 660); room(1);
  fig(345, FY, PHONEUP, { extra: () => phoneS(10, -83, .1, 1, .9) });
  if (n > 0) { sty(RED, 2.4); pl([[352, 667], [352 + 32 * n, 665]]); }
};
S.desk = t => {
  const sh = t > 7.76 ? Math.sin(t * 70) * 1.6 * Math.exp(-(t - 7.76) * 6) : 0;
  g.translate(sh, 0);
  bg(.08); room(0);
  sty(FL, 1.5); pl([[408, 708], [520, 708]]); pl([[414, 708], [414, FY]]); pl([[514, 708], [514, FY]]); box(488, 708, 26, 26, 0);   // the desk and its drawer
  sty(WL, 1.6); pl([[446, 708], [478, 708]]); pl([[478, 708], [489, 681], [457, 681], [446, 708]]);   // the laptop, open
  box(497, 698, 9, 10, 1, FL, 1.3); g.beginPath(); g.arc(507, 703, 3, D2R(0), D2R(180)); g.stroke();
  sty('rgba(210,210,214,.4)', 1.1); g.beginPath(); for (let i = 0; i < 8; i++) { const y = 694 - i * 1.6; const x = 501 + Math.sin(t * 6 + i * .9) * 1.6; i ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke();
  sty(FL, 1.5); pl([[392, 724], [418, 724]]); pl([[393, 724], [393, 690]]); pl([[396, 724], [396, FY]]); pl([[415, 724], [415, FY]]);   // the chair
  fig(405, 721, sitP(FY - 721, { aR: [[12, -20], [30, -16]], aL: [[6, -16], [12, -3]] }), { extra: () => {
    g.save(); g.translate(16, 6); g.rotate(-.35); box(-6, -10, 12, 20, 2, WL, 1.4, '#101012'); g.fillStyle = RED; g.beginPath(); g.moveTo(-2, -4); g.lineTo(4, 0); g.lineTo(-2, 4); g.closePath(); g.fill(); g.restore(); } });
};
S.lazy = t => {
  bg(.5, 450, 700); room(1); couch(268, 460);
  fig(330, 719, LIE, { extra: () => phoneS(-27, -27, 0, 1) });
  sty(FL, 1.3); box(408, FY - 8, 6, 8, 1);
  const a = eo(seg(t, 8.38, 8.62)), x = 470 + 30 * (1 - a);
  if (a > 0) { g.save(); g.globalAlpha = a; sty(RED, 3); pl([[x + 42, 712], [x, 712]]); g.fillStyle = RED; g.beginPath(); g.moveTo(x - 4, 712); g.lineTo(x + 8, 705); g.lineTo(x + 8, 719); g.closePath(); g.fill(); txt('YOU', x + 24, 700, 7.5, RED); g.restore(); }
};
S.watching = t => {
  bg(.12); room(1); couch(292, 448);
  fig(370, 722, sitP(FY - 722 - 8, { aR: [[7, -18], [8, -30]], aL: [[6, -17], [6, -29]] }), { extra: () => phoneS(8, -34, .05, 1) });
  const b = eo(seg(t, 10.35, 10.75));
  if (b > 0) {
    g.save(); g.globalAlpha = b; g.translate(345, 655); g.scale(.85 + .15 * b, .85 + .15 * b);
    g.setLineDash([2.5, 2.5]); sty(WL, 1.3); g.setLineDash([2.5, 2.5]); g.beginPath(); g.roundRect(-62, -36, 124, 66, 24); g.stroke(); g.setLineDash([]);
    sty(WL, 1.5); pl([[-46, 20], [-20, -8], [-6, 6], [8, -24], [44, 20]]);
    sty(RED, 1.4); pl([[8, -24], [8, -38]]); g.fillStyle = RED; g.beginPath(); g.moveTo(8, -38); g.lineTo(17, -34); g.lineTo(8, -30); g.closePath(); g.fill();
    g.restore();
    g.fillStyle = `rgba(240,240,240,${b})`; for (const [x, y, r] of [[360, 694, 1.8], [366, 702, 1.3]]) { g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); }
  }
};
function bigClock(cx, cy, r, t, extra) {
  circ(cx, cy, r, WL, 2.2, '#121214');
  const sec = (a0, a1, f) => { g.beginPath(); g.moveTo(cx, cy); g.arc(cx, cy, r - 2, D2R(a0), D2R(a1)); g.closePath(); g.fillStyle = f; g.fill(); };
  sec(-10, 112, '#38383c'); sec(138, 250, '#2a2a2e');
  txt('SLEEP', cx + r * .42, cy - r * .3, r * .11, 'rgba(140,140,146,.9)'); txt('WORK', cx - r * .05, cy + r * .58, r * .11, 'rgba(120,120,126,.9)');
  if (extra) extra(sec);
  sty(WL, 1.6); for (let i = 0; i < 12; i++) { const a = D2R(i * 30); pl([[cx + Math.cos(a) * (r - 6), cy + Math.sin(a) * (r - 6)], [cx + Math.cos(a) * (r - 1), cy + Math.sin(a) * (r - 1)]]); }
  const hm = D2R(t * 120), hh = D2R(150 + t * 10);
  sty(WL, 2.2); pl([[cx, cy], [cx + Math.cos(hm) * r * .78, cy + Math.sin(hm) * r * .78]]); pl([[cx, cy], [cx + Math.cos(hh) * r * .5, cy + Math.sin(hh) * r * .5]]);
  circ(cx, cy, 2.6, null, 0, WL);
}
S.dayclock = t => {
  bg(.15, 360, 650);
  bigClock(372, 680, 100, t, sec => {
    const a = eo(seg(t, 13.6, 14.2)), b = eo(seg(t, 14.95, 15.5));
    if (a > 0) { sec(280, 280 + 40 * a, RED); g.globalAlpha = a; txt('REELS', 236, 652, 11, RED); g.globalAlpha = 1; }
    if (b > 0) { sec(320, 320 + 22 * b, '#e0464c'); g.globalAlpha = b; txt('VIDEOS', 250, 614, 11, RED); g.globalAlpha = 1; }
  });
};
S.notime = t => {
  const q = t >= 17.98;
  bg(q ? .35 : .12, 360, 680); room(1);
  fig(362, FY, q ? SHRUG : HIPS);
  const b = eo(seg(t, 18.0, 18.25));
  if (b > 0) { g.save(); g.globalAlpha = b; box(284, 596, 116, 24, 12, WL, 1.5, '#0d0d0e'); sty(WL, 1.5); pl([[348, 620], [360, 640], [338, 620]]); txt('I don’t have time.', 342, 608, 10, '#fff', 'italic 600 {}px Crimson'); g.restore(); }
};
S.dunce = t => {
  bg(.65, 360, 650); room(1);
  sty('rgba(150,30,34,.6)', 1.4); pl([[318, 720], [402, 720]]); pl([[322, 720], [322, FY]]); pl([[398, 720], [398, FY]]);
  fig(360, FY, SHRUG);
  const d = eo(seg(t, 19.52, 19.75)), y = 670 - 18 * (1 - d);
  if (d > 0) { g.save(); g.globalAlpha = d; sty(RED, 1.8); pl([[351, y - 6], [360, y - 36], [369, y - 6], [351, y - 6]]); pl([[354, y - 16], [366, y - 16]]); pl([[356, y - 26], [364, y - 26]]); g.restore(); }
};
S.hourglass = t => {
  const heat = ss(seg(t, 22.6, 23.3));
  bg(.1 + .45 * heat, 360, 690); room(0);
  table(300, 416);
  const fl = eio(seg(t, 20.6, 21.05)), sand = seg(t, 21.05, 24.4);
  g.save(); g.translate(358, 690); g.rotate(Math.PI * (1 - fl));
  sty(WL, 1.7); pl([[-12, -21], [12, -21]]); pl([[-12, 21], [12, 21]]); pl([[-9, -20], [0, 0], [-9, 20]]); pl([[9, -20], [0, 0], [9, 20]]);
  const top = fl < 1 ? 1 : 1 - sand, bot = 1 - top;
  g.fillStyle = RED;
  if (top > 0) { const hh = 16 * Math.sqrt(top); g.beginPath(); g.moveTo(-hh * 9 / 20, -hh - 2); g.lineTo(hh * 9 / 20, -hh - 2); g.lineTo(0, -2); g.closePath(); g.fill(); }
  if (bot > 0) { const hh = 16 * Math.sqrt(bot); g.beginPath(); g.moveTo(-8, 19); g.lineTo(8, 19); g.lineTo(8 - hh * .45, 19 - hh); g.lineTo(-8 + hh * .45, 19 - hh); g.closePath(); g.fill(); }
  if (fl >= 1 && top > 0) { g.fillRect(-.6, -2, 1.2, 21); }
  g.restore();
  const p = ss(seg(t, 22.4, 22.7)); if (p > 0) { g.globalAlpha = p; box(375, 701, 22, 11, 2, WL, 1.4, '#0f0f11'); sty(WL, 1.2); pl([[382, 704], [382, 709]]); pl([[389, 704], [389, 709]]); g.globalAlpha = 1; }
  fig(466, FY, POINT, { flip: true });
};
S.door = t => {
  bg(.08); room(1, { noLamp: 1 });
  door(470, 1, 0);
  const w = seg(t, 24.45, 26.2), x = lerp(488, 412, eo(w));
  fig(x, FY, w < 1 ? walkP(t * 9) : STAND, { flip: true, extra: () => { sty(WL, 1.5); box(9, -46, 8, 10, 1.5); } });
};
S.bed = t => {
  bg(.12, 300, 700); room(1, { noLamp: 1 }); bed(222, 395);
  fig(275, 727, LIE, { extra: () => phoneS(-27, -27, 0, 1) });
  sty(FL, 1.5); box(405, 728, 22, FY - 728, 1);
  const hrs = ['23:00', '00:00', '01:00', '02:00', '03:00'][clamp(Math.floor((t - 27.0) / .6), 0, 4)];
  box(403, 718, 26, 10, 1.5, RED, 1.2, '#140808'); txt(hrs, 416, 723, 6.5, RED);
  for (const [x, y, t0] of [[226, 680, 27.1], [262, 692, 27.6], [196, 664, 28.3]]) { const a = ss(seg(t, t0, t0 + .2)) * (1 - ss(seg(t, t0 + 1.4, t0 + 1.8))); if (a > 0) { g.globalAlpha = a; const yy = y - 6 * seg(t, t0, t0 + 1.8); box(x - 15, yy - 4, 30, 8, 4, FL, 1.1); g.fillStyle = RED; g.beginPath(); g.arc(x - 10, yy, 1.8, 0, 7); g.fill(); g.fillStyle = 'rgba(220,220,224,.6)'; g.fillRect(x - 6, yy - .8, 16, 1.6); g.globalAlpha = 1; } }
};
S.untouched = t => {
  bg(.1); room(1, { noLamp: 1 }); couch(218, 380);
  fig(282, 719, LIE, { extra: () => phoneS(-27, -27, 0, 1) });
  sty(FL, 1.5); pl([[452, FY - 5], [488, FY - 5]]); box(455, FY - 10, 5, 10, 1); box(480, FY - 10, 5, 10, 1);
  pl([[505, FY], [522, 700]]); pl([[510, FY], [527, 702]]);
  txt('UNTOUCHED', 470, 728, 5.5, 'rgba(170,170,176,.8)');
  g.fillStyle = 'rgba(200,200,205,.35)'; for (let i = 0; i < 9; i++) { const x = 448 + (i * 23) % 44, y = 736 + (i * 11) % 12 + Math.sin(t * 2 + i) * 1.2; g.fillRect(x, y, 1, 1); }
};
S.battery = t => {
  const up = t >= 32.64;
  bg(.08); room(0);
  if (!up) fig(362, FY, HUG); else fig(362, FY, STAND);
  if (!up) { box(330, 612, 60, 26, 3, RED, 2); box(390, 620, 5, 10, 1, RED, 1.6); g.fillStyle = RED; g.fillRect(334, 616, 10, 18); }
  else { const a = ss(seg(t, 32.64, 32.8)); g.globalAlpha = a; box(330, 612, 60, 26, 3, WL, 2); box(390, 620, 5, 10, 1, WL, 1.6); txt('100%', 360, 625.5, 11, '#fff'); g.globalAlpha = 1; }
};
S.choice = t => {
  bg(.55, 380, 690);
  sty(FL, 1.4); pl([[-30, FY], [750, FY]]);
  sty('rgba(210,210,214,.5)', 1.2); g.setLineDash([2.5, 3]); g.beginPath(); g.moveTo(296, 668); g.quadraticCurveTo(200, 700, 90, FY); g.stroke(); g.setLineDash([]);
  sty(WL, 1.8); pl([[360, 650], [360, FY]]);
  sty(WL, 1.4); pl([[358, 661], [300, 661], [292, 668], [300, 675], [358, 675]]); txt('HARD THING', 328, 668.5, 6.2, '#fff');
  sty(RED, 1.4); pl([[362, 684], [420, 684], [428, 691], [420, 698], [362, 698]]); txt('PHONE', 392, 691.5, 6.2, RED);
  fig(369, FY, STAND, { s: .9 });
  g.save(); g.globalCompositeOperation = 'screen'; const gr = g.createLinearGradient(0, 660, 0, FY); gr.addColorStop(0, 'rgba(220,220,230,0)'); gr.addColorStop(1, 'rgba(220,220,230,.28)'); g.fillStyle = gr; g.beginPath(); g.moveTo(474, 662); g.lineTo(486, 662); g.lineTo(500, FY); g.lineTo(460, FY); g.closePath(); g.fill(); g.restore();
  box(474, FY - 22, 12, 22, 2.5, WL, 1.5, '#0f0f11');
};
S.angry = t => { bg(.45, 360, 690); room(1); couch(280, 440); fig(362, FY, FISTS); };
S.freehour = t => {
  bg(.15); room(1, { noBars: 1 });
  fig(330, FY, CHIN);
  const b = eo(seg(t, 37.5, 37.85));
  if (b > 0) {
    g.save(); g.globalAlpha = b; g.translate(408, 632); g.scale(.85 + .15 * b, .85 + .15 * b);
    sty(WL, 1.3); g.setLineDash([2.5, 2.5]); g.beginPath(); g.roundRect(-44, -33, 88, 66, 26); g.stroke(); g.setLineDash([]);
    circ(0, 0, 22, WL, 1.5, '#121214');
    g.fillStyle = '#38383c'; g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, 21, D2R(-10), D2R(112)); g.closePath(); g.fill();
    g.fillStyle = '#2a2a2e'; g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, 21, D2R(138), D2R(250)); g.closePath(); g.fill();
    const f = eo(seg(t, 38.94, 39.5)); if (f > 0) { g.fillStyle = '#f2f2f2'; g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, 21, D2R(290), D2R(290 + 30 * f)); g.closePath(); g.fill(); }
    sty(WL, 1.4); pl([[0, 0], [0, -15]]); pl([[0, 0], [10, 4]]);
    g.restore();
    g.fillStyle = `rgba(240,240,240,${b})`; for (const [x, y, r] of [[352, 664, 1.6], [360, 670, 1.2]]) { g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); }
  }
};
S.three = t => {
  bg(.1);
  sty(FL, 1.4); pl([[90, FY], [630, FY]]);
  const a = ss(seg(t, 40.25, 40.5)), b = ss(seg(t, 41.0, 41.25)), c = ss(seg(t, 41.8, 42.05));
  if (a > 0) { g.globalAlpha = a; fig(215, FY, LIFT, { dash: 1, extra: () => { sty(WL, 2); g.setLineDash([]); pl([[-24, -100], [24, -100]]); box(-27, -106, 4, 12, 1, WL, 1.5); box(23, -106, 4, 12, 1, WL, 1.5); } }); txt('THE GYM.', 215, 772, 8.5, '#fff'); g.globalAlpha = 1; }
  if (b > 0) {
    g.globalAlpha = b; sty(FL, 1.5); pl([[338, 690], [338, FY]]); box(338, 722, 56, 12, 2); box(386, 708, 10, FY - 708 - 6, 3); pl([[342, FY - 6], [342, FY]]); pl([[390, FY - 6], [390, FY]]);
    fig(356, 721, sitP(FY - 721, { aR: [[10, -18], [18, -24]], aL: [[9, -16], [16, -22]] }), { dash: 1, extra: () => { g.setLineDash([]); sty(WL, 1.5); pl([[15, -30], [22, -22], [26, -28]]); } });
    txt('THE BOOK.', 362, 772, 8.5, '#fff'); g.globalAlpha = 1;
  }
  if (c > 0) {
    g.globalAlpha = c; sty(FL, 1.5); pl([[470, 712], [566, 712]]); pl([[475, 712], [475, FY]]); pl([[561, 712], [561, FY]]);
    sty(WL, 1.6); pl([[498, 712], [532, 712]]); pl([[532, 712], [542, 684], [508, 684], [498, 712]]);
    sty(RED, 1.6); pl([[513, 704], [520, 698], [526, 701], [535, 690]]);
    box(548, 703, 8, 9, 1, FL, 1.2);
    fig(484, FY, P({ aR: [[10, -62], [20, -50]] }), { dash: 1 });
    txt('THE BUSINESS.', 515, 772, 8.5, RED); g.globalAlpha = 1;
  }
};
S.years = t => {
  bg(.12); room(1, { noBars: 1 }); couch(262, 430);
  fig(345, 722, sitP(FY - 722 - 8, { aR: [[7, -18], [8, -30]], aL: [[6, -17], [6, -29]] }), { extra: () => phoneS(8, -34, .05, 1) });
  const yr = ['2023', '2024', '2025', '2026'][clamp(Math.floor((t - 42.85) / .42), 0, 3)];
  box(352, 576, 26, 30, 3, WL, 1.5, '#101012'); pl([[352, 584], [378, 584]]); pl([[358, 572], [358, 579]]); pl([[372, 572], [372, 579]]);
  txt(yr, 365, 595, 8, '#fff');
};
S.pull = t => {
  bg(.55, 410, 700);
  sty(FL, 1.4); pl([[-30, FY], [750, FY]]);
  const p = eo(seg(t, 44.7, 45.7)), px = lerp(452, 430, p), rot = lerp(.42, .2, p);
  sty(WL, 1.6); pl([[322, 694], [px - 14, 700]]);
  g.save(); g.translate(px, FY - 30); g.rotate(-rot); box(-18, -32, 36, 62, 6, WL, 2, '#0f0f11'); txt('6h', 0, 0, 10, RED); g.restore();
  fig(300, FY, PULL, { rot: -.3 });
};
S.delete = t => {
  bg(.3, 360, 660);
  g.save(); g.translate(360, 650); g.scale(1.25, 1.25); g.translate(-360, -650);
  box(312, 560, 96, 180, 14, WL, 2.3, '#0d0d0f'); pl([[348, 570], [372, 570]], WL, 1.6);
  const gone = eo(seg(t, 46.55, 46.9));
  for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) {
    const x = 325 + c * 18.5, y = 588 + r * 18.5;
    if (r === 1 && c === 1) {
      const s = 1 - gone; if (s <= 0) continue;
      g.save(); g.translate(x + 6.5, y + 6.5); g.scale(s, s); box(-6.5, -6.5, 13, 13, 3, null, 0, RED); g.fillStyle = '#fff'; g.beginPath(); g.moveTo(-2, -3.5); g.lineTo(3.5, 0); g.lineTo(-2, 3.5); g.closePath(); g.fill();
      const x_ = ss(seg(t, 46.16, 46.3)); if (x_ > 0) { circ(-6.5, -6.5, 3.4 * x_, null, 0, '#fff'); sty(RED, 1.1); pl([[-8, -8], [-5, -5]]); pl([[-5, -8], [-8, -5]]); }
      g.restore();
    } else box(x, y, 13, 13, 3, 'rgba(210,210,214,.55)', 1.2);
  }
  const sw = eo(seg(t, 46.35, 46.7)); if (sw > 0 && gone < 1) { sty(WL, 2.2); pl([[338, 601], [338 + 70 * sw, 601 + 26 * sw]]); }
  g.restore();
};
function lockPhone(x, y, s, t) {   // ours: the timer is his phone; at LOCK it locks (red padlock) and counts the hour down
  const locked = t >= LOCK, k = ss(seg(t, LOCK, LOCK + .12)), rem = t < LOCK + .35 ? 3600 : 3599 - Math.floor(t - LOCK - .35);
  const lbl = `${Math.floor(rem / 3600)}:${String(Math.floor(rem % 3600 / 60)).padStart(2, '0')}:${String(rem % 60).padStart(2, '0')}`;
  g.save(); g.translate(x, y); g.scale(s, s);
  if (locked) glowAt(0, 0, 70, RED, .38 * k);
  box(-23, -42, 46, 84, 7, WL, 1.8, '#101012'); pl([[-6, -37], [6, -37]], WL, 1.3);
  if (k < 1) { g.globalAlpha = 1 - k; txt('1:00:00', 0, -6, 9.5, '#fff'); circ(0, 16, 7, RED, 1.5); g.fillStyle = RED; g.beginPath(); g.moveTo(-2, 12.5); g.lineTo(3.5, 16); g.lineTo(-2, 19.5); g.closePath(); g.fill(); g.globalAlpha = 1; }
  if (locked) {
    const drop = eo(seg(t, LOCK + .04, LOCK + .16));
    g.globalAlpha = k; g.save(); g.translate(0, -8); g.shadowColor = 'rgba(196,25,25,.9)'; g.shadowBlur = 12;
    const sy = -7 - 3 * (1 - drop);
    g.beginPath(); g.moveTo(-6.5, sy + 4); g.lineTo(-6.5, sy); g.arc(0, sy, 6.5, Math.PI, 0); g.lineTo(6.5, sy + 4); sty(RED, 2.8); g.stroke();
    box(-10.5, -4, 21, 17, 3, null, 0, RED); noGlow(); circ(0, 3, 1.7, null, 0, '#3c080a'); g.fillStyle = '#3c080a'; g.fillRect(-.7, 3.3, 1.4, 4.3);
    g.restore(); txt(lbl, 0, 22, 8.5, CREAM); g.globalAlpha = 1;
  }
  g.restore();
}
S.timer = t => { bg(.12 + .2 * ss(seg(t, LOCK, LOCK + .2)), 470, 650); room(0, { noLamp: 1, noBars: 1 }); fig(330, FY, POINT); lockPhone(470 + 0, 652 + Math.sin(t * 2.4) * 1.5, 1, t); };
function weekCards(t, a) {
  const days = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'];
  days.forEach((d, i) => {
    const x = 110 + i * 74, ca = a * ss(seg(t, 48.75 + i * .04, 49.0 + i * .04)); if (ca <= 0) return;
    g.globalAlpha = ca; box(x, 600, 56, 96, 5, 'rgba(210,210,214,.7)', 1.5); txt(d, x + 28, 614, 8, 'rgba(210,210,214,.85)');
    fig(x + 28, 686, LIFT, { s: .55, lw: 3.4 });
    const ck = ss(seg(t, 49.2 + i * .13, 49.32 + i * .13)); if (ck > 0) { g.globalAlpha = ca * ck; sty(RED, 2.4); pl([[x + 19, 712], [x + 25, 718], [x + 37, 705]]); }
    g.globalAlpha = 1;
  });
}
S.onehour = t => {
  bg(.15, 365, 650); const wk = ss(seg(t, 48.7, 49.1));
  g.globalAlpha = 1 - .55 * wk; room(0, { noLamp: 1, noBars: 1 }); g.globalAlpha = 1;
  weekCards(t, .35 * wk);
  fig(255, FY, STAND); lockPhone(365, 646, 1.15, t);
};
S.week = t => { bg(.18, 360, 650); weekCards(t, 1); };
S.excuses = t => {
  bg(.38, 380, 690); room(0, { noLamp: 1 });
  const kick = seg(t, 51.0, 51.15);
  fig(330, FY, kick > 0 && t < 51.8 ? KICK : STAND);
  const fly = eo(seg(t, 51.08, 51.6));
  [['“Monday”', 432, 640, 50.36], ['“tired”', 402, 672, 50.5], ['“busy”', 426, 704, 50.64], ['“later”', 396, 734, 50.78]].forEach(([s, x, y, t0], i) => {
    const a = ss(seg(t, t0, t0 + .12)) * (1 - fly); if (a <= 0) return;
    g.save(); g.globalAlpha = a; g.translate(x + 260 * fly * (1 + i * .2), y - 40 * fly * (i - 1.5)); g.rotate(fly * (i % 2 ? .6 : -.5));
    box(-30, -8, 60, 16, 8, RED, 1.6, '#120809'); txt(s, 0, .5, 10.5, '#fff', 'italic 600 {}px Crimson'); g.restore();
  });
};
S.youclock = t => {
  bg(.22, 340, 660);
  bigClock(350, 668, 90, t, sec => {
    const a = eo(seg(t, 52.15, 52.7)), w = ss(seg(t, 53.3, 53.6));
    if (a > 0) { sec(282, 282 + 30 * a, w > 0 ? `rgba(${Math.round(lerp(208, 242, w))},${Math.round(lerp(30, 242, w))},${Math.round(lerp(38, 242, w))},1)` : RED); g.globalAlpha = a; txt('YOU', 236, 634, 11, w > .5 ? '#fff' : RED); g.globalAlpha = 1; }
  });
  fig(548, FY, STAND);
};
S.useit = t => {
  bg(.75, 360, 690); room(0, { noLamp: 1 });
  const b = eo(seg(t, 54.95, 55.4));
  if (b > 0) { sty(RED, 1.8); for (let i = 0; i < 16; i++) { const a = i * Math.PI / 8 + .2, r0 = 44 + 6 * Math.sin(t * 6 + i), r1 = r0 + 10 * b; g.globalAlpha = b * (.6 + .4 * Math.sin(t * 5 + i * 1.7)); pl([[360 + Math.cos(a) * r0, 700 + Math.sin(a) * r0], [360 + Math.cos(a) * r1, 700 + Math.sin(a) * r1]]); } g.globalAlpha = 1; }
  fig(360, FY, VICT, { col: RED, lw: 2.3 });
};
S.exit = t => {
  bg(.35, 460, 700); room(0, { noLamp: 1, noBars: 1 });
  door(476, 1, 1);
  const w = seg(t, 57.05, 57.72); fig(lerp(380, 468, w), FY, walkP(t * 10), { col: RED, lw: 2.3 });
};

// ———————————————————— the end card ————————————————————
const ICO = { cx: 540, cy: 690, s: 320, r: .22 }, CTA_Y = 1000, BADGE = { w: 440, y: 1062 };
function endCard(t) {
  const { cx, cy } = ICO;
  const bgc = g.createRadialGradient(cx, cy - 60, 30, cx, cy, 1300);
  bgc.addColorStop(0, '#151215'); bgc.addColorStop(.4, '#0C0A0C'); bgc.addColorStop(1, '#040304');
  g.fillStyle = bgc; g.fillRect(0, 0, W, H);
  const la = ss(seg(t, T.logo, T.logo + .45)), S_ = ICO.s * lerp(.97, 1, eo(seg(t, T.logo, T.logo + .6))), R = S_ * ICO.r;
  const gl = g.createRadialGradient(cx, cy + 240, 10, cx, cy + 240, 320);
  gl.addColorStop(0, `rgba(140,20,22,${.18 * la})`); gl.addColorStop(1, 'rgba(140,20,22,0)');
  g.fillStyle = gl; g.fillRect(0, cy - 120, W, 760);
  g.save(); g.globalAlpha = la; g.shadowColor = 'rgba(0,0,0,.8)'; g.shadowBlur = 80; g.shadowOffsetY = 20;
  g.fillStyle = LOGO_BG; g.beginPath(); g.roundRect(cx - S_ / 2, cy - S_ / 2, S_, S_, R); g.fill();
  noGlow(); g.shadowOffsetY = 0;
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

// ———————————————————— the captions: word by word, white and red, at the top of the room ————————————————————
function caption(t) {
  const c = CAPS.find(c => t >= c[0] && t < c[1]); if (!c || NOCAP) return;
  const out = 1 - ss(seg(t, c[1] - .12, c[1]));
  const lines = [[]];
  for (const [on, s, red, kind] of c[2]) { let w = s; if (w.startsWith('\n')) { lines.push([]); w = w.slice(1); } lines[lines.length - 1].push({ on, w, red, q: kind === 'q' }); }
  const LH = 72, y0 = 706 - (lines.length - 1) * LH / 2;
  g.save(); g.textBaseline = 'middle'; g.textAlign = 'left'; g.letterSpacing = '1px';
  g.shadowColor = 'rgba(0,0,0,.85)'; g.shadowBlur = 14;
  lines.forEach((ln, li) => {
    const fonts = ln.map(p => p.q ? 'italic 600 66px Crimson' : '800 58px Figtree');
    const ws = ln.map((p, i) => { g.font = fonts[i]; return g.measureText(p.w).width; }), gap = 18;
    let x = 540 - (ws.reduce((a, b) => a + b, 0) + gap * (ln.length - 1)) / 2;
    ln.forEach((p, i) => {
      const a = ss(seg(t, p.on, p.on + .14)) * out;
      if (a > 0) { g.globalAlpha = a; g.font = fonts[i]; g.fillStyle = p.red ? '#E0262E' : '#fff'; g.fillText(p.w, x, y0 + li * LH + (1 - a) * 8); }
      x += ws[i] + gap;
    });
  });
  g.restore();
}

// ———————————————————— the frame ————————————————————
function drawScene(ctx, i, t) {
  g = ctx; g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; noGlow(); g.setLineDash([]);
  const [name, t0] = SCENES[i], t1 = i + 1 < SCENES.length ? SCENES[i + 1][0 + 1] : T.card;
  const z = 1 + .03 * clamp((t - t0) / Math.max(.5, t1 - t0), 0, 1);
  g.setTransform(K * z, 0, 0, K * z, K * 360 * (1 - z), K * 690 * (1 - z));
  S[name](t);
  g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1;
}
window.DUR = DUR;
window.render = t => {
  g = g0; g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; noGlow(); g.globalCompositeOperation = 'source-over'; g.fillStyle = '#000'; g.fillRect(0, 0, W, H);
  if (t >= T.card) { endCard(t); return; }
  let i = 0; while (i + 1 < SCENES.length && t >= SCENES[i + 1][1]) i++;
  const k = i > 0 ? ss(clamp((t - SCENES[i][1]) / XF, 0, 1)) : 1;
  if (k < 1) { drawScene(g0, i - 1, t); drawScene(og, i, t); g = g0; g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = k; g.drawImage(OC, 0, 0); g.globalAlpha = 1; }
  else drawScene(g0, i, t);
  g = g0; g.setTransform(1, 0, 0, 1, 0, 0);
  caption(t);
  g.save(); g.font = 'italic 400 40px Crimson'; g.fillStyle = 'rgba(255,255,255,.8)'; g.shadowColor = 'rgba(0,0,0,.7)'; g.shadowBlur = 8; g.textBaseline = 'middle'; g.textAlign = 'left'; g.fillText('welock.in', 64, 236); g.restore();
};
window.TEXTS = t => {
  // the captions follow the reel's voice (its own timing): readcheck.mjs is told only the call to action
  const out = [];
  if (t >= T.logo + .2) out.push({ id: 'cta', text: CTA, x0: 100, y0: CTA_Y - 70, x1: 980, y1: CTA_Y + 20 });
  return out;
};
window.EV = ST.EVENTS.slice().sort((a, b) => a.t - b.t);

await Promise.all(['800 66px Figtree', '800 58px Figtree', '800 10px Figtree', 'italic 600 66px Crimson', 'italic 400 40px Crimson'].map(f => document.fonts.load(f)));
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
