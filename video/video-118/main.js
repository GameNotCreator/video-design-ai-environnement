// video-118 « One last dance » — page contract (render(t), DUR, READY, EV, TEXTS) for the lemo-opuscar render tools.
// Pure function of t, drawn in 2D: the reference reel's single shot (the grade card, « one last dance (day before final
// exam) », a dorm room under a bunk bed through the night as a timelapse, the desk clock running, his own double
// exposures dancing in front of the lens until the night turns clean). The reel's own sound (a college football
// commentary) and subtitles for it. Ours: as the double exposures stop, his phone on the desk locks (red padlock); end card.
import * as ST from './story.js';
import { seg, ss, eo, eio, clamp, lerp, hash } from '/core/lib.js';
const { CARD, ROOM, CLEAN, LOCK, CLOCK, SUBS, T, DUR } = ST;

const W = 1080, H = 1920;
const cv = document.getElementById('c'); cv.width = W; cv.height = H;
cv.style.width = (innerWidth || W) + 'px'; cv.style.height = (innerHeight || H) + 'px';
const g0 = cv.getContext('2d'); let g = g0;
const OC = document.createElement('canvas'); OC.width = W; OC.height = H; const og = OC.getContext('2d');   // the blurred opening is drawn once, then blurred whole
const RED = '#C41919', CREAM = '#F5F0E8', LOGO_BG = '#F9EBDE', CTA = 'Download now';
const ME = { skin: '#C99A72', hair: '#17120f', top: '#1f2638', legs: '#cfc3ae' };
let logo, badge;
const noGlow = () => { g.shadowBlur = 0; g.shadowColor = 'rgba(0,0,0,0)'; g.shadowOffsetY = 0; };
function glow(x, y, r, col, a) { const gr = g.createRadialGradient(x, y, 1, x, y, r); gr.addColorStop(0, col.replace('A', a)); gr.addColorStop(1, col.replace('A', 0)); g.fillStyle = gr; g.fillRect(x - r, y - r, 2 * r, 2 * r); }
function lin(x0, y0, x1, y1, st) { const gr = g.createLinearGradient(x0, y0, x1, y1); st.forEach((c, i) => gr.addColorStop(i / (st.length - 1), c)); return gr; }
function rr(x, y, w, h, r, f) { g.beginPath(); g.roundRect(x, y, w, h, r); g.fillStyle = f; g.fill(); }
function ell(x, y, rx, ry, f, rot = 0) { g.beginPath(); g.ellipse(x, y, Math.max(.01, rx), Math.max(.01, ry), rot, 0, Math.PI * 2); g.fillStyle = f; g.fill(); }
function ln(p, w, c, cap = 'round') { g.beginPath(); g.moveTo(p[0], p[1]); for (let i = 2; i < p.length; i += 2) g.lineTo(p[i], p[i + 1]); g.strokeStyle = c; g.lineWidth = w; g.lineCap = cap; g.lineJoin = 'round'; g.stroke(); }
function txt(s, x, y, font, col, align = 'left', a = 1, ls = 0) { g.save(); g.globalAlpha *= a; g.font = font; g.fillStyle = col; g.textAlign = align; g.textBaseline = 'middle'; g.letterSpacing = ls + 'px'; g.fillText(s, x, y); g.restore(); }
function view(z, fx, fy, rot = 0) { g.translate(540, 960); g.rotate(rot); g.scale(z, z); g.translate(-fx, -fy); }   // world point (fx, fy) at the centre
function shade(hex, k) { const n = parseInt(hex.slice(1), 16), c = [n >> 16, (n >> 8) & 255, n & 255].map(v => Math.round(k > 0 ? v + (255 - v) * k : v * (1 + k))); return `rgb(${c[0]},${c[1]},${c[2]})`; }
function fillAll(f) { g.fillStyle = f; g.fillRect(-3000, -3000, 7080, 7920); }

// a box seen a little from above: front face (x, y, w, h), depth d going up and to the right (ax < 0: to the left)
function box(x, y, w, h, d, col, ax = .55, ay = .45) {
  const dx = d * ax, dy = d * ay, sx = dx >= 0 ? x + w : x;
  g.beginPath(); g.moveTo(sx, y); g.lineTo(sx + dx, y - dy); g.lineTo(sx + dx, y + h - dy); g.lineTo(sx, y + h); g.closePath(); g.fillStyle = shade(col, -.3); g.fill();
  g.beginPath(); g.moveTo(x, y); g.lineTo(x + dx, y - dy); g.lineTo(x + w + dx, y - dy); g.lineTo(x + w, y); g.closePath(); g.fillStyle = shade(col, .16); g.fill();
  g.fillStyle = col; g.fillRect(x, y, w, h);
}
function limb(x0, y0, x1, y1, w, col) { ln([x0, y0, x1, y1], w, shade(col, -.12), 'square'); ln([x0 - w * .12, y0 - w * .12, x1 - w * .12, y1 - w * .12], w * .7, col, 'square'); }
const hand = (x, y, s, P) => box(x - s / 2, y - s / 2, s, s, s * .4, P.skin);


