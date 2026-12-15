// video-123 « One more scroll » — an original film on the idea of a reel the client sent (a creature hooked on a reward,
// each high shorter and paler, its world turning gray then dark). Ours: a little student and his phone. Four pings, the
// phone's badge counts them; the world drains a little more after each high; he crawls toward the fourth one, and the phone
// locks (red padlock, 59:59); the colour comes back and he gets up. Then the end card. Everything is drawn in code.
import * as ST from './story.js';
import { seg, ss, eo, eio, clamp, lerp } from '/core/lib.js';
const { PING, HIGH, CRASH, DARK, REACH, LOCK, WARM, RISE, HOOK, LOCKTXT, T, DUR } = ST;

const W = 1080, H = 1920, GY = 1270, FX = 340;
const NOCAP = new URLSearchParams(location.search).get('nocap') === '1';
const cv = document.getElementById('c'); cv.width = W; cv.height = H;
const g = cv.getContext('2d');
const RED = '#C41919', CREAM = '#F5F0E8', LOGO_BG = '#F9EBDE', CTA = 'Download now', INK = '#1b1b1b', GOLD = '#f2a93b';
const PAL = ['#ff4f8b', '#ffb03a', '#35d0c4', '#8c5cff'];
let logo, badge;

// ———————————————————— helpers ————————————————————
const hex = c => { const n = parseInt(c.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const mix = (a, b, k) => { const A = hex(a), B = hex(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * clamp(k, 0, 1)).toString(16).padStart(2, '0')).join(''); };
const rgba = (c, a) => { const [r, gg, b] = hex(c); return `rgba(${r},${gg},${b},${a})`; };
const lum = c => { const [r, gg, b] = hex(c); return (.2126 * r + .7152 * gg + .0722 * b) / 255; };
function keys(K, t) { if (t <= K[0][0]) return K[0][1]; for (let i = 1; i < K.length; i++) if (t <= K[i][0]) return mix(K[i - 1][1], K[i][1], ss(seg(t, K[i - 1][0], K[i][0]))); return K[K.length - 1][1]; }
function h2(x, y) { let n = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263); n = Math.imul(n ^ (n >>> 13), 1274126177); return ((n ^ (n >>> 16)) >>> 0) / 4294967296; }
function noGlow() { g.shadowBlur = 0; g.shadowColor = 'rgba(0,0,0,0)'; g.shadowOffsetY = 0; }
function rr(x, y, w, h, r, f) { g.beginPath(); g.roundRect(x, y, w, h, r); g.fillStyle = f; g.fill(); }
function ell(x, y, rx, ry, f, rot = 0) { g.beginPath(); g.ellipse(x, y, Math.max(.1, rx), Math.max(.1, ry), rot, 0, Math.PI * 2); g.fillStyle = f; g.fill(); }
function glow(x, y, r, col, a) { const gr = g.createRadialGradient(x, y, 1, x, y, r); gr.addColorStop(0, rgba(col, a)); gr.addColorStop(.45, rgba(col, a * .4)); gr.addColorStop(1, rgba(col, 0)); g.fillStyle = gr; g.fillRect(x - r, y - r, 2 * r, 2 * r); }
const V = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k)];

// ———————————————————— the world's state ————————————————————
const BG = [[0, '#f7f5f0'], [8.4, '#f7f5f0'], [11.5, '#eae9e5'], [17.5, '#e3e2de'], [19.6, '#c9c8c4'], [23.4, '#bdbcb8'], [24.4, '#5c5c5a'], [28.0, '#2a2a29']];
const FILL = [[0, '#ffffff'], [8.4, '#ffffff'], [11.5, '#ededed'], [17.5, '#e6e6e6'], [19.6, '#ababab'], [23.4, '#9c9c9c'], [24.4, '#3c3c3c'], [28.0, '#191919']];
const WARMBG = '#f4ecdc';
const highA = (t, h) => ss(seg(t, h[0], h[0] + .5)) * (1 - ss(seg(t, h[1], h[2])));
const warmK = t => eo(seg(t, WARM, WARM + 1.4));

