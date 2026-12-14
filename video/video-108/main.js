// video-108 « Pause-le » — page contract (render(t), DUR, READY, EV, TEXTS) for the lemo-opuscar render tools.
// Pure function of t, drawn in 2D: the reference reel's cream line icons on a warm dark ground (a phone that rings,
// flips face down, still pulls at you; the study's 800 people and its two bars; the attention ring that drains).
// Ours: where the reel showed another product, the phone locks with WeLockIn (red padlock) and its apps go quiet.
import * as ST from './story.js';
import { seg, ss, eo, eio, clamp, lerp, hash } from '/core/lib.js';
const { SC, TXT, LOCK, QUIET, T, DUR } = ST;

const W = 1080, H = 1920;
const cv = document.getElementById('c'); cv.width = W; cv.height = H;
cv.style.width = (innerWidth || W) + 'px'; cv.style.height = (innerHeight || H) + 'px';
const g = cv.getContext('2d');
const CR = '#EDE5D3', OR = '#E8792B', RED = '#C41919', DIM = 'rgba(237,229,211,.35)', CREAM = '#F5F0E8', LOGO_BG = '#F9EBDE', CTA = 'Download now';
let logo, badge;
function noGlow() { g.shadowBlur = 0; g.shadowColor = 'rgba(0,0,0,0)'; g.shadowOffsetY = 0; }
function glow(x, y, r, col, a) { const gr = g.createRadialGradient(x, y, 1, x, y, r); gr.addColorStop(0, col.replace('A', a)); gr.addColorStop(1, col.replace('A', 0)); g.fillStyle = gr; g.fillRect(x - r, y - r, 2 * r, 2 * r); }
function S(fn, w = 6, col = CR, a = 1, blur = 10) { g.save(); g.globalAlpha *= a; g.strokeStyle = col; g.lineWidth = w; g.lineCap = 'round'; g.lineJoin = 'round'; g.shadowColor = 'rgba(237,229,211,.35)'; g.shadowBlur = blur; g.beginPath(); fn(); g.stroke(); g.restore(); }
function F(fn, col = CR, a = 1, blur = 10, gc = 'rgba(237,229,211,.4)') { g.save(); g.globalAlpha *= a; g.fillStyle = col; g.shadowColor = gc; g.shadowBlur = blur; g.beginPath(); fn(); g.fill(); g.restore(); }
function txt(s, x, y, font, col = CR, a = 1, ls = 0, align = 'center', gc = null) {
  g.save(); g.globalAlpha *= a; g.font = font; g.fillStyle = col; g.textAlign = align; g.textBaseline = 'middle'; g.letterSpacing = ls + 'px';
  if (gc) { g.shadowColor = gc; g.shadowBlur = 24; } g.fillText(s, x, y); g.restore();
}
function ground() {
  const gr = g.createRadialGradient(540, 900, 50, 540, 960, 1250);
  gr.addColorStop(0, '#221d18'); gr.addColorStop(.55, '#120f0c'); gr.addColorStop(1, '#070605');
  g.fillStyle = gr; g.fillRect(0, 0, W, H);
}

