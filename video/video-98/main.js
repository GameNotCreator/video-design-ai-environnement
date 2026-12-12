// video-98 « Qui frappe ? » — page contract (render(t), DUR, READY, EV, TEXTS) for the lemo-opuscar render tools.
// Pure function of t: glowing white figures and line art on black (the reference's look, client 12/12), drawn in 2D.
import * as ST from './story.js';
import { seg, ss, eo, eio, clamp, lerp } from '/core/lib.js';
const { EN, A, B, CLIPS, capEnd, T, DUR, shotAt, clock, RING } = ST;

const W = 1080, H = 1920, CY = 930;                    // the scene's centre on screen; captions above it
const cv = document.getElementById('c'); cv.width = W; cv.height = H;
cv.style.width = (innerWidth || W) + 'px'; cv.style.height = (innerHeight || H) + 'px';
const g = cv.getContext('2d');
const WHITE = '#f3f3f3', LINE = 'rgba(235,235,235,.82)', DIM = 'rgba(200,200,200,.45)', FILL = '#121212', RED = '#C41919';
const CREAM = '#F5F0E8', ACC = '#F3EBA5', LOGO_BG = '#F9EBDE';
const CTA = EN ? 'Download now' : 'Télécharge maintenant';
let logo, badge;

// —— drawing helpers (world units; the camera transform scales them) ——
function glow(c, b) { g.shadowColor = c; g.shadowBlur = b; }
function noGlow() { g.shadowBlur = 0; g.shadowColor = 'rgba(0,0,0,0)'; }
function line(pts, w = 3, c = LINE, b = 8) {
  g.beginPath(); g.moveTo(pts[0], pts[1]); for (let i = 2; i < pts.length; i += 2) g.lineTo(pts[i], pts[i + 1]);
  g.strokeStyle = c; g.lineWidth = w; g.lineCap = 'round'; g.lineJoin = 'round'; glow('rgba(255,255,255,.5)', b); g.stroke(); noGlow();
}
function box(x, y, w, h, fill = FILL, c = LINE, lw = 3, r = 0) {
  g.beginPath(); r ? g.roundRect(x, y, w, h, r) : g.rect(x, y, w, h);
  g.fillStyle = fill; g.fill(); g.strokeStyle = c; g.lineWidth = lw; glow('rgba(255,255,255,.35)', 8); g.stroke(); noGlow();
}

