// video-59 overlay extras: the WeLockIn lock card on the lower floor (padlock, "Verrouillé", the timer counting down),
// and the call cards: upstairs at 8 p.m. "Papa" rings and is declined (grey); downstairs at 10 p.m. he calls back, the
// call lasts (the duration runs); a month later, downstairs, his father is on a call again ("En appel").
import { T, EN } from './story.js';
import { seg, ss, eo } from '/core/lib.js';

export const LOCK = { x: 70, y: 1060, w: 400, h: 160 };
export const GRADES = [];
const SX = 820, SC = .85, LOCKED = EN ? 'Locked' : 'Verrouillé', DAD = EN ? 'Dad' : 'Papa', ONCALL = EN ? 'On a call' : 'En appel';
const mmss = s => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
const CALLS = [
  { y: 560, a: T.ring, b: 5.0, title: DAD, sub: t => '', declined: t => t >= T.decline },
  { y: 1150, a: T.back, b: T.dad, title: DAD, sub: t => mmss((t - T.back) / (T.dad - T.back) * 3540), declined: () => false },
  { y: 1150, a: 8.0, b: T.end, title: ONCALL, sub: t => mmss(1200 + (t - 8.0) / (T.end - 8.0) * 2400), declined: () => false },
];
const timer = t => { const s = Math.max(0, 7200 - Math.floor((t - T.lock) * 1)), h = Math.floor(s / 3600), m = Math.floor(s / 60) % 60, c = s % 60; return `${h}:${String(m).padStart(2, '0')}:${String(c).padStart(2, '0')}`; };

function padlock(g, x, y, s, col) {
  g.strokeStyle = col; g.lineWidth = s * .16; g.beginPath(); g.arc(x, y - s * .2, s * .32, Math.PI, 0); g.stroke();
  g.fillStyle = col; g.beginPath(); g.roundRect(x - s * .5, y - s * .2, s, s * .78, s * .12); g.fill();
  g.fillStyle = 'rgba(16,18,28,1)'; g.beginPath(); g.arc(x, y + s * .14, s * .1, 0, Math.PI * 2); g.fill(); g.fillRect(x - s * .04, y + s * .14, s * .08, s * .22);
}
function handset(g, x, y, s, col, rot) {   // a phone handset glyph
  g.save(); g.translate(x, y); g.rotate(rot); g.strokeStyle = col; g.lineWidth = s * .28; g.lineCap = 'round';
  g.beginPath(); g.arc(0, 0, s * .55, Math.PI * .8, Math.PI * 2.2); g.stroke(); g.restore();
}
export function extra(g, t, H, layer) {
  if (layer !== 'over') return;
  if (t >= T.lock && t < T.lockEnd) {
    const a = Math.min(ss(seg(t, T.lock, T.lock + .2)), 1 - ss(seg(t, T.lockEnd - .3, T.lockEnd))), dy = (1 - eo(seg(t, T.lock, T.lock + .3))) * 12, { x, y, w, h } = LOCK;
    g.save(); g.globalAlpha = a; g.translate(0, dy);
    g.fillStyle = 'rgba(16,18,28,.92)'; g.beginPath(); g.roundRect(x, y, w, h, 26); g.fill();
    g.strokeStyle = 'rgba(214,190,130,.75)'; g.lineWidth = 2; g.stroke();
    padlock(g, x + 78, y + h / 2, 70, H.CREAM);
    g.fillStyle = H.CREAM; g.textAlign = 'left'; g.textBaseline = 'alphabetic';
    g.font = '700 40px Figtree'; g.fillText(LOCKED, x + 145, y + 66);
    g.font = '800 56px Figtree'; g.fillText(timer(t), x + 145, y + 128);
    g.restore();
  }
  for (const C of CALLS) {
    if (t < C.a || t >= C.b) continue;
    const a = Math.min(ss(seg(t, C.a, C.a + .2)), 1 - ss(seg(t, C.b - .3, C.b))), k = eo(seg(t, C.a, C.a + .3)), off = C.declined(t);
    const ring = !off && C === CALLS[0] ? Math.sin(t * 28) * .04 : 0;
    g.save(); g.globalAlpha = a * (off ? .7 : 1); g.translate(SX, C.y + (1 - k) * 24); g.rotate(ring); g.scale(SC, SC);
    g.shadowColor = 'rgba(0,0,0,.5)'; g.shadowBlur = 20; g.fillStyle = 'rgba(16,18,28,.94)'; g.beginPath(); g.roundRect(-130, -80, 260, 160, 26); g.fill(); g.shadowBlur = 0;
    g.strokeStyle = 'rgba(214,190,130,.75)'; g.lineWidth = 2; g.stroke();
    const col = off ? '#6a6a72' : '#3aa060';
    g.fillStyle = col; g.beginPath(); g.arc(-72, 0, 38, 0, Math.PI * 2); g.fill();
    handset(g, -72, 2, 34, '#f2ecdc', off ? Math.PI * .75 : 0);
    g.fillStyle = off ? '#9a9aa2' : H.CREAM; g.textAlign = 'left'; g.textBaseline = 'alphabetic';
    g.font = '800 46px Figtree'; g.fillText(C.title, -20, -4);
    const sub = C.sub(t); if (sub) { g.font = '700 38px Figtree'; g.fillText(sub, -20, 46); }
    if (off) { g.strokeStyle = '#9a9aa2'; g.lineWidth = 5; g.beginPath(); g.moveTo(-24, -20); g.lineTo(110, -20); g.stroke(); }
    g.restore();
  }
}
export const extraTexts = t => {
  const out = [];
  if (t >= T.lock && t < T.lockEnd) { out.push({ id: 'lock', text: LOCKED, x0: LOCK.x, y0: LOCK.y, x1: LOCK.x + LOCK.w, y1: LOCK.y + 80 }); out.push({ id: 'tm' + timer(t), text: timer(t), x0: LOCK.x, y0: LOCK.y + 80, x1: LOCK.x + LOCK.w, y1: LOCK.y + LOCK.h, pass: true }); }
  CALLS.forEach((C, i) => {
    if (t < C.a || t >= C.b) return;
    out.push({ id: 'call' + i, text: C.title, x0: SX - 17, y0: C.y - 43, x1: SX + 111, y1: C.y });
    const sub = C.sub(t); if (sub) out.push({ id: 'dur' + i + sub, text: sub, x0: SX - 17, y0: C.y + 8, x1: SX + 111, y1: C.y + 48, pass: true });
  });
  return out;
};
