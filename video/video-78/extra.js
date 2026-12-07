// video-78 overlay extras: the WeLockIn lock card on the lower floor (padlock, "Verrouillé", the timer counting down);
// the recipe he writes down while his mother talks, close up (lower floor: "Gratin de maman", the lines written stroke
// by stroke); a month later, the phone's camera flash when he takes the photo of the table (lower floor), and his
// mother's text on each floor: upstairs "Et le gratin ?" under her unsmiling picture; downstairs the photo he sent and
// her answer, "Ma recette !", under her smiling picture.
import { T, EN, NOTE_IN, TEXT_IN } from './story.js';
import { seg, ss, eo, hash } from '/core/lib.js';

export const LOCK = { x: 640, y: 1118, w: 300, h: 136 };
export const GRADES = [];
const LOCKED = EN ? 'Locked' : 'Verrouillé', RECIPE = EN ? 'Mom\'s gratin' : 'Gratin de maman', MUM = EN ? 'Mom' : 'Maman';
const ASK = EN ? 'And the gratin?' : 'Et le gratin ?', MINE = EN ? 'My recipe!' : 'Ma recette !';
const NOTE = { x: 792, y: 1240, w: 286, h: 210 };
// her text, per floor (screen px): to the right, above the heads
const CARDS = [{ up: true, x: 470, y: 380, w: 460, h: 170 }, { up: false, x: 470, y: 972, w: 460, h: 170 }];
const INK = '#1e2a5a';
const timer = t => { const s = Math.max(0, 10800 - Math.floor((t - T.lock) * 1)), h = Math.floor(s / 3600), m = Math.floor(s / 60) % 60, c = s % 60; return `${h}:${String(m).padStart(2, '0')}:${String(c).padStart(2, '0')}`; };