// the figures: a round head on a rounded body, glowing (no face, as in the reference); hats tell them apart
function blob(x, y, s, o = {}) {
  const f = o.face ?? 1, a = o.alpha ?? 1; if (a <= 0) return;
  g.save(); g.globalAlpha = a;
  glow('rgba(255,255,255,.85)', 26 * Math.min(s, 2));
  g.fillStyle = WHITE; g.beginPath(); g.roundRect(x - 30 * s, y - 70 * s, 60 * s, 70 * s, [28 * s, 28 * s, 7 * s, 7 * s]); g.fill();
  const hx = x + (o.headDX ?? 0) * s, hy = y - 93 * s + (o.headDY ?? 0) * s;
  g.beginPath(); g.arc(hx, hy, 22 * s, 0, Math.PI * 2); g.fill();
  if (o.arm != null) {   // one arm, from the front shoulder: 0 = straight ahead, π/2 = up
    const sx = x + f * 16 * s, sy = y - 52 * s, L = (o.armLen ?? 32) * s;
    g.beginPath(); g.moveTo(sx, sy); g.lineTo(sx + f * Math.cos(o.arm) * L, sy - Math.sin(o.arm) * L);
    g.strokeStyle = WHITE; g.lineWidth = 11 * s; g.lineCap = 'round'; g.stroke();
  }
  noGlow();
  if (o.hat === 'cap') tricorne(hx, hy - 15 * s, s, f);
  if (o.hat === 'band') { g.fillStyle = '#6f7f96'; g.beginPath(); g.roundRect(hx - 22 * s, hy - 12 * s, 44 * s, 9 * s, 3 * s); g.fill(); g.beginPath(); g.moveTo(hx - f * 20 * s, hy - 8 * s); g.lineTo(hx - f * 34 * s, hy - 2 * s); g.lineTo(hx - f * 30 * s, hy + 6 * s); g.closePath(); g.fill(); }
  g.restore();
}
function tricorne(x, y, s, f) {   // the captain's pirate hat (the film's one accent colour), a small skull on the front
  g.save(); g.translate(x, y); g.scale(s, s);
  g.beginPath(); g.moveTo(-48, -14); g.quadraticCurveTo(-38, -4, -24, -8); g.quadraticCurveTo(-18, -30, 0, -31); g.quadraticCurveTo(18, -30, 24, -8);
  g.quadraticCurveTo(38, -4, 48, -14); g.quadraticCurveTo(44, 6, 0, 9); g.quadraticCurveTo(-44, 6, -48, -14); g.closePath();
  glow('rgba(196,25,25,.6)', 18); g.fillStyle = RED; g.fill(); noGlow();
  g.strokeStyle = 'rgba(255,205,195,.6)'; g.lineWidth = 1.8; g.stroke();
  g.fillStyle = '#8f1010'; g.beginPath(); g.moveTo(-30, 2); g.quadraticCurveTo(0, 10, 30, 2); g.lineTo(30, -2); g.quadraticCurveTo(0, 6, -30, -2); g.fill();
  g.fillStyle = '#f4f4f4'; g.beginPath(); g.arc(f * 3, -19, 5, 0, 7); g.fill(); g.fillRect(f * 3 - 3, -16, 6, 4.5);
  g.strokeStyle = '#f4f4f4'; g.lineWidth = 1.8; g.beginPath(); g.moveTo(f * 3 - 8, -10); g.lineTo(f * 3 + 8, -4); g.moveTo(f * 3 + 8, -10); g.lineTo(f * 3 - 8, -4); g.stroke();
  g.fillStyle = RED; g.beginPath(); g.arc(f * 3 - 2, -20, 1.3, 0, 7); g.arc(f * 3 + 2, -20, 1.3, 0, 7); g.fill();
  g.restore();
}

