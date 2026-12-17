// video-137 « Bullet drop » — the reel Dg5ayedN0Xd redone in 2D on its own soundtrack (times = the reel's, in seconds).
// Every bullet fired straight at a far target drops; so does every « I'll do it later ». Snipers aim above the target: 10 minutes
// today, 10 in three days, 10 next week. Ours: on « 10 minutes today » his phone locks (red padlock, 59:59); then the end card.
import { g, W, H, HOT, seg, ss, eo, clamp, lerp, pop, bg, ground, figure, ghost, P, lerpPose, phone, lockBeat, desk, chair, target, bubble,
  tag, big, subtitle, setWords, wordsFrom, loadJSON, ell, rr, rrs, ln, circ, glow, rgba, setGlow, noGlow, run, fadeBlack } from './kit.js';

const T = { card: 61.7 }; T.logo = T.card + .25; const DUR = T.card + 3.3;
const LOCK = 53.0;
const GY = 1300, TX = 880, TY = 980;
const EVENTS = [{ t: 0, type: 'audio', cuts: [], end: 61.6, fade: .4 }, { t: LOCK, type: 'lock' }, { t: T.card, type: 'card' }, { t: T.logo, type: 'end' }];

const BIG = [
  [2.56, 3.88, ['IT ALWAYS', '*DROPS.*'], 560, 110],
  [4.76, 6.32, ['WHAT DROPS', 'IS *YOU.*'], 560, 110],
  [8.84, 10.24, ['AND STILL DO', 'THE *OPPOSITE.*'], 560, 96],
  [12.52, 13.72, ['YOU *CRAM*', 'THE NIGHT BEFORE.'], 540, 92],
  [15.74, 17.06, ['NEVER OPEN IT', '*AGAIN.*'], 540, 96],
  [18.78, 19.84, ['YOU START AT', '*MIDNIGHT.*'], 540, 96],
  [20.6, 23.58, ['« I\'LL DO IT', '*LATER* »'], 540, 96],
  [23.94, 24.88, ['LOOKS *PERFECT.*'], 540, 100],
  [24.88, 25.98, ['LANDS *TOO LOW.*'], 540, 100],
  [27.16, 28.66, ['ONE CRAM TEST', '= A *RETAKE.*'], 540, 92],
  [30.12, 32.22, ['A WHOLE YEAR YOU', '*CAN\'T REMEMBER.*'], 540, 82],
  [35.7, 37.2, ['SPACING WON', 'FOR *90%*'], 520, 100],
  [37.32, 39.98, ['*72%* BELIEVED', 'CRAMMING WON'], 520, 92],
  [40.56, 42.0, ['YOUR MIND', 'GOES *BLANK.*'], 540, 100],
  [45.82, 47.26, ['YOU\'RE NOT', '*BAD AT THIS.*'], 540, 100],
  [48.54, 49.94, ['IT WORKS', '*BOTH WAYS.*'], 540, 104],
  [51.62, 52.7, ['THEY AIM', '*ABOVE IT.*'], 540, 110],
  [52.7, 53.64, ['*10 MINUTES* TODAY.'], 520, 92],
  [53.64, 54.92, ['10 IN *3 DAYS.*'], 520, 100],
  [54.92, 56.3, ['10 *NEXT WEEK.*'], 520, 100],
  [56.3, 57.98, ['EVERY REVIEW', '*LIFTS IT BACK UP.*'], 540, 88],
  [58.32, 61.7, ['SO *AIM HIGHER.*'], 540, 104],
];
function headlines(t) {
  const out = [];
  for (const [a, b, lines, y, size] of BIG) if (t >= a && t < b) {
    big(lines, y, size, pop(t, a));
    out.push({ id: 'big', text: lines.join(' ').replaceAll('*', ''), x0: 70, y0: y - size * .6, x1: 1010, y1: y + size * (lines.length - .4) });
  }
  return out;
}

