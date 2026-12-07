// video-82 overlay extras: the WeLockIn card on the lower floor when he starts the session (padlock, "Verrouillé", the
// timer, a phone and a PC: both locked at once); his words upstairs (speech bubbles: "Juste une vidéo.", then "Minuit ?!
// Le chapitre 5…"); the two monitors close up when he clicks (upstairs the video site, then a video; downstairs the lock,
// then his notes); his notebook close up downstairs (chapter 5, the tick); the exam, 8 a.m.: question 2 (chapter 5),
// a blank page upstairs, a full page downstairs.
import { T, EN, REPLY, SCR_IN, NB_IN, SHEET_IN } from './story.js';
import { drawScreen, padlock, tick } from './screen.js';
import { seg, ss, eo } from '/core/lib.js';

export const LOCK = { x: 60, y: 1320, w: 420, h: 136 };
const LOCKED = EN ? 'Locked' : 'Verrouillé';
// speech bubbles (screen px): above his head, the tail pointing at him
const BUB = [
  { id: 'rep', a: T.rep, b: T.repEnd, text: REPLY.up, right: 940, y: 352, tx: 724, ty: 478 },
  { id: 'late', a: T.late, b: T.lateEnd, text: REPLY.late, right: 940, y: 352, tx: 724, ty: 478 },
];
const BUB_H = 104, BUB_FONT = 'italic 500 60px "EB Garamond"';
// the close ups: the monitor of each floor (over the bed, his side of the room stays visible), the notebook downstairs
const SC = { w: 400, h: 250 }, SCR = [{ x: 66, y: 470 }, { x: 66, y: 1212 }], NBC = { x: 66, y: 1212, w: 400, h: 250 };
// the exam papers, 8 a.m. (one per floor)
const SHEET = [{ x: 200, y: 470, w: 680, h: 340 }, { x: 200, y: 1112, w: 680, h: 340 }];
const Q = EN ? 'Question 2 · Chapter 5' : 'Question 2 · Chapitre 5';
const timer = t => { const s = Math.max(0, 10800 - Math.floor((t - T.lock) * 1)), h = Math.floor(s / 3600), m = Math.floor(s / 60) % 60, c = s % 60; return `${h}:${String(m).padStart(2, '0')}:${String(c).padStart(2, '0')}`; };
const bubW = (g, t) => { g.font = BUB_FONT; return Math.ceil(g.measureText(t).width) + 64; };
const bubX = (g, B) => B.right ? B.right - bubW(g, B.text) : B.x;
const fadeIn = (t, a, b, i = .2, o = .3) => Math.min(ss(seg(t, a, a + i)), 1 - ss(seg(t, b - o, b)));