const step = (t, f = 4) => Math.floor(t * f);   // the timelapse: poses change in steps
function clockMin(t) { for (let i = 0; i < CLOCK.length - 1; i++) { const [a, ma] = CLOCK[i], [b, mb] = CLOCK[i + 1]; if (t <= b) return lerp(ma, mb, clamp((t - a) / (b - a), 0, 1)); } return CLOCK[CLOCK.length - 1][1]; }
function clockStr(m) { const tot = Math.floor(m) + 22 * 60, h = Math.floor(tot / 60) % 24, mm = tot % 60, h12 = h % 12 || 12; return `${h12}:${String(mm).padStart(2, '0')}`; }

// ———————————————————— the room ————————————————————
function room(t, ghost) {
  fillAll(lin(0, 0, 0, H, ['#4a4a3c', '#2e2e26']));
  // the bunk above: its white mattress bulging down, the black rail and the ladder
  g.fillStyle = '#26231d'; g.fillRect(-100, 0, 1300, 120);
  g.fillStyle = lin(0, 80, 0, 700, ['#d9d6cc', '#f1efe8', '#a9a69c']); g.beginPath(); g.moveTo(-100, 60); g.lineTo(780, 60); g.quadraticCurveTo(820, 380, 760, 640); g.quadraticCurveTo(380, 560, -100, 700); g.closePath(); g.fill();
  for (let i = 0; i < 5; i++) ln([60 + i * 160, 520 - i * 10, 140 + i * 160, 600 - i * 20], 10, 'rgba(120,115,100,.35)');
  g.fillStyle = '#3a3a40'; g.fillRect(780, 80, 330, 520); for (let i = 0; i < 9; i++) ell(820 + (i % 3) * 90, 160 + Math.floor(i / 3) * 140, 36, 22, ['#6b6b74', '#8a5a5a', '#5a6a8a'][i % 3]);
  ln([420, 40, 520, 40, 820, 660], 22, '#121214'); ln([520, 120, 700, 520], 14, '#121214'); ln([430, 70, 470, 640], 14, '#121214');
  ln([760, 640, 1100, 660], 26, '#141416');
  // the wall, the shelf and the desk
  g.fillStyle = '#5c5a4a'; g.fillRect(-100, 640, 1300, 560);
  rr(330, 900, 200, 160, 6, '#15171d'); rr(340, 910, 180, 140, 4, '#5f7fae'); for (let i = 0; i < 6; i++) rr(356, 925 + i * 20, 120 - hash(i) * 50, 8, 3, 'rgba(255,255,255,.6)');
  rr(420, 1060, 20, 60, 2, '#222');
  ln([90, 1120, 140, 930, 230, 900], 12, '#1b1b1f'); g.fillStyle = '#1b1b1f'; g.beginPath(); g.moveTo(200, 880); g.lineTo(290, 900); g.lineTo(250, 960); g.fill();
  for (let i = 0; i < 4; i++) rr(560 + i * 50, 1000 + (i % 2) * 20, 36, 120 - (i % 2) * 20, 8, ['#2b3a66', '#e8e2d4', '#3a4a3a', '#d9d0bd'][i]);
  g.fillStyle = '#4a3a2a'; g.fillRect(-100, 1180, 1300, 40); g.fillStyle = '#5a4532'; g.fillRect(-100, 1218, 1300, 30);
  g.fillStyle = lin(0, 1240, 0, 1920, ['#4d3c2c', '#2c2118']); g.fillRect(-100, 1248, 760, 700);
  for (let r = 0; r < 3; r++) { ln([-100, 1460 + r * 220, 640, 1460 + r * 220], 6, '#21180f'); rr(200, 1340 + r * 220, 160, 14, 6, '#8a7a6a'); }
  g.fillStyle = '#2b2a28'; g.fillRect(660, 1248, 540, 700);
  rr(60, 1140, 300, 60, 6, '#e9e1cc'); rr(70, 1150, 280, 40, 4, '#f6f0de');
  // the desk clock (the reel's black display) — the time runs through the night
  box(230, 1110, 230, 90, 40, '#0e0f12'); txt(clockStr(clockMin(t)), 345, 1156, '700 58px Figtree', '#f4f1e8', 'center');
  // him, seated at the desk, seen from behind and to the right; his pose changes with the timelapse
  const k = step(t, 3), ph = hash(k * 7 + 3), lean = (ph - .5) * 50, hn = hash(k * 13 + 1);
  box(860, 1370, 60, 520, 30, '#18181a'); box(700, 1380, 360, 40, 140, '#232326');
  box(700 + lean * .3, 1360, 300, 160, 120, ME.legs);
  box(680 + lean * .5, 1060, 330, 330, 150, ME.top);
  const hx = 760 + lean, hy = 960 + (hn > .7 ? 30 : 0);
  if (hn > .55) { limb(740 + lean, 1100, hx - 40, hy + 40, 70, ME.top); box(hx - 70, hy + 10, 60, 60, 30, ME.skin); }
  else { limb(700 + lean, 1120, 600, 1200, 70, ME.top); box(560, 1170, 60, 50, 30, ME.skin); }
  box(hx - 110, hy - 110, 220, 210, 100, ME.hair); for (let i = 0; i < 12; i++) ell(hx - 100 + (i % 4) * 66 + 30, hy - 120 + Math.floor(i / 4) * 50, 38, 32, shade(ME.hair, (i % 3) * .07));
  box(hx + 60, hy - 30, 60, 120, 40, ME.skin);
  // the phone, propped on the desk at the left — ours
  phoneOnDesk(t);
  // the light: a warm lamp, the monitor's cool light
  g.save(); g.globalCompositeOperation = 'screen'; glow(260, 960, 420, 'rgba(255,214,160,A)', .22); glow(430, 990, 360, 'rgba(150,190,255,A)', .18); g.restore();
}
function phoneOnDesk(t) {
  const p = ss(seg(t, LOCK, LOCK + .25));
  g.save(); g.translate(150, 1090); g.rotate(-.06);
  rr(-62, -120, 124, 240, 18, '#121318');
  const scr = p > 0 ? `rgb(${Math.round(lerp(255, 34, p))},${Math.round(lerp(120, 8, p))},${Math.round(lerp(190, 10, p))})` : '#ff7ac0';
  rr(-54, -112, 108, 224, 13, scr);
  if (p < 1) { g.save(); g.globalAlpha = 1 - p; const j = step(t, 3); rr(-44, -96, 88, 120, 8, ['#ffd166', '#7fd3ff', '#b28aff', '#8ef0a0'][j % 4]); rr(-44, 36, 70, 10, 4, 'rgba(255,255,255,.8)'); rr(-44, 56, 50, 10, 4, 'rgba(255,255,255,.6)'); g.restore(); }
  if (p > 0) { g.save(); g.globalCompositeOperation = 'screen'; glow(0, 0, 220, 'rgba(196,25,25,A)', .6 * p); g.restore();
    g.save(); g.globalAlpha = p; g.shadowColor = 'rgba(196,25,25,1)'; g.shadowBlur = 18; rr(-26, -4, 52, 42, 7, RED); g.beginPath(); g.arc(0, -4, 17, Math.PI, 0); g.strokeStyle = RED; g.lineWidth = 9; g.stroke(); g.restore(); }
  g.restore();
}
// his double exposure: standing close to the lens, dancing, half transparent
function ghost(t) {
  const k = step(t, 2), a = (.32 + .14 * hash(k + 40)) * (1 - ss(seg(t, CLEAN - .5, CLEAN))) * ss(seg(t, ROOM + .1, ROOM + .6));
  if (a <= 0) return;
  const x = 380 + hash(k + 11) * 380, s = 1 + hash(k + 5) * .35, sway = Math.sin(t * 5) * 30, pose = Math.floor(hash(k + 21) * 3);
  g.save(); g.globalAlpha = a; g.translate(x + sway, 900); g.scale(s, s); g.rotate(Math.sin(t * 3) * .08);
  box(-150, 300, 140, 900, 50, ME.legs); box(10, 300, 140, 900, 50, ME.legs);
  box(-230, -260, 460, 600, 120, ME.top); ln([-40, -230, 40, -230], 8, '#e8e8e8');
  if (pose === 0) { box(-250, -100, 500, 110, 80, ME.top); box(-60, -120, 120, 100, 40, ME.skin); }       // arms crossed
  else if (pose === 1) { limb(-200, -200, -60, 120, 110, ME.top); limb(200, -200, 60, 120, 110, ME.top); box(-70, 100, 140, 110, 50, ME.skin); }   // hands together
  else { limb(-200, -200, -360, -480, 110, ME.top); limb(200, -200, 360, 40, 110, ME.top); box(-410, -560, 100, 100, 40, ME.skin); }   // one arm up
  box(-130, -560, 260, 280, 120, ME.skin); box(-150, -640, 300, 140, 130, ME.hair); for (let i = 0; i < 8; i++) ell(-120 + (i % 4) * 80, -650 + Math.floor(i / 4) * 40, 50, 40, ME.hair);
  ell(-50, -430, 14, 18, '#1a120c'); ell(50, -430, 14, 18, '#1a120c'); g.beginPath(); g.arc(0, -380, 40, .3, Math.PI - .3); g.strokeStyle = '#3a1a12'; g.lineWidth = 8; g.stroke();
  g.restore();
  // a second, fainter clock from an earlier frame
  g.save(); g.globalAlpha = a * .8; txt('10:27', 70, 1300, '700 60px Figtree', '#f4f1e8'); g.restore();
}
function gradeCard(t) {
  const out = ss(seg(t, 2.4, 3.2)); if (out >= 1) return;
  const rows = CARD.filter(r => t >= r[0]).length, h = 60 + rows * 120;
  g.save(); g.globalAlpha = 1 - out * .9;
  rr(90, 560, 900, h, 4, '#ffffff');
  ln([150, 600, 930, 600], 3, '#9a9a9a');
  CARD.slice(0, rows).forEach(([, n, v], i) => { const y = 670 + i * 120; txt(n, 160, y, '600 44px Figtree', '#222'); ln([160, y + 26, 160 + (n === 'Exam 3' ? 150 : 158), y + 26], 3, '#222'); txt(v, 480, y, '600 44px Figtree', '#222'); ln([150, y + 60, 930, y + 60], 3, '#9a9a9a'); });
  g.restore();
}
function title(t) {
  const a = ss(seg(t, 2.0, 2.6)) * (1 - ss(seg(t, 5.0, 5.6))); if (a <= 0) return;
  g.save(); g.shadowColor = 'rgba(0,0,0,.55)'; g.shadowBlur = 14;
  txt('one last dance', 540, 330, '700 86px Figtree', '#ffffff', 'center', a); txt('(day before final exam)', 540, 420, '600 44px Figtree', '#f0f0f0', 'center', a);
  g.restore();
}
function subtitle(t) {
  const s = SUBS.find(s => t >= s[0] && t < s[1]); if (!s) return;
  const a = ss(seg(t, s[0], s[0] + .12)) * (1 - ss(seg(t, s[1] - .1, s[1])));
  g.save(); g.font = '600 60px Figtree'; const words = s[2].split(' '), lines = []; let cur = '';
  for (const w of words) { const n = cur ? cur + ' ' + w : w; if (g.measureText(n).width > 860 && cur) { lines.push(cur); cur = w; } else cur = n; } lines.push(cur);
  const y0 = 1430 - (lines.length - 1) * 74;
  lines.forEach((l, i) => { const w = g.measureText(l).width; g.globalAlpha = a * .55; rr(540 - w / 2 - 24, y0 + i * 74 - 40, w + 48, 80, 14, '#000'); g.globalAlpha = a; txt(l, 540, y0 + i * 74, '600 60px Figtree', '#ffffff', 'center'); });
  g.restore();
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
  g = g0; g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; noGlow(); g.letterSpacing = '0px'; g.globalCompositeOperation = 'source-over';
  g.fillStyle = '#000'; g.fillRect(0, 0, W, H);
  if (t >= T.card) { endCard(t); return; }
  // the room, blurred and dark under the grade card, then sharp; the camera breathes a little
  const blur = 1 - ss(seg(t, ROOM - .4, ROOM + .4));
  const z = 1.02 + .01 * Math.sin(t * .7);
  if (blur > 0) {
    g = og; g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = '#000'; g.fillRect(0, 0, W, H);
    g.save(); g.translate(540, 960); g.scale(z, z); g.translate(-540, -960); room(t); g.restore(); g = g0;
    g.filter = `blur(${Math.round(blur * 28)}px) brightness(${(1 - blur * .55).toFixed(3)})`; g.drawImage(OC, 0, 0); g.filter = 'none';
  } else { g.save(); g.translate(540, 960); g.scale(z, z); g.translate(-540, -960); room(t); if (t < CLEAN) ghost(t); g.restore(); }
  gradeCard(t); title(t);
  if (!NOCAP) subtitle(t);
  g.save(); g.shadowColor = 'rgba(0,0,0,.6)'; g.shadowBlur = 8; txt('welock.in', 64, 236, 'italic 400 40px Crimson', 'rgba(255,255,255,.7)'); g.restore();
};
window.TEXTS = t => {
  const out = [];
  if (t >= 2.6 && t < 5.0) out.push({ id: 'title', text: 'one last dance', x0: 160, y0: 280, x1: 920, y1: 380 });
  if (t >= T.logo + .2) out.push({ id: 'cta', text: CTA, x0: 100, y0: CTA_Y - 70, x1: 980, y1: CTA_Y + 20 });
  return out;
};
window.EV = ST.EVENTS.slice().sort((a, b) => a.t - b.t);

await Promise.all(['700 86px Figtree', '600 60px Figtree', '800 66px Figtree', 'italic 400 40px Crimson'].map(f => document.fonts.load(f)));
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
