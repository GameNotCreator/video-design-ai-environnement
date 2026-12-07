// video-81 overlay extras: the WeLockIn lock card on the lower floor (padlock, "Verrouillé", the timer counting down);
// the speech bubbles (his answer upstairs, "J'y vais dans 5 min." ; at 9 p.m. Sami upstairs over the pot, "Bon…
// pâtes.", and Léa downstairs, "Enfin !"); the close up of a raclette pan (lower floor): the cheese bubbling, sliding
// onto a potato; the group photo: the camera's viewfinder over the table on both floors (corner marks, the red dot),
// then the flash.
import { T, EN, REPLY, PAN_IN, FINDER } from './story.js';
import { seg, ss, eo } from '/core/lib.js';

export const LOCK = { x: 640, y: 1320, w: 300, h: 136 };
const LOCKED = EN ? 'Locked' : 'Verrouillé';
// speech bubbles (screen px): above the speaker's head, the tail pointing at them
const BUB = [
  { id: 'rep', a: T.rep, b: T.repEnd, text: REPLY.up, x: 64, y: 352, tx: 186, ty: 478 },
  { id: 'pasta', a: T.pasta, b: T.pastaEnd, text: REPLY.pasta, right: 940, y: 352, tx: 870, ty: 478 },
  { id: 'fin', a: T.fin, b: T.finEnd, text: REPLY.fin, x: 560, y: 996, tx: 680, ty: 1100 },
];
const BUB_H = 104, BUB_FONT = 'italic 500 60px "EB Garamond"';
// the close up of the pan (lower floor, over the sofa)
const PC = { x: 66, y: 1060, w: 400, h: 250, s: .84 };
// the viewfinder over each table (upstairs, downstairs); the sofa stays outside it
const VF = [{ x: 360, y: 470, w: 560, h: 420 }, { x: 360, y: 1212, w: 560, h: 420 }];
const timer = t => { const s = Math.max(0, 7200 - Math.floor((t - T.lock) * 1)), h = Math.floor(s / 3600), m = Math.floor(s / 60) % 60, c = s % 60; return `${h}:${String(m).padStart(2, '0')}:${String(c).padStart(2, '0')}`; };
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
// the raclette pan close up: a wooden table, a plate with two potato halves; the black pan tilted over them, its cheese
// bubbling; k = how far the cheese has slid onto the potatoes
function pan(g, X, Y, t, k) {
  const { w, h } = PC;
  g.fillStyle = '#6a4a2e'; g.fillRect(X, Y, w, h);
  g.strokeStyle = 'rgba(40,26,16,.5)'; g.lineWidth = 2; for (let y = Y + 40; y < Y + h; y += 46) { g.beginPath(); g.moveTo(X, y); g.lineTo(X + w, y); g.stroke(); }
  // the plate and the potatoes
  g.fillStyle = '#ece6da'; g.beginPath(); g.ellipse(X + 150, Y + 178, 128, 56, 0, 0, Math.PI * 2); g.fill();
  g.fillStyle = '#d8d0c0'; g.beginPath(); g.ellipse(X + 150, Y + 182, 96, 38, 0, 0, Math.PI * 2); g.fill();
  for (const [dx, dy] of [[-40, 0], [36, 6]]) { g.fillStyle = '#b88a3a'; g.beginPath(); g.ellipse(X + 150 + dx, Y + 176 + dy, 38, 24, 0, 0, Math.PI * 2); g.fill(); g.fillStyle = '#e8c870'; g.beginPath(); g.ellipse(X + 150 + dx, Y + 172 + dy, 30, 17, 0, 0, Math.PI * 2); g.fill(); }
  // the melted cheese on the potatoes (grows with k)
  if (k > 0) {
    g.fillStyle = '#f2b836'; g.beginPath(); g.ellipse(X + 150, Y + 170, 22 + 58 * k, 6 + 16 * k, 0, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#f8d468'; g.beginPath(); g.ellipse(X + 140, Y + 165, 10 + 30 * k, 3 + 7 * k, 0, 0, Math.PI * 2); g.fill();
  }
  // the pan: tilted, its wooden handle to the right; the cheese inside, bubbling; the strand that falls onto the plate
  g.save(); g.translate(X + 230, Y + 92); g.rotate(-.35 + .15 * k);
  g.fillStyle = '#7a5434'; g.fillRect(70, -10, 120, 20); g.fillStyle = '#5a3c24'; g.fillRect(70, 6, 120, 4);
  g.fillStyle = '#1c1c22'; g.beginPath(); g.moveTo(-90, -26); g.lineTo(80, -26); g.lineTo(70, 22); g.lineTo(-80, 22); g.closePath(); g.fill();
  g.fillStyle = '#f2b836'; g.beginPath(); g.moveTo(-80, -18); g.lineTo(70, -18); g.lineTo(64, 10); g.lineTo(-74, 10); g.closePath(); g.fill();
  for (let i = 0; i < 7; i++) { const ph = (t * 1.3 + i * .37) % 1, bx = -66 + i * 20 + (i % 2) * 6, by = -4 + (i % 3) * 5; g.fillStyle = `rgba(255,232,150,${.9 * Math.sin(Math.PI * ph)})`; g.beginPath(); g.arc(bx, by, 3 + 5 * ph, 0, Math.PI * 2); g.fill(); g.fillStyle = 'rgba(200,130,30,.5)'; g.beginPath(); g.arc(bx + 1, by + 1, 2, 0, Math.PI * 2); g.fill(); }
  g.restore();
  if (k > 0 && k < 1) { g.strokeStyle = '#f2b836'; g.lineWidth = 12; g.lineCap = 'round'; g.beginPath(); g.moveTo(X + 150, Y + 104); g.quadraticCurveTo(X + 140, Y + 134, X + 150, Y + 150 + 10 * k); g.stroke(); }
}
// the viewfinder: four corner marks, the red dot (blinks with the timer)
function finder(g, R, t, a) {
  const L = 54; g.save(); g.globalAlpha = a; g.strokeStyle = 'rgba(246,242,232,.95)'; g.lineWidth = 7; g.lineCap = 'square';
  g.shadowColor = 'rgba(0,0,0,.5)'; g.shadowBlur = 8;
  for (const [x, y, sx, sy] of [[R.x, R.y, 1, 1], [R.x + R.w, R.y, -1, 1], [R.x, R.y + R.h, 1, -1], [R.x + R.w, R.y + R.h, -1, -1]]) { g.beginPath(); g.moveTo(x, y + sy * L); g.lineTo(x, y); g.lineTo(x + sx * L, y); g.stroke(); }
  const on = (t >= T.beep1 && t < T.beep1 + .25) || (t >= T.beep2 && t < T.beep2 + .25) || (t < T.beep1 && Math.floor(t * 4) % 2 === 0) || t >= T.flash;
  if (on) { g.fillStyle = '#e03a2a'; g.beginPath(); g.arc(R.x + 40, R.y + 40, 13, 0, Math.PI * 2); g.fill(); }
  g.restore();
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
  // the pan, close up (lower floor, 9 p.m.)
  if (t >= PAN_IN.a && t < PAN_IN.b) {
    const al = Math.min(ss(seg(t, PAN_IN.a, PAN_IN.a + .2)), 1 - ss(seg(t, PAN_IN.b - .3, PAN_IN.b))), k = eo(seg(t, PAN_IN.a, PAN_IN.a + .35));
    g.save(); g.globalAlpha = al; g.translate(0, (1 - k) * 30);
    g.save(); g.translate(PC.x, PC.y); g.scale(PC.s, PC.s);
    g.shadowColor = 'rgba(0,0,0,.5)'; g.shadowBlur = 20; g.fillStyle = '#efe8d8'; g.fillRect(-14, -14, PC.w + 28, PC.h + 28); g.shadowBlur = 0;
    g.beginPath(); g.rect(0, 0, PC.w, PC.h); g.clip(); pan(g, 0, 0, t, eo(seg(t, PAN_IN.a + .6, PAN_IN.a + 1.8))); g.restore();
    g.restore();
  }
  // the group photo: the viewfinder over both tables, then the flash
  if (t >= FINDER.a && t < FINDER.b) { const a = Math.min(ss(seg(t, FINDER.a, FINDER.a + .2)), 1 - ss(seg(t, FINDER.b - .2, FINDER.b))); for (const R of VF) finder(g, R, t, a); }
  if (t >= T.flash && t < T.flash + .35) { g.save(); g.globalAlpha = .8 * (1 - seg(t, T.flash, T.flash + .35)); g.fillStyle = '#ffffff'; g.fillRect(0, 0, g.canvas.width, g.canvas.height); g.restore(); }
}
export const extraTexts = t => {
  const out = [];
  if (t >= T.lock && t < T.lockEnd) { out.push({ id: 'lock', text: LOCKED, x0: LOCK.x, y0: LOCK.y, x1: LOCK.x + LOCK.w, y1: LOCK.y + 66 }); out.push({ id: 'tm' + timer(t), text: timer(t), x0: LOCK.x, y0: LOCK.y + 66, x1: LOCK.x + LOCK.w, y1: LOCK.y + LOCK.h, pass: true }); }
  for (const B of BUB) if (t >= B.a && t < B.b) { const x0 = B.right ? B.right - 460 : B.x; out.push({ id: B.id, text: B.text, x0, y0: B.y, x1: x0 + 460, y1: B.y + BUB_H }); }
  return out;
};
