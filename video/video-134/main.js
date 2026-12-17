// video-134 « Snake » — the reel Dg3DO_syRKq redone in 2D on its own soundtrack (times = the reel's, in seconds).
// A snakebite: it's not the bite that kills you, it's running after the snake. Someone hurt you and you keep chasing them
// (their profile at 2 a.m., the fight replayed in the shower). Ours: on « Mute them, close the tab » his phone locks (red
// padlock, 59:59); then the end card.
import { g, W, H, HOT, seg, ss, eo, clamp, lerp, pop, bg, ground, figure, ghost, P, lerpPose, walkPose, phone, lockBeat, bed, bubble,
  tag, big, subtitle, setWords, wordsFrom, loadJSON, ell, rr, rrs, ln, circ, glow, rgba, setGlow, noGlow, run, fadeBlack } from './kit.js';

const T = { card: 61.3 }; T.logo = T.card + .25; const DUR = T.card + 3.3;
const LOCK = 54.62;
const GY = 1300;
const EVENTS = [{ t: 0, type: 'audio', cuts: [], end: 61.2, fade: .4 }, { t: LOCK, type: 'lock' }, { t: T.card, type: 'card' }, { t: T.logo, type: 'end' }];

const BIG = [
  [1.72, 3.64, ['IT\'S NOT THE BITE', 'THAT *KILLS* YOU.'], 560, 84],
  [3.64, 5.36, ['WHAT ACTUALLY', '*KILLS* YOU...'], 760, 100],
  [5.36, 6.6, ['IS *RUNNING.*'], 760, 120],
  [7.3, 9.3, ['EVERY STEP PUMPS', 'THE *VENOM* DEEPER.'], 540, 80],
  [9.3, 11.8, ['SOMEONE', '*HURT* YOU.'], 540, 104],
  [12.32, 13.64, ['THEIR PROFILE', '*AT 2 A.M.*'], 540, 96],
  [15.42, 17.38, ['AND THIS TIME,', '*YOU WIN.*'], 540, 96],
  [19.12, 20.26, ['NEVER *SENT.*'], 540, 110],
  [20.38, 22.62, ['EVERY CHECK IS', 'ANOTHER *STEP.*'], 540, 92],
  [23.26, 24.88, ['YOUR *WHOLE DAY.*'], 540, 100],
  [25.68, 27.76, ['THE FIRST THING.', '*AND THE LAST.*'], 540, 88],
  [27.96, 29.32, ['NOT EVEN *THINKING*', 'ABOUT YOU.'], 540, 84],
  [30.44, 32.2, ['20 YEARS OF', '*SNAKEBITES.*'], 500, 92],
  [32.2, 35.72, ['ABOUT *1 IN 3*'], 500, 120],
  [36.78, 38.5, ['FIRST AID:', '*ONE RULE.*'], 540, 96],
  [38.5, 39.3, ['STAY *STILL.*'], 540, 120],
  [39.3, 41.92, ['DON\'T *RUN.*'], 540, 120],
  [41.92, 43.68, ['MOVING MAKES IT', '*WORSE.*'], 540, 96],
  [43.68, 45.54, ['IT NEVER FEELS', 'LIKE *POISON.*'], 540, 92],
  [49.76, 51.74, ['IT WORKS', '*BOTH WAYS.*'], 540, 104],
  [51.74, 53.92, ['STOP CHASING,', 'IT *STOPS* SPREADING.'], 540, 82],
  [53.92, 55.7, ['MUTE THEM.', '*CLOSE THE TAB.*'], 520, 96],
  [57.68, 58.78, ['THE SNAKE', '*ALREADY LEFT.*'], 540, 92],
  [59.4, 61.3, ['THE ONLY ONE STILL', 'RUNNING *IS YOU.*'], 540, 82],
];
function headlines(t) {
  const out = [];
  for (const [a, b, lines, y, size] of BIG) if (t >= a && t < b) {
    big(lines, y, size, pop(t, a));
    out.push({ id: 'big', text: lines.join(' ').replaceAll('*', ''), x0: 70, y0: y - size * .6, x1: 1010, y1: y + size * (lines.length - .4) });
  }
  return out;
}