// ———————————————————— the little student: pose(t) ————————————————————
const SH = [30, -282], UA = 96, LA = 96;   // shoulder (torso frame), upper / lower arm
const HANG = [46, -122], LOW = [104, -196], FACE = [120, -332], GROUND = [194, -201], REACHF = [44, -462], PULL = [70, -300], FLING = [60, -460];
function crawlX(t) {   // three crawl cycles between the crash and the fourth ping: reach, then slide 12 px
  const c = clamp((t - (DARK + .6)) / 1.6, 0, 3); const i = Math.floor(c), f = c - i; return 12 * (Math.min(i, 3) + (i < 3 ? ss(seg(f, .5, 1)) : 0));
}
function pose(t) {
  const P = { x: FX, dy: 0, lie: 0, lean: 0, walk: null, head: 0, hand: HANG, mood: 'flat', jit: 0, inHand: false };
  if (t < 1.9) { const k = seg(t, 0, 1.9), e = 1 - Math.pow(1 - k, 1.7); P.x = lerp(150, FX, e); P.walk = (P.x - 150) / 30; }
  // the first ping: he bends, picks it up, brings it to his face
  P.lean = .72 * ss(seg(t, 2.15, 2.55)) * (1 - ss(seg(t, 2.65, 3.05)));
  if (t >= 2.0 && t < 3.4) {
    P.hand = t < 2.55 ? V(HANG, GROUND, ss(seg(t, 2.15, 2.55))) : t < 3.05 ? V(GROUND, LOW, ss(seg(t, 2.55, 3.05))) : V(LOW, FACE, ss(seg(t, 3.05, 3.35)));
    P.head = .28 * ss(seg(t, 2.0, 2.3)) * (1 - ss(seg(t, 3.0, 3.3)));
  }
  P.inHand = t >= 2.55 && t < CRASH + .02;
  // the highs: he floats, leans back; he smiles at the first two only
  HIGH.forEach((h, i) => {
    const A = highA(t, h); if (A <= 0) return;
    P.dy -= h[4] * A + Math.sin((t - h[0]) * 2.2) * 8 * A; P.lean -= .12 * A * h[3]; P.head -= .1 * A;
    if (i < 2 && A > .3) P.mood = 'smile';
  });
  if (t >= 3.3 && t < 8.4) P.hand = FACE;
  // after the first high: he looks at the dead phone, shakes it, lowers it, looks around
  if (t >= 8.4 && t < 12.8) {
    P.hand = t < 10.4 ? V(FACE, LOW, ss(seg(t, 8.4, 9.2))) : V(LOW, HANG, ss(seg(t, 10.4, 10.9)));
    if (t > 9.6 && t < 10.0) P.hand = [P.hand[0] + Math.sin(t * 42) * 10, P.hand[1]];
    P.head = .25 * (1 - ss(seg(t, 11.2, 11.8))) - .14 * ss(seg(t, 11.2, 11.8)) * (1 - ss(seg(t, 12.2, 12.8)));
  }
  // the second ping: faster; the phone loads until the drop
  if (t >= 12.8 && t < 14.4) { P.hand = V(HANG, FACE, eo(seg(t, 12.8, 13.05))); P.lean += .1 * ss(seg(t, 13.0, 13.6)); P.head = .05; }
  if (t >= 14.4 && t < 17.5) P.hand = FACE;
  // after the second: gray, trembling, tapping, shaking it
  if (t >= 17.5 && t < 21.6) {
    P.hand = V(FACE, LOW, ss(seg(t, 17.5, 18.0))); P.mood = 'sad'; P.head = .32 * ss(seg(t, 17.5, 18.1)); P.lean += .12 * ss(seg(t, 17.5, 18.1));
    P.jit = ss(seg(t, 18.0, 18.6));
    if (t > 20.0 && t < 20.8) P.hand = [P.hand[0] + Math.sin(t * 45) * 16, P.hand[1]];
  }
  // the third ping: grabbed at once; a pale, short high with no smile; then the crash
  if (t >= 21.6 && t < CRASH) { P.hand = V(LOW, FACE, eo(seg(t, 21.6, 21.85))); P.head = 0; }
  if (t >= CRASH) {
    P.lie = Math.pow(seg(t, CRASH, CRASH + .6), 2); P.mood = 'sad';
    P.hand = V(FACE, FLING, ss(seg(t, CRASH, CRASH + .4)));
    P.x = FX + crawlX(t);
    if (t >= CRASH + .6 && t < 30.9) {   // the crawl: the arm reaches, then pulls as the body slides
      const c = clamp((t - (DARK + .6)) / 1.6, 0, 3), f = c - Math.floor(c);
      P.hand = c <= 0 ? V(FLING, PULL, ss(seg(t, CRASH + .6, DARK + .6))) : c >= 3 ? PULL : (f < .5 ? V(PULL, REACHF, ss(seg(f, 0, .5))) : V(REACHF, PULL, ss(seg(f, .5, 1))));
    }
    if (t >= 30.9) {   // the fourth ping: he lifts his head, reaches, slowly
      P.head = -.55 * ss(seg(t, 30.9, 31.5));
      P.hand = V(PULL, REACHF, eio(seg(t, REACH, LOCK)));
      if (t >= LOCK) P.hand = V(REACHF, [56, -404], ss(seg(t, LOCK + .1, LOCK + .5)));
    }
    if (t >= RISE) {   // the colour is back: he gets up and looks at the locked phone
      const k = eio(seg(t, RISE, RISE + 1.1)); P.lie = 1 - k; P.hand = V([56, -404], HANG, k); P.head = lerp(-.55, .22, k); P.mood = k > .8 ? 'smile' : 'flat';
    }
  }
  return P;
}
function armSolve(hand, up = false) {
  const [sx, sy] = SH, dx = hand[0] - sx, dy = hand[1] - sy, d0 = Math.hypot(dx, dy), d = Math.min(d0, UA + LA - 1), phi = Math.atan2(dy, dx);
  const beta = Math.acos(clamp((UA * UA + d * d - LA * LA) / (2 * UA * d), -1, 1));
  const E = [sx + UA * Math.cos(phi + (up ? -beta : beta)), sy + UA * Math.sin(phi + (up ? -beta : beta))], Hd = [sx + d * Math.cos(phi), sy + d * Math.sin(phi)];
  return { E, Hd };
}
function figMatrix(P) {   // feet frame → torso frame
  return new DOMMatrix().translate(P.x + (P.jit ? Math.sin(P.t * 55) * 2.5 * P.jit : 0), GY + P.dy - 60 * P.lie).rotate(P.lie * 90).translate(0, -150).rotate(P.lean * 180 / Math.PI).translate(0, 150);
}
function handPhoneWorld(P) { const { Hd } = armSolve(P.hand, P.lie > .5); return figMatrix(P).transformPoint(new DOMPoint(Hd[0] + 6, Hd[1] - 34)); }

