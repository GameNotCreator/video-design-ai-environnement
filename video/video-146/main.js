// video-146 « I don't lose. I win. » — the reel DfhRJ6XJbW0 redone in 2D on its own soundtrack (times = the reel's).
// A wide window over the wireframe head, the brain glowing in colours around it, a black band on top: « "Mindset for this
// year" ». In it a man in a dark suit before tall night-blue windows, and close on his face against a stormy grey sky:
// « Lose? I don't lose. I win. I win. That's my job. That's what I do. » Ours: on « That's what I do » the phone in his
// hand locks (red padlock, 59:59) and the brain turns red; then the end card. His tie is our red.
import { g, W, H, HOT, RED, seg, eo, lerp, h2, ln, glow, run, fadeBlack } from './kit.js';
import { head, brainBand } from './head.js';
import { setWin, inWin, grad, font, lockCard } from './cards.js';
import { speaker, voice, holdBack, holdFront } from './speaker.js';

const T = { card: 9.2 }; T.logo = T.card + .25; const DUR = T.card + 3.3;
const LOCK = 7.3;
const EVENTS = [{ t: 0, type: 'audio', cuts: [], end: T.card, fade: .2 }, { t: LOCK, type: 'lock' }, { t: T.card, type: 'card' }, { t: T.logo, type: 'end' }];
setWin({ x: 72, y: 704, w: 824, h: 500 });
const BAND = 68, COLS = ['#7d7cf0', '#4fd1e0', '#d06fe0', '#6aa2ff', '#f0a050'], REDS = [HOT, '#ff6f5e', '#ffd6cc', RED, '#ff9a7a'];
const WORDS = [[0, .96], [1.24, 1.38], [1.38, 1.64], [1.64, 2.1], [2.98, 3.08], [3.08, 3.56], [4.4, 4.46], [4.46, 4.9], [5.68, 5.96], [5.96, 6.18],
  [6.18, 6.6], [6.92, 7.18], [7.18, 7.28], [7.28, 7.5], [7.5, 7.94]];
// the reel's captions: [t, words…] — a word in *stars* is the script italic one
const CAP = [[.2, 'Lose?'], [1.0, ''], [1.38, 'I don\'t *lose*'], [2.3, ''], [2.98, 'I *win.*'], [3.7, ''], [4.4, 'I *win.*'], [5.1, ''],
  [5.8, 'That\'s my *job.*'], [6.7, ''], [6.92, 'That\'s what I'], [7.5, '*Do.*'], [7.98, '']];
const SHOTS = [[0, 'brain'], [.2, 'room', 1.02, .5, .1, null, null], [1.3, 'room', 1.08, .5, 0, 'open', null], [2.6, 'room', 1.14, .52, -.2, 'finger', null],
  [3.75, 'close', 2.3, .5, .12], [5.35, 'room', 1.24, .56, .3, 'point', null], [6.1, 'room', 1.24, .5, 0, 'open', 'open'], [6.9, 'phone'], [7.95, 'close', 2.3, .5, -.1]];

