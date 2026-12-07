// video-80 overlay extras: the WeLockIn lock card on the lower floor (padlock, "Verrouillé", the timer counting down);
// the speech bubbles (his answer on each floor, "Désolé, demain ?" upstairs, "Je t'explique." downstairs; an hour later
// hers downstairs, "J'ai compris !"); the close up of the whiteboard (lower floor): his line in blue, hers in black,
// and the green tick he draws next to it; results day: upstairs her message under her unsmiling picture, "J'ai eu
// 6/20."; downstairs her exam sheet, "Analyse 1", the grade circled in green.
import { T, EN, REPLY, GRADE, BOARD_IN, TEXT_IN } from './story.js';
import { seg, ss, eo } from '/core/lib.js';

export const LOCK = { x: 640, y: 1320, w: 300, h: 136 };
export const GRADES = [];
const LOCKED = EN ? 'Locked' : 'Verrouillé', NAME = 'Inès';
const SAD = EN ? `I got an ${GRADE.up}.` : `J'ai eu ${GRADE.up}.`, COURSE = EN ? 'Calculus 1' : 'Analyse 1';
// speech bubbles (screen px): above the speaker's head, the tail pointing at them
const BUB = [
  { id: 'rep', a: T.rep, b: T.repEnd, text: REPLY.up, x: 64, y: 352, tx: 186, ty: 478 },
  { id: 'hold', a: T.hold, b: T.holdEnd, text: REPLY.down, x: 270, y: 996, tx: 464, ty: 1100 },
  { id: 'got', a: T.got, b: T.gotEnd, text: REPLY.got, right: 934, y: 996, tx: 856, ty: 1100 },
];
const BUB_H = 104, BUB_FONT = 'italic 500 60px "EB Garamond"';
// the close up of the board (lower floor, over the empty table)
const BC = { x: 66, y: 1112, w: 420, h: 250 };
// results day: upstairs her message (left, above his head); downstairs her exam sheet (right, over the board)
const MSG = { x: 60, y: 330, w: 500, h: 140 }, SHEET = { x: 588, y: 986, w: 352, h: 156 };
const timer = t => { const s = Math.max(0, 3600 - Math.floor((t - T.lock) * 1)), h = Math.floor(s / 3600), m = Math.floor(s / 60) % 60, c = s % 60; return `${h}:${String(m).padStart(2, '0')}:${String(c).padStart(2, '0')}`; };
const bubW = (g, t) => { g.font = BUB_FONT; return Math.ceil(g.measureText(t).width) + 64; };
const bubX = (g, B) => B.right ? B.right - bubW(g, B.text) : B.x;

