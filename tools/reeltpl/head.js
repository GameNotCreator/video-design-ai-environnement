// The wireframe head of the « window in the head » reels (a profile facing right drawn in hundreds of loose pale lines,
// the brain glowing at the crown, a picture window over the face). Copied next to kit.js when a film needs it.
// The outline was traced from a reference frame (rows of 20 px); everything else is procedural and a pure function of t.
import { g, H, h2, lerp, clamp, rgba, HOT, noGlow } from './kit.js';

// [y, x] of the back of the head / nape (LEFT) and of the face / throat (RIGHT), top to bottom
const LEFT = [[600, 511], [612, 430], [624, 372], [640, 313], [660, 271], [680, 226], [700, 197], [720, 178], [760, 146], [800, 118], [840, 100],
  [880, 87], [920, 76], [960, 68], [1000, 64], [1040, 63], [1080, 64], [1120, 70], [1160, 76], [1200, 86], [1240, 106], [1280, 140], [1320, 182],
  [1360, 216], [1400, 247], [1440, 276], [1480, 300], [1520, 322], [1545, 322], [1570, 288], [1600, 238], [1640, 206], [1700, 167], [1760, 124],
  [1800, 90], [1840, 64], [1900, 42], [2000, 12]];
const RIGHT = [[600, 609], [620, 662], [640, 700], [660, 730], [680, 760], [700, 782], [720, 800], [760, 838], [800, 868], [840, 892], [880, 904],
  [920, 903], [960, 904], [990, 918], [1010, 948], [1030, 976], [1050, 1003], [1070, 1028], [1090, 1048], [1105, 1056], [1120, 1050], [1140, 1036],
  [1160, 1016], [1180, 995], [1200, 986], [1220, 1002], [1240, 1006], [1262, 1002], [1280, 993], [1300, 998], [1320, 1006], [1345, 1005],
  [1365, 995], [1385, 998], [1405, 1009], [1425, 1014], [1445, 1012], [1465, 1004], [1485, 990], [1505, 968], [1522, 936], [1532, 880],
  [1542, 822], [1560, 792], [1580, 772], [1610, 756], [1660, 748], [1700, 738], [1740, 718], [1780, 698], [1840, 678], [1900, 684], [2000, 699]];
