// video-84 overlay extras: the WeLockIn lock card on the lower floor (padlock, "Verrouillé", the timer counting down),
// then on both floors the document card (his thesis, the page he is on: 1 upstairs all spring, up to 64 downstairs);
// the speech bubbles (March: his answers to his mother; June: his first words, then the jury president's verdict).
import { T, EN, REPLY, DOC } from './story.js';
import { seg, ss, eo } from '/core/lib.js';

export const LOCK = { x: 60, y: 1330, w: 300, h: 136 };
const LOCKED = EN ? 'Locked' : 'Verrouillé';
// the document card: the same place as the lock card, on each floor (upstairs = 622 px higher)
const DOCC = [{ x: 60, y: 708 }, { x: 60, y: 1330 }], DOC_W = 300, DOC_H = 136, DOC_A = T.lockEnd + .05, DOC_B = T.next - .1;
const page = (f, t) => f === 0 ? 1 : Math.max(1, Math.round(1 + (DOC.max - 1) * ss(seg(t, T.type, T.pages))));
// speech bubbles (screen px): above the speaker's head (cx = centred on x, right = right edge), the tail pointing at them
const BUB = [
  { id: 'rep', a: T.rep, b: T.repEnd, text: REPLY.up, cx: 555, y: 352, tx: 560, ty: 478 },
  { id: 'down', a: T.rep, b: T.repEnd, text: REPLY.down, cx: 555, y: 996, tx: 560, ty: 1100 },
  { id: 'um', a: T.um, b: T.umEnd, text: REPLY.um, cx: 524, y: 352, tx: 530, ty: 440 },
  { id: 'res', a: T.um, b: T.umEnd, text: REPLY.res, cx: 524, y: 996, tx: 530, ty: 1060 },
  { id: 'fail', a: T.verdict, b: T.verdictEnd, text: REPLY.fail, right: 940, y: 352, tx: 891, ty: 470 },
  { id: 'pass', a: T.verdict, b: T.verdictEnd, text: REPLY.pass, right: 940, y: 996, tx: 891, ty: 1095 },
];
const BUB_H = 104, BUB_FONT = 'italic 500 60px "EB Garamond"';
const timer = t => { const s = Math.max(0, 7200 - Math.floor((t - T.lock) * 1)), h = Math.floor(s / 3600), m = Math.floor(s / 60) % 60, c = s % 60; return `${h}:${String(m).padStart(2, '0')}:${String(c).padStart(2, '0')}`; };
const bubW = (g, t) => { g.font = BUB_FONT; return Math.ceil(g.measureText(t).width) + 64; };
const bubX = (g, B) => B.right ? B.right - bubW(g, B.text) : B.cx ? Math.max(64, Math.min(940 - bubW(g, B.text), B.cx - bubW(g, B.text) / 2)) : B.x;

function padlock(g, x, y, s, col) {
  g.strokeStyle = col; g.lineWidth = s * .16; g.beginPath(); g.arc(x, y - s * .2, s * .32, Math.PI, 0); g.stroke();
  g.fillStyle = col; g.beginPath(); g.roundRect(x - s * .5, y - s * .2, s, s * .78, s * .12); g.fill();
  g.fillStyle = 'rgba(16,18,28,1)'; g.beginPath(); g.arc(x, y + s * .14, s * .1, 0, Math.PI * 2); g.fill(); g.fillRect(x - s * .04, y + s * .14, s * .08, s * .22);
}
// a sheet of paper with a folded corner and three lines (the document icon)
function sheet(g, x, y, s, col) {
  g.fillStyle = col; g.beginPath(); g.moveTo(x - s * .38, y - s * .5); g.lineTo(x + s * .14, y - s * .5); g.lineTo(x + s * .38, y - s * .26); g.lineTo(x + s * .38, y + s * .5); g.lineTo(x - s * .38, y + s * .5); g.closePath(); g.fill();
  g.fillStyle = 'rgba(16,18,28,1)'; for (let i = 0; i < 3; i++) g.fillRect(x - s * .24, y - s * .1 + i * s * .18, s * (i === 2 ? .3 : .48), s * .07);
}
function frame(g, x, y, w, h, r) {
  g.shadowColor = 'rgba(0,0,0,.45)'; g.shadowBlur = 18; g.fillStyle = 'rgba(16,18,28,.93)'; g.beginPath(); g.roundRect(x, y, w, h, r); g.fill(); g.shadowBlur = 0;
  g.strokeStyle = 'rgba(214,190,130,.7)'; g.lineWidth = 2; g.stroke();
}
function card(g, x, y, w, h, a, dy) {
  g.globalAlpha = a; g.translate(0, dy);
  g.fillStyle = 'rgba(16,18,28,.92)'; g.beginPath(); g.roundRect(x, y, w, h, 26); g.fill();
  g.strokeStyle = 'rgba(214,190,130,.75)'; g.lineWidth = 2; g.stroke();
}