function frame(g, x, y, w, h, r) {
  g.shadowColor = 'rgba(0,0,0,.45)'; g.shadowBlur = 18; g.fillStyle = 'rgba(16,18,28,.93)'; g.beginPath(); g.roundRect(x, y, w, h, r); g.fill(); g.shadowBlur = 0;
  g.strokeStyle = 'rgba(214,190,130,.7)'; g.lineWidth = 2; g.stroke();
}
// a phone and a monitor, side by side (the two devices the session locks)
function devices(g, x, y, col) {
  g.strokeStyle = col; g.lineWidth = 4; g.lineJoin = 'round';
  g.beginPath(); g.roundRect(x, y, 22, 38, 5); g.stroke();
  g.beginPath(); g.roundRect(x + 34, y + 2, 42, 28, 4); g.stroke(); g.beginPath(); g.moveTo(x + 55, y + 30); g.lineTo(x + 55, y + 38); g.moveTo(x + 45, y + 39); g.lineTo(x + 65, y + 39); g.stroke();
}
// a monitor close up: the bezel, what the screen shows (screen.js), a bigger padlock when it is locked
function monitor(g, X, Y, mode, t, k = 1) {
  const { w, h } = SC;
  g.shadowColor = 'rgba(0,0,0,.5)'; g.shadowBlur = 20; g.fillStyle = '#121318'; g.beginPath(); g.roundRect(X - 16, Y - 16, w + 32, h + 32, 14); g.fill(); g.shadowBlur = 0;
  g.strokeStyle = 'rgba(214,190,130,.55)'; g.lineWidth = 2; g.stroke();
  g.save(); g.beginPath(); g.rect(X, Y, w, h); g.clip(); g.translate(X, Y);
  if (mode === 'lock') {
    g.fillStyle = '#10131f'; g.fillRect(0, 0, w, h); padlock(g, w / 2, h * .4, 96, '#F5F0E8');
    g.fillStyle = '#F5F0E8'; g.font = '700 46px Figtree'; g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.fillText(LOCKED, w / 2, h * .86); g.textAlign = 'left';
  } else drawScreen(g, w, h, mode, t, EN, k);
  g.restore();
}
// his notebook open at chapter 5: the title, his handwriting, the tick (k)
function notebook(g, X, Y, t, k) {
  const { w, h } = NBC;
  g.shadowColor = 'rgba(0,0,0,.5)'; g.shadowBlur = 20; g.fillStyle = '#f2ecdc'; g.fillRect(X, Y, w, h); g.shadowBlur = 0;
  g.strokeStyle = 'rgba(90,120,170,.35)'; g.lineWidth = 2; for (let y = Y + 92; y < Y + h - 10; y += 30) { g.beginPath(); g.moveTo(X + 20, y); g.lineTo(X + w - 20, y); g.stroke(); }
  g.fillStyle = '#5a6a8a'; g.fillRect(X, Y, 10, h);
  g.fillStyle = '#1e2433'; g.font = 'italic 600 48px "EB Garamond"'; g.textBaseline = 'alphabetic'; g.fillText(EN ? 'Chapter 5' : 'Chapitre 5', X + 34, Y + 62);
  // his handwriting: ink strokes along the lines (written up to the end before the tick)
  g.strokeStyle = '#2a3a6a'; g.lineWidth = 3; g.lineCap = 'round';
  for (let r = 0; r < 5; r++) { const y = Y + 86 + r * 30, len = r === 4 ? .55 : .9; g.beginPath(); for (let i = 0; i <= 60; i++) { const u = i / 60; if (u > len) break; const x = X + 34 + u * (w - 80); const yy = y - 6 + Math.sin(i * 1.7 + r) * 4 + Math.sin(i * .6 + r * 2) * 2; i ? g.lineTo(x, yy) : g.moveTo(x, yy); } g.stroke(); }
  if (k > 0) tick(g, X + w - 58, Y + 46, 28, k); else { g.strokeStyle = 'rgba(46,138,90,.8)'; g.lineWidth = 4; g.beginPath(); g.arc(X + w - 58, Y + 46, 26, 0, Math.PI * 2); g.stroke(); }
}
// an exam paper: the header (question 2, chapter 5), ruled lines; downstairs his answer fills them (k)
function sheet(g, R, full, k) {
  const { x, y, w, h } = R;
  g.shadowColor = 'rgba(0,0,0,.5)'; g.shadowBlur = 22; g.fillStyle = '#f6f3ea'; g.fillRect(x, y, w, h); g.shadowBlur = 0;
  g.fillStyle = '#1e2433'; g.font = '700 40px Figtree'; g.textBaseline = 'alphabetic'; g.fillText(Q, x + 34, y + 62);
  g.fillStyle = 'rgba(30,36,51,.25)'; g.fillRect(x + 34, y + 80, w - 68, 3);
  g.strokeStyle = 'rgba(90,120,170,.3)'; g.lineWidth = 2; for (let yy = y + 130; yy < y + h - 14; yy += 42) { g.beginPath(); g.moveTo(x + 34, yy); g.lineTo(x + w - 34, yy); g.stroke(); }
  if (!full) return;
  g.strokeStyle = '#2a3a6a'; g.lineWidth = 3.5; g.lineCap = 'round';
  const rows = 5, tot = k * rows;
  for (let r = 0; r < rows; r++) { const f = Math.min(1, Math.max(0, tot - r)), len = (r === rows - 1 ? .6 : .95) * f; if (len <= 0) break; const yy = y + 122 + r * 42;
    g.beginPath(); for (let i = 0; i <= 80; i++) { const u = i / 80; if (u > len) break; const xx = x + 40 + u * (w - 90), py = yy - 6 + Math.sin(i * 1.5 + r * 3) * 5 + Math.sin(i * .5 + r) * 3; i ? g.lineTo(xx, py) : g.moveTo(xx, py); } g.stroke(); }
}

