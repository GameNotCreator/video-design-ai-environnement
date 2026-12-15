// video-125 « Start at 11:15 » — page contract (render(t), DUR, READY, EV, TEXTS) for the lemo-opuscar render tools.
// Pure function of t, drawn in 2D: the reference reel's shots (in this town everyone studies except me; it's 11:09, nah,
// I'll start at 11:15; one reel, just one; 11:22, 11:30, a washroom break, 11:34, 11:45, noodles, 11:58, 12 o'clock,
// fresh start, book open, first line… and he wakes up in the morning; exam in 10 minutes; « 15 minutes left »; the clock
// says 11:09 and his brain whispers « start at 11:15 »). Boxy student drawn in code, its one-word captions, the reel's
// own voice. Ours: after « start at 11:15 » he locks his phone this time (red padlock), then the WeLockIn end card.
import * as ST from './story.js';
import { seg, ss, eo, eio, clamp, lerp, hash } from '/core/lib.js';
const { SH, WORDS, HUSS, LOCK, T, DUR } = ST;

const W = 1080, H = 1920;
const cv = document.getElementById('c'); cv.width = W; cv.height = H;
cv.style.width = (innerWidth || W) + 'px'; cv.style.height = (innerHeight || H) + 'px';
const g = cv.getContext('2d');
const RED = '#C41919', CREAM = '#F5F0E8', LOGO_BG = '#F9EBDE', CTA = 'Download now';
const ME = { skin: '#E3B08A', hair: '#7A5236', top: '#23848C' };       // the student
const TCH = { skin: '#C99772', hair: '#6a4a34', top: '#5a4a6a' };      // the teacher
const WALL = '#545a74', WALL2 = '#3f445c', FLOOR = '#6f523e';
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
function hex(rgb) { const m = rgb.match(/\d+/g); return '#' + m.slice(0, 3).map(v => (+v).toString(16).padStart(2, '0')).join(''); }
function fillAll(f) { g.fillStyle = f; g.fillRect(-2000, -2000, 5080, 5920); }
const toScr = (x, y, z, fx, fy) => [540 + (x - fx) * z, 960 + (y - fy) * z];
const shot = n => SH.find(s => s[0] === n);
const K = (t, n, a = 0, b = 0) => { const s = shot(n); return seg(t, s[1] + a, s[2] - b); };   // 0..1 across a shot

// a box seen a little from above: front face (x, y, w, h), depth d going up and to the right (ax < 0: to the left)
function box(x, y, w, h, d, col, ax = .55, ay = .45) {
  const dx = d * ax, dy = d * ay, sx = dx >= 0 ? x + w : x;
  g.beginPath(); g.moveTo(sx, y); g.lineTo(sx + dx, y - dy); g.lineTo(sx + dx, y + h - dy); g.lineTo(sx, y + h); g.closePath(); g.fillStyle = shade(col, -.3); g.fill();
  g.beginPath(); g.moveTo(x, y); g.lineTo(x + dx, y - dy); g.lineTo(x + w + dx, y - dy); g.lineTo(x + w, y); g.closePath(); g.fillStyle = shade(col, .16); g.fill();
  g.fillStyle = col; g.fillRect(x, y, w, h);
}
function limb(x0, y0, x1, y1, w, col) { ln([x0, y0, x1, y1], w, shade(col, -.12), 'square'); ln([x0 - w * .12, y0 - w * .12, x1 - w * .12, y1 - w * .12], w * .7, col, 'square'); }
function hand(x, y, s, skin = ME.skin) { box(x - s / 2, y - s / 2, s, s, s * .4, skin); }

