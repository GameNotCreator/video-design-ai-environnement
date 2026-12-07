// video-79 overlay extras: the WeLockIn lock card on the lower floor (padlock, "Verrouillé", the timer counting down);
// his answer, one speech bubble per floor ("La prochaine fois." upstairs, "Je te tiens la main." downstairs); fifteen
// minutes later, the close up of her hand squeezing his on the chair's arm board (lower floor, pixel art: his red sleeve,
// her rolled-up purple sleeve, the gauze on her inner elbow); afterwards, the phone's flash when she takes the photo
// (lower floor) and her message on each floor: upstairs "Désolée, j'ai pas pu." under her unsmiling picture; downstairs
// the photo of the two of them showing their bandages and "On l'a fait !" under her smiling picture.
import { T, EN, REPLY, HANDS_IN, TEXT_IN } from './story.js';
import { seg, ss, eo } from '/core/lib.js';

export const LOCK = { x: 640, y: 1118, w: 300, h: 136 };
export const GRADES = [];
const LOCKED = EN ? 'Locked' : 'Verrouillé', NAME = 'Léa';
const SORRY = EN ? 'Sorry, couldn\'t do it.' : 'Désolée, j\'ai pas pu.', DID = EN ? 'We did it!' : 'On l\'a fait !';
// his answer (screen px): a bubble above his head on each floor, its tail pointing at him
const BUB = [{ up: true, a: T.rep, b: T.repEnd, text: REPLY.up, x: 70, y: 352, tx: 196, ty: 478 }, { up: false, a: T.hold, b: T.holdEnd, text: REPLY.down, x: 70, y: 996, tx: 196, ty: 1116 }];
const BUB_H = 104, BUB_FONT = 'italic 500 60px "EB Garamond"';
// the close up (lower floor, over the empty bench): a pixel picture, 56 x 38 cells of 6 px
const HC = { x: 72, y: 1124, c: 7, w: 56, h: 38 };
// her messages afterwards, per floor: upstairs over the window (left, above his head), downstairs to the right
const CARDS = [{ up: true, x: 60, y: 330, w: 500, h: 140 }, { up: false, x: 450, y: 984, w: 490, h: 140 }];
const timer = t => { const s = Math.max(0, 10800 - Math.floor((t - T.lock) * 1)), h = Math.floor(s / 3600), m = Math.floor(s / 60) % 60, c = s % 60; return `${h}:${String(m).padStart(2, '0')}:${String(c).padStart(2, '0')}`; };
const bubW = g => t => { g.font = BUB_FONT; return Math.ceil(g.measureText(t).width) + 64; };

