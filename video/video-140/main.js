// video-140 « You only fail when you stop » — the reel DfH6Hsjsejz redone in 2D on its own soundtrack (a song, no voice:
// the words are typed in the window). Over the wireframe head: « You only fail when you stop trying. » typed on paper,
// NEVER GIVE UP, I CAN'T GIVE UP…, DISCIPLINE, « If there is even a 1% chance, fight. », I KEEP GOING, I WAS BORN TO BE GREAT,
// « It's you vs you. », Never give up. Ours: on « i must. become better. » his phone locks in the window (red padlock,
// 59:59) and the brain turns red; then the end card.
import { g, W, H, HOT, RED, seg, eo, lerp, clamp, h2, ln, ell, rr, rrs, glow, run, fadeBlack, figure, P } from './kit.js';
import { head } from './head.js';
import { setWin, inWin, paperBg, grad, txt, font, dark, POSE, sisSketch, paperLine, lockCard } from './cards.js';

const T = { card: 16.5 }; T.logo = T.card + .25; const DUR = T.card + 3.3;
const LOCK = 15.75;
const EVENTS = [{ t: 0, type: 'audio', cuts: [], end: 16.5, fade: .3 }, { t: LOCK, type: 'lock' }, { t: T.card, type: 'card' }, { t: T.logo, type: 'end' }];
setWin({ x: 140, y: 686, w: 800, h: 800 });
const YEL = 'rgba(226,222,40,.78)';

