// video-74 overlay extras: the WeLockIn lock card on the lower floor (padlock, "Verrouillé", the timer counting down)
// and, on each floor, grandma's tablet seen up close, to the right of her (clear of the faces): its screen follows
// tabAt() from story.js (home, photos, settings, black, contacts, Mom's card, calling, Mom, the family grid, call failed),
// with her finger's tap rings. No red anywhere but his jumper in the family grid.
import { T, EN, tabAt, TILES } from './story.js';
import { seg, ss, eo } from '/core/lib.js';

export const LOCK = { x: 668, y: 1300, w: 292, h: 136 };
export const GRADES = [];
const LOCKED = EN ? 'Locked' : 'Verrouillé', FAILED = EN ? 'Call failed' : 'Appel échoué';
const CARDS = [{ up: true, x: 808, y: 590 }, { up: false, x: 808, y: 1290 }], CW = 256, CH = 182, BZ = 13;
const SW = CW - 2 * BZ, SH = CH - 2 * BZ;
const timer = t => { const s = Math.max(0, 10800 - Math.floor((t - T.lock) * 1)), h = Math.floor(s / 3600), m = Math.floor(s / 60) % 60, c = s % 60; return `${h}:${String(m).padStart(2, '0')}:${String(c).padStart(2, '0')}`; };
const ICONS = ['#4a7ac0', '#3a9a5a', '#d0a040', '#7a7a88', '#3a8a9a', '#8a6ab0', '#c08a50', '#5a6a8a'];
// the family: Mom, Dad, his little sister, him (the only red)
const FAM = [
  { skin: '#e8b493', hair: '#5a3e2c', top: '#3e8494', long: 1, bg: '#c89a6a' },
  { skin: '#e0a888', hair: '#1f1619', top: '#40507a', beard: 1, bg: '#8aa0b8' },
  { skin: '#f0c0a0', hair: '#c2a058', top: '#c4a040', bun: 1, bg: '#b8a07a' },
  { skin: '#e8b493', hair: '#1f1619', top: '#c41919', bg: '#9a8aa8' },
];
const GMA = { skin: '#d0ae9c', hair: '#dedce2', top: '#7c58a0', bun: 1, glasses: 1, bg: '#6a5a4a' };

function padlock(g, x, y, s, col) {
  g.strokeStyle = col; g.lineWidth = s * .16; g.beginPath(); g.arc(x, y - s * .2, s * .32, Math.PI, 0); g.stroke();
  g.fillStyle = col; g.beginPath(); g.roundRect(x - s * .5, y - s * .2, s, s * .78, s * .12); g.fill();
  g.fillStyle = 'rgba(16,18,28,1)'; g.beginPath(); g.arc(x, y + s * .14, s * .1, 0, Math.PI * 2); g.fill(); g.fillRect(x - s * .04, y + s * .14, s * .08, s * .22);
}
// a pixel bust (head, hair, shoulders) centred on (cx, cy), q = size of one pixel
function bust(g, cx, cy, q, P, smile = 1) {
  const R = (x, y, w, h, c) => { g.fillStyle = c; g.fillRect(Math.round(cx + x * q), Math.round(cy + y * q), Math.ceil(w * q), Math.ceil(h * q)); };
  R(-5, 3, 10, 5, P.top); R(-5, 3, 10, 1, 'rgba(255,255,255,.12)');                       // shoulders
  R(-1, 2, 2, 1, P.skin);                                                                  // neck
  if (P.long) { R(-4, -4, 1, 7, P.hair); R(3, -4, 1, 7, P.hair); }                        // long hair at the sides
  R(-3, -4, 6, 6, P.skin);                                                                 // face
  R(-3, -5, 6, 2, P.hair); R(-4, -4, 1, 3, P.hair); R(3, -4, 1, 3, P.hair);                 // hair
  if (P.bun) R(-1, -7, 2, 2, P.hair);
  R(-2, -2, 1, 1, '#2a1a1a'); R(1, -2, 1, 1, '#2a1a1a');                                   // eyes
  if (P.glasses) { R(-3, -2.4, 2, .4, '#c8c8d0'); R(1, -2.4, 2, .4, '#c8c8d0'); }
  if (P.beard) R(-3, 0, 6, 2, P.hair);
  if (smile) { R(-1, .6, 2, .5, '#8a3a32'); R(-1.5, .2, .5, .5, '#8a3a32'); R(1, .2, .5, .5, '#8a3a32'); }
}
const cam = (g, x, y, s, col) => { g.fillStyle = col; g.beginPath(); g.roundRect(x - s * .5, y - s * .3, s * .65, s * .6, s * .1); g.fill(); g.beginPath(); g.moveTo(x + s * .18, y); g.lineTo(x + s * .5, y - s * .26); g.lineTo(x + s * .5, y + s * .26); g.closePath(); g.fill(); };
const circ = (g, x, y, r, c) => { g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill(); };
function avatar(g, x, y, r, P) { g.save(); g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.clip(); g.fillStyle = P.bg; g.fillRect(x - r, y - r, 2 * r, 2 * r); bust(g, x, y + r * .15, r / 6, P); g.restore(); }
function group(g, x, y, r) { FAM.forEach((P, i) => avatar(g, x + (i % 2 ? r * .55 : -r * .55), y + (i > 1 ? r * .55 : -r * .55), r * .5, P)); }

