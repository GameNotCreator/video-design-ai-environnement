// video-83 overlay extras: the WeLockIn lock card on the lower floor (padlock, "Verrouillé", the timer counting down);
// the speech bubbles (his answers on the 23rd: "Je te dis…" upstairs, "Viens chez mes parents !" downstairs; on the 24th
// his mother downstairs: "Une assiette de plus !"); Matteo's phone, close up (upper floor, the 24th at 8 p.m.): his
// message of the 23rd, seen, no answer; the Christmas Eve photo: the viewfinder over the table on both floors, the flash.
import { T, EN, REPLY, CHAT, CHAT_IN, FINDER } from './story.js';
import { seg, ss, eo } from '/core/lib.js';

export const LOCK = { x: 60, y: 1330, w: 300, h: 136 };
const LOCKED = EN ? 'Locked' : 'Verrouillé';
// speech bubbles (screen px): above the speaker's head (cx = centred on x, right = right edge), the tail pointing at them
const BUB = [
  { id: 'rep', a: T.rep, b: T.repEnd, text: REPLY.up, cx: 470, y: 352, tx: 487, ty: 478 },
  { id: 'inv', a: T.inv, b: T.invEnd, text: REPLY.inv, cx: 480, y: 996, tx: 487, ty: 1100 },
  { id: 'plate', a: T.plate, b: T.plateEnd, text: REPLY.plate, right: 940, y: 996, tx: 836, ty: 1140 },
];
const BUB_H = 104, BUB_FONT = 'italic 500 60px "EB Garamond"';
// Matteo's phone, close up (upper floor, over the empty counter)
const PH = { x: 66, y: 376, w: 370, h: 470 };
// the viewfinder over each table (upstairs, downstairs)
const VF = [{ x: 360, y: 470, w: 560, h: 420 }, { x: 360, y: 1212, w: 560, h: 420 }];
const timer = t => { const s = Math.max(0, 7200 - Math.floor((t - T.lock) * 1)), h = Math.floor(s / 3600), m = Math.floor(s / 60) % 60, c = s % 60; return `${h}:${String(m).padStart(2, '0')}:${String(c).padStart(2, '0')}`; };
const bubW = (g, t) => { g.font = BUB_FONT; return Math.ceil(g.measureText(t).width) + 64; };
const bubX = (g, B) => B.right ? B.right - bubW(g, B.text) : B.cx ? Math.max(64, Math.min(940 - bubW(g, B.text), B.cx - bubW(g, B.text) / 2)) : B.x;
const wrapW = (g, s, w) => { const out = []; let l = ''; for (const wd of s.split(' ')) { const c = l ? l + ' ' + wd : wd; if (g.measureText(c).width > w && l) { out.push(l); l = wd; } else l = c; } if (l) out.push(l); return out; };