function drawFigure(P, t, fill, ink, eyeC) {
  g.save();
  g.translate(P.x + (P.jit ? Math.sin(t * 55) * 2.5 * P.jit : 0), GY + P.dy - 60 * P.lie); g.rotate(P.lie * Math.PI / 2);
  g.lineCap = 'round'; g.lineJoin = 'round'; g.strokeStyle = ink; g.lineWidth = 10;
  const sw = P.walk == null ? 0 : Math.sin(P.walk) * .42;
  const leg = (hx, a) => { const fx = hx + Math.sin(a) * 150, fy = -150 + Math.cos(a) * 150; g.beginPath(); g.moveTo(hx, -150); g.lineTo(fx, fy); g.stroke(); ell(fx + 12, fy - 4, 22, 10, ink); };
  leg(-12, -sw); leg(12, sw);
  g.translate(0, -150); g.rotate(P.lean); g.translate(0, 150);
  g.beginPath(); g.moveTo(-14, -270); g.lineTo(-22, -170); g.stroke();                        // the far arm
  g.beginPath(); g.roundRect(-98, -294, 50, 128, 18); g.fillStyle = mix(fill, INK, .1); g.fill(); g.lineWidth = 8; g.stroke();   // backpack
  g.beginPath(); g.roundRect(-62, -310, 124, 170, 48); g.fillStyle = fill; g.fill(); g.lineWidth = 10; g.stroke();             // hoodie
  g.lineWidth = 6; g.beginPath(); g.moveTo(-40, -300); g.quadraticCurveTo(-30, -240, -46, -180); g.stroke();                    // strap
  g.save(); g.translate(4, -312); g.rotate(P.head); g.translate(-4, 312);
  g.lineWidth = 10; g.beginPath(); g.arc(8, -376, 64, 0, Math.PI * 2); g.fillStyle = fill; g.fill(); g.stroke();
  g.lineWidth = 7; g.beginPath(); g.moveTo(-26, -436); g.quadraticCurveTo(-8, -462, 14, -440); g.moveTo(2, -440); g.quadraticCurveTo(24, -470, 44, -432); g.stroke();   // hair
  ell(28, -386, 7, 8, eyeC); ell(54, -386, 7, 8, eyeC);
  g.strokeStyle = eyeC; g.lineWidth = 6; g.beginPath();
  if (P.mood === 'smile') g.arc(44, -360, 15, .15 * Math.PI, .85 * Math.PI);
  else if (P.mood === 'sad') g.arc(44, -340, 13, 1.2 * Math.PI, 1.8 * Math.PI);
  else { g.moveTo(34, -352); g.lineTo(54, -352); }
  g.stroke(); g.restore();
  const { E, Hd } = armSolve(P.hand, P.lie > .5);
  g.strokeStyle = ink; g.lineWidth = 10; g.beginPath(); g.moveTo(SH[0], SH[1]); g.lineTo(E[0], E[1]); g.lineTo(Hd[0], Hd[1]); g.stroke(); ell(Hd[0], Hd[1], 11, 11, ink);
  g.restore();
}

