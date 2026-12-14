// video-113 « Le petit danseur » — page contract (render(t), DUR, READY, EV, TEXTS) for the lemo-opuscar render tools.
// Pure function of t, drawn in 2D: the reference reel's one shot (seen through a phone camera: a desk at lamp light, a
// slide on the tablet, a handwritten notebook, a pen; a little pink dancer dances on the notebook to the reel's song and
// the hand can't get to the pen). Ours: the phone on the desk locks (red padlock), the dancer goes back into it, the
// hand writes. Then the WeLockIn end card.
import * as ST from './story.js';
import { seg, ss, eo, eio, clamp, lerp, hash } from '/core/lib.js';
const { BEAT, LOCK, T, DUR, HOOK } = ST;

const W = 1080, H = 1920;
const cv = document.getElementById('c'); cv.width = W; cv.height = H;
cv.style.width = (innerWidth || W) + 'px'; cv.style.height = (innerHeight || H) + 'px';
const g = cv.getContext('2d');
const RED = '#C41919', CREAM = '#F5F0E8', LOGO_BG = '#F9EBDE', CTA = 'Download now';
const SKIN = '#E2B08C', PINK = '#EFA3A0', PINK_D = '#C9706F';
let logo, badge;
const noGlow = () => { g.shadowBlur = 0; g.shadowColor = 'rgba(0,0,0,0)'; g.shadowOffsetY = 0; };
function glow(x, y, r, col, a) { const gr = g.createRadialGradient(x, y, 1, x, y, r); gr.addColorStop(0, col.replace('A', a)); gr.addColorStop(1, col.replace('A', 0)); g.fillStyle = gr; g.fillRect(x - r, y - r, 2 * r, 2 * r); }
function lin(x0, y0, x1, y1, st) { const gr = g.createLinearGradient(x0, y0, x1, y1); st.forEach((c, i) => gr.addColorStop(i / (st.length - 1), c)); return gr; }
function rr(x, y, w, h, r, f) { g.beginPath(); g.roundRect(x, y, w, h, r); g.fillStyle = f; g.fill(); }
function ell(x, y, rx, ry, f, rot = 0) { g.beginPath(); g.ellipse(x, y, Math.max(.01, rx), Math.max(.01, ry), rot, 0, Math.PI * 2); g.fillStyle = f; g.fill(); }
function ln(p, w, c) { g.beginPath(); g.moveTo(p[0], p[1]); for (let i = 2; i < p.length; i += 2) g.lineTo(p[i], p[i + 1]); g.strokeStyle = c; g.lineWidth = w; g.lineCap = 'round'; g.lineJoin = 'round'; g.stroke(); }
function curve(p, w, c) { g.beginPath(); g.moveTo(p[0], p[1]); g.bezierCurveTo(p[2], p[3], p[4], p[5], p[6], p[7]); g.strokeStyle = c; g.lineWidth = w; g.lineCap = 'round'; g.stroke(); }
function txt(s, x, y, font, col, align = 'left', a = 1) { g.save(); g.globalAlpha *= a; g.font = font; g.fillStyle = col; g.textAlign = align; g.textBaseline = 'middle'; g.fillText(s, x, y); g.restore(); }

// the camera breathes a little, like a phone held over the desk
function handheld(t) { g.translate(540, 960); g.rotate(Math.sin(t * .9) * .006); g.scale(1.02 + Math.sin(t * .6) * .006, 1.02 + Math.sin(t * .6) * .006); g.translate(-540 + Math.sin(t * 1.3) * 6, -960 + Math.cos(t * 1.1) * 5); }

