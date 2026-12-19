// Picture cards for the « window » reels (a square picture cut fast over the wireframe head): each card is drawn in the
// window's own coordinates (0..w, 0..h) and replaces one stock photo of the reference with a 2D drawing (stick figures,
// type, simple props, no real people, no brand). Copied next to kit.js when a film needs it.
import { g, HOT, RED, seg, eo, clamp, lerp, h2, rgba, rr, rrs, ell, circ, ln, glow, noGlow, figure, P, phone, padlock, fmtTimer } from './kit.js';

export let R = { x: 117, y: 663, w: 790, h: 790 };
export const setWin = r => { R = r; };
// clip to the window, fill it, slow push-in (k: 0 → 1 over the card), then a soft vignette
export function inWin(k, fn, bg = '#0e0e10', zoom = .05) {
  g.save(); g.beginPath(); g.rect(R.x, R.y, R.w, R.h); g.clip();
  g.fillStyle = bg; g.fillRect(R.x, R.y, R.w, R.h);
  g.save(); g.translate(R.x + R.w / 2, R.y + R.h / 2); const s = 1 + zoom * clamp(k); g.scale(s, s); g.translate(-R.w / 2, -R.h / 2);
  fn(R.w, R.h); noGlow(); g.restore();
  const v = g.createRadialGradient(R.x + R.w / 2, R.y + R.h / 2, R.w * .35, R.x + R.w / 2, R.y + R.h / 2, R.w * .78);
  v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,.42)'); g.fillStyle = v; g.fillRect(R.x, R.y, R.w, R.h);
  g.restore();
}
const INK = '#141414', NOG = 'rgba(0,0,0,0)';
export const dark = (x, y, s, pose, o = {}) => figure(x, y, s, pose, { ink: INK, glowC: NOG, ...o });
export const POSE = {
  push: { hx: 0, hy: -124, to: 1.67, hd: -.55, thL: -.75, shL: -.45, thR: 1.0, shR: -.2, uaL: 1.5, faL: 2.2, uaR: 1.6, faR: 2.3 },
  guard: { hx: 0, hy: -146, to: .2, hd: -.15, thL: -.35, shL: -.15, thR: .35, shR: .05, uaL: .5, faL: 2.75, uaR: .75, faR: 2.9 },
  rope: { hx: 0, hy: -172, to: 0, hd: 0, thL: .08, shL: -.2, thR: -.04, shR: -.3, uaL: .5, faL: .95, uaR: -.5, faR: -.95 },
  spread: { hx: 0, hy: -154, to: 0, hd: -.1, thL: .1, shL: .1, thR: -.1, shR: -.1, uaL: -1.5, faL: -1.55, uaR: 1.5, faR: 1.55 },
  sign: { hx: 0, hy: -154, to: 0, hd: .05, thL: .06, shL: .06, thR: -.06, shR: -.06, uaL: 1.0, faL: 2.4, uaR: .9, faR: 2.5 },
  reach: { hx: 0, hy: -146, to: .55, hd: .2, thL: -.2, shL: -.1, thR: .35, shR: .05, uaL: .5, faL: .6, uaR: 1.1, faR: 1.0 },
  kneel: { hx: 0, hy: -70, to: .25, hd: -.4, thL: 1.5, shL: .05, thR: .3, shR: -1.4, uaL: .6, faL: 1.6, uaR: 1.9, faR: 2.4 },
  fist: { hx: 0, hy: -154, to: 0, hd: -.25, thL: .14, shL: .1, thR: -.14, shR: -.1, uaL: -2.6, faL: -3.0, uaR: 2.6, faR: 3.0 },
  run: { hx: 0, hy: -150, to: .35, hd: -.1, thL: -.8, shL: -1.6, thR: .9, shR: .1, uaL: 1.2, faL: 2.2, uaR: -.9, faR: -.3 },
};
export const font = (w, s, f = 'Figtree') => `${w} ${s}px ${f}`;
export function txt(s, x, y, f, c, al = 'center', sx = 1) {
  g.save(); g.font = f; g.fillStyle = c; g.textAlign = al; g.textBaseline = 'middle'; g.translate(x, y); g.scale(sx, 1); g.fillText(s, 0, 0); g.restore();
}
export function grad(w, h, a, b, dir = 'v') { const gr = dir === 'v' ? g.createLinearGradient(0, 0, 0, h) : g.createLinearGradient(0, 0, w, 0); gr.addColorStop(0, a); gr.addColorStop(1, b); g.fillStyle = gr; g.fillRect(0, 0, w, h); }
export function paperBg(w, h, seed = 1) {
  grad(w, h, '#ecebe4', '#d9d7ce');
  for (let i = 0; i < 90; i++) { g.fillStyle = `rgba(90,80,60,${.03 + .05 * h2(i, seed)})`; g.fillRect(h2(i, seed + 1) * w, h2(i, seed + 2) * h, 1 + 3 * h2(i, seed + 3), 1); }
}
function boulder(x, y, r, lit = '#8d8a86') {
  const gr = g.createRadialGradient(x - r * .35, y - r * .4, r * .1, x, y, r); gr.addColorStop(0, lit); gr.addColorStop(1, '#1d1c1b');
  g.beginPath(); for (let i = 0; i <= 40; i++) { const a = i / 40 * 6.283, rr_ = r * (1 + .05 * Math.sin(a * 5) + .03 * Math.sin(a * 11)); g.lineTo(x + Math.cos(a) * rr_, y + Math.sin(a) * rr_); }
  g.fillStyle = gr; g.fill();
  for (let i = 0; i < 26; i++) { const a = h2(i, 7) * 6.28, d = r * .85 * Math.sqrt(h2(i, 8)); ell(x + Math.cos(a) * d, y + Math.sin(a) * d, 3 + 9 * h2(i, 9), 2 + 6 * h2(i, 9), 'rgba(0,0,0,.25)'); }
}

