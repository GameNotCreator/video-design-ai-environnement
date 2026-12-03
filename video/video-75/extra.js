// video-75 overlay extras: the WeLockIn lock card on the lower floor (padlock, "Verrouillé", the timer counting down);
// at the rehearsal, her script up close on each floor (her role and her line; downstairs three ticks and a gold star
// sticker, upstairs three grey crosses); at the show, a speech bubble over her on each floor: "Je suis l'étoile."
// on both, then "Suivez-moi !" downstairs and "euh…" upstairs. No red anywhere: the accent stays on his jumper.
import { T, EN, ROLE, SAY_BASE, SAY_A, SAY_OK, SAY_NO, SHEET, BUB } from './story.js';
import { seg, ss, eo } from '/core/lib.js';

export const LOCK = { x: 640, y: 1118, w: 300, h: 136 };
export const GRADES = [];
const LOCKED = EN ? 'Locked' : 'Verrouillé', ROLE_T = EN ? 'THE STAR' : 'L\'ÉTOILE';
const CARDS = [{ up: true, x: 775, y: 462 }, { up: false, x: 775, y: 1215 }], CW = 330, CH = 230;
const BUBS = [{ up: true, x: 590, y: 438, tx: 815, ty: 520 }, { up: false, x: 590, y: 1150, tx: 815, ty: 1230 }], BW = 640, BH = 108;
const INKC = '#1e2a5a', SAY_END = EN ? '. Follow me!' : '. Suivez-moi !', SAY_UM = EN ? ' um…' : ' euh…';
const timer = t => { const s = Math.max(0, 10800 - Math.floor((t - T.lock) * 1)), h = Math.floor(s / 3600), m = Math.floor(s / 60) % 60, c = s % 60; return `${h}:${String(m).padStart(2, '0')}:${String(c).padStart(2, '0')}`; };

