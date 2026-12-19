// video-143 « Wake up, stop scrolling » — the reel DeHSxC9tLqO redone in 2D on its own soundtrack (times = the reel's).
// A thumb flicks through a feed; black; then a hooded figure, alone in grey places (a field, a row of trees, a park where
// he shadowboxes, a wet road in the fog, monkey bars, an underpass where he does burpees), while a voice tells him to
// wake up and stop scrolling, one word at a time. Ours: on « Focus! Lock in! » his phone fills the frame and locks (red
// padlock, 59:59); then the end card. The feed is generic: no real account, no logo, its quotes put into English.
import { g, W, H, HOT, RED, seg, eo, ss, lerp, clamp, h2, ln, ell, rr, rrs, circ, glow, run, fadeBlack, figure, P, lerpPose, walkPose, phone, padlock, fmtTimer, rgba } from './kit.js';
import { grad, font, txt, POSE } from './cards.js';

const T = { card: 52.9 }; T.logo = T.card + .25; const DUR = T.card + 3.3;
const PH = 35.8, LOCK = 37.35, BACK = 38.2;   // the phone fills the frame on « Focus! », locks on « Lock in! »
const EVENTS = [{ t: 0, type: 'audio', cuts: [], end: 52.9, fade: .4 }, { t: LOCK, type: 'lock' }, { t: T.card, type: 'card' }, { t: T.logo, type: 'end' }];
const INK = '#0b0b0c';

function hooded(x, y, s, pose, opt = {}) {   // the hooded figure: a dark, bulky silhouette with a hood
  const f = figure(x, y, s, pose, { ink: INK, glowC: 'rgba(0,0,0,0)', w: 30, backDim: 1, ...opt });
  ell(f.head[0] - 8 * s * (opt.flip ? -1 : 1), f.head[1] - 6 * s, 42 * s, 44 * s, INK);
  return f;
}
function sky(top, bot, gy, ground) { const gr = g.createLinearGradient(0, 0, 0, gy); gr.addColorStop(0, top); gr.addColorStop(1, bot); g.fillStyle = gr; g.fillRect(0, 0, W, gy); g.fillStyle = ground; g.fillRect(0, gy, W, H - gy); }
function vignette(a = .55) { const v = g.createRadialGradient(540, 900, 300, 540, 960, 1200); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, `rgba(0,0,0,${a})`); g.fillStyle = v; g.fillRect(0, 0, W, H); }
function tree(x, y, s, bare = false) {   // a dark tree; bare = winter branches
  g.save(); g.translate(x, y); g.scale(s, s); g.strokeStyle = INK; g.lineCap = 'round';
  g.lineWidth = 26; g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -320); g.stroke();
  if (bare) { const br = (x0, y0, a, l, w, d) => { if (d > 5) return; const x1 = x0 + Math.sin(a) * l, y1 = y0 - Math.cos(a) * l; g.lineWidth = w; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke(); br(x1, y1, a - .45 + .1 * Math.sin(d * 3 + x0), l * .72, w * .62, d + 1); br(x1, y1, a + .4, l * .7, w * .62, d + 1); }; br(0, -300, -.2, 160, 18, 0); br(0, -260, .5, 140, 14, 1); }
  else { g.fillStyle = INK; [[0, -420, 150], [-110, -360, 110], [110, -360, 110], [-60, -500, 100], [70, -500, 100]].forEach(([cx, cy, r]) => { g.beginPath(); g.arc(cx, cy, r, 0, 6.283); g.fill(); }); }
  g.restore();
}