// ———————————————————— the phone ————————————————————
function pingState(t) { let n = 0; PING.forEach((p, i) => { if (t >= p) n = i + 1; }); return n; }
function screenLit(t) {
  if (t >= LOCK) return 0;
  if (t < PING[0]) return 0;
  let lit = 0;
  PING.forEach((p, i) => { const end = i < 3 ? HIGH[i][2] : LOCK; if (t >= p && t < end) lit = Math.max(lit, ss(seg(t, p, p + .08)) * (i < 3 ? 1 - ss(seg(t, HIGH[i][1], end)) : 1)); });
  return lit;
}
function drawPhone(x, y, s, rot, t, opt = {}) {
  const lit = screenLit(t), n = pingState(t), locked = t >= LOCK, kL = ss(seg(t, LOCK, LOCK + .08));
  g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s);
  rr(-31, -54, 62, 108, 12, INK);
  g.save(); g.beginPath(); g.roundRect(-26, -48, 52, 96, 8); g.clip();
  g.fillStyle = '#0f0f12'; g.fillRect(-26, -48, 52, 96);
  if (lit > 0) {
    const ci = Math.floor((t - PING[0]) * 1.3), c1 = PAL[ci % 4], c2 = PAL[(ci + 1) % 4], k = n >= 4 ? .0 : HIGH[Math.min(n, 3) - 1][3];
    const gr = g.createLinearGradient(0, -48, 0, 48); gr.addColorStop(0, mix(c1, '#e8e8e8', 1 - k)); gr.addColorStop(1, mix(c2, '#cfcfcf', 1 - k));
    g.globalAlpha = lit; g.fillStyle = n >= 4 ? '#eef3ff' : gr; g.fillRect(-26, -48, 52, 96);
    if (t >= 12.95 && t < 14.4) { g.strokeStyle = 'rgba(30,30,30,.8)'; g.lineWidth = 5; g.lineCap = 'round'; g.beginPath(); g.arc(0, 0, 12, t * 9, t * 9 + 4.6); g.stroke(); }
    else { rr(-18, -38, 36, 26, 5, 'rgba(255,255,255,.55)'); rr(-18, -6, 36, 6, 3, 'rgba(255,255,255,.5)'); rr(-18, 6, 24, 6, 3, 'rgba(255,255,255,.4)'); }
    g.globalAlpha = 1;
  }
  if (locked) {
    g.fillStyle = `rgba(20,8,9,${kL})`; g.fillRect(-26, -48, 52, 96);
    const a = ss(seg(t, LOCK + .01, LOCK + .1)), drop = eo(seg(t, LOCK + .05, LOCK + .16));
    g.globalAlpha = a; g.save(); g.translate(0, -8); g.scale(.36, .36);
    g.shadowColor = 'rgba(196,25,25,.9)'; g.shadowBlur = 30;
    const sy = -40 - 18 * (1 - drop);
    g.beginPath(); g.moveTo(-40, sy + 22); g.lineTo(-40, sy); g.arc(0, sy, 40, Math.PI, 0); g.lineTo(40, sy + 22); g.strokeStyle = RED; g.lineWidth = 17; g.lineCap = 'round'; g.stroke();
    rr(-64, -24, 128, 104, 20, RED); noGlow(); ell(0, 18, 10, 10, '#3c080a'); rr(-4, 20, 8, 26, 3, '#3c080a');
    g.restore();
    const rem = 3599 - Math.floor(Math.max(0, t - LOCK - .4));
    g.font = '800 17px Figtree'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = CREAM; g.fillText(`${Math.floor(rem / 60)}:${String(rem % 60).padStart(2, '0')}`, 0, 30);
    g.globalAlpha = 1;
  }
  g.restore();
  // the badge counts the pings (gold, the "reward"), until it locks
  const p = PING[n - 1];
  if (n > 0 && !locked && lit > .05) {
    const k = eo(seg(t, p, p + .18));
    g.save(); g.translate(26, -50); g.scale(k, k); ell(0, 0, 17, 17, GOLD); g.lineWidth = 3; g.strokeStyle = INK; g.stroke();
    g.font = '900 20px Figtree'; g.fillStyle = INK; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(String(n), 0, 1); g.restore();
  }
  g.restore();
}
function ripple(x, y, t) {
  PING.forEach(p => [0, .22].forEach(d => {
    const k = seg(t, p + d, p + d + .75); if (k <= 0 || k >= 1) return;
    g.beginPath(); g.arc(x, y, 40 + 170 * eo(k), 0, Math.PI * 2); g.strokeStyle = rgba(GOLD, .7 * (1 - k)); g.lineWidth = 6; g.stroke();
  }));
}
function phoneWorld(t, P) {   // where the phone is: on the ground, in his hand, flying, on the ground again
  const A0 = { x: 520, y: GY - 50, rot: -.12 }, A3 = { x: 902, y: GY - 50, rot: -.12 };
  if (t < 2.55) return A0;
  if (t < CRASH) { const w = handPhoneWorld(P), k = ss(seg(t, 2.55, 2.85)); return { x: lerp(A0.x, w.x, k), y: lerp(A0.y, w.y, k), rot: lerp(A0.rot, 0, k) }; }
  const k = seg(t, CRASH, CRASH + .62);
  if (k < 1) { const P0 = handPhoneWorld(pose(CRASH)); return { x: lerp(P0.x, A3.x, k), y: lerp(P0.y, A3.y, k) - Math.sin(k * Math.PI) * 140, rot: k * Math.PI * 2 - .12 * k }; }
  return A3;
}