function padlock(g, x, y, s, col) {
  g.strokeStyle = col; g.lineWidth = s * .16; g.beginPath(); g.arc(x, y - s * .2, s * .32, Math.PI, 0); g.stroke();
  g.fillStyle = col; g.beginPath(); g.roundRect(x - s * .5, y - s * .2, s, s * .78, s * .12); g.fill();
  g.fillStyle = 'rgba(16,18,28,1)'; g.beginPath(); g.arc(x, y + s * .14, s * .1, 0, Math.PI * 2); g.fill(); g.fillRect(x - s * .04, y + s * .14, s * .08, s * .22);
}
// a pixel picture: shapes drawn in order, each with a one-cell dark outline that cuts into what is under it
function pixGrid(w, h) {
  const G = [...Array(h)].map(() => Array(w).fill(null)), INK = '#2a1610';
  const shape = (cells) => {   // cells: Map "x,y" -> colour
    for (const k of cells.keys()) { const [x, y] = k.split(',').map(Number); for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const X = x + dx, Y = y + dy; if (X >= 0 && X < w && Y >= 0 && Y < h && !cells.has(X + ',' + Y)) G[Y][X] = INK; } }
    for (const [k, c] of cells) { const [x, y] = k.split(',').map(Number); if (x >= 0 && x < w && y >= 0 && y < h) G[y][x] = c; }
  };
  const ell = (x0, y0, rx, ry, col) => { const m = new Map(); for (let y = Math.floor(y0 - ry); y <= y0 + ry; y++) for (let x = Math.floor(x0 - rx); x <= x0 + rx; x++) { const dx = (x + .5 - x0) / rx, dy = (y + .5 - y0) / ry; if (dx * dx + dy * dy <= 1) m.set(x + ',' + y, col(dx, dy, x, y)); } return m; };
  const rect = (x0, y0, rw, rh, col) => { const m = new Map(); for (let y = y0; y < y0 + rh; y++) for (let x = x0; x < x0 + rw; x++) m.set(x + ',' + y, col((x - x0) / rw, (y - y0) / rh, x, y)); return m; };
  return { G, shape, ell, rect };
}
function drawGrid(g, G, x0, y0, c) { G.forEach((row, y) => row.forEach((col, x) => { if (col) { g.fillStyle = col; g.fillRect(x0 + x * c, y0 + y * c, c, c); } })); }
// her hand holding his on the vinyl of the chair's armrest, the way you hold someone's hand: his from the left (red
// sleeve), hers from the right (rolled-up purple sleeve, the gauze on her inner elbow), her fingers across the back of
// his hand, his thumb over hers; k = 1 while she squeezes (her fingers press down, her knuckles go pale)
function hands(g, X, Y, k) {
  const { w, h, c } = HC, { G, shape, ell, rect } = pixGrid(w, h);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) G[y][x] = y < 5 ? '#3e4c5e' : y < 7 ? '#9ab2c6' : y > 33 ? '#465a70' : ((x * 7 + y * 3) % 23 === 0 ? '#6a84a0' : '#7e98b0');
  const skin = (dx, dy) => dy < -.35 ? '#f6d2b4' : dy > .45 ? '#c98c6e' : '#e8b493', skin2 = (dx, dy) => dy < -.35 ? '#f0c4a2' : dy > .45 ? '#b87a5a' : '#dca07c';
  shape(rect(0, 19, 15, 12, (u, v) => v < .2 ? '#e0473a' : v > .7 ? '#a01414' : '#c41919'));            // his sleeve
  shape(rect(13, 19, 2, 12, () => '#6e0d0e'));                                                              // its cuff
  shape(ell(22.5, 25, 8.5, 5.6, skin));                                                                     // his hand
  shape(rect(44, 12, 12, 13, (u, v) => v < .2 ? '#7c58a0' : v > .7 ? '#3e2450' : '#5a3878'));             // her sleeve, rolled up
  shape(rect(42, 12, 2, 13, () => '#3e2450'));
  shape(rect(32, 14, 10, 10, (u, v) => skin2(0, v * 2 - 1)));                                              // her forearm
  shape(rect(35, 14, 5, 4, (u, v, x, y) => (y === 15 || y === 16) && (x === 35 || x === 39) ? '#d8d0c0' : '#f4f0e6'));   // the gauze
  shape(ell(30, 22, 6.2, 5.2, skin2));                                                                     // her hand
  for (let i = 0; i < 4; i++) shape(rect(16 + i * 3, 20 + k, 2, i === 0 ? 7 : 9 - i, (u, v) => v < .25 ? (k ? '#f8e2cc' : '#f0c4a2') : u < .5 ? '#dca07c' : '#c48a66'));   // her fingers across his hand
  shape(ell(30, 17.6, 4.6, 1.7, skin));                                                                    // his thumb over her hand
  drawGrid(g, G, X, Y, c);
}
// a round portrait of her: long brown hair, smiling or not
function avatar(g, x, y, r, smile) {
  g.save(); g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.clip();
  g.fillStyle = '#8a7a9a'; g.fillRect(x - r, y - r, r * 2, r * 2);
  g.fillStyle = '#3a271c'; g.beginPath(); g.ellipse(x, y + r * .1, r * .66, r * .9, 0, 0, Math.PI * 2); g.fill();
  g.fillStyle = '#e8b493'; g.beginPath(); g.ellipse(x, y + r * .02, r * .44, r * .5, 0, 0, Math.PI * 2); g.fill();
  g.fillStyle = '#3a271c'; g.beginPath(); g.ellipse(x, y - r * .42, r * .5, r * .2, 0, 0, Math.PI * 2); g.fill();
  g.fillStyle = '#5a3878'; g.beginPath(); g.ellipse(x, y + r * 1.05, r * .8, r * .5, 0, 0, Math.PI * 2); g.fill();
  g.fillStyle = '#1f1619'; for (const dx of [-.17, .17]) { g.beginPath(); g.arc(x + dx * r, y - r * .02, r * .06, 0, Math.PI * 2); g.fill(); }
  g.strokeStyle = '#8a3a30'; g.lineWidth = r * .07; g.lineCap = 'round'; g.beginPath();
  if (smile) g.arc(x, y + r * .12, r * .2, .15 * Math.PI, .85 * Math.PI); else { g.moveTo(x - r * .14, y + r * .28); g.lineTo(x + r * .14, y + r * .28); }
  g.stroke(); g.restore();
}
// the photo she took: the two of them on the bench, each holding up an arm with its bandage
function photo(g, x, y, w, h) {
  g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip(); g.fillStyle = '#7c8a76'; g.fillRect(x, y, w, h); g.fillStyle = '#4a5850'; g.fillRect(x, y + h * .72, w, h * .28);
  for (const [cx, top, hair, long] of [[.3, '#c41919', '#1f1619', 0], [.7, '#5a3878', '#3a271c', 1]]) {
    g.fillStyle = top; g.fillRect(x + w * (cx - .14), y + h * .58, w * .28, h * .42);
    if (long) { g.fillStyle = hair; g.fillRect(x + w * (cx - .11), y + h * .3, w * .22, h * .3); }
    g.fillStyle = '#e8b493'; g.beginPath(); g.arc(x + w * cx, y + h * .42, w * .09, 0, Math.PI * 2); g.fill();
    g.fillStyle = hair; g.beginPath(); g.arc(x + w * cx, y + h * .4, w * .095, Math.PI, 2 * Math.PI); g.fill();
    g.fillStyle = '#1f1619'; for (const d of [-.03, .03]) g.fillRect(x + w * (cx + d) - 1.5, y + h * .42, 3, 3);
    g.strokeStyle = '#6a3a30'; g.lineWidth = 2; g.beginPath(); g.arc(x + w * cx, y + h * .46, w * .03, .1 * Math.PI, .9 * Math.PI); g.stroke();
    const ax = x + w * (cx + (long ? .17 : -.17)); g.fillStyle = '#e8b493'; g.fillRect(ax - 4, y + h * .3, 9, h * .34); g.fillStyle = top; g.fillRect(ax - 5, y + h * .58, 11, h * .1);
    g.fillStyle = '#f4f0e6'; g.fillRect(ax - 4, y + h * .4, 9, 7);
  }
  g.restore();
}
function heart(g, x, y, s, col) { g.fillStyle = col; g.beginPath(); g.moveTo(x, y + s * .35); g.bezierCurveTo(x - s * .9, y - s * .3, x - s * .3, y - s * .9, x, y - s * .35); g.bezierCurveTo(x + s * .3, y - s * .9, x + s * .9, y - s * .3, x, y + s * .35); g.fill(); }
function frame(g, x, y, w, h, r) {
  g.shadowColor = 'rgba(0,0,0,.45)'; g.shadowBlur = 18; g.fillStyle = 'rgba(16,18,28,.93)'; g.beginPath(); g.roundRect(x, y, w, h, r); g.fill(); g.shadowBlur = 0;
  g.strokeStyle = 'rgba(214,190,130,.7)'; g.lineWidth = 2; g.stroke();
}