// ---------- 0–4.5: the feed (each post 0.5 s, flicked up)
function ui() {   // a generic reels interface: right column of actions, an account line and a caption
  g.save(); g.globalAlpha = .9; const x = 1000;
  g.strokeStyle = '#fff'; g.lineWidth = 6; g.beginPath(); g.moveTo(x, 1200); g.bezierCurveTo(x - 40, 1170, x - 30, 1130, x, 1150); g.bezierCurveTo(x + 30, 1130, x + 40, 1170, x, 1200); g.stroke();
  circ(x, 1300, 26, '#fff', 6); g.beginPath(); g.moveTo(x - 24, 1400); g.lineTo(x + 26, 1380); g.lineTo(x - 4, 1428); g.closePath(); g.stroke();
  [1490, 1505, 1520].forEach(y => ell(x, y, 4, 4, '#fff'));
  ell(80, 1640, 30, 30, '#d9d9d9'); rr(126, 1626, 220, 28, 10, 'rgba(255,255,255,.85)'); rr(366, 1622, 110, 36, 10, 'rgba(255,255,255,.25)'); rr(50, 1690, 520, 22, 8, 'rgba(255,255,255,.55)');
  g.restore();
}
const POSTS = [
  () => { sky('#1a2533', '#0b1118', 1100, '#07090c'); for (let i = 0; i < 6; i++) { const k = i / 6; ln([lerp(-200, 500, k), lerp(1900, 1100, k), lerp(-200, 500, k), lerp(1500, 950, k)], 10 * (1 - k) + 3, '#1b2229'); glow(lerp(-200, 500, k), lerp(1500, 950, k), 120 * (1 - k) + 30, '#ffd38a', .5); } ln([-200, 1650, 560, 1080], 8, '#2a3440'); },
  () => { g.fillStyle = '#060606'; g.fillRect(0, 0, W, H); ['5:00', '5:30', '7:00', '8:00', '10:00', '12:00', '17:00', '20:00', '21:00', '21:30', '22:30'].forEach((s, i) => { txt(s, 330, 330 + i * 96, font(800, 66), '#fff', 'right'); ell(400, 330 + i * 96, 26, 26, ['#ff6b4a', '#ffd34a', '#7fd47f', '#6ab0ff', '#c58cff'][i % 5]); }); },
  () => { g.fillStyle = '#1aa3a8'; g.fillRect(0, 0, W, H); tree(540, 1300, 1.6); g.fillStyle = '#0d6f73'; g.fillRect(0, 1300, W, 620); },
  () => { const gr = g.createLinearGradient(0, 0, W, H); gr.addColorStop(0, '#d9a3b5'); gr.addColorStop(.5, '#7a5a4e'); gr.addColorStop(1, '#2a3a5a'); g.fillStyle = gr; g.fillRect(0, 0, W, H); },
  () => { g.fillStyle = '#050505'; g.fillRect(0, 0, W, H); txt('“I’d never get hooked', 540, 330, font(500, 50, 'Crimson'), '#fff'); txt('on training like you.”', 540, 392, font(500, 50, 'Crimson'), '#fff'); txt('I know. Discipline', 540, 1130, font(500, 48, 'Crimson'), '#fff'); txt('isn’t for everyone.', 540, 1190, font(500, 48, 'Crimson'), '#fff'); hooded(540, 980, 1, P.stand, { alpha: .35 }); },
  () => { sky('#0c1622', '#16263a', 900, '#0a1520'); g.fillStyle = '#05080c'; g.beginPath(); g.moveTo(0, 900); for (let x = 0; x <= W; x += 60) g.lineTo(x, 860 - 40 * h2(x, 3)); g.lineTo(W, 900); g.fill(); for (let i = 0; i < 20; i++) ln([h2(i, 1) * W, 950 + h2(i, 2) * 800, h2(i, 1) * W + 80, 950 + h2(i, 2) * 800], 2, 'rgba(160,190,220,.25)'); },
  () => { sky('#9fb1bd', '#c8cfd2', 760, '#6b6f6e'); g.fillStyle = '#3d4142'; g.beginPath(); g.moveTo(380, 760); g.lineTo(700, 760); g.lineTo(1080, 1920); g.lineTo(0, 1920); g.fill(); for (let i = 0; i < 6; i++) rr(530, 820 + i * 170, 20, 90, 4, '#e8e8e2'); },
  () => { g.fillStyle = '#060606'; g.fillRect(0, 0, W, H); txt('“Chase the hard thing.', 540, 840, font(500, 50, 'Crimson'), '#fff'); txt('The easy one has a line.”', 540, 902, font(500, 50, 'Crimson'), '#fff'); },
  () => { const gr = g.createLinearGradient(0, 0, 0, 1100); gr.addColorStop(0, '#2a0f08'); gr.addColorStop(1, '#ff7a2a'); g.fillStyle = gr; g.fillRect(0, 0, W, 1100); g.fillStyle = '#4a2a14'; g.fillRect(0, 1100, W, 820);
    for (let i = 0; i < 12; i++) tree(i * 100 + 20 * h2(i, 2), 1110, .35 + .15 * h2(i, 3)); hooded(560, 1500, 1.3, walkPose(1.2)); },
];
function feed(t) {
  const i = Math.min(8, Math.floor(t / .5)), k = ss(seg(t, i * .5 + .36, i * .5 + .5));
  [[i, -k * H], [i + 1, H - k * H]].forEach(([j, off]) => { if (j > 8 || (j === i + 1 && k <= 0)) return; g.save(); g.translate(0, off); POSTS[j](); ui(); g.restore(); });
}
// ---------- the grey places
function field(t) { sky('#5d6266', '#8e9294', 1280, '#141516'); hooded(560, 1330, 1.05, { ...P.stand, hd: .1 }, { flip: true }); vignette(); }
function treesRoad(t) { sky('#3c4046', '#5b5f63', 1150, '#1d1e20'); for (let i = 0; i < 7; i++) tree(-40 + i * 120, 1180 - i * 18, .9 - i * .07, false);
  g.fillStyle = '#2b2c2e'; g.beginPath(); g.moveTo(520, 1150); g.lineTo(640, 1150); g.lineTo(1080, 1920); g.lineTo(200, 1920); g.fill(); hooded(560, 1500, 1.0, P.stand, { flip: true }); vignette(); }
