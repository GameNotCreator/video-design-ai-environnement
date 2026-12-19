// A speaker in a dark suit, flat 2D (round head, hands that talk), for the reels where a man speaks to camera.
// speaker(x, y, s, o): (x, y) = base of the neck, s = scale (head ≈ 100*s wide). o: { f: facing -1 (left) … 1 (right),
//   ga / gb: gesture of the hand on the viewer's right / left (null = out of frame), open: mouth 0…1, nod, tilt, beat,
//   slim (body width factor), hair (colour), hairTop (true = full hair, false = bald top), young (a fringe, no cheek lines), suit, tie, tee (true = a crew-neck top, no shirt or tie), mid: fn drawn between the body and the arms
//   (a word the hands and head pass in front of), rim: rim-light colour }
// Gestures: chin, finger, open, point, ok, hold, low. Our tie is the film's one red.
import { g, RED, lerp, ln, ell, rr } from './kit.js';

const SK0 = '#e2bea6', SK1 = '#c99a80', SK2 = '#8e6150', LINE = 'rgba(80,40,30,.45)';
export const GEST = {
  chin: { x: 34, y: -26, k: 'fist', r: -.5 },
  finger: { x: 112, y: -66, k: 'finger', r: -.15 },
  open: { x: 168, y: 84, k: 'open', r: .35 },
  point: { x: 250, y: 6, k: 'point', r: 1.35 },
  ok: { x: 116, y: 34, k: 'ok', r: -.1 },
  hold: { x: 70, y: 70, k: 'fist', r: 0 },
  low: { x: 150, y: 190, k: 'open', r: .6 },
};
export function hand(x, y, kind, r, side) {
  g.save(); g.translate(x, y); g.rotate(r * side); g.scale(side, 1);
  if (kind === 'open') {
    for (let i = 0; i < 4; i++) { g.save(); g.rotate(-.42 + i * .26); rr(-5.5, -62, 11, 38, 5.5, SK1); g.restore(); }
    g.save(); g.rotate(-1.15); rr(-6, -44, 12, 30, 6, SK1); g.restore();
    rr(-21, -32, 42, 40, 15, SK1); ln([-10, -22, 8, -24], 2, LINE);
  } else {
    rr(-21, -36, 42, 42, 15, SK1); for (let i = 0; i < 3; i++) ln([-12 + i * 11, -36, -12 + i * 11, -28], 2, LINE);
    if (kind === 'finger') rr(-19, -84, 12, 50, 6, SK1);
    if (kind === 'point') { g.save(); g.rotate(1.57); rr(-6, -72, 12, 44, 6, SK1); g.restore(); }
    if (kind === 'ok') { g.strokeStyle = SK1; g.lineWidth = 9; g.beginPath(); g.arc(-12, -46, 12, 0, 6.283); g.stroke(); for (let i = 0; i < 3; i++) rr(-2 + i * 10, -74, 10, 40, 5, SK1); }
  }
  g.restore();
}
function arm(sx, sy, w, side, suit, rim, cuff = true) {   // a sleeve from the shoulder to the wrist, bent at the elbow
  const ex = w.ex != null ? w.ex * side : sx + (w.x * side - sx) * .25 + side * 46, ey = w.ey ?? Math.max(sy, w.y) + 130;   // a gesture may set its elbow (ex, ey)
  g.lineCap = 'round'; g.beginPath(); g.moveTo(sx, sy); g.quadraticCurveTo(ex, ey, w.x * side, w.y + 20);
  g.strokeStyle = suit; g.lineWidth = 52; g.stroke();
  g.strokeStyle = rim; g.lineWidth = 3; g.beginPath(); g.moveTo(sx - side * 24, sy); g.quadraticCurveTo(ex - side * 26, ey - 10, w.x * side - side * 22, w.y + 24); g.stroke();
  if (cuff) ell(w.x * side, w.y + 14, 17, 11, '#eef0f4', side * w.r);
}
export function speaker(x, y, s, o = {}) {
  const f = o.f || 0, suit = o.suit || '#161b24', rim = o.rim || 'rgba(170,190,255,.5)', beat = o.beat || 0, sl = o.slim || 1;
  g.save(); g.translate(x, y); g.scale(s, s);
  g.save(); g.scale(sl, 1);   // slim < 1 narrows the body
  // the jacket, the shirt, our red tie, the lapels
  g.fillStyle = suit; g.beginPath(); g.moveTo(-40, -2); g.quadraticCurveTo(-120, 6, -134, 48); g.lineTo(-158, 560); g.lineTo(158, 560); g.lineTo(134, 48); g.quadraticCurveTo(120, 6, 40, -2); g.closePath(); g.fill();
  g.strokeStyle = rim; g.lineWidth = 3; g.beginPath(); g.moveTo(-40, -2); g.quadraticCurveTo(-120, 6, -134, 48); g.lineTo(-158, 560); g.stroke();
  if (o.tee) { g.strokeStyle = 'rgba(0,0,0,.45)'; g.lineWidth = 7; g.beginPath(); g.ellipse(0, 2, 34, 16, 0, 0, Math.PI); g.stroke(); }   // a crew-neck top
  else {
    g.fillStyle = '#e9ecf2'; g.beginPath(); g.moveTo(-30, -4); g.lineTo(30, -4); g.lineTo(0, 150); g.closePath(); g.fill();
    g.fillStyle = o.tie || RED; g.beginPath(); g.moveTo(-10, 10); g.lineTo(10, 10); g.lineTo(7, 26); g.lineTo(-7, 26); g.closePath(); g.fill();
    g.beginPath(); g.moveTo(-7, 26); g.lineTo(7, 26); g.lineTo(16, 136); g.lineTo(0, 156); g.lineTo(-16, 136); g.closePath(); g.fill();
    for (const sd of [-1, 1]) { ln([sd * 30, -4, sd * 64, 40, sd * 26, 96, sd * 2, 176], 4, 'rgba(0,0,0,.55)'); ln([sd * 30, -4, sd * 64, 40], 2, rim); }
  }
  g.restore();
  if (o.mid) { g.save(); g.scale(1 / s, 1 / s); g.translate(-x, -y); o.mid(); g.restore(); }
  // arms and hands (behind the head when raised high)
  for (const [gk, side] of [[o.ga, 1], [o.gb, -1]]) {
    if (!gk) continue; const G = GEST[gk], w = { ...G, y: G.y - beat * 12 };
    arm(side * 118 * sl, 44, w, side, suit, rim, !o.tee); hand(w.x * side, w.y, G.k, G.r, side);
  }
  // the head: neck, ears, skull, hair, face turned by f
  g.save(); g.translate(0, -beat * 3 + (o.nod || 0)); g.rotate(o.tilt || 0);
  g.fillStyle = SK2; g.beginPath(); g.moveTo(-24, -44); g.lineTo(24, -44); g.lineTo(28, 4); g.lineTo(-28, 4); g.closePath(); g.fill();
  const hx = f * 6, fx = hx + f * 20, sp = 19 * (1 - .4 * Math.abs(f));
  ell(hx - f * 8, -100, 54, 60, o.hair || '#dedad3');
  if (f > -.25) ell(hx - 50 + f * 6, -92, 10, 17, SK2);   // the ears over the hair: turned left, only the right one shows (and the reverse)
  if (f < .25) ell(hx + 50 + f * 6, -92, 10, 17, SK2);
  const gr = g.createLinearGradient(hx - 50, -150, hx + 50, -40); gr.addColorStop(0, SK0); gr.addColorStop(1, SK1);
  g.fillStyle = gr; g.beginPath(); g.ellipse(hx, -95, 49, 62, 0, 0, 6.283); g.fill();
  if (o.hairTop) { g.save(); g.beginPath(); g.ellipse(hx, -95, 49, 62, 0, 0, 6.283); g.clip(); ell(hx - f * 8, -150, 62, 34, o.hair);
    if (o.young) { g.fillStyle = o.hair; g.beginPath(); g.moveTo(hx - 52, -108); g.quadraticCurveTo(hx - 14 + f * 10, -134, hx + 52, -114); g.lineTo(hx + 52, -170); g.lineTo(hx - 52, -170); g.closePath(); g.fill(); }   // a fringe
    g.restore(); }
  ln([fx - sp - 11, -113, fx - sp + 9, -116], 4.5, o.hair || '#cfcac2'); ln([fx + sp - 9, -116, fx + sp + 11, -113], 4.5, o.hair || '#cfcac2');
  ell(fx - sp, -101, 4.5, 3.6, '#2a1d19'); ell(fx + sp, -101, 4.5, 3.6, '#2a1d19');
  ln([fx + f * 5, -98, fx + 5 + f * 8, -77, fx - 3 + f * 6, -75], 3, LINE);
  ell(fx + f * 3, -59, 12 - 2 * Math.abs(f), 1.6 + 7 * (o.open || 0), '#4a2420');
  if (!o.young) { ln([fx - sp - 4, -84, fx - sp + 2, -70], 2, 'rgba(80,40,30,.25)'); ln([fx + sp + 4, -84, fx + sp - 2, -70], 2, 'rgba(80,40,30,.25)'); }   // cheek lines (older)
  g.restore();
  g.restore();
}
// the mouth and the beat from the voice's word times [[start, end], …]
export function voice(t, words) {
  let open = 0, last = -9;
  for (const [a, b] of words) { if (a <= t) last = a; if (t >= a && t < b) open = Math.sin(Math.PI * (t - a) / Math.max(.08, b - a)); }
  return { open: Math.max(0, open), beat: Math.exp(-Math.max(0, t - last) * 7) * (t - last < 1.5 ? 1 : 0) };
}
// a hand from below holding a phone (the palm behind it, thumb and fingertips over its edges); call before / after the phone
export function holdBack(x, y, s, suit = '#161b24', cuff = '#eef0f4') {   // the sleeve from the bottom right, the cuff (null = none), the palm behind the phone
  g.save(); g.translate(x, y); g.scale(s, s);
  g.lineCap = 'round'; g.strokeStyle = suit; g.lineWidth = 96; g.beginPath(); g.moveTo(150, 420); g.lineTo(40, 190); g.stroke();
  if (cuff) ell(36, 168, 52, 20, cuff, -.45); ell(14, 112, 66, 58, SK1); g.restore();
}
export function holdFront(x, y, s) {   // the thumb over the left edge, three fingertips over the right edge
  g.save(); g.translate(x, y); g.scale(s, s);
  g.save(); g.translate(-58, 70); g.rotate(-.35); rr(-13, -46, 26, 70, 13, SK0); g.restore();
  for (let i = 0; i < 3; i++) rr(46, 18 + i * 28, 26, 22, 11, SK1);
  g.restore();
}
export function lerpG(a, b, k) { return { x: lerp(a.x, b.x, k), y: lerp(a.y, b.y, k) }; }