function typed(w, h, t, full = false) {   // 0–5.2: « You only fail / when you stop trying. » typed over highlighter bars
  paperBg(w, h, 5);
  const z = 1 + .22 * eo(seg(t, 3.9, 4.3)) * (full ? 0 : 1) + (full ? .22 : 0);
  g.save(); g.translate(w / 2, h * .47); g.scale(z, z); g.translate(-w / 2, -h * .47);
  if (!full && t < .35) g.filter = `blur(${(1 - seg(t, 0, .35)) * 9}px)`;
  const f = font(500, 52, 'Crimson'), x = 150, y1 = h * .43, y2 = h * .51;
  g.fillStyle = YEL; g.fillRect(x - 10, y1 - 26, 300 * (full ? 1 : eo(seg(t, 0, .4))), 50); g.fillRect(x - 10, y2 - 26, 470 * (full ? 1 : eo(seg(t, .15, .55))), 50);
  const W1 = [['You', .6], ['only', 1.0], ['fail', 1.6]], W2 = [['when', 2.2], ['you', 2.8], ['stop', 3.4], ['trying.', 4.0]];
  [[W1, y1], [W2, y2]].forEach(([ws, y]) => { g.font = f; let xx = x; for (const [s, a] of ws) { if (full || t >= a) txt(s, xx, y + 2, f, '#22201c', 'left'); g.font = f; xx += g.measureText(s + ' ').width; } });
  g.restore();
}
function neverGiveUp(w, h, t) {   // 5.2–8.0: a white card « NEVER GIVE UP » (Sisyphus) grows over the paper
  typed(w, h, t, true);
  const k = eo(seg(t, 5.2, 7.4)), s = lerp(.36, 1.02, k), cw = w * s, cx = w / 2 - cw / 2, cy = h / 2 - cw / 2;
  g.save(); g.shadowColor = 'rgba(0,0,0,.45)'; g.shadowBlur = 30; g.fillStyle = '#fbfbf8'; g.fillRect(cx, cy, cw, cw); g.restore();
  g.save(); g.beginPath(); g.rect(cx, cy, cw, cw); g.clip(); g.translate(cx, cy); g.scale(cw / w, cw / w); sisSketch(w, h, t, { title: 'NEVER GIVE UP' }); g.restore();
}
function cantGiveUp(w, h, t) {   // 8.0–9.2: a manga panel — a burst bubble « I CAN'T GIVE UP... », a clenched fist
  grad(w, h, '#d9d9d6', '#8f8f8c');
  if (t < 8.2) g.filter = `blur(${(1 - seg(t, 8.0, 8.2)) * 10}px)`;
  for (let i = 0; i < 90; i++) { const a = h2(i, 3) * 6.283, r0 = 230 + 60 * h2(i, 4); ln([w * .46 + Math.cos(a) * r0, h * .36 + Math.sin(a) * r0, w * .46 + Math.cos(a) * 900, h * .36 + Math.sin(a) * 900], 1 + 3 * h2(i, 5), 'rgba(10,10,10,.55)'); }
  g.beginPath(); for (let i = 0; i <= 56; i++) { const a = i / 56 * 6.283, r = (i % 2 ? 175 : 235) + 18 * h2(i, 7); g.lineTo(w * .46 + Math.cos(a) * r * 1.1, h * .36 + Math.sin(a) * r); }
  g.fillStyle = '#fff'; g.fill(); g.strokeStyle = '#111'; g.lineWidth = 4; g.stroke();
  ['I', 'CAN\'T', 'GIVE', 'UP...'].forEach((s, i) => txt(s, w * .46, h * .22 + i * 64, `italic 900 ${i === 1 ? 64 : 56}px Figtree`, '#111'));
  g.save(); g.translate(w * .22, h * .86); g.rotate(-.3); rr(-110, -90, 220, 170, 50, '#1a1a1a'); for (let i = 0; i < 4; i++) ln([-80 + i * 52, -88, -80 + i * 52, -30], 5, '#5a5a5a'); rr(-60, 70, 120, 140, 20, '#1a1a1a'); g.restore();
  g.filter = 'none';
}
function discipline(w, h, t) {   // 9.2–9.8: a broad back in the dark, « DISCIPLINE »
  g.fillStyle = '#0a0a0a'; g.fillRect(0, 0, w, h); glow(w / 2, h * .2, 420, '#ffffff', .12);
  const gr = g.createLinearGradient(0, h * .25, 0, h * .8); gr.addColorStop(0, '#5a5a5a'); gr.addColorStop(1, '#0a0a0a'); g.fillStyle = gr;
  g.beginPath(); g.moveTo(w * .08, h * .8); g.quadraticCurveTo(w * .14, h * .44, w * .4, h * .4); g.lineTo(w * .6, h * .4); g.quadraticCurveTo(w * .86, h * .44, w * .92, h * .8); g.fill();
  ell(w / 2, h * .32, 62, 74, '#3d3d3d'); ln([w / 2, h * .44, w / 2, h * .78], 3, 'rgba(0,0,0,.6)');
  g.save(); g.font = font(400, 96, 'Gloock'); g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineWidth = 3; g.strokeStyle = '#fff'; g.letterSpacing = '6px'; g.strokeText('DISCIPLINE', w / 2, h * .88); g.fillStyle = 'rgba(255,255,255,.25)'; g.fillText('DISCIPLINE', w / 2, h * .88); g.restore();
}
function arrows(w, h, t) {   // 9.8–10.8: arrows rain on a lone swordsman; « If there is even a 1% chance, fight. »
  g.fillStyle = '#f7f7f5'; g.fillRect(0, 0, w, h);
  const z = 1 + 2.2 * eo(seg(t, 10.15, 10.35));
  g.save(); g.translate(w * .78, h * .6); g.scale(z, z); g.translate(-w * .78, -h * .6);
  if (t > 10.15 && t < 10.3) g.filter = 'blur(5px)';
  for (let i = 0; i < 70; i++) { const x = h2(i, 1) * w * 1.2 - 60, y = h2(i, 2) * h * .45 - 40 + (t - 9.8) * 140 * (1 + h2(i, 3)) % 60; ln([x, y, x + 30, y + 70], 3, '#111'); ln([x + 30, y + 70, x + 22, y + 56, x + 30, y + 70, x + 36, y + 56], 3, '#111'); }
  txt('If there is even a 1% chance, fight.', w / 2, h * .6, font(400, 32, 'Crimson'), '#111');
  dark(w * .5, h * .9, .5, POSE.guard, { w: 16 }); ln([w * .52, h * .9 - 120, w * .62, h * .9 - 210], 5, '#111');
  g.restore(); g.filter = 'none';
}
function samurai(w, h, t) {   // 10.8–11.4: a swordsman, from behind, faces an army on the plain
  if (t < 11.0) g.filter = `blur(${(1 - seg(t, 10.8, 11.0)) * 8}px)`;
  grad(w, h, '#8d8c89', '#2b2a29');
  for (let r = 0; r < 5; r++) for (let i = 0; i < 70; i++) { const x = (i + h2(r, i) * .6) * w / 66 - 10, y = h * .42 + r * 24; ln([x, y, x, y + 16 + r * 3], 3 + r, `rgba(15,15,15,${.6 + r * .08})`); ln([x + 3, y - 18, x + 3, y + 4], 1.5, 'rgba(15,15,15,.6)'); }
  const f = dark(w / 2, h * 1.02, 1.7, { ...P.stand, uaL: -.5, faL: -.6, uaR: .5, faR: .6 }, { w: 26 });
  ln([f.handL[0], f.handL[1], f.handL[0] - 150, f.handL[1] + 120], 6, '#cfcfcf'); ln([f.hand[0], f.hand[1], f.hand[0] + 150, f.hand[1] + 120], 6, '#cfcfcf');
  g.filter = 'none';
}
function yes(w, h, t) {   // 11.4–12.6: the pencil Sisyphus again, « Yes. »; a little figure watches from a doorway
  if (t < 11.6) g.filter = `blur(${(1 - seg(t, 11.4, 11.6)) * 8}px)`;
  sisSketch(w, h, t); g.filter = 'none';
  txt('Yes.', w * .2, h * .56, font(800, 62), '#111');
  rrs(w * .05, h * .04, 90, 170, 2, '#111', 3); dark(w * .1, h * .04 + 168, .42, P.stand, { w: 10 });
}
function keepGoing(w, h, t) {   // 12.6–13.2: « I KEEP GOING » — a figure roaring, fists clenched, lines bursting out
  g.fillStyle = '#0c0c0c'; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 70; i++) { const a = h2(i, 3) * 6.283, r0 = 150 + 50 * h2(i, 4); ln([w / 2 + Math.cos(a) * r0, h * .6 + Math.sin(a) * r0, w / 2 + Math.cos(a) * 800, h * .6 + Math.sin(a) * 800], 1 + 2 * h2(i, 5), 'rgba(255,255,255,.22)'); }
  figure(w / 2, h * .92, 1.25, POSE.fist);
  txt('I KEEP GOING', w / 2, h * .1, font(400, 76, 'Gloock'), '#f4f4f2', 'center', .86);
}
function bornGreat(w, h, t) {   // 13.2–14.2: « I WAS BORN / TO BE / GREAT », a caped swordsman
  g.fillStyle = '#f7f7f5'; g.fillRect(0, 0, w, h);
  ['I WAS BORN', 'TO BE', 'GREAT'].forEach((s, i) => txt(s, 40, h * .2 + i * 230, font(400, 150, 'Gloock'), '#121212', 'left', .62));
  const f = dark(w * .74, h * .98, 1.75, { ...P.stand, uaR: .35, faR: .5 }, { w: 22 });
  g.fillStyle = '#121212'; g.beginPath(); g.moveTo(f.neck[0] - 10, f.neck[1] + 20); g.quadraticCurveTo(f.neck[0] - 160, h * .7, f.neck[0] - 230, h); g.lineTo(f.neck[0] - 40, h); g.fill();
  ln([f.hand[0], f.hand[1], f.hand[0] + 40, f.hand[1] + 260], 6, '#121212');
  if (t > 13.55 && t < 13.75) { g.fillStyle = 'rgba(247,247,245,.5)'; g.fillRect(0, 0, w, h); }
}
function youVs(w, h, t) {   // 14.2–14.8: « It's you vs you. » on paper, highlighted
  if (t < 14.4) g.filter = `blur(${(1 - seg(t, 14.2, 14.4)) * 8}px)`;
  paperLine(w, h, t, 'It\'s you vs you.', { size: 66, hl: YEL }); g.filter = 'none';
}
function neverBrush(w, h, t) {   // 14.8–15.4: « Never give up. » painted big; a boxer in guard
  if (t < 15.0) g.filter = `blur(${(1 - seg(t, 14.8, 15.0)) * 8}px)`;
  grad(w, h, '#3a3a3a', '#101010');
  figure(w * .3, h * .98, 1.5, POSE.guard);
  [['Never', .62, .2], ['give', .7, .42], ['up.', .72, .64]].forEach(([s, x, y], i) => { g.save(); g.translate(w * x, h * y); g.rotate(-.06 + i * .04); txt(s, 0, 0, `italic 900 ${i ? 110 : 100}px Figtree`, '#f2f2ee'); g.restore(); });
  g.filter = 'none';
}
function mustBetter(w, h, t) {   // 15.4–16.5, ours: « i must. become better. » and his phone locks
  g.fillStyle = '#0b0b0b'; g.fillRect(0, 0, w, h);
  txt('i must.', 70, h * .2, font(600, 40), '#f2f2ee', 'left'); txt('become', 70, h * .3, font(600, 40), '#f2f2ee', 'left'); txt('better.', 70, h * .36, font(600, 40), '#f2f2ee', 'left');
  lockCard(w, h, t, LOCK, w * .64, h * .54, 2.05);
}
const SHOTS = [[0, typed], [5.2, neverGiveUp], [8.0, cantGiveUp], [9.2, discipline], [9.8, arrows], [10.8, samurai], [11.4, yes], [12.6, keepGoing],
  [13.2, bornGreat], [14.2, youVs], [14.8, neverBrush], [15.4, mustBetter]];
function draw(t) {
  g.fillStyle = '#000'; g.fillRect(0, 0, W, H);
  head(t, t >= LOCK ? { glowC: HOT, glowA: .34, brainCols: [HOT, '#ff6f5e', '#ffd6cc', RED, '#ff9a7a'] } : {});
  let i = 0; while (i + 1 < SHOTS.length && SHOTS[i + 1][0] <= t) i++;
  const [a, f] = SHOTS[i], b = SHOTS[i + 1]?.[0] ?? T.card;
  inWin(i === 0 ? 0 : seg(t, a, b), (w, h) => f(w, h, t), '#0e0e10', i === 0 ? 0 : .04);
  if (t >= LOCK && t < LOCK + .3) { g.fillStyle = `rgba(232,56,61,${.25 * (1 - seg(t, LOCK, LOCK + .3))})`; g.fillRect(0, 0, W, H); }
  fadeBlack(t, T.card - .35, .35, true);
  return [];
}
run({ DUR, T, EVENTS, draw, fonts: ['400 64px Gloock', '500 52px Crimson', 'italic 900 100px Figtree'] });