function padlock(g, x, y, s, col) {
  g.strokeStyle = col; g.lineWidth = s * .16; g.beginPath(); g.arc(x, y - s * .2, s * .32, Math.PI, 0); g.stroke();
  g.fillStyle = col; g.beginPath(); g.roundRect(x - s * .5, y - s * .2, s, s * .78, s * .12); g.fill();
  g.fillStyle = 'rgba(16,18,28,1)'; g.beginPath(); g.arc(x, y + s * .14, s * .1, 0, Math.PI * 2); g.fill(); g.fillRect(x - s * .04, y + s * .14, s * .08, s * .22);
}
function frame(g, x, y, w, h, r) {
  g.shadowColor = 'rgba(0,0,0,.45)'; g.shadowBlur = 18; g.fillStyle = 'rgba(16,18,28,.93)'; g.beginPath(); g.roundRect(x, y, w, h, r); g.fill(); g.shadowBlur = 0;
  g.strokeStyle = 'rgba(214,190,130,.7)'; g.lineWidth = 2; g.stroke();
}
// Matteo's phone: the clock, the chat with him (a small avatar, no name), the day, Matteo's message on the right,
// "Vu" under it, nothing after; the empty text field
function phone(g, X, Y, H) {
  const { w, h } = PH;
  g.shadowColor = 'rgba(0,0,0,.5)'; g.shadowBlur = 20; g.fillStyle = '#0c0d12'; g.beginPath(); g.roundRect(X, Y, w, h, 44); g.fill(); g.shadowBlur = 0;
  g.strokeStyle = 'rgba(214,190,130,.7)'; g.lineWidth = 2; g.stroke();
  const x = X + 14, y = Y + 14, sw = w - 28, sh = h - 28;
  g.save(); g.beginPath(); g.roundRect(x, y, sw, sh, 32); g.clip();
  g.fillStyle = '#161a24'; g.fillRect(x, y, sw, sh);
  g.fillStyle = '#e8e4da'; g.font = '700 28px Figtree'; g.textAlign = 'left'; g.textBaseline = 'alphabetic'; g.fillText(CHAT.clock, x + 28, y + 44);
  // the header: back arrow, his avatar (red top, dark hair)
  g.fillStyle = '#22283a'; g.fillRect(x, y + 60, sw, 70);
  g.strokeStyle = '#c8c4ba'; g.lineWidth = 4; g.beginPath(); g.moveTo(x + 36, y + 80); g.lineTo(x + 24, y + 95); g.lineTo(x + 36, y + 110); g.stroke();
  g.fillStyle = '#3a4054'; g.beginPath(); g.arc(x + 82, y + 95, 24, 0, Math.PI * 2); g.fill();
  g.save(); g.beginPath(); g.arc(x + 82, y + 95, 24, 0, Math.PI * 2); g.clip();
  g.fillStyle = '#C41919'; g.beginPath(); g.ellipse(x + 82, y + 122, 20, 14, 0, 0, Math.PI * 2); g.fill();
  g.fillStyle = '#e0b08a'; g.beginPath(); g.arc(x + 82, y + 90, 10, 0, Math.PI * 2); g.fill();
  g.fillStyle = '#2a1e18'; g.beginPath(); g.arc(x + 82, y + 85, 10, Math.PI, 0); g.fill(); g.restore();
  for (let i = 0; i < 3; i++) { g.fillStyle = 'rgba(200,196,186,.35)'; g.fillRect(x + 118, y + 84 + i * 10, 110 - i * 30, 5); }
  // the day
  g.font = '600 26px Figtree'; const dw = g.measureText(CHAT.day).width + 32; g.fillStyle = '#2a3040'; g.beginPath(); g.roundRect(x + sw / 2 - dw / 2, y + 150, dw, 40, 20); g.fill();
  g.fillStyle = '#a8a6a0'; g.textAlign = 'center'; g.fillText(CHAT.day, x + sw / 2, y + 179);
  // Matteo's message (his own, on the right), then "Vu"
  g.font = '600 40px Figtree'; const L = wrapW(g, CHAT.msg, sw - 110), bw = Math.max(...L.map(l => g.measureText(l).width)) + 44, bh = 22 + L.length * 48, bx = x + sw - 18 - bw, by = y + 212;
  g.fillStyle = '#35577e'; g.beginPath(); g.roundRect(bx, by, bw, bh, 24); g.fill();
  g.fillStyle = '#f4f0e6'; g.textAlign = 'left'; L.forEach((l, i) => g.fillText(l, bx + 22, by + 50 + i * 48));
  g.fillStyle = '#9a988f'; g.font = '600 28px Figtree'; g.textAlign = 'right'; g.fillText(CHAT.seen, x + sw - 24, by + bh + 36);
  // the empty text field
  g.fillStyle = '#22283a'; g.beginPath(); g.roundRect(x + 18, y + sh - 74, sw - 36, 52, 26); g.fill();
  g.restore();
  return { by, bh, bx, bw, L };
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
  // Matteo's phone, close up (upper floor, the 24th)
  if (t >= CHAT_IN.a && t < CHAT_IN.b) {
    const al = Math.min(ss(seg(t, CHAT_IN.a, CHAT_IN.a + .2)), 1 - ss(seg(t, CHAT_IN.b - .3, CHAT_IN.b))), k = eo(seg(t, CHAT_IN.a, CHAT_IN.a + .35));
    g.save(); g.globalAlpha = al; g.translate(0, (1 - k) * 30); phone(g, PH.x, PH.y, H); g.restore();
  }
  // the Christmas Eve photo: the viewfinder over both tables, then the flash
  if (t >= FINDER.a && t < FINDER.b) { const a = Math.min(ss(seg(t, FINDER.a, FINDER.a + .2)), 1 - ss(seg(t, FINDER.b - .2, FINDER.b))); for (const R of VF) finder(g, R, t, a); }
  if (t >= T.flash && t < T.flash + .35) { g.save(); g.globalAlpha = .8 * (1 - seg(t, T.flash, T.flash + .35)); g.fillStyle = '#ffffff'; g.fillRect(0, 0, g.canvas.width, g.canvas.height); g.restore(); }
}
export const extraTexts = t => {
  const out = [];
  if (t >= T.lock && t < T.lockEnd) { out.push({ id: 'lock', text: LOCKED, x0: LOCK.x, y0: LOCK.y, x1: LOCK.x + LOCK.w, y1: LOCK.y + 66 }); out.push({ id: 'tm' + timer(t), text: timer(t), x0: LOCK.x, y0: LOCK.y + 66, x1: LOCK.x + LOCK.w, y1: LOCK.y + LOCK.h, pass: true }); }
  for (const B of BUB) if (t >= B.a && t < B.b) { const x0 = B.right ? B.right - 460 : Math.max(64, B.cx - 230); out.push({ id: B.id, text: B.text, x0, y0: B.y, x1: x0 + 460, y1: B.y + BUB_H }); }
  if (t >= CHAT_IN.a && t < CHAT_IN.b) {
    const { x, y, w } = PH;
    out.push({ id: 'clk', text: CHAT.clock, x0: x + 14, y0: y + 14, x1: x + 160, y1: y + 70 });
    out.push({ id: 'day', text: CHAT.day, x0: x + 100, y0: y + 160, x1: x + w - 100, y1: y + 210 });
    out.push({ id: 'msg', text: CHAT.msg, x0: x + 60, y0: y + 226, x1: x + w - 14, y1: y + 360 });
    out.push({ id: 'seen', text: CHAT.seen, x0: x + w - 120, y0: y + 360, x1: x + w - 14, y1: y + 420 });
  }
  return out;
};
