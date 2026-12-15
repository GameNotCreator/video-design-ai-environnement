// video-126 « The end of scrolling » — page contract (render(t), DUR, READY, EV, TEXTS) for the lemo-opuscar render tools.
// Pure function of t, drawn in 2D. An original film on the idea of a talking-head post (DcZUP8RA67E): a student talks to
// the camera in the dark (« You have reached the end of scrolling. Forever. »); one swipe and the next video takes his
// place; « I lock it »: his phone comes up to the lens and locks (red padlock, the timer); iPhone, Mac, Windows; he taps,
// nothing; the light comes up behind him (« the real world »), « Peace out. », the WeLockIn end card.
// The timeline (line times, caption chunks, the mouth's loudness, events) comes from prep.py → data.json.
import { seg, ss, eo, eio, clamp, lerp, hash } from '/core/lib.js';

const W = 1080, H = 1920;
const cv = document.getElementById('c'); cv.width = W; cv.height = H;
cv.style.width = (innerWidth || W) + 'px'; cv.style.height = (innerHeight || H) + 'px';
const g = cv.getContext('2d');
const RED = '#C41919', CREAM = '#F5F0E8', LOGO_BG = '#F9EBDE', CTA = 'Download now';
const ME = { skin: '#E3B08A', hair: '#7A5236', top: '#26332e' };
let logo, badge, D, LN, CAPS, MOUTH, T = {}, EVT = {};
const noGlow = () => { g.shadowBlur = 0; g.shadowColor = 'rgba(0,0,0,0)'; g.shadowOffsetY = 0; };
function glow(x, y, r, col, a) { const gr = g.createRadialGradient(x, y, 1, x, y, r); gr.addColorStop(0, col.replace('A', a)); gr.addColorStop(1, col.replace('A', 0)); g.fillStyle = gr; g.fillRect(x - r, y - r, 2 * r, 2 * r); }
function lin(x0, y0, x1, y1, st) { const gr = g.createLinearGradient(x0, y0, x1, y1); st.forEach((c, i) => gr.addColorStop(i / (st.length - 1), c)); return gr; }
function rr(x, y, w, h, r, f) { g.beginPath(); g.roundRect(x, y, w, h, r); g.fillStyle = f; g.fill(); }
function ell(x, y, rx, ry, f, rot = 0) { g.beginPath(); g.ellipse(x, y, Math.max(.01, rx), Math.max(.01, ry), rot, 0, Math.PI * 2); g.fillStyle = f; g.fill(); }
function ln(p, w, c, cap = 'round') { g.beginPath(); g.moveTo(p[0], p[1]); for (let i = 2; i < p.length; i += 2) g.lineTo(p[i], p[i + 1]); g.strokeStyle = c; g.lineWidth = w; g.lineCap = cap; g.lineJoin = 'round'; g.stroke(); }
function txt(s, x, y, font, col, align = 'left', a = 1, ls = 0) { g.save(); g.globalAlpha *= a; g.font = font; g.fillStyle = col; g.textAlign = align; g.textBaseline = 'middle'; g.letterSpacing = ls + 'px'; g.fillText(s, x, y); g.restore(); }
function shade(hex, k) { const n = parseInt(hex.slice(1), 16), c = [n >> 16, (n >> 8) & 255, n & 255].map(v => Math.round(k > 0 ? v + (255 - v) * k : v * (1 + k))); return `rgb(${c[0]},${c[1]},${c[2]})`; }
function fillAll(f) { g.fillStyle = f; g.fillRect(-3000, -3000, 7080, 7920); }
function box(x, y, w, h, d, col, ax = .55, ay = .45) {
  const dx = d * ax, dy = d * ay, sx = dx >= 0 ? x + w : x;
  g.beginPath(); g.moveTo(sx, y); g.lineTo(sx + dx, y - dy); g.lineTo(sx + dx, y + h - dy); g.lineTo(sx, y + h); g.closePath(); g.fillStyle = shade(col, -.3); g.fill();
  g.beginPath(); g.moveTo(x, y); g.lineTo(x + dx, y - dy); g.lineTo(x + w + dx, y - dy); g.lineTo(x + w, y); g.closePath(); g.fillStyle = shade(col, .16); g.fill();
  g.fillStyle = col; g.fillRect(x, y, w, h);
}
function limb(x0, y0, x1, y1, w, col) { ln([x0, y0, x1, y1], w, shade(col, -.12), 'square'); ln([x0 - w * .12, y0 - w * .12, x1 - w * .12, y1 - w * .12], w * .7, col, 'square'); }
function hand(x, y, s, skin = ME.skin) { box(x - s / 2, y - s / 2, s, s, s * .4, skin); }
const mouthAt = t => { const i = clamp(t * 30, 0, MOUTH.length - 1), a = MOUTH[Math.floor(i)] || 0, b = MOUTH[Math.ceil(i)] || 0; return lerp(a, b, i % 1); };
const lineAt = t => { let k = -1; for (let i = 0; i < LN.length; i++) if (t >= LN[i].t - .05) k = i; return k; };
const wordT = (id, w) => { const ws = D.words[id], st = x => x[0].toLowerCase().replace(/[^a-z']/g, ''); return (ws.find(x => st(x) === w) || ws.find(x => st(x).startsWith(w)))[1]; };

// ———————————————————— the cube head, talking ————————————————————
function head(cx, cy, s, o = {}) {
  const P = ME, d = s * .42, ax = o.ax ?? .45, skin = o.skin || P.skin;
  box(cx - s / 2, cy - s / 2, s, s, d, skin, ax);
  box(cx - s * .53, cy - s * .64, s * 1.06, s * .2, d * 1.04, P.hair, ax);
  for (const [bx, bw, bh] of [[-.3, .22, .12], [-.05, .26, .16], [.22, .2, .1]]) box(cx + bx * s, cy - s * (.64 + bh), s * bw, s * bh, d * .6, P.hair, ax);
  g.fillStyle = P.hair;
  for (const [bx, bh] of [[-.53, .22], [-.36, .28], [-.14, .18], [.08, .25], [.3, .17], [.44, .21]]) g.fillRect(cx + bx * s, cy - s * .5, s * .2, s * bh);
  g.save(); g.translate(cx, cy); g.scale(s, s);
  if (o.blush) { ell(-.3, .2, .1, .055, 'rgba(235,110,120,.45)'); ell(.3, .2, .1, .055, 'rgba(235,110,120,.45)'); }
  const ink = '#22160f', lk = o.look || [0, 0];
  for (const sx of [-1, 1]) {
    const ex = .19 * sx, ey = .05;
    if (o.blink || o.eyes === 'closed') { g.beginPath(); g.arc(ex, ey - .02, .06, Math.PI * .15, Math.PI * .85); g.strokeStyle = ink; g.lineWidth = .024; g.lineCap = 'round'; g.stroke(); }
    else if (o.eyes === 'happy') { g.beginPath(); g.arc(ex, ey + .04, .07, Math.PI * 1.15, Math.PI * 1.85); g.strokeStyle = ink; g.lineWidth = .028; g.lineCap = 'round'; g.stroke(); }
    else { ell(ex + lk[0] * .03, ey + lk[1] * .03, .045, .07, ink); ell(ex + lk[0] * .03 - .015, ey + lk[1] * .03 - .025, .015, .015, '#fff'); }
    if (o.brows != null) ln([ex - .07 * sx, -.12 - o.brows * .05, ex + .07 * sx, -.13 + o.brows * .03], .026, ink);
  }
  const my = .27, m = o.m || 0;
  if (m > .04) { ell(0, my + .01, .06 + .035 * m, .012 + .07 * m, '#4a1c18'); if (m > .45) ell(0, my + .01 + .05 * m, .04, .018 * m, '#e0706e'); }
  else { g.beginPath(); g.arc(0, my - .07, .085, Math.PI * (.2 + (o.smile ? 0 : .08)), Math.PI * (.8 - (o.smile ? 0 : .08))); g.strokeStyle = '#4a2018'; g.lineWidth = .024; g.lineCap = 'round'; g.stroke(); }
  g.restore();
}
// the dark tee, the clip-on mic, and the head; arms by pose
function speaker(t, o = {}) {
  const cx = 540, cy = 760, s = 470, li = lineAt(t);
  const nod = Math.sin(t * 1.3) * .025 + Math.sin(t * 2.9 + 1) * .012 + (o.shake ? Math.sin(t * 9) * .06 * o.shake : 0);
  // the torso
  box(cx - s * .98, cy + s * .58, s * 1.96, s * 1.9, s * .4, ME.top, .45);
  g.fillStyle = shade(ME.top, -.25); g.beginPath(); g.moveTo(cx - s * .28, cy + s * .58); g.lineTo(cx, cy + s * .74); g.lineTo(cx + s * .28, cy + s * .58); g.fill();
  rr(cx - s * .14, cy + s * 1.02, s * .2, s * .14, 8, '#121414'); ell(cx - s * .02, cy + s * 1.05, 5, 5, '#4a7aff');   // the mic
  if (o.arm) o.arm(cx, cy, s);
  // blinks: every 3–4 s, 0.12 s
  let blink = false; for (let k = 0; k < 20; k++) { const bt = k * 3.4 + hash(k) * 1.4 + .8; if (t >= bt && t < bt + .12) blink = true; }
  g.save(); g.translate(cx, cy); g.rotate(nod); head(0, 0, s, Object.assign({ m: mouthAt(t), blink, brows: 0 }, o.expr || {})); g.restore();
  if (o.front) o.front(cx, cy, s);
}
function darkBg(t, warm = 0) {
  fillAll('#050505'); const v = g.createRadialGradient(540, 820, 80, 540, 900, 1100); v.addColorStop(0, 'rgba(40,40,44,.55)'); v.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = v; g.fillRect(0, 0, W, H);
  if (warm > 0) {   // the real world: the light comes up behind him
    g.save(); g.globalAlpha = warm; g.fillStyle = lin(0, 0, 0, H, ['#3b5b8f', '#f1a964', '#ffd68a']); g.fillRect(0, 0, W, H);
    g.globalCompositeOperation = 'screen'; glow(540, 1250 - 300 * warm, 700, 'rgba(255,214,140,A)', .7); g.restore();
    g.save(); g.globalAlpha = warm; ell(540, 1260 - 380 * warm, 230, 230, '#ffe7b0'); g.restore();
    g.save(); g.globalAlpha = warm * .9; g.fillStyle = '#2f4a3a'; g.beginPath(); g.moveTo(0, 1500); g.quadraticCurveTo(300, 1380, 560, 1460); g.quadraticCurveTo(820, 1520, 1080, 1420); g.lineTo(1080, 1920); g.lineTo(0, 1920); g.fill(); g.restore();
  }
}
// the camera: a jump cut on each line (the edit of a talking-head video)
const ZL = { l01: 1, l02: 1.2, l03: 1, l04: 1.12, l05: 1, l08: 1.22, l09: 1, l10: 1.08, l11: 1, l15: 1.06, l16: 1, l17: .94, l18: .94 };
function cam(t) { const li = lineAt(t), id = li >= 0 ? LN[li].id : 'l01', z = ZL[id] ?? 1; return { z, drift: lerp(1, 1.03, seg(t, LN[Math.max(0, li)].t, LN[Math.max(0, li)].t + LN[Math.max(0, li)].d + .8)) }; }
function talk(t, o = {}) {
  const { z, drift } = cam(t), Z = z * drift, warm = o.warm || 0;
  darkBg(t, warm);
  g.save(); g.translate(540, 820 + (COVER ? 560 : 0)); g.scale(Z, Z); g.translate(-540, -820); speaker(t, o); g.restore();
}

// ———————————————————— the feed (the next video) ————————————————————
function face0(x, y, r) { const gr = g.createRadialGradient(x - r * .3, y - r * .3, r * .1, x, y, r); gr.addColorStop(0, '#ffe680'); gr.addColorStop(1, '#f5b818'); g.beginPath(); g.arc(x, y, r, 0, 7); g.fillStyle = gr; g.fill(); }
function laughEmoji(x, y, r, rot = 0) {
  g.save(); g.translate(x, y); g.rotate(rot); face0(0, 0, r);
  for (const s of [-1, 1]) { g.beginPath(); g.arc(.36 * r * s, -.18 * r, .2 * r, Math.PI * 1.15, Math.PI * 1.85); g.strokeStyle = '#5b3a10'; g.lineWidth = .09 * r; g.lineCap = 'round'; g.stroke(); ell(.72 * r * s, .02 * r, .16 * r, .26 * r, '#5fc3f0', s * .3); }
  g.beginPath(); g.moveTo(-.5 * r, .12 * r); g.lineTo(.5 * r, .12 * r); g.quadraticCurveTo(.5 * r, .72 * r, 0, .72 * r); g.quadraticCurveTo(-.5 * r, .72 * r, -.5 * r, .12 * r); g.fillStyle = '#6b2a12'; g.fill();
  ell(0, .5 * r, .28 * r, .16 * r, '#ef6a6a'); g.fillStyle = '#fff'; g.fillRect(-.42 * r, .14 * r, .84 * r, .1 * r); g.restore();
}
function catFace(x, y, r, t) {
  g.fillStyle = '#f0a650'; g.beginPath(); g.moveTo(x - r * .9, y - r * .3); g.lineTo(x - r * .7, y - r * 1.1); g.lineTo(x - r * .2, y - r * .75); g.fill();
  g.beginPath(); g.moveTo(x + r * .9, y - r * .3); g.lineTo(x + r * .7, y - r * 1.1); g.lineTo(x + r * .2, y - r * .75); g.fill();
  ell(x, y, r, r * .85, '#f4b25e'); const bl = (t % 2.4) < .12;
  for (const s of [-1, 1]) { if (bl) ln([x + s * r * .45 - r * .12, y - r * .1, x + s * r * .45 + r * .12, y - r * .1], r * .05, '#2a1a14'); else { ell(x + s * r * .4, y - r * .1, r * .14, r * .2, '#2a1a14'); ell(x + s * r * .36, y - r * .17, r * .05, r * .05, '#fff'); } }
  ell(x, y + r * .15, r * .08, r * .06, '#e07a8a'); ln([x - r * .15, y + r * .32, x, y + r * .24, x + r * .15, y + r * .32], r * .04, '#5a3020');
  for (const s of [-1, 1]) for (let i = 0; i < 3; i++) ln([x + s * r * .45, y + r * (.15 + i * .1), x + s * r * 1.15, y + r * (.05 + i * .15)], r * .02, '#fff8ea');
}
function feed(t, kind) {
  fillAll(kind ? lin(0, 0, 0, H, ['#9fe3d9', '#5cc4b8']) : lin(0, 0, 0, H, ['#ffc4ee', '#e58ad6']));
  if (kind) catFace(540, 860 + Math.sin(t * 3) * 10, 240, t); else laughEmoji(540, 860 + Math.sin(t * 9) * 12, 240, Math.sin(t * 7) * .08);
  for (let i = 0; i < 4; i++) { g.beginPath(); g.arc(960, 1060 + i * 130, 38, 0, 7); g.strokeStyle = '#fff'; g.lineWidth = 7; g.stroke(); }
  rr(80, 1560, 460, 30, 15, 'rgba(255,255,255,.92)'); rr(80, 1612, 340, 26, 13, 'rgba(255,255,255,.75)');
  rr(0, 1880, W, 6, 0, 'rgba(255,255,255,.35)'); rr(0, 1880, W * ((t * .17) % 1), 6, 0, '#fff');
}

// ———————————————————— the phone and the lock ————————————————————
const LOCKT = () => EVT.lock;
function lockScreen(t, w, h, k) {   // centred at 0,0 (already translated): the feed, then the lock
  const scr = k > 0 ? `rgb(${Math.round(lerp(255, 26, k))},${Math.round(lerp(170, 10, k))},${Math.round(lerp(230, 12, k))})` : '#ffaee6';
  rr(-w / 2, -h / 2, w, h, w * .12, '#14161f'); rr(-w / 2 + w * .05, -h / 2 + w * .05, w * .9, h - w * .1, w * .09, scr);
  if (k < 1) { g.save(); g.globalAlpha = 1 - k; laughEmoji(0, -h * .06, w * .26); g.restore(); }
  if (k > 0) {
    const sh = EVT.tap && t >= EVT.tap && t < EVT.tap + .45 ? Math.sin((t - EVT.tap) * 60) * w * .03 * (1 - seg(t, EVT.tap, EVT.tap + .45)) : 0;
    g.save(); g.globalCompositeOperation = 'screen'; glow(0, -h * .05, w * .9, 'rgba(196,25,25,A)', .55 * k); g.restore();
    g.save(); g.globalAlpha = k; g.translate(sh, -h * .08); g.shadowColor = 'rgba(196,25,25,1)'; g.shadowBlur = w * .08;
    rr(-w * .15, -w * .02, w * .3, w * .24, w * .04, RED); g.beginPath(); g.arc(0, -w * .02, w * .1, Math.PI, 0); g.strokeStyle = RED; g.lineWidth = w * .05; g.stroke(); g.restore();
    const left = Math.max(0, 3600 - Math.floor((t - LOCKT()) * 1)), mm = String(Math.floor(left / 60)).padStart(2, '0'), s2 = String(left % 60).padStart(2, '0');
    txt(`${mm}:${s2}`, 0, h * .2, `800 ${Math.round(w * .16)}px Figtree`, `rgba(245,240,232,${k})`, 'center');
  }
}
function phoneUp(t) {   // « I lock it »: the phone comes up to the lens, then « It's an app called WeLockIn. »
  const up = eo(seg(t, LN[11].t - .35, LN[11].t + .05)), k = ss(seg(t, LOCKT(), LOCKT() + .25));
  talk(t); g.fillStyle = `rgba(0,0,0,${.55 * up})`; g.fillRect(0, 0, W, H);
  g.save(); g.translate(540, lerp(2500, 860, up)); g.rotate(lerp(.25, -.04, up)); lockScreen(t, 520, 1040, k);
  hand(-250, 300, 170); hand(250, 330, 170); g.restore();
}
function device(kind, x, y, s, k) {
  const pad = (px, py, r) => { if (k <= 0) return; g.save(); g.globalAlpha = k; g.globalCompositeOperation = 'screen'; glow(px, py, r * 3, 'rgba(196,25,25,A)', .5); g.restore(); g.save(); g.globalAlpha = k; rr(px - r, py - r * .2, r * 2, r * 1.6, r * .25, RED); g.beginPath(); g.arc(px, py - r * .2, r * .66, Math.PI, 0); g.strokeStyle = RED; g.lineWidth = r * .32; g.stroke(); g.restore(); };
  const scr = k > 0 ? `rgb(${Math.round(lerp(96, 26, k))},${Math.round(lerp(104, 10, k))},${Math.round(lerp(128, 12, k))})` : '#60687f';
  if (kind === 'phone') { rr(x - s * .32, y - s * .62, s * .64, s * 1.24, s * .08, '#3a3f4c'); rr(x - s * .29, y - s * .59, s * .58, s * 1.18, s * .06, scr); pad(x, y, s * .15); }
  if (kind === 'laptop') { rr(x - s * .62, y - s * .5, s * 1.24, s * .8, s * .04, '#3a3f4c'); rr(x - s * .57, y - s * .45, s * 1.14, s * .7, s * .02, scr); g.fillStyle = '#9aa0ac'; g.beginPath(); g.moveTo(x - s * .72, y + s * .32); g.lineTo(x + s * .72, y + s * .32); g.lineTo(x + s * .8, y + s * .42); g.lineTo(x - s * .8, y + s * .42); g.fill(); pad(x, y - s * .1, s * .14); }
  if (kind === 'desk') { rr(x - s * .7, y - s * .62, s * 1.4, s * .9, s * .03, '#3a3f4c'); rr(x - s * .65, y - s * .57, s * 1.3, s * .8, s * .02, scr); rr(x - s * .07, y + s * .28, s * .14, s * .22, 0, '#8a909c'); rr(x - s * .3, y + s * .48, s * .6, s * .06, s * .03, '#8a909c'); pad(x, y - s * .17, s * .14); }
}
function devices(t) {
  fillAll('#050505'); const v = g.createRadialGradient(540, 820, 80, 540, 900, 1100); v.addColorStop(0, 'rgba(40,40,44,.6)'); v.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = v; g.fillRect(0, 0, W, H);
  const a = wordT('l13b', 'iphone'), b = wordT('l13b', 'mac'), c = wordT('l13b', 'windows'), z = lerp(1, 1.05, seg(t, LN[13].t, LN[14].t));
  g.save(); g.translate(540, 900); g.scale(z, z); g.translate(-540, -900);
  const ap = x => eo(seg(t, x - .25, x + .05)), lk = x => ss(seg(t, x + .05, x + .3));
  g.save(); g.globalAlpha = Math.max(.5, ap(a)); device('phone', 220, 600, 300, lk(a)); g.restore();
  g.save(); g.globalAlpha = Math.max(.5, ap(b)); device('laptop', 690, 630, 380, lk(b)); g.restore();
  g.save(); g.globalAlpha = Math.max(.5, ap(c)); device('desk', 540, 1075, 380, lk(c)); g.restore();
  g.restore();
}
function holdPhone(t) {   // « nothing turns it off. Not even me. »: he taps, the padlock shakes
  const tap = EVT.tap, tk = t >= tap - .3 && t < tap + .5 ? Math.sin(Math.PI * seg(t, tap - .3, tap + .5)) : 0, shrug = ss(seg(t, wordT('l14', 'not') - .1, wordT('l14', 'not') + .25));
  talk(t, {
    expr: { brows: shrug > .5 ? .6 : 0, smile: shrug > .5 },
    front: (cx, cy, s) => {
      limb(cx + s * .9, cy + s * 1.1, cx + 300, cy + 470, 120, ME.top);
      g.save(); g.translate(cx + 310, cy + 150); g.rotate(.08); lockScreen(t, 290, 580, 1); g.restore();
      hand(cx + 320, cy + 450, 120);
      const fx = lerp(cx + 560, cx + 340, tk), fy = lerp(cy + 260, cy + 110, tk); hand(fx, fy, 100);
    },
  });
}
function peace(t) {
  const up = eo(seg(t, LN[18].t - .15, LN[18].t + .2));
  talk(t, { warm: 1, expr: { eyes: 'happy', smile: true }, arm: (cx, cy, s) => {
    const hx = cx + s * .95, hy = lerp(cy + s * 2.2, cy - s * .1, up); limb(cx + s * .9, cy + s * .9, hx, hy + s * .2, s * .34, ME.top); hand(hx, hy, s * .3);
    ln([hx - s * .06, hy - s * .12, hx - s * .12, hy - s * .5], s * .08, ME.skin, 'square'); ln([hx + s * .07, hy - s * .12, hx + s * .14, hy - s * .5], s * .08, ME.skin, 'square');
  } });
}

// ———————————————————— the cut list ————————————————————
function scene(t) {
  const sw = EVT.swipe, bk = EVT.back, l12 = LN[11].t, l13b = LN[13].t, l14 = LN[14].t, l15 = LN[15].t, l16 = LN[16].t, l18 = LN[18].t;
  const sw2 = wordT('l07', 'forget') - .1;
  if (t >= sw - .05 && t < bk + .4) {   // one swipe: the next video slides up into his place; then a second; then back to him
    const k = eio(seg(t, sw - .05, sw + .3)), k2 = eio(seg(t, sw2, sw2 + .3)), kb = eio(seg(t, bk, bk + .35));
    if (t < bk) {
      if (k < 1) { g.save(); g.translate(0, -H * k); talk(t); g.restore(); }
      g.save(); g.translate(0, H * (1 - k) - H * k2); feed(t, 0); g.restore();
      if (k2 > 0) { g.save(); g.translate(0, H * (1 - k2)); feed(t, 1); g.restore(); }
    } else { g.save(); g.translate(0, H * kb); feed(t, 1); g.restore(); g.save(); g.translate(0, -H * (1 - kb)); talk(t); g.restore(); }
    return;
  }
  if (t >= l12 - .4 && t < l13b - .1) return phoneUp(t);
  if (t >= l13b - .1 && t < l14 - .1) return devices(t);
  if (t >= l14 - .1 && t < l15 - .2) return holdPhone(t);
  if (t >= l18 - .2) return peace(t);
  const warm = ss(seg(t, l16 + .1, l16 + 2.6));
  const li = lineAt(t), id = li >= 0 ? LN[li].id : '';
  talk(t, { warm, shake: id === 'l11' && t < wordT('l11', 'delete') ? 1 : 0,
    expr: { l04: { smile: true, eyes: 'happy' }, l05: { brows: .8 }, l08: { brows: .5 }, l17: { smile: true } }[id] || (warm > .5 ? { smile: true } : {}) });
}

// captions: 2–3 words at a time, white bold, under his chin (the post's own captions, bigger for a phone)
function caption(t) {
  const c = CAPS.find(c => t >= c[0] && t < c[1]); if (!c) return;
  const p = eo(seg(t, c[0], c[0] + .08)), s = c[2];
  g.save(); g.translate(540, 1330); g.scale(lerp(.92, 1, p), lerp(.92, 1, p)); g.font = '800 76px Figtree'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round';
  g.lineWidth = 14; g.strokeStyle = 'rgba(0,0,0,.85)'; g.strokeText(s, 0, 0); g.fillStyle = '#ffffff'; g.fillText(s, 0, 0); g.restore();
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
const COVER = new URLSearchParams(location.search).has('cover');   // the cover's background: him lower, the sky free for the hook
D = await (await fetch('data.json')).json();
LN = D.lines; CAPS = D.caps; MOUTH = D.mouth; T.card = D.card; T.logo = D.card + .25;
for (const e of D.ev) if (e.type !== 'vo') EVT[e.type] = e.t;
window.DUR = D.dur;
window.render = t => {
  g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; noGlow(); g.letterSpacing = '0px'; g.globalCompositeOperation = 'source-over';
  if (t >= T.card) { endCard(t); return; }
  g.save(); scene(t); g.restore();
  g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; noGlow();
  if (!NOCAP) caption(t);
  g.save(); g.shadowColor = 'rgba(0,0,0,.6)'; g.shadowBlur = 8; txt('welock.in', 64, 236, 'italic 400 40px Crimson', 'rgba(255,255,255,.7)'); g.restore();
};
window.TEXTS = t => {
  // the captions follow the voice (2–3 words at a time): readcheck.mjs is told only the call to action
  const out = [];
  if (t >= T.logo + .2) out.push({ id: 'cta', text: CTA, x0: 100, y0: CTA_Y - 70, x1: 980, y1: CTA_Y + 20 });
  return out;
};
window.EV = D.ev.slice();

await Promise.all(['800 76px Figtree', '800 66px Figtree', 'italic 400 40px Crimson'].map(f => document.fonts.load(f)));
await document.fonts.ready;
logo = new Image(); logo.src = 'assets/logo-mascot.png'; await logo.decode();
badge = new Image(); badge.src = 'assets/app-store-badge.svg'; await badge.decode();   // Apple's official badge, never redrawn
window.render(0);
window.READY = true;
// preview by hand: space = pause, arrows = frame by frame
let pt = 0, play = true, last = null;
if (!navigator.webdriver) {
  addEventListener('keydown', e => { if (e.code === 'Space') play = !play; if (e.code === 'ArrowRight') pt += 1 / 30; if (e.code === 'ArrowLeft') pt -= 1 / 30; window.render(clamp(pt, 0, D.dur)); });
  const loop = now => { if (last != null && play) pt = (pt + (now - last) / 1000) % D.dur; last = now; window.render(pt); requestAnimationFrame(loop); };
  requestAnimationFrame(loop);
}