// ———————————————————— the cube head ————————————————————
// o: who, eyes (dot|oval|happy|closed|half|round|up|tiny), mouth (smile|grin|o|open|flat|smirk|yawn), blush, bags, brows, look [x, y], ax, d, skin
function head(cx, cy, s, o = {}) {
  const P = o.who || ME, d = s * (o.d ?? .42), ax = o.ax ?? .5, skin = o.skin || P.skin;
  box(cx - s / 2, cy - s / 2, s, s, d, skin, ax);
  box(cx - s * .53, cy - s * .64, s * 1.06, s * .2, d * 1.04, P.hair, ax);
  // a tuft of blocks on top, and blocky bangs over the forehead
  for (const [bx, bw, bh] of [[-.3, .22, .12], [-.05, .26, .16], [.22, .2, .1]]) box(cx + bx * s, cy - s * (.64 + bh), s * bw, s * bh, d * .6, P.hair, ax);
  g.fillStyle = P.hair;
  for (const [bx, bh] of [[-.53, .22], [-.36, .28], [-.14, .18], [.08, .25], [.3, .17], [.44, .21]]) g.fillRect(cx + bx * s, cy - s * .5, s * .2, s * bh);
  g.save(); g.translate(cx, cy); g.scale(s, s);
  if (o.blush) { ell(-.3, .2, .1, .055, 'rgba(235,110,120,.55)'); ell(.3, .2, .1, .055, 'rgba(235,110,120,.55)'); }
  const lk = o.look || [0, 0], ink = '#22160f';
  for (const sx of [-1, 1]) {
    const ex = .19 * sx, ey = .05;
    switch (o.eyes || 'dot') {
      case 'dot': ell(ex + lk[0] * .03, ey + lk[1] * .03, .045, .07, ink); ell(ex + lk[0] * .03 - .015, ey + lk[1] * .03 - .025, .015, .015, '#fff'); break;
      case 'tiny': g.beginPath(); g.arc(ex, ey, .055, 0, 7); g.fillStyle = '#efe9e0'; g.fill(); g.lineWidth = .016; g.strokeStyle = ink; g.stroke(); ell(ex, ey, .018, .018, ink); break;
      case 'oval': ell(ex, ey, .08, .1, '#fbf7f2'); ell(ex + lk[0] * .03, ey + lk[1] * .04, .04, .05, ink); ell(ex + lk[0] * .03 - .012, ey + lk[1] * .04 - .02, .012, .012, '#fff'); break;
      case 'round': ell(ex, ey, .1, .1, '#fbf7f2'); g.lineWidth = .016; g.strokeStyle = ink; g.beginPath(); g.ellipse(ex, ey, .1, .1, 0, 0, 7); g.stroke(); ell(ex, ey, .035, .035, ink); break;
      case 'happy': g.beginPath(); g.arc(ex, ey + .04, .07, Math.PI * 1.15, Math.PI * 1.85); g.strokeStyle = ink; g.lineWidth = .028; g.lineCap = 'round'; g.stroke(); break;
      case 'closed': g.beginPath(); g.arc(ex, ey - .02, .065, Math.PI * .15, Math.PI * .85); g.strokeStyle = ink; g.lineWidth = .024; g.lineCap = 'round'; g.stroke(); break;
      case 'half': ell(ex, ey + .015, .06, .04, ink); g.fillStyle = skin; g.fillRect(ex - .08, ey - .06, .16, .06); ln([ex - .075, ey, ex + .075, ey - .005], .022, ink); break;
      case 'up': ell(ex, ey, .075, .09, '#fbf7f2'); ell(ex + lk[0] * .03, ey - .045, .035, .035, ink); break;
    }
    if (o.brows) ln([ex - .07 * sx, -.12 - o.brows * .05, ex + .07 * sx, -.13 + o.brows * .03], .026, ink);
    if (o.bags) { g.beginPath(); g.arc(ex, ey + .05, .075, Math.PI * .2, Math.PI * .8); g.strokeStyle = 'rgba(110,60,140,.8)'; g.lineWidth = .02; g.stroke(); }
  }
  const my = .27;
  switch (o.mouth || 'smile') {
    case 'smile': g.beginPath(); g.arc(0, my - .07, .09, Math.PI * .2, Math.PI * .8); g.strokeStyle = '#4a2018'; g.lineWidth = .024; g.lineCap = 'round'; g.stroke(); break;
    case 'smirk': g.beginPath(); g.moveTo(-.08, my); g.quadraticCurveTo(.02, my + .04, .1, my - .03); g.strokeStyle = '#4a2018'; g.lineWidth = .024; g.lineCap = 'round'; g.stroke(); break;
    case 'grin': g.beginPath(); g.moveTo(-.12, my - .03); g.lineTo(.12, my - .03); g.quadraticCurveTo(.12, my + .13, 0, my + .13); g.quadraticCurveTo(-.12, my + .13, -.12, my - .03); g.fillStyle = '#5a1f1c'; g.fill(); ell(0, my + .08, .06, .035, '#e0706e'); break;
    case 'o': ell(0, my, .035, .045, '#4a1c18'); break;
    case 'open': ell(0, my + .03, .085, .11, '#4a1c18'); ell(0, my + .1, .05, .03, '#e0706e'); break;
    case 'flat': ln([-.06, my, .06, my], .022, '#4a2018'); break;
  }
  g.restore();
}
function headBack(cx, cy, s, ax = .5) {   // the back of his head: all hair
  const d = s * .42; box(cx - s * .5, cy - s * .5, s, s, d, ME.hair, ax); box(cx - s * .53, cy - s * .64, s * 1.06, s * .2, d * 1.04, shade(ME.hair, -.08), ax);
  for (const [bx, bw, bh] of [[-.3, .22, .12], [-.05, .26, .16], [.22, .2, .1]]) box(cx + bx * s, cy - s * (.64 + bh), s * bw, s * bh, d * .6, ME.hair, ax);
  g.fillStyle = shade(ME.hair, -.15); for (let i = 0; i < 5; i++) g.fillRect(cx - s * .45 + i * s * .2, cy - s * .2 + (i % 2) * s * .1, s * .08, s * .3);
}
function hoodie(x, y, w, h, d, col, ax = .5) {   // a torso with the hood's strings and pocket
  box(x, y, w, h, d, col, ax);
  ln([x + w * .42, y + h * .05, x + w * .42, y + h * .3], w * .018, 'rgba(255,255,255,.75)'); ln([x + w * .58, y + h * .05, x + w * .58, y + h * .3], w * .018, 'rgba(255,255,255,.75)');
  g.fillStyle = shade(col, -.08); g.beginPath(); g.moveTo(x + w * .3, y); g.lineTo(x + w * .5, y + h * .14); g.lineTo(x + w * .7, y); g.fill();
  if (h > w * .8) rr(x + w * .25, y + h * .62, w * .5, h * .22, w * .04, shade(col, -.12));
}
// standing: cx, feet, s = head size; pose = down | up | head | stretch
function person(cx, feet, s, pose, expr, col = ME.top) {
  box(cx - s * .55, feet - s * 1.6, s * .5, s * 1.6, s * .3, '#4a4f63'); box(cx + s * .05, feet - s * 1.6, s * .5, s * 1.6, s * .3, '#4a4f63');
  const sy = feet - s * 3.15, L = [cx - s * .95, sy + s * .2], R = [cx + s * .95, sy + s * .2];
  const arm = (sh, to) => { limb(sh[0], sh[1], to[0], to[1], s * .42, col); hand(to[0], to[1], s * .4); };
  const behind = pose === 'up' || pose === 'head' || pose === 'stretch';
  const A = { down: [[cx - s * 1.1, sy + s * 1.55], [cx + s * 1.1, sy + s * 1.55]], up: [[cx - s * 1.25, sy - s * 1.6], [cx + s * 1.25, sy - s * 1.6]],
    head: [[cx - s * .78, sy - s * .75], [cx + s * .78, sy - s * .75]], stretch: [[cx - s * 1.1, sy + s * 1.55], [cx + s * .45, sy - s * 1.15]] }[pose];
  if (behind) { arm(L, A[0]); arm(R, A[1]); }
  hoodie(cx - s * .82, sy, s * 1.64, s * 1.6, s * .5, col);
  head(cx, sy - s * .58, s * 1.12, Object.assign({ d: .45 }, expr));
  if (!behind) { arm(L, A[0]); arm(R, A[1]); }
  if (pose === 'head') { hand(A[0][0], A[0][1], s * .4); hand(A[1][0], A[1][1], s * .4); }
}

// ———————————————————— the clock ————————————————————
// hh:mm, sec (0..60), ring colour, x = 0..1 the red cross drawn over it
function clock(cx, cy, r, hh, mm, o = {}) {
  const ring = o.ring || '#E8922E', sec = o.sec ?? 0;
  g.save(); g.shadowColor = 'rgba(0,0,0,.45)'; g.shadowBlur = r * .3; g.shadowOffsetY = r * .1; ell(cx, cy, r, r, '#2a1d14'); g.restore(); noGlow();
  const gr = g.createRadialGradient(cx - r * .4, cy - r * .5, r * .1, cx, cy, r * 1.05); gr.addColorStop(0, shade(ring, .25)); gr.addColorStop(1, shade(ring, -.25));
  ell(cx, cy, r * .98, r * .98, gr); ell(cx, cy, r * .86, r * .86, '#33261d');
  const fc = g.createRadialGradient(cx - r * .2, cy - r * .3, r * .05, cx, cy, r * .85); fc.addColorStop(0, '#fffdf8'); fc.addColorStop(1, o.face || '#e9e1d2');
  ell(cx, cy, r * .82, r * .82, fc);
  for (let i = 0; i < 60; i++) {
    const a = i / 60 * Math.PI * 2, big = i % 5 === 0, r0 = r * (big ? .66 : .72), r1 = r * .77;
    ln([cx + Math.sin(a) * r0, cy - Math.cos(a) * r0, cx + Math.sin(a) * r1, cy - Math.cos(a) * r1], r * (big ? .028 : .01), '#2b2b2b', 'butt');
  }
  g.save(); g.font = `800 ${Math.round(r * .14)}px Figtree`; g.fillStyle = '#2b2b2b'; g.textAlign = 'center'; g.textBaseline = 'middle';
  for (let i = 1; i <= 12; i++) { const a = i / 12 * Math.PI * 2; g.fillText(String(i), cx + Math.sin(a) * r * .54, cy - Math.cos(a) * r * .54 + r * .01); }
  g.restore();
  const hA = ((hh % 12) + mm / 60) / 12 * Math.PI * 2, mA = mm / 60 * Math.PI * 2, sA = sec / 60 * Math.PI * 2;
  const hd = (a, l, w, c) => ln([cx - Math.sin(a) * l * .15, cy + Math.cos(a) * l * .15, cx + Math.sin(a) * l, cy - Math.cos(a) * l], w, c);
  hd(hA, r * .4, r * .065, '#1d1d22'); hd(mA, r * .6, r * .045, '#1d1d22'); hd(sA, r * .66, r * .014, '#d0262c');
  ell(cx, cy, r * .045, r * .045, '#d0262c');
  const x = o.x || 0;
  if (x > 0) {
    const L = r * 1.02 * eo(x);
    for (const s of [-1, 1]) {
      g.save(); g.translate(cx, cy); g.rotate(s * Math.PI / 4);
      rr(-L, -r * .1, 2 * L, r * .2, r * .1, '#7a0f12'); rr(-L + r * .02, -r * .085, 2 * L - r * .04, r * .17, r * .085, '#E0262B'); g.restore();
    }
  }
}
// the wall behind the close-up clocks, with the corner of the desk lamp
function clockWall(col = '#5e6273', lamp = true) {
  const gr = g.createRadialGradient(540, 820, 60, 540, 900, 1300); gr.addColorStop(0, shade(col, .12)); gr.addColorStop(1, shade(col, -.25)); fillAll(gr);
  if (lamp) { g.fillStyle = '#b5b05a'; g.beginPath(); g.moveTo(1080, 1640); g.lineTo(960, 1760); g.lineTo(1080, 1860); g.fill(); }
}
const secAt = t => (t * 1.0 + 17) % 60;
function clockShot(t, n, hh, mm, o = {}) {
  const k = K(t, n), z = lerp(o.z0 ?? 1, o.z1 ?? 1.08, eo(k));
  if (o.bg) { const gr = g.createRadialGradient(540, 820, 60, 540, 900, 1300); gr.addColorStop(0, o.bg[0]); gr.addColorStop(1, o.bg[1]); fillAll(gr); } else clockWall(o.wall, o.lamp ?? true);
  if (o.glowc) { g.save(); g.globalCompositeOperation = 'screen'; glow(540, 800, 520, o.glowc, .35); g.restore(); }
  g.save(); view(z, 540, 800); clock(540, 800, 330, hh, mm, { sec: secAt(t), ring: o.ring, x: o.x, face: o.face }); g.restore();
}