// ———————————————————— icons ————————————————————
function phone(x, y, w, h, a = 1, back = 0, fill = 0) {
  S(() => g.roundRect(x - w / 2, y - h / 2, w, h, w * .16), 5, CR, a);
  if (fill) F(() => g.roundRect(x - w / 2 + 6, y - h / 2 + 6, w - 12, h - 12, w * .13), '#171411', a, 0);
  if (back) S(() => g.roundRect(x - w / 2 + w * .12, y - h / 2 + w * .12, w * .26, w * .26, 6), 4, CR, a);
  else S(() => { g.moveTo(x - w * .12, y - h / 2 + 16); g.lineTo(x + w * .12, y - h / 2 + 16); }, 4, CR, a);
}
function arcs(x, y, r0, a) { for (let i = 0; i < 3; i++) for (const s of [-1, 1]) S(() => g.arc(x, y, r0 + i * 26, s > 0 ? -.5 : Math.PI - .5, s > 0 ? .5 : Math.PI + .5), 5, CR, a * (1 - i * .25)); }
function bellOff(x, y, a) {
  S(() => { g.moveTo(x - 22, y + 14); g.quadraticCurveTo(x - 20, y - 26, x, y - 28); g.quadraticCurveTo(x + 20, y - 26, x + 22, y + 14); g.lineTo(x - 26, y + 14); g.moveTo(x - 6, y + 22); g.lineTo(x + 6, y + 22); g.moveTo(x - 26, y - 26); g.lineTo(x + 26, y + 26); }, 5, CR, a);
}
function person(x, y, s, a = 1, col = CR) { F(() => { g.arc(x, y - 34 * s, 22 * s, 0, 7); g.moveTo(x - 38 * s, y + 30 * s); g.roundRect(x - 38 * s, y - 6 * s, 76 * s, 44 * s, [26 * s, 26 * s, 6 * s, 6 * s]); }, col, a, 8); }
function padlock(x, y, s, a = 1) {
  if (a <= 0) return;
  F(() => g.roundRect(x - 30 * s, y - 10 * s, 60 * s, 48 * s, 9 * s), RED, a, 26, 'rgba(196,25,25,.9)');
  S(() => g.arc(x, y - 10 * s, 20 * s, Math.PI, 0), 9 * s, RED, a, 18);
  S(() => { g.moveTo(x - 20 * s, y - 10 * s); g.lineTo(x - 20 * s, y - 2 * s); g.moveTo(x + 20 * s, y - 10 * s); g.lineTo(x + 20 * s, y - 2 * s); }, 9 * s, RED, a, 0);
  F(() => g.arc(x, y + 12 * s, 6 * s, 0, 7), '#2a0b0b', a, 0);
}
const APPS = ['play', 'heart', 'chat', 'cam', 'bell', 'list', 'star', 'mail'];
function app(k, x, y, s, a, dot) {
  F(() => g.roundRect(x - 34 * s, y - 34 * s, 68 * s, 68 * s, 16 * s), CR, a, 6);
  g.save(); g.globalAlpha *= a; g.fillStyle = '#171411'; g.strokeStyle = '#171411'; g.lineWidth = 5 * s; g.lineJoin = 'round'; g.beginPath();
  if (k === 'play') { g.moveTo(x - 9 * s, y - 13 * s); g.lineTo(x + 13 * s, y); g.lineTo(x - 9 * s, y + 13 * s); g.fill(); }
  if (k === 'heart') { g.moveTo(x, y + 12 * s); g.bezierCurveTo(x - 24 * s, y - 4 * s, x - 10 * s, y - 22 * s, x, y - 8 * s); g.bezierCurveTo(x + 10 * s, y - 22 * s, x + 24 * s, y - 4 * s, x, y + 12 * s); g.fill(); }
  if (k === 'chat') { g.roundRect(x - 16 * s, y - 13 * s, 32 * s, 22 * s, 5 * s); g.moveTo(x - 6 * s, y + 9 * s); g.lineTo(x - 10 * s, y + 17 * s); g.lineTo(x + 2 * s, y + 9 * s); g.stroke(); }
  if (k === 'cam') { g.roundRect(x - 17 * s, y - 13 * s, 34 * s, 27 * s, 6 * s); g.moveTo(x + 7 * s, y); g.arc(x, y, 7 * s, 0, 7); g.stroke(); }
  if (k === 'bell') { g.moveTo(x - 13 * s, y + 9 * s); g.quadraticCurveTo(x - 12 * s, y - 16 * s, x, y - 16 * s); g.quadraticCurveTo(x + 12 * s, y - 16 * s, x + 13 * s, y + 9 * s); g.closePath(); g.fill(); }
  if (k === 'list') { for (const d of [-9, 0, 9]) { g.moveTo(x - 13 * s, y + d * s); g.lineTo(x + 13 * s, y + d * s); } g.stroke(); }
  if (k === 'star') { for (let i = 0; i < 10; i++) { const r = (i % 2 ? 7 : 16) * s, an = -Math.PI / 2 + i * Math.PI / 5; g.lineTo(x + r * Math.cos(an), y + r * Math.sin(an)); } g.fill(); }
  if (k === 'mail') { g.rect(x - 16 * s, y - 11 * s, 32 * s, 22 * s); g.moveTo(x - 16 * s, y - 11 * s); g.lineTo(x, y + 2 * s); g.lineTo(x + 16 * s, y - 11 * s); g.stroke(); }
  g.restore();
  if (dot > 0) F(() => g.arc(x + 30 * s, y - 30 * s, 11 * s, 0, 7), OR, a * dot, 12, 'rgba(232,121,43,.8)');
}