// ———————————————————— the frame ————————————————————
function cam(t) {   // a slow push-in on the hand and the phone through the dark; back out once he gets up
  const k = eio(seg(t, DARK, LOCK)), b = eio(seg(t, RISE, RISE + 1.3));
  const z = lerp(1, 1.55, k * (1 - b)) + .06 * b, fx = lerp(540, 790, k * (1 - b)) + 20 * b, fy = lerp(960, GY - 90, k * (1 - b)) + 40 * b;
  return { z, fx, fy };
}
function caption(lines, y0, step, a, col) {
  if (NOCAP || a <= 0) return;
  g.save(); g.globalAlpha = a; g.font = '800 78px Figtree'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = col;
  lines.forEach((l, i) => g.fillText(l, W / 2, y0 + i * step)); g.restore();
}

function scene(t) {
  const P = pose(t); P.t = t;
  let bg = keys(BG, t), fill = keys(FILL, t);
  const wk = warmK(t);
  const eyeDark = ss(seg(t, 24.0, 24.8)) * (1 - ss(seg(t, WARM + .5, WARM + 1.1)));
  if (wk > 0) fill = mix(fill, '#ffffff', ss(seg(t, WARM + .4, WARM + 1.2)));
  const ink = mix(INK, '#0c0c0c', eyeDark), eyeC = mix(INK, '#f0f0f0', eyeDark);
  g.fillStyle = bg; g.fillRect(0, 0, W, H);
  const C = cam(t); g.save(); g.translate(540, 960); g.scale(C.z, C.z); g.translate(-C.fx, -C.fy);
  const ph = phoneWorld(t, P);
  // the colour comes back from the locked phone
  if (wk > 0) { g.save(); g.beginPath(); g.arc(ph.x, ph.y, 2600 * wk, 0, Math.PI * 2); g.fillStyle = WARMBG; g.fill(); g.restore(); bg = mix(bg, WARMBG, wk); }
  // the ground
  const gl = lum(bg) > .4 ? INK : mix(bg, '#ffffff', .14);
  g.fillStyle = mix(bg, '#000000', .04); g.fillRect(-1000, GY, 3200, 1400);
  g.strokeStyle = gl; g.lineWidth = 8; g.lineCap = 'round'; g.beginPath(); g.moveTo(-1000, GY); g.lineTo(2200, GY); g.stroke();
  g.lineWidth = 5; for (let i = 0; i < 14; i++) { const x = -200 + i * 110 + h2(i, 2) * 60; g.beginPath(); g.moveTo(x, GY + 26 + h2(i, 3) * 40); g.lineTo(x + 22, GY + 26 + h2(i, 3) * 40); g.stroke(); }
  ell(A3x + 34, GY - 10, 26, 14, mix(bg, INK, lum(bg) > .4 ? .55 : .25)); ell(560, GY - 9, 24, 12, mix(bg, INK, lum(bg) > .4 ? .55 : .25));   // two stones the phone leans on
  // the highs: the colour floods out of the phone, then drains back into it
  HIGH.forEach(h => {
    if (t < h[0] || t > h[2]) return;
    const R = t < h[1] ? 2600 * eo(seg(t, h[0], h[0] + .55)) : 2600 * (1 - eio(seg(t, h[1], h[2])));
    if (R <= 1) return;
    const ci = (t - h[0]) * .9, i0 = Math.floor(ci), f = ci - i0;
    const c1 = mix(mix(PAL[i0 % 4], PAL[(i0 + 1) % 4], ss(f)), bg, 1 - h[3]), c2 = mix(mix(PAL[(i0 + 2) % 4], PAL[(i0 + 3) % 4], ss(f)), bg, 1 - h[3]);
    g.save(); g.beginPath(); g.arc(ph.x, ph.y, R, 0, Math.PI * 2); g.clip();
    const gr = g.createRadialGradient(ph.x, ph.y, 20, ph.x, ph.y, 1500); gr.addColorStop(0, mix(c1, '#ffffff', .25)); gr.addColorStop(.5, c1); gr.addColorStop(1, c2);
    g.fillStyle = gr; g.fillRect(-1000, -1000, 3200, 4000);
    const A = highA(t, h), N = Math.round(12 * h[3]) + 2;   // the feed's cards come out of the phone
    for (let i = 0; i < N; i++) {
      const p = ((t - h[0]) * .5 + h2(i, 5)) % 1, ang = -Math.PI / 2 + (h2(i, 3) - .5) * 2.6, dist = 90 + p * 950;
      const cx = ph.x + Math.cos(ang) * dist, cy = ph.y + Math.sin(ang) * dist, sz = .75 + .6 * h2(i, 6), a = A * Math.min(1, p * 5) * (1 - p);
      g.save(); g.globalAlpha = a; g.translate(cx, cy); g.rotate((h2(i, 8) - .5) * .7); g.scale(sz, sz);
      rr(-44, -58, 88, 116, 12, 'rgba(255,255,255,.92)'); rr(-36, -50, 72, 62, 8, mix(PAL[i % 4], bg, 1 - h[3]));
      g.fillStyle = mix(PAL[(i + 1) % 4], bg, 1 - h[3]); g.beginPath(); g.moveTo(-26, 26); g.bezierCurveTo(-36, 16, -22, 6, -18, 16); g.bezierCurveTo(-14, 6, 0, 16, -10, 26); g.lineTo(-18, 34); g.closePath(); g.fill();
      rr(2, 22, 30, 7, 3, 'rgba(0,0,0,.15)'); g.restore();
    }
    g.restore();
  });
  // light from the phone
  const lit = screenLit(t);
  if (lit > 0) { g.save(); g.globalCompositeOperation = lum(bg) > .5 ? 'source-over' : 'screen'; glow(ph.x, ph.y, t >= PING[3] ? 420 : 260, t >= PING[3] ? '#dfe8ff' : GOLD, (t >= PING[3] ? .5 : .22) * lit); g.restore(); }
  if (t >= LOCK) { g.save(); g.globalCompositeOperation = wk > .3 ? 'source-over' : 'screen'; glow(ph.x, ph.y, 380, RED, .5 * ss(seg(t, LOCK, LOCK + .15)) * (1 - .5 * wk)); g.restore(); }
  ripple(ph.x, ph.y - 10, t);
  const front = t >= CRASH;   // in his hand the phone is drawn over him; on the ground, behind his arm
  if (!front && t >= 2.55) { drawFigure(P, t, fill, ink, eyeC); drawPhone(ph.x, ph.y, 1, ph.rot, t); }
  else { drawPhone(ph.x, ph.y, 1, ph.rot, t); drawFigure(P, t, fill, ink, eyeC); }
  g.restore();
  // words
  const ha = 1 - ss(seg(t, HOOK.to - .4, HOOK.to));   // on screen from the very first frame
  caption(HOOK.lines, 380, 92, ha, INK);
  const la = ss(seg(t, LOCKTXT.from, LOCKTXT.from + .3)) * (1 - ss(seg(t, LOCKTXT.to - .3, LOCKTXT.to)));
  caption(LOCKTXT.lines, 400, 92, la, mix(CREAM, INK, ss(seg(t, 34.7, 34.95))));
  g.save(); g.font = 'italic 400 40px Crimson'; g.fillStyle = lum(bg) > .5 ? 'rgba(27,27,27,.55)' : 'rgba(255,255,255,.7)'; g.textBaseline = 'middle'; g.textAlign = 'left'; g.fillText('welock.in', 64, 236); g.restore();
}
const A3x = 902;