export function extra(g, t, H, layer) {
  if (layer !== 'over') return;
  if (t >= T.lock && t < T.lockEnd) {
    const a = Math.min(ss(seg(t, T.lock, T.lock + .2)), 1 - ss(seg(t, T.lockEnd - .3, T.lockEnd))), dy = (1 - eo(seg(t, T.lock, T.lock + .3))) * 12, { x, y, w, h } = LOCK;
    g.save(); card(g, x, y, w, h, a, dy);
    padlock(g, x + 58, y + h / 2, 56, H.CREAM);
    g.fillStyle = H.CREAM; g.textAlign = 'left'; g.textBaseline = 'alphabetic';
    g.font = '700 34px Figtree'; g.fillText(LOCKED, x + 108, y + 56);
    g.font = '800 48px Figtree'; g.fillText(timer(t), x + 108, y + 112);
    g.restore();
  }
  if (t >= DOC_A && t < DOC_B) {
    const a = Math.min(ss(seg(t, DOC_A, DOC_A + .2)), 1 - ss(seg(t, DOC_B - .3, DOC_B))), dy = (1 - eo(seg(t, DOC_A, DOC_A + .3))) * 12;
    DOCC.forEach((C, f) => {
      g.save(); card(g, C.x, C.y, DOC_W, DOC_H, a, dy);
      sheet(g, C.x + 58, C.y + DOC_H / 2, 62, H.CREAM);
      g.fillStyle = H.CREAM; g.textAlign = 'left'; g.textBaseline = 'alphabetic';
      g.font = '700 34px Figtree'; g.fillText(DOC.name, C.x + 108, C.y + 56);
      g.font = '800 48px Figtree'; g.fillText(`${DOC.page} ${page(f, t)}`, C.x + 108, C.y + 112);
      g.restore();
    });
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
}
export const extraTexts = t => {
  const out = [];
  if (t >= T.lock && t < T.lockEnd) { out.push({ id: 'lock', text: LOCKED, x0: LOCK.x, y0: LOCK.y, x1: LOCK.x + LOCK.w, y1: LOCK.y + 66 }); out.push({ id: 'tm' + timer(t), text: timer(t), x0: LOCK.x, y0: LOCK.y + 66, x1: LOCK.x + LOCK.w, y1: LOCK.y + LOCK.h, pass: true }); }
  if (t >= DOC_A && t < DOC_B) DOCC.forEach((C, f) => {
    out.push({ id: 'doc' + f, text: DOC.name, x0: C.x, y0: C.y, x1: C.x + DOC_W, y1: C.y + 66 });
    out.push({ id: 'pg' + f + '-' + page(f, t), text: `${DOC.page} ${page(f, t)}`, x0: C.x, y0: C.y + 66, x1: C.x + DOC_W, y1: C.y + DOC_H, pass: f === 1 });
  });
  for (const B of BUB) if (t >= B.a && t < B.b) { const x0 = B.right ? B.right - 520 : Math.max(64, B.cx - 260); out.push({ id: B.id, text: B.text, x0, y0: B.y, x1: x0 + 520, y1: B.y + BUB_H }); }
  return out;
};