// ---------- the cards (w, h = window size; t = film time)
export function sisyphus(w, h, t) {   // a man pushes a boulder up a steep dark slope
  grad(w, h, '#3a3938', '#121212');
  const a = -.62, x0 = w * .2, y0 = h * .98;
  g.save(); g.translate(x0, y0); g.rotate(a);
  g.fillStyle = '#1b1a19'; g.fillRect(-400, 0, 1600, 600); ln([-400, 0, 1200, 0], 4, 'rgba(210,205,195,.5)');
  for (let i = 0; i < 14; i++) ln([h2(i, 3) * 1100 - 200, 20 + h2(i, 4) * 160, h2(i, 3) * 1100 - 120 + 90 * h2(i, 5), 30 + h2(i, 4) * 160], 2, 'rgba(255,255,255,.07)');
  const step = Math.sin(t * 2.2) * 4;
  boulder(640 + step, -178, 178, '#9a9690');
  figure(360 + step, 0, 1.3, POSE.push, { glowC: 'rgba(255,255,255,.25)' });
  g.restore();
}
export function paperLine(w, h, t, line, opt = {}) {   // one line on paper, a highlighter over it (k = how much is typed)
  paperBg(w, h, opt.seed || 3);
  for (let i = 0; i < 6; i++) { g.fillStyle = 'rgba(40,40,40,.12)'; g.fillRect(70, 120 + i * 110 + (i > 2 ? 140 : 0), w - 140, 3); }
  const f = font(500, opt.size || 50, 'Crimson'); g.font = f; const full = g.measureText(line).width, k = opt.k ?? 1;
  const shown = k >= 1 ? line : line.split(' ').slice(0, Math.max(1, Math.ceil(line.split(' ').length * k))).join(' ');
  g.font = f; const tw = g.measureText(shown).width, x = w / 2 - full / 2, y = h / 2;
  g.fillStyle = opt.hl || 'rgba(214,236,92,.62)'; g.fillRect(x - 10, y - 30, (tw + 20) * eo(clamp((opt.hk ?? 1))), 62);
  txt(shown, x, y + 2, f, '#262420', 'left');
}
export function wordCard(w, h, s, opt = {}) {   // a few serif words on black
  if (opt.bg) { g.fillStyle = opt.bg; g.fillRect(0, 0, w, h); }
  txt(s, w / 2, h / 2, font(400, opt.size || 64, opt.font || 'Gloock'), opt.c || '#f1e6a4');
}
export function youVsYou(w, h, t) {   // « ITS YOU VS YOU »: a glowing scribbled boulder, a small figure pushing it
  txt('ITS YOU VS YOU', w / 2, 120, font(400, 42, 'Crimson'), '#e9e9e6', 'center', 1);
  const cx = w / 2 + 20, cy = h * .56;
  g.save(); g.shadowColor = 'rgba(255,255,255,.8)'; g.shadowBlur = 16; g.lineWidth = 1.6;
  for (let i = 0; i < 34; i++) { const r0 = lerp(20, 135, Math.sqrt(h2(i, 2))); g.beginPath(); for (let j = 0; j <= 30; j++) { const a = j / 30 * 6.283 + i, r = r0 + 9 * Math.sin(a * 3 + i + t) + 8 * h2(i, j); g.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r); } g.strokeStyle = `rgba(235,235,255,${.25 + .45 * h2(i, 1)})`; g.stroke(); }
  g.restore();
  ln([cx - 260, cy + 260, cx + 240, cy + 30], 3, 'rgba(240,240,240,.6)');
  g.save(); g.translate(cx - 130, cy + 180); g.rotate(-.42); figure(0, 0, .42, POSE.push); g.restore();
}
export function spread(w, h, t, big = 'Win.') {   // a man on a stage, arms spread: « I always / Win. »
  grad(w, h, '#7d7b78', '#2c2b2a');
  for (let i = 0; i < 11; i++) ell(40 + i * 72, h * .93 + 12 * h2(i, 2), 30, 46, 'rgba(18,18,18,.75)');   // a crowd's heads, out of focus
  glow(w / 2, h * .25, 380, '#ffffff', .16);
  dark(w / 2, h * .98, 1.5, POSE.spread, { w: 22 });
  txt('I always', w * .56, h * .16, font(500, 30), '#fff', 'left');
  g.save(); g.shadowColor = 'rgba(0,0,0,.5)'; g.shadowBlur = 20; txt(big, w * .56, h * .3, font(800, 120), '#fff', 'left'); g.restore();
}
export function lines(w, h, t, s = 'I WILL WIN', n = 8, red = -1) {   // the same words stacked on black
  const fs = h / n * .95;
  for (let i = 0; i < n; i++) txt(s, w / 2, (i + .5) * h / n, font(400, fs, 'Gloock'), i === red ? HOT : '#f4f4f2', 'center', .8);
}
export function shadow(w, h, t) {   // a boy stands on pale ground; his long shadow is a winged champion: « Born to Win »
  grad(w, h, '#a3a29f', '#6f6e6b');
  const fx = w * .72, fy = h * .8;
  g.save(); g.translate(fx, fy); g.rotate(-.7); g.scale(1.1, 1.75); g.globalAlpha = .8;
  dark(0, 0, .95, P.arms, { w: 30, backDim: 1 });
  g.fillStyle = INK; [-1, 1].forEach(sd => { g.beginPath(); g.moveTo(sd * 10, -240); g.quadraticCurveTo(sd * 240, -360, sd * 280, -170); g.quadraticCurveTo(sd * 170, -215, sd * 10, -200); g.fill(); });
  g.restore();
  dark(fx, fy, .95, P.stand, { w: 20 });
  txt('Born to Win', w * .4, h * .5, font(500, 26, 'Crimson'), '#d8d6d0');
}
export function sketch(w, h, t, quote = '“I WILL WIN”', pose = POSE.guard, s = 1) {   // white page, a quote and a pen sketch
  g.fillStyle = '#fbfbf8'; g.fillRect(0, 0, w, h);
  txt(quote, w / 2, h * .2, font(400, 46, 'Gloock'), '#111');
  for (let j = 0; j < 3; j++) { g.save(); g.translate(Math.sin(j * 2.1) * 3, Math.cos(j * 1.3) * 3); g.globalAlpha = j ? .35 : 1; dark(w / 2, h * .86, 1.15 * s, pose, { w: j ? 6 : 12 }); g.restore(); }
  for (let i = 0; i < 18; i++) ln([w / 2 - 150 + h2(i, 4) * 300, h * .86 + 4, w / 2 - 150 + h2(i, 4) * 300 + 40, h * .86 + 4], 2, 'rgba(0,0,0,.4)');
}
export function blurText(w, h, t, rows, sharp) {   // a page of text, out of focus except one line
  grad(w, h, '#e7e5df', '#c9c7c0');
  rows.forEach((s, i) => { const y = 90 + i * 120, b = i === sharp ? 0 : Math.min(6, Math.abs(i - sharp) * 2.2);
    g.save(); g.filter = b ? `blur(${b}px)` : 'none'; txt(s, 40, y, font(i === sharp ? 600 : 400, 64, 'Crimson'), '#1c1b19', 'left'); g.restore(); });
}
export function cash(w, h, t) {   // a stack of notes and a wristwatch on a car seat (no brand, no real currency)
  grad(w, h, '#b8b6b2', '#5e5c59');
  for (let i = 0; i < 6; i++) ln([60 + i * 130, 0, 40 + i * 130, h], 3, 'rgba(0,0,0,.12)');
  for (let i = 0; i < 7; i++) { g.save(); g.translate(w * .45 + (i - 3) * 22, h * .38 + i * 6); g.rotate(-.25 + i * .07);
    rr(-150, -70, 300, 140, 6, i % 2 ? '#c9cfb8' : '#d8dcc6'); rrs(-150, -70, 300, 140, 6, 'rgba(0,0,0,.25)', 2); txt('100', -100, -36, font(800, 28), 'rgba(60,70,50,.8)'); circ(40, 0, 34, 'rgba(60,70,50,.45)', 3); g.restore(); }
  g.save(); g.translate(w * .62, h * .74); rr(-60, -170, 120, 340, 30, '#2a2a2a');
  ell(0, 0, 92, 92, '#cfd0d2'); ell(0, 0, 78, 78, '#151719'); for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283; ln([Math.cos(a) * 64, Math.sin(a) * 64, Math.cos(a) * 72, Math.sin(a) * 72], 4, '#ddd'); }
  ln([0, 0, 0, -52], 5, '#eee'); ln([0, 0, 38, 10], 5, '#eee'); g.restore();
}
export function stairs(w, h, t) {   // steps marked « fail » climb to a trophy
  const n = 6, sw = 86, sh = 52, x0 = 110, y0 = h * .78;
  for (let i = 0; i < n; i++) { const x = x0 + i * sw, y = y0 - i * sh; g.fillStyle = '#f2f2f0'; g.fillRect(x, y, sw, 16); txt('fail', x + sw / 2, y + 34, font(500, 20, 'Crimson'), '#cfcfcc'); }
  const tx = x0 + n * sw + 50, ty = y0 - n * sh - 20; g.fillStyle = '#f2f2f0'; g.fillRect(tx - 70, ty + 20, 140, 16);
  g.save(); g.shadowColor = 'rgba(255,255,255,.7)'; g.shadowBlur = 14;
  g.beginPath(); g.moveTo(tx - 34, ty - 70); g.lineTo(tx + 34, ty - 70); g.quadraticCurveTo(tx + 30, ty - 20, tx, ty - 14); g.quadraticCurveTo(tx - 30, ty - 20, tx - 34, ty - 70); g.fillStyle = '#f2f2f0'; g.fill();
  g.fillRect(tx - 5, ty - 16, 10, 22); g.fillRect(tx - 22, ty + 4, 44, 12); g.restore();
  txt('SUCCESS', tx, ty - 100, font(700, 18), '#bdbdba');
  figure(x0 - 30, y0, .32, P.stand);
}
export function toggles(w, h, t, on = 1) {   // Motivation off, Discipline on
  [['Motivation', 0], ['Discipline', on]].forEach(([s, k], i) => { const y = h * .43 + i * 110, x = w * .3;
    rr(x - 50, y - 26, 100, 52, 26, k ? HOT : '#4a4a4c'); ell(x - 24 + 48 * k, y, 22, 22, '#f4f4f2');
    txt(s, x + 90, y + 2, font(400, 46, 'Crimson'), '#e9e9e6', 'left'); });
}
export function graffiti(w, h, t, rows = ['SUCCESS', 'IS THE', 'BEST', 'REVENGE']) {   // black spray paint on a brick wall
  g.fillStyle = '#8c8a86'; g.fillRect(0, 0, w, h);
  for (let r = 0; r * 44 < h; r++) for (let c = -1; c * 120 < w; c++) { const x = c * 120 + (r % 2) * 60, y = r * 44; rr(x + 3, y + 3, 114, 38, 3, `rgb(${150 + 30 * h2(r, c) | 0},${148 + 28 * h2(r, c) | 0},${142 + 26 * h2(r, c) | 0})`); }
  rows.forEach((s, i) => { g.save(); g.translate(70, 150 + i * 150); g.rotate(-.04 + .03 * Math.sin(i * 2)); g.font = font(900, 118); g.textBaseline = 'middle';
    g.shadowColor = 'rgba(0,0,0,.5)'; g.shadowBlur = 6; g.fillStyle = '#121212'; g.fillText(s, 0, 0); noGlow();
    for (let j = 0; j < 6; j++) { const x = 30 + h2(i, j) * g.measureText(s).width * .9; ln([x, 44, x, 60 + 70 * h2(j, i)], 4, 'rgba(18,18,18,.8)'); } g.restore(); });
}
export function definition(w, h, t, word = 'Winner.', ipa = '/ˈwɪnər/ noun', def = 'someone who does not make excuses.') {
  txt(word, 70, h * .4, font(400, 104, 'Crimson'), '#f4f4f2', 'left');
  txt(ipa, 74, h * .52, font(400, 32, 'Crimson'), '#b9b9b6', 'left');
  txt(def, 74, h * .62, font(400, 32, 'Crimson'), '#d9d9d6', 'left');
}
export function doorway(w, h, t, mode = 'rope') {   // a figure against a bright doorway: skipping rope, or a fighter walking out
  grad(w, h, '#2a2a2a', '#0c0c0c');
  const dx = w * .38, dw = w * .34; const gr = g.createLinearGradient(dx, 0, dx + dw, 0); gr.addColorStop(0, '#e9e9e6'); gr.addColorStop(1, '#ffffff'); g.fillStyle = gr; g.fillRect(dx, h * .12, dw, h * .82);
  glow(dx + dw / 2, h * .5, 420, '#ffffff', .25);
  g.fillStyle = '#0b0b0b'; g.fillRect(w * .12, 0, 26, h * .3); rr(w * .07, h * .28, 110, 300, 40, '#161616');   // a heavy bag
  circ(w * .86, h * .18, 40, '#9a9a98', 5);
  const j = Math.abs(Math.sin(t * 7)) * 26;
  if (mode === 'rope') { const f = dark(dx + dw / 2, h * .92 - j, 1.25, POSE.rope, { w: 22 }), up = Math.cos(t * 7);
    const cy = up > 0 ? f.head[1] - 120 * up : h * .92 + 30 - 50 * up;
    g.beginPath(); g.moveTo(...f.handL); g.quadraticCurveTo(dx + dw / 2, cy, ...f.hand); g.strokeStyle = 'rgba(15,15,15,.9)'; g.lineWidth = 4; g.stroke(); }
  else dark(dx + dw / 2, h * .94, 1.3, POSE.guard, { w: 22 });
}
export function silhouettes(w, h, t) {   // two silhouettes against a low sun; one pulls the other up
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#d9d7d2'); gr.addColorStop(.55, '#7a7874'); gr.addColorStop(1, '#151515'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  glow(w * .5, h * .3, 300, '#ffffff', .9); ell(w * .5, h * .3, 46, 46, '#ffffff');
  g.fillStyle = '#121212'; g.beginPath(); g.moveTo(0, h * .8); g.quadraticCurveTo(w * .5, h * .66, w, h * .8); g.lineTo(w, h); g.lineTo(0, h); g.fill();
  dark(w * .4, h * .75, 1.15, POSE.reach, { w: 22 }); dark(w * .64, h * .8, 1.05, POSE.kneel, { w: 22, flip: true });
}
export function sign(w, h, t, rows = ['I WILL', 'WIN.', 'I PROMISE']) {   // a figure holds a cardboard sign in a grey street
  grad(w, h, '#6d6c69', '#2a2928');
  for (let i = 0; i < 5; i++) ell(80 + i * 170, h * .3, 50, 120, 'rgba(30,30,30,.4)');
  dark(w / 2, h * 1.08, 1.6, POSE.sign, { w: 24 });
  g.save(); g.translate(w / 2, h * .48); g.rotate(-.03); rr(-210, -170, 420, 330, 6, '#d6cbb4'); rrs(-210, -170, 420, 330, 6, 'rgba(0,0,0,.3)', 3);
  rows.forEach((s, i) => txt(s, 0, -100 + i * 100, font(900, i === 2 ? 58 : 86), '#161616', 'center', .82)); g.restore();
}
export function lockCard(w, h, t, at, x = w / 2, y = h / 2, s = 2.35) {   // ours: the phone in the window locks — red padlock, 59:59
  const k = seg(t, at - .25, at), timer = t < at ? '' : fmtTimer(3599 - Math.floor(Math.max(0, t - at - .6)));
  phone(x, y, s, 0, { t, screen: k <= 0 ? 'feed' : 'lock', lockK: k, timer });
  if (t > at && t < at + .6) glow(x, y, 220 * s, HOT, .35 * (1 - seg(t, at, at + .6)));
}
export function scribbleBall(x, y, r, t, ink = 'rgba(0,0,0,', n = 46) {   // a boulder drawn as a ball of pencil loops
  g.lineWidth = 1.6;
  for (let i = 0; i < n; i++) { const r0 = lerp(15, r, Math.sqrt(h2(i, 4))); g.beginPath();
    for (let j = 0; j <= 24; j++) { const an = j / 24 * 6.283 + i * 1.7, rr_ = r0 + 10 * Math.sin(an * 3 + i + t * .5) + 6 * h2(i, j); g.lineTo(x + Math.cos(an) * rr_, y + Math.sin(an) * rr_); }
    g.strokeStyle = ink + (.3 + .5 * h2(i, 5)) + ')'; g.stroke(); }
}
export function sisSketch(w, h, t, opt = {}) {   // pencil Sisyphus on white: a scribbled boulder pushed up a hatched slope
  g.fillStyle = '#fbfbf8'; g.fillRect(0, 0, w, h);
  g.save(); g.translate(w * .1, h * .97); g.rotate(-.5);
  for (let i = 0; i < 44; i++) { const x = h2(i, 1) * 1000 - 60, y = 8 + h2(i, 2) * 150; ln([x, y, x + 50, y + 34], 2, 'rgba(0,0,0,.3)'); }
  ln([-120, 0, 1100, 0], 4, '#111');
  scribbleBall(640, -178, 175, t);
  dark(360, 0, 1.3, POSE.push, { w: 15 });
  g.restore();
  if (opt.title) txt(opt.title, w / 2, h * .12, font(400, opt.size || 64, 'Gloock'), '#111', 'center', .82);
}
export { padlock, RED };

