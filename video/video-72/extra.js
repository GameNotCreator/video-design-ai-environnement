// video-72 overlay extras: the WeLockIn lock card on the lower floor (padlock, "Verrouillé", the timer counting down)
// and, on exam day, his exam sheet on each floor: exercise 3's graph; upstairs it stays blank, downstairs he fills it
// line by line and boxes the answer.
import { T, EN } from './story.js';
import { seg, ss, eo, hash } from '/core/lib.js';

export const LOCK = { x: 60, y: 1118, w: 320, h: 140 };
export const GRADES = [];
const LOCKED = EN ? 'Locked' : 'Verrouillé', EX = EN ? 'Exercise 3' : 'Exercice 3';
const SHEETS = [{ id: 'up', x: 815, y: 600, full: false }, { id: 'down', x: 815, y: 1330, full: true }], SW = 250, SH = 200;
const timer = t => { const s = Math.max(0, 10800 - Math.floor((t - T.lock) * 1)), h = Math.floor(s / 3600), m = Math.floor(s / 60) % 60, c = s % 60; return `${h}:${String(m).padStart(2, '0')}:${String(c).padStart(2, '0')}`; };

function padlock(g, x, y, s, col) {
  g.strokeStyle = col; g.lineWidth = s * .16; g.beginPath(); g.arc(x, y - s * .2, s * .32, Math.PI, 0); g.stroke();
  g.fillStyle = col; g.beginPath(); g.roundRect(x - s * .5, y - s * .2, s, s * .78, s * .12); g.fill();
  g.fillStyle = 'rgba(16,18,28,1)'; g.beginPath(); g.arc(x, y + s * .14, s * .1, 0, Math.PI * 2); g.fill(); g.fillRect(x - s * .04, y + s * .14, s * .08, s * .22);
}
// one handwritten line, drawn up to fraction k
function scrawl(g, x0, y0, w, k, seed) {
  g.beginPath(); g.moveTo(x0, y0); const n = 24;
  for (let i = 1; i <= Math.floor(n * k); i++) { const x = x0 + w * i / n, y = y0 + Math.sin(i * 1.7 + seed) * 2.5 + (hash(i, seed) - .5) * 3; g.lineTo(x, y); }
  g.stroke();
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
  // the exam sheets
  if (t >= T.sheet && t < T.end) for (const S of SHEETS) {
    const a = Math.min(ss(seg(t, T.sheet, T.sheet + .2)), 1 - ss(seg(t, T.end - .3, T.end))), k = eo(seg(t, T.sheet, T.sheet + .35));
    g.save(); g.globalAlpha = a; g.translate(S.x, S.y + (1 - k) * 30); g.rotate(-.04);
    g.shadowColor = 'rgba(0,0,0,.45)'; g.shadowBlur = 18; g.fillStyle = '#f2ecdc'; g.fillRect(-SW / 2, -SH / 2, SW, SH); g.shadowBlur = 0;
    g.fillStyle = '#1e2a5a'; g.textAlign = 'left'; g.textBaseline = 'alphabetic'; g.font = '700 30px Figtree'; g.fillText(EX, -SW / 2 + 16, -SH / 2 + 40);
    // the graph, top right
    const gx = 62, gy = -SH / 2 + 26; g.strokeStyle = 'rgba(40,40,60,.8)'; g.lineWidth = 2;
    g.beginPath(); g.moveTo(gx - 40, gy + 34); g.lineTo(gx + 44, gy + 34); g.moveTo(gx, gy - 4); g.lineTo(gx, gy + 40); g.stroke();
    g.strokeStyle = '#2a4a9a'; g.lineWidth = 3; g.beginPath(); for (let i = 0; i <= 20; i++) { const x = -36 + i * 3.6, y = 30 - x * x * .02; i ? g.lineTo(gx + x, gy + y) : g.moveTo(gx + x, gy + y); } g.stroke();
    // the answer lines (downstairs only)
    if (S.full) {
      g.strokeStyle = '#1e2a5a'; g.lineWidth = 3; g.lineCap = 'round';
      const k2 = seg(t, T.write, T.done) * 5;
      for (let i = 0; i < 5; i++) { const kk = Math.max(0, Math.min(1, k2 - i)); if (kk > 0) scrawl(g, -SW / 2 + 18, -SH / 2 + 84 + i * 22, i === 4 ? 120 : 200 - (i % 2) * 30, kk, i * 3 + 1); }
      if (t >= T.done) { const b = ss(seg(t, T.done, T.done + .25)); g.globalAlpha = a * b; g.strokeStyle = '#2a7a4a'; g.lineWidth = 4; g.strokeRect(-SW / 2 + 10, -SH / 2 + 160, 140, 30); }
    }
    g.restore();
  }
}
export const extraTexts = t => {
  const out = [];
  if (t >= T.lock && t < T.lockEnd) { out.push({ id: 'lock', text: LOCKED, x0: LOCK.x, y0: LOCK.y, x1: LOCK.x + LOCK.w, y1: LOCK.y + 66 }); out.push({ id: 'tm' + timer(t), text: timer(t), x0: LOCK.x, y0: LOCK.y + 66, x1: LOCK.x + LOCK.w, y1: LOCK.y + LOCK.h, pass: true }); }
  if (t >= T.sheet && t < T.end) for (const S of SHEETS) out.push({ id: 'ex' + S.id, text: EX, x0: S.x - SW / 2, y0: S.y - SH / 2, x1: S.x + SW / 2, y1: S.y - SH / 2 + 50 });
  return out;
};
