// video-141 « Not like everybody else » — the reel DfLyxZtPRos redone in 2D on its own soundtrack (times = the reel's).
// A wide black window over the wireframe head, the brain glowing around it; the voice is typed in pink, word by word, with
// white blocks flashing where the next word lands, and black-and-white flashes of riders and crowds between the lines.
// Ours: on « I have to be something different » his phone, beside the words, locks (red padlock, 59:59) and the brain
// turns red; then the end card.
import { g, W, H, HOT, RED, seg, eo, lerp, clamp, h2, ln, ell, rr, glow, run, fadeBlack, figure, P } from './kit.js';
import { head, brainBand } from './head.js';
import { setWin, inWin, grad, font, dark, POSE, horse, rider, lockCard } from './cards.js';

const T = { card: 12.5 }; T.logo = T.card + .25; const DUR = T.card + 3.3;
const LOCK = 10.8;
const EVENTS = [{ t: 0, type: 'audio', cuts: [], end: 12.5, fade: .25 }, { t: LOCK, type: 'lock' }, { t: T.card, type: 'card' }, { t: T.logo, type: 'end' }];
setWin({ x: 96, y: 720, w: 800, h: 480 });
const PINK = '#dc9be2', COLS = ['#7d7cf0', '#d06fe0', '#4fd1e0', '#6aa2ff', '#f0a050', '#a58cff'];

// pages of typed words [start, end, [[word, t, line], …]] — the reel's own on-screen text and timing
const PAGES = [
  [.45, 2.15, [['I', .45, 0], ['am', .7, 0], ['not', .95, 0], ['like', 1.2, 0], ['everybody', 1.45, 1], ['else', 1.95, 1]]],
  [2.65, 3.65, [['I', 2.65, 0], ['don\'t', 2.95, 0], ['want', 3.15, 0], ['to', 3.25, 0], ['be', 3.45, 1]]],
  [3.95, 4.45, [['everybody', 3.95, 0], ['else', 4.2, 0]]],
  [4.65, 6.15, [['I', 4.65, 0], ['have', 4.95, 0], ['something', 5.2, 0], ['inside', 5.95, 1]]],
  [6.4, 6.95, [['burning', 6.4, 0]]],
  [7.15, 8.4, [['I\'m', 7.15, 0], ['supposed', 7.65, 0], ['to', 8.15, 0], ['be', 8.2, 0]]],
  [9.15, 10.1, [['Something', 9.15, 0], ['different', 9.65, 0]]],
  [10.15, 12.5, [['I', 10.15, 0], ['have', 10.42, 0], ['to', 10.65, 0], ['be', 10.95, 0], ['something', 11.2, 1], ['different', 11.65, 2]]],
];
const BLOCKS = [[2.82, 3.15, 'want'], [3.65, 3.95, null], [5.62, 5.95, 'inside'], [6.15, 6.4, null], [7.95, 8.15, 'to'], [8.4, 8.65, null], [9.42, 9.65, 'different']];
const CLIPS = [[0, .45, 'cavalry'], [2.15, 2.65, 'palace'], [4.45, 4.65, 'helmet'], [6.95, 7.15, 'crowd'], [8.65, 8.95, 'charge']];

