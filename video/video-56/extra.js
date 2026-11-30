// video-56 overlay extras: the WeLockIn lock card on the lower floor (padlock, "Verrouillé", the timer counting down),
// and the two reply letters: upstairs "Refusé" (with his line, 11.1), downstairs "Entretien" with a green tick (verdict).
import { T, EN } from './story.js';
import { seg, ss, eo } from '/core/lib.js';

export const LOCK = { x: 70, y: 1060, w: 400, h: 160 };
export const GRADES = [];
const SX = 810, SC = .9, LETTERS = [
  { y: 560, rot: -.04, ok: false, t: T.reply, title: EN ? 'Rejected' : 'Refusé' },
  { y: 1150, rot: .03, ok: true, t: T.verdict, title: EN ? 'Interview' : 'Entretien' },
];
const LOCKED = EN ? 'Locked' : 'Verrouillé';
const timer = t => { const s = Math.max(0, 7200 - Math.floor((t - T.lock) * 1)), h = Math.floor(s / 3600), m = Math.floor(s / 60) % 60, c = s % 60; return `${h}:${String(m).padStart(2, '0')}:${String(c).padStart(2, '0')}`; };

function padlock(g, x, y, s, col) {
  g.strokeStyle = col; g.lineWidth = s * .16; g.beginPath(); g.arc(x, y - s * .2, s * .32, Math.PI, 0); g.stroke();
  g.fillStyle = col; g.beginPath(); g.roundRect(x - s * .5, y - s * .2, s, s * .78, s * .12); g.fill();
  g.fillStyle = 'rgba(16,18,28,1)'; g.beginPath(); g.arc(x, y + s * .14, s * .1, 0, Math.PI * 2); g.fill(); g.fillRect(x - s * .04, y + s * .14, s * .08, s * .22);
}
export function extra(g, t, H, layer) {
  if (layer !== 'over') return;
  // the lock card (lower floor)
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
  // the two reply letters
  for (const L of LETTERS) {
    if (t < L.t || t >= T.end) continue;
    const a = Math.min(ss(seg(t, L.t, L.t + .2)), 1 - ss(seg(t, T.end - .3, T.end))), k = eo(seg(t, L.t, L.t + .35));
    g.save(); g.globalAlpha = a; g.translate(SX, L.y + (1 - k) * 30); g.rotate(L.rot); g.scale(SC, SC);
    g.shadowColor = 'rgba(0,0,0,.5)'; g.shadowBlur = 20; g.fillStyle = '#f2ecdc'; g.fillRect(-140, -115, 280, 230); g.shadowBlur = 0;
    g.fillStyle = '#2c3e6e'; g.fillRect(-140, -115, 280, 30);
    g.strokeStyle = 'rgba(80,90,120,.35)'; g.lineWidth = 2; for (let i = 0; i < 3; i++) { g.beginPath(); g.moveTo(-110, -60 + i * 22); g.lineTo(110 - i * 30, -60 + i * 22); g.stroke(); }
    if (L.ok) { g.strokeStyle = '#2a9450'; g.lineWidth = 12; g.lineCap = 'round'; g.beginPath(); g.moveTo(-34, 6); g.lineTo(-10, 28); g.lineTo(36, -16); g.stroke(); }
    else { g.strokeStyle = '#55555e'; g.lineWidth = 12; g.lineCap = 'round'; g.beginPath(); g.moveTo(-24, -14); g.lineTo(24, 30); g.moveTo(24, -14); g.lineTo(-24, 30); g.stroke(); }
    g.fillStyle = L.ok ? '#1e5a34' : '#3a3a42'; g.textAlign = 'center'; g.textBaseline = 'alphabetic';
    g.font = '800 46px Figtree'; g.fillText(L.title, 0, 92);
    g.restore();
  }
}
export const extraTexts = t => {
  const out = [];
  if (t >= T.lock && t < T.lockEnd) { out.push({ id: 'lock', text: LOCKED, x0: LOCK.x, y0: LOCK.y, x1: LOCK.x + LOCK.w, y1: LOCK.y + 80 }); out.push({ id: 'tm' + timer(t), text: timer(t), x0: LOCK.x, y0: LOCK.y + 80, x1: LOCK.x + LOCK.w, y1: LOCK.y + LOCK.h, pass: true }); }
  for (const L of LETTERS) if (t >= L.t && t < T.end) out.push({ id: 'lt' + L.y, text: L.title, x0: SX - 126, y0: L.y + 43, x1: SX + 126, y1: L.y + 94 });
  return out;
};