// ---- props
function snake(x, y, len, t, dir = 1, a = 1) {   // a white snake slithering along the ground, head at (x, y)
  g.save(); g.globalAlpha *= a; setGlow('rgba(255,255,255,.7)', 12); g.beginPath();
  for (let i = 0; i <= 30; i++) { const d = i / 30 * len; g.lineTo(x - dir * d, y - 8 - Math.sin(i * .7 - t * 9) * 9 * (i / 30 + .3)); }
  g.strokeStyle = '#f6f6f4'; g.lineWidth = 9; g.lineCap = 'round'; g.lineJoin = 'round'; g.stroke();
  ell(x + dir * 6, y - 10, 15, 10, '#f6f6f4'); noGlow(); ell(x + dir * 10, y - 13, 3, 3, '#111'); g.restore();
}
function strike(x, y, k) {   // snake rearing up and biting at (x, y)
  g.save(); setGlow('rgba(255,255,255,.7)', 12); const hx = lerp(x + 150, x + 10, eo(k)), hy = lerp(y - 90, y - 10, eo(k));
  g.beginPath(); g.moveTo(x + 330, y - 6); g.bezierCurveTo(x + 250, y - 2, x + 230, y - 30, x + 210, y - 60); g.quadraticCurveTo(x + 190, y - 110, hx + 20, hy - 4);
  g.strokeStyle = '#f6f6f4'; g.lineWidth = 11; g.lineCap = 'round'; g.stroke(); ell(hx, hy, 20, 12, '#f6f6f4', -.3); noGlow();
  if (k > .9) ln([hx - 20, hy, hx - 34, hy - 6, hx - 40, hy + 2], 3, HOT); g.restore();
}
function runner(x, y, s, t, venom = 0, opt = {}) {   // running in place; venom 0..1 shows red in the legs
  const pose = walkPose(t * 11, 1); figure(x, y, s, pose, opt);
  if (venom > 0) { g.save(); g.globalAlpha = venom; figure(x, y, s, pose, { ...opt, red: 'legs' }); g.restore(); }
}
function ticks(t, y = GY, speed = 900) { for (let i = 0; i < 9; i++) { const x = ((i * 150 - t * speed) % 1350 + 1350) % 1350 - 120; ln([x, y + 26, x + 50, y + 26], 4, 'rgba(246,246,244,.3)'); } }
function bottle(x, y, s, label) {
  g.save(); g.translate(x, y); g.scale(s, s); setGlow('rgba(255,255,255,.7)', 14);
  g.beginPath(); g.moveTo(-30, -250); g.lineTo(30, -250); g.lineTo(30, -190); g.quadraticCurveTo(120, -160, 120, -60); g.lineTo(120, 60); g.quadraticCurveTo(120, 100, 80, 100); g.lineTo(-80, 100); g.quadraticCurveTo(-120, 100, -120, 60); g.lineTo(-120, -60); g.quadraticCurveTo(-120, -160, -30, -190); g.closePath();
  g.save(); g.clip(); g.fillStyle = HOT; g.fillRect(-130, -110, 260, 220); g.restore(); g.strokeStyle = '#f6f6f4'; g.lineWidth = 7; g.stroke(); noGlow();
  rr(-34, -290, 68, 44, 8, '#b98a5a');
  rr(-90, -40, 180, 100, 10, '#f6f1e8'); if (label) { g.fillStyle = '#111'; g.font = `900 ${label.length > 8 ? 24 : 32}px Figtree`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(label, 0, 10); }
  g.restore();
}
function moonSun(t, night) { const X = 870, Y = 820; if (night < .5) { glow(X, Y, 120, '#ffffff', .25); circ(X, Y, 34, '#f6f6f4', 5); for (let i = 0; i < 8; i++) { const a = i * .785; ln([X + Math.cos(a) * 50, Y + Math.sin(a) * 50, X + Math.cos(a) * 68, Y + Math.sin(a) * 68], 5, '#f6f6f4'); } }
  else { ell(X, Y, 40, 40, '#f6f6f4'); ell(X + 18, Y - 12, 36, 36, '#0b0b0d'); } }