// —— the room seen from the side (floor y = 0, up is negative) ——
const DOOR_X = 140, CAPT_X = 212, BOAT_X = 468, DOCK = 330, F = 1.2;   // F: the figures' size in the room
function room(t, st) {
  line([-640, 0, DOCK, 0], 3);                                                // floor, then the dock
  line([-560, 0, -560, -340, DOOR_X, -340, DOOR_X, -238], 3);                 // back-left wall, ceiling, wall over the door
  // the door: a closed panel in the wall, a knob on each side
  box(DOOR_X - 7, -232, 14, 232, '#0d0d0d', LINE, 2.5);
  g.fillStyle = WHITE; glow('rgba(255,255,255,.8)', 8);
  for (const dx of [-13, 13]) { g.beginPath(); g.arc(DOOR_X + dx, -112, 3.4, 0, 7); g.fill(); } noGlow();
  // the window: night, the moon, stars; frost when it's freezing
  box(-440, -292, 104, 100, '#0b0b0b', LINE, 3); line([-388, -292, -388, -192], 2, DIM, 4); line([-440, -242, -336, -242], 2, DIM, 4);
  g.fillStyle = WHITE; glow('rgba(255,255,255,.9)', 10);
  g.beginPath(); g.arc(-410, -266, 11, 0, 7); g.fill(); g.fillStyle = '#0b0b0b'; noGlow(); g.beginPath(); g.arc(-405, -269, 10, 0, 7); g.fill();
  g.fillStyle = 'rgba(255,255,255,.8)'; for (const [sx, sy] of [[-360, -276], [-372, -220], [-420, -212], [-350, -206], [-428, -230]]) g.fillRect(sx, sy, 2.2, 2.2);
  if (st.frost) { g.strokeStyle = `rgba(220,235,255,${.55 * st.frost})`; g.lineWidth = 1.5;
    for (const [cx, cy, d] of [[-440, -292, 1], [-336, -192, -1], [-440, -192, 1], [-336, -292, -1]]) for (let k = 0; k < 4; k++) { g.beginPath(); g.moveTo(cx + d * 2, cy + (cy < -240 ? 2 : -2)); g.lineTo(cx + d * (10 + k * 5), cy + (cy < -240 ? 1 : -1) * (14 - k * 3)); g.stroke(); } }
  // the bed
  line([-528, 0, -528, -100], 4); line([-246, 0, -246, -64], 4);
  box(-528, -64, 282, 18, '#1d1d1d', LINE, 3, 3);
  // the nightstand, the clock, the phone propped against it
  box(-236, -84, 86, 84, FILL, LINE, 3); line([-236, -46, -150, -46], 2, DIM, 3);
  box(-232, -120, 54, 34, '#0b0b0b', 'rgba(245,245,245,.9)', 2.5, 7); line([-224, -86, -228, -80], 2); line([-186, -86, -182, -80], 2);
  g.save(); g.fillStyle = WHITE; glow('rgba(255,255,255,.9)', 10); g.font = '800 21px Figtree'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillText(clock(t), -205, -102); g.restore();
  if (st.ring) { const on = Math.floor(t * 8) % 2 === 0; if (on) { g.strokeStyle = 'rgba(255,255,255,.85)'; g.lineWidth = 2.2; glow('rgba(255,255,255,.8)', 8);
    for (const [a0, a1] of [[-2.7, -2.4], [-2.05, -1.8], [-1.35, -1.1], [-.75, -.45]]) { const a = (a0 + a1) / 2; g.beginPath(); g.moveTo(-205 + Math.cos(a) * 40, -103 + Math.sin(a) * 30); g.lineTo(-205 + Math.cos(a) * 52, -103 + Math.sin(a) * 40); g.stroke(); } noGlow(); } }
  if (!st.phoneInHand) phone(-172, -118, 18, 32, st.lock);
  // outside: the dock posts, the water
  line([DOCK, 0, DOCK, 22], 3, DIM, 4); line([DOCK - 60, 0, DOCK - 60, 22], 3, DIM, 4);
  for (let k = 0; k < 7; k++) { const wx = DOCK + 30 + k * 40 + Math.sin(t * 1.3 + k) * 6; line([wx, 20, wx + 22, 20], 2, 'rgba(200,210,225,.35)', 4); }
}
function phone(x, y, w, h, lock = 0, lit = 0) {
  box(x, y, w, h, '#0a0a0a', 'rgba(235,235,235,.85)', 2, 3);
  if (lit) { g.fillStyle = `rgba(205,225,255,${.85 * lit})`; glow('rgba(190,215,255,.9)', 22); g.fillRect(x + 2.5, y + 3, w - 5, h - 6); noGlow(); }
  if (lock > 0) {   // the screen lights with a red padlock: the phone is locked
    g.save(); g.globalAlpha = lock; g.fillStyle = 'rgba(40,6,6,.9)'; g.fillRect(x + 2.5, y + 3, w - 5, h - 6);
    const cx = x + w / 2, cy = y + h / 2 + 2; glow('rgba(196,25,25,.9)', 14); g.fillStyle = RED; g.fillRect(cx - 5, cy - 2, 10, 8);
    g.strokeStyle = RED; g.lineWidth = 2; g.beginPath(); g.arc(cx, cy - 2, 3.6, Math.PI, 0); g.stroke(); noGlow(); g.restore();
  }
}
function boat(x, y, s, a = 1, sailor = true) {
  if (a <= 0) return; g.save(); g.globalAlpha = a; g.translate(x, y); g.scale(s, s);
  if (sailor) blob(-46, -22, .72, { hat: 'band', face: -1 });
  g.beginPath(); g.moveTo(-104, -30); g.lineTo(104, -30); g.lineTo(78, 0); g.lineTo(-78, 0); g.closePath();
  g.fillStyle = '#151515'; g.fill(); g.strokeStyle = LINE; g.lineWidth = 3; glow('rgba(255,255,255,.4)', 8); g.stroke(); noGlow();
  line([4, -30, 4, -228], 3.5);
  g.beginPath(); g.moveTo(10, -218); g.quadraticCurveTo(70, -150, 92, -60); g.lineTo(10, -60); g.closePath();
  g.fillStyle = '#262626'; g.fill(); g.strokeStyle = 'rgba(240,240,240,.9)'; g.lineWidth = 3; glow('rgba(255,255,255,.55)', 12); g.stroke(); noGlow();
  g.fillStyle = RED; g.beginPath(); g.moveTo(4, -228); g.lineTo(-26, -220); g.lineTo(4, -212); g.fill();
  g.restore();
}
function knockMarks(t, k0, x, y) {   // three knocks, each a pair of short arcs by the door
  for (let i = 0; i < 3; i++) { const u = seg(t, k0 + i * .2, k0 + i * .2 + .28); if (u <= 0 || u >= 1) continue;
    g.strokeStyle = `rgba(255,255,255,${.9 * (1 - u)})`; g.lineWidth = 2.6; glow('rgba(255,255,255,.8)', 8);
    for (const r of [10, 18]) { g.beginPath(); g.arc(x, y, r + u * 8, -.7, .7); g.stroke(); g.beginPath(); g.arc(x, y, r + u * 8, Math.PI - .7, Math.PI + .7); g.stroke(); } noGlow(); }
}
const knockArm = (t, k0) => { let a = .25; for (let i = 0; i < 3; i++) { const u = seg(t, k0 + i * .2 - .08, k0 + i * .2 + .1); if (u > 0 && u < 1) a = .25 + Math.sin(u * Math.PI) * .45; } return a; };

