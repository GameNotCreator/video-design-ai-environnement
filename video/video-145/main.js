// video-145 « Only risk takers win » — the reel DfpAWuWppgY redone in 2D on its own soundtrack (times = the reel's).
// A wide window over the wireframe head, the brain glowing blue around it: an old speaker in a dark suit before blue stage
// curtains, framed medium and close in turn, his hands talking; the reel's captions phrase by phrase, the key words huge
// (EVERYBODY, DEFINITION, WIN?, DIFFERENT, RISKS.). Ours: after « different » the phone in his hand locks (red padlock,
// 59:59) and the brain turns red; then the end card. His tie is our red.
import { g, W, H, HOT, RED, seg, eo, lerp, clamp, h2, ln, glow, run, fadeBlack } from './kit.js';
import { head, brainBand } from './head.js';
import { setWin, inWin, grad, font, lockCard } from './cards.js';
import { speaker, voice, holdBack, holdFront } from './speaker.js';

const T = { card: 23.5 }; T.logo = T.card + .25; const DUR = T.card + 3.3;
const LOCK = 20.6;
const EVENTS = [{ t: 0, type: 'audio', cuts: [], end: T.card, fade: .3 }, { t: LOCK, type: 'lock' }, { t: T.card, type: 'card' }, { t: T.logo, type: 'end' }];
setWin({ x: 132, y: 680, w: 816, h: 560 });
const BLUE = ['#4d5cff', '#7d7cf0', '#a58cff', '#e6e2ff', '#6aa2ff'], REDS = [HOT, '#ff6f5e', '#ffd6cc', RED, '#ff9a7a'];

// the voice (faster-whisper word times), for the mouth and the hands' beat
const WORDS = [[0, .8], [.8, 1.24], [1.24, 1.84], [1.84, 2.2], [2.52, 3.4], [4.24, 4.64], [4.64, 5], [5, 5.26], [5.26, 5.44], [5.44, 5.88], [5.88, 6.22],
  [6.22, 6.56], [6.56, 7.08], [7.2, 7.5], [7.5, 7.76], [7.76, 8.24], [8.24, 8.52], [8.52, 8.98], [8.98, 9.3], [9.3, 9.76], [9.76, 9.94], [9.94, 10.24],
  [10.24, 10.62], [10.62, 11.18], [11.52, 11.72], [11.72, 12.12], [12.12, 12.46], [12.46, 12.84], [12.84, 12.98], [13.78, 14.24], [14.24, 14.54],
  [14.54, 15.08], [15.08, 15.48], [15.48, 15.74], [15.74, 16.1], [16.1, 16.5], [17.1, 17.7], [17.7, 18.04], [18.04, 18.44], [18.44, 18.82],
  [18.94, 19.42], [19.42, 19.78], [19.78, 20.14], [20.82, 21], [21, 21.22], [22.1, 22.54], [22.54, 22.94], [22.94, 23.26]];
// the reel's captions: [t, small line ('/' = italic), BIG word]
const CAP = [[.2, 'Only'], [.8, 'Only risk'], [1.24, 'Only risk takers'], [1.84, 'win'], [2.2, 'win by'], [2.54, 'win by definition.'], [4.3, ''],
  [4.4, 'If'], [4.64, 'If you'], [5, 'If you are'], [5.26, 'the'], [5.44, 'the same'], [5.88, 'the same as'], [6.22, 'the same as', 'EVERYBODY'], [6.6, 'else,'], [7.1, ''],
  [7.24, 'if you\'re'], [7.5, 'if you\'re not'], [7.76, '/taking'], [8.24, '/taking a'], [8.52, '/taking a risk'], [8.98, 'over and above'],
  [9.76, 'what'], [9.94, 'what everybody'], [10.24, 'else'], [10.62, 'else is taking,'], [11.52, 'by', 'DEFINITION'], [12.12, '/you'], [12.46, '/you can\'t'],
  [12.84, '/you can\'t win'], [13.6, ''], [13.78, '/If you\'re doing'], [14.54, 'exactly'], [15.08, 'exactly what'], [15.48, 'exactly what', 'EVERYBODY'],
  [15.74, '/else is doing,'], [16.9, ''], [17.1, 'how can you possibly'], [18.44, '', 'WIN?'], [18.94, 'You have to be'], [19.78, '', 'DIFFERENT'], [20.3, ''],
  [20.82, 'to'], [21, 'to win.'], [21.95, ''], [22.1, '/You have to take'], [22.94, '', 'RISKS.']];
// the shots: [t, scale, x (fraction of the window), facing, hand right, hand left] — 'phone' = ours, his phone locking
const SHOTS = [[0, 1.3, .54, .35, 'chin', null], [1.7, 1.32, .6, -.8, 'finger', null], [2.9, 1.36, .5, 0, 'finger', null], [4.4, 1.3, .52, .2, 'open', 'open'],
  [5.5, 1.62, .46, .45, 'point', null], [6.0, 1.3, .5, 0, 'open', 'open'], [7.0, 1.42, .56, -.6, 'chin', null], [7.9, 1.4, .44, .6, 'open', null],
  [9.0, 1.06, .5, .2, 'low', 'open'], [10.4, 1.3, .52, -.3, 'ok', null], [11.5, 1.72, .5, 0, 'open', 'open'], [12.2, 1.3, .5, .3, 'open', 'ok'],
  [13.0, 1.58, .58, -.85, null, null], [14.0, 1.26, .5, .15, 'open', 'open'], [17.0, 1.36, .5, 0, 'open', 'ok'], [18.4, 1.46, .5, 0, 'ok', null],
  [20.3, 'phone'], [21.3, 1.66, .5, 0, 'finger', null]];