const F = font(400, 86, 'Gloock'), SX = .66;
function wordX(words, lineIdx) {   // the x of each word on a centred line (condensed)
  g.font = F; const ws = words.filter(w => w[2] === lineIdx), sp = g.measureText(' ').width * SX, widths = ws.map(w => g.measureText(w[0]).width * SX);
  const tot = widths.reduce((a, b) => a + b, 0) + sp * (ws.length - 1); let x = -tot / 2; return ws.map((w, i) => { const r = [w, x, widths[i]]; x += widths[i] + sp; return r; });
}
function page(w, h, t, p, cx) {
  const [, , words] = p, nl = Math.max(...words.map(w => w[2])) + 1, lh = 94, y0 = h / 2 - (nl - 1) * lh / 2;
  for (let l = 0; l < nl; l++) for (const [[s, a], x, ww] of wordX(words, l)) {
    const blk = BLOCKS.find(b => b[2] === s && t >= b[0] && t < b[1]);
    if (blk) { rr(cx + x - 6, y0 + l * lh - 44, ww + 12, 88, 0, '#f4f4f2'); continue; }
    if (t < a) continue;
    g.save(); g.font = F; g.fillStyle = PINK; g.textBaseline = 'middle'; g.translate(cx + x, y0 + l * lh); g.scale(SX, 1); g.fillText(s, 0, 0); g.restore();
  }
}
function clip(w, h, t, kind) {   // black-and-white flashes: riders, a palace, a helmet, a crowd
  const ph = t * 14;
  if (kind === 'cavalry' || kind === 'charge') {
    grad(w, h, '#9a9894', '#3b3a38'); g.fillStyle = '#2a2927'; g.fillRect(0, h * .78, w, h * .22);
    for (let i = 0; i < 6; i++) { const x = ((i * 190 + t * 260) % (w + 300)) - 150; g.save(); g.globalAlpha = .6 + .4 * h2(i, 4); rider(x, h * .86 + 8 * h2(i, 2), .62 + .2 * h2(i, 3), ph + i, '#121212', kind === 'charge' && i === 2 ? 1 : 0); g.restore(); }
    if (kind === 'charge') rider(w * .55, h * 1.04, 1.25, ph, '#0e0e0e', 1);
  } else if (kind === 'palace') {
    grad(w, h, '#b5b3ae', '#5a5955');
    g.fillStyle = '#3a3936'; g.fillRect(w * .08, h * .3, w * .6, h * .6); for (let i = 0; i < 3; i++) { g.fillRect(w * (.12 + i * .22), h * .12, 70, h * .3); g.beginPath(); g.moveTo(w * (.12 + i * .22) - 10, h * .12); g.lineTo(w * (.12 + i * .22) + 35, h * .02); g.lineTo(w * (.12 + i * .22) + 80, h * .12); g.fill(); }
    for (let r = 0; r < 3; r++) for (let c = 0; c < 8; c++) rr(w * .12 + c * 56, h * .42 + r * 80, 22, 44, 10, '#22211f');
    rider(w * .72, h * 1.02, 1.3, 1.2, '#101010');
  } else if (kind === 'helmet') {
    grad(w, h, '#4a4947', '#111'); for (let i = 0; i < 14; i++) ln([h2(i, 1) * w, h * .2, h2(i, 1) * w + 10, h], 6, 'rgba(0,0,0,.5)');
    g.fillStyle = '#c9c7c2'; g.beginPath(); g.ellipse(w / 2, h * .5, 120, 150, 0, 0, 6.283); g.fill();
    g.fillStyle = '#1a1a1a'; g.fillRect(w / 2 - 95, h * .42, 190, 24); g.fillRect(w / 2 - 12, h * .42, 24, 130);
    g.fillStyle = '#8f8d88'; g.beginPath(); g.moveTo(w / 2 - 20, h * .12); g.quadraticCurveTo(w / 2 + 150, h * -.05, w / 2 + 200, h * .25); g.lineTo(w / 2 + 10, h * .18); g.fill();
  } else {   // a crowd raising its arms against a pale sky
    grad(w, h, '#d4d2cd', '#77756f');
    for (let i = 0; i < 16; i++) { const x = (i + .5) * w / 16 + 10 * Math.sin(i * 3), s = .45 + .25 * h2(i, 5);
      dark(x, h + 40 + 60 * h2(i, 6), s, h2(i, 7) > .4 ? POSE.fist : P.stand, { w: 30, alpha: .9 }); }
  }
}
function draw(t) {
  g.fillStyle = '#000'; g.fillRect(0, 0, W, H);
  const red = t >= LOCK, cols = red ? [HOT, '#ff6f5e', '#ffd6cc', RED, '#ff9a7a'] : COLS;
  head(t, red ? { glowC: HOT, glowA: .34, brainCols: cols } : { brainCols: cols, glowC: '#7a5cf0' });
  brainBand(t, 1205, 1330, cols, .9);
  const c = CLIPS.find(c => t >= c[0] && t < c[1]);
  inWin(c ? seg(t, c[0], c[1]) : 0, (w, h) => {
    if (c) return clip(w, h, t, c[2]);
    const blk = BLOCKS.find(b => !b[2] && t >= b[0] && t < b[1]); if (blk) { rr(w / 2 - 110, h / 2 - 45, 220, 90, 0, '#f4f4f2'); return; }
    const p = PAGES.find(p => t >= p[0] && t < p[1]); if (!p) return;
    const last = p === PAGES[PAGES.length - 1];
    page(w, h, t, p, last ? w * .36 : w / 2);
    if (last) lockCard(w, h, t, LOCK, w * .8, h * .5, 1.55);
  }, '#000', 0);
  if (t >= LOCK && t < LOCK + .3) { g.fillStyle = `rgba(232,56,61,${.25 * (1 - seg(t, LOCK, LOCK + .3))})`; g.fillRect(0, 0, W, H); }
  fadeBlack(t, T.card - .35, .35, true);
  return [];
}
run({ DUR, T, EVENTS, draw, fonts: ['400 70px Gloock'] });
