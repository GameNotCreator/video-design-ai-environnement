// video-129 « Lock in headlines » — the reel Dg-va1Rvwk5 redone in 2D on its own soundtrack (a spoken motivational clip).
// One newspaper page per beat, each headline with « lock in » in red; the camera drifts over the paper. Ours: the last page
// is our own headline, with the red padlock, and the reel's brand mark is gone; then the end card.
import { g, W, H, HOT, RED, seg, ss, eo, clamp, lerp, pop, paper, subtitle, setWords, wordsFrom, loadJSON, rr, ln, padlock, h2, fadeBlack, run } from './kit.js';
paper();
const T = { card: 18.05 }; T.logo = T.card + .25; const DUR = T.card + 3.3;
const LOCK = 17.25;
const EVENTS = [{ t: 0, type: 'audio', cuts: [], end: 18.02, fade: .3 }, { t: LOCK, type: 'lock' }, { t: T.card, type: 'card' }, { t: T.logo, type: 'end' }];
const BODY = 'The notification was muted. The deadline moved closer, as deadlines do. The headphones were on. Nothing was playing. Someone said one more video and was ignored. The coffee went cold. The library was seriously quiet. The phone was face down, the timer was set, and the lock in began. Officials say it may take a while, possibly until Thursday. Residents remembered why they picked up the phone. He closed the tabs and opened the book. ';
// [from, masthead, headline lines ('*' marks the red highlight), kind]
const PAGES = [
  [0.0, '', ['…and the *lock in* began.'], 'body'],
  [1.12, 'THE QUIET HERALD', ['Opinion:', 'just *lock in*'], 'head'],
  [2.25, 'WEEKEND EDITION', ['City asks residents', 'to *lock in* until the', 'work is done'], 'head'],
  [3.37, 'THE QUIET HERALD', ['Report: it is', 'time to *lock in*'], 'head'],
  [4.5, '', ['…as time to *lock in*. The', 'library was quiet.'], 'body'],
  [5.62, 'THE QUIET HERALD', ['*lock in*: phone', 'face down, timer on,', 'nobody talk to me'], 'head'],
  [6.75, 'THE DAILY FOCUS', ['Scientists confirm best', 'time to *lock in* was an', 'hour ago. Second best', 'is now.'], 'head'],
  [7.87, '', ['…and the *lock in* began. No', 'one remembered why.'], 'body'],
  [9.0, 'MORNING EDITION', ['Opinion:', 'just *lock in*'], 'head'],
  [10.12, 'THE DAILY FOCUS', ['City asks residents', 'to *lock in* until the', 'work is done'], 'head'],
  [11.25, 'WEEKEND EDITION', ['“No notifications.', 'No excuses.', 'Just *lock in*.”'], 'quote'],
  [12.37, 'WEEKEND REVIEW', ['Study: people', 'who *lock in* finish', 'things'], 'head'],
  [13.5, 'MORNING EDITION', ['Report: it is', 'time to *lock in*'], 'head'],
  [14.62, '', ['The plan was simple: one', 'hour, and *lock in*.'], 'body'],
  [15.75, 'THE QUIET HERALD', ['“I don’t need a', 'new plan. I need', 'to *lock in*.”'], 'quote'],
  [16.87, 'LATE EDITION', ['Phone *locked* until', 'the timer ends.', 'Nobody talk to him.'], 'lock'],
];
function columns(y0, y1, k, seed) {   // gray body text in narrow columns, the way a page looks from close
  g.save(); g.fillStyle = 'rgba(30,26,20,.55)'; g.font = '400 30px Crimson'; g.textAlign = 'left'; g.textBaseline = 'alphabetic';
  for (let c = 0; c < 3; c++) for (let r = 0; r * 36 + y0 < y1; r++) { const o = Math.floor(h2(seed + c, r) * 300); g.fillText(BODY.slice(o, o + 26), 40 + c * 350, y0 + r * 36); }
  g.restore();
}
function headline(lines, y, size, style) {
  g.save(); g.textBaseline = 'alphabetic'; g.textAlign = 'left';
  lines.forEach((l, i) => {
    const font = `${style === 'quote' ? 'italic ' : ''}400 ${size}px Crimson`; g.font = font; const parts = l.split('*');
    const tw = parts.reduce((s, p) => s + g.measureText(p).width, 0); let x = 540 - tw / 2; const yy = y + i * size * 1.12;
    parts.forEach((p, j) => { const w = g.measureText(p).width;
      if (j % 2) { rr(x - 6, yy - size * .78, w + 12, size * .98, 4, RED); g.fillStyle = '#fff'; g.strokeStyle = '#fff'; } else { g.fillStyle = '#141210'; g.strokeStyle = '#141210'; }
      g.lineWidth = 2.4; g.strokeText(p, x, yy); g.fillText(p, x, yy); x += w; });
  });
  g.restore();
}
function page(t, i) {
  const [a, mast, lines, kind] = PAGES[i], b = (PAGES[i + 1]?.[0] ?? T.card), k = seg(t, a, b);
  const z = lerp(1.0, 1.07, k), dx = (h2(i, 1) - .5) * 60 * k, dy = (h2(i, 2) - .5) * 40 * k;
  g.save(); g.translate(540 + dx, 960 + dy); g.scale(z, z); g.rotate((h2(i, 3) - .5) * .03); g.translate(-540, -960);
  const gr = g.createRadialGradient(540, 960, 200, 540, 960, 1300); gr.addColorStop(0, '#f1ece0'); gr.addColorStop(1, '#cfc8b8'); g.fillStyle = gr; g.fillRect(-100, -100, W + 200, H + 200);
  if (kind === 'body') {   // close on the body text, the line with « lock in » in the middle, the rest soft
    g.save(); g.filter = 'blur(3px)'; g.globalAlpha = .55; g.fillStyle = '#1b1712'; g.font = '400 64px Crimson';
    for (let r = -8; r < 9; r++) if (r !== 0 && r !== 1) { const o = Math.floor(h2(i, r + 20) * 280); g.fillText(BODY.slice(o, o + 24), 30 - 60 * h2(i, r), 960 + r * 86); }
    g.restore(); g.filter = 'none'; headline(lines, 960, 64, 'body');
  } else {
    g.save(); g.filter = 'blur(1.5px)'; columns(150, 700, 0, i * 7); columns(1180, 1880, 0, i * 7 + 3); g.restore(); g.filter = 'none';
    rr(150, 720, 780, 460, 0, '#f3eee3');
    g.fillStyle = '#141210'; g.font = '700 22px Figtree'; g.textAlign = 'center'; g.fillText(mast, 540, 762); ln([200, 778, 880, 778], 2, '#141210');
    const n = lines.length, size = n > 3 ? 66 : 76; headline(lines, 950 - (n - 1) * size * .56 + (kind === 'lock' ? 80 : 0), size, kind);
    ln([200, 1130, 880, 1130], 2, '#141210'); g.fillStyle = 'rgba(20,18,16,.6)'; g.font = 'italic 400 24px Crimson'; g.textAlign = 'center';
    g.fillText(kind === 'lock' ? 'Sources say the timer cannot be turned off before it ends.' : 'Officials say it may take a while, possibly until Thursday.', 540, 1162);
    if (kind === 'lock') { padlock(540, 812, 34, seg(t, LOCK - .25, LOCK)); }
  }
  const vg = g.createRadialGradient(540, 960, 500, 540, 960, 1250); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(40,30,20,.35)'); g.fillStyle = vg; g.fillRect(-100, -100, W + 200, H + 200);
  g.restore();
  const cut = seg(t, a, a + .12); if (cut < 1 && i > 0) { g.fillStyle = `rgba(255,255,255,${(1 - cut) * .5})`; g.fillRect(0, 0, W, H); }
}
function draw(t) {
  let i = 0; while (i + 1 < PAGES.length && t >= PAGES[i + 1][0]) i++;
  page(t, i); fadeBlack(t, T.card - .3, .3, true);
  const [, , lines] = PAGES[i];
  return [subtitle(t, 300), { id: 'head', text: lines.join(' ').replaceAll('*', ''), x0: 150, y0: 720, x1: 930, y1: 1180 }];
}
const asr = await loadJSON('assets/words.json');
setWords(wordsFrom(asr));
run({ DUR, T, EVENTS, draw, fonts: ['400 76px Crimson', 'italic 400 76px Crimson', '700 22px Figtree'] });
