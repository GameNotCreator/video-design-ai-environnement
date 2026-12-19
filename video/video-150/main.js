// video-150 v2 « I deleted the app » — the client wants the reel's own footage (DhCySZbzF82), trimmed (19/12).
// assemble.sh cuts assets/reel.mp4 to the KEEP segments below (25.6 s) and puts this page's render after them; mix.py cuts the
// reel's soundtrack the same way (the 'audio' event). This page draws only what follows the reel: its last frame (ENOUGH.)
// held and dimmed, our phone rising into it and locking (red padlock, 59:59), then the end card. Before TA it is black.
// v1 (the 2D redraw of the whole reel, with speaker.js) is in the git history.
import { g, W, H, seg, eo, eio, lerp, run, fadeBlack } from './kit.js';
import { lockCard } from './cards.js';

// assemble.sh never shows the reel's first 2 frames (its cover card names the man and his company): frame 2 is held instead.
const F = 30, KEEP = [[0, 132], [222, 354], [424, 480], [548, 818], [1004, 1136], [1315, 1361]];   // reel frames kept, [a, b)
const TA = KEEP.reduce((s, [a, b]) => s + b - a, 0) / F;                                         // 768 frames = 25.6 s
const CUTS = KEEP.slice(1).map(([a], i) => [KEEP[i][1] / F, a / F]);                           // in reel seconds, for mix.py
const LOCK = TA + .8, T = { card: TA + 2.0 }; T.logo = T.card + .25; const DUR = T.card + 3.3;
const EVENTS = [{ t: 0, type: 'audio', cuts: CUTS, end: KEEP.at(-1)[1] / F, fade: .25 }, { t: LOCK, type: 'lock' },
  { t: T.card, type: 'card' }, { t: T.logo, type: 'end' }];
const PY = 1345, PS = 2.0;   // the phone at rest: its top under ENOUGH. (text ends at y 1086), 59:59 above y 1480 (safe zone)
let last;

function draw(t) {
  if (t < TA) return [];
  g.drawImage(last, 0, 0, W, H);
  g.fillStyle = `rgba(0,0,0,${.45 * eio(seg(t, TA, TA + .35))})`; g.fillRect(0, 0, W, H);
  lockCard(W, H, t, LOCK, W / 2, lerp(H + 300, PY, eo(seg(t, TA + .05, TA + .5))), PS);
  if (t >= LOCK && t < LOCK + .3) { g.fillStyle = `rgba(232,56,61,${.22 * (1 - seg(t, LOCK, LOCK + .3))})`; g.fillRect(0, 0, W, H); }
  fadeBlack(t, T.card - .3, .3, true);
  return [];
}
run({ DUR, T, EVENTS, draw, noTag: true,
  preload: async () => { last = new Image(); last.src = 'assets/last.jpg'; await last.decode(); } });
