// video-135 « Scoreboard » — the reel Dg-FSAsAv1K redone in 2D on paper, on its own soundtrack (times = the reel's, in seconds).
// Feeling behind at 21 usually means you're watching the wrong scoreboard: on your phone you see their best moments, never the
// five failed tries. The reel's « follow » line is cut from the audio (no call to follow another account).
// Ours: on « They stop checking other people's scoreboards » his phone locks (red padlock, 59:59); then the end card.
import { g, W, H, HOT, seg, ss, eo, clamp, lerp, pop, paper, bg, ground, figure, ghost, P, lerpPose, walkPose, phone, lockBeat, tag, big,
  subtitle, setWords, wordsFrom, loadJSON, ell, rr, rrs, ln, circ, rgba, run, fadeBlack, cutMap } from './kit.js';
paper();

const CUTS = [[53.2, 56.16]], f = rt => cutMap(CUTS)(rt) ?? CUTS[0][0];
const T = { card: f(61.1) }; T.logo = T.card + .25; const DUR = T.card + 3.3;
const LOCK = 42.5;
const GY = 1300, INK = '#121212', GRAY = '#9a9a9a';
const EVENTS = [{ t: 0, type: 'audio', cuts: CUTS, end: 61.0, fade: .4 }, { t: LOCK, type: 'lock' }, { t: T.card, type: 'card' }, { t: T.logo, type: 'end' }];

const BIG = [   // reel times
  [0.96, 3.56, ['FEELING BEHIND', 'AT *21?*'], 560, 100],
  [3.56, 4.92, ['WRONG', '*SCOREBOARD.*'], 560, 110],
  [5.14, 6.66, ['EVERYONE KNOWS', 'THE *FEELING.*'], 560, 92],
  [8.68, 9.34, ['A *CAR,*'], 460, 84],
  [9.34, 10.08, ['A *CAR,*', 'A *BUSINESS,*'], 460, 84],
  [10.08, 10.84, ['A *CAR,*', 'A *BUSINESS,*', 'A *FLAT.*'], 460, 80],
  [13.06, 15.18, ['SOCIAL', '*COMPARISON* THEORY'], 540, 88],
  [16.6, 20.5, ['LEON FESTINGER,', '*1954*'], 540, 96],
  [22.08, 24.76, ['WE *MEASURE*', 'OURSELVES'], 540, 104],
  [25.82, 27.54, ['NOT THEIR', '*LIVES.*'], 540, 110],
  [28.18, 29.36, ['THEIR *BEST*', '*MOMENTS.*'], 540, 104],
  [29.36, 30.88, ['THE LAUNCH,', 'NEVER *THE LOAN.*'], 540, 92],
  [31.86, 34.08, ['NEVER THE FIVE', '*FAILED TRIES.*'], 540, 92],
  [34.86, 37.74, ['YOUR BEHIND THE SCENES', 'VS. *THEIR TRAILER.*'], 540, 70],
  [37.96, 39.34, ['YOU *LOSE*', 'EVERY TIME.'], 540, 110],
  [42.1, 44.0, ['THEY STOP', '*CHECKING.*'], 520, 110],
  [44.42, 45.9, ['AND KEEP', 'THEIR *OWN.*'], 540, 110],
  [49.48, 51.2, ['A GAME YOU CAN', '*ACTUALLY WIN.*'], 540, 90],
  [51.64, 53.2, ['THE ONLY ONE', 'THAT *COMPOUNDS.*'], 540, 90],
  [56.86, 59.42, ['FEELING BEHIND', 'AT *21?*'], 560, 100],
  [59.42, 61.1, ['WRONG', '*SCOREBOARD.*'], 560, 110],
];
function headlines(t) {
  const out = [];
  for (const [ra, rb, lines, y, size] of BIG) { const a = f(ra), b = f(rb); if (t >= a && t < b) {
    big(lines, y, size, pop(t, a));
    out.push({ id: 'big', text: lines.join(' ').replaceAll('*', ''), x0: 70, y0: y - size * .6, x1: 1010, y1: y + size * (lines.length - .4) }); } }
  return out;
}