function park(t) {   // shadowboxing by the pull-up bars
  sky('#525a62', '#7d8388', 1180, '#1b1d1f'); g.fillStyle = '#3b4045'; g.beginPath(); g.moveTo(900, 1180); g.arc(960, 1180, 60, Math.PI, 0); g.fill();
  for (let i = 0; i < 5; i++) { const x = 40 + i * 70; ln([x, 1210, x, 1010], 8, INK); } ln([30, 1030, 330, 1030], 8, INK); ln([30, 1090, 330, 1090], 6, INK);
  const ph = t * 2.2, k = Math.max(0, Math.sin(ph * Math.PI)), jab = { ...POSE.guard, uaR: lerp(.75, 1.55, k), faR: lerp(2.9, 1.6, k), to: lerp(.2, .35, k) };
  hooded(620 + 10 * Math.sin(t * 3), 1330, 1.15, jab); vignette();
}
function fogRoad(t) {   // walking up a wet road in the fog
  sky('#7a8086', '#9a9fa3', 1060, '#3a3d40'); for (let i = 0; i < 5; i++) tree(80 + i * 60, 1080, .6 - i * .06, true);
  g.fillStyle = '#2a2c2e'; g.beginPath(); g.moveTo(470, 1060); g.lineTo(620, 1060); g.lineTo(1000, 1920); g.lineTo(100, 1920); g.fill();
  for (let i = 0; i < 14; i++) ln([300 + h2(i, 1) * 500, 1200 + h2(i, 2) * 700, 330 + h2(i, 1) * 500, 1200 + h2(i, 2) * 700], 3, 'rgba(200,205,210,.25)');
  const k = seg(t, 26.4, 33.4), s = lerp(.85, 1.25, k); hooded(540, lerp(1330, 1500, k), s, walkPose(t * 5));
  g.fillStyle = 'rgba(160,165,170,.25)'; g.fillRect(0, 0, W, H); vignette(.5);
}
function monkeyBars(t) {   // hanging under arched bars, a bare tree behind
  sky('#6e7378', '#8d9195', 1240, '#2b2724'); tree(760, 1260, 1.3, true);
  g.strokeStyle = INK; g.lineWidth = 9; g.beginPath(); g.arc(540, 1240, 420, Math.PI * 1.08, Math.PI * 1.92); g.stroke(); g.beginPath(); g.arc(540, 1240, 380, Math.PI * 1.08, Math.PI * 1.92); g.stroke();
  for (let i = 0; i < 9; i++) { const a = Math.PI * (1.12 + i * .095); ln([540 + Math.cos(a) * 380, 1240 + Math.sin(a) * 380, 540 + Math.cos(a) * 420, 1240 + Math.sin(a) * 420], 6, INK); }
  const sw = Math.sin(t * 2.4) * .12; g.save(); g.translate(500, 860); g.rotate(sw); hooded(0, 364 * 1.0, 1.0, { ...P.stand, uaL: 3.0, faL: 3.08, uaR: 2.95, faR: 3.05, thR: .25, shR: -.1 }); g.restore(); vignette();
}
function pullUps(t) {   // pull-ups on a bar, the branches above
  sky('#575c61', '#7e8286', 1300, '#222'); tree(860, 1340, 1.5, true); ln([240, 820, 840, 820], 12, INK); ln([260, 820, 260, 1340], 12, INK); ln([820, 820, 820, 1340], 12, INK);
  const k = (1 - Math.cos(t * 3.4)) / 2, s = 1.1; hooded(540, 820 + 364 * s - 110 * k, s, { ...P.stand, uaL: lerp(3.0, 2.3, k), faL: lerp(3.08, 3.9, k), uaR: lerp(2.95, 2.3, k), faR: lerp(3.05, 3.9, k), thR: .3, shR: -.4, thL: .1, shL: -.3 }); vignette();
}
function hips(t) {   // standing, hands on his hips, breathing
  sky('#4d5156', '#6c7074', 1250, '#1e1f21'); tree(860, 1270, 1.4, true);
  const b = Math.sin(t * 2.6) * 4; hooded(540, 1500, 1.5, { ...P.stand, hy: -154 + b * .3, uaL: -.8, faL: .9, uaR: .8, faR: -.9, hd: .05 }); vignette();
}
const SQUAT = { hx: -10, hy: -90, to: .65, hd: .2, thL: 1.6, shL: -.1, thR: 1.5, shR: -.1, uaL: .9, faL: .4, uaR: .8, faR: .3 };
function underpass(t) {   // burpees under a concrete bridge, strip lights overhead
  g.fillStyle = '#0d0e10'; g.fillRect(0, 0, W, H);
  for (let i = 0; i < 12; i++) { const k = 1 / (1 + i * .45), y = 900 - 640 * k, x0 = 540 - 900 * k, x1 = 540 + 900 * k; ln([x0, y, x1, y], 10 * k + 2, `rgba(225,228,232,${.35 + .5 * k})`); ln([x0, y + 40 * k, x1, y + 40 * k], 26 * k, '#1d1f22'); }
  for (let i = 0; i < 8; i++) { const k = 1 / (1 + i * .45); rr(540 - 780 * k, 900 - 600 * k, 40 * k, 1300 * k, 0, '#16181b'); rr(540 + 740 * k, 900 - 600 * k, 40 * k, 1300 * k, 0, '#16181b'); }
  g.fillStyle = '#2e3033'; g.beginPath(); g.moveTo(0, 1920); g.lineTo(540, 980); g.lineTo(1080, 1920); g.fill(); ln([540, 980, 540, 1920], 3, 'rgba(255,255,255,.12)');
  glow(560, 1330, 420, '#dfe3e8', .22);
  const c = (t * .85) % 1, K = [[0, P.stand], [.15, SQUAT], [.3, P.plankUp], [.45, P.plankDown], [.6, P.plankUp], [.75, SQUAT], [.88, POSE.fist], [1, P.stand]];
  let j = 0; while (j < K.length - 2 && c >= K[j + 1][0]) j++; const pose = lerpPose(K[j][1], K[j + 1][1], ss((c - K[j][0]) / (K[j + 1][0] - K[j][0])));
  const lift = c > .82 && c < .95 ? Math.sin((c - .82) / .13 * Math.PI) * 50 : 0;
  hooded(560, 1440 - lift, 1.3, pose, { ink: '#050506' }); vignette(.5);
}
function phoneLock(t) {   // ours: the phone fills the frame on « Focus! » and locks on « Lock in! »
  sky('#3a3d40', '#202224', 1920, '#202224'); for (let i = 0; i < 30; i++) ln([0, i * 66, W, i * 66 + 20], 3, 'rgba(0,0,0,.25)');
  const k = eo(seg(t, PH, PH + .4)), lk = seg(t, LOCK - .25, LOCK);
  phone(540, lerp(1500, 960, k), 4.3, -.04, { t, screen: lk <= 0 ? 'feed' : 'lock', lockK: lk, timer: t < LOCK ? '' : fmtTimer(3599 - Math.floor(Math.max(0, t - LOCK - .6))) });
  if (t > LOCK && t < LOCK + .6) glow(540, 960, 800, HOT, .35 * (1 - seg(t, LOCK, LOCK + .6)));
}
const SHOTS = [[0, feed], [4.5, () => { g.fillStyle = '#000'; g.fillRect(0, 0, W, H); }], [5.5, field], [10.4, treesRoad], [14.2, park], [26.4, fogRoad], [33.4, monkeyBars],
  [PH, phoneLock], [BACK, pullUps], [42.0, hips], [46.0, underpass]];