// ———————————————————— rooms ————————————————————
function windowNight(x, y, w, h, day = 0) {
  rr(x - 12, y - 12, w + 24, h + 24, 6, '#e9e6f0');
  g.fillStyle = day ? lin(0, y, 0, y + h, ['#ffffff', '#e6eef6']) : lin(0, y, 0, y + h, ['#1d3a8a', '#2b4fb0']); g.fillRect(x, y, w, h);
  if (!day) ell(x + w * .62, y + h * .25, w * .09, w * .09, '#f4f1e6');
  ln([x + w / 2, y, x + w / 2, y + h], 12, '#e9e6f0'); ln([x, y + h / 2, x + w, y + h / 2], 12, '#e9e6f0');
}
function curtain(x, y, w, h) { box(x, y, w, h, 14, '#E07884'); g.fillStyle = 'rgba(0,0,0,.08)'; for (let i = 1; i < 4; i++) g.fillRect(x + i * w / 4, y, 4, h); }
function shelf(x, y, w) {
  box(x, y, w, 16, 40, '#6a4a34'); const cols = ['#e8d24a', '#e7a0c0', '#7fb0e0', '#9a6ad0', '#f0f0f0'];
  for (let i = 0; i < 5; i++) box(x + 20 + i * 36, y - 70 + (i % 2) * 10, 30, 70 - (i % 2) * 10, 24, cols[i]);
}
function poster(x, y, w, h) {
  rr(x - 10, y - 10, w + 20, h + 20, 4, '#e6e1d8'); g.fillStyle = '#D9635F'; g.fillRect(x, y, w, h);
  g.fillStyle = '#F4C04E'; g.beginPath(); g.arc(x + w * .7, y + h * .3, w * .12, 0, 7); g.fill();
  g.fillStyle = '#7d2f3a'; g.beginPath(); g.moveTo(x, y + h); g.lineTo(x + w * .35, y + h * .45); g.lineTo(x + w * .6, y + h * .75); g.lineTo(x + w * .78, y + h * .55); g.lineTo(x + w, y + h * .85); g.lineTo(x + w, y + h); g.fill();
}
function roomBg(o = {}) {
  fillAll(lin(0, 0, 0, H, [o.wall || WALL, o.wall2 || WALL2]));
  g.fillStyle = 'rgba(0,0,0,.12)'; g.fillRect(-500, -500, 2080, 560);   // the ceiling's shadow
  g.fillStyle = FLOOR; g.fillRect(-500, 1500, 2080, 900); g.fillStyle = 'rgba(0,0,0,.12)'; for (let i = 0; i < 12; i++) g.fillRect(-500 + i * 190, 1500, 4, 900);
  rr(-500, 1480, 2080, 26, 0, '#d9d4cc');
}
function room1Set(t, hh, mm, day = 0) {   // window, curtain, wall clock, shelf, chair
  roomBg(day ? { wall: '#6b7088', wall2: '#555a72' } : {});
  windowNight(40, 520, 330, 380, day); curtain(390, 500, 70, 460);
  clock(780, 640, 150, hh, mm, { sec: secAt(t) }); shelf(640, 980, 300);
  box(800, 1250, 200, 28, 110, '#5a6ab0'); box(810, 1278, 18, 230, 10, '#3c4060'); box(972, 1278, 18, 230, 10, '#3c4060'); box(800, 1070, 180, 180, 18, '#5a6ab0');
}

// light: the night grade with lights in screen coordinates
function night(lights, mul = '#3d4b85') {
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'multiply'; g.fillStyle = mul; g.fillRect(0, 0, W, H);
  g.globalCompositeOperation = 'screen'; for (const [x, y, r, col, a] of lights) glow(x, y, r, col, a); g.restore();
}
function phone(x, y, w, h, rot, screen) {
  g.save(); g.translate(x, y); g.rotate(rot); rr(-w / 2, -h / 2, w, h, w * .14, '#16171d'); if (screen) rr(-w / 2 + w * .06, -h / 2 + w * .06, w * .88, h - w * .12, w * .1, screen); g.restore();
}

// ———————————————————— emoji, drawn ————————————————————
function face0(x, y, r) { const gr = g.createRadialGradient(x - r * .3, y - r * .3, r * .1, x, y, r); gr.addColorStop(0, '#ffe680'); gr.addColorStop(1, '#f5b818'); g.beginPath(); g.arc(x, y, r, 0, 7); g.fillStyle = gr; g.fill(); }
function laughEmoji(x, y, r, rot = 0) {
  g.save(); g.translate(x, y); g.rotate(rot); face0(0, 0, r);
  for (const s of [-1, 1]) { g.beginPath(); g.arc(.36 * r * s, -.18 * r, .2 * r, Math.PI * 1.15, Math.PI * 1.85); g.strokeStyle = '#5b3a10'; g.lineWidth = .09 * r; g.lineCap = 'round'; g.stroke(); ell(.72 * r * s, .02 * r, .16 * r, .26 * r, '#5fc3f0', s * .3); }
  g.beginPath(); g.moveTo(-.5 * r, .12 * r); g.lineTo(.5 * r, .12 * r); g.quadraticCurveTo(.5 * r, .72 * r, 0, .72 * r); g.quadraticCurveTo(-.5 * r, .72 * r, -.5 * r, .12 * r); g.fillStyle = '#6b2a12'; g.fill();
  ell(0, .5 * r, .28 * r, .16 * r, '#ef6a6a'); g.fillStyle = '#fff'; g.fillRect(-.42 * r, .14 * r, .84 * r, .1 * r); g.restore();
}