export function extra(g, t, H, layer) {
  if (layer !== 'over') return;
  if (t >= T.lock && t < T.lockEnd) {
    const a = Math.min(ss(seg(t, T.lock, T.lock + .2)), 1 - ss(seg(t, T.lockEnd - .3, T.lockEnd))), dy = (1 - eo(seg(t, T.lock, T.lock + .3))) * 12, { x, y, w, h } = LOCK;
    g.save(); g.globalAlpha = a; g.translate(0, dy);
    g.fillStyle = 'rgba(16,18,28,.92)'; g.beginPath(); g.roundRect(x, y, w, h, 26); g.fill();
    g.strokeStyle = 'rgba(214,190,130,.75)'; g.lineWidth = 2; g.stroke();
    padlock(g, x + 58, y + h / 2, 56, H.CREAM);
    g.fillStyle = H.CREAM; g.textAlign = 'left'; g.textBaseline = 'alphabetic';
    g.font = '700 34px Figtree'; g.fillText(LOCKED, x + 108, y + 56);
    g.font = '800 48px Figtree'; g.fillText(timer(t), x + 108, y + 112);
    g.restore();
  }
  // his answer, one bubble per floor
  for (const B of BUB) {
    if (t < B.a || t >= B.b) continue;
    const al = Math.min(ss(seg(t, B.a, B.a + .2)), 1 - ss(seg(t, B.b - .3, B.b))), dy = (1 - eo(seg(t, B.a, B.a + .3))) * 12, w = bubW(g)(B.text);
    g.save(); g.globalAlpha = al; g.translate(0, dy);
    frame(g, B.x, B.y, w, BUB_H, 30);
    g.fillStyle = 'rgba(16,18,28,.93)'; g.beginPath(); g.moveTo(B.tx - 22, B.y + BUB_H - 2); g.lineTo(B.tx + 18, B.y + BUB_H - 2); g.lineTo(B.tx - 4, B.ty); g.closePath(); g.fill();
    g.strokeStyle = 'rgba(214,190,130,.7)'; g.lineWidth = 2; g.beginPath(); g.moveTo(B.tx - 22, B.y + BUB_H); g.lineTo(B.tx - 4, B.ty); g.lineTo(B.tx + 18, B.y + BUB_H); g.stroke();
    g.fillStyle = H.CREAM; g.font = BUB_FONT; g.textAlign = 'left'; g.textBaseline = 'alphabetic'; g.fillText(B.text, B.x + 32, B.y + 70);
    g.restore();
  }
  // her hand squeezing his, close up (lower floor)
  if (t >= HANDS_IN.a && t < HANDS_IN.b) {
    const al = Math.min(ss(seg(t, HANDS_IN.a, HANDS_IN.a + .2)), 1 - ss(seg(t, HANDS_IN.b - .3, HANDS_IN.b))), k = eo(seg(t, HANDS_IN.a, HANDS_IN.a + .35));
    const sq = t >= T.squeeze && t < T.squeeze + 1.3 ? 1 : 0, W = HC.w * HC.c, Hh = HC.h * HC.c;
    g.save(); g.globalAlpha = al; g.translate(0, (1 - k) * 30);
    g.shadowColor = 'rgba(0,0,0,.5)'; g.shadowBlur = 20; g.fillStyle = '#efe8d8'; g.fillRect(HC.x - 10, HC.y - 10, W + 20, Hh + 20); g.shadowBlur = 0;
    hands(g, HC.x, HC.y, sq);
    g.restore();
  }
  // the photo: the phone's flash on the lower floor
  if (t >= T.photo - .02 && t < T.photo + .45) { g.save(); g.globalAlpha = (1 - ss(seg(t, T.photo, T.photo + .45))) * .5; g.fillStyle = '#fffaf0'; g.fillRect(0, 1013, 1080, 622); g.restore(); }
  // her messages, on each floor
  if (t >= TEXT_IN.a && t < TEXT_IN.b) for (const C of CARDS) {
    const a0 = C.up ? TEXT_IN.a : T.reply + .25, al = Math.min(ss(seg(t, a0, a0 + .2)), 1 - ss(seg(t, TEXT_IN.b - .3, TEXT_IN.b))), dy = (1 - eo(seg(t, a0, a0 + .3))) * 16;
    if (al <= 0) continue;
    g.save(); g.globalAlpha = al; g.translate(0, dy);
    frame(g, C.x, C.y, C.w, C.h, 28);
    avatar(g, C.x + 44, C.y + 42, 26, !C.up);
    g.fillStyle = H.CREAM; g.textAlign = 'left'; g.textBaseline = 'alphabetic'; g.font = '700 32px Figtree'; g.fillText(NAME, C.x + 84, C.y + 54);
    const msg = C.up ? SORRY : DID; g.font = '600 42px Figtree'; const mw = g.measureText(msg).width + 40;
    g.fillStyle = '#e9e4d8'; g.beginPath(); g.roundRect(C.x + 20, C.y + 76, mw, 54, 18); g.fill();
    g.fillStyle = '#1A1714'; g.fillText(msg, C.x + 40, C.y + 117);
    if (!C.up) { photo(g, C.x + C.w - 150, C.y + 14, 132, 92); heart(g, C.x + 20 + mw + 30, C.y + 108, 34, '#c87a6a'); }
    g.restore();
  }
}
export const extraTexts = t => {
  const out = [];
  if (t >= T.lock && t < T.lockEnd) { out.push({ id: 'lock', text: LOCKED, x0: LOCK.x, y0: LOCK.y, x1: LOCK.x + LOCK.w, y1: LOCK.y + 66 }); out.push({ id: 'tm' + timer(t), text: timer(t), x0: LOCK.x, y0: LOCK.y + 66, x1: LOCK.x + LOCK.w, y1: LOCK.y + LOCK.h, pass: true }); }
  for (const B of BUB) if (t >= B.a && t < B.b) out.push({ id: B.up ? 'rep' : 'hold', text: B.text, x0: B.x, y0: B.y, x1: B.x + 540, y1: B.y + BUB_H });
  if (t >= TEXT_IN.a && t < TEXT_IN.b) {
    const [U, D] = CARDS; out.push({ id: 'sorry', text: SORRY, x0: U.x, y0: U.y + 70, x1: U.x + U.w, y1: U.y + U.h });
    if (t >= T.reply + .25) out.push({ id: 'did', text: DID, x0: D.x, y0: D.y + 70, x1: D.x + D.w - 160, y1: D.y + D.h });
  }
  return out;
};
