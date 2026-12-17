// video-131 « The stinger » — the reel DgZrFu3RK6t redone in 2D on its own soundtrack (voice + music).
// A bumblebee on skin, its sting; then the sentence one word at a time on black; then someone studying at a desk (the reel's
// live footage, drawn). Ours: « LOCKING IN » in red, and on « lock in » the phone on the desk locks; then the end card.
import { g, W, H, HOT, RED, seg, ss, eo, clamp, lerp, pop, env, lockBeat, subtitle, setWords, wordsFrom, loadJSON, ell, rr, ln, glow, h2, fadeBlack, big, run } from './kit.js';
const LOCK = 12.94;
const T = { card: 15.4 }; T.logo = T.card + .25; const DUR = T.card + 3.3;
const EVENTS = [{ t: 0, type: 'audio', cuts: [], end: 15.35, fade: .3 }, { t: LOCK, type: 'lock' }, { t: T.card, type: 'card' }, { t: T.logo, type: 'end' }];
let WORDS = [];

function skin(t) {
  const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, '#7a4a3e'); gr.addColorStop(.32, '#e7b4a2'); gr.addColorStop(1, '#d99a86'); g.fillStyle = gr; g.fillRect(0, 0, W, H);
  g.fillStyle = '#5a3a30'; g.fillRect(0, 0, W, 520);   // the room behind, out of focus
  g.beginPath(); g.moveTo(0, 620); g.bezierCurveTo(300, 520, 760, 520, W, 600); g.lineTo(W, H); g.lineTo(0, H); g.fillStyle = '#e8b6a4'; g.fill();
  for (let i = 0; i < 60; i++) { const x = h2(i, 1) * W, y = 700 + h2(i, 2) * 1200, a = h2(i, 3) * 3; ln([x, y, x + Math.cos(a) * 60, y + Math.sin(a) * 26], 3, 'rgba(70,40,30,.55)'); }
}
function bee(x, y, s, t, sting) {
  g.save(); g.translate(x, y); g.scale(s, s);
  const fl = Math.sin(t * 90) * .5;
  g.globalAlpha = .45; ell(-10, -70, 70, 34, '#eef3f6', -.5 + fl * .2); ell(30, -64, 60, 28, '#eef3f6', -.2 - fl * .2); g.globalAlpha = 1;
  for (let i = 0; i < 6; i++) { const lx = -60 + i * 26, k = Math.sin(t * 14 + i) * 6; ln([lx, 30, lx - 10 + k, 80, lx - 4 + k, 104], 5, '#1a1612'); }
  if (sting > 0) ln([-118, 20, -118 - 40 * sting, 20 + 70 * sting], 7, '#141210');
  g.save(); g.beginPath(); g.ellipse(-20, 0, 110, 70, 0, 0, Math.PI * 2); g.clip();
  g.fillStyle = '#f2c230'; g.fillRect(-140, -80, 260, 160); g.fillStyle = '#16130f'; g.fillRect(-140, -80, 40, 160); g.fillRect(-60, -80, 36, 160); g.fillRect(10, -80, 30, 160); g.restore();
  for (let i = 0; i < 90; i++) { const a = h2(i, 7) * 6.28; ln([-20 + Math.cos(a) * 104, Math.sin(a) * 64, -20 + Math.cos(a) * 122, Math.sin(a) * 78], 3, i % 3 ? 'rgba(242,194,48,.8)' : 'rgba(22,19,15,.8)'); }
  ell(100, 6, 44, 42, '#16130f'); ln([120, -26, 150, -70], 4, '#16130f'); ln([130, -20, 172, -50], 4, '#16130f');
  g.restore();
}
function sting(t) {   // 0–3.94
  skin(t); const walk = seg(t, 0, 1.6), x = lerp(300, 560, eo(walk)), st = ss(seg(t, 1.7, 2.3));
  bee(x, 1000 - st * 20, 1.5, t, st);
  if (t > 2.3) { const k = seg(t, 2.3, 3.9); ell(x - 177 - 60 * 1.5 * .35, 1100, 60 + 40 * k, 30 + 20 * k, `rgba(200,60,60,${.25 * k})`); }
}
function oneWord(t) {   // 3.94–8.5: the words one at a time, white on black; « LOCKING IN » in red
  g.fillStyle = '#000'; g.fillRect(0, 0, W, H);
  let w = null; for (const x of WORDS) if (x[0] <= t && x[0] >= 3.9) w = x; if (!w) return;
  const s = w[2].trim().replace(/[.,]/g, '').toUpperCase(), red = s === 'LOCKING' || (s === 'IN' && w[0] < 6.1);
  g.save(); g.font = '900 120px Figtree'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = red ? HOT : '#f6f6f4';
  g.shadowColor = red ? 'rgba(232,56,61,.8)' : 'rgba(255,255,255,.35)'; g.shadowBlur = red ? 30 : 16; g.fillText(s, 540, 860); g.restore();
}
function study(t) {   // 8.5–15.35: from above, an open book, pages turning, a pencil; the phone at the corner
  const gr = g.createLinearGradient(0, 0, W, H); gr.addColorStop(0, '#2a1c14'); gr.addColorStop(1, '#120c08'); g.fillStyle = gr; g.fillRect(0, 0, W, H);
  for (let i = 0; i < 4; i++) rr(60 + i * 18, 470 + i * 26, 560, 70, 8, ['#cfc6b4', '#b9b09e', '#d8d0bf', '#a89f8e'][i]);   // a stack of books behind
  glow(540, 1000, 700, '#ffdcae', .14);
  const bx = 120, by = 760, bw = 840, bh = 620;
  rr(bx - 10, by - 10, bw + 20, bh + 20, 14, '#3a2e24'); rr(bx, by, bw / 2, bh, 6, '#ece6d8'); rr(bx + bw / 2, by, bw / 2, bh, 6, '#f1ebdd');
  for (let p = 0; p < 2; p++) for (let r = 0; r < 14; r++) { const x0 = bx + 40 + p * bw / 2, w = (bw / 2 - 80) * (r % 5 === 4 ? .6 : 1); rr(x0, by + 50 + r * 38, w, 10, 4, 'rgba(60,55,48,.35)'); }
  const per = 1.45, ph = ((t - 8.7) % per) / per, n = Math.floor((t - 8.7) / per);
  if (t > 8.7 && t < 12.2 && ph < .55) {   // a page turning over the spine
    const k = ss(ph / .55), wx = Math.cos(Math.PI * k) * bw / 2; g.save(); g.fillStyle = k < .5 ? '#f6f1e4' : '#e4ddcc';
    g.beginPath(); g.moveTo(bx + bw / 2, by); g.lineTo(bx + bw / 2 + wx, by - 30 * Math.sin(Math.PI * k)); g.lineTo(bx + bw / 2 + wx, by + bh - 30 * Math.sin(Math.PI * k)); g.lineTo(bx + bw / 2, by + bh); g.fill();
    const hx = bx + bw / 2 + wx; ell(hx + 30, by + bh * .55, 70, 46, '#d7a48c'); g.restore();
  }
  const px = 700 + Math.sin(t * 7) * 40 * (t > 12.2 ? 1 : 0), py = 1180 + Math.cos(t * 9) * 8;   // writing hand + pencil
  ell(px + 70, py + 80, 90, 60, '#d7a48c'); ln([px, py, px + 150, py + 170], 14, '#f2c230'); ln([px, py, px + 16, py + 18], 14, '#2a2622');
  lockBeat(t, LOCK, 880, 1560, 1.1, .32);
  big(['SO *LOCK IN*'], 560, 110, pop(t, 12.38));
  big(['AND RETIRE THEM.'], 680, 84, pop(t, 13.78));
}
function draw(t) {
  if (t < 3.94) sting(t); else if (t < 8.5) oneWord(t); else study(t);
  fadeBlack(t, T.card - .3, .3, true);
  return [t < 3.94 || t >= 8.5 ? subtitle(t, 300) : null];
}
const asr = await loadJSON('assets/words.json');
WORDS = wordsFrom(asr); setWords(WORDS);
run({ DUR, T, EVENTS, draw, fonts: ['900 120px Figtree'] });