// ---- props (paper look: black ink, gray others, the hero's head ringed)
function halo(F, s, t) { for (let i = 0; i < 3; i++) { g.save(); g.globalAlpha = .45 - i * .12; circ(F.head[0], F.head[1], (34 + i * 16 + Math.sin(t * 2 + i) * 3) * s, INK, 2); g.restore(); } }
function hero(x, y, s, pose, t, opt = {}) { const F = figure(x, y, s, pose, opt); halo(F, s, t); return F; }
function card(x, y, w, h, draw, a = 1) { g.save(); g.globalAlpha *= a; rr(x - w / 2 + 8, y - h / 2 + 10, w, h, 18, 'rgba(0,0,0,.12)'); rr(x - w / 2, y - h / 2, w, h, 18, '#fbfaf6'); rrs(x - w / 2, y - h / 2, w, h, 18, INK, 5); draw && draw(x, y); g.restore(); }
const ico = {
  car: (x, y) => { rrs(x - 70, y - 10, 140, 44, 14, INK, 6); ln([x - 44, y - 10, x - 26, y - 44, x + 30, y - 44, x + 48, y - 10], 6, INK); circ(x - 40, y + 38, 14, INK, 6); circ(x + 40, y + 38, 14, INK, 6); },
  shop: (x, y) => { rrs(x - 60, y - 20, 120, 80, 6, INK, 6); ln([x - 70, y - 20, x - 55, y - 60, x + 55, y - 60, x + 70, y - 20], 6, INK); rrs(x - 18, y + 10, 36, 50, 4, INK, 5); },
  flat: (x, y) => { rrs(x - 50, y - 70, 100, 140, 6, INK, 6); for (let i = 0; i < 6; i++) rrs(x - 34 + (i % 2) * 40, y - 54 + Math.floor(i / 2) * 40, 28, 26, 3, INK, 4); },
  rocket: (x, y) => { g.beginPath(); g.moveTo(x, y - 70); g.quadraticCurveTo(x + 34, y - 30, x + 26, y + 30); g.lineTo(x - 26, y + 30); g.quadraticCurveTo(x - 34, y - 30, x, y - 70); g.strokeStyle = INK; g.lineWidth = 6; g.stroke(); circ(x, y - 18, 12, INK, 5); ln([x - 26, y + 10, x - 46, y + 40, x - 22, y + 30], 6, INK); ln([x + 26, y + 10, x + 46, y + 40, x + 22, y + 30], 6, INK); },
  sun: (x, y) => { circ(x, y - 10, 28, INK, 6); for (let i = 0; i < 8; i++) { const a = i * .785; ln([x + Math.cos(a) * 42, y - 10 + Math.sin(a) * 42, x + Math.cos(a) * 58, y - 10 + Math.sin(a) * 58], 5, INK); } ln([x - 70, y + 50, x - 30, y + 40, x + 10, y + 50, x + 50, y + 40, x + 70, y + 50], 5, INK); },
  tally: (x, y) => { for (let i = 0; i < 4; i++) ln([x - 45 + i * 24, y - 50, x - 45 + i * 24, y + 50], 7, INK); ln([x - 60, y + 36, x + 50, y - 36], 7, HOT); },
  loan: (x, y) => { g.fillStyle = INK; g.font = '900 40px Figtree'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('LOAN', x, y - 10); ln([x - 60, y + 34, x + 60, y + 34], 5, INK); },
};
function crowd(t, xs, s = 1, a = .85) { xs.forEach(([x, h], i) => ghost(x, GY, s * h, P.stand, a)); }

