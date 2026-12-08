// video-88 overlay extras: the WeLockIn lock card on the lower floor (padlock, "Verrouillé", the timer counting down),
// then on both floors the "Dans la neige" card (how many friends are out in the snow: 2 upstairs, 2 then 3 downstairs
// once he is out of the door); the speech bubbles (midnight: his answer; the yard: the fight, then the photo).
import { T, EN, REPLY, SNOW } from './story.js';
import { seg, ss, eo } from '/core/lib.js';

export const LOCK = { x: 60, y: 1330, w: 300, h: 136 };
const LOCKED = EN ? 'Locked' : 'Verrouillé';
// the card: the same place as the lock card, on each floor (upstairs = 622 px higher)
const CC = [{ x: 60, y: 708 }, { x: 60, y: 1330 }], CW = 330, CH = 136, CA = T.lockEnd + .05, CB = T.next - .1;
const pract = (f, t) => f === 1 && t >= T.out ? 3 : 2;
const bumpAt = (f, t) => f === 1 && t >= T.out ? T.out : -9;
// speech bubbles (screen px): above the speaker's head (cx = centred on x, right = right edge), the tail pointing at them
const BUB = [
  { id: 'rep', a: T.rep, b: T.repEnd, text: REPLY.up, cx: 740, y: 352, tx: 760, ty: 478 },
  { id: 'down', a: T.rep, b: T.repEnd, text: REPLY.down, cx: 620, y: 940, tx: 630, ty: 1060 },
  { id: 'um', a: T.um, b: T.umEnd, text: REPLY.um, cx: 380, y: 352, tx: 370, ty: 478 },
  { id: 'res', a: T.um, b: T.umEnd, text: REPLY.res, cx: 740, y: 940, tx: 770, ty: 1060 },
  { id: 'fail', a: T.verdict, b: T.verdictEnd, text: REPLY.fail, cx: 560, y: 352, tx: 600, ty: 478 },
  { id: 'pass', a: T.verdict, b: T.verdictEnd, text: REPLY.pass, cx: 560, y: 940, tx: 600, ty: 1060 },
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
// a snowflake: three crossed strokes, a small V at the end of each arm
function flake(g, x, y, s, col) {
  g.strokeStyle = col; g.lineWidth = s * .09; g.lineCap = 'round';
  for (let k = 0; k < 6; k++) {
    const a = k * Math.PI / 3, c = Math.cos(a), sn = Math.sin(a), r = s * .46;
    g.beginPath(); g.moveTo(x, y); g.lineTo(x + c * r, y + sn * r); g.stroke();
    for (const d of [-.6, .6]) { const b = a + d, m = r * .58; g.beginPath(); g.moveTo(x + c * m, y + sn * m); g.lineTo(x + c * m + Math.cos(b) * r * .3, y + sn * m + Math.sin(b) * r * .3); g.stroke(); }
  }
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
  if (t >= CA && t < CB) {
    const a = Math.min(ss(seg(t, CA, CA + .2)), 1 - ss(seg(t, CB - .3, CB))), dy = (1 - eo(seg(t, CA, CA + .3))) * 12;
    CC.forEach((C, f) => {
      const k = pract(f, t), bump = 1 - eo(seg(t, bumpAt(f, t), bumpAt(f, t) + .3));
      g.save(); card(g, C.x, C.y, CW, CH, a, dy);
      flake(g, C.x + 58, C.y + CH / 2, 64, H.CREAM);
      g.fillStyle = H.CREAM; g.textAlign = 'left'; g.textBaseline = 'alphabetic';
      g.font = '700 34px Figtree'; g.fillText(SNOW.name, C.x + 108, C.y + 56);
      g.fillStyle = bump > .02 ? '#f0d690' : H.CREAM; g.font = `800 ${Math.round(48 * (1 + .1 * bump))}px Figtree`; g.fillText(SNOW.n(k), C.x + 108, C.y + 112);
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
  if (t >= CA && t < CB) CC.forEach((C, f) => {
    out.push({ id: 'hd' + f, text: SNOW.name, x0: C.x, y0: C.y, x1: C.x + CW, y1: C.y + 66 });
    out.push({ id: 'n' + f + '-' + pract(f, t), text: SNOW.n(pract(f, t)), x0: C.x, y0: C.y + 66, x1: C.x + CW, y1: C.y + CH, pass: f === 1 });
  });
  for (const B of BUB) if (t >= B.a && t < B.b) { const x0 = B.right ? B.right - 520 : Math.max(64, Math.min(420, B.cx - 260)); out.push({ id: B.id, text: B.text, x0, y0: B.y, x1: x0 + 520, y1: B.y + BUB_H }); }
  return out;
};