// ———————————————————— the end card ————————————————————
const ICO = { cx: 540, cy: 690, s: 320, r: .22 }, CTA_Y = 1000, BADGE = { w: 440, y: 1062 };
function endCard(t) {
  const { cx, cy } = ICO;
  const bgc = g.createRadialGradient(cx, cy - 60, 30, cx, cy, 1300); bgc.addColorStop(0, '#151215'); bgc.addColorStop(.4, '#0C0A0C'); bgc.addColorStop(1, '#040304');
  g.fillStyle = bgc; g.fillRect(0, 0, W, H);
  const la = ss(seg(t, T.logo, T.logo + .45)), S_ = ICO.s * lerp(.97, 1, eo(seg(t, T.logo, T.logo + .6))), R = S_ * ICO.r;
  const gl = g.createRadialGradient(cx, cy + 240, 10, cx, cy + 240, 320); gl.addColorStop(0, `rgba(140,20,22,${.18 * la})`); gl.addColorStop(1, 'rgba(140,20,22,0)');
  g.fillStyle = gl; g.fillRect(0, cy - 120, W, 760);
  g.save(); g.globalAlpha = la; g.shadowColor = 'rgba(0,0,0,.8)'; g.shadowBlur = 80; g.shadowOffsetY = 20;
  g.fillStyle = LOGO_BG; g.beginPath(); g.roundRect(cx - S_ / 2, cy - S_ / 2, S_, S_, R); g.fill(); noGlow();
  g.beginPath(); g.roundRect(cx - S_ / 2, cy - S_ / 2, S_, S_, R); g.clip(); g.imageSmoothingQuality = 'high'; g.drawImage(logo, cx - S_ / 2, cy - S_ / 2, S_, S_); g.restore();
  const ka = ss(seg(t, T.logo + .2, T.logo + .6)), kb = ss(seg(t, T.logo + .5, T.logo + .9));
  g.save(); g.globalAlpha = ka; g.fillStyle = CREAM; g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.font = '800 66px Figtree'; g.fillText(CTA, W / 2, CTA_Y + (1 - eo(seg(t, T.logo + .2, T.logo + .7))) * 14); g.restore();
  const bw = BADGE.w, bh = bw * 40 / 135; g.save(); g.globalAlpha = kb; g.imageSmoothingQuality = 'high'; g.drawImage(badge, W / 2 - bw / 2, BADGE.y + (1 - eo(seg(t, T.logo + .5, T.logo + 1.0))) * 14, bw, bh); g.restore();
  const fin = seg(t, T.card, T.card + .3); if (fin < 1) { g.fillStyle = `rgba(0,0,0,${1 - ss(fin)})`; g.fillRect(0, 0, W, H); }
}

window.DUR = DUR;
window.render = t => {
  g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; noGlow(); g.filter = 'none'; g.globalCompositeOperation = 'source-over';
  if (t >= T.card) { endCard(t); return; }
  scene(t);
};
window.TEXTS = t => {
  const out = [], box = (id, L, y0) => ({ id, text: L.join(' '), x0: 80, y0: y0 - 50, x1: 1000, y1: y0 + (L.length - 1) * 92 + 50 });
  if (t >= HOOK.from && t < HOOK.to) out.push(box('hook', HOOK.lines, 380));
  if (t >= LOCKTXT.from && t < LOCKTXT.to) out.push(box('locked', LOCKTXT.lines, 400));
  if (t >= T.logo + .2) out.push({ id: 'cta', text: CTA, x0: 100, y0: CTA_Y - 70, x1: 980, y1: CTA_Y + 20 });
  return out;
};
window.EV = ST.EVENTS.slice().sort((a, b) => a.t - b.t);

await Promise.all(['800 66px Figtree', '800 78px Figtree', '900 20px Figtree', '800 17px Figtree', 'italic 400 40px Crimson'].map(f => document.fonts.load(f)));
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
