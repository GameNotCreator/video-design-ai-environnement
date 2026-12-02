// video-66 overlay extras: the lock card on the lower floor, which holds through every attempt: he taps (the card
// shakes), he restarts the phone (the card goes dark, a restart arrow turns, the card comes back still locked), he
// tries to delete the app (a bin appears, the card shakes, the bin goes). The timer counts down from 6:00:00.
import { T, EN } from './story.js';
import { seg, ss, eo } from '/core/lib.js';

export const LOCK = { x: 540, y: 1025, w: 400, h: 160 };
const LOCKED = EN ? 'Locked' : 'Verrouillé';
const timer = t => { const s = Math.max(0, 21600 - Math.floor((t - T.lock) * 1)), h = Math.floor(s / 3600), m = Math.floor(s / 60) % 60, c = s % 60; return `${h}:${String(m).padStart(2, '0')}:${String(c).padStart(2, '0')}`; };
const off = t => t >= T.restart && t < T.boot;
const shake = t => { let d = 0; for (const a of [T.tap, T.deny]) { const k = seg(t, a, a + .4); if (k > 0 && k < 1) d += Math.sin(k * Math.PI * 7) * 14 * (1 - k); } return d; };

function padlock(g, x, y, s, col) {
  g.strokeStyle = col; g.lineWidth = s * .16; g.beginPath(); g.arc(x, y - s * .2, s * .32, Math.PI, 0); g.stroke();
  g.fillStyle = col; g.beginPath(); g.roundRect(x - s * .5, y - s * .2, s, s * .78, s * .12); g.fill();
  g.fillStyle = 'rgba(16,18,28,1)'; g.beginPath(); g.arc(x, y + s * .14, s * .1, 0, Math.PI * 2); g.fill(); g.fillRect(x - s * .04, y + s * .14, s * .08, s * .22);
}
function restartIcon(g, x, y, r, a, col) {
  g.strokeStyle = col; g.lineWidth = r * .22; g.lineCap = 'round';
  g.beginPath(); g.arc(x, y, r, a, a + Math.PI * 1.6); g.stroke();
  const e = a + Math.PI * 1.6, hx = x + Math.cos(e) * r, hy = y + Math.sin(e) * r, tx = -Math.sin(e), ty = Math.cos(e);
  g.fillStyle = col; g.beginPath(); g.moveTo(hx + tx * r * .45, hy + ty * r * .45); g.lineTo(hx - Math.cos(e) * r * .38, hy - Math.sin(e) * r * .38); g.lineTo(hx + Math.cos(e) * r * .38, hy + Math.sin(e) * r * .38); g.closePath(); g.fill();
}
function bin(g, x, y, s, col) {
  g.fillStyle = col; g.strokeStyle = col; g.lineWidth = s * .08;
  g.fillRect(x - s * .45, y - s * .52, s * .9, s * .1); g.fillRect(x - s * .15, y - s * .64, s * .3, s * .12);
  g.beginPath(); g.moveTo(x - s * .38, y - s * .38); g.lineTo(x - s * .3, y + s * .5); g.lineTo(x + s * .3, y + s * .5); g.lineTo(x + s * .38, y - s * .38); g.closePath(); g.stroke();
  for (const dx of [-.14, 0, .14]) { g.beginPath(); g.moveTo(x + dx * s, y - s * .26); g.lineTo(x + dx * s, y + s * .38); g.stroke(); }
}
export function extra(g, t, H, layer) {
  if (layer !== 'over' || t < T.lock || t >= T.lockEnd) return;
  const a = Math.min(ss(seg(t, T.lock, T.lock + .2)), 1 - ss(seg(t, T.lockEnd - .3, T.lockEnd))), dy = (1 - eo(seg(t, T.lock, T.lock + .3))) * 12, { x, y, w, h } = LOCK;
  g.save(); g.globalAlpha = a; g.translate(shake(t), dy);
  g.fillStyle = 'rgba(16,18,28,.92)'; g.beginPath(); g.roundRect(x, y, w, h, 26); g.fill();
  g.strokeStyle = 'rgba(214,190,130,.75)'; g.lineWidth = 2; g.stroke();
  if (off(t)) {   // the phone restarts: the card goes dark, a restart arrow turns
    const k = seg(t, T.restart, T.boot);
    g.fillStyle = 'rgba(0,0,0,.6)'; g.beginPath(); g.roundRect(x, y, w, h, 26); g.fill();
    restartIcon(g, x + w / 2, y + h / 2, 42, k * Math.PI * 4, H.CREAM);
  } else {
    padlock(g, x + 78, y + h / 2, 70, H.CREAM);
    g.fillStyle = H.CREAM; g.textAlign = 'left'; g.textBaseline = 'alphabetic';
    g.font = '700 40px Figtree'; g.fillText(LOCKED, x + 145, y + 66);
    g.font = '800 56px Figtree'; g.fillText(timer(t), x + 145, y + 128);
    if (t >= T.trash && t < T.deny + .5) {   // he tries to delete the app: a bin beside the card, it shakes, it goes
      const b = Math.min(ss(seg(t, T.trash, T.trash + .15)), 1 - ss(seg(t, T.deny + .2, T.deny + .5)));
      g.globalAlpha = a * b; g.fillStyle = 'rgba(16,18,28,.92)'; g.beginPath(); g.arc(x - 56, y + h / 2, 44, 0, Math.PI * 2); g.fill();
      g.strokeStyle = 'rgba(214,190,130,.75)'; g.lineWidth = 2; g.stroke(); bin(g, x - 56, y + h / 2 + 4, 50, H.CREAM);
    }
  }
  g.restore();
}
export const extraTexts = t => {
  const out = [];
  if (t >= T.lock && t < T.lockEnd && !off(t)) { out.push({ id: 'lock', text: LOCKED, x0: LOCK.x, y0: LOCK.y, x1: LOCK.x + LOCK.w, y1: LOCK.y + 80 }); out.push({ id: 'tm' + timer(t), text: timer(t), x0: LOCK.x, y0: LOCK.y + 80, x1: LOCK.x + LOCK.w, y1: LOCK.y + LOCK.h, pass: true }); }
  return out;
};