// the hero in bed: his head on the pillow, the blanket over him
function inBed(t, o = {}) {
  const hx = -488 + (o.dx ?? 0), hy = -84 + (o.dy ?? 0);
  if (o.phone) {   // the phone held over his face, its light on him
    const pl = o.phone;
    const gl = g.createRadialGradient(hx + 18, hy - 30, 4, hx + 18, hy - 30, 90); gl.addColorStop(0, `rgba(170,200,255,${.22 * pl})`); gl.addColorStop(1, 'rgba(170,200,255,0)');
    g.fillStyle = gl; g.fillRect(hx - 90, hy - 130, 200, 200);
  }
  g.fillStyle = '#d8d8d8'; g.beginPath(); g.ellipse(-490, -70, 32, 9, 0, 0, 7); g.fill();
  if (!o.empty) { glow('rgba(255,255,255,.85)', 22); g.fillStyle = WHITE; g.beginPath(); g.arc(hx, hy, 25, 0, 7); g.fill(); noGlow(); }
  if (o.phone) {
    g.strokeStyle = WHITE; g.lineWidth = 10; g.lineCap = 'round'; glow('rgba(255,255,255,.8)', 14);
    g.beginPath(); g.moveTo(-440, -70); g.lineTo(-452, -118); g.stroke(); noGlow();
    phone(-470, -150, 24, 38, 0, o.phone);
  }
  // the blanket: a grey hump with a light edge
  g.beginPath(); g.moveTo(-466, -62); g.quadraticCurveTo(-452, -104, -400, -102); g.quadraticCurveTo(-330, -98, -300, -86); g.quadraticCurveTo(-262, -76, -256, -62); g.closePath();
  g.fillStyle = o.empty ? '#4a4a4a' : '#7a7a7a'; g.fill(); g.strokeStyle = 'rgba(255,255,255,.8)'; g.lineWidth = 2.5; glow('rgba(255,255,255,.45)', 10); g.stroke(); noGlow();
  if (o.breath) for (let k = 0; k < 3; k++) { const u = ((t * .7 + k / 3) % 1); g.fillStyle = `rgba(225,235,255,${.35 * Math.sin(u * Math.PI) * o.breath})`;
    g.beginPath(); g.arc(hx + 26 + u * 26, hy - 6 - u * 34, 5 + u * 9, 0, 7); g.fill(); }
}

