// video-111 « Le filon » — page contract (render(t), DUR, READY, EV, TEXTS) for the lemo-opuscar render tools.
// Pure function of t, drawn in 2D in one world (the final wide frame, 1080×1920) seen through a camera; the diamond vein is
// painted once at load (2×, seeded hash). Ours at the end: the phone locks (red padlock), he takes the pickaxe and hits the wall.
import * as ST from './story.js';
import { seg, ss, eo, eio, clamp, lerp, hash } from '/core/lib.js';
const { SH, WORDS, LOCK, HIT, T, DUR } = ST;

const W = 1080, H = 1920;
const cv = document.getElementById('c'); cv.width = W; cv.height = H;
cv.style.width = (innerWidth || W) + 'px'; cv.style.height = (innerHeight || H) + 'px';
const g0 = cv.getContext('2d'); let g = g0;
const RED = '#C41919', BONE = '#F4F1EA', CREAM = '#F5F0E8', LOGO_BG = '#F9EBDE', CTA = 'Download now';
const PH = ['#ff2d4a', '#2ad4e6', '#ffd21f', '#2f8bff', '#ffd21f', '#ff3fa4', '#2f8bff', '#ffd21f', '#ff7a1a', '#2fd46a', '#ff3f9a', '#a94cff', '#2f8bff', '#ffd21f', '#ff3f9a', '#2fd46a', '#a94cff', '#ff2d4a', '#2fd46a', '#ff3f9a', '#a94cff', '#ff2d4a', '#2ad4e6', '#2f8bff', '#2fd46a', '#a94cff', '#ff2d4a', '#2ad4e6', '#ffd21f', '#2f8bff', '#2fd46a'];
let logo, badge, vein, sparks = [];
function noGlow() { g.shadowBlur = 0; g.shadowColor = 'rgba(0,0,0,0)'; g.shadowOffsetY = 0; }
function rgba(hex, a) { const n = parseInt(hex.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`; }
function rr(x, y, w, h, r, f) { g.beginPath(); g.roundRect(x, y, w, h, r); g.fillStyle = f; g.fill(); }
function ell(x, y, rx, ry, f, rot = 0) { g.beginPath(); g.ellipse(x, y, Math.max(.1, rx), Math.max(.1, ry), rot, 0, Math.PI * 2); g.fillStyle = f; g.fill(); }
function ln(p, w, c) { g.beginPath(); g.moveTo(p[0], p[1]); for (let i = 2; i < p.length; i += 2) g.lineTo(p[i], p[i + 1]); g.strokeStyle = c; g.lineWidth = w; g.lineCap = 'round'; g.lineJoin = 'round'; g.stroke(); }
function glow(x, y, r, col, a) { const gr = g.createRadialGradient(x, y, 1, x, y, r); gr.addColorStop(0, rgba(col, a)); gr.addColorStop(1, rgba(col, 0)); g.fillStyle = gr; g.fillRect(x - r, y - r, 2 * r, 2 * r); }

// ———————————————————— the world ————————————————————
function dirtPath(c = g) {   // the earth he digs in; everything outside it is the vein
  c.beginPath(); c.moveTo(-40, 1010); c.bezierCurveTo(300, 950, 470, 1000, 520, 1110); c.bezierCurveTo(585, 1220, 560, 1330, 500, 1440);
  c.bezierCurveTo(450, 1560, 560, 1700, 660, 1960); c.lineTo(-40, 1960); c.closePath();
}
function cavePath() { g.beginPath(); g.moveTo(-40, 1240); g.bezierCurveTo(150, 1180, 330, 1190, 420, 1262); g.bezierCurveTo(462, 1330, 458, 1440, 430, 1500); g.lineTo(-40, 1500); g.closePath(); }
function mkVein() {   // big blue crystal faces, painted once at 2×
  const c = document.createElement('canvas'); c.width = 2 * W; c.height = 2 * H; const x = c.getContext('2d'); x.scale(2, 2);
  const P = ['#0f3d78', '#1b5aa6', '#2f7fd0', '#5aa6e6', '#9fd0f5', '#174a8c', '#3b8ee0', '#d6eefc'], S = 66, nx = Math.ceil(W / S) + 2, ny = Math.ceil(H / S) + 2;
  const pt = (i, j) => [i * S - S + (hash(i * 131 + j * 7) - .5) * S * .8, j * S - S + (hash(i * 17 + j * 313) - .5) * S * .8];
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
    const a = pt(i, j), b = pt(i + 1, j), d = pt(i, j + 1), e = pt(i + 1, j + 1);
    for (const [tri, k] of [[[a, b, e], 1], [[a, e, d], 2]]) {
      const h = hash(i * 977 + j * 61 + k * 13), col = P[Math.min(P.length - 1, Math.floor(Math.pow(h, 1.4) * P.length))];
      x.beginPath(); x.moveTo(...tri[0]); x.lineTo(...tri[1]); x.lineTo(...tri[2]); x.closePath(); x.fillStyle = col; x.fill();
      x.strokeStyle = 'rgba(210,235,255,.28)'; x.lineWidth = 1.5; x.stroke();
    }
  }
  const gr = x.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, 'rgba(20,40,90,.25)'); gr.addColorStop(1, 'rgba(0,10,30,.35)'); x.fillStyle = gr; x.fillRect(0, 0, W, H);
  vein = c;
  const probe = document.createElement('canvas').getContext('2d'); dirtPath(probe);
  for (let i = 0; sparks.length < 46 && i < 400; i++) { const px = 40 + hash(i + 7000) * 1000, py = 60 + hash(i + 7100) * 1800; if (!probe.isPointInPath(px, py)) sparks.push([px, py, hash(i + 7200) * 6.28]); }
}
function world(t, s) {
  g.drawImage(vein, 0, 0, W, H);
  for (const [x, y, ph] of sparks) { const a = Math.pow((Math.sin(t * 3.1 + ph) + 1) / 2, 6); if (a < .05) continue; g.globalAlpha = a; ln([x - 12, y, x + 12, y], 2.5, '#fff'); ln([x, y - 12, x, y + 12], 2.5, '#fff'); g.globalAlpha = 1; }
  g.fillStyle = (() => { const gr = g.createLinearGradient(0, 950, 0, 1920); gr.addColorStop(0, '#7a5028'); gr.addColorStop(.5, '#6a4322'); gr.addColorStop(1, '#4e3017'); return gr; })();
  dirtPath(); g.fill();
  g.save(); dirtPath(); g.clip();
  for (let i = 0; i < 420; i++) { const x = hash(i) * 680 - 20, y = 960 + hash(i + 900) * 960; ell(x, y, 2 + 6 * hash(i + 40), 1.5 + 4 * hash(i + 80), hash(i + 3) > .45 ? '#3b2412' : '#9a7044', hash(i + 5) * 3); }
  g.restore();
  dirtPath(); g.strokeStyle = 'rgba(200,232,255,.85)'; g.lineWidth = 14; g.stroke(); g.strokeStyle = 'rgba(255,255,255,.55)'; g.lineWidth = 4; g.stroke();
  // the tunnel
  cavePath(); g.fillStyle = '#22150a'; g.fill();
  g.save(); cavePath(); g.clip(); glow(60, 1290, 260, '#ffb04a', .22); g.fillStyle = '#2e1d0e'; g.fillRect(-40, 1470, 520, 40); g.restore();
  for (let i = 0; i < 7; i++) ell(380 + hash(i + 50) * 60, 1494 - hash(i + 60) * 10, 9 + 8 * hash(i + 70), 7, ['#3a3430', '#55504a', '#2a2622'][i % 3]);
  rr(32, 1236, 16, 266, 3, '#6e4a2a'); rr(10, 1228, 150, 15, 3, '#7a5230'); ln([60, 1243, 60, 1262], 2, '#2a1a0d');
  rr(51, 1262, 18, 24, 4, '#e8b45a'); glow(60, 1274, 70, '#ffc46a', .5);
  if (s !== 'swing') pickaxe(372, 1498, -1.18, 1);
  // the crack, after the hit
  const k = ss(seg(t, HIT, HIT + .25));
  if (k > 0) {
    g.save(); g.globalAlpha = k;
    for (let i = 0; i < 6; i++) { const a = -1.2 + i * .45, l = 40 + 50 * hash(i + 300); ln([462, 1380, 462 + Math.cos(a) * l * .5 + 8, 1380 + Math.sin(a) * l * .5, 462 + Math.cos(a) * l, 1380 + Math.sin(a) * l], 3, '#bfe4ff'); }
    glow(470, 1380, 160, '#7cc4ff', .55 * k); g.restore();
  }
}
function pickaxe(hx, hy, a, s) {   // handle from (hx, hy) along angle a; the metal head across its end
  g.save(); g.translate(hx, hy); g.rotate(a); g.scale(s, s);
  ln([0, 0, 120, 0], 7, '#8a5a2b');
  g.beginPath(); g.moveTo(122, -36); g.quadraticCurveTo(136, 0, 122, 36); g.quadraticCurveTo(114, 0, 122, -36); g.fillStyle = '#c9ccd1'; g.fill();
  g.beginPath(); g.moveTo(112, -6); g.lineTo(136, -40); g.lineTo(140, 0); g.lineTo(136, 40); g.lineTo(112, 6); g.fillStyle = '#b4b8bf'; g.fill();
  g.restore();
}
function phoneCol(t) { return PH[Math.floor(t / .5) % PH.length]; }
function man(t, s) {
  const locked = ss(seg(t, LOCK - .05, LOCK + .2)), off = ss(seg(t, LOCK + .1, LOCK + .45));
  const col = phoneCol(Math.min(t, LOCK - .06)), lw = 13;
  if (s !== 'swing') {
    glow(254, 1330, 150, locked > .5 ? RED : col, .5 * (1 - off) + .12 * off * (1 - seg(t, 14.0, 14.2)));
    ln([200, 1425, 186, 1500], lw, BONE); ln([200, 1425, 222, 1500], lw, BONE); ln([210, 1338, 200, 1425], lw, BONE);
    ln([210, 1350, 230, 1395, 250, 1352], lw * .85, BONE); ln([212, 1352, 238, 1388, 256, 1346], lw * .85, BONE);
    // the phone
    g.save(); g.translate(254, 1334); g.rotate(-.42);
    rr(-16, -26, 32, 52, 6, '#16161c');
    const scr = locked > .5 ? '#3c080a' : col; rr(-13, -22, 26, 44, 4, scr);
    if (locked < .5) { g.globalAlpha = .55; for (let i = 0; i < 4; i++) rr(-10, -18 + i * 10, 20, 6, 2, '#fff'); g.globalAlpha = 1; }
    else { g.shadowColor = 'rgba(196,25,25,1)'; g.shadowBlur = 8; rr(-6, -1, 12, 10, 2, RED); g.beginPath(); g.arc(0, -1, 4.5, Math.PI, 0); g.strokeStyle = RED; g.lineWidth = 2.6; g.stroke(); noGlow(); }
    g.restore();
    // the head, bowed to the phone and lit by it
    head(224, 1302, locked > .5 ? RED : col, 1 - off);
  } else {
    // he picks the pickaxe up and swings it at the wall the diamonds are behind
    const up = eo(seg(t, 14.2, 14.42)), sw = eio(seg(t, 14.46, HIT));
    const a = sw > 0 ? lerp(-2.3, -.15, sw) : lerp(-1.18, -2.3, up);
    const hx = 250 + 30 * sw, hy = lerp(1380, 1330, up) + 50 * sw;
    ln([200, 1425, 180, 1500], lw, BONE); ln([200, 1425, 230, 1500], lw, BONE); ln([212, 1338, 200 + 8 * sw, 1425], lw, BONE);
    ln([212, 1350, hx - 4, hy + 6], lw * .85, BONE); ln([214, 1352, hx + 4, hy - 2], lw * .85, BONE);
    pickaxe(hx, hy, a, 1);
    head(226 + 10 * sw, 1300, '#ffffff', 0);
    if (t > HIT) for (let i = 0; i < 16; i++) {   // chips of rock and crystal from the hit, falling
      const k = seg(t, HIT, HIT + .45), a2 = -2.6 + hash(i + 500) * 3, v = 160 + 260 * hash(i + 520), x = 462 + Math.cos(a2) * v * k, y = 1380 + Math.sin(a2) * v * k + 520 * k * k;
      g.globalAlpha = 1 - k; ell(x, y, 3 + 3 * hash(i + 540), 3, i % 3 ? '#cfe9ff' : '#8a6238'); g.globalAlpha = 1;
    }
  }
}
function head(x, y, col, a) {
  g.save(); g.beginPath(); g.arc(x, y, 31, 0, Math.PI * 2); g.fillStyle = BONE; g.fill(); g.clip();
  if (a > 0) { g.globalAlpha = a; const gr = g.createLinearGradient(x - 40, y - 40, x + 30, y + 30); gr.addColorStop(0, rgba(col, .95)); gr.addColorStop(.6, rgba(col, .75)); gr.addColorStop(1, rgba(col, .2)); g.fillStyle = gr; g.fillRect(x - 40, y - 40, 80, 80); g.globalAlpha = 1; }
  g.restore();
}
function words(t) {
  g.save(); g.font = '800 44px Figtree'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#fff'; g.shadowColor = 'rgba(0,15,45,.75)'; g.shadowBlur = 12;
  for (const [w, x, y, at] of WORDS) {
    const k = eo(seg(t, at, at + .22)); if (k <= 0) continue;
    const ww = g.measureText(w).width, cx = clamp(x, 70 + ww / 2, 930 - ww / 2);
    g.globalAlpha = k; g.save(); g.translate(cx, y); g.scale(lerp(.85, 1, k), lerp(.85, 1, k)); g.fillText(w, 0, 0); g.restore();
  }
  g.restore();
}
function camera(t, s) {
  if (s === 'mine') return [250, 1362, 3.0 + .04 * t];
  if (s === 'closer') return [250, 1350, 3.5];
  if (s === 'face') return [228, 1360, lerp(6.0, 5.6, seg(t, 4.45, 6.0))];
  if (s === 'reveal') { const k = eio(seg(t, 6.0, 7.7)); return [lerp(330, 540, k), lerp(1360, 960, k), lerp(2.4, 1, k)]; }
  if (s === 'lock') return [232, 1336, lerp(5.6, 6.2, seg(t, 13.5, 14.2))];
  return [330, 1380, 2.0];
}

// the end card (client, 08/12): the real logo on its cream rounded square, « Download now », Apple's badge
const ICO = { cx: 540, cy: 690, s: 320, r: .22 }, CTA_Y = 1000, BADGE = { w: 440, y: 1062 };
function endCard(t) {
  const { cx, cy } = ICO;
  const bg = g.createRadialGradient(cx, cy - 60, 30, cx, cy, 1300);
  bg.addColorStop(0, '#151215'); bg.addColorStop(.4, '#0C0A0C'); bg.addColorStop(1, '#040304');
  g.fillStyle = bg; g.fillRect(0, 0, W, H);
  const la = ss(seg(t, T.logo, T.logo + .45)), S_ = ICO.s * lerp(.97, 1, eo(seg(t, T.logo, T.logo + .6))), R = S_ * ICO.r;
  const gl = g.createRadialGradient(cx, cy + 240, 10, cx, cy + 240, 320);
  gl.addColorStop(0, `rgba(140,20,22,${.18 * la})`); gl.addColorStop(1, 'rgba(140,20,22,0)');
  g.fillStyle = gl; g.fillRect(0, cy - 120, W, 760);
  g.save(); g.globalAlpha = la; g.shadowColor = 'rgba(0,0,0,.8)'; g.shadowBlur = 80; g.shadowOffsetY = 20;
  g.fillStyle = LOGO_BG; g.beginPath(); g.roundRect(cx - S_ / 2, cy - S_ / 2, S_, S_, R); g.fill();
  noGlow();
  g.beginPath(); g.roundRect(cx - S_ / 2, cy - S_ / 2, S_, S_, R); g.clip();
  g.imageSmoothingQuality = 'high'; g.drawImage(logo, cx - S_ / 2, cy - S_ / 2, S_, S_); g.restore();
  const ka = ss(seg(t, T.logo + .2, T.logo + .6)), kb = ss(seg(t, T.logo + .5, T.logo + .9));
  g.save(); g.globalAlpha = ka; g.fillStyle = CREAM; g.textAlign = 'center'; g.textBaseline = 'alphabetic';
  g.font = '800 66px Figtree'; g.fillText(CTA, W / 2, CTA_Y + (1 - eo(seg(t, T.logo + .2, T.logo + .7))) * 14); g.restore();
  const bw = BADGE.w, bh = bw * 40 / 135;
  g.save(); g.globalAlpha = kb; g.imageSmoothingQuality = 'high';
  g.drawImage(badge, W / 2 - bw / 2, BADGE.y + (1 - eo(seg(t, T.logo + .5, T.logo + 1.0))) * 14, bw, bh); g.restore();
  const fin = seg(t, T.card, T.card + .3); if (fin < 1) { g.fillStyle = `rgba(0,0,0,${1 - ss(fin)})`; g.fillRect(0, 0, W, H); }
}

window.DUR = DUR;
window.render = t => {
  g = g0; g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; noGlow(); g.filter = 'none';
  if (t >= T.card) { endCard(t); return; }
  const s = (SH.find(s => t >= s[1] && t < s[2]) || SH[SH.length - 1])[0];
  const [cx, cy, z] = camera(t, s);
  g.fillStyle = '#22150a'; g.fillRect(0, 0, W, H);
  g.save(); g.translate(W / 2, H / 2); g.scale(z, z); g.translate(-cx, -cy);
  world(t, s); man(t, s); if (s !== 'swing') words(t);
  g.restore();
  g.save(); g.font = 'italic 400 40px Crimson'; g.fillStyle = 'rgba(255,255,255,.7)'; g.shadowColor = 'rgba(0,0,0,.6)'; g.shadowBlur = 8; g.textBaseline = 'middle'; g.fillText('welock.in', 64, 236); g.restore();
};
window.TEXTS = t => {
  const out = [];
  if (t >= T.logo + .2) out.push({ id: 'cta', text: CTA, x0: 100, y0: CTA_Y - 70, x1: 980, y1: CTA_Y + 20 });
  return out;
};
window.EV = ST.EVENTS.slice().sort((a, b) => a.t - b.t);

await Promise.all(['800 66px Figtree', '800 44px Figtree', 'italic 400 40px Crimson'].map(f => document.fonts.load(f)));
await document.fonts.ready;
logo = new Image(); logo.src = 'assets/logo-mascot.png'; await logo.decode();
badge = new Image(); badge.src = 'assets/app-store-badge.svg'; await badge.decode();   // Apple's official badge, never redrawn
mkVein();
window.render(0);
window.READY = true;
// preview by hand: space = pause, arrows = frame by frame
let pt = 0, play = true, last = null;
if (!navigator.webdriver) {
  addEventListener('keydown', e => { if (e.code === 'Space') play = !play; if (e.code === 'ArrowRight') pt += 1 / 30; if (e.code === 'ArrowLeft') pt -= 1 / 30; window.render(clamp(pt, 0, DUR)); });
  const loop = now => { if (last != null && play) pt = (pt + (now - last) / 1000) % DUR; last = now; window.render(pt); requestAnimationFrame(loop); };
  requestAnimationFrame(loop);
}
