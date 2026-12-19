// video-139 « I will not lose » — the reel De6NGawpGp4 redone in 2D on its own soundtrack (times = the reel's, in seconds).
// A wireframe head; in the window over its face, pictures cut every few frames (a boulder pushed uphill, « I WILL WIN »,
// Motivation off / Discipline on…). Ours: on « I won't let myself lose » the window shows his phone locking (red padlock,
// 59:59) and the brain turns red; then the end card.
import { g, W, H, HOT, RED, seg, run, subtitle, setWords, wordsFrom, loadJSON, fadeBlack, flash } from './kit.js';
import { head } from './head.js';
import { inWin, sisyphus, paperLine, wordCard, youVsYou, spread, lines, shadow, sketch, blurText, cash, stairs, toggles, graffiti,
  definition, doorway, silhouettes, sign, lockCard, POSE } from './cards.js';

const T = { card: 13.4 }; T.logo = T.card + .25; const DUR = T.card + 3.3;
const SHOW = 10.42, LOCK = 10.9, BACK = 11.6;   // the phone fills the window on « I », locks, and the cuts come back on « won't »
const EVENTS = [{ t: 0, type: 'audio', cuts: [], end: 13.4, fade: .3 }, { t: LOCK, type: 'lock' }, { t: T.card, type: 'card' }, { t: T.logo, type: 'end' }];

// the reel's cut points (scene detection) and what its window shows every 0.2 s (read from a 5 fps strip)
const CUTS = [.2, .3, .43, .87, 1, 1.1, 1.23, 1.37, 1.57, 1.7, 1.8, 1.93, 2.07, 2.5, 2.6, 2.73, 3.1, 3.27, 3.37, 3.5, 3.6, 3.87, 4, 4.1, 4.2, 4.3, 4.77,
  4.9, 5.03, 5.4, 5.53, 5.67, 5.77, 5.9, 6.1, 6.27, 6.4, 6.5, 6.6, 7.03, 7.17, 7.27, 7.7, 7.8, 7.93, 8.07, 8.2, 8.4, 8.53, 8.67, 8.77, 8.9, 9.3, 9.43,
  9.57, 9.93, 10.1, 10.2, 10.3, 10.43, 10.7, 10.8, 10.93, 11.03, 11.17, 11.6, 11.73, 11.87, 12.23, 12.37, 12.5, 12.6, 12.73, 12.87, 12.93, 13.1, 13.23, 13.33];
const SAMPLE = 'ABCDEFGHIJKALMDNFRPIOQLLBCNERGHOJKABCDNFGHIJQLLMCNERPHOQLABCDEFGHIJ';
const SEQ = [[0, SAMPLE[0]]];   // [start, card]: a change between two samples happens on the first detected cut between them
for (let i = 1; i < SAMPLE.length; i++) if (SAMPLE[i] !== SAMPLE[i - 1]) {
  const a = (i - 1) * .2, b = i * .2, c = CUTS.find(x => x > a + .001 && x <= b + .001); SEQ.push([c ?? a + .1, SAMPLE[i]]);
}
const CARD = {
  A: (w, h, t) => sisyphus(w, h, t),
  B: (w, h, t) => paperLine(w, h, t, 'If I play, I play to win.'),
  C: (w, h) => wordCard(w, h, 'Win Or Die'),
  D: (w, h, t) => youVsYou(w, h, t),
  E: (w, h, t) => spread(w, h, t),
  F: (w, h, t) => lines(w, h, t, 'I WILL WIN', 8, t > LOCK ? 3 : -1),
  G: (w, h, t) => shadow(w, h, t),
  H: (w, h, t) => sketch(w, h, t, '“I WILL WIN”', POSE.guard),
  I: (w, h, t) => blurText(w, h, t, ['ped a mindset of', 'at I Always Win is', 'is belief, instilled in', 'nging moments. Fr', 'heir determination', 'ands as a testament'], 1),
  J: (w, h, t) => cash(w, h, t),
  K: (w, h, t) => stairs(w, h, t),
  L: (w, h, t) => toggles(w, h, t),
  M: (w, h, t) => graffiti(w, h, t),
  N: (w, h, t) => definition(w, h, t),
  O: (w, h, t) => doorway(w, h, t, 'rope'),
  P: (w, h, t) => sketch(w, h, t, '“I cant win”', { hx: 0, hy: -150, to: .42, thL: .06, shL: .06, thR: -.04, shR: -.04, uaL: .3, faL: .2, uaR: .2, faR: .1, hd: .6 }),
  Q: (w, h, t) => silhouettes(w, h, t),
  R: (w, h, t) => sign(w, h, t),
};
const BG = { B: '#e6e4dc', E: '#5a5957', G: '#8a8986', H: '#fbfbf8', I: '#dcdad3', J: '#9a9894', M: '#8c8a86', P: '#fbfbf8', Q: '#9a9894', R: '#4a4948' };

function draw(t) {
  g.fillStyle = '#000'; g.fillRect(0, 0, W, H);
  const red = t >= LOCK;
  head(t, red ? { glowC: HOT, glowA: .34, brainCols: [HOT, '#ff6f5e', '#ffd6cc', RED, '#ff9a7a'] } : {});
  if (t >= SHOW && t < BACK) inWin(seg(t, SHOW, BACK), (w, h) => lockCard(w, h, t, LOCK), '#0e0e10', .03);
  else { let i = 0; while (i + 1 < SEQ.length && SEQ[i + 1][0] <= t) i++; const [a, c] = SEQ[i], b = SEQ[i + 1]?.[0] ?? T.card;
    inWin(seg(t, a, b), (w, h) => CARD[c](w, h, t), BG[c] || '#0e0e10'); }
  if (t >= LOCK && t < LOCK + .3) { g.fillStyle = `rgba(232,56,61,${.25 * (1 - seg(t, LOCK, LOCK + .3))})`; g.fillRect(0, 0, W, H); }
  fadeBlack(t, T.card - .35, .35, true);
  return [subtitle(t, 300)];
}

const asr = await loadJSON('assets/words.json');
const words = wordsFrom(asr);   // « Lose? I will lose? I will not lose. That just isn't going to happen. I won't let myself lose. »
const FIX = { 0: 'Lose?', 3: 'lose?', 5: 'will', 7: 'lose.', 8: 'That', 13: 'happen.', 18: 'lose.' };
words.forEach((w, i) => { if (FIX[i]) w[2] = FIX[i]; });
setWords(words);
run({ DUR, T, EVENTS, draw, fonts: ['400 64px Gloock', '400 50px Crimson', '900 86px Figtree'] });