// ---- shots
function bite(t) {   // 0–3.64: the bite
  bg(t); ground(GY); const F = figure(420, GY, 1.4, lerpPose(P.stand, P.slump, ss(seg(t, .7, 1.2)) * .4));
  strike(F.foot[0] + 10, GY - 30, seg(t, .3, .66));
  if (t > .66) { glow(F.foot[0] + 10, GY - 40, 70, HOT, .5); ell(F.foot[0] + 10, GY - 40, 8, 8, HOT); }
}
function killsYou(t) {   // 3.64–6.6: what actually kills you is running
  bg(t); if (t > 5.36) { ground(GY, 0, W, .5); runner(540, GY, .9, t, 0); ticks(t); }
}
function venom(t) {   // 6.6–9.3: every step pumps the venom deeper
  bg(t); ground(GY); ticks(t); runner(540, GY, 1.4, t, seg(t, 7.4, 8.6));
}
function hurt(t) {   // 9.3–11.8: someone hurt you, and you keep chasing
  bg(t); ground(GY);
  const go = seg(t, 10.5, 11.8); ghost(lerp(720, 1100, go), GY, 1.2, go > 0 ? walkPose(t * 7, .3) : P.stand, .55);
  if (t < 10.5) { figure(380, GY, 1.3, P.stand); if (t > 9.46) { const k = pop(t, 9.46); glow(380, GY - 200, 90 * k, HOT, .5); ln([340, GY - 220, 420, GY - 180], 8, HOT); } }
  else runner(lerp(380, 640, go), GY, 1.3, t, .5);
}
function profile(t) {   // 11.8–13.64: their profile at 2 a.m.
  bg(t); ground(GY); bed(150, GY, 380, 1); const F = figure(360, GY - 80, 1, P.phone);
  phone(F.hand[0] + 10, F.hand[1] - 20, .4, -.1, { screen: 'off' }); glow(F.hand[0], F.hand[1] - 20, 80, '#ffffff', .2);
  g.save(); g.globalAlpha = pop(t, 12.1); phone(780, 1000, 1.7, 0, { screen: (x, y, w, h) => {
    g.fillStyle = '#16161a'; g.fillRect(x, y, w, h); ell(x + w / 2, y + 60, 34, 34, '#5a5a62'); rr(x + w / 2 - 50, y + 104, 100, 12, 6, '#3a3a42');
    for (let i = 0; i < 9; i++) rr(x + 10 + (i % 3) * (w - 20) / 3 + 2, y + 140 + Math.floor(i / 3) * 62, (w - 20) / 3 - 4, 58, 4, '#3a3a42'); } }); g.restore();
  g.save(); g.fillStyle = '#f6f6f4'; g.font = '900 40px Figtree'; g.textAlign = 'center'; g.fillText('2:00', 780, 1300); g.restore();
}
function shower(t) {   // 13.64–17.38: he replays the fight in the shower — and this time he wins
  bg(t); ground(GY);
  g.save(); setGlow('rgba(255,255,255,.6)', 10); ln([300, GY, 300, 700, 420, 700, 420, 740], 7, '#f6f6f4'); ell(420, 750, 40, 12, '#f6f6f4'); noGlow(); g.restore();
  for (let i = 0; i < 16; i++) { const x = 390 + (i % 8) * 10 + (i > 7 ? 5 : 0), y = 770 + ((t * 900 + i * 61) % 500); ln([x, y, x - 2, y + 24], 3, 'rgba(190,220,255,.45)'); }
  figure(440, GY, 1.2, t < 16.6 ? P.stand : lerpPose(P.stand, P.arms, ss(seg(t, 16.6, 16.9))));
  const k = pop(t, 14.0); if (k > 0) { bubble(780, 820, 210, 150, k); [[690, 900], [870, 900]].forEach(([x, y], i) => figure(x, y, .5, t > 16.6 && i ? lerpPose(P.stand, P.slump, 1) : (t > 16.6 ? P.arms : P.point), { flip: i === 1, alpha: k, w: 22 })); }
}
function message(t) {   // 17.38–20.26: the perfect message, never sent
  bg(t); const typed = 'I just think you should know that what you did really'.slice(0, Math.floor(seg(t, 17.5, 18.9) * 54));
  const gone = seg(t, 19.2, 19.9), txt = typed.slice(0, Math.floor(typed.length * (1 - gone)));
  g.save(); setGlow('rgba(255,255,255,.7)', 16); rr(250, 640, 580, 900, 50, '#0d0d10'); rrs(250, 640, 580, 900, 50, '#f6f6f4', 6); noGlow();
  rr(290, 1330, 420, 90, 26, '#2a2a30'); rr(722, 1340, 70, 70, 35, gone > 0 ? '#3a3a42' : HOT);
  g.fillStyle = '#f6f6f4'; g.font = '600 30px Figtree'; g.textAlign = 'left'; g.textBaseline = 'top';
  const words = txt.split(' '); let line = '', y = 1110; const lines = []; for (const w of words) { if (g.measureText(line + ' ' + w).width > 380) { lines.push(line); line = w; } else line = line ? line + ' ' + w : w; } lines.push(line);
  lines.slice(-6).forEach((l, i, arr) => g.fillText(l, 310, 1320 - (arr.length - i) * 38));
  g.restore();
}
function everyCheck(t) {   // 20.26–22.62: every check is another step
  bg(t); ground(GY); ticks(t); runner(600, GY, 1.3, t, .8);
  for (let i = 0; i < 3; i++) if (t > 20.7 + i * .5) phone(120 + i * 90, GY - 40, .32, 0, { t, badge: i + 1 });
  snake(lerp(1100, 900, seg(t, 20.3, 22)), GY, 230, t, -1);
}
function wholeDay(t) {   // 22.62–29.32: the chasing becomes the whole day — sun, moon; they're asleep, not thinking about you
  bg(t); ground(GY); ticks(t);
  const night = t > 25.9 ? 1 : 0; moonSun(t, night);
  if (t < 27.76) { runner(520, GY, 1.3, t, 1); if (t > 24.88) { const k = pop(t, 24.88); bubble(660, 900, 90, 70, k); g.save(); g.globalAlpha = k; ell(660, 885, 22, 22, '#9a9aa0'); g.beginPath(); g.ellipse(660, 930, 38, 26, 0, Math.PI, 0); g.fillStyle = '#9a9aa0'; g.fill(); g.restore(); } }
  else { runner(300, GY, 1.1, t, 1); bed(560, GY, 380, 1); ghost(760, GY - 82, 1, P.lie, .7); g.save(); g.fillStyle = 'rgba(246,246,244,.7)'; g.font = '900 36px Figtree'; ['z', 'z', 'z'].forEach((z, i) => g.fillText(z, 900 + i * 22, GY - 160 - i * 34 - ((t * 30) % 20))); g.restore(); }
}
const RED10 = [1, 4, 8, 9, 13, 17, 20, 24, 26, 29];
function research(t) {   // 29.32–35.72: 20 years of snakebite cases — about 1 in 3 went after the snake
  bg(t);
  const k = t < 32.32 ? 0 : eo(seg(t, 32.32, 33.4));
  for (let i = 0; i < 30; i++) { const c = i % 6, r = Math.floor(i / 6), x = 200 + c * 136, y = 760 + r * 140, red = RED10.includes(i) && k > RED10.indexOf(i) / 10;
    g.save(); g.globalAlpha = pop(t, 29.6 + i * .03); if (red) { setGlow(rgba(HOT, .9), 18); ell(x, y, 30, 30, HOT); noGlow(); ln([x - 20, y - 20, x + 20, y + 20], 6, '#111'); ln([x + 20, y - 20, x - 20, y + 20], 6, '#111'); } else { ell(x - 10, y, 7, 7, 'rgba(246,246,244,.6)'); ell(x + 10, y, 7, 7, 'rgba(246,246,244,.6)'); } g.restore(); }
  g.save(); g.fillStyle = 'rgba(246,246,244,.55)'; g.font = '600 24px Figtree'; g.textAlign = 'center'; g.fillText('University of Florida, 20 years of snakebite cases', 540, 1500); g.restore();
}
function stayStill(t) {   // 35.72–43.68: first aid has one rule — stay still, don't run; moving makes it worse
  bg(t); ground(GY);
  if (t < 40.14) { const F = figure(540, GY, 1.5, P.stand); glow(F.foot[0], GY - 30, 60, HOT, .4); ell(F.foot[0], GY - 30, 7, 7, HOT); return; }
  figure(300, GY, 1.1, P.stand); g.save(); g.setLineDash([10, 10]); g.beginPath(); g.ellipse(300, GY - 120, 90, 190, 0, 0, Math.PI * 2); g.strokeStyle = 'rgba(246,246,244,.5)'; g.lineWidth = 3; g.stroke(); g.restore(); tag(300, GY + 70, 'STILL', { size: 26 });
  runner(740, GY, 1.1, t, seg(t, 41.9, 43.0)); if (t > 42.6) { const k = pop(t, 42.6); g.save(); g.globalAlpha = k; ln([640, GY - 280, 840, GY - 20], 12, HOT); ln([840, GY - 280, 640, GY - 20], 12, HOT); g.restore(); }
}
function poison(t) {   // 43.68–49.76: it never feels like poison — it feels like closure, justice, one more answer
  bg(t); ground(GY); const reach = ss(seg(t, 45.5, 46.2));
  figure(260, GY, 1.2, lerpPose(P.stand, P.point, reach), { red: 'legs' });
  const label = t < 46.06 ? '' : t < 46.96 ? 'CLOSURE' : t < 48.56 ? 'JUSTICE' : 'ONE MORE ANSWER';
  bottle(700, GY - 130, 1.3, label);
}
function bothWays(t) {   // 49.76–53.92: the second you stop chasing, it stops spreading
  bg(t); ground(GY); const stop = ss(seg(t, 51.6, 52.0));
  if (stop < 1) ticks(t * (1 - stop * .9));
  const v = 1 - seg(t, 52.7, 53.8);
  if (t < 51.74) runner(540, GY, 1.4, t, 1); else { figure(540, GY, 1.4, P.stand); g.save(); g.globalAlpha = v; figure(540, GY, 1.4, P.stand, { red: 'legs' }); g.restore(); }
}
function mute(t) {   // 53.92–55.7: mute them, close the tab — the phone locks
  bg(t); lockBeat(t, LOCK, 540, 1040, 1.9, 0);
}
function storyEnds(t) {   // 55.7–58.78: let the story end without you; the snake already left
  bg(t); ground(GY); figure(320, GY, 1.3, P.stand); phone(140, GY - 14, .4, Math.PI / 2, { screen: 'lock', timer: '' });
  ghost(lerp(700, 1150, seg(t, 55.8, 58.0)), GY, 1.1, walkPose(t * 7, .2), .5 * (1 - seg(t, 57.4, 58.0)));
  if (t > 57.0) snake(lerp(760, 1250, seg(t, 57.0, 58.7)), GY, 230, t, 1);
}
function stillRunning(t) {   // 58.78–61.3: the only one still running is you — he stands; his ghost keeps running off
  bg(t); ground(GY); figure(320, GY, 1.3, P.stand); phone(140, GY - 14, .4, Math.PI / 2, { screen: 'lock', timer: '' });
  if (t > 59.4) { const k = seg(t, 59.4, 61.2); ghost(lerp(440, 1150, k), GY, 1.3, walkPose(t * 11, 1), .55 * (1 - k * .6)); }
}

const SHOTS = [[0, bite], [3.64, killsYou], [6.6, venom], [9.3, hurt], [11.8, profile], [13.64, shower], [17.38, message], [20.26, everyCheck],
  [22.62, wholeDay], [29.32, research], [35.72, stayStill], [43.68, poison], [49.76, bothWays], [53.92, mute], [55.7, storyEnds], [58.78, stillRunning]];
function draw(t) {
  let s = SHOTS[0][1]; for (const [a, f] of SHOTS) if (t >= a) s = f; s(t);
  fadeBlack(t, T.card - .35, .35, true);
  const boxes = headlines(t); boxes.push(subtitle(t, 300));
  return boxes;
}

const asr = await loadJSON('assets/words.json');
const words = []; for (const w of wordsFrom(asr, [], 1e9, { '.m.': 'a.m.' })) { const s = w[2].trim(); if (s === 'a.m.' && words.length && words[words.length - 1][2].trim() === 'a') { words[words.length - 1][2] = 'a.m.'; words[words.length - 1][1] = w[1]; } else words.push(w); }
setWords(words);
run({ DUR, T, EVENTS, draw });
