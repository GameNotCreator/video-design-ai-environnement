// video-76 overlay extras: the WeLockIn lock card on the lower floor (padlock, "Verrouillé", the timer counting down);
// in the garden, the eyepiece view on the lower floor (a round pixel window: the Moon and its craters, then the
// telescope swings and Saturn with its rings) and the cousin's bubble "Elle a des anneaux !"; on Christmas Eve his
// holiday drawing on each floor: upstairs a blank page, downstairs Saturn in crayon. No red: the accent stays on his jumper.
import { T, EN, WOW, DRAW_T, SATURN_T, INSET, DRAW } from './story.js';
import { seg, ss, eo, eio, hash } from '/core/lib.js';

export const LOCK = { x: 640, y: 1118, w: 300, h: 136 };
export const GRADES = [];
const LOCKED = EN ? 'Locked' : 'Verrouillé';
const EYE = { x: 228, y: 1132, r: 112 }, BUB = { x: 670, y: 1078, w: 520, h: 104, tx: 600, ty: 1400 };
const CARDS = [{ up: true, x: 200, y: 560 }, { up: false, x: 200, y: 1315 }], CW = 270, CH = 250;
const INKC = '#1e2a5a';
const timer = t => { const s = Math.max(0, 10800 - Math.floor((t - T.lock) * 1)), h = Math.floor(s / 3600), m = Math.floor(s / 60) % 60, c = s % 60; return `${h}:${String(m).padStart(2, '0')}:${String(c).padStart(2, '0')}`; };

function padlock(g, x, y, s, col) {
  g.strokeStyle = col; g.lineWidth = s * .16; g.beginPath(); g.arc(x, y - s * .2, s * .32, Math.PI, 0); g.stroke();
  g.fillStyle = col; g.beginPath(); g.roundRect(x - s * .5, y - s * .2, s, s * .78, s * .12); g.fill();
  g.fillStyle = 'rgba(16,18,28,1)'; g.beginPath(); g.arc(x, y + s * .14, s * .1, 0, Math.PI * 2); g.fill(); g.fillRect(x - s * .04, y + s * .14, s * .08, s * .22);
}
// the eyepiece view, painted at 48 x 48 then scaled up without smoothing (pixel look): the sky drifts slowly; the
// Moon (craters, the terminator) slides out to the left as the telescope swings, Saturn (bands, rings) slides in
let PXC = null;
function eyeView(t) {
  if (!PXC) { PXC = document.createElement('canvas'); PXC.width = 48; PXC.height = 48; }
  const c = PXC.getContext('2d'), N = 48, img = c.createImageData(N, N), d = img.data;
  const sw = eio(seg(t, T.swing, T.saturn)), drift = (t - T.moon) * .6;
  const mx = 24 - sw * 60 + drift * .2, my = 25, sx = 24 + (1 - sw) * 60 + drift * .15, sy = 24;
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    let r = 6, gg = 8, b = 18;
    const st = hash(((x + Math.round(sw * 60)) * 31 + y * 7) % 997 + 1) > .985; if (st) { r = 190; gg = 196; b = 220; }
    // the Moon
    const dx = x - mx, dy = y - my, dm = Math.hypot(dx, dy);
    if (dm < 17) {
      let k = .78 + (hash(Math.floor(x / 2) * 13 + Math.floor(y / 2) * 7) - .5) * .1;
      for (const [cx, cy, cr] of [[-6, -5, 4], [5, -2, 3], [-2, 6, 5], [7, 8, 2], [-9, 3, 2], [2, -10, 2.5]]) { const q = Math.hypot(dx - cx, dy - cy); if (q < cr) k -= .2 * (1 - q / cr * .5); else if (q < cr + 1) k += .06; }
      if (dx > 9 + dy * .2) k -= .35;   // the terminator
      k = Math.max(.15, Math.min(1, k)); r = 232 * k; gg = 226 * k; b = 206 * k;
    }
    // Saturn: the far side of the rings, the globe, the near side of the rings
    const ex = x - sx, ey = y - sy, ringE = Math.hypot(ex / 17, (ey - ex * .18) / 5.2), ringI = Math.hypot(ex / 12, (ey - ex * .18) / 3.6);
    const onRing = ringE < 1 && ringI > 1, front = (ey - ex * .18) > 0, dg = Math.hypot(ex, ey);
    if (onRing && !front) { r = 196; gg = 176; b = 130; }
    if (dg < 8) { const band = Math.sin((ey + ex * .1) * 1.3) * .08, k = .86 + band - (ex + ey) * .012; r = 226 * k; gg = 196 * k; b = 132 * k; }
    if (onRing && front) { const k = ringE > .86 ? .7 : 1; r = 214 * k; gg = 194 * k; b = 146 * k; }
    const i = (y * N + x) * 4; d[i] = r; d[i + 1] = gg; d[i + 2] = b; d[i + 3] = 255;
  }
  c.putImageData(img, 0, 0); return PXC;
}
function star(g, x, y, r0, r1) { g.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? r1 : r0; i ? g.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r) : g.moveTo(x + Math.cos(a) * r, y + Math.sin(a) * r); } g.closePath(); g.fill(); }