export function horse(x, y, s, ph = 0, c = '#121212') {   // a galloping horse in silhouette, feet at y, facing right
  g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = c; g.strokeStyle = c; g.lineCap = 'round';
  ell(0, -120, 95, 40, c);
  g.beginPath(); g.moveTo(60, -140); g.quadraticCurveTo(95, -200, 120, -215); g.lineTo(150, -185); g.quadraticCurveTo(110, -165, 85, -110); g.fill();
  g.beginPath(); g.ellipse(140, -200, 34, 15, .6, 0, 6.283); g.fill();
  g.beginPath(); g.moveTo(-90, -130); g.quadraticCurveTo(-140, -110, -150, -60); g.lineWidth = 12; g.stroke();
  [[-60, 0], [-40, 1.6], [55, 3.1], [75, 4.7]].forEach(([lx, o]) => { const a = Math.sin(ph + o) * .6;
    g.beginPath(); g.moveTo(lx, -100); const kx = lx + Math.sin(a) * 50, ky = -100 + Math.cos(a) * 50; g.lineTo(kx, ky); g.lineTo(kx + Math.sin(a * 1.6 - .3) * 50, ky + Math.cos(a * 1.6 - .3) * 50); g.lineWidth = 14; g.stroke(); });
  g.restore();
}
export function rider(x, y, s, ph = 0, c = '#121212', arm = 0) {   // a horse and its rider (arm: 1 = sword raised)
  horse(x, y, s, ph, c);
  const f = figure(x - 5 * s, y - 120 * s, .62 * s, { ...P.sit, uaR: arm ? 2.9 : .9, faR: arm ? 3.0 : 1.6 }, { ink: c, glowC: 'rgba(0,0,0,0)', backDim: 1 });
  if (arm) ln([f.hand[0], f.hand[1], f.hand[0] + 20 * s, f.hand[1] - 110 * s], 5 * s, c);
}
export function car(x, y, s, col = '#e9e9e6', opt = {}) {   // a low sports car in profile, facing right, wheels on y (no brand)
  g.save(); g.translate(x, y); g.scale(s * (opt.flip ? -1 : 1), s);
  g.beginPath(); g.moveTo(-200, -18); g.lineTo(-206, -46); g.quadraticCurveTo(-190, -72, -120, -80); g.quadraticCurveTo(-60, -122, 20, -120);
  g.quadraticCurveTo(80, -112, 130, -72); g.quadraticCurveTo(192, -62, 208, -34); g.lineTo(204, -18); g.closePath(); g.fillStyle = col; g.fill();
  g.beginPath(); g.moveTo(-100, -84); g.quadraticCurveTo(-50, -114, 18, -112); g.quadraticCurveTo(70, -106, 110, -76); g.closePath(); g.fillStyle = 'rgba(10,12,16,.85)'; g.fill();
  [-125, 128].forEach(wx => { ell(wx, -20, 36, 36, '#0c0c0c'); ell(wx, -20, 20, 20, '#8e9096'); ell(wx, -20, 7, 7, '#0c0c0c'); });
  if (opt.lights) { ell(196, -44, 14, 5, '#fff7d6'); glow(220, -44, 90, '#fff2c0', .5); }
  g.restore();
}
export function carFront(x, y, s, col = '#e9e9e6', lit = 1) {   // the same car head-on, headlights on
  g.save(); g.translate(x, y); g.scale(s, s);
  g.beginPath(); g.moveTo(-190, 0); g.lineTo(-200, -50); g.quadraticCurveTo(-150, -80, -90, -88); g.lineTo(-60, -130); g.lineTo(60, -130); g.lineTo(90, -88); g.quadraticCurveTo(150, -80, 200, -50); g.lineTo(190, 0); g.closePath(); g.fillStyle = col; g.fill();
  g.beginPath(); g.moveTo(-80, -92); g.lineTo(-54, -124); g.lineTo(54, -124); g.lineTo(80, -92); g.closePath(); g.fillStyle = '#14161a'; g.fill();
  rr(-150, -30, 300, 22, 8, '#1a1a1a'); rr(-170, -6, 50, 12, 4, '#111'); rr(120, -6, 50, 12, 4, '#111');
  [-1, 1].forEach(sd => { g.save(); g.translate(sd * 135, -58); g.rotate(sd * -.18); rr(-34, -6, 68, 12, 6, '#fff8e0'); g.restore(); if (lit) glow(sd * 135, -58, 150, '#fff2c8', .45 * lit); });
  g.restore();
}
export function carRear(x, y, s, col = '#e9e9e6') {   // the same car from behind, amber tail lights
  g.save(); g.translate(x, y); g.scale(s, s);
  g.beginPath(); g.moveTo(-200, 0); g.lineTo(-210, -60); g.quadraticCurveTo(-160, -90, -100, -96); g.lineTo(-70, -136); g.lineTo(70, -136); g.lineTo(100, -96); g.quadraticCurveTo(160, -90, 210, -60); g.lineTo(200, 0); g.closePath(); g.fillStyle = col; g.fill();
  g.beginPath(); g.moveTo(-90, -100); g.lineTo(-64, -130); g.lineTo(64, -130); g.lineTo(90, -100); g.closePath(); g.fillStyle = '#14161a'; g.fill();
  [-1, 1].forEach(sd => { rr(sd * 150 - 40, -70, 80, 14, 6, '#ff9a4a'); glow(sd * 150, -63, 110, '#ff8a3d', .35); });
  for (let i = 0; i < 5; i++) rr(-90 + i * 40, -40, 22, 30, 3, '#1b1b1b');
  ell(-30, -8, 14, 10, '#222'); ell(30, -8, 14, 10, '#222');
  g.restore();
}
export function face(x, y, s, opt = {}) {   // a face in profile, facing right (forehead, nose, lips, chin), rim-lit
  g.save(); g.translate(x, y); g.scale(s, s);
  const path = () => { g.beginPath(); g.moveTo(-30, -330); g.bezierCurveTo(20, -300, 42, -210, 36, -130); g.lineTo(52, -100); g.lineTo(42, -78);
    g.bezierCurveTo(70, -36, 96, -6, 102, 18); g.lineTo(70, 34); g.lineTo(78, 58); g.lineTo(64, 72); g.lineTo(74, 92); g.bezierCurveTo(60, 112, 54, 132, 60, 152);
    g.bezierCurveTo(40, 192, 0, 202, -50, 212); g.lineTo(-60, 420); g.lineTo(-420, 420); g.lineTo(-420, -330); g.closePath(); };
  path(); const gr = g.createLinearGradient(-200, 0, 100, 0); gr.addColorStop(0, '#07090c'); gr.addColorStop(1, opt.skin || '#1c2a33'); g.fillStyle = gr; g.fill();
  g.save(); path(); g.clip(); g.shadowColor = opt.rim || '#5fd0ff'; g.shadowBlur = 24; path(); g.strokeStyle = rgba(opt.rim || '#5fd0ff', .9); g.lineWidth = 6; g.stroke(); g.restore();
  g.beginPath(); g.moveTo(-6, -92); g.quadraticCurveTo(14, -102, 26, -90); g.quadraticCurveTo(12, -84, -6, -92); g.fillStyle = 'rgba(200,235,255,.75)'; g.fill();
  g.restore();
}