// ---- the shooter and his shot
function shooter(t, aimUp = 0) {
  const F = figure(150, GY, 1.1, P.point); const a = -aimUp * .12, mx = F.hand[0] + Math.cos(a) * 90, my = F.hand[1] + Math.sin(a) * 90;
  g.save(); setGlow('rgba(255,255,255,.7)', 12); ln([F.hand[0] - Math.cos(a) * 80, F.hand[1] - Math.sin(a) * 80, mx, my], 10, '#f6f6f4'); noGlow(); g.restore();
  return [mx, my];
}
// one shot from muzzle m toward (TX, TY): aimed straight it lands `drop` px low; aimed `up` px above, it lands `drop - up` low
function shot(t, t0, d, m, drop = 140, up = 0, label) {
  const k = seg(t, t0, t0 + d); if (t < t0) return;
  const P_ = q => [lerp(m[0], TX, q), lerp(m[1], TY - up, q) + drop * q * q];
  if (up === 0 && t < t0 + d) { g.save(); g.setLineDash([10, 12]); ln([m[0], m[1], TX, TY], 3, 'rgba(246,246,244,.35)'); g.restore(); }
  g.save(); g.beginPath(); for (let i = 0; i <= 40; i++) { const p = P_(i / 40 * k); i ? g.lineTo(...p) : g.moveTo(...p); } g.strokeStyle = 'rgba(246,246,244,.55)'; g.lineWidth = 3; g.stroke(); g.restore();
  const p = P_(k); setGlow('rgba(255,255,255,.9)', 14); ell(p[0], p[1], 10, 6, '#f6f6f4'); noGlow();
  if (label && k < 1) tag(p[0], p[1] - 56, label, { size: 30, red: true });
  if (k >= 1) { const hit = P_(1); glow(hit[0], hit[1], 60, '#ffffff', .4 * (1 - seg(t, t0 + d, t0 + d + .6))); ell(hit[0], hit[1], 9, 9, '#050506'); circ(hit[0], hit[1], 14, '#f6f6f4', 3); }
}
function range(t, aimUp = 0) { bg(t); ground(GY); target(TX, TY, 120, { rings: 4 }); ln([TX, TY + 120, TX, GY], 6, '#f6f6f4'); return shooter(t, aimUp); }