const cur = (L, t) => { let i = 0; while (i + 1 < L.length && L[i + 1][0] <= t) i++; return i; };
function curtains(w, h, cx) {   // blue stage curtains, a soft spot behind him
  grad(w, h, '#111c2e', '#070b13');
  for (let i = 0; i < 19; i++) { const x = i * w / 17 - 24 + 8 * Math.sin(i * 1.7), gr = g.createLinearGradient(x - 28, 0, x + 28, 0);
    gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(.5, `rgba(70,100,160,${.16 + .1 * h2(i, 3)})`); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(x - 28, 0, 56, h);
    ln([x + 28, 0, x + 31, h], 5, 'rgba(0,0,0,.32)'); }
  glow(cx, h * .3, w * .5, '#9fb4ff', .12);
}
function bigWord(w, h, t, s, at) {   // the reel's huge word, the head and the hands pass in front of it
  const k = eo(seg(t, at, at + .14)); let fs = 128; g.font = font(900, fs, 'Figtree'); const mw = g.measureText(s).width; if (mw > w - 70) fs *= (w - 70) / mw;
  g.save(); g.globalAlpha = k; g.translate(w / 2, h * .7); g.scale(1.06 - .06 * k, 1.06 - .06 * k);
  g.font = font(900, fs, 'Figtree'); g.textAlign = 'center'; g.textBaseline = 'middle'; g.shadowColor = 'rgba(0,0,0,.6)'; g.shadowBlur = 18;
  g.fillStyle = '#f6f6f4'; g.fillText(s, 0, 0); g.restore();
}
function smallLine(w, h, s, big) {   // the phrase, white with a soft shadow (italic when it starts with /)
  if (!s) return; const it = s[0] === '/'; if (it) s = s.slice(1);
  g.save(); g.translate(w / 2, big ? h * .7 - 92 : h * .62); if (it) g.transform(1, 0, -.2, 1, 0, 0);
  g.font = font(big ? 700 : 800, big ? 46 : 54, 'Figtree'); g.textAlign = 'center'; g.textBaseline = 'middle';
  g.shadowColor = 'rgba(0,0,0,.85)'; g.shadowBlur = 16; g.fillStyle = '#fff'; g.fillText(s, 0, 0); g.fillText(s, 0, 0); g.restore();
}
function talk(w, h, t, i) {
  const [a, s, cx, f, ga, gb] = SHOTS[i], v = voice(t, WORDS), sway = 5 * Math.sin(t * 1.1 + i), hy = s >= 1.5 ? h * .36 : h * .3;
  curtains(w, h, w * cx);
  speaker(w * cx + sway, hy + 95 * s, s, { f, ga, gb, open: v.open, beat: v.beat, tilt: .03 * Math.sin(t * 1.7 + i), hair: '#dedad3' });
}
function phoneShot(w, h, t) {   // ours: his hand, his phone, the padlock closes
  curtains(w, h, w * .5); g.fillStyle = 'rgba(5,8,14,.35)'; g.fillRect(0, 0, w, h);
  const y = h * .5 + 30 * (1 - eo(seg(t, 20.3, 20.55))), s = 1.5;
  holdBack(w / 2, y, s); lockCard(w, h, t, LOCK, w / 2, y, s); holdFront(w / 2, y, s);
}
function draw(t) {
  g.fillStyle = '#000'; g.fillRect(0, 0, W, H);
  const red = t >= LOCK, cols = red ? REDS : BLUE;
  head(t, red ? { glowC: HOT, glowA: .34, brainCols: cols } : { brainCols: cols, glowC: '#5a5cf0' });
  brainBand(t, 590, 680, cols, .9);
  const i = cur(SHOTS, t), c = CAP[cur(CAP, t)], open = eo(seg(t, .08, .42));
  inWin(seg(t, SHOTS[i][0], SHOTS[i + 1]?.[0] ?? T.card), (w, h) => {
    if (open < 1) { const ww = lerp(.5, 1, open) * w, hh = lerp(.32, 1, open) * h; g.beginPath(); g.rect((w - ww) / 2, (h - hh) / 2, ww, hh); g.clip(); }
    if (t < .12) return;
    if (SHOTS[i][1] === 'phone') { phoneShot(w, h, t); if (c[1]) smallLine(w, h * .2 / .62, c[1], false); return; }
    talk(w, h, t, i);
    if (c[2]) bigWord(w, h, t, c[2], c[0]);
    smallLine(w, h, c[1], !!c[2]);
  }, '#000', .06);
  if (t >= LOCK && t < LOCK + .3) { g.fillStyle = `rgba(232,56,61,${.25 * (1 - seg(t, LOCK, LOCK + .3))})`; g.fillRect(0, 0, W, H); }
  fadeBlack(t, T.card - .35, .35, true);
  return [];
}
run({ DUR, T, EVENTS, draw });