const OUT = [...RIGHT.map(([y, x]) => [x, y]), ...LEFT.slice().reverse().map(([y, x]) => [x, y]), [540, 594], [575, 594], [609, 600]];   // closed loop, clockwise from the crown
const at = (list, y) => { if (y <= list[0][0]) return list[0][1]; for (let i = 1; i < list.length; i++) if (y <= list[i][0]) { const [y0, x0] = list[i - 1], [y1, x1] = list[i]; return lerp(x0, x1, (y - y0) / (y1 - y0)); } return list[list.length - 1][1]; };
export const headLeft = y => at(LEFT, y), headRight = y => at(RIGHT, y);
// cumulative length along the outline, to place strokes by arc length
const CUM = [0]; for (let i = 1; i < OUT.length; i++) CUM.push(CUM[i - 1] + Math.hypot(OUT[i][0] - OUT[i - 1][0], OUT[i][1] - OUT[i - 1][1]));
const LEN = CUM[CUM.length - 1];
function onOut(s) {   // point and inward normal at arc length s
  s = ((s % LEN) + LEN) % LEN; let i = 1; while (i < CUM.length - 1 && CUM[i] < s) i++;
  const [x0, y0] = OUT[i - 1], [x1, y1] = OUT[i], k = (s - CUM[i - 1]) / (CUM[i] - CUM[i - 1] || 1), dx = x1 - x0, dy = y1 - y0, l = Math.hypot(dx, dy) || 1;
  return [lerp(x0, x1, k), lerp(y0, y1, k), dy / l, -dx / l];   // clockwise loop: (dy, -dx) points inside
}
const LINE = '#d9dcff';
function strokeAlong(t, i, opt) {   // one loose line following part of the outline, a little inside or outside it
  const s0 = h2(i, 11) * LEN, len = lerp(.06, .3, h2(i, 12)) * LEN, off = lerp(-10, 22, h2(i, 13)), amp = lerp(2, 9, h2(i, 14)), fr = lerp(.004, .012, h2(i, 15));
  const ph = h2(i, 16) * 6.28, sp = lerp(.4, 1.2, h2(i, 17));
  g.beginPath();
  for (let s = 0; s <= len; s += 14) {
    const [x, y, nx, ny] = onOut(s0 + s); if (y > H + 30) break;
    const o = off + amp * Math.sin(s * fr * 6.28 + ph + t * sp) + 3 * Math.sin(s * .05 + i);
    s === 0 ? g.moveTo(x + nx * o, y + ny * o) : g.lineTo(x + nx * o, y + ny * o);
  }
  g.strokeStyle = rgba(LINE, lerp(.28, .85, h2(i, 18)) * (opt.a ?? 1)); g.lineWidth = lerp(1.2, 2.8, h2(i, 19)); g.stroke();
}
function innerStroke(t, i, opt) {   // a strand inside the jaw, throat and neck: mostly downward, curling slowly
  const y0 = lerp(opt.y0 ?? 1120, 1760, h2(i, 21)), l = headLeft(y0), r = headRight(y0), x0 = lerp(l + 20, r - 20, h2(i, 22));
  const len = lerp(140, 520, h2(i, 23)), dir = lerp(-.55, .45, h2(i, 24)) + (x0 > (l + r) / 2 ? .15 : -.1), cur = lerp(-.004, .004, h2(i, 25));
  let x = x0, y = y0, a = dir; g.beginPath(); g.moveTo(x, y);
  for (let s = 0; s < len; s += 16) { a += cur * 16 + .05 * Math.sin(s * .02 + i + t * .7); x += Math.sin(a) * 16; y += Math.cos(a) * 16; g.lineTo(x, y); }
  g.strokeStyle = rgba(LINE, lerp(.18, .6, h2(i, 26)) * (opt.a ?? 1)); g.lineWidth = lerp(1, 2.2, h2(i, 27)); g.stroke();
}
function brain(t, opt) {   // coloured strands under the crown and along the back of the skull
  const cols = opt.brainCols || ['#7d7cf0', '#a58cff', '#e6e2ff', '#6aa2ff', HOT];
  for (let i = 0; i < 70; i++) {
    const s0 = lerp(LEN * .0, LEN, 1) , y = lerp(606, opt.brainY ?? 760, h2(i, 31)), l = headLeft(y) + 12, r = headRight(y) - 14;
    const xa = lerp(l, r, h2(i, 32) * .5), xb = lerp(xa + 60, r, h2(i, 33)), bow = lerp(-26, 10, h2(i, 34));
    g.beginPath(); g.moveTo(xa, y + 8); g.quadraticCurveTo((xa + xb) / 2, y + bow + 6 * Math.sin(t * .9 + i), xb, y + 10 + 8 * h2(i, 35));
    const c = cols[Math.floor(h2(i, 36) * cols.length)]; g.strokeStyle = rgba(c, lerp(.35, .9, h2(i, 37)) * (opt.brainA ?? 1)); g.lineWidth = lerp(1.2, 3, h2(i, 38)); g.stroke(); void s0;
  }
  for (let i = 0; i < 46; i++) {   // the back of the skull
    const y = lerp(700, 1220, h2(i, 41)), x = headLeft(y) + lerp(4, 34, h2(i, 42)), len = lerp(60, 220, h2(i, 43));
    g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 14 * Math.sin(i + t * .8), y + len / 2, x + lerp(-6, 16, h2(i, 44)), y + len);
    const c = cols[Math.floor(h2(i, 45) * cols.length)]; g.strokeStyle = rgba(c, lerp(.3, .85, h2(i, 46)) * (opt.brainA ?? 1)); g.lineWidth = lerp(1.4, 3.4, h2(i, 47)); g.stroke();
  }
}
export function headPath() { g.beginPath(); OUT.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.closePath(); }
// draw the head. opt: { a: line alpha, brainCols, brainA, glowC (the brain's glow colour), glowA }
export function head(t, opt = {}) {
  g.save(); noGlow(); g.lineCap = 'round'; g.lineJoin = 'round';
  const gc = opt.glowC || '#6f6cf2', ga = opt.glowA ?? .28;
  let gr = g.createRadialGradient(300, 760, 20, 300, 760, 520); gr.addColorStop(0, rgba(gc, ga)); gr.addColorStop(1, rgba(gc, 0)); g.fillStyle = gr; g.fillRect(0, 300, 900, 1000);
  g.save(); headPath(); g.clip();
  for (let i = 0; i < 70; i++) innerStroke(t, i, opt);
  g.shadowColor = rgba(gc, .9); g.shadowBlur = 14; brain(t, opt); noGlow();
  g.restore();
  g.shadowColor = 'rgba(190,196,255,.45)'; g.shadowBlur = 6;
  for (let i = 0; i < 64; i++) strokeAlong(t, i, opt);
  noGlow(); g.restore();
}
// coloured strands across the head between y0 and y1 (the brain seen around a window), clipped to the outline
export function brainBand(t, y0, y1, cols, a = 1, n = 60) {
  g.save(); headPath(); g.clip(); g.lineCap = 'round'; g.shadowBlur = 12;
  for (let i = 0; i < n; i++) {
    const y = lerp(y0, y1, h2(i, 51)), l = headLeft(y) + 10, r = headRight(y) - 10, xa = lerp(l, r, h2(i, 52) * .6), xb = lerp(xa + 80, r, h2(i, 53));
    const c = cols[Math.floor(h2(i, 54) * cols.length)]; g.shadowColor = rgba(c, .9);
    g.beginPath(); g.moveTo(xa, y); g.bezierCurveTo(lerp(xa, xb, .33), y + lerp(-30, 30, h2(i, 55)) + 8 * Math.sin(t + i), lerp(xa, xb, .66), y + lerp(-30, 30, h2(i, 56)), xb, y + lerp(-20, 20, h2(i, 57)));
    g.strokeStyle = rgba(c, lerp(.35, .9, h2(i, 58)) * a); g.lineWidth = lerp(1.2, 3, h2(i, 59)); g.stroke();
  }
  noGlow(); g.restore();
}