// ———————————————————— the scenes ————————————————————
function sRing(t) {
  const a = ss(seg(t, .2, .5)), ring = t > .9 && t < 3.3 ? (.6 + .4 * Math.sin(t * 22)) * ss(seg(t, .9, 1.1)) * (1 - ss(seg(t, 3.0, 3.3))) : 0;
  const sh = ring * Math.sin(t * 80) * 4;
  phone(540 + sh, 1000, 180, 330, a);
  if (ring > 0) arcs(540, 1000, 150, ring);
}
function sFlip(t) {
  const k = seg(t, 3.5, 3.85), sx = Math.abs(Math.cos(k * Math.PI));
  g.save(); g.translate(540, 1010); g.scale(Math.max(.02, sx), 1); phone(0, 0, 180, 330, 1, k > .5 ? 1 : 0); g.restore();
  if (t > 4.95) bellOff(540, 790, ss(seg(t, 4.95, 5.15)));
}
function sPull(t) {
  phone(600, 1110, 160, 290, 1, 1); bellOff(600, 900, 1);
  const pa = ss(seg(t, 5.6, 5.9)); person(330, 1200, 1.2, pa);
  if (t > 6.4) { const k = (t * 1.6) % 1; g.save(); g.setLineDash([10, 14]); g.lineDashOffset = -k * 48; S(() => { g.moveTo(375, 1180); g.lineTo(515, 1130); }, 4, CR, .8 * ss(seg(t, 6.4, 6.6))); g.restore(); }
}
function sStudy(t) {
  if (t < 9.3) return;
  const n = Math.round(lerp(700, 800, eo(seg(t, 9.3, 9.8))));
  txt(String(n), 540, 860, '900 200px Figtree', CR, ss(seg(t, 9.3, 9.45)), 6, 'center', 'rgba(237,229,211,.35)');
  const k = seg(t, 9.3, 9.9);
  for (let i = 0; i < 40; i++) { const r = Math.floor(i / 10), c = i % 10; person(198 + c * 76, 1180 + r * 78, .62, (i / 40 < k ? 1 : .25) * .85); }
}
function sBars(t) {
  txt('ONE STUDY', 540, 468, '800 24px Figtree', CR, 1, 5); txt('800', 540, 560, '900 92px Figtree', CR, 1, 4); txt('PEOPLE', 540, 640, '800 22px Figtree', CR, 1, 5);
  const B = 1300;
  S(() => { g.moveTo(170, B); g.lineTo(910, B); }, 3, DIM);
  const h1 = 430 * eo(seg(t, 11.84, 12.5)), f1 = ss(seg(t, 12.86, 13.1));
  if (h1 > 2) { S(() => g.roundRect(240, B - h1, 200, h1, [12, 12, 0, 0]), 4, CR, .7); F(() => g.roundRect(240, B - h1, 200, h1, [12, 12, 0, 0]), CR, f1, 16); }
  if (f1 > 0) { F(() => g.roundRect(260, B - h1 - 70, 160, 40, 20), CR, f1, 0); txt('DID BETTER', 340, B - h1 - 50, '900 20px Figtree', '#171411', f1, 2); }
  const h2 = 230 * eo(seg(t, 14.2, 14.55));
  if (h2 > 2) { F(() => g.roundRect(640, B - h2, 200, h2, [12, 12, 0, 0]), '#3a332b', 1, 0); S(() => g.roundRect(640, B - h2, 200, h2, [12, 12, 0, 0]), 4, CR, .6); }
  txt('PHONE IN', 340, B + 40, '800 22px Figtree', CR, ss(seg(t, 11.84, 12.1)), 3); txt('ANOTHER ROOM', 340, B + 72, '800 22px Figtree', CR, ss(seg(t, 11.84, 12.1)), 3);
  txt('PHONE ON', 740, B + 40, '800 22px Figtree', CR, ss(seg(t, 14.2, 14.4)), 3); txt('THE DESK', 740, B + 72, '800 22px Figtree', CR, ss(seg(t, 14.2, 14.4)), 3);
  txt('PHONES FACE DOWN, ON SILENT · WARD ET AL., 2017 · UT AUSTIN', 540, 1440, '700 18px Figtree', DIM, ss(seg(t, 14.5, 14.8)), 2);
}
function sBrain(t) {
  const cx = 540, cy = 1060, R = 250, a0 = ss(seg(t, 15.45, 15.9));
  if (t < 15.8) { S(() => g.arc(cx, cy, R, 0, 7), 44, 'rgba(237,229,211,.12)', a0, 0); S(() => g.arc(cx, cy, R, t * 4, t * 4 + .5), 44, CR, a0 * .6, 0); return; }
  const busy = eio(seg(t, 16.5, 17.5)) * 1.6, lost = eio(seg(t, 18.78, 19.9));
  const st = Math.PI * .95;                        // the busy part grows from the left, the rest stays cream
  S(() => g.arc(cx, cy, R, st + busy, st + Math.PI * 2), 44, CR, 1, 14);
  if (busy > 0) {
    const n = Math.round(busy / .07);
    for (let i = 0; i < n; i++) { const an = st + i * .07; if (i * .07 > busy * (1 - lost)) break; S(() => { g.moveTo(cx + Math.cos(an) * (R - 22), cy + Math.sin(an) * (R - 22)); g.lineTo(cx + Math.cos(an) * (R + 22), cy + Math.sin(an) * (R + 22)); }, 7, CR, .85, 0); }
    if (lost > 0) S(() => g.arc(cx, cy, R, st, st + busy), 44, 'rgba(237,229,211,.08)', lost, 0);
  }
  if (t < 19.9) { txt('YOUR', cx, cy - 16, '800 24px Figtree', CR, 1, 4); txt('ATTENTION', cx, cy + 18, '800 24px Figtree', CR, 1, 4); }
  const pa = ss(seg(t, 16.5, 16.7)) * (1 - ss(seg(t, 17.8, 18.0)));
  if (pa > 0) { F(() => g.roundRect(196, 724, 268, 40, 20), CR, pa, 0); txt('BUSY NOT CHECKING', 330, 744, '900 19px Figtree', '#171411', pa, 2); }
}
function sHide(t) {
  const k = eio(seg(t, 21.2, 21.55));
  g.save(); g.beginPath(); g.rect(0, 0, W, 1160); g.clip(); phone(540, 1010 + 200 * k, 150, 270, 1, 0); g.restore();
  S(() => g.roundRect(300, 1160, 480, 180, 14), 5);
  S(() => { g.moveTo(500, 1250); g.lineTo(580, 1250); }, 5);
  const x = ss(seg(t, 21.45, 21.6));
  if (x > 0) S(() => { g.moveTo(300, 1160); g.lineTo(300 + 480 * x, 1160 + 180 * x); g.moveTo(780, 1160); g.lineTo(780 - 480 * x, 1160 + 180 * x); }, 5);
}
function sPause(t) {
  const a = ss(seg(t, 21.62, 21.8)), p = .5 + .5 * Math.sin(t * 6);
  S(() => g.arc(540, 1130, 300, 0, 7), 2, CR, .25 * a, 0); S(() => g.arc(540, 1130, 220, 0, 7), 3, CR, .4 * a, 0);
  F(() => { g.roundRect(450, 990, 70, 280, 30); g.roundRect(560, 990, 70, 280, 30); }, CR, a * (.85 + .15 * p), 24);
}
function sLock(t) {
  const a = ss(seg(t, 22.82, 23.1)), x = 540, y = 920, w = 300, h = 520;
  phone(x, y, w, h, a, 0, 1);
  const q = ss(seg(t, QUIET, QUIET + .35));
  APPS.forEach((k, i) => { const ax = x - 96 + (i % 3) * 96, ay = y - 160 + Math.floor(i / 3) * 96; if (i < 8) app(k, ax, ay, 1, a * lerp(1, .35, q), (1 - q) * ss(seg(t, 23.2 + i * .06, 23.35 + i * .06))); });
  const l = ss(seg(t, LOCK, LOCK + .25));
  if (l > 0) { glow(x, y + 170, 220, 'rgba(196,25,25,A)', .35 * l); for (let i = 0; i < 3; i++) { const r = seg(t, LOCK + i * .25, LOCK + 1.2 + i * .25); if (r > 0 && r < 1) S(() => g.arc(x, y + 170, 70 + 220 * r, 0, 7), 3, RED, .6 * (1 - r), 8); } padlock(x, y + 180, 1.3, l); }
  const qa = ss(seg(t, QUIET, QUIET + .25));
  if (qa > 0) { F(() => g.roundRect(x - 62, y - 230, 124, 40, 20), CR, qa, 0); txt('QUIET', x, y - 210, '900 20px Figtree', '#171411', qa, 4); }
}
function sCheck(t) { phone(540, 1240, 110, 200, .9, 0, 1); padlock(540, 1252, .8, 1); }
function sYou(t) {
  const a = ss(seg(t, 30.2, 30.45)) * (1 - ss(seg(t, 31.7, 31.95)));
  person(540, 1100, 1.5, a);
  const u = eo(seg(t, 31.32, 31.8)); if (u > 0) S(() => { g.moveTo(540 - 170 * u, 1385); g.lineTo(540 + 170 * u, 1385); }, 4, CR, a);
}
function sStay(t) {
  const a = ss(seg(t, 32.0, 32.35)) * (1 - ss(seg(t, 33.75, 34.0)));
  txt('WeLockIn', 540, 900, '900 120px Figtree', CR, a, 2, 'center', 'rgba(237,229,211,.3)');
  txt('Stay', 435, 1010, '600 48px Figtree', CR, a * ss(seg(t, 32.6, 32.8)), 0, 'left');
  txt('focused', 548, 1010, '600 48px Figtree', CR, a * ss(seg(t, 33.14, 33.34)), 0, 'left');
}