function desk(t) {
  g.fillStyle = lin(0, 0, 0, H, ['#7a5a3c', '#c9a273', '#b48c5e', '#8c6a46']); g.fillRect(-100, -100, W + 200, H + 200);
  // the shelf and the drawers behind
  g.fillStyle = '#3b2e24'; g.fillRect(-100, -100, W + 200, 230);
  for (let i = 0; i < 4; i++) { rr(-40 + i * 300, -60, 270, 150, 6, '#d9cdb8'); ell(95 + i * 300, 50, 12, 12, '#7a6a52'); }
  g.fillStyle = 'rgba(0,0,0,.25)'; g.fillRect(-100, 130, W + 200, 30);
  // pen pot and a little cactus on the left
  rr(-30, 820, 110, 170, 16, '#6c6c74'); for (let i = 0; i < 4; i++) ln([-10 + i * 24, 820, -20 + i * 30, 700 - i * 10], 12, ['#222', '#3a6ad0', '#222', '#c33'][i]);
  rr(20, 1080, 110, 90, 20, '#b6a58a'); ell(75, 1050, 60, 52, '#4f7d4a'); for (let i = 0; i < 9; i++) ell(40 + hash(i) * 70, 1020 + hash(i + 4) * 60, 4, 4, '#e8e4c8');
}
function tablet(t) {
  g.save(); g.translate(540, 565); g.rotate(-.015); g.scale(.82, .82);
  rr(-440, -300, 880, 600, 34, '#232327'); rr(-412, -272, 824, 544, 14, '#f7f7f5');
  txt('Essential elements of a musical (L. Engel)', -370, -205, '700 34px Figtree', '#333');
  ['Feeling', 'Subplot', 'Romance', 'Lyric & Personalization', 'Music', 'Comedy'].forEach((s, i) => { ell(-360, -130 + i * 44, 5, 5, '#555'); txt(s, -340, -130 + i * 44, '500 28px Figtree', '#444'); });
  rr(150, -150, 190, 220, 4, '#d6d6d6'); ell(245, -70, 48, 56, '#9a9a9a'); rr(180, -10, 130, 80, 30, '#8a8a8a');
  txt('A short guide to the stage', 245, 100, '500 18px Figtree', '#777', 'center');
  txt('Essential elements of a musical: Feeling', -370, 235, '500 24px Figtree', '#999');
  g.restore();
}
function notebook(t, written) {
  g.save(); g.translate(560, 1230); g.rotate(-.06);
  g.shadowColor = 'rgba(40,20,0,.35)'; g.shadowBlur = 40; g.shadowOffsetY = 12; rr(-430, -470, 900, 1000, 10, '#f6efdc'); noGlow();
  for (let i = 0; i < 22; i++) ln([-390, -400 + i * 44, 450, -400 + i * 44], 2, 'rgba(120,140,170,.35)');
  ln([-330, -470, -330, 530], 2, 'rgba(200,80,80,.35)');
  // handwriting already there (rows of small scribbles), and what he writes after the lock
  const rows = 10 + Math.floor(written * 4);
  for (let r = 0; r < rows; r++) {
    const y = -405 + r * 44, len = r < 10 ? 640 - hash(r) * 200 : 640 * clamp(written * 4 - (r - 10), 0, 1) * (0.6 + .3 * hash(r));
    g.beginPath(); for (let x = 0; x < len; x += 9) { const yy = y + Math.sin(x * .45 + r * 3) * 7 + (hash(r * 50 + Math.floor(x / 30)) - .5) * 6; x ? g.lineTo(-310 + x, yy) : g.moveTo(-310 + x, yy); }
    g.strokeStyle = 'rgba(40,40,60,.75)'; g.lineWidth = 3; g.stroke();
  }
  for (let i = 0; i < 18; i++) { ell(-430, -440 + i * 55, 22, 14, 'rgba(0,0,0,0)'); g.beginPath(); g.ellipse(-432, -440 + i * 55, 26, 15, 0, Math.PI * .5, Math.PI * 1.5); g.strokeStyle = '#2e2e33'; g.lineWidth = 7; g.stroke(); }
  g.restore();
}
function pen(x, y, rot) { g.save(); g.translate(x, y); g.rotate(rot); g.shadowColor = 'rgba(40,20,0,.4)'; g.shadowBlur = 16; g.shadowOffsetY = 10; rr(-26, -230, 52, 420, 24, '#1d1d22'); noGlow(); rr(-26, -230, 52, 80, 20, '#2c2c33'); ln([18, -200, 18, -60], 8, '#3a3a44'); g.beginPath(); g.moveTo(-14, 190); g.lineTo(14, 190); g.lineTo(0, 250); g.fillStyle = '#c9c9cf'; g.fill(); g.restore(); }