function sideScene(t, S) {
  const st = { frost: 0, ring: RING(t), lock: 0, phoneInHand: false };
  if (S.id === 'cold') st.frost = ss(seg(t, S.a, S.a + .6));
  if (S.id === 'up') st.lock = ss(seg(t, A[15] + .45, A[15] + .75));
  if (S.id === 'snooze') st.phoneInHand = true;
  room(t, st);
  // the ship at the dock (only while he's here)
  if (['knock', 'ask', 'hear', 'snooze', 'remember', 'dream', 'up'].includes(S.id)) boat(BOAT_X, 18, .85, 1);
  // the captain outside the door
  if (S.id === 'knock') blob(CAPT_X, 0, F, { face: -1, hat: 'cap', arm: knockArm(t, .35) });
  if (S.id === 'ask') blob(CAPT_X, 0, F, { face: -1, hat: 'cap', arm: .55 + .25 * Math.sin(t * 3.2) });
  if (S.id === 'hear' || S.id === 'dream') blob(CAPT_X, 0, F, { face: -1, hat: 'cap', arm: knockArm(t, S.id === 'hear' ? A[7] + .1 : A[14] + .1) });
  if (S.id === 'snooze') {   // he waits, then turns back to his ship
    const go = eio(seg(t, A[8] + 1.05, A[9] - .05)), x = lerp(CAPT_X, 400, go), bob = go > 0 && go < 1 ? Math.abs(Math.sin(t * 9)) * 4 : 0;
    blob(x, -bob, F, { face: go > 0 ? 1 : -1, hat: 'cap', arm: go > 0 ? null : -.9 });
  }
  if (S.id === 'remember') blob(CAPT_X, 0, F, { face: -1, hat: 'cap', alpha: ss(seg(t, A[13] + .3, A[13] + .7)), arm: .3 });
  if (S.id === 'up') blob(CAPT_X, 0, F, { face: -1, hat: 'cap', arm: .2 });
  if (S.id === 'knock') knockMarks(t, .35, DOOR_X + 22, -130);
  if (S.id === 'hear') knockMarks(t, A[7] + .1, DOOR_X + 22, -130);
  if (S.id === 'dream') knockMarks(t, A[14] + .1, DOOR_X + 22, -130);
  // the hero
  if (S.id === 'ask') blob(30, 0, F, { face: 1, headDY: Math.sin(t * 2) * .6 });
  if (S.id === 'knock') { const u = eo(seg(t, A[0] + 1.6, A[0] + 2.4)); if (u > 0) blob(lerp(-130, 20, u), 0, F, { face: 1, alpha: u }); }
  if (['night', 'six', 'remember'].includes(S.id)) inBed(t);
  if (S.id === 'cold') inBed(t, { breath: ss(seg(t, S.a + .2, S.a + .8)), dx: Math.sin(t * 40) * .8 * ss(seg(t, A[5] + .3, A[5] + .6)) });
  if (S.id === 'hear') inBed(t, { dy: -10 * eo(seg(t, A[7] + .5, A[7] + .9)), dx: 6 * eo(seg(t, A[7] + .5, A[7] + .9)) });
  if (S.id === 'dream') inBed(t, { dy: -6 });
  if (S.id === 'snooze') inBed(t, { phone: ss(seg(t, A[8] + .2, A[8] + .5)) });
  if (S.id === 'up') {   // out of bed, to the door
    inBed(t, { empty: true });
    const u = eio(seg(t, A[15] + .1, A[15] + 1.0)), bob = u > 0 && u < 1 ? Math.abs(Math.sin(t * 9)) * 4 : 0;
    blob(lerp(-215, 60, u), -bob, F, { face: 1 });
  }
}