function padlock(g, x, y, s, col) {
  g.strokeStyle = col; g.lineWidth = s * .16; g.beginPath(); g.arc(x, y - s * .2, s * .32, Math.PI, 0); g.stroke();
  g.fillStyle = col; g.beginPath(); g.roundRect(x - s * .5, y - s * .2, s, s * .78, s * .12); g.fill();
  g.fillStyle = 'rgba(16,18,28,1)'; g.beginPath(); g.arc(x, y + s * .14, s * .1, 0, Math.PI * 2); g.fill(); g.fillRect(x - s * .04, y + s * .14, s * .08, s * .22);
}
function frame(g, x, y, w, h, r) {
  g.shadowColor = 'rgba(0,0,0,.45)'; g.shadowBlur = 18; g.fillStyle = 'rgba(16,18,28,.93)'; g.beginPath(); g.roundRect(x, y, w, h, r); g.fill(); g.shadowBlur = 0;
  g.strokeStyle = 'rgba(214,190,130,.7)'; g.lineWidth = 2; g.stroke();
}
// an integral sign, drawn as a pen stroke
function integral(g, x, y, s, col) {
  g.strokeStyle = col; g.lineWidth = s * .09; g.lineCap = 'round'; g.beginPath();
  g.moveTo(x + s * .34, y - s * .5); g.bezierCurveTo(x + s * .18, y - s * .62, x + s * .06, y - s * .45, x + s * .04, y - s * .2);
  g.lineTo(x - s * .04, y + s * .3); g.bezierCurveTo(x - s * .06, y + s * .45, x - s * .18, y + s * .62, x - s * .34, y + s * .5); g.stroke();
}
// the whiteboard close up: his line, a small graph, her line, the tick (k = how much of the tick is drawn)
function board(g, X, Y, k) {
  const { w, h } = BC;
  g.fillStyle = '#9a9ea4'; g.fillRect(X - 8, Y - 8, w + 16, h + 16); g.fillStyle = '#eef0f2'; g.fillRect(X, Y, w, h);
  const blue = '#28468f', ink = '#2a2a34', green = '#2a8a4a';
  g.textBaseline = 'alphabetic'; g.textAlign = 'left';
  integral(g, X + 40, Y + 66, 70, blue); g.fillStyle = blue; g.font = 'italic 500 48px "EB Garamond"'; g.fillText(EN ? 'x dx = x²/2' : 'x dx = x²/2', X + 70, Y + 82);
  g.strokeStyle = '#5a5a66'; g.lineWidth = 3; g.beginPath(); g.moveTo(X + 330, Y + 24); g.lineTo(X + 330, Y + 112); g.lineTo(X + 404, Y + 112); g.stroke();
  g.fillStyle = 'rgba(40,70,150,.22)'; g.beginPath(); g.moveTo(X + 330, Y + 112); g.lineTo(X + 396, Y + 40); g.lineTo(X + 396, Y + 112); g.fill();
  g.strokeStyle = blue; g.beginPath(); g.moveTo(X + 330, Y + 112); g.lineTo(X + 398, Y + 36); g.stroke();
  integral(g, X + 40, Y + 180, 70, ink); g.fillStyle = ink; g.font = 'italic 500 26px "EB Garamond"'; g.fillText('2', X + 70, Y + 150); g.fillText('0', X + 46, Y + 222);
  g.font = 'italic 500 48px "EB Garamond"'; g.fillText('3x² dx = 8', X + 88, Y + 196);
  if (k > 0) {
    g.strokeStyle = green; g.lineWidth = 9; g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath();
    const a = [X + 318, Y + 180], b = [X + 340, Y + 204], c = [X + 386, Y + 140];
    g.moveTo(...a); if (k < .35) g.lineTo(a[0] + (b[0] - a[0]) * k / .35, a[1] + (b[1] - a[1]) * k / .35); else { g.lineTo(...b); const q = (k - .35) / .65; g.lineTo(b[0] + (c[0] - b[0]) * q, b[1] + (c[1] - b[1]) * q); }
    g.stroke();
  }
}
// a round portrait of her: long dark hair, glasses, mustard top; smiling or not
function avatar(g, x, y, r, smile) {
  g.save(); g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.clip();
  g.fillStyle = '#8a8a7a'; g.fillRect(x - r, y - r, r * 2, r * 2);
  g.fillStyle = '#1f1619'; g.beginPath(); g.ellipse(x, y + r * .1, r * .66, r * .9, 0, 0, Math.PI * 2); g.fill();
  g.fillStyle = '#e8b493'; g.beginPath(); g.ellipse(x, y + r * .02, r * .44, r * .5, 0, 0, Math.PI * 2); g.fill();
  g.fillStyle = '#1f1619'; g.beginPath(); g.ellipse(x, y - r * .42, r * .5, r * .2, 0, 0, Math.PI * 2); g.fill();
  g.fillStyle = '#9a7a28'; g.beginPath(); g.ellipse(x, y + r * 1.05, r * .8, r * .5, 0, 0, Math.PI * 2); g.fill();
  g.strokeStyle = '#2a2a30'; g.lineWidth = r * .06; for (const dx of [-.17, .17]) { g.beginPath(); g.arc(x + dx * r, y - r * .02, r * .13, 0, Math.PI * 2); g.stroke(); }
  g.fillStyle = '#1f1619'; for (const dx of [-.17, .17]) { g.beginPath(); g.arc(x + dx * r, y - r * .02, r * .05, 0, Math.PI * 2); g.fill(); }
  g.strokeStyle = '#8a3a30'; g.lineWidth = r * .07; g.lineCap = 'round'; g.beginPath();
  if (smile) g.arc(x, y + r * .12, r * .2, .15 * Math.PI, .85 * Math.PI); else { g.moveTo(x - r * .14, y + r * .28); g.lineTo(x + r * .14, y + r * .28); }
  g.stroke(); g.restore();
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
  for (const B of BUB) {
    if (t < B.a || t >= B.b) continue;
    const al = Math.min(ss(seg(t, B.a, B.a + .2)), 1 - ss(seg(t, B.b - .3, B.b))), dy = (1 - eo(seg(t, B.a, B.a + .3))) * 12, w = bubW(g, B.text), x = bubX(g, B);
    g.save(); g.globalAlpha = al; g.translate(0, dy);
    frame(g, x, B.y, w, BUB_H, 30);
    g.fillStyle = 'rgba(16,18,28,.93)'; g.beginPath(); g.moveTo(B.tx - 22, B.y + BUB_H - 2); g.lineTo(B.tx + 18, B.y + BUB_H - 2); g.lineTo(B.tx - 4, B.ty); g.closePath(); g.fill();
    g.strokeStyle = 'rgba(214,190,130,.7)'; g.lineWidth = 2; g.beginPath(); g.moveTo(B.tx - 22, B.y + BUB_H); g.lineTo(B.tx - 4, B.ty); g.lineTo(B.tx + 18, B.y + BUB_H); g.stroke();
    g.fillStyle = H.CREAM; g.font = BUB_FONT; g.textAlign = 'left'; g.textBaseline = 'alphabetic'; g.fillText(B.text, x + 32, B.y + 70);
    g.restore();
  }
  // the board, close up (lower floor, an hour later)
  if (t >= BOARD_IN.a && t < BOARD_IN.b) {
    const al = Math.min(ss(seg(t, BOARD_IN.a, BOARD_IN.a + .2)), 1 - ss(seg(t, BOARD_IN.b - .3, BOARD_IN.b))), k = eo(seg(t, BOARD_IN.a, BOARD_IN.a + .35));
    g.save(); g.globalAlpha = al; g.translate(0, (1 - k) * 30);
    g.shadowColor = 'rgba(0,0,0,.5)'; g.shadowBlur = 20; g.fillStyle = '#efe8d8'; g.fillRect(BC.x - 14, BC.y - 14, BC.w + 28, BC.h + 28); g.shadowBlur = 0;
    board(g, BC.x, BC.y, seg(t, T.tick, T.tick + .3));
    g.restore();
  }
  // results day: her message upstairs, her exam sheet downstairs
  if (t >= TEXT_IN.a && t < TEXT_IN.b) {
    { const C = MSG, al = Math.min(ss(seg(t, TEXT_IN.a, TEXT_IN.a + .2)), 1 - ss(seg(t, TEXT_IN.b - .3, TEXT_IN.b))), dy = (1 - eo(seg(t, TEXT_IN.a, TEXT_IN.a + .3))) * 16;
      g.save(); g.globalAlpha = al; g.translate(0, dy);
      frame(g, C.x, C.y, C.w, C.h, 28); avatar(g, C.x + 44, C.y + 42, 26, false);
      g.fillStyle = H.CREAM; g.textAlign = 'left'; g.textBaseline = 'alphabetic'; g.font = '700 32px Figtree'; g.fillText(NAME, C.x + 84, C.y + 54);
      g.font = '600 42px Figtree'; const mw = g.measureText(SAD).width + 40;
      g.fillStyle = '#e9e4d8'; g.beginPath(); g.roundRect(C.x + 20, C.y + 76, mw, 54, 18); g.fill(); g.fillStyle = '#1A1714'; g.fillText(SAD, C.x + 40, C.y + 117);
      g.restore(); }
    if (t >= T.sheet - .1) { const C = SHEET, a0 = T.sheet - .1, al = Math.min(ss(seg(t, a0, a0 + .2)), 1 - ss(seg(t, TEXT_IN.b - .3, TEXT_IN.b))), dy = (1 - eo(seg(t, a0, a0 + .3))) * 16;
      g.save(); g.globalAlpha = al; g.translate(C.x + C.w / 2, C.y + C.h / 2 + dy); g.rotate(-.025); g.translate(-C.w / 2, -C.h / 2);
      g.shadowColor = 'rgba(0,0,0,.45)'; g.shadowBlur = 18; g.fillStyle = '#f4efe2'; g.fillRect(0, 0, C.w, C.h); g.shadowBlur = 0;
      g.strokeStyle = 'rgba(120,140,180,.35)'; g.lineWidth = 2; for (let y = 92; y < C.h - 8; y += 18) { g.beginPath(); g.moveTo(20, y); g.lineTo(C.w - 150, y); g.stroke(); }
      g.fillStyle = '#2a2a34'; g.textAlign = 'left'; g.textBaseline = 'alphabetic'; g.font = '700 34px Figtree'; g.fillText(COURSE, 22, 48);
      g.font = '500 28px Figtree'; g.fillText(NAME, 22, 82);
      const k = seg(t, T.sheet + .2, T.sheet + .6), cx = C.w - 82, cy = C.h / 2 + 4;
      g.fillStyle = '#1e7a40'; g.font = 'italic 600 56px "EB Garamond"'; g.textAlign = 'center'; g.fillText(GRADE.down, cx, cy + 18);
      if (k > 0) { g.strokeStyle = '#1e7a40'; g.lineWidth = 5; g.beginPath(); g.ellipse(cx, cy, 74, 46, -.1, -Math.PI * .6, -Math.PI * .6 + Math.PI * 2 * eo(k)); g.stroke(); }
      g.restore(); }
  }
}
export const extraTexts = t => {
  const out = [];
  if (t >= T.lock && t < T.lockEnd) { out.push({ id: 'lock', text: LOCKED, x0: LOCK.x, y0: LOCK.y, x1: LOCK.x + LOCK.w, y1: LOCK.y + 66 }); out.push({ id: 'tm' + timer(t), text: timer(t), x0: LOCK.x, y0: LOCK.y + 66, x1: LOCK.x + LOCK.w, y1: LOCK.y + LOCK.h, pass: true }); }
  for (const B of BUB) if (t >= B.a && t < B.b) { const x0 = B.right ? B.right - 460 : B.x; out.push({ id: B.id, text: B.text, x0, y0: B.y, x1: x0 + 460, y1: B.y + BUB_H }); }
  if (t >= BOARD_IN.a && t < BOARD_IN.b) { out.push({ id: 'bl1', text: 'x dx = x²/2', x0: BC.x, y0: BC.y, x1: BC.x + BC.w, y1: BC.y + 120 }); out.push({ id: 'bl2', text: '3x² dx = 8', x0: BC.x, y0: BC.y + 120, x1: BC.x + BC.w, y1: BC.y + BC.h }); }
  if (t >= TEXT_IN.a && t < TEXT_IN.b) {
    out.push({ id: 'name', text: NAME, x0: MSG.x, y0: MSG.y, x1: MSG.x + MSG.w, y1: MSG.y + 70 }); out.push({ id: 'sad', text: SAD, x0: MSG.x, y0: MSG.y + 70, x1: MSG.x + MSG.w, y1: MSG.y + MSG.h });
    if (t >= T.sheet - .1) { out.push({ id: 'course', text: COURSE, x0: SHEET.x, y0: SHEET.y, x1: SHEET.x + 200, y1: SHEET.y + 60 }); out.push({ id: 'grade', text: GRADE.down, x0: SHEET.x + 200, y0: SHEET.y, x1: SHEET.x + SHEET.w, y1: SHEET.y + SHEET.h }); }
  }
  return out;
};