// the little pink dancer: a big bald head, heavy-lidded eyes, noodle arms and legs
function dancer(t, x, y, s, a) {
  if (a <= 0) return;
  const b = (t - BEAT.t0) / BEAT.p, ph = b * Math.PI * 2, bounce = Math.abs(Math.sin(ph)) * 34, sway = Math.sin(ph) * .22, kick = Math.sin(ph * .5);
  g.save(); g.globalAlpha = a; g.translate(x, y - bounce * s); g.scale(s, s); g.rotate(sway * .4);
  ell(0, 250 + bounce, 120, 26, 'rgba(60,30,10,.25)');
  // legs
  curve([-30, 120, -60 - kick * 40, 170, -50 - kick * 60, 210, -70 - kick * 70, 240 + bounce * .2], 22, PINK_D);
  curve([30, 120, 60 - kick * 40, 170, 50 + kick * 30, 210, 80 + kick * 40, 240 - bounce * .3], 22, PINK_D);
  ell(-72 - kick * 70, 246 + bounce * .2, 30, 13, PINK_D); ell(82 + kick * 40, 244 - bounce * .3, 30, 13, PINK_D);
  // body
  ell(0, 70, 62, 82, PINK); ell(-18, 50, 30, 45, 'rgba(255,255,255,.18)');
  // arms
  const up = Math.sin(ph + 1);
  curve([-50, 30, -120, 10 - up * 60, -150, -40 - up * 90, -170, -70 - up * 120], 18, PINK_D);
  curve([50, 30, 120, 60 + up * 50, 160, 30 + up * 90, 190, 0 + up * 120], 18, PINK_D);
  ell(-172, -74 - up * 120, 16, 16, PINK_D); ell(192, -2 + up * 120, 16, 16, PINK_D);
  // head
  g.save(); g.translate(0, -90); g.rotate(-sway * .6);
  const hg = g.createRadialGradient(-40, -80, 20, 0, -30, 170); hg.addColorStop(0, '#ffd2cf'); hg.addColorStop(1, PINK); g.fillStyle = hg;
  g.beginPath(); g.ellipse(0, -40, 120, 150, 0, 0, Math.PI * 2); g.fill();
  ell(-118, -20, 20, 34, PINK_D); ell(118, -20, 20, 34, PINK_D);
  for (const sx of [-1, 1]) {
    ell(sx * 50, -20, 42, 34, '#fffaf6'); ell(sx * 50 + 14, -14, 17, 19, '#2a1a14'); ell(sx * 50 + 9, -21, 5, 5, '#fff');
    g.fillStyle = PINK_D; g.beginPath(); g.ellipse(sx * 50, -20, 44, 36, 0, Math.PI, 0); g.fill();   // heavy lids
    ln([sx * 20, -64, sx * 86, -58 - sx * 4], 9, '#a85656');
  }
  ln([-34, 70, 0, 78, 40, 64], 7, '#8e3f42'); ell(0, 30, 13, 9, PINK_D);
  g.restore();
  g.restore();
}
function hand(t) {
  // the hand comes for the pen, gives up, comes back; after the lock it takes the pen and writes
  const reach = Math.max(ss(seg(t, 0, .6)) * (1 - ss(seg(t, 1.2, 1.9))), ss(seg(t, 2.8, 3.4)) * (1 - ss(seg(t, 4.1, 4.8))), ss(seg(t, LOCK + .2, LOCK + .8)));
  if (reach <= 0) return;
  const writing = t > LOCK + .8, wx = writing ? Math.sin(t * 9) * 14 + (t - LOCK) * 30 : 0, wy = writing ? Math.cos(t * 11) * 6 : 0;
  const hx = lerp(1250, 760, reach) + wx, hy = lerp(1900, 1260, reach) + wy;
  g.save(); g.shadowColor = 'rgba(40,20,0,.35)'; g.shadowBlur = 30; g.shadowOffsetY = 16;
  g.beginPath(); g.moveTo(hx + 520, hy + 700); g.lineTo(hx + 80, hy + 120); g.quadraticCurveTo(hx - 40, hy - 10, hx - 120, hy - 70); g.quadraticCurveTo(hx - 150, hy - 100, hx - 110, hy - 110);
  g.quadraticCurveTo(hx - 40, hy - 80, hx + 20, hy - 30); g.lineTo(hx + 40, hy - 120); g.quadraticCurveTo(hx + 60, hy - 160, hx + 100, hy - 120); g.lineTo(hx + 160, hy + 10); g.lineTo(hx + 700, hy + 560); g.closePath();
  g.fillStyle = lin(hx - 120, hy - 100, hx + 400, hy + 500, ['#efc3a2', SKIN, '#c99272']); g.fill(); noGlow();
  ln([hx + 20, hy - 40, hx + 120, hy + 40], 3, 'rgba(150,90,60,.35)');
  rr(hx + 70, hy - 30, 46, 20, 8, '#d8b25a');
  g.restore();
  if (writing) pen0(hx - 100, hy - 90, .55);
}
function pen0(x, y, rot) { pen(x + 120, y + 60, rot); }
function phoneOnDesk(t) {
  // our phone lying on the desk, its feed playing the dancer; at LOCK it locks (red padlock)
  g.save(); g.translate(190, 1330); g.rotate(.18);
  g.shadowColor = 'rgba(40,20,0,.4)'; g.shadowBlur = 30; g.shadowOffsetY = 12; rr(-130, -240, 260, 480, 36, '#18191f'); noGlow();
  const k = ss(seg(t, LOCK, LOCK + .25));
  g.save(); g.beginPath(); g.roundRect(-116, -226, 232, 452, 26); g.clip();
  g.fillStyle = k > 0 ? `rgb(${Math.round(lerp(255, 34, k))},${Math.round(lerp(190, 8, k))},${Math.round(lerp(200, 10, k))})` : '#ffbfc0'; g.fillRect(-116, -226, 232, 452);
  if (k < 1) { g.globalAlpha = 1 - k; dancer(t, 0, 60, .38, 1); g.globalAlpha = 1; }
  g.restore();
  if (k > 0) { g.save(); g.globalCompositeOperation = 'screen'; glow(0, 0, 300, 'rgba(196,25,25,A)', .6 * k); g.restore(); g.save(); g.globalAlpha = k; g.shadowColor = 'rgba(196,25,25,1)'; g.shadowBlur = 26; rr(-46, -6, 92, 76, 12, RED); g.beginPath(); g.arc(0, -6, 32, Math.PI, 0); g.strokeStyle = RED; g.lineWidth = 15; g.stroke(); g.restore(); }
  g.restore();
}
function lamp() { g.save(); g.globalCompositeOperation = 'soft-light'; glow(760, 700, 1300, 'rgba(255,200,120,A)', .55); g.restore(); const v = g.createRadialGradient(560, 900, 500, 560, 960, 1300); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(20,10,0,.5)'); g.fillStyle = v; g.fillRect(0, 0, W, H); }
function camUI() { g.save(); g.globalAlpha = .9; g.beginPath(); g.arc(540, 1560, 108, 0, 7); g.fillStyle = 'rgba(255,255,255,.35)'; g.fill(); ell(540, 1560, 72, 72, '#fff'); g.restore(); }

function scene(t) {
  g.save(); handheld(t);
  desk(t); tablet(t); notebook(t, clamp((t - LOCK - .8) / 1.4, 0, 1));
  if (t < LOCK + .6) pen(780, 1200, -.45);
  phoneOnDesk(t);
  // the dancer wanders on the notebook; at the lock it shrinks back towards the phone
  const k = eio(seg(t, LOCK + .02, LOCK + .32)), wx = 330 + Math.sin(t * .55) * 120 + Math.sin(t * 1.7) * 30;
  dancer(t, lerp(wx, 200, k), lerp(1030, 1300, k), lerp(1.05, .15, k), 1 - ss(seg(t, LOCK + .12, LOCK + .34)));
  hand(t);
  g.restore();
  lamp(); camUI();
  // the reel's own caption, in English, at the top
  const ha = 1 - ss(seg(t, LOCK - .2, LOCK + .2));
  if (ha > 0 && !NOCAP) { g.save(); g.globalAlpha = ha; g.font = '800 64px Figtree'; const w = g.measureText(HOOK).width; rr(540 - w / 2 - 34, 212, w + 68, 100, 26, 'rgba(0,0,0,.55)'); txt(HOOK, 540, 263, '800 64px Figtree', '#fff', 'center'); g.restore(); }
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

const NOCAP = new URLSearchParams(location.search).has('nocap');   // a clean frame for the cover
window.DUR = DUR;
window.render = t => {
  g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; noGlow(); g.letterSpacing = '0px'; g.globalCompositeOperation = 'source-over';
  if (t >= T.card) { endCard(t); return; }
  scene(t);
  g.save(); g.shadowColor = 'rgba(0,0,0,.6)'; g.shadowBlur = 8; txt('welock.in', 40, 390, 'italic 400 40px Crimson', 'rgba(255,255,255,.7)'); g.restore();
};
window.TEXTS = t => {
  const out = [];
  if (t < LOCK - .2) out.push({ id: 'hook', text: HOOK, x0: 120, y0: 212, x1: 960, y1: 312 });
  if (t >= T.logo + .2) out.push({ id: 'cta', text: CTA, x0: 100, y0: CTA_Y - 70, x1: 980, y1: CTA_Y + 20 });
  return out;
};
window.EV = ST.EVENTS.slice().sort((a, b) => a.t - b.t);

await Promise.all(['800 64px Figtree', '700 34px Figtree', '800 66px Figtree', 'italic 400 40px Crimson'].map(f => document.fonts.load(f)));
await document.fonts.ready;
logo = new Image(); logo.src = 'assets/logo-mascot.png'; await logo.decode();
badge = new Image(); badge.src = 'assets/app-store-badge.svg'; await badge.decode();   // Apple's official badge, never redrawn
window.render(0);
window.READY = true;
// preview by hand: space = pause, arrows = frame by frame
let pt = 0, play = true, last = null;
if (!navigator.webdriver) {
  addEventListener('keydown', e => { if (e.code === 'Space') play = !play; if (e.code === 'ArrowRight') pt += 1 / 30; if (e.code === 'ArrowLeft') pt -= 1 / 30; window.render(clamp(pt, 0, DUR)); });
  const loop = now => { if (last != null && play) pt = (pt + (now - last) / 1000) % DUR; last = now; window.render(pt); requestAnimationFrame(loop); };
  requestAnimationFrame(loop);
}