const WORDS = [['JUST', 5.32], ['ONE', 6.0], ['MORE', 6.34], ['REEL,', 6.64], ['ONE', 7.64], ['MORE', 8.32], ['VIDEO,', 8.54], ['OH', 9.08], ['YEAH,', 9.58], ['ONE', 10.36], ['MORE!', 10.82],
  ['WAKE', 14.9], ['UP!', 15.58], ['WAKE', 17.66], ['UP!', 17.86], ['STOP', 19.5], ['SCROLLING!', 19.9], ['WHAT', 21.54], ['ARE', 21.7], ['YOU', 21.84], ['LOOKING', 21.98], ['FOR?', 22.3],
  ['WHAT', 23.6], ['ARE', 23.82], ['YOU', 23.92], ['TRYING', 24.04], ['TO', 24.38], ['FIND?', 24.64], ['BECAUSE', 26.24], ['WHAT', 26.52], ['YOU', 26.74], ['NEED', 26.9], ['TO', 27.22], ['FIND,', 27.44],
  ['YOU\'RE', 28.42], ['NOT', 28.72], ['GOING', 28.92], ['TO', 29.1], ['FIND', 29.28], ['IT', 29.6], ['BY', 29.92], ['SCROLLING!', 30.46], ['SO', 32.6], ['LIMIT', 32.82], ['YOUR', 33.1], ['DISTRACTIONS!', 33.62],
  ['FOCUS!', 35.8], ['LOCK IN!', 37.2], ['AND', 38.2], ['STOP', 38.36], ['WASTING', 38.76], ['YOUR', 39.62], ['LIFE', 40.18], ['AWAY!', 40.66], ['ALRIGHT!', 42.38], ['GET', 43.42], ['SERIOUS', 43.74],
  ['ABOUT', 44.2], ['YOUR', 45.1], ['GOALS!', 45.4], ['AND', 47.02], ['GO', 47.32], ['HARD!', 47.88], ['LET\'S', 49.88], ['GO!', 50.36]];