// —— the open doorway, from inside ——
function frontScene(t, S) {
  const open = S.id === 'door' ? eo(seg(t, A[9] + .05, A[9] + .6)) : eo(seg(t, A[16] + .02, A[16] + .45));
  line([-700, 0, 700, 0], 3);
  // outside, through the doorway: the night sea, the horizon
  g.save(); g.beginPath(); g.rect(-120, -380, 240, 380); g.clip();
  g.fillStyle = '#0c0d10'; g.fillRect(-120, -380, 240, 380);
  g.fillStyle = 'rgba(255,255,255,.75)'; for (const [sx, sy] of [[-80, -330], [-30, -300], [50, -345], [90, -290], [-100, -250]]) g.fillRect(sx, sy, 2.2, 2.2);
  line([-120, -150, 120, -150], 2, 'rgba(210,220,235,.55)', 6);
  for (let k = 0; k < 6; k++) { const wx = -110 + k * 44 + Math.sin(t * 1.2 + k) * 5; line([wx, -110 + k % 2 * 30, wx + 18, -110 + k % 2 * 30], 1.6, 'rgba(200,210,225,.3)', 3); }
  if (S.id === 'door') {   // the ship already far away; a ring finds the sail; then nothing
    const away = seg(t, A[9], A[11] + .3), a = 1 - ss(seg(t, A[11] - .1, A[11] + .35));
    boat(lerp(10, 70, away), -150, lerp(.17, .09, away), a);
    const r = ss(seg(t, A[10] + .1, A[10] + .5)) * a;
    if (r > 0) { g.strokeStyle = `rgba(255,255,255,${.9 * r})`; g.lineWidth = 2.4; glow('rgba(255,255,255,.9)', 10); g.beginPath(); g.arc(lerp(10, 70, away) + 3, -150 - 16 * lerp(.17, .09, away) / .17, 26, 0, Math.PI * 2 * r); g.stroke(); noGlow(); }
  }
  if (S.id === 'open') boat(85, -150, .3, 1);
  g.restore();
  // the frame and the door, swung open towards us
  line([-120, 0, -120, -380, 120, -380, 120, 0], 4);
  const px = lerp(120, -215, open), top = lerp(-380, -412, open), bot = lerp(0, 26, open);
  g.beginPath(); g.moveTo(-120, 0); g.lineTo(-120, -380); g.lineTo(px < -120 ? px : -120 + (px + 120), top); g.lineTo(px < -120 ? px : -120 + (px + 120), bot); g.closePath();
  g.fillStyle = '#101010'; g.fill(); g.strokeStyle = LINE; g.lineWidth = 3; glow('rgba(255,255,255,.4)', 8); g.stroke(); noGlow();
  if (open > .3) { g.fillStyle = WHITE; glow('rgba(255,255,255,.8)', 8); g.beginPath(); g.arc(lerp(-120, px, .82), -190, 4, 0, 7); g.fill(); noGlow(); }
  // the captain in the doorway (second time), the hero from behind
  if (S.id === 'open') {
    const shake = ss(seg(t, A[16] + .55, A[16] + .85));
    blob(-6, 0, 1.25, { face: 1, hat: 'cap', arm: lerp(-.9, -.1, shake), armLen: 40, alpha: ss(seg(t, A[16] + .1, A[16] + .4)) });
    blob(118, 112, 2.25, { face: -1, arm: lerp(-1.0, -.05, shake), armLen: 36 });
  } else blob(118, 112, 2.25, { face: -1 });
}

// —— captions: the pill (start of the sentence) above the big line ——
const CAP = { x: 500, pill: 306, big: 404, maxW: 880 };
function fitBig(text) {
  for (let s = 88; s >= 62; s -= 2) { g.font = `900 ${s}px Figtree`; if (g.measureText(text).width <= CAP.maxW) return { s, lines: [text] }; }
  const w = text.split(' '), m = Math.ceil(w.length / 2); g.font = '900 70px Figtree'; return { s: 70, lines: [w.slice(0, m).join(' '), w.slice(m).join(' ')] };
}
function capAt(t) { for (let k = CLIPS.length - 1; k >= 0; k--) if (t >= CLIPS[k].a - .04 || k === 0) return t < capEnd(k) ? k : -1; return -1; }   // the hook is on screen from frame 0
function captions(t) {
  const k = capAt(t); if (k < 0) return; const c = CLIPS[k];
  const u = k === 0 ? 1 : eo(seg(t, c.a - .04, c.a + .1)), sc = lerp(.94, 1, u);
  g.save(); g.textAlign = 'center'; g.textBaseline = 'middle';
  if (c.pill) {
    g.font = '800 25px Figtree'; const pw = g.measureText(c.pill).width + c.pill.length * 2.5 + 40;
    g.globalAlpha = 1; g.strokeStyle = 'rgba(255,255,255,.9)'; g.lineWidth = 2.4; g.fillStyle = '#000';
    g.beginPath(); g.roundRect(CAP.x - pw / 2, CAP.pill - 22, pw, 44, 22); g.fill(); g.stroke();
    g.fillStyle = WHITE; g.letterSpacing = '2.5px'; g.fillText(c.pill, CAP.x, CAP.pill + 1); g.letterSpacing = '0px';
  }
  const F = fitBig(c.big); g.font = `900 ${F.s}px Figtree`;
  g.translate(CAP.x, CAP.big); g.scale(sc, sc); g.globalAlpha = u;
  g.fillStyle = c.accent ? ACC : WHITE; glow(c.accent ? 'rgba(243,235,165,.7)' : 'rgba(255,255,255,.45)', 22);
  F.lines.forEach((L, i) => g.fillText(L, 0, (i - (F.lines.length - 1) / 2) * F.s * 1.08));
  g.restore(); noGlow();
}