export function extra(g, t, H, layer) {
  if (layer !== 'over') return;
  if (t >= T.lock && t < T.lockEnd) {
    const a = Math.min(ss(seg(t, T.lock, T.lock + .2)), 1 - ss(seg(t, T.lockEnd - .3, T.lockEnd))), dy = (1 - eo(seg(t, T.lock, T.lock + .3))) * 12, { x, y, w, h } = LOCK;
    g.save(); g.globalAlpha = a; g.translate(0, dy);
    g.fillStyle = 'rgba(16,18,28,.92)'; g.beginPath(); g.roundRect(x, y, w, h, 26); g.fill();
    g.strokeStyle = 'rgba(214,190,130,.75)'; g.lineWidth = 2; g.stroke();
    padlock(g, x + 58, y + h / 2, 56, H.CREAM);
    g.fillStyle = H.CREAM; g.textAlign = 'left'; g.textBaseline = 'alphabetic';
    g.font = '700 34px Figtree'; g.fillText(LOCKED, x + 108, y + 56);
    g.font = '800 48px Figtree'; g.fillText(timer(t), x + 108, y + 112);
    g.restore();
  }
  // the eyepiece view (lower floor)
  if (t >= INSET.a && t < INSET.b) {
    const al = Math.min(ss(seg(t, INSET.a, INSET.a + .25)), 1 - ss(seg(t, INSET.b - .3, INSET.b))), k = eo(seg(t, INSET.a, INSET.a + .35)), { x, y, r } = EYE, rr = r * (.85 + .15 * k);
    g.save(); g.globalAlpha = al;
    g.shadowColor = 'rgba(0,0,0,.6)'; g.shadowBlur = 24; g.fillStyle = '#0c0d12'; g.beginPath(); g.arc(x, y, rr + 12, 0, Math.PI * 2); g.fill(); g.shadowBlur = 0;
    g.save(); g.beginPath(); g.arc(x, y, rr, 0, Math.PI * 2); g.clip(); g.imageSmoothingEnabled = false;
    g.drawImage(eyeView(t), x - rr, y - rr, rr * 2, rr * 2);
    const vg = g.createRadialGradient(x, y, rr * .55, x, y, rr); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,.65)'); g.fillStyle = vg; g.fillRect(x - rr, y - rr, rr * 2, rr * 2);
    g.restore();
    g.strokeStyle = 'rgba(160,170,186,.9)'; g.lineWidth = 5; g.beginPath(); g.arc(x, y, rr + 4, 0, Math.PI * 2); g.stroke();
    g.restore();
  }
  // her bubble: "It has rings!"
  if (t >= T.wow && t < T.bubOut) {
    const al = Math.min(ss(seg(t, T.wow, T.wow + .2)), 1 - ss(seg(t, T.bubOut - .3, T.bubOut))), k = eo(seg(t, T.wow, T.wow + .3)), B = BUB;
    g.save(); g.globalAlpha = al; g.translate(0, (1 - k) * 12);
    g.fillStyle = 'rgba(246,240,226,.96)'; g.shadowColor = 'rgba(0,0,0,.45)'; g.shadowBlur = 16;
    g.beginPath(); g.roundRect(B.x - B.w / 2, B.y - B.h / 2, B.w, B.h, 40); g.fill();
    g.beginPath(); g.moveTo(B.x - 120, B.y + B.h / 2 - 2); g.lineTo(B.tx, B.ty); g.lineTo(B.x - 60, B.y + B.h / 2 - 2); g.closePath(); g.fill(); g.shadowBlur = 0;
    g.fillStyle = INKC; g.font = 'italic 500 52px "EB Garamond"'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(WOW, B.x, B.y + 2);
    g.restore();
  }
  // the holiday drawing, on each floor
  if (t >= DRAW[0] && t < DRAW[1]) for (const C of CARDS) {
    const al = Math.min(ss(seg(t, DRAW[0], DRAW[0] + .2)), 1 - ss(seg(t, DRAW[1] - .25, DRAW[1]))), k = eo(seg(t, DRAW[0], DRAW[0] + .35));
    g.save(); g.globalAlpha = al; g.translate(C.x, C.y + (1 - k) * 30); g.rotate(C.up ? .03 : -.035);
    g.shadowColor = 'rgba(0,0,0,.5)'; g.shadowBlur = 20; g.fillStyle = '#f2ecdc'; g.fillRect(-CW / 2, -CH / 2, CW, CH); g.shadowBlur = 0;
    g.fillStyle = '#7a6436'; g.textAlign = 'left'; g.textBaseline = 'alphabetic'; g.font = '700 28px Cinzel'; g.fillText(DRAW_T, -CW / 2 + 22, -CH / 2 + 44);
    if (C.up) {   // a blank page: pale ruled lines, nothing on them
      g.strokeStyle = 'rgba(120,110,90,.28)'; g.lineWidth = 2; for (const yy of [-40, 0, 40, 80]) { g.beginPath(); g.moveTo(-CW / 2 + 22, yy); g.lineTo(CW / 2 - 22, yy); g.stroke(); }
    } else {      // Saturn in crayon, a few stars, its name
      g.fillStyle = '#1c2440'; g.fillRect(-CW / 2 + 18, -CH / 2 + 60, CW - 36, CH - 78);
      g.fillStyle = '#f0d890'; for (const [sx, sy] of [[-95, -45], [-50, 70], [90, -40], [100, 55], [-105, 40], [35, -55]]) star(g, sx, sy + 10, 7, 3);
      g.save(); g.translate(-10, 14); g.rotate(-.18);
      g.strokeStyle = '#c8a466'; g.lineWidth = 9; g.beginPath(); g.ellipse(0, 0, 78, 21, 0, Math.PI, 2 * Math.PI); g.stroke();
      g.fillStyle = '#e2b05a'; g.beginPath(); g.arc(0, 0, 38, 0, Math.PI * 2); g.fill();
      g.strokeStyle = 'rgba(160,110,50,.7)'; g.lineWidth = 4; for (const yy of [-14, 0, 14]) { g.beginPath(); g.moveTo(-34, yy); g.lineTo(34, yy); g.stroke(); }
      g.strokeStyle = '#d8b874'; g.lineWidth = 9; g.beginPath(); g.ellipse(0, 0, 78, 21, 0, 0, Math.PI); g.stroke();
      g.restore();
      g.fillStyle = '#f2ecdc'; g.font = 'italic 600 34px "EB Garamond"'; g.textAlign = 'right'; g.fillText(SATURN_T, CW / 2 - 28, CH / 2 - 28);
    }
    g.restore();
  }
}
export const extraTexts = t => {
  const out = [];
  if (t >= T.lock && t < T.lockEnd) { out.push({ id: 'lock', text: LOCKED, x0: LOCK.x, y0: LOCK.y, x1: LOCK.x + LOCK.w, y1: LOCK.y + 66 }); out.push({ id: 'tm' + timer(t), text: timer(t), x0: LOCK.x, y0: LOCK.y + 66, x1: LOCK.x + LOCK.w, y1: LOCK.y + LOCK.h, pass: true }); }
  if (t >= T.wow && t < T.bubOut) out.push({ id: 'wow', text: WOW, x0: BUB.x - BUB.w / 2, y0: BUB.y - BUB.h / 2, x1: BUB.x + BUB.w / 2, y1: BUB.y + BUB.h / 2 });
  if (t >= DRAW[0] && t < DRAW[1]) for (const C of CARDS) { const u = C.up ? 'u' : 'd'; out.push({ id: 'dr' + u, text: DRAW_T, x0: C.x - CW / 2, y0: C.y - CH / 2, x1: C.x + CW / 2, y1: C.y - CH / 2 + 60 }); if (!C.up) out.push({ id: 'sat', text: SATURN_T, x0: C.x, y0: C.y + CH / 2 - 70, x1: C.x + CW / 2, y1: C.y + CH / 2 - 10 }); }
  return out;
};
