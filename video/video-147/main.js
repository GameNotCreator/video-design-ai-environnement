// video-147 « Win or die trying » — the reel DfUFd16p4jq redone in 2D on its own soundtrack (times = the reel's).
// A square window over the wireframe head, the brain glowing blue: « Win or die trying. » typed on paper over a highlighter,
// a long black, a small dark card that grows (a figure in a beam of light, « born to WIN »), then on every beat of the drop:
// a man wrestling a beast (« Remember the goal. »), a kneeling fighter (« I don't know how, but i will »), a swordsman
// facing an army, a crowned figure (« I FAILED AGAIN. I WILL TRY AGAIN. »), arrows on a lone warrior (« If there is even a
// 1% chance, fight. »), « It's you vs you. ». Ours: under those words his phone locks (red padlock, 59:59) on the last
// beat and the brain turns red; then the end card.
import { g, W, H, HOT, RED, seg, eo, lerp, clamp, h2, ln, ell, rr, glow, run, fadeBlack, figure, P } from './kit.js';
import { head } from './head.js';
import { setWin, inWin, paperBg, grad, txt, font, dark, POSE, sketch, scribbleBall, lockCard } from './cards.js';

const T = { card: 16.4 }; T.logo = T.card + .25; const DUR = T.card + 3.3;
const LOCK = 15.8;
const EVENTS = [{ t: 0, type: 'audio', cuts: [], end: T.card, fade: .2 }, { t: LOCK, type: 'lock' }, { t: T.card, type: 'card' }, { t: T.logo, type: 'end' }];
setWin({ x: 120, y: 608, w: 792, h: 792 });
const YEL = 'rgba(226,222,40,.78)', BLUE = ['#4d5cff', '#7d7cf0', '#a58cff', '#e6e2ff', '#6aa2ff'], REDS = [HOT, '#ff6f5e', '#ffd6cc', RED, '#ff9a7a'];
const blurIn = (t, a, d = .2, px = 8) => { if (t < a + d) g.filter = `blur(${(1 - seg(t, a, a + d)) * px}px)`; };