// ---- shots (reel time t until the cut; the last shot takes film time)
function opening(t) {   // 0–4.92: close on him — feeling behind at 21
  bg(t); ground(GY + 200, 0, W, 1, true);
  const F = hero(500, GY + 200, 2.0, lerpPose(P.stand, P.slump, .25), t);
  ghost(lerp(1180, 900, seg(t, .5, 3.5)), GY + 200, 1.2, walkPose(t * 6, 0), .6);
}
function feeling(t) {   // 4.92–6.66
  bg(t); ground(GY, 0, W, 1, true); hero(540, GY, 1.2, P.slump, t);
}
function feed(t) {   // 6.66–10.84: he opens his phone; someone his age has a car, a business, a flat
  bg(t); ground(GY, 0, W, 1, true); const F = hero(300, GY, 1.2, P.standPhone, t);
  phone(F.hand[0] + 20, F.hand[1] - 26, .45, -.1, { screen: 'off' });
  const k = pop(t, 7.0); g.save(); g.globalAlpha = k; rr(500, 700, 440, 700, 40, '#fbfaf6'); rrs(500, 700, 440, 700, 40, INK, 6); rr(660, 718, 120, 20, 10, INK);
  ell(550, 780, 22, 22, '#cfcfcf'); rr(584, 770, 140, 18, 9, '#cfcfcf');
  [[8.68, 'car'], [9.34, 'shop'], [10.08, 'flat']].forEach(([a, k_], i) => { if (t >= a) { const p = pop(t, a); g.save(); g.globalAlpha = p; rrs(530, 830 + i * 180, 380, 160, 16, INK, 5); ico[k_](640, 910 + i * 180); ghost(840, 970 + i * 180, .55, P.arms, .8); g.restore(); } });
  g.restore();
}
function theory(t) {   // 10.84–20.5: social comparison theory — Leon Festinger, 1954
  bg(t); ground(GY, 0, W, 1, true); hero(240, GY, 1.1, P.stand, t); crowd(t, [[480, 1], [680, .95], [880, 1.05]]);
  if (t >= 13.06 && t < 16.6) { g.save(); g.globalAlpha = pop(t, 13.06); tag(540, 760, 'SOCIAL COMPARISON THEORY', { size: 30, bg: INK, fg: '#f6f5f1' }); g.restore(); }
  if (t >= 16.6) card(540, 830, 420, 150, (x, y) => { g.fillStyle = INK; g.font = '800 44px Figtree'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('L. FESTINGER', x, y - 20); g.font = '600 28px Figtree'; g.fillText('Human Relations, 1954', x, y + 34); }, pop(t, 16.6));
}
function measure(t) {   // 20.5–24.76: we judge how we're doing against the people around us
  bg(t); ground(GY, 0, W, 1, true); const F = hero(220, GY, 1.0, P.stand, t);
  const xs = [[460, 1.1], [680, 1.25], [900, 1.4]]; crowd(t, xs);
  const k = seg(t, 21.0, 23.6); g.save(); g.setLineDash([12, 10]); xs.forEach(([x, h], i) => { const kk = clamp(k * 3 - i); if (kk <= 0) return; const top = GY - 205 * h; ln([F.head[0], F.head[1] - 34, lerp(F.head[0], x, kk), lerp(F.head[1] - 34, top, kk)], 4, HOT); }); g.restore();
}
function phoneLives(t) {   // 24.76–27.54: on your phone you're not seeing their lives
  bg(t); ground(GY, 0, W, 1, true); hero(200, GY, 1.0, P.standPhone, t);
  g.save(); rr(380, 730, 560, 700, 46, '#fbfaf6'); rrs(380, 730, 560, 700, 46, INK, 7); g.beginPath(); g.roundRect(394, 744, 532, 672, 36); g.clip();
  const k = seg(t, 25.3, 26.8); for (let i = 0; i < 3; i++) { const x = 500 + i * 160; ghost(x, 1300 - k * 260 * (i % 2 ? 1 : .8), 1, P.arms, .8); }
  g.restore();
}
function moments(t) {   // 27.54–34.08: their best moments — the launch, never the loan; the holiday, never the five failed tries
  bg(t); ground(GY, 0, W, 1, true);
  const flip1 = ss(seg(t, 29.9, 30.3)), flip2 = ss(seg(t, 31.86, 32.3));
  if (t < 30.88) { card(330, 1010, 360, 280, ico.rocket, pop(t, 28.18)); if (flip1 > 0) card(lerp(330, 740, flip1), 1060, 300, 220, ico.loan, flip1); }
  else { card(330, 1010, 360, 280, ico.sun, pop(t, 30.88)); if (flip2 > 0) card(lerp(330, 740, flip2), 1060, 300, 220, ico.tally, flip2); }
  ghost(330, GY, 1.0, P.arms, .8);
}
function trailer(t) {   // 34.08–37.74: you compare your behind the scenes to everyone else's trailer
  bg(t); ground(GY, 0, W, 1, true); const F = hero(260, GY, 1.1, P.point, t);
  g.save(); g.translate(F.hand[0] + 30, F.hand[1] - 20); rr(-40, -20, 80, 54, 6, INK); g.rotate(-.25 * (1 + Math.sin(t * 6) * .3)); rr(-40, -34, 80, 14, 3, INK); g.restore();
  ln([660, 0, 660, 700], 3, INK); ln([960, 0, 960, 700], 3, INK);
  rr(560, 700, 500, 340, 16, '#121212'); const gr = g.createLinearGradient(810, 700, 810, 1040); gr.addColorStop(0, 'rgba(255,255,255,.35)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = gr; g.beginPath(); g.moveTo(780, 710); g.lineTo(840, 710); g.lineTo(900, 1030); g.lineTo(720, 1030); g.fill();
  figure(810, 1010, .9, P.arms, { ink: '#f6f5f1', glowC: 'rgba(0,0,0,0)' });
}
function scoreboard(t) {   // 37.74–39.34: THEM 12 · YOU 2 — and you lose every time
  bg(t); ground(GY, 0, W, 1, true); hero(540, GY + 60, 1.0, P.slump, t);
  ln([400, 0, 400, 780], 3, INK); ln([680, 0, 680, 780], 3, INK);
  rr(300, 780, 480, 230, 18, INK); g.save(); g.fillStyle = '#f6f5f1'; g.textAlign = 'center'; g.font = '800 30px Figtree'; g.fillText('THEM', 420, 830); g.fillText('YOU', 660, 830);
  g.font = '900 130px Figtree'; g.fillText('12', 420, 970); g.fillStyle = HOT; g.fillText('2', 660, 970); g.restore(); ln([540, 800, 540, 990], 3, '#f6f5f1');
}
function stopChecking(t) {   // 39.34–45.9: they stop checking other people's scoreboards — the phone locks; they keep their own
  bg(t); ground(GY, 0, W, 1, true);
  if (t >= 41.94 && t < 43.5) { lockBeat(t, LOCK, 540, 1060, 1.9, 0); return; }
  const F = hero(520, GY, 1.2, t < 41.94 ? P.standPhone : P.stand, t);
  if (t < 41.94) phone(F.hand[0] + 22, F.hand[1] - 28, .5, -.1, { t });
  else phone(300, GY - 14, .45, Math.PI / 2, { screen: 'lock', timer: '' });
  if (t >= 44.42) clipboard(780, 1060, pop(t, 44.42), 0, 0);
}
function clipboard(x, y, a, c1, c2) {
  g.save(); g.globalAlpha = a; rr(x - 150, y - 200, 300, 400, 16, '#fbfaf6'); rrs(x - 150, y - 200, 300, 400, 16, INK, 6); rr(x - 50, y - 216, 100, 30, 8, INK);
  g.fillStyle = INK; g.font = '900 40px Figtree'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillText('MY SCORE', x - 120, y - 130);
  [[c1, 'Did the work', -40], [c2, 'Better than', 70]].forEach(([c, s, dy]) => { rrs(x - 120, y + dy - 20, 40, 40, 6, INK, 5); if (c > 0) { g.save(); g.globalAlpha *= c; ln([x - 112, y + dy, x - 102, y + dy + 12, x - 84, y + dy - 14], 7, HOT); g.restore(); }
    g.fillStyle = INK; g.font = '700 30px Figtree'; g.fillText(s, x - 66, y + dy); });
  g.font = '700 30px Figtree'; g.fillText('last month', x - 66, y + 106); g.restore();
}
function myScore(t) {   // 45.9–49.16: did I do the work today? am I better than last month?
  bg(t); ground(GY, 0, W, 1, true); hero(300, GY, 1.2, P.point, t);
  clipboard(720, 1000, 1, ss(seg(t, 46.38, 46.7)), ss(seg(t, 48.28, 48.6)));
}
function compounds(t) {   // 49.16–53.2: a game you can actually win — the only one that compounds
  bg(t);
  const curve = x => GY + 40 - Math.pow(x / W, 2.6) * 620;
  g.beginPath(); for (let x = 0; x <= W; x += 20) x ? g.lineTo(x, curve(x)) : g.moveTo(x, curve(x)); g.strokeStyle = INK; g.lineWidth = 6; g.stroke();
  const k = seg(t, 49.3, 53.2), x = lerp(240, 900, ss(k)); hero(x, curve(x), 1.0, walkPose(t * 6, .2), t);
  crowd(t, [[140, .7], [230, .75], [330, .7]], 1, .6);
}
function reprise(t) {   // film f(56.16) → card: feeling behind at 21 means you're watching the wrong scoreboard
  bg(t); ground(GY, 0, W, 1, true); hero(540, GY, 1.4, P.stand, t);
  phone(330, GY - 14, .45, Math.PI / 2, { screen: 'lock', timer: '' });
}

const SHOTS = [[0, opening], [4.92, feeling], [6.66, feed], [10.84, theory], [20.5, measure], [24.76, phoneLives], [27.54, moments], [34.08, trailer],
  [37.74, scoreboard], [39.34, stopChecking], [45.9, myScore], [49.16, compounds], [56.16, reprise]].map(([a, fn]) => [f(a), fn]);
function draw(t) {
  let s = SHOTS[0][1]; for (const [a, fn] of SHOTS) if (t >= a) s = fn; s(t);
  fadeBlack(t, T.card - .35, .35, true);
  const boxes = headlines(t); boxes.push(subtitle(t, 300));
  return boxes;
}

const asr = await loadJSON('assets/words.json');
setWords(wordsFrom(asr, CUTS));
run({ DUR, T, EVENTS, draw });