function word(t) {   // one word at a time, spaced capitals, as in the reel (bigger, for sound-off viewing)
  let i = -1; for (let j = 0; j < WORDS.length; j++) if (WORDS[j][1] <= t) i = j; if (i < 0) return null;
  const next = WORDS[i + 1]?.[1] ?? 1e9; if (t > Math.min(next, WORDS[i][1] + 1.6)) return null;
  const s = WORDS[i][0], red = s === 'LOCK IN!' && t >= LOCK - .1;
  g.save(); g.font = font(800, 66); g.letterSpacing = '12px'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.shadowColor = red ? rgba(HOT, .9) : 'rgba(0,0,0,.9)'; g.shadowBlur = red ? 30 : 18; g.fillStyle = red ? HOT : '#f4f4f2'; g.fillText(s, 540, t >= PH && t < BACK ? 330 : 640); g.restore();
  return null;
}
function draw(t) {
  let i = 0; while (i + 1 < SHOTS.length && SHOTS[i + 1][0] <= t) i++; SHOTS[i][1](t);
  if (t >= 4.5) word(t);
  if (t >= LOCK && t < LOCK + .3) { g.fillStyle = `rgba(232,56,61,${.22 * (1 - seg(t, LOCK, LOCK + .3))})`; g.fillRect(0, 0, W, H); }
  fadeBlack(t, T.card - .4, .4, true);
  return [];
}
run({ DUR, T, EVENTS, draw, fonts: ['800 66px Figtree', '500 50px Crimson'] });