export function extra(g, t, H, layer) {
  if (layer !== 'over') return;
  // the session starts downstairs: phone and PC locked at once
  if (t >= T.lock && t < T.lockEnd) {
    const a = fadeIn(t, T.lock, T.lockEnd), dy = (1 - eo(seg(t, T.lock, T.lock + .3))) * 12, { x, y, w, h } = LOCK;
    g.save(); g.globalAlpha = a; g.translate(0, dy);
    g.fillStyle = 'rgba(16,18,28,.92)'; g.beginPath(); g.roundRect(x, y, w, h, 26); g.fill();
    g.strokeStyle = 'rgba(214,190,130,.75)'; g.lineWidth = 2; g.stroke();
    padlock(g, x + 58, y + h / 2, 56, H.CREAM);
    g.fillStyle = H.CREAM; g.textAlign = 'left'; g.textBaseline = 'alphabetic';
    g.font = '700 34px Figtree'; g.fillText(LOCKED, x + 108, y + 56);
    g.font = '800 48px Figtree'; g.fillText(timer(t), x + 108, y + 112);
    devices(g, x + 318, y + 48, H.CREAM);
    g.restore();
  }
  for (const B of BUB) {
    if (t < B.a || t >= B.b) continue;
    const al = fadeIn(t, B.a, B.b), dy = (1 - eo(seg(t, B.a, B.a + .3))) * 12, w = bubW(g, B.text), x = bubX(g, B);
    g.save(); g.globalAlpha = al; g.translate(0, dy);
    frame(g, x, B.y, w, BUB_H, 30);
    g.fillStyle = 'rgba(16,18,28,.93)'; g.beginPath(); g.moveTo(B.tx - 22, B.y + BUB_H - 2); g.lineTo(B.tx + 18, B.y + BUB_H - 2); g.lineTo(B.tx - 4, B.ty); g.closePath(); g.fill();
    g.strokeStyle = 'rgba(214,190,130,.7)'; g.lineWidth = 2; g.beginPath(); g.moveTo(B.tx - 22, B.y + BUB_H); g.lineTo(B.tx - 4, B.ty); g.lineTo(B.tx + 18, B.y + BUB_H); g.stroke();
    g.fillStyle = H.CREAM; g.font = BUB_FONT; g.textAlign = 'left'; g.textBaseline = 'alphabetic'; g.fillText(B.text, x + 32, B.y + 70);
    g.restore();
  }
  // both monitors close up: upstairs the site then a video; downstairs the lock, then his notes
  if (t >= SCR_IN.a && t < SCR_IN.b) {
    const al = fadeIn(t, SCR_IN.a, SCR_IN.b), k = eo(seg(t, SCR_IN.a, SCR_IN.a + .35));
    SCR.forEach((P, f) => {
      const mode = f === 0 ? (t < T.play ? 'grid' : 'video') : (t < T.back ? 'lock' : 'notes');
      g.save(); g.globalAlpha = al; g.translate(0, (1 - k) * 30); monitor(g, P.x, P.y, mode, t); g.restore();
    });
  }
  // his notebook (downstairs): chapter 5, the tick
  if (t >= NB_IN.a && t < NB_IN.b) {
    const al = fadeIn(t, NB_IN.a, NB_IN.b), k = eo(seg(t, NB_IN.a, NB_IN.a + .35));
    g.save(); g.globalAlpha = al; g.translate(0, (1 - k) * 30); notebook(g, NBC.x, NBC.y, t, ss(seg(t, T.tick, T.tick + .4))); g.restore();
  }
  // the exam: question 2 on chapter 5; a blank page upstairs, his answer downstairs
  if (t >= SHEET_IN.a && t < SHEET_IN.b) {
    const al = fadeIn(t, SHEET_IN.a, SHEET_IN.b, .25, .35), k = eo(seg(t, SHEET_IN.a, SHEET_IN.a + .4));
    SHEET.forEach((R, f) => { g.save(); g.globalAlpha = al; g.translate(0, (1 - k) * 30); sheet(g, R, f === 1, eo(seg(t, SHEET_IN.a + .3, SHEET_IN.a + 1.6))); g.restore(); });
  }
}
export const extraTexts = t => {
  const out = [];
  if (t >= T.lock && t < T.lockEnd) { out.push({ id: 'lock', text: LOCKED, x0: LOCK.x, y0: LOCK.y, x1: LOCK.x + LOCK.w, y1: LOCK.y + 66 }); out.push({ id: 'tm' + timer(t), text: timer(t), x0: LOCK.x, y0: LOCK.y + 66, x1: LOCK.x + LOCK.w, y1: LOCK.y + LOCK.h, pass: true }); }
  for (const B of BUB) if (t >= B.a && t < B.b) { const x0 = B.right ? B.right - 620 : B.x; out.push({ id: B.id, text: B.text, x0, y0: B.y, x1: x0 + 620, y1: B.y + BUB_H }); }
  if (t >= SHEET_IN.a && t < SHEET_IN.b) SHEET.forEach((R, f) => out.push({ id: 'q' + f, text: Q, x0: R.x, y0: R.y, x1: R.x + R.w, y1: R.y + 90 }));
  return out;
};