// ---- shots
function opening(t) { const m = range(t); shot(t, .4, 2.6, m, 160); }   // 0–3.88: a far target; the bullet drops
function dropsYou(t) {   // 3.88–6.32: what actually drops is you
  bg(t); ground(GY); figure(540, GY, 1.5, lerpPose(P.stand, P.slump, ss(seg(t, 5.0, 5.9))));
}
function opposite(t) {   // 6.32–10.24: you know exactly what to learn and still do the opposite
  bg(t); ground(GY); desk(430, GY, 420, 1); chair(360, GY, 1);
  g.save(); setGlow('rgba(255,255,255,.6)', 10); rrs(470, GY - 230, 180, 76, 6, '#f6f6f4', 5); ln([560, GY - 230, 560, GY - 154], 4, '#f6f6f4'); g.restore(); noGlow();
  const grab = ss(seg(t, 9.1, 9.5)); const F = figure(370, GY - 4, 1, grab > .5 ? P.phone : P.write);
  if (grab > .5) phone(F.hand[0] + 16, F.hand[1] - 24, .45, -.15, { t }); else phone(760, GY - 164, .4, Math.PI / 2, { t, screen: 'off', badge: 3 });
}
function week(t) {   // 10.24–13.72: a little every day — or everything the night before
  bg(t); const D = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'];
  D.forEach((d, i) => { const x = 160 + i * 127; g.save(); g.fillStyle = '#f6f6f4'; g.font = '800 28px Figtree'; g.textAlign = 'center'; g.fillText(d, x, 760); rrs(x - 52, 790, 104, 520, 12, 'rgba(246,246,244,.55)', 3);
    if (t < 12.44) { const a = pop(t, 10.98 + i * .1); g.globalAlpha = a * .9; rr(x - 40, 1230, 80, 60, 8, '#f6f6f4'); }
    g.restore(); });
  if (t >= 12.44) { const k = eo(seg(t, 12.52, 12.9)); g.save(); setGlow(rgba(HOT, .9), 22); rr(160 + 6 * 127 - 46, 1300 - 500 * k, 92, 500 * k, 10, HOT); noGlow(); g.restore(); }
}
function notebook(t) {   // 13.72–17.06: review it next week — never open it again
  bg(t); ground(GY); const shut = ss(seg(t, 15.7, 16.2));
  g.save(); setGlow('rgba(255,255,255,.6)', 12); rr(300, 900, 480, 360, 14, '#121216'); rrs(300, 900, 480, 360, 14, '#f6f6f4', 6);
  if (shut < 1) { g.globalAlpha = 1 - shut; for (let i = 0; i < 7; i++) ln([340, 960 + i * 40, 740 - (i % 3) * 60, 960 + i * 40], 4, 'rgba(246,246,244,.5)'); }
  g.restore(); noGlow();
  g.save(); g.translate(690, 880); g.rotate(.12); rr(-90, -50, 180, 100, 6, '#f6f6f4'); g.fillStyle = '#111'; g.font = '900 24px Figtree'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('REVIEW', 0, -14); g.fillText('NEXT WEEK', 0, 18); g.restore();
  if (shut > 0) for (let i = 0; i < 14; i++) { const x = 320 + (i * 37) % 440, y = 880 - ((t - 15.7) * 30 + i * 23) % 200; ell(x, y, 2, 2, `rgba(246,246,244,${.35 * shut})`); }
}
function clock(t) {   // 17.06–19.84: start early — you start at midnight
  bg(t); const k = ss(seg(t, 18.3, 19.2)), hr = lerp(18, 24, k);
  g.save(); setGlow('rgba(255,255,255,.6)', 12); circ(540, 1040, 230, '#f6f6f4', 9); noGlow();
  for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; ln([540 + Math.sin(a) * 200, 1040 - Math.cos(a) * 200, 540 + Math.sin(a) * 214, 1040 - Math.cos(a) * 214], 6, '#f6f6f4'); }
  const ah = (hr % 12) / 12 * Math.PI * 2, am = (hr % 1) * Math.PI * 2;
  ln([540, 1040, 540 + Math.sin(ah) * 120, 1040 - Math.cos(ah) * 120], 12, k >= 1 ? HOT : '#f6f6f4'); ln([540, 1040, 540 + Math.sin(am) * 180, 1040 - Math.cos(am) * 180], 7, '#f6f6f4'); ell(540, 1040, 14, 14, '#f6f6f4');
  g.fillStyle = k >= 1 ? HOT : '#f6f6f4'; g.font = '900 56px Figtree'; g.textAlign = 'center'; g.fillText(k >= 1 ? '00:00' : String(Math.floor(hr)).padStart(2, '0') + ':00', 540, 1360); g.restore();
}
function later(t) { const m = range(t); shot(t, 21.9, 3.3, m, 170, 0, 'I\'LL DO IT LATER'); }   // 19.84–25.98
function retake(t) {   // 25.98–32.22: one cram test becomes a retake; a class becomes a year you can't remember
  bg(t);
  if (t < 28.66) { const k = pop(t, 26.3); g.save(); g.globalAlpha = k; g.translate(540, 1040); g.rotate(-.04); rr(-230, -300, 460, 600, 10, '#f3efe6'); g.fillStyle = '#111'; g.font = '900 40px Figtree'; g.textAlign = 'left'; g.fillText('TEST', -190, -220);
    for (let i = 0; i < 8; i++) rr(-190, -160 + i * 50, 300 - (i % 3) * 60, 12, 6, '#c9c4ba'); if (t >= 28.36) { g.fillStyle = HOT; g.font = '900 170px Figtree'; g.textAlign = 'center'; g.fillText('F', 120, -110); tag(0, 250, 'RETAKE', { size: 34, red: true }); } g.restore(); return; }
  const fade = seg(t, 30.4, 31.6);
  for (let i = 0; i < 12; i++) { const c = i % 4, r = Math.floor(i / 4), x = 225 + c * 210, y = 820 + r * 230, a = pop(t, 28.7 + i * .05) * (1 - fade * (.4 + .6 * ((i * 5) % 7) / 6));
    g.save(); g.globalAlpha = a; rrs(x - 90, y - 90, 180, 180, 14, '#f6f6f4', 4); g.fillStyle = '#f6f6f4'; g.font = '800 26px Figtree'; g.textAlign = 'center'; g.fillText(['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'][i], x, y - 50); g.restore(); }
}
function flashcards(t) {   // 32.22–39.98: spacing beat cramming for 90% of students; 72% believed cramming worked better
  bg(t);
  [[0, 3, -.1], [1, 1, .06], [2, 2, -.03]].forEach(([i, n, r]) => { if (t < 33.1 + i * .15 || t >= 35.6) return; g.save(); g.globalAlpha = pop(t, 33.1 + i * .15); g.translate(380 + i * 170, 1000 - i * 20); g.rotate(r); rr(-110, -70, 220, 140, 12, '#f3efe6'); g.fillStyle = '#111'; g.font = '900 34px Figtree'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(['Q', 'A', 'Q'][i] + (i + 1), 0, 0); g.restore(); });
  if (t >= 35.6) {
    const bars = [[35.7, 'SPACING WON', .9, '90%'], [37.32, 'BELIEVED CRAMMING WON', .72, '72%']];
    bars.forEach(([a, label, v, s], i) => { if (t < a) return; const k = eo(seg(t, a, a + .7)), y = 850 + i * 260; g.save(); g.fillStyle = '#f6f6f4'; g.font = '800 32px Figtree'; g.textAlign = 'left'; g.fillText(label, 120, y - 24);
      rrs(120, y, 840, 90, 16, 'rgba(246,246,244,.5)', 4); setGlow(i ? 'rgba(255,255,255,.6)' : rgba(HOT, .8), 16); rr(126, y + 6, 828 * v * k, 78, 12, i ? '#f6f6f4' : HOT); noGlow();
      g.fillStyle = i ? '#111' : '#fff'; g.font = '900 44px Figtree'; g.fillText(s, 150, y + 47); g.restore(); });
  }
  g.save(); g.fillStyle = 'rgba(246,246,244,.55)'; g.font = '600 24px Figtree'; g.textAlign = 'center'; g.fillText('Kornell, Applied Cognitive Psychology (2009)', 540, 1440); g.restore();
}
function blank(t) {   // 39.98–47.26: your mind goes blank in the exam — you're not bad at this
  bg(t); ground(GY); desk(420, GY, 420, 1); chair(350, GY, 1);
  g.save(); rr(500, GY - 168, 200, 16, 4, '#f3efe6'); g.restore();
  const up = ss(seg(t, 45.9, 46.5)); figure(360, GY - 4, 1, up > 0 ? lerpPose(P.sitSlump, P.sit, up) : P.sitSlump);
  if (t >= 40.6 && t < 45.82) { const k = pop(t, 40.6); bubble(560, 900, 170, 120, k); [[430, 1020, 16], [400, 1060, 10]].forEach(([x, y, r]) => bubble(x, y, r, r, k)); }
}
function bothWays(t) { const m = range(t); shot(t, 47.4, 1.8, m, 170); }   // 47.26–49.94
function above(t) {   // 49.94–52.7: snipers aim above the target
  const m = range(t, 1); g.save(); g.setLineDash([10, 12]); ln([m[0], m[1], TX, TY - 220], 3, 'rgba(246,246,244,.5)'); g.restore();
  const k = pop(t, 51.9); if (k > 0) { g.save(); g.globalAlpha = k; circ(TX, TY - 220, 44, HOT, 4); ln([TX - 64, TY - 220, TX + 64, TY - 220], 3, HOT); ln([TX, TY - 284, TX, TY - 156], 3, HOT); g.restore(); }
}
function tenMin(t) {   // 52.7–56.3: 10 minutes today (the phone locks), 10 in three days, 10 next week
  bg(t);
  if (t < 53.64) { lockBeat(t, LOCK, 540, 1060, 1.9, 0); return; }
  phone(540, 1150, .9, 0, { screen: 'lock', timer: '59:5' + Math.max(0, 9 - Math.floor(t - LOCK - .6)) });
  [['TODAY', 52.7], ['+3 DAYS', 53.64], ['NEXT WEEK', 54.92]].forEach(([s, a], i) => { if (t < a) return; const x = 220 + i * 320, k = pop(t, Math.max(a, 53.64)); g.save(); g.globalAlpha = k;
    rr(x - 120, 760, 240, 120, 18, i === 0 ? HOT : '#f6f6f4'); g.fillStyle = i === 0 ? '#fff' : '#111'; g.font = '900 40px Figtree'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('10 MIN', x, 800); g.font = '800 26px Figtree'; g.fillText(s, x, 846); g.restore(); });
}
function aimHigher(t) {   // 56.3–61.7: every review lifts it back up — aim higher, and it lands in the centre
  const m = range(t, 1);
  shot(t, 56.4, 1.4, m, 140, 90); shot(t, 58.3, 2.7, m, 140, 140);
  if (t >= 61.0) glow(TX, TY, 220, HOT, .45 * (1 - seg(t, 61.0, 61.7)) + .1);
}

const SHOTS = [[0, opening], [3.88, dropsYou], [6.32, opposite], [10.24, week], [13.72, notebook], [17.06, clock], [19.84, later], [25.98, retake],
  [32.22, flashcards], [39.98, blank], [47.26, bothWays], [49.94, above], [52.7, tenMin], [56.3, aimHigher]];
function draw(t) {
  let s = SHOTS[0][1]; for (const [a, f] of SHOTS) if (t >= a) s = f; s(t);
  fadeBlack(t, T.card - .35, .35, true);
  const boxes = headlines(t); boxes.push(subtitle(t, 300));
  return boxes;
}

const asr = await loadJSON('assets/words.json');
const words = []; for (const w of wordsFrom(asr)) { const s = w[2].trim(); if (s === '%' && words.length) { const p = words[words.length - 1]; p[2] = p[2].trim() + '%'; p[1] = w[1]; } else words.push(w); }
setWords(words);
run({ DUR, T, EVENTS, draw });