// ———————————————————— the shots ————————————————————
function town(t) {
  const k = eio(seg(t, 0, 2.27)), z = lerp(1, 1.75, k), fx = 540, fy = lerp(900, 870, k);
  g.save(); view(z, fx, fy);
  fillAll(lin(0, -400, 0, 1100, ['#060b22', '#16234a']));
  g.fillStyle = '#2a3550'; g.fillRect(-600, 1060, 2280, 1400);   // the street
  g.fillStyle = '#3d4a5e'; g.fillRect(-600, 1040, 2280, 40);
  for (let i = -4; i < 12; i++) g.fillRect(i * 200 + 40, 1260, 110, 14);
  const HS = [[-330, 300, '#8fae8a'], [10, 300, '#d8c27a'], [370, 340, '#a6c7a0'], [760, 300, '#c9b36f'], [1100, 300, '#86a8a0']];
  for (const [x, w, c] of HS) {
    const top = 1040 - w * .95;
    box(x, top, w, w * .95, 60, c);
    g.fillStyle = '#9a3240'; g.beginPath(); g.moveTo(x - 20, top + 4); g.lineTo(x + w / 2, top - w * .42); g.lineTo(x + w + 20, top + 4); g.fill();
    g.fillStyle = '#7a2530'; g.beginPath(); g.moveTo(x + w + 20, top + 4); g.lineTo(x + w / 2, top - w * .42); g.lineTo(x + w / 2 + 40, top - w * .42 - 26); g.lineTo(x + w + 60, top - 22); g.fill();
    rr(x + w * .14, top + w * .2, w * .26, w * .24, 4, '#ffd877'); rr(x + w * .6, top + w * .2, w * .26, w * .24, 4, '#ffd877');
    rr(x + w * .4, top + w * .58, w * .2, w * .37, 4, '#5a3a2a');
  }
  for (const [x, s] of [[-90, 1], [330, 1.1], [690, .9], [1060, 1]]) { box(x - 8 * s, 1040 - 70 * s, 16 * s, 70 * s, 8 * s, '#4a3424'); ell(x, 1040 - 110 * s, 60 * s, 64 * s, '#2f6a3a'); }
  for (const x of [-170, 250, 650, 1030]) { box(x - 6, 790, 12, 300, 8, '#2a2a30'); rr(x - 22, 770, 44, 26, 8, '#3a3a40'); }
  g.restore();
  const L = [];
  for (const [x, w] of HS) { const top = 1040 - w * .95; for (const f of [.27, .73]) { const [sx, sy] = toScr(x + w * f, top + w * .32, z, fx, fy); L.push([sx, sy, 120 * z, 'rgba(255,200,110,A)', .55]); } }
  for (const x of [-170, 250, 650, 1030]) { const [sx, sy] = toScr(x, 790, z, fx, fy); L.push([sx, sy, 200 * z, 'rgba(255,240,200,A)', .7]); }
  night(L, '#8090c8');
  for (const x of [-170, 250, 650, 1030]) { const [sx, sy] = toScr(x, 784, z, fx, fy); ell(sx, sy, 20 * z, 20 * z, '#fffbe8'); }
  for (let i = 0; i < 60; i++) { const [sx, sy] = toScr(hash(i) * 1500 - 210, hash(i + 60) * 700 - 200, z, fx, fy); const a = .4 + .6 * Math.abs(Math.sin(t * 2 + i)); g.fillStyle = `rgba(255,255,255,${a})`; g.fillRect(sx, sy, 4, 4); }
  const [mx, my] = toScr(820, 120, z, fx, fy); g.save(); g.globalCompositeOperation = 'screen'; glow(mx, my, 160 * z, 'rgba(220,230,255,A)', .4); g.restore(); ell(mx, my, 60 * z, 60 * z, '#f2f0e6');
}
// sitting on the bed: lit = face lit by the phone (night); arms: hold | shrug
function bedScene(t, n, o) {
  const k = K(t, n), z = lerp(o.z0 || 1, o.z1 || 1.06, eo(k)), fx = 560, fy = 960;
  g.save(); view(z, fx, fy);
  roomBg(); poster(560, 250, 300, 380);
  box(-80, 1250, 1400, 800, 220, '#4b5aa8'); box(-80, 1200, 1400, 60, 220, '#e6e3ee');   // the bed
  box(130, 1060, 320, 150, 120, '#e8e4ee');   // pillow
  const cx = 600, sy = 920, s = 210;
  box(cx - s * .7, 1250, s * 1.4, s * .5, s * .9, '#4a4f63');   // lap
  if (o.arms === 'shrug') { limb(cx - s * .8, sy + s * .2, cx - s * 1.6, sy + s * .5, s * .4, ME.top); hand(cx - s * 1.65, sy + s * .5, s * .38); limb(cx + s * .8, sy + s * .2, cx + s * 1.6, sy + s * .5, s * .4, ME.top); hand(cx + s * 1.65, sy + s * .5, s * .38); }
  hoodie(cx - s * .8, sy, s * 1.6, s * 1.55, s * .5, ME.top);
  if (o.arms === 'hold') { limb(cx - s * .8, sy + s * .2, cx - s * 1.5, sy + s * 1.4, s * .4, ME.top); hand(cx - s * 1.5, sy + s * 1.45, s * .38); limb(cx + s * .7, sy + s * .3, cx + s * .1, sy + s * 1.05, s * .4, ME.top); phone(cx, sy + s * .85, s * .5, s * .9, -.05, null); hand(cx + s * .05, sy + s * 1.1, s * .36); }
  if (!o.lit) head(cx, sy - s * .62, s * 1.15, o.expr);
  g.restore();
  if (o.lit) {
    const [hx, hy] = toScr(cx, sy - s * .62, z, fx, fy), [px, py] = toScr(cx, sy + s * .85, z, fx, fy);
    night([[px, py, 380 * z, 'rgba(255,200,215,A)', .45]], '#6a78b8');
    g.save(); view(z, fx, fy); head(cx, sy - s * .62, s * 1.15, Object.assign({ skin: '#ffd9d6' }, o.expr)); g.restore();
    g.save(); g.globalCompositeOperation = 'screen'; glow(hx, hy + 40 * z, 300 * z, 'rgba(255,170,190,A)', .45); g.restore();
  }
}
function bedGlow(t) { bedScene(t, 'bedGlow', { lit: 1, arms: 'hold', expr: { eyes: 'happy', mouth: 'grin', blush: 1 } }); }
function bedOk(t) { bedScene(t, 'bedOk', { arms: 'shrug', expr: { eyes: 'dot', mouth: 'smile', blush: 1 }, z0: 1.02, z1: 1.08 }); }
function clock1(t) { clockShot(t, 'clock1', 11, 9); }
function clockX1(t) { clockShot(t, 'clockX1', 11, 9, { bg: ['#a5566c', '#6e3448'], x: ss(seg(t, 5.2, 5.36)), z0: 1.05, z1: 1.1 }); }
// a close face: bg colours, head size s at (cx, cy), lit = the phone's light colour, phone = the phone's back at the bottom
function closeFace(t, n, o) {
  const k = K(t, n), z = lerp(o.z0 ?? 1, o.z1 ?? 1.06, eo(k)), s = o.s || 560, cx = 540, cy = o.cy || 820;
  g.save(); view(z, 540, 960, o.rot || 0);
  fillAll(lin(0, 0, 0, H, o.bg || [WALL, WALL2]));
  if (o.poster) poster(780, 80, 300, 380);
  if (o.lit) { g.save(); g.globalCompositeOperation = 'screen'; glow(cx, cy, s * 1.2, o.lit.replace('rgb', 'rgba').replace(')', ',A)'), .4); g.restore(); }
  const top = o.lit ? shade(ME.top, -.25) : ME.top;
  hoodie(cx - s * .95, cy + s * .56, s * 1.9, s * 1.5, s * .45, top);
  head(cx, cy, s, Object.assign({ skin: o.lit ? hex(o.lit) : ME.skin }, o.expr));
  if (o.phone) { phone(cx + (o.phoneX || 0), cy + s * 1.15, s * .34, s * .62, o.phoneRot || 0, null); hand(cx + (o.phoneX || 0), cy + s * 1.38, s * .2); }
  g.restore();
  if (o.lit) { g.save(); g.globalCompositeOperation = 'screen'; glow(540, cy + s * .3, s * .9, o.lit.replace('rgb', 'rgba').replace(')', ',A)'), .3); g.restore(); }
}
function face1(t) { closeFace(t, 'face1', { s: 520, cy: 860, poster: 1, z0: 1, z1: 1.1, expr: { eyes: 'dot', mouth: 'flat', blush: 1, brows: t > 6.4 ? .6 : 0 } }); }
function room1(t) {
  const k = K(t, 'room1'); g.save(); view(lerp(1, 1.06, eo(k)), 540, 1000); room1Set(t, 11, 10);
  person(560, 1640, 120, 'stretch', { eyes: 'dot', mouth: 'smile', blush: 1, look: [0, -.4] }); g.restore();
}
function glow2(t) { closeFace(t, 'glow2', { s: 600, cy: 820, bg: ['#262c48', '#151a30'], lit: 'rgb(255,246,236)', phone: 1, z0: 1, z1: 1.08, expr: { eyes: 'oval', mouth: 'smile', look: [0, .8] } }); }
function huss(t) {
  let i = 0; for (let j = 0; j < HUSS.length; j++) if (t >= HUSS[j]) i = j;
  const L = ['rgb(255,190,214)', 'rgb(255,234,150)', 'rgb(255,200,220)', 'rgb(255,238,160)'][i % 4];
  const B = [['#2a6a8a', '#16384a'], ['#3e7a4a', '#1f4228'], ['#2a6a8a', '#16384a'], ['#35806a', '#1a4236']][i % 4];
  const E = i % 2 ? { eyes: 'oval', mouth: 'smile', look: [0, .6] } : { eyes: 'happy', mouth: 'grin', blush: 1 };
  closeFace(t, 'huss', { s: 640 + (i % 2) * 30, cy: 820 - Math.abs(Math.sin(t * 16)) * 14, bg: B, lit: L, phone: 1, z0: 1.04, z1: 1.04, rot: [-.04, .03][i % 2], expr: E });
}
function reelScr(t) {
  fillAll(lin(0, 0, 0, H, ['#262833', '#17181f'])); g.save(); g.translate(540, 960); g.rotate(-.015); g.translate(-540, -960);
  rr(70, 110, 940, 1720, 80, '#0e0f13'); g.beginPath(); g.roundRect(100, 140, 880, 1660, 58); g.clip();
  g.fillStyle = lin(0, 140, 0, 1800, ['#ffc4ee', '#e58ad6']); g.fillRect(100, 140, 880, 1660);
  txt('Reels', 150, 220, '800 44px Figtree', '#fff');
  laughEmoji(540, 820 + Math.sin(t * 9) * 12, 230, Math.sin(t * 7) * .08);
  for (let i = 0; i < 3; i++) { g.beginPath(); g.arc(900, 1180 + i * 120, 34, 0, 7); g.strokeStyle = '#fff'; g.lineWidth = 6; g.stroke(); }
  rr(150, 1580, 420, 26, 13, 'rgba(255,255,255,.9)'); rr(150, 1630, 300, 22, 11, 'rgba(255,255,255,.7)');
  g.restore();
}
function lookUp(t) { closeFace(t, 'lookUp', { s: 560, cy: 840, bg: ['#3a3550', '#201c30'], lit: 'rgb(255,214,222)', phone: 1, phoneX: 120, phoneRot: .15, z0: 1, z1: 1.05, expr: { eyes: 'oval', mouth: 'o', blush: 1, look: [0, -.6] } }); }
function clock2(t) { clockShot(t, 'clock2', 11, 22, { x: ss(seg(t, 15.93, 16.08)) }); }
function clock3(t) { clockShot(t, 'clock3', 11, 30, { ring: '#8DB83A', glowc: 'rgba(150,220,90,A)', z0: 1, z1: 1.16 }); }
function stand(t) {
  const k = K(t, 'stand'); g.save(); view(lerp(1.08, 1.14, eo(k)), 540, 1000); room1Set(t, 11, 30);
  person(560, 1640, 120, 'up', { eyes: 'oval', mouth: 'grin', blush: 1 }); g.restore();
}
function wc(t) {
  const k = K(t, 'wc'); g.save(); view(lerp(1, 1.12, eo(k)), 540, 1000);
  fillAll(lin(0, 0, 0, H, ['#6a6d78', '#4f525c'])); g.fillStyle = '#d8d4ca'; g.fillRect(-500, 1060, 2080, 400); ln([-500, 1060, 1580, 1060], 10, '#b9b4a8');
  for (let i = 0; i < 14; i++) g.fillRect(-500 + i * 160, 1060, 6, 400);
  for (let r = 0; r < 8; r++) for (let c = -4; c < 12; c++) { const y0 = 1460 + r * 70 * (1 + r * .22), h = 70 * (1 + r * .22), w = 150 * (1 + r * .22); g.fillStyle = (r + c) % 2 ? '#2f3036' : '#8c8b90'; g.fillRect(540 + (c - 4) * w + (r % 2 ? 0 : 0), y0, w, h); }
  rr(310, 540, 460, 920, 6, '#eceae4');   // door frame
  rr(330, 560, 420, 900, 4, '#111215');
  const inside = t >= 20.98 && t < 21.6, closed = t >= 21.6 && t < 22.4, back = t >= 22.4;
  if (!closed) { g.fillStyle = '#5a3c28'; g.beginPath(); g.moveTo(330, 560); g.lineTo(250, 520); g.lineTo(250, 1500); g.lineTo(330, 1460); g.fill(); }
  else { rr(330, 560, 420, 900, 4, '#6b4a32'); rr(380, 620, 320, 340, 6, '#5a3c28'); rr(380, 1020, 320, 380, 6, '#5a3c28'); ell(700, 1020, 14, 14, '#d9c27a'); }
  if (inside) { const p = ss(seg(t, 20.98, 21.55)); g.save(); g.translate(540, 1460); g.scale(lerp(1, .78, p), lerp(1, .78, p)); g.translate(-540, -1460); box(470, 1240, 140, 220, 30, '#4a4f63'); hoodie(440, 1080, 200, 180, 50, ME.top); headBack(540, 1000, 150); g.restore(); }
  if (back) person(540, 1460, 95, 'down', { eyes: 'dot', mouth: 'smile', blush: 1 });
  rr(470, 460, 140, 60, 8, '#3a8ad8'); txt('WC', 540, 491, '800 38px Figtree', '#fff', 'center');
  for (const x of [120, 960]) { rr(x - 30, 480, 60, 40, 8, '#f4efe0'); }
  g.restore();
  g.save(); g.globalCompositeOperation = 'screen'; glow(120, 460, 260, 'rgba(255,240,210,A)', .3); glow(960, 460, 260, 'rgba(255,240,210,A)', .3); g.restore();
}
function clock4(t) { clockShot(t, 'clock4', 11, 34, { x: ss(seg(t, 23.5, 23.65)) }); }
function bro(t) { closeFace(t, 'bro', { s: 1250, cy: 1060, bg: ['#5a4334', '#3a2a22'], z0: 1, z1: 1.04, expr: { eyes: 'round', mouth: 'open', blush: 1, brows: 1.2 } }); }
function desk1(t) {
  const k = K(t, 'desk1'), z = lerp(1, 1.08, eo(k));
  g.save(); view(z, 600, 900);
  roomBg(); windowNight(-40, 420, 280, 380); curtain(260, 400, 70, 460);
  clock(760, 520, 200, 11, 45, { sec: secAt(t) });
  box(560, 1160, 700, 40, 200, '#8a6244'); box(600, 1200, 40, 500, 20, '#6a4a34');
  box(620, 1120, 260, 40, 130, '#f2efe8'); ln([660, 1110, 840, 1110], 6, 'rgba(60,80,140,.4)'); box(700, 1100, 110, 12, 10, '#e0262b');
  ln([960, 1150, 990, 930, 920, 860], 12, '#7f8a8c'); g.fillStyle = '#b8b45c'; g.beginPath(); g.moveTo(860, 900); g.lineTo(960, 780); g.lineTo(1040, 840); g.lineTo(950, 940); g.fill(); ell(960, 1156, 50, 14, '#5f6668');
  hoodie(80, 1200, 560, 760, 120, ME.top); limb(560, 1290, 680, 1150, 120, ME.top);
  headBack(330, 1040, 360);
  g.restore();
  g.save(); g.globalCompositeOperation = 'screen'; const [lx, ly] = toScr(900, 960, z, 600, 900); glow(lx, ly, 420, 'rgba(255,230,170,A)', .35); g.restore();
}
function kitchenBg() {
  fillAll('#e9efe4'); g.strokeStyle = 'rgba(120,150,120,.35)'; g.lineWidth = 4;
  for (let x = -40; x < 1120; x += 120) { g.beginPath(); g.moveTo(x, 300); g.lineTo(x, 1400); g.stroke(); }
  for (let y = 300; y < 1400; y += 120) { g.beginPath(); g.moveTo(-40, y); g.lineTo(1120, y); g.stroke(); }
  box(-40, 180, 1160, 30, 60, '#c9a878'); const jc = ['#e0a040', '#b8c870', '#e07070', '#f0e0b0', '#90b0d0', '#d0a0d0', '#a0d0a0'];
  for (let i = 0; i < 9; i++) box(30 + i * 118, 80, 70, 100, 30, jc[i % 7]);
  g.fillStyle = 'rgba(255,255,255,.4)'; g.fillRect(-40, 0, 1160, 80);
}
function counter() { box(-80, 1330, 1240, 700, 120, '#f6f4ef'); box(-80, 1310, 1240, 30, 120, '#ffffff'); }
function kitchen1(t) {
  const k = K(t, 'kitchen1'); g.save(); view(lerp(1, 1.05, eo(k)), 540, 1180); kitchenBg();
  hoodie(540 - 260, 1050, 520, 420, 120, ME.top); head(540, 880, 330, { eyes: 'half', mouth: 'flat' }); counter(); g.restore();
}
function noodles(cx, cy, r, t, lift) {
  ell(cx, cy + r * .1, r * 1.05, r * .38, 'rgba(0,0,0,.25)');
  g.fillStyle = '#C8402F'; g.beginPath(); g.moveTo(cx - r, cy - r * .2); g.quadraticCurveTo(cx - r * .9, cy + r * .55, cx, cy + r * .58); g.quadraticCurveTo(cx + r * .9, cy + r * .55, cx + r, cy - r * .2); g.fill();
  ell(cx, cy - r * .2, r, r * .3, '#e0e0d8'); ell(cx, cy - r * .2, r * .9, r * .25, '#E8B94A');
  for (let i = 0; i < 22; i++) { const a = hash(i) * 6.28, rr_ = hash(i + 9) * r * .8; g.beginPath(); g.ellipse(cx + Math.cos(a) * rr_ * .9, cy - r * .2 + Math.sin(a) * rr_ * .22, r * .22, r * .05, a, 0, 7); g.strokeStyle = i % 3 ? '#F6D36A' : '#d9a23a'; g.lineWidth = r * .03; g.stroke(); }
  for (let i = 0; i < 6; i++) ell(cx - r * .5 + hash(i + 30) * r, cy - r * .22 + (hash(i + 40) - .5) * r * .3, r * .04, r * .025, '#5cae4a');
  if (lift) { const ly = cy - r * .2 - lift * r * .7; for (let i = 0; i < 6; i++) ln([cx + r * .1 + i * r * .03, cy - r * .2, cx + r * .12 + Math.sin(i + t * 4) * r * .04, ly], r * .025, '#F2CB5A'); ln([cx + r * .18, ly - r * .05, cx + r * .5, ly - r * .9], r * .05, '#e8e8e8'); }
  g.save(); g.globalAlpha = .35; for (let i = 0; i < 3; i++) { const x = cx - r * .3 + i * r * .3, w = Math.sin(t * 3 + i) * r * .08; ln([x, cy - r * .45, x + w, cy - r * .75, x - w, cy - r * 1.05], r * .03, '#fff'); } g.restore();
}
function bowl(t) {
  const k = K(t, 'bowl'); g.save(); view(lerp(1, 1.06, eo(k)), 540, 1000); kitchenBg(); g.fillStyle = 'rgba(0,0,0,.12)'; g.fillRect(-100, -100, 1300, 2200);
  hoodie(540 - 420, 260, 840, 700, 160, ME.top); box(540 - 240, -120, 480, 330, 160, ME.skin);
  counter(); noodles(540, 1180, 430, t, ss(seg(t, 30.1, 30.7))); g.restore();
  g.save(); g.globalCompositeOperation = 'screen'; glow(540, 1150, 560, 'rgba(255,220,150,A)', .25); g.restore();
}
function kitchen2(t) {
  const k = K(t, 'kitchen2'); g.save(); view(lerp(1.02, 1.07, eo(k)), 540, 1200); kitchenBg();
  hoodie(540 - 260, 1050, 520, 420, 120, ME.top); head(540, 880, 330, { eyes: 'happy', mouth: 'smile', blush: 1 }); counter();
  g.fillStyle = '#C8402F'; g.beginPath(); g.moveTo(400, 1320); g.quadraticCurveTo(420, 1420, 540, 1420); g.quadraticCurveTo(660, 1420, 680, 1320); g.fill(); ell(540, 1320, 140, 36, '#a8301f'); ell(540, 1320, 126, 28, '#e8c46a');
  g.restore();
}
function clock5(t) { clockShot(t, 'clock5', 11, 58, { x: ss(seg(t, 32.9, 33.05)), z0: 1, z1: 1.04 }); }
function clock6(t) {
  const mm = lerp(59, 60, ss(seg(t, 34.5, 34.84))), ok = t >= 34.84;
  clockShot(t, 'clock6', mm >= 60 ? 12 : 11, mm >= 60 ? 0 : mm, { ring: ok ? '#8DB83A' : '#E8922E', glowc: ok ? 'rgba(150,220,90,A)' : null, z0: .92, z1: 1.18 });
}
// at his desk, seen from the front: arms = desk | up; expr; lean (0..1 over the book)
function deskFront(t, n, o) {
  const k = K(t, n), z = lerp(o.z0 ?? 1, o.z1 ?? 1.06, eo(k)), s = o.s || 330, cx = 540, sy = o.sy || 1040;
  g.save(); view(z, 540, 1000);
  fillAll(lin(0, 0, 0, H, ['#3d3a48', '#262330'])); box(-60, 380, 420, 600, 40, '#2c2a36'); box(780, 520, 400, 420, 40, '#2c2a36');
  const sh = [[cx - s * .78, sy + s * .25], [cx + s * .78, sy + s * .25]];
  if (o.arms === 'up') { for (const [i, sg] of [[0, -1], [1, 1]]) { const to = [cx + sg * s * 1.2, sy - s * 1.2]; limb(sh[i][0], sh[i][1], to[0], to[1], s * .42, ME.top); hand(to[0], to[1], s * .4); } }
  hoodie(cx - s * .85, sy, s * 1.7, s * 1.6, s * .45, ME.top);
  const tilt = o.tilt || 0; g.save(); g.translate(cx, sy - s * .62 + (o.drop || 0)); g.rotate(tilt); head(0, 0, s * 1.15, o.expr); g.restore();
  box(-100, 1420, 1280, 700, 140, '#8a6244');   // desk
  if (o.book) { box(200, 1380, 680, 60, 160, '#f4f1ea', .3, .6); ln([540, 1380, 540, 1440], 6, '#cfc9bd'); for (let i = 0; i < 4; i++) { ln([250 + i * 8, 1340 - i * 22, 500, 1340 - i * 22], 6, 'rgba(70,80,120,.45)'); ln([590, 1340 - i * 22, 830 - i * 8, 1340 - i * 22], 6, 'rgba(70,80,120,.45)'); } }
  if (o.arms !== 'up') { for (const [i, sg] of [[0, -1], [1, 1]]) { const to = [cx + sg * s * .55, 1440]; limb(sh[i][0], sh[i][1], to[0], to[1], s * .42, ME.top); hand(to[0], to[1], s * .4); } if (o.pen) ln([cx + s * .55, 1420, cx + s * .8, 1330], 14, '#2b55c0'); }
  g.restore();
  if (o.lamp) { g.save(); g.globalCompositeOperation = 'screen'; glow(540, 900, 700, 'rgba(255,225,180,A)', .22); g.restore(); }
}
function desk2(t) { deskFront(t, 'desk2', { expr: { eyes: 'oval', mouth: 'grin', blush: 1 }, lamp: 1, book: 1 }); }
function newMe(t) { deskFront(t, 'newMe', { arms: 'up', expr: { eyes: 'happy', mouth: 'grin', blush: 1 }, lamp: 1, book: 1, z0: 1.04, z1: 1.08 }); }
function book(t) {
  const sleepy = seg(t, 39.2, 40.4), e = t < 39.3 ? 'dot' : t < 40.0 ? 'half' : 'closed';
  deskFront(t, 'book', { s: 380, sy: 1080, expr: { eyes: e, mouth: t < 39.3 ? 'smile' : 'flat', blush: 1 }, book: 1, pen: 1, lamp: 1, z0: 1.12, z1: 1.2, drop: ss(sleepy) * 60, tilt: ss(sleepy) * .12 });
}
function asleep(t) {
  g.save(); view(1.15, 540, 1050);
  fillAll(lin(0, 0, 0, H, ['#3d3a48', '#262330']));
  hoodie(540 - 300, 1120, 600, 520, 140, ME.top);
  box(-100, 1420, 1280, 700, 140, '#8a6244'); box(160, 1380, 760, 60, 160, '#f4f1ea', .3, .6);
  limb(160, 1300, 420, 1360, 140, ME.top); limb(920, 1300, 660, 1360, 140, ME.top);
  g.save(); g.translate(560, 1250); g.rotate(-1.35); head(0, 0, 380, { eyes: 'closed', mouth: 'flat', blush: 1 }); g.restore();
  g.restore();
}
function wake(t) {
  deskFront(t, 'wake', { s: 400, sy: 1060, expr: { eyes: 'oval', mouth: 'o', blush: 1, brows: .4 }, book: 1, z0: 1.18, z1: 1.24 });
  g.save(); g.globalCompositeOperation = 'screen'; g.fillStyle = 'rgba(120,120,110,.18)'; g.fillRect(0, 0, W, H); g.restore();
}
function alarm(t) {
  const sh = Math.sin(t * 70) * .05;
  fillAll(lin(0, 0, 0, H, ['#5e6276', '#454a5c'])); box(-100, 1250, 1300, 800, 140, '#8a6244');
  g.save(); g.translate(540, 980); g.rotate(sh);
  for (const s of [-1, 1]) { ell(s * 230, -300, 130, 110, '#B8222A', s * .5); ell(s * 230 - 30 * s, -330, 60, 40, '#e04a50', s * .5); }
  ln([-200, 280, -260, 360], 30, '#8a1a20'); ln([200, 280, 260, 360], 30, '#8a1a20');
  ell(0, 0, 360, 360, '#B8222A'); ell(-60, -80, 260, 240, 'rgba(255,255,255,.12)');
  clock(0, 0, 300, 9, 50, { sec: (t * 6) % 60, ring: '#c8282e' });
  g.restore();
  for (const s of [-1, 1]) for (let i = 0; i < 3; i++) { const a = -.7 + i * .35; ln([540 + s * (460 + i * 4) * Math.cos(a), 600 + 460 * Math.sin(a), 540 + s * 540 * Math.cos(a), 600 + 540 * Math.sin(a)], 12, 'rgba(255,240,200,.85)'); }
}
function panic(t) {
  const k = K(t, 'panic'), j = Math.sin(t * 40) * 4;
  g.save(); view(lerp(1.12, 1.18, eo(k)), 540, 1100); g.translate(j, 0); room1Set(t, 9, 51, 1);
  person(540, 1640, 125, 'head', { eyes: 'oval', mouth: 'open', blush: 1, brows: 1.1 }); g.restore();
  g.save(); g.globalCompositeOperation = 'screen'; glow(200, 700, 500, 'rgba(255,255,240,A)', .25); g.restore();
}
function desksRows(rows, fy) {
  const cols = ['#2f4a8a', '#3d3d48', '#8a3a3a', '#2E8A8F', '#c06a2a', '#5a6d8a'];
  for (let r = 0; r < rows; r++) {
    const s = .45 + r * .2, y = fy + r * 200 * (1 + r * .2);
    for (let c = -3; c <= 3; c++) {
      const x = 540 + c * 300 * s + (r % 2) * 40 * s, i = r * 9 + c + 30;
      box(x - 70 * s, y - 190 * s, 140 * s, 120 * s, 40 * s, cols[i % 6]); head(x, y - 240 * s, 80 * s, { who: { skin: i % 3 ? '#E3B08A' : '#B98259', hair: i % 2 ? '#3a2a22' : '#7A5236', top: '#000' }, eyes: 'dot', look: [0, 1], mouth: 'flat' });
      box(x - 120 * s, y - 70 * s, 240 * s, 30 * s, 90 * s, '#8B5E3C'); box(x - 60 * s, y - 72 * s, 90 * s, 4 * s, 40 * s, '#f4f4f0'); box(x - 100 * s, y - 40 * s, 14 * s, 110 * s, 10 * s, '#555');
    }
  }
}
function hall(t) {
  g.save(); view(lerp(1, 1.08, eo(K(t, 'hall'))), 540, 900);
  fillAll(lin(0, 0, 0, H, ['#c9cdd2', '#a9aeb5'])); for (let i = 0; i < 3; i++) rr(140 + i * 300, 120, 220, 26, 8, '#ffffff');
  rr(330, 300, 520, 260, 8, '#2F6E4A'); rr(320, 290, 540, 12, 4, '#8b6a4a'); txt('EXAM', 590, 400, '400 60px Lilita', 'rgba(255,255,255,.85)', 'center');
  clock(960, 360, 60, 11, 0, { sec: secAt(t) });
  g.fillStyle = '#9a9aa0'; g.fillRect(-200, 760, 1480, 1500);
  desksRows(5, 860);
  g.restore();
}
function teacher(t) {
  g.save(); view(lerp(1, 1.05, eo(K(t, 'teacher'))), 540, 1000);
  fillAll(lin(0, 0, 0, H, ['#b9a888', '#9a8a6e']));
  rr(100, 280, 880, 860, 10, '#8b6a4a'); rr(130, 310, 820, 800, 6, '#2F6E4A');
  txt('EXAM', 540, 520, '400 150px Lilita', 'rgba(255,255,255,.9)', 'center', 1, 6);
  rr(370, 740, 340, 70, 8, '#f4efe2'); txt('NO TALKING!', 540, 777, '800 40px Figtree', '#2b2b2b', 'center');
  hoodie(540 - 300, 1380, 600, 600, 120, TCH.top);
  const s = 380; box(540 - s * .3, 1440, s * .6, 60, 30, TCH.skin); box(540 - s / 2, 1120, s, s, s * .42, TCH.hair); box(540 - s * .53, 1120 - s * .14, s * 1.06, s * .2, s * .44, shade(TCH.hair, -.1));
  rr(380, 1500, 320, 40, 6, '#e9e6de');
  g.restore();
}
function panic2(t) {
  const k = K(t, 'panic2'), j = Math.sin(t * 34) * 5;
  g.save(); view(lerp(1, 1.06, eo(k)), 540, 960); g.translate(j, 0);
  fillAll(lin(0, 0, 0, H, ['#8d929c', '#6c7280'])); for (let i = 0; i < 3; i++) box(-40 + i * 420, 1000, 260, 120, 60, ['#3a6ab0', '#b84a4a', '#3a6ab0'][i]);
  hoodie(540 - 500, 1220, 1000, 900, 180, ME.top); limb(70, 1330, -10, 1600, 200, ME.top); limb(1010, 1330, 1090, 1600, 200, ME.top);
  head(540, 860, 640, { eyes: 'oval', mouth: 'open', blush: 1, brows: 1.2 });
  g.restore();
}
function lookClock(t) {
  closeFace(t, 'lookClock', { s: 600, cy: 900, bg: ['#7c818c', '#5a5f6a'], z0: 1.05, z1: 1.12, expr: { eyes: 'oval', mouth: 'o', blush: 1, look: [.8, -1] }, rot: .04 });
}
function clock7(t) { clockShot(t, 'clock7', 11, 9, { bg: ['#f2eee6', '#d6d0c4'], z0: .62, z1: 1.0, face: '#f2f2f2' }); }
function brain(t) {
  const k = eio(K(t, 'brain'));
  closeFace(t, 'brain', { s: lerp(640, 1000, k), cy: lerp(900, 960, k), bg: ['#6d717b', '#50545e'], z0: 1, z1: 1, expr: { eyes: 'tiny', mouth: 'flat', bags: 1 } });
}
function lockShot(t) {
  fillAll(lin(0, 0, 0, H, ['#7c818c', '#5a5f6a']));
  box(-80, 1200, 1300, 900, 120, '#8a6244'); box(240, 1150, 600, 40, 160, '#f4f1ea', .3, .6);
  const k = ss(seg(t, LOCK, LOCK + .25));
  g.save(); g.translate(560, 860); g.rotate(-.1);
  rr(-200, -360, 400, 720, 54, '#14161f');
  const scr = k > 0 ? `rgb(${Math.round(lerp(255, 34, k))},${Math.round(lerp(170, 8, k))},${Math.round(lerp(230, 10, k))})` : '#ffaee6';
  rr(-180, -340, 360, 680, 40, scr);
  if (k < 1) { g.save(); g.globalAlpha = 1 - k; laughEmoji(0, -40, 110); g.restore(); }
  if (k > 0) { g.save(); g.globalCompositeOperation = 'screen'; glow(0, 0, 360, 'rgba(196,25,25,A)', .55 * k); g.restore(); g.save(); g.globalAlpha = k; g.shadowColor = 'rgba(196,25,25,1)'; g.shadowBlur = 30; rr(-62, -10, 124, 100, 16, RED); g.beginPath(); g.arc(0, -10, 42, Math.PI, 0); g.strokeStyle = RED; g.lineWidth = 20; g.stroke(); g.restore(); }
  g.restore();
  hand(330, 1000, 150); limb(80, 1560, 340, 1080, 170, ME.top);
}