// one screen, top-left at (0, 0), SW x SH
function screen(g, s, t, a, up) {
  const U = u => u * SW, V = v => v * SH;
  if (s === 'home') {
    const gr = g.createLinearGradient(0, 0, 0, SH); gr.addColorStop(0, '#4e6e9e'); gr.addColorStop(1, '#8aaad0'); g.fillStyle = gr; g.fillRect(0, 0, SW, SH);
    ICONS.forEach((c, i) => { const x = U(.14 + (i % 4) * .24), y = V(i < 4 ? .3 : .72); g.fillStyle = c; g.beginPath(); g.roundRect(x - 19, y - 19, 38, 38, 9); g.fill(); if (i === 1) cam(g, x, y, 22, '#f4f8f4'); });
  } else if (s === 'photos') {
    g.fillStyle = '#1c1c22'; g.fillRect(0, 0, SW, SH);
    for (let i = 0; i < 12; i++) { const x = 8 + (i % 4) * 55, y = 8 + Math.floor(i / 4) * 47; g.fillStyle = ['#c8a070', '#8aa0b8', '#a8b878', '#d0b890', '#9a8aa8', '#b88a6a'][i % 6]; g.fillRect(x, y, 50, 42); }
  } else if (s === 'settings') {
    g.fillStyle = '#e4e6ea'; g.fillRect(0, 0, SW, SH);
    for (let i = 0; i < 4; i++) { const y = 18 + i * 36; g.fillStyle = '#b8bcc6'; g.beginPath(); g.roundRect(16, y, 120, 12, 6); g.fill(); g.fillStyle = i % 2 ? '#3a9a5a' : '#c8ccd4'; g.beginPath(); g.roundRect(SW - 62, y - 4, 44, 20, 10); g.fill(); circ(g, SW - (i % 2 ? 28 : 52), y + 6, 8, '#ffffff'); }
  } else if (s === 'black' || s === 'off') {
    g.fillStyle = '#050507'; g.fillRect(0, 0, SW, SH);
  } else if (s === 'contacts') {
    g.fillStyle = '#eef2f8'; g.fillRect(0, 0, SW, SH);
    [.22, .5, .78].forEach((v, i) => { const y = V(v); if (i === 0) group(g, U(.12), y, 20); else avatar(g, U(.12), y, 18, i === 1 ? FAM[0] : { skin: '#e0b090', hair: '#76563e', top: '#5a6a8a', bg: '#c8ccd4' });
      g.fillStyle = '#b8c0cc'; g.beginPath(); g.roundRect(U(.24), y - 7, U(i === 0 ? .44 : .34), 14, 7); g.fill();
      if (i < 2) { g.fillStyle = '#d8dee8'; g.fillRect(10, y + V(.14), SW - 20, 2); } });
  } else if (s === 'contact') {
    g.fillStyle = '#e8f2ea'; g.fillRect(0, 0, SW, SH);
    avatar(g, U(.5), V(.36), 36, FAM[0]);
    g.fillStyle = '#3a9a5a'; g.beginPath(); g.roundRect(U(.5) - 40, V(.8) - 16, 80, 32, 16); g.fill(); cam(g, U(.5), V(.8), 20, '#f4f8f4');
  } else if (s === 'calling' || s === 'calling4') {
    g.fillStyle = '#18261e'; g.fillRect(0, 0, SW, SH);
    const k = (t - a) % 1.1 / 1.1; g.strokeStyle = `rgba(122,208,154,${.7 * (1 - k)})`; g.lineWidth = 3; g.beginPath(); g.arc(U(.5), V(.42), 34 + k * 26, 0, Math.PI * 2); g.stroke();
    if (s === 'calling4') group(g, U(.5), V(.42), 32); else avatar(g, U(.5), V(.42), 32, up ? { skin: '#e0b090', hair: '#76563e', top: '#5a6a8a', bg: '#c8ccd4' } : FAM[0]);
    for (let i = 0; i < 3; i++) circ(g, U(.5) + (i - 1) * 16, V(.86), 4, `rgba(244,240,232,${Math.floor((t - a) * 3) % 3 === i ? .95 : .35})`);
  } else if (s === 'mom') {
    const k = ss(seg(t, a, a + .25)); g.fillStyle = '#22222a'; g.fillRect(0, 0, SW, SH);
    g.globalAlpha *= k; g.fillStyle = FAM[0].bg; g.fillRect(0, 0, SW, SH); bust(g, U(.5), V(.5), 12, FAM[0]);
    g.fillStyle = GMA.bg; g.fillRect(SW - 62, SH - 46, 54, 40); g.save(); g.beginPath(); g.rect(SW - 62, SH - 46, 54, 40); g.clip(); bust(g, SW - 35, SH - 24, 4, GMA); g.restore();
  } else if (s === 'grid') {
    g.fillStyle = '#22222a'; g.fillRect(0, 0, SW, SH);
    const tw = (SW - 6) / 2, th = (SH - 6) / 2;
    FAM.forEach((P, i) => {
      const x = 2 + (i % 2) * (tw + 2), y = 2 + (i > 1 ? th + 2 : 0), k = ss(seg(t, TILES[i], TILES[i] + .2));
      g.save(); g.beginPath(); g.rect(x, y, tw, th); g.clip();
      if (k < 1) circ(g, x + tw / 2, y + th / 2, 4, `rgba(244,240,232,${.3 + .3 * Math.sin(t * 8)})`);
      g.globalAlpha *= k; g.fillStyle = P.bg; g.fillRect(x, y, tw, th); bust(g, x + tw / 2, y + th * .56, 6.4, P); g.restore();
    });
  } else if (s === 'fail') {
    g.fillStyle = '#2a2a34'; g.fillRect(0, 0, SW, SH);
    circ(g, U(.5), V(.36), 28, '#4a4a58'); g.strokeStyle = '#f4f0e8'; g.lineWidth = 5; g.lineCap = 'round';
    g.beginPath(); g.moveTo(U(.5) - 10, V(.36) - 10); g.lineTo(U(.5) + 10, V(.36) + 10); g.moveTo(U(.5) + 10, V(.36) - 10); g.lineTo(U(.5) - 10, V(.36) + 10); g.stroke();
    g.fillStyle = '#f4f0e8'; g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.font = '700 30px Figtree'; g.fillText(FAILED, U(.5), V(.84));
  }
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
  // her tablet, up close
  for (const C of CARDS) {
    const tb = tabAt(t, C.up); if (!tb.card) continue;
    const [c0, c1] = tb.card, al = Math.min(ss(seg(t, c0, c0 + .2)), 1 - ss(seg(t, c1 - .25, c1))), k = eo(seg(t, c0, c0 + .35));
    g.save(); g.globalAlpha = al; g.translate(C.x, C.y + (1 - k) * 30); g.rotate(-.03);
    g.shadowColor = 'rgba(0,0,0,.5)'; g.shadowBlur = 20; g.fillStyle = '#16161c'; g.beginPath(); g.roundRect(-CW / 2, -CH / 2, CW, CH, 18); g.fill(); g.shadowBlur = 0;
    g.strokeStyle = 'rgba(214,190,130,.55)'; g.lineWidth = 2; g.stroke();
    circ(g, -CW / 2 + 6.5, 0, 2.5, '#2e2e38');   // the camera dot on the bezel
    g.translate(-SW / 2, -SH / 2); g.save(); g.beginPath(); g.roundRect(0, 0, SW, SH, 6); g.clip();
    screen(g, tb.s, t, tb.a, C.up);
    if (tb.tap) {   // her finger: a press, then a ring that fades
      const x = tb.tap.u * SW, y = tb.tap.v * SH, q = tb.tap.k;
      if (q < 1) circ(g, x, y, 7 + q * 6, 'rgba(244,240,232,.75)');
      else { g.strokeStyle = `rgba(244,240,232,${.85 * (2 - q)})`; g.lineWidth = 3; g.beginPath(); g.arc(x, y, 14 + (q - 1) * 18, 0, Math.PI * 2); g.stroke(); }
    }
    g.restore(); g.restore();
  }
}
export const extraTexts = t => {
  const out = [];
  if (t >= T.lock && t < T.lockEnd) { out.push({ id: 'lock', text: LOCKED, x0: LOCK.x, y0: LOCK.y, x1: LOCK.x + LOCK.w, y1: LOCK.y + 66 }); out.push({ id: 'tm' + timer(t), text: timer(t), x0: LOCK.x, y0: LOCK.y + 66, x1: LOCK.x + LOCK.w, y1: LOCK.y + LOCK.h, pass: true }); }
  for (const C of CARDS) { const tb = tabAt(t, C.up); if (tb.card && tb.s === 'fail') out.push({ id: 'fail', text: FAILED, x0: C.x - SW / 2, y0: C.y + SH * .2, x1: C.x + SW / 2, y1: C.y + SH / 2 }); }
  return out;
};