function padlock(g, x, y, s, col) {
  g.strokeStyle = col; g.lineWidth = s * .16; g.beginPath(); g.arc(x, y - s * .2, s * .32, Math.PI, 0); g.stroke();
  g.fillStyle = col; g.beginPath(); g.roundRect(x - s * .5, y - s * .2, s, s * .78, s * .12); g.fill();
  g.fillStyle = 'rgba(16,18,28,1)'; g.beginPath(); g.arc(x, y + s * .14, s * .1, 0, Math.PI * 2); g.fill(); g.fillRect(x - s * .04, y + s * .14, s * .08, s * .22);
}
// a handwritten line: a wavy scrawl, drawn up to fraction k
function scrawl(g, x0, y0, w, k, seed) {
  g.beginPath(); g.moveTo(x0, y0); const n = 34;
  for (let i = 1; i <= Math.floor(n * k); i++) { const q = i / n, x = x0 + w * q, y = y0 + Math.sin(i * 1.9 + seed) * 5 + (hash(i, seed) - .5) * 4; g.lineTo(x, y); }
  g.stroke();
}
// her picture: a round portrait, brown hair in a bun, smiling or not
function avatar(g, x, y, r, smile) {
  g.save(); g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.clip();
  g.fillStyle = '#5a7a8a'; g.fillRect(x - r, y - r, r * 2, r * 2);
  g.fillStyle = '#3a271c'; g.beginPath(); g.arc(x, y - r * .12, r * .62, 0, Math.PI * 2); g.fill(); g.beginPath(); g.arc(x, y - r * .78, r * .26, 0, Math.PI * 2); g.fill();
  g.fillStyle = '#e8b493'; g.beginPath(); g.ellipse(x, y + r * .02, r * .46, r * .52, 0, 0, Math.PI * 2); g.fill();
  g.fillStyle = '#2c3754'; g.beginPath(); g.ellipse(x, y + r * 1.05, r * .8, r * .5, 0, 0, Math.PI * 2); g.fill();
  g.fillStyle = '#1f1619'; for (const dx of [-.17, .17]) { g.beginPath(); g.arc(x + dx * r, y - r * .04, r * .06, 0, Math.PI * 2); g.fill(); }
  g.strokeStyle = '#8a3a30'; g.lineWidth = r * .07; g.lineCap = 'round'; g.beginPath();
  if (smile) g.arc(x, y + r * .1, r * .2, .15 * Math.PI, .85 * Math.PI); else { g.moveTo(x - r * .14, y + r * .26); g.lineTo(x + r * .14, y + r * .26); }
  g.stroke(); g.restore();
}
// the photo he sent: the table seen from his side, the gratin, two friends smiling (tiny pixel picture)
function photo(g, x, y, w, h) {
  g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip(); g.fillStyle = '#4a5260'; g.fillRect(x, y, w, h);
  g.fillStyle = '#fff2dc'; g.globalAlpha = .25; g.beginPath(); g.arc(x + w * .5, y + h * .1, w * .35, 0, Math.PI * 2); g.fill(); g.globalAlpha = 1;
  for (const [cx, top, hair] of [[.3, '#266270', '#3a271c'], [.72, '#9a7a28', '#1f1619']]) {
    g.fillStyle = top; g.fillRect(x + w * (cx - .13), y + h * .5, w * .26, h * .3);
    g.fillStyle = '#e8b493'; g.beginPath(); g.arc(x + w * cx, y + h * .4, w * .1, 0, Math.PI * 2); g.fill();
    g.fillStyle = hair; g.beginPath(); g.arc(x + w * cx, y + h * .4, w * .1, Math.PI, 2 * Math.PI); g.fill();
    g.fillStyle = '#1f1619'; for (const d of [-.035, .035]) g.fillRect(x + w * (cx + d) - 1.5, y + h * .41, 3, 3);
    g.strokeStyle = '#6a3a30'; g.lineWidth = 2; g.beginPath(); g.arc(x + w * cx, y + h * .44, w * .035, .1 * Math.PI, .9 * Math.PI); g.stroke();
  }
  g.fillStyle = '#62462e'; g.fillRect(x, y + h * .72, w, h * .28);
  g.fillStyle = '#e8dcc4'; g.fillRect(x + w * .3, y + h * .7, w * .4, h * .16); g.fillStyle = '#d6a24a'; g.fillRect(x + w * .33, y + h * .71, w * .34, h * .08);
  g.restore();
}
function heart(g, x, y, s, col) { g.fillStyle = col; g.beginPath(); g.moveTo(x, y + s * .35); g.bezierCurveTo(x - s * .9, y - s * .3, x - s * .3, y - s * .9, x, y - s * .35); g.bezierCurveTo(x + s * .3, y - s * .9, x + s * .9, y - s * .3, x, y + s * .35); g.fill(); }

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
  // the recipe, close up (lower floor), written while she talks
  if (t >= NOTE_IN.a && t < NOTE_IN.b) {
    const al = Math.min(ss(seg(t, NOTE_IN.a, NOTE_IN.a + .2)), 1 - ss(seg(t, NOTE_IN.b - .3, NOTE_IN.b))), k = eo(seg(t, NOTE_IN.a, NOTE_IN.a + .35)), C = NOTE;
    g.save(); g.globalAlpha = al; g.translate(C.x, C.y + (1 - k) * 30); g.rotate(.035);
    g.shadowColor = 'rgba(0,0,0,.5)'; g.shadowBlur = 20; g.fillStyle = '#f4eedf'; g.fillRect(-C.w / 2, -C.h / 2, C.w, C.h); g.shadowBlur = 0;
    g.strokeStyle = 'rgba(120,150,190,.45)'; g.lineWidth = 2; for (let i = 0; i < 4; i++) { const ly = -C.h / 2 + 88 + i * 30; g.beginPath(); g.moveTo(-C.w / 2 + 14, ly); g.lineTo(C.w / 2 - 14, ly); g.stroke(); }
    g.strokeStyle = 'rgba(190,90,80,.5)'; g.beginPath(); g.moveTo(-C.w / 2 + 34, -C.h / 2 + 8); g.lineTo(-C.w / 2 + 34, C.h / 2 - 8); g.stroke();
    g.fillStyle = INK; g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.font = 'italic 500 36px "EB Garamond"'; g.fillText(RECIPE, 14, -C.h / 2 + 58);
    g.lineCap = 'round'; g.lineJoin = 'round'; g.strokeStyle = INK; g.lineWidth = 3;
    const n = 4, u = seg(t, NOTE_IN.pen[0], NOTE_IN.pen[1]) * n;
    for (let i = 0; i < n; i++) scrawl(g, -C.w / 2 + 44, -C.h / 2 + 82 + i * 30, [170, 140, 185, 120][i], Math.max(0, Math.min(1, u - i)), i + 2);
    g.restore();
  }
  // the photo: the phone's flash on the lower floor
  if (t >= T.photo - .02 && t < T.photo + .45) { g.save(); g.globalAlpha = (1 - ss(seg(t, T.photo, T.photo + .45))) * .5; g.fillStyle = '#fffaf0'; g.fillRect(0, 1013, 1080, 622); g.restore(); }
  // her text, on each floor
  if (t >= TEXT_IN.a && t < TEXT_IN.b) for (const C of CARDS) {
    const a0 = C.up ? TEXT_IN.a : T.reply - .05, al = Math.min(ss(seg(t, a0, a0 + .2)), 1 - ss(seg(t, TEXT_IN.b - .3, TEXT_IN.b))), dy = (1 - eo(seg(t, a0, a0 + .3))) * 16;
    if (al <= 0) continue;
    g.save(); g.globalAlpha = al; g.translate(0, dy);
    g.shadowColor = 'rgba(0,0,0,.45)'; g.shadowBlur = 18; g.fillStyle = 'rgba(16,18,28,.93)'; g.beginPath(); g.roundRect(C.x, C.y, C.w, C.h, 28); g.fill(); g.shadowBlur = 0;
    g.strokeStyle = 'rgba(214,190,130,.7)'; g.lineWidth = 2; g.stroke();
    avatar(g, C.x + 52, C.y + 50, 32, !C.up);
    g.fillStyle = H.CREAM; g.textAlign = 'left'; g.textBaseline = 'alphabetic'; g.font = '700 34px Figtree'; g.fillText(MUM, C.x + 98, C.y + 62);
    if (C.up) {
      g.fillStyle = '#e9e4d8'; g.beginPath(); g.roundRect(C.x + 24, C.y + 92, 400, 60, 20); g.fill();
      g.fillStyle = '#1A1714'; g.font = '600 42px Figtree'; g.fillText(ASK, C.x + 44, C.y + 137);
    } else {
      photo(g, C.x + 300, C.y + 18, 136, 96);
      g.fillStyle = '#e9e4d8'; g.beginPath(); g.roundRect(C.x + 24, C.y + 100, 330, 56, 20); g.fill();
      g.fillStyle = '#1A1714'; g.font = '600 42px Figtree'; g.fillText(MINE, C.x + 44, C.y + 142);
      heart(g, C.x + 395, C.y + 130, 34, '#c87a6a');
    }
    g.restore();
  }
}
export const extraTexts = t => {
  const out = [];
  if (t >= T.lock && t < T.lockEnd) { out.push({ id: 'lock', text: LOCKED, x0: LOCK.x, y0: LOCK.y, x1: LOCK.x + LOCK.w, y1: LOCK.y + 66 }); out.push({ id: 'tm' + timer(t), text: timer(t), x0: LOCK.x, y0: LOCK.y + 66, x1: LOCK.x + LOCK.w, y1: LOCK.y + LOCK.h, pass: true }); }
  if (t >= NOTE_IN.a && t < NOTE_IN.b) out.push({ id: 'recipe', text: RECIPE, x0: NOTE.x - NOTE.w / 2, y0: NOTE.y - NOTE.h / 2, x1: NOTE.x + NOTE.w / 2, y1: NOTE.y - NOTE.h / 2 + 70 });
  if (t >= TEXT_IN.a && t < TEXT_IN.b) {
    const [U, D] = CARDS; out.push({ id: 'ask', text: ASK, x0: U.x, y0: U.y + 80, x1: U.x + U.w, y1: U.y + U.h });
    if (t >= T.reply) out.push({ id: 'mine', text: MINE, x0: D.x, y0: D.y + 80, x1: D.x + D.w - 140, y1: D.y + D.h });
  }
  return out;
};