function scribbles(w, h) {   // the reel's first frame: a ball of coloured scribbles
  g.fillStyle = '#000'; g.fillRect(0, 0, w, h); g.lineWidth = 2;
  for (let i = 0; i < 70; i++) { g.beginPath(); const cx = w / 2 + 120 * (h2(i, 1) - .5), cy = h / 2 + 100 * (h2(i, 2) - .5), r = 70 + 200 * h2(i, 3);
    for (let j = 0; j <= 30; j++) { const a = j / 30 * 6.283 + i, q = r * (1 + .2 * Math.sin(a * 3 + i)); g.lineTo(cx + Math.cos(a) * q * 1.2, cy + Math.sin(a) * q); }
    g.strokeStyle = BLUE[i % BLUE.length]; g.globalAlpha = .55; g.stroke(); }
  g.globalAlpha = 1;
}
function typed(w, h, t) {   // 0.2–3.8: « Win or die trying. » typed over a highlighter bar, a slow push in, then dark
  paperBg(w, h, 7);
  const z = 1 + .3 * eo(seg(t, 2.6, 3.5)); g.save(); g.translate(w * .4, h / 2); g.scale(z, z); g.translate(-w * .4, -h / 2);
  const f = font(500, 62, 'Crimson'); g.font = f; const line = 'Win or die trying.', full = g.measureText(line).width, x = w / 2 - full / 2, y = h / 2;
  g.fillStyle = YEL; g.fillRect(x - 12, y - 34, full + 24, 70);
  let xx = x; for (const [s, a] of [['Win', .2], ['or', .8], ['die', 1.6], ['trying.', 2.2]]) { if (t >= a) txt(s, xx, y + 2, f, '#22201c', 'left'); g.font = f; xx += g.measureText(s + ' ').width; }
  g.restore();
  const k = seg(t, 3.45, 3.8); if (k > 0) { g.fillStyle = `rgba(0,0,0,${k})`; g.fillRect(0, 0, w, h); }
}
function bornWin(w, h, t) {   // 6.4–9.0: a small dark card grows on the beats: a figure in a beam of light, « born to WIN »
  g.fillStyle = '#000'; g.fillRect(0, 0, w, h);
  const steps = [[6.4, .18], [7.0, .28], [7.6, .42], [8.3, .74]]; let k = 0;
  for (const [a, v] of steps) if (t >= a) k = lerp(k, v, eo(seg(t, a, a + .16)));
  const cw = w * k; g.save(); g.translate(w / 2, h / 2); g.beginPath(); g.rect(-cw / 2, -cw / 2, cw, cw); g.clip();
  const gr = g.createLinearGradient(0, -cw / 2, 0, cw / 2); gr.addColorStop(0, '#3a3a3a'); gr.addColorStop(1, '#141414'); g.fillStyle = gr; g.fillRect(-cw / 2, -cw / 2, cw, cw);
  const s = cw / 500, bm = g.createLinearGradient(0, -cw / 2, 0, cw * .1); bm.addColorStop(0, 'rgba(255,255,255,.4)'); bm.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = bm; g.beginPath(); g.moveTo(-14 * s, -cw / 2); g.lineTo(14 * s, -cw / 2); g.lineTo(60 * s, cw * .1); g.lineTo(-60 * s, cw * .1); g.closePath(); g.fill();
  glow(0, 10 * s, 110 * s, '#ffffff', .35); figure(0, 60 * s, .4 * s, P.stand);
  g.font = `italic 600 ${44 * s}px Figtree`; const a1 = g.measureText('born to ').width; g.font = `italic 900 ${52 * s}px Figtree`; const a2 = g.measureText('WIN').width;
  txt('born to ', -(a1 + a2) / 2, 150 * s, `italic 600 ${44 * s}px Figtree`, '#f2f2f2', 'left'); txt('WIN', -(a1 + a2) / 2 + a1, 150 * s, `italic 900 ${52 * s}px Figtree`, '#fff', 'left');
  g.restore();
}
function goal(w, h, t) {   // 9.0–10.4: a man wrestles a beast in pen; a blur, then a pale plain: « Remember the goal. »
  if (t < 9.62) {
    sketch(w, h, t, 'Remember the goal.', POSE.push, 1.15);
    scribbleBall(w * .66, h * .7, 120, t); ell(w * .76, h * .62, 34, 26, 'rgba(0,0,0,.7)');
    if (t > 9.45) g.filter = `blur(${seg(t, 9.45, 9.62) * 10}px)`;
  } else {
    blurIn(t, 9.62, .2, 10); grad(w, h, '#d8d6d0', '#a8a59e');
    g.fillStyle = 'rgba(40,40,40,.5)'; g.beginPath(); g.moveTo(0, h * .62); for (let x = 0; x <= w; x += 20) g.lineTo(x, h * .62 - 40 * Math.sin(x * .008) - 20 * h2(x, 3)); g.lineTo(w, h); g.lineTo(0, h); g.fill();
    for (let i = 0; i < 26; i++) ln([h2(i, 5) * w, h * .7 + h2(i, 6) * h * .25, h2(i, 5) * w + 60, h * .7 + h2(i, 6) * h * .25], 2, 'rgba(0,0,0,.25)');
    txt('Remember the goal.', w / 2, h * .3, font(400, 52, 'Gloock'), '#1c1b19');
  }
}
function iWill(w, h, t) {   // 10.4–11.6: a fighter on one knee in ink, « I don't know how, but i will »
  g.fillStyle = '#f7f7f5'; g.fillRect(0, 0, w, h);
  if (t > 10.95 && t < 11.15) g.filter = `blur(${(1 - Math.abs(t - 11.05) / .1) * 7}px)`;
  txt('I don\'t know how,', w / 2, h * .1, font(900, 66), '#111'); txt('but i will', w / 2, h * .2, font(900, 66), '#111');
  for (let i = 0; i < 14; i++) ln([w * .1 + h2(i, 2) * w * .6, h * .9 + i * 5, w * .3 + h2(i, 2) * w * .7, h * .9 + i * 5 + 4], 4 + 8 * h2(i, 3), 'rgba(15,15,15,.75)');
  dark(w * .5, h * .9, 1.55, POSE.kneel, { w: 26 });
  g.filter = 'none';
}
function samurai(w, h, t) {   // 11.6–12.4: a swordsman, from behind, faces an army on the plain
  blurIn(t, 11.6, .2);
  grad(w, h, '#8d8c89', '#2b2a29');
  for (let r = 0; r < 5; r++) for (let i = 0; i < 70; i++) { const x = (i + h2(r, i) * .6) * w / 66 - 10, y = h * .42 + r * 24; ln([x, y, x, y + 16 + r * 3], 3 + r, `rgba(15,15,15,${.6 + r * .08})`); ln([x + 3, y - 18, x + 3, y + 4], 1.5, 'rgba(15,15,15,.6)'); }
  const f = dark(w / 2, h * 1.02, 1.7, { ...P.stand, uaL: -.5, faL: -.6, uaR: .5, faR: .6 }, { w: 26 });
  ln([f.handL[0], f.handL[1], f.handL[0] - 150, f.handL[1] + 120], 6, '#cfcfcf'); ln([f.hand[0], f.hand[1], f.hand[0] + 150, f.hand[1] + 120], 6, '#cfcfcf');
  g.filter = 'none';
}
function tryAgain(w, h, t) {   // 12.4–13.8: a crowned figure raises his fist in the mist: « ~~I FAILED AGAIN.~~ I WILL TRY AGAIN. »
  if (t > 12.95 && t < 13.15) g.filter = `blur(${(1 - Math.abs(t - 13.05) / .1) * 7}px)`;
  grad(w, h, '#9aa59d', '#2c322e'); glow(w * .7, h * .3, 420, '#e8efe9', .25);
  const f = dark(w * .3, h * 1.08, 1.6, { ...P.stand, hd: -.2, uaR: 2.75, faR: 3.05, uaL: .25, faL: .35 }, { w: 34 });
  const [hx, hy] = f.head; g.fillStyle = '#141414'; g.beginPath(); g.moveTo(hx - 46, hy - 20);
  for (let i = 0; i <= 4; i++) { g.lineTo(hx - 46 + i * 23, hy - 74 - (i % 2 ? 0 : 18)); g.lineTo(hx - 46 + i * 23 + 11, hy - 44); } g.lineTo(hx + 46, hy - 20); g.closePath(); g.fill();
  const f1 = font(700, 40), f2 = font(800, 50); txt('I FAILED AGAIN.', w * .64, h * .3, f1, '#e9ece9'); g.font = f1; const tw = g.measureText('I FAILED AGAIN.').width;
  ln([w * .64 - tw / 2 - 6, h * .3, w * .64 + tw / 2 + 6, h * .3], 4, '#e9ece9'); txt('I WILL TRY AGAIN.', w * .64, h * .39, f2, '#ffffff');
  g.filter = 'none';
}
function arrows(w, h, t) {   // 13.8–15.0: arrows rain on a lone warrior; « If there is even a 1% chance, fight. »
  g.fillStyle = '#f7f7f5'; g.fillRect(0, 0, w, h);
  const z = 1 + 2.2 * eo(seg(t, 14.3, 14.5)); g.save(); g.translate(w * .78, h * .6); g.scale(z, z); g.translate(-w * .78, -h * .6);
  if (t > 14.3 && t < 14.45) g.filter = 'blur(5px)';
  for (let i = 0; i < 70; i++) { const x = h2(i, 1) * w * 1.2 - 60, y = h2(i, 2) * h * .45 - 40 + (t - 13.8) * 140 * (1 + h2(i, 3)) % 60; ln([x, y, x + 30, y + 70], 3, '#111'); ln([x + 30, y + 70, x + 22, y + 56, x + 30, y + 70, x + 36, y + 56], 3, '#111'); }
  txt('If there is even a 1% chance, fight.', w / 2, h * .6, font(400, 40, 'Crimson'), '#111');
  dark(w * .5, h * .9, .5, POSE.guard, { w: 16 }); ln([w * .52, h * .9 - 120, w * .62, h * .9 - 210], 5, '#111');
  g.restore(); g.filter = 'none';
}
function youVs(w, h, t) {   // 15.0–16.4: « It's you vs you. » highlighted on paper; ours: his phone rises under it and locks
  blurIn(t, 15.0, .2);
  paperBg(w, h, 3); const f = font(500, 70, 'Crimson'), line = 'It\'s you vs you.'; g.font = f; const tw = g.measureText(line).width, x = w / 2 - tw / 2, y = h * .24;
  g.fillStyle = YEL; g.fillRect(x - 12, y - 38, tw + 24, 78); txt(line, x, y + 2, f, '#22201c', 'left');
  g.filter = 'none';
  if (t >= 15.3) { const k = eo(seg(t, 15.3, 15.56)); g.save(); g.globalAlpha = k; lockCard(w, h, t, LOCK, w / 2, h * .64 + 60 * (1 - k), 1.75); g.restore(); }
}
const SHOTS = [[0, scribbles], [.2, typed], [3.8, null], [6.4, bornWin], [9.0, goal], [10.4, iWill], [11.6, samurai], [12.4, tryAgain], [13.8, arrows], [15.0, youVs]];
function draw(t) {
  g.fillStyle = '#000'; g.fillRect(0, 0, W, H);
  const red = t >= LOCK;
  head(t, red ? { glowC: HOT, glowA: .34, brainCols: REDS } : { brainCols: BLUE, glowC: '#5a5cf0' });
  let i = 0; while (i + 1 < SHOTS.length && SHOTS[i + 1][0] <= t) i++;
  const [a, f] = SHOTS[i], b = SHOTS[i + 1]?.[0] ?? T.card;
  inWin(i <= 1 ? 0 : seg(t, a, b), (w, h) => { if (f) f(w, h, t); g.filter = 'none'; }, '#000', i <= 1 ? 0 : .04);
  if (t >= LOCK && t < LOCK + .3) { g.fillStyle = `rgba(232,56,61,${.25 * (1 - seg(t, LOCK, LOCK + .3))})`; g.fillRect(0, 0, W, H); }
  fadeBlack(t, T.card - .3, .3, true);
  return [];
}
run({ DUR, T, EVENTS, draw, fonts: ['400 52px Gloock', '500 62px Crimson', 'italic 900 34px Figtree'] });