function padlock(g, x, y, s, col) {
  g.strokeStyle = col; g.lineWidth = s * .16; g.beginPath(); g.arc(x, y - s * .2, s * .32, Math.PI, 0); g.stroke();
  g.fillStyle = col; g.beginPath(); g.roundRect(x - s * .5, y - s * .2, s, s * .78, s * .12); g.fill();
  g.fillStyle = 'rgba(16,18,28,1)'; g.beginPath(); g.arc(x, y + s * .14, s * .1, 0, Math.PI * 2); g.fill(); g.fillRect(x - s * .04, y + s * .14, s * .08, s * .22);
}
function star(g, x, y, r0, r1, col) { g.fillStyle = col; g.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? r1 : r0; i ? g.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r) : g.moveTo(x + Math.cos(a) * r, y + Math.sin(a) * r); } g.closePath(); g.fill(); }
// one hand-drawn mark, drawn up to fraction k: a tick (downstairs) or a cross (upstairs)
function mark(g, x, y, k, tick) {
  g.lineCap = 'round'; g.lineWidth = 6;
  if (tick) { g.strokeStyle = '#2e7a4e'; const p = [[x - 14, y], [x - 4, y + 11], [x + 16, y - 14]], k1 = Math.min(1, k * 2), k2 = Math.max(0, k * 2 - 1);
    g.beginPath(); g.moveTo(...p[0]); g.lineTo(p[0][0] + (p[1][0] - p[0][0]) * k1, p[0][1] + (p[1][1] - p[0][1]) * k1); if (k2 > 0) g.lineTo(p[1][0] + (p[2][0] - p[1][0]) * k2, p[1][1] + (p[2][1] - p[1][1]) * k2); g.stroke(); }
  else { g.strokeStyle = '#6a6a78'; const k1 = Math.min(1, k * 2), k2 = Math.max(0, k * 2 - 1);
    g.beginPath(); g.moveTo(x - 12, y - 12); g.lineTo(x - 12 + 24 * k1, y - 12 + 24 * k1); if (k2 > 0) { g.moveTo(x + 12, y - 12); g.lineTo(x + 12 - 24 * k2, y - 12 + 24 * k2); } g.stroke(); }
}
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
  // her script, up close
  for (const C of CARDS) {
    const [c0, c1] = SHEET[C.up ? 'up' : 'down']; if (t < c0 || t >= c1) continue;
    const al = Math.min(ss(seg(t, c0, c0 + .2)), 1 - ss(seg(t, c1 - .25, c1))), k = eo(seg(t, c0, c0 + .35));
    g.save(); g.globalAlpha = al; g.translate(C.x, C.y + (1 - k) * 30); g.rotate(C.up ? .035 : -.03);
    g.shadowColor = 'rgba(0,0,0,.5)'; g.shadowBlur = 20; g.fillStyle = '#f2ecdc'; g.fillRect(-CW / 2, -CH / 2, CW, CH); g.shadowBlur = 0;
    g.strokeStyle = 'rgba(120,110,90,.35)'; g.lineWidth = 2; for (const yy of [-69, -22, 24]) { g.beginPath(); g.moveTo(-CW / 2 + 16, yy); g.lineTo(CW / 2 - 16, yy); g.stroke(); }
    g.fillStyle = '#7a6436'; g.textAlign = 'left'; g.textBaseline = 'alphabetic'; g.font = '700 28px Cinzel'; g.fillText(ROLE_T, -CW / 2 + 22, -75);
    g.fillStyle = INKC; g.textAlign = 'left'; g.font = 'italic 500 42px "EB Garamond"';
    ROLE.split('\n').forEach((l, i) => g.fillText(l, -CW / 2 + 22, -28 + i * 46));
    // the three rehearsals: boxes, then a tick or a cross in each
    T.taps.forEach((a, i) => { const x = -CW / 2 + 40 + i * 56, y = 74; g.strokeStyle = 'rgba(80,70,60,.6)'; g.lineWidth = 2; g.strokeRect(x - 18, y - 18, 36, 36);
      if (t >= a) mark(g, x, y, eo(seg(t, a, a + .22)), !C.up); });
    if (!C.up && t >= T.gold) { const q = eo(seg(t, T.gold, T.gold + .25)); g.save(); g.translate(CW / 2 - 48, 72); g.rotate(-.2); g.scale(.6 + .4 * q, .6 + .4 * q); star(g, 0, 0, 26, 11, '#d8a838'); star(g, 0, 0, 17, 7, '#f0cc66'); g.restore(); }
    g.restore();
  }
  // the speech bubbles on stage
  if (t >= BUB.a && t < BUB.b) for (const B of BUBS) {
    const al = Math.min(ss(seg(t, BUB.a, BUB.a + .2)), 1 - ss(seg(t, BUB.b - .3, BUB.b))), k = eo(seg(t, BUB.a, BUB.a + .3));
    g.save(); g.globalAlpha = al; g.translate(0, (1 - k) * 12);
    g.fillStyle = 'rgba(246,240,226,.96)'; g.shadowColor = 'rgba(0,0,0,.45)'; g.shadowBlur = 16;
    g.beginPath(); g.roundRect(B.x - BW / 2, B.y - BH / 2, BW, BH, 40); g.fill();
    g.beginPath(); g.moveTo(B.x + 150, B.y + BH / 2 - 2); g.lineTo(B.tx, B.ty); g.lineTo(B.x + 200, B.y + BH / 2 - 2); g.closePath(); g.fill(); g.shadowBlur = 0;
    g.font = 'italic 500 50px "EB Garamond"'; g.textBaseline = 'middle'; g.textAlign = 'left';
    const done = t >= T.freeze, head = B.up || !done ? SAY_A : SAY_BASE, end = done ? (B.up ? SAY_UM : SAY_END) : '', full = head + end;
    const w0 = g.measureText(head).width, wf = g.measureText(full).width, x0 = B.x - wf / 2;
    g.fillStyle = INKC; g.fillText(head, x0, B.y + 2);
    if (end) { g.globalAlpha = al * ss(seg(t, T.freeze, T.freeze + .25)); g.fillStyle = B.up ? '#7a7a86' : INKC; g.fillText(end, x0 + w0, B.y + 2); }
    g.restore();
  }
}
export const extraTexts = t => {
  const out = [];
  if (t >= T.lock && t < T.lockEnd) { out.push({ id: 'lock', text: LOCKED, x0: LOCK.x, y0: LOCK.y, x1: LOCK.x + LOCK.w, y1: LOCK.y + 66 }); out.push({ id: 'tm' + timer(t), text: timer(t), x0: LOCK.x, y0: LOCK.y + 66, x1: LOCK.x + LOCK.w, y1: LOCK.y + LOCK.h, pass: true }); }
  for (const C of CARDS) { const [c0, c1] = SHEET[C.up ? 'up' : 'down']; if (t < c0 || t >= c1) continue; const u = C.up ? 'u' : 'd'; out.push({ id: 'hd' + u, text: ROLE_T, x0: C.x - CW / 2, y0: C.y - CH / 2, x1: C.x + CW / 2, y1: C.y - 60 }, { id: 'role' + u, text: ROLE.replace('\n', ' '), x0: C.x - CW / 2, y0: C.y - 60, x1: C.x + CW / 2, y1: C.y + 40 }); }
  if (t >= BUB.a && t < BUB.b) for (const B of BUBS) {
    const done = t >= T.freeze;
    out.push({ id: 'bub' + (B.up ? 'u' : 'd') + (done ? '1' : '0'), text: done ? (B.up ? SAY_NO : SAY_OK) : SAY_A, x0: B.x - BW / 2, y0: B.y - BH / 2, x1: B.x + BW / 2, y1: B.y + BH / 2, pass: !done });
  }
  return out;
};