// the end card (client, 08/12): the real logo on its cream rounded square, « Télécharge maintenant », Apple's badge
const ICON = { cx: 540, cy: 690, s: 320, r: .22 }, CTA_Y = 1000, BADGE = { w: 440, y: 1062 };
function endCard(t) {
  if (t < T.card) return;
  const { cx, cy } = ICON;
  const bg = g.createRadialGradient(cx, cy - 60, 30, cx, cy, 1300);
  bg.addColorStop(0, '#151215'); bg.addColorStop(.4, '#0C0A0C'); bg.addColorStop(1, '#040304');
  g.fillStyle = bg; g.fillRect(0, 0, W, H);
  const la = ss(seg(t, T.logo, T.logo + .45)), S = ICON.s * lerp(.97, 1, eo(seg(t, T.logo, T.logo + .6))), R = S * ICON.r;
  const gl = g.createRadialGradient(cx, cy + 240, 10, cx, cy + 240, 320);
  gl.addColorStop(0, `rgba(140,20,22,${.18 * la})`); gl.addColorStop(1, 'rgba(140,20,22,0)');
  g.fillStyle = gl; g.fillRect(0, cy - 120, W, 760);
  g.save(); g.globalAlpha = la; g.shadowColor = 'rgba(0,0,0,.8)'; g.shadowBlur = 80; g.shadowOffsetY = 20;
  g.fillStyle = LOGO_BG; g.beginPath(); g.roundRect(cx - S / 2, cy - S / 2, S, S, R); g.fill();
  g.shadowColor = 'rgba(0,0,0,0)'; g.shadowBlur = 0; g.shadowOffsetY = 0;
  g.beginPath(); g.roundRect(cx - S / 2, cy - S / 2, S, S, R); g.clip();
  g.imageSmoothingQuality = 'high'; g.drawImage(logo, cx - S / 2, cy - S / 2, S, S); g.restore();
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
  g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; noGlow();
  g.fillStyle = '#000'; g.fillRect(0, 0, W, H);
  if (t < T.card) {
    // the soft vertical beam of the reference, from the top down through the captions
    const bm = g.createLinearGradient(440, 0, 640, 0); bm.addColorStop(0, 'rgba(255,255,255,0)'); bm.addColorStop(.5, 'rgba(255,255,255,.05)'); bm.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = bm; g.fillRect(440, 0, 200, 1250);
    const S = shotAt(t), [cx, cy, z0, z1] = S.cam, z = lerp(z0, z1, ss(seg(t, S.a, S.b)));
    g.setTransform(z, 0, 0, z, 540 - cx * z, CY - cy * z);
    S.set === 'side' ? sideScene(t, S) : frontScene(t, S);
    g.setTransform(1, 0, 0, 1, 0, 0); noGlow(); g.globalAlpha = 1;
    // a soft vignette to black at the edges of the scene band
    const vg = g.createRadialGradient(540, CY, 300, 540, CY, 900); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,.65)');
    g.fillStyle = vg; g.fillRect(0, 0, W, H);
    captions(t);
    const fo = seg(t, T.card - .35, T.card); if (fo > 0) { g.fillStyle = `rgba(0,0,0,${ss(fo)})`; g.fillRect(0, 0, W, H); }
  }
  endCard(t);
};
window.TEXTS = t => {
  // the captions are the subtitle bar (each one is a voice line, held as long as it is spoken): readcheck.mjs says not to
  // report it; their pace is checked against the voice instead (≤ 17 characters per second, see TREATMENT.md)
  const out = [];
  if (t >= T.logo + .2) out.push({ id: 'cta', text: CTA, x0: 100, y0: CTA_Y - 70, x1: 980, y1: CTA_Y + 20 });
  return out;
};
window.EV = ST.EVENTS.slice().sort((a, b) => a.t - b.t);

await Promise.all([document.fonts.load('900 80px Figtree'), document.fonts.load('800 25px Figtree')]);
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
