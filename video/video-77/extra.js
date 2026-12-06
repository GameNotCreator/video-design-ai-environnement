// video-77 overlay extras: the WeLockIn lock card on the lower floor (padlock, "Verrouillé", the timer counting down);
// the card for the teacher on the lower floor, close up, while he signs it ("Merci !", the class's signatures, his own
// written stroke by stroke); for the class photo, a camera flash on each floor and the photo's white frame: upstairs
// it frames the class and the teacher, and he is left outside it on his phone; downstairs he is in it.
import { T, EN, CARD_IN, PHOTO } from './story.js';
import { seg, ss, eo, hash } from '/core/lib.js';

export const LOCK = { x: 640, y: 1118, w: 300, h: 136 };
export const GRADES = [];
const LOCKED = EN ? 'Locked' : 'Verrouillé', THANKS = EN ? 'Thank you!' : 'Merci !';
const CARD = { x: 790, y: 1240, w: 290, h: 200 };
// the photo frames, per floor (screen px): upstairs the line-up only, downstairs the line-up with him
const FRAMES = [{ up: true, x0: 40, y0: 420, x1: 530, y1: 860 }, { up: false, x0: 40, y0: 1118, x1: 610, y1: 1560 }];
const INK = '#1e2a5a';
const timer = t => { const s = Math.max(0, 10800 - Math.floor((t - T.lock) * 1)), h = Math.floor(s / 3600), m = Math.floor(s / 60) % 60, c = s % 60; return `${h}:${String(m).padStart(2, '0')}:${String(c).padStart(2, '0')}`; };

function padlock(g, x, y, s, col) {
  g.strokeStyle = col; g.lineWidth = s * .16; g.beginPath(); g.arc(x, y - s * .2, s * .32, Math.PI, 0); g.stroke();
  g.fillStyle = col; g.beginPath(); g.roundRect(x - s * .5, y - s * .2, s, s * .78, s * .12); g.fill();
  g.fillStyle = 'rgba(16,18,28,1)'; g.beginPath(); g.arc(x, y + s * .14, s * .1, 0, Math.PI * 2); g.fill(); g.fillRect(x - s * .04, y + s * .14, s * .08, s * .22);
}
// a signature: a looping scrawl, drawn up to fraction k
function sig(g, x0, y0, w, k, seed) {
  g.beginPath(); g.moveTo(x0, y0); const n = 30;
  for (let i = 1; i <= Math.floor(n * k); i++) { const q = i / n, x = x0 + w * q + Math.sin(i * 1.3 + seed) * 6, y = y0 + Math.sin(i * .9 + seed * 2) * 9 * (1 - q * .5) + (hash(i, seed) - .5) * 3; g.lineTo(x, y); }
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
  // the card for the teacher, close up (lower floor), while he signs it
  if (t >= CARD_IN.a && t < CARD_IN.b) {
    const al = Math.min(ss(seg(t, CARD_IN.a, CARD_IN.a + .2)), 1 - ss(seg(t, CARD_IN.b - .3, CARD_IN.b))), k = eo(seg(t, CARD_IN.a, CARD_IN.a + .35)), C = CARD;
    g.save(); g.globalAlpha = al; g.translate(C.x, C.y + (1 - k) * 30); g.rotate(-.04);
    g.shadowColor = 'rgba(0,0,0,.5)'; g.shadowBlur = 20; g.fillStyle = '#f4eedf'; g.fillRect(-C.w / 2, -C.h / 2, C.w, C.h); g.shadowBlur = 0;
    g.strokeStyle = 'rgba(150,120,70,.6)'; g.lineWidth = 3; g.strokeRect(-C.w / 2 + 10, -C.h / 2 + 10, C.w - 20, C.h - 20);
    g.fillStyle = '#7a6436'; g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.font = '700 38px Cinzel'; g.fillText(THANKS, 0, -C.h / 2 + 56);
    // the class's signatures, then his, written stroke by stroke
    g.lineCap = 'round'; g.lineJoin = 'round';
    g.strokeStyle = 'rgba(60,60,70,.75)'; g.lineWidth = 2.5;
    for (const [sx, sy, sw, s] of [[-118, -10, 70, 1], [-20, -22, 80, 2], [62, 0, 62, 3], [-100, 40, 60, 4], [40, 50, 74, 5]]) sig(g, sx, sy, sw, 1, s);
    g.strokeStyle = INK; g.lineWidth = 3.5; sig(g, -40, 78, 96, seg(t, CARD_IN.pen[0], CARD_IN.pen[1]), 9);
    g.restore();
  }
  // the class photo: a flash on each floor, then the photo's frame
  if (t >= PHOTO.a - .02 && t < PHOTO.b) for (const F of FRAMES) {
    const fl = 1 - ss(seg(t, PHOTO.a, PHOTO.a + .45)), fr = Math.min(ss(seg(t, PHOTO.a + .1, PHOTO.a + .4)), 1 - ss(seg(t, PHOTO.b - .3, PHOTO.b)));
    g.save();
    if (fl > 0) { g.globalAlpha = fl * .85; g.fillStyle = '#fffaf0'; g.fillRect(F.x0, F.y0, F.x1 - F.x0, F.y1 - F.y0); }
    if (fr > 0) {
      g.globalAlpha = fr; const b = 14;
      g.fillStyle = 'rgba(8,8,12,.38)';   // what the photo leaves out goes a little darker (inside this floor only)
      const fy0 = F.up ? 313 : 1013, fy1 = F.up ? 935 : 1635; g.beginPath(); g.rect(0, fy0, 1080, fy1 - fy0); g.rect(F.x1, F.y0, F.x0 - F.x1, F.y1 - F.y0); g.fill('evenodd');
      g.shadowColor = 'rgba(0,0,0,.45)'; g.shadowBlur = 14; g.strokeStyle = '#f6f1e4'; g.lineWidth = b; g.strokeRect(F.x0, F.y0, F.x1 - F.x0, F.y1 - F.y0);
    }
    g.restore();
  }
}
export const extraTexts = t => {
  const out = [];
  if (t >= T.lock && t < T.lockEnd) { out.push({ id: 'lock', text: LOCKED, x0: LOCK.x, y0: LOCK.y, x1: LOCK.x + LOCK.w, y1: LOCK.y + 66 }); out.push({ id: 'tm' + timer(t), text: timer(t), x0: LOCK.x, y0: LOCK.y + 66, x1: LOCK.x + LOCK.w, y1: LOCK.y + LOCK.h, pass: true }); }
  if (t >= CARD_IN.a && t < CARD_IN.b) out.push({ id: 'thanks', text: THANKS, x0: CARD.x - CARD.w / 2, y0: CARD.y - CARD.h / 2, x1: CARD.x + CARD.w / 2, y1: CARD.y - CARD.h / 2 + 70 });
  return out;
};