// ———————————————————— the titles ————————————————————
function titles(t) {
  for (const [y, kind, words, from, to, strike] of TXT) {
    if (t < from || t >= to) continue;
    const vis = words.filter(w => t >= w[0] - .08); if (!vis.length) continue;
    const big = kind !== 'S', fs = kind === 'S' ? 30 : kind === 'O' ? 104 : 82, ls = big ? 6 : 6, wt = big ? 900 : 800;
    g.font = `${wt} ${fs}px Figtree`; g.letterSpacing = ls + 'px';
    const full = vis.map(w => w[1]).join(' '), tw = g.measureText(full).width, sc = Math.min(1, 880 / tw);
    g.letterSpacing = '0px';
    const struck = strike != null && t >= strike, dim = struck ? 1 - .55 * ss(seg(t, strike, strike + .2)) : 1;
    const first = vis[0][0], bl = big ? 10 * (1 - ss(seg(t, first - .08, first + .14))) : 0;
    const a = Math.min(1, ss(seg(t, vis[0][0] - .08, vis[0][0] + .12))) * dim * (1 - ss(seg(t, to - .12, to)));
    g.save(); g.translate(540, y); g.scale(sc, sc); if (bl > .3) g.filter = `blur(${bl.toFixed(1)}px)`;
    txt(full, 0, 0, `${wt} ${fs}px Figtree`, kind === 'O' ? OR : CR, a, ls, 'center', kind === 'O' ? 'rgba(232,121,43,.6)' : big ? 'rgba(237,229,211,.3)' : null);
    g.restore();
    if (struck) { const k = eo(seg(t, strike, strike + .15)), hw = tw * sc / 2 + 10; S(() => { g.moveTo(540 - hw, y); g.lineTo(540 - hw + 2 * hw * k, y); }, 7, CR, .85, 4); }
  }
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
const SCENES = { ring: sRing, flip: sFlip, pull: sPull, study: sStudy, bars: sBars, brain: sBrain, hide: sHide, pause: sPause, lock: sLock, check: sCheck, you: sYou, stay: sStay };
window.DUR = DUR;
window.render = t => {
  g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; noGlow(); g.filter = 'none'; g.letterSpacing = '0px';
  if (t >= T.card) { endCard(t); return; }
  ground();
  for (const k in SC) if (t >= SC[k][0] && t < SC[k][1]) SCENES[k](t);
  if (!NOCAP) titles(t);
  txt('welock.in', 64, 236, 'italic 400 40px Crimson', 'rgba(237,229,211,.55)', 1, 0, 'left');
};
window.TEXTS = t => {
  // the titles are the voice's (each holds while its words are said): readcheck.mjs is told only the call to action
  const out = [];
  if (t >= T.logo + .2) out.push({ id: 'cta', text: CTA, x0: 100, y0: CTA_Y - 70, x1: 980, y1: CTA_Y + 20 });
  return out;
};
window.EV = ST.EVENTS.slice().sort((a, b) => a.t - b.t);

await Promise.all(['900 104px Figtree', '800 26px Figtree', '600 48px Figtree', '800 66px Figtree', 'italic 400 40px Crimson'].map(f => document.fonts.load(f)));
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