const SHOT = { town, bedGlow, clock1, clockX1, face1, room1, glow2, huss, reelScr, lookUp, clock2, bedOk, clock3, stand, wc, clock4, bro, desk1,
  kitchen1, bowl, kitchen2, clock5, clock6, desk2, newMe, book, asleep, wake, alarm, panic, hall, teacher, panic2, lookClock, clock7, brain, lockShot };

// one word at a time, as in the reel: chunky capitals, yellow / green / red / purple as the reel colours them
const COL = { y: '#FFD02A', g: '#5BE36B', r: '#FF4040', p: '#C69BFF' };
function caption(t) {
  let w = null; for (let i = 0; i < WORDS.length; i++) { const nx = WORDS[i + 1] ? WORDS[i + 1][0] : 1e9; if (t >= WORDS[i][0] - .02 && t < Math.min(nx, WORDS[i][1] + .45)) { w = WORDS[i]; break; } }
  if (!w) return;
  const s = w[2].toUpperCase().replace(/[,]/g, ''), p = eo(seg(t, w[0] - .02, w[0] + .1)), sc = lerp(.82, 1, p);
  g.save(); g.translate(540, 1330); g.scale(sc, sc); g.font = '400 112px Lilita'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.letterSpacing = '2px';
  g.lineWidth = 22; g.strokeStyle = '#2a1608'; g.strokeText(s, 0, 6); g.lineWidth = 16; g.strokeText(s, 0, 0); g.fillStyle = COL[w[3]]; g.fillText(s, 0, 0); g.restore();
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
  const s = SH.find(s => t >= s[1] && t < s[2]) || SH[SH.length - 1];
  g.save(); SHOT[s[0]](t); g.restore();
  g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; noGlow();
  if (!NOCAP) caption(t);
  g.save(); g.shadowColor = 'rgba(0,0,0,.6)'; g.shadowBlur = 8; txt('welock.in', 64, 236, 'italic 400 40px Crimson', 'rgba(255,255,255,.7)'); g.restore();
};
window.TEXTS = t => {
  // the captions are the voice's (one word at a time): readcheck.mjs is told only the call to action
  const out = [];
  if (t >= T.logo + .2) out.push({ id: 'cta', text: CTA, x0: 100, y0: CTA_Y - 70, x1: 980, y1: CTA_Y + 20 });
  return out;
};
window.EV = ST.EVENTS.slice().sort((a, b) => a.t - b.t);

await Promise.all(['400 112px Lilita', '800 66px Figtree', '700 44px Figtree', 'italic 400 40px Crimson'].map(f => document.fonts.load(f)));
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