const cur = (L, t) => { let i = 0; while (i + 1 < L.length && L[i + 1][0] <= t) i++; return i; };
function windows(w, h) {   // a dark hall, two tall paned windows lit night-blue from outside
  grad(w, h, '#0c0f16', '#050608');
  for (const x0 of [-40, w - 250]) {
    const gr = g.createLinearGradient(0, BAND, 0, h); gr.addColorStop(0, '#8fb3e6'); gr.addColorStop(.6, '#4c74ad'); gr.addColorStop(1, '#22385c');
    g.fillStyle = gr; g.fillRect(x0, BAND + 10, 290, h);
    for (let c = 0; c <= 5; c++) ln([x0 + c * 58, BAND + 10, x0 + c * 58, h], c % 5 ? 7 : 16, '#0a0c11');
    for (let r = 0; r <= 9; r++) ln([x0, BAND + 10 + r * 46, x0 + 290, BAND + 10 + r * 46], 7, '#0a0c11');
    glow(x0 + 145, h * .55, 260, '#7fa6e0', .12);
  }
}
function storm(w, h, t) {   // a stormy grey sky behind the close-up
  grad(w, h, '#9a9ea4', '#3b3e44');
  for (let i = 0; i < 9; i++) { const x = h2(i, 1) * w, y = BAND + h2(i, 2) * (h - BAND), r = 120 + 200 * h2(i, 3);
    g.beginPath(); g.arc(x + 10 * Math.sin(t * .4 + i), y, r, 0, 6.283); g.strokeStyle = `rgba(${h2(i, 4) > .5 ? '255,255,255' : '20,22,26'},.12)`; g.lineWidth = 40 + 50 * h2(i, 5); g.stroke(); }
}
function scribbles(w, h) {   // the reel's first frame: a ball of coloured scribbles
  g.fillStyle = '#000'; g.fillRect(0, 0, w, h); g.lineWidth = 2;
  for (let i = 0; i < 70; i++) { g.beginPath(); const cx = w / 2 + 120 * (h2(i, 1) - .5), cy = h / 2 + 80 * (h2(i, 2) - .5), r = 60 + 160 * h2(i, 3);
    for (let j = 0; j <= 30; j++) { const a = j / 30 * 6.283 + i, rr = r * (1 + .2 * Math.sin(a * 3 + i)); g.lineTo(cx + Math.cos(a) * rr * 1.4, cy + Math.sin(a) * rr * .8); }
    g.strokeStyle = COLS[i % COLS.length]; g.globalAlpha = .55; g.stroke(); }
  g.globalAlpha = 1;
}
function caption(w, h, s, y) {   // white serif, the key word in italic
  if (!s) return; const parts = s.split('*'), F = [font(400, 62, 'Crimson'), 'italic 400 70px Crimson'];
  let tot = 0; parts.forEach((p, k) => { g.font = F[k % 2]; tot += g.measureText(p).width; });
  let x = w / 2 - tot / 2; g.save(); g.textBaseline = 'middle'; g.shadowColor = 'rgba(0,0,0,.85)'; g.shadowBlur = 16; g.fillStyle = '#fff';
  parts.forEach((p, k) => { g.font = F[k % 2]; g.fillText(p, x, y); g.fillText(p, x, y); x += g.measureText(p).width; }); g.restore();
}
function phoneShot(w, h, t) {   // ours: his hand, his phone, the padlock closes
  windows(w, h); g.fillStyle = 'rgba(4,6,10,.5)'; g.fillRect(0, 0, w, h);
  const y = BAND + (h - BAND) * .62 + 26 * (1 - eo(seg(t, 6.9, 7.12))), s = 1.22;
  holdBack(w / 2, y, s); lockCard(w, h, t, LOCK, w / 2, y, s); holdFront(w / 2, y, s);
}
function draw(t) {
  g.fillStyle = '#000'; g.fillRect(0, 0, W, H);
  const red = t >= LOCK, cols = red ? REDS : COLS;
  head(t, red ? { glowC: HOT, glowA: .34, brainCols: cols } : { brainCols: cols, glowC: '#7a5cf0' });
  brainBand(t, 600, 704, cols, .9);
  const i = cur(SHOTS, t), sh = SHOTS[i], c = CAP[cur(CAP, t)][1];
  inWin(seg(t, sh[0], SHOTS[i + 1]?.[0] ?? T.card), (w, h) => {
    if (sh[1] === 'brain') return scribbles(w, h);
    if (sh[1] === 'phone') { phoneShot(w, h, t); caption(w, h, c, BAND + 52); }
    else {
      const [, kind, s, cx, f, ga, gb] = sh, v = voice(t, WORDS), close = kind === 'close';
      if (close) storm(w, h, t); else windows(w, h);
      const hy = close ? BAND + (h - BAND) * .42 : BAND + (h - BAND) * .34;
      speaker(w * cx + 4 * Math.sin(t * 1.2 + i), hy + 95 * s, s, { f, ga, gb, open: v.open, beat: v.beat, tilt: .025 * Math.sin(t * 1.6 + i), hair: '#1d1916', hairTop: true, suit: '#14161b' });
      caption(w, h, c, close ? BAND + (h - BAND) * .86 : BAND + (h - BAND) * .66);
    }
    g.fillStyle = '#000'; g.fillRect(0, 0, w, BAND);
    g.save(); g.font = 'italic 400 40px Crimson'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#f2f2f2'; g.fillText('"Mindset for this year"', w / 2, BAND / 2 + 2); g.restore();
  }, '#000', .05);
  if (t >= LOCK && t < LOCK + .3) { g.fillStyle = `rgba(232,56,61,${.25 * (1 - seg(t, LOCK, LOCK + .3))})`; g.fillRect(0, 0, W, H); }
  fadeBlack(t, T.card - .3, .3, true);
  return [];
}
run({ DUR, T, EVENTS, draw });
