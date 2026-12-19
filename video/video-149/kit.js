// Shared 2D kit for the « format B » films (a client's reel redone in code, on its own soundtrack, in English).
// Copied into each video folder by tools/reeltpl/mk.sh. The page contract (render(t), DUR, READY, EV, TEXTS) is set by run().
// Everything is a pure function of t. Two looks: 'dark' (glowing white stick figures, red accents) and 'paper' (ink on cream).
import { seg, ss, eo, eio, clamp, lerp } from '/core/lib.js';
export { seg, ss, eo, eio, clamp, lerp };
export const W = 1080, H = 1920, RED = '#C41919', HOT = '#E8383D', CREAM = '#F5F0E8', LOGO_BG = '#F9EBDE';
const cv = document.getElementById('c'); cv.width = W; cv.height = H;
cv.style.width = (innerWidth || W) + 'px'; cv.style.height = (innerHeight || H) + 'px';
export const g = cv.getContext('2d');
export const Q = new URLSearchParams(location.search);
export let THEME = { bg: '#0b0b0d', ink: '#f6f6f4', dim: 'rgba(246,246,244,.35)', glow: 1 };
export function paper() { THEME = { bg: '#efeee9', ink: '#121212', dim: 'rgba(18,18,18,.28)', glow: 0 }; }

// ---------- small helpers
export const hex = c => { const n = parseInt(c.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
export const rgba = (c, a) => { const [r, gg, b] = hex(c); return `rgba(${r},${gg},${b},${a})`; };
export const mixc = (a, b, k) => { const A = hex(a), B = hex(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * clamp(k)).toString(16).padStart(2, '0')).join(''); };
export function h2(x, y) { let n = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263); n = Math.imul(n ^ (n >>> 13), 1274126177); return ((n ^ (n >>> 16)) >>> 0) / 4294967296; }
export function noGlow() { g.shadowBlur = 0; g.shadowColor = 'rgba(0,0,0,0)'; g.shadowOffsetY = 0; }
export function setGlow(c, b) { if (!THEME.glow) return noGlow(); g.shadowColor = c; g.shadowBlur = b; g.shadowOffsetY = 0; }
export function rr(x, y, w, h, r, f) { g.beginPath(); g.roundRect(x, y, w, h, r); g.fillStyle = f; g.fill(); }
export function rrs(x, y, w, h, r, c, lw) { g.beginPath(); g.roundRect(x, y, w, h, r); g.strokeStyle = c; g.lineWidth = lw; g.stroke(); }
export function ell(x, y, rx, ry, f, rot = 0) { g.beginPath(); g.ellipse(x, y, Math.max(.1, rx), Math.max(.1, ry), rot, 0, Math.PI * 2); g.fillStyle = f; g.fill(); }
export function circ(x, y, r, c, lw) { g.beginPath(); g.arc(x, y, Math.max(.1, r), 0, Math.PI * 2); g.strokeStyle = c; g.lineWidth = lw; g.stroke(); }
export function ln(p, w, c) { g.beginPath(); g.moveTo(p[0], p[1]); for (let i = 2; i < p.length; i += 2) g.lineTo(p[i], p[i + 1]); g.strokeStyle = c; g.lineWidth = w; g.lineCap = 'round'; g.lineJoin = 'round'; g.stroke(); }
export function glow(x, y, r, col, a) { const gr = g.createRadialGradient(x, y, 1, x, y, r); gr.addColorStop(0, rgba(col, a)); gr.addColorStop(.45, rgba(col, a * .4)); gr.addColorStop(1, rgba(col, 0)); g.fillStyle = gr; g.fillRect(x - r, y - r, 2 * r, 2 * r); }
export const pop = (t, a, d = .28) => eo(seg(t, a, a + d));            // 0 → 1 quick ease-out
export const env = (t, a, b, fi = .2, fo = .2) => Math.min(seg(t, a, a + fi), 1 - seg(t, b - fo, b));
export function shake(t, a, amp = 10, d = .35) { const k = 1 - seg(t, a, a + d); if (k >= 1 || k <= 0) return [0, 0]; return [Math.sin(t * 91) * amp * k, Math.cos(t * 77) * amp * k]; }

// ---------- backgrounds
export function bg(t, opt = {}) {
  g.fillStyle = THEME.bg; g.fillRect(0, 0, W, H);
  if (THEME.glow) {
    const gr = g.createRadialGradient(540, opt.cy ?? 1000, 40, 540, opt.cy ?? 1000, 1250);
    gr.addColorStop(0, opt.warm ? '#2a1414' : '#1d1d21'); gr.addColorStop(1, '#050506'); g.fillStyle = gr; g.fillRect(0, 0, W, H);
    for (let i = 0; i < 70; i++) {   // faint dust, drifting up slowly
      const x = h2(i, 1) * W, y = ((h2(i, 2) * H - t * (8 + 14 * h2(i, 3))) % H + H) % H, a = .08 + .22 * h2(i, 4) * (.6 + .4 * Math.sin(t * 1.3 + i));
      ell(x, y, 1.6, 1.6, `rgba(255,255,255,${a})`);
    }
  } else {
    const gr = g.createRadialGradient(540, 900, 100, 540, 900, 1300); gr.addColorStop(0, '#f6f5f1'); gr.addColorStop(1, '#dedcd5'); g.fillStyle = gr; g.fillRect(0, 0, W, H);
  }
}
export function ground(y, x0 = 0, x1 = W, a = 1, dash = false) {
  g.save(); g.globalAlpha = a; setGlow(rgba(THEME.ink, .7), 14); if (dash) g.setLineDash([16, 14]);
  ln([x0, y, x1, y], 5, THEME.ink); g.restore(); noGlow();
}
export function water(y, t, a = 1) {   // dark water under a white wavy line
  g.save(); g.globalAlpha = a;
  const gr = g.createLinearGradient(0, y, 0, H); gr.addColorStop(0, '#1b1f27'); gr.addColorStop(1, '#07080a'); g.fillStyle = gr;
  g.beginPath(); g.moveTo(0, H); for (let x = 0; x <= W; x += 20) g.lineTo(x, y + Math.sin(x * .02 + t * 2) * 4); g.lineTo(W, H); g.fill();
  setGlow('rgba(255,255,255,.6)', 12); g.beginPath(); for (let x = 0; x <= W; x += 20) g.lineTo(x, y + Math.sin(x * .02 + t * 2) * 4);
  g.strokeStyle = THEME.ink; g.lineWidth = 4; g.stroke(); noGlow(); g.restore();
}
export function flash(t, a, d = .25) { const k = 1 - seg(t, a, a + d); if (k > 0 && k < 1) { g.fillStyle = `rgba(255,255,255,${k * .85})`; g.fillRect(0, 0, W, H); } }
export function fadeBlack(t, a, d = .3, out = false) { const k = out ? seg(t, a, a + d) : 1 - seg(t, a, a + d); if (k > 0) { g.fillStyle = `rgba(0,0,0,${k})`; g.fillRect(0, 0, W, H); } }

// ---------- the stick figure (feet origin, facing right; angles from straight down, + = forward)
const L = { th: 78, sh: 76, to: 112, ua: 58, fa: 56, hr: 31 };
export const P = {
  stand: { hx: 0, hy: -154, to: 0, thL: .06, shL: .06, thR: -.06, shR: -.06, uaL: .14, faL: .1, uaR: -.14, faR: -.1, hd: 0 },
  sit: { hx: -20, hy: -100, to: -.04, thL: 1.5, shL: .05, thR: 1.42, shR: .1, uaL: .35, faL: 1.1, uaR: .25, faR: 1.0, hd: 0 },
  phone: { hx: -20, hy: -100, to: .05, thL: 1.5, shL: .05, thR: 1.42, shR: .1, uaL: .7, faL: 2.5, uaR: .8, faR: 2.6, hd: .15 },
  standPhone: { hx: 0, hy: -154, to: .04, thL: .06, shL: .06, thR: -.06, shR: -.06, uaL: .6, faL: 2.4, uaR: .7, faR: 2.5, hd: .2 },
  recline: { hx: -30, hy: -90, to: -.62, thL: 1.25, shL: .5, thR: 1.15, shR: .35, uaL: 1.2, faL: 2.6, uaR: 1.3, faR: 2.7, hd: .25 },
  slump: { hx: 0, hy: -150, to: .42, thL: .06, shL: .06, thR: -.04, shR: -.04, uaL: .5, faL: .45, uaR: .4, faR: .35, hd: .5 },
  sitSlump: { hx: -20, hy: -100, to: .55, thL: 1.5, shL: .05, thR: 1.42, shR: .1, uaL: 1.1, faL: 1.6, uaR: 1.0, faR: 1.5, hd: .5 },
  write: { hx: -20, hy: -100, to: .3, thL: 1.5, shL: .05, thR: 1.42, shR: .1, uaL: .9, faL: 1.7, uaR: 1.0, faR: 1.75, hd: .45 },
  point: { hx: 0, hy: -154, to: 0, thL: .06, shL: .06, thR: -.06, shR: -.06, uaL: .14, faL: .1, uaR: 1.45, faR: 1.55, hd: 0 },
  arms: { hx: 0, hy: -154, to: 0, thL: .1, shL: .1, thR: -.1, shR: -.1, uaL: 2.2, faL: 2.8, uaR: -2.2, faR: -2.8, hd: -.15 },
  plankUp: { hx: -40, hy: -96, to: 1.38, thL: -1.06, shL: -1.12, thR: -1.06, shR: -1.12, uaL: .12, faL: -.12, uaR: .12, faR: -.12, hd: .1 },
  plankDown: { hx: -40, hy: -46, to: 1.5, thL: -1.33, shL: -1.36, thR: -1.33, shR: -1.36, uaL: 1.25, faL: -.55, uaR: 1.25, faR: -.55, hd: .05 },
  lie: { hx: 0, hy: -22, to: 1.57, thL: -1.57, shL: -1.57, thR: -1.57, shR: -1.57, uaL: 1.6, faL: 1.6, uaR: 1.5, faR: 1.5, hd: 0 },
};
export function lerpPose(a, b, k) { const o = {}; for (const key in a) o[key] = lerp(a[key], b[key] ?? a[key], k); return o; }
export function walkPose(ph, run = 0) {
  const s = Math.sin(ph), c = Math.cos(ph), A = lerp(.45, .85, run);
  return { hx: 0, hy: -154 + Math.abs(c) * lerp(4, 10, run) - run * 8, to: lerp(.04, .28, run), hd: lerp(0, -.1, run),
    thL: s * A, shL: s * A - Math.max(0, -s) * lerp(.4, 1.3, run) - lerp(0, .3, run), thR: -s * A, shR: -s * A - Math.max(0, s) * lerp(.4, 1.3, run) - lerp(0, .3, run),
    uaL: -s * A * .8, faL: -s * A * .8 + lerp(.3, 1.5, run), uaR: s * A * .8, faR: s * A * .8 + lerp(.3, 1.5, run) };
}
const pt = (o, a, l) => [o[0] + Math.sin(a) * l, o[1] + Math.cos(a) * l];
export function figure(x, y, s, pose, opt = {}) {
  const f = opt.flip ? -1 : 1, ink = opt.ink || THEME.ink, a = opt.alpha ?? 1, w = (opt.w || 17);
  g.save(); g.translate(x, y); g.scale(s * f, s); g.globalAlpha *= a;
  const hip = [pose.hx, pose.hy], neck = [hip[0] + Math.sin(pose.to) * L.to, hip[1] - Math.cos(pose.to) * L.to];
  const head = [neck[0] + Math.sin(pose.to + pose.hd) * (L.hr + 12), neck[1] - Math.cos(pose.to + pose.hd) * (L.hr + 12)];
  const kL = pt(hip, pose.thL, L.th), fL = pt(kL, pose.shL, L.sh), kR = pt(hip, pose.thR, L.th), fR = pt(kR, pose.shR, L.sh);
  const sh = [lerp(hip[0], neck[0], .86), lerp(hip[1], neck[1], .86)];
  const eL = pt(sh, pose.uaL, L.ua), hL = pt(eL, pose.faL, L.fa), eR = pt(sh, pose.uaR, L.ua), hR = pt(eR, pose.faR, L.fa);
  const back = [[...hip, ...kL, ...fL], [...sh, ...eL, ...hL]], front = [[...hip, ...kR, ...fR], [...sh, ...eR, ...hR]];
  setGlow(opt.glowC || rgba(ink, .85), 22 / s);
  const dim = opt.backDim ?? .55;
  g.globalAlpha *= 1; back.forEach(p => ln(p, w, mixc(ink.startsWith('#') ? ink : '#ffffff', THEME.bg, 1 - dim)));
  ln([...hip, ...neck], w + 2, ink);
  front.forEach(p => ln(p, w, ink));
  if (opt.red) { noGlow(); setGlow(rgba(HOT, .9), 16 / s); (opt.red === 'legs' ? [[...hip, ...kR, ...fR], [...hip, ...kL, ...fL]] : [[...sh, ...eR, ...hR]]).forEach(p => ln(p, w * .55, HOT)); }
  setGlow(opt.glowC || rgba(ink, .85), 26 / s);
  ell(head[0], head[1], L.hr, L.hr, ink);
  if (opt.band) { noGlow(); g.save(); g.beginPath(); g.arc(head[0], head[1], L.hr, 0, Math.PI * 2); g.clip(); g.fillStyle = HOT; g.fillRect(head[0] - L.hr, head[1] - 12, L.hr * 2, 12); g.restore(); }
  noGlow(); g.restore();
  const M = q => [x + q[0] * s * f, y + q[1] * s];
  return { hand: M(hR), handL: M(hL), head: M(head), hip: M(hip), neck: M(neck), foot: M(fR) };
}
// a gray « other » figure (crowds, people around)
export function ghost(x, y, s, pose, a = .5) { return figure(x, y, s, pose, { ink: THEME.glow ? '#8a8a90' : '#9a9a9a', alpha: a, glowC: 'rgba(0,0,0,0)', backDim: .8 }); }

// ---------- props
export function phone(x, y, s, rot = 0, opt = {}) {   // centre (x, y), width 120*s
  const w = 120 * s, h = 230 * s, t = opt.t ?? 0;
  g.save(); g.translate(x, y); g.rotate(rot);
  setGlow(rgba(THEME.ink, .8), 18); rr(-w / 2, -h / 2, w, h, 18 * s, THEME.glow ? '#0d0d10' : '#fafafa'); rrs(-w / 2, -h / 2, w, h, 18 * s, THEME.ink, 5 * s); noGlow();
  const sx = -w / 2 + 9 * s, sy = -h / 2 + 12 * s, sw = w - 18 * s, sh = h - 24 * s;
  g.save(); g.beginPath(); g.roundRect(sx, sy, sw, sh, 10 * s); g.clip();
  const mode = opt.screen || 'feed';
  if (mode === 'feed') {   // a scrolling feed
    g.fillStyle = '#16161a'; g.fillRect(sx, sy, sw, sh); const off = (t * 120 * s) % (110 * s);
    for (let i = -1; i < 4; i++) { const yy = sy + 10 * s + i * 110 * s - off; rr(sx + 8 * s, yy, sw - 16 * s, 70 * s, 6 * s, '#3a3a42'); rr(sx + 8 * s, yy + 78 * s, (sw - 16 * s) * .7, 10 * s, 4 * s, '#2a2a30'); }
  } else if (mode === 'lock') {
    g.fillStyle = '#0a0a0c'; g.fillRect(sx, sy, sw, sh);
    padlock(0, -10 * s, 34 * s, opt.lockK ?? 1);
    if (opt.timer) { g.fillStyle = '#f2f2f2'; g.font = `800 ${28 * s}px Figtree`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(opt.timer, 0, 58 * s); }
  } else if (mode === 'off') { g.fillStyle = '#060607'; g.fillRect(sx, sy, sw, sh); }
  else if (typeof mode === 'function') mode(sx, sy, sw, sh);
  g.restore();
  if (opt.badge) { ell(w / 2 - 6 * s, -h / 2 + 6 * s, 22 * s, 22 * s, HOT); g.fillStyle = '#fff'; g.font = `900 ${26 * s}px Figtree`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(String(opt.badge), w / 2 - 6 * s, -h / 2 + 7 * s); }
  g.restore();
}
export function padlock(x, y, r, k = 1) {   // red padlock; k: 0 open → 1 shut
  g.save(); g.translate(x, y); setGlow(rgba(HOT, .9), 24);
  const lift = (1 - eo(k)) * r * .55;
  g.beginPath(); g.arc(0, -r * .35 - lift, r * .62, Math.PI, 0); g.lineTo(r * .62, -r * .05 - lift); g.moveTo(-r * .62, -r * .35 - lift); g.lineTo(-r * .62, -r * .05 - (k < 1 ? lift + r * .25 : 0));
  g.strokeStyle = RED; g.lineWidth = r * .26; g.lineCap = 'round'; g.stroke();
  rr(-r, -r * .2, r * 2, r * 1.5, r * .3, RED); noGlow();
  ell(0, r * .45, r * .17, r * .17, '#2a0606'); g.fillStyle = '#2a0606'; g.fillRect(-r * .06, r * .45, r * .12, r * .38);
  g.restore();
}
// the WeLockIn beat: the phone locks (padlock shuts, screen goes dark, a timer) — draw at (x, y), lock time `at`
export function lockBeat(t, at, x, y, s, rot = 0) {
  const k = seg(t, at - .25, at); const timer = t < at ? '' : fmtTimer(60 * 60 - 1 - Math.floor(Math.max(0, t - at - .6)));
  phone(x, y, s, rot, { t, screen: k <= 0 ? 'feed' : 'lock', lockK: k, timer });
  if (t > at && t < at + .6) glow(x, y, 260 * s, HOT, .35 * (1 - seg(t, at, at + .6)));
}
export const fmtTimer = n => `${String(Math.floor(n / 60)).padStart(2, '0')}:${String(n % 60).padStart(2, '0')}`;
export function chair(x, y, s, flip = false) { const f = flip ? -1 : 1; g.save(); setGlow(rgba(THEME.ink, .6), 10); ln([x - 40 * s * f, y, x - 40 * s * f, y - 100 * s, x + 40 * s * f, y - 100 * s, x + 40 * s * f, y], 6 * s, THEME.ink); ln([x - 40 * s * f, y - 100 * s, x - 48 * s * f, y - 190 * s], 6 * s, THEME.ink); g.restore(); noGlow(); }
export function desk(x, y, w, s = 1) { g.save(); setGlow(rgba(THEME.ink, .6), 10); ln([x, y - 150 * s, x + w, y - 150 * s], 7 * s, THEME.ink); ln([x + 14 * s, y - 150 * s, x + 14 * s, y], 6 * s, THEME.ink); ln([x + w - 14 * s, y - 150 * s, x + w - 14 * s, y], 6 * s, THEME.ink); g.restore(); noGlow(); }
export function bed(x, y, w, s = 1) { g.save(); setGlow(rgba(THEME.ink, .6), 10); ln([x, y, x, y - 120 * s], 6 * s, THEME.ink); ln([x + w, y, x + w, y - 80 * s], 6 * s, THEME.ink); rrs(x, y - 80 * s, w, 34 * s, 10 * s, THEME.ink, 6 * s); rrs(x + 10 * s, y - 106 * s, 90 * s, 26 * s, 10 * s, THEME.ink, 5 * s); g.restore(); noGlow(); }
export function lamp(x, y, s, on = 1) { g.save(); setGlow(rgba(THEME.ink, .6), 10); ln([x, y, x + 30 * s, y - 90 * s, x + 70 * s, y - 110 * s], 5 * s, THEME.ink); g.beginPath(); g.moveTo(x + 50 * s, y - 120 * s); g.lineTo(x + 110 * s, y - 120 * s); g.lineTo(x + 90 * s, y - 80 * s); g.lineTo(x + 70 * s, y - 80 * s); g.closePath(); g.strokeStyle = THEME.ink; g.lineWidth = 5 * s; g.stroke(); g.restore(); noGlow(); if (on) { g.save(); g.globalAlpha = .18 * on; g.fillStyle = '#fff7d8'; g.beginPath(); g.moveTo(x + 70 * s, y - 80 * s); g.lineTo(x + 90 * s, y - 80 * s); g.lineTo(x + 160 * s, y); g.lineTo(x + 10 * s, y); g.fill(); g.restore(); } }
export function target(x, y, r, opt = {}) {   // concentric rings, red bull's-eye
  g.save(); setGlow(rgba(THEME.ink, .7), 14);
  for (let i = 0; i < (opt.rings || 4); i++) circ(x, y, r * (1 - i * .22), THEME.ink, 5);
  noGlow(); setGlow(rgba(HOT, .9), 22); ell(x, y, r * .2, r * .2, opt.dot || HOT); noGlow();
  if (opt.ring !== false) { circ(x, y, r * .34, HOT, 4); }
  g.restore();
}
export function gauge(x, y, r, v, label = 'SPEED') {   // half-circle speedometer, v 0..1
  g.save(); setGlow(rgba(THEME.ink, .6), 10);
  g.beginPath(); g.arc(x, y, r, Math.PI, 0); g.strokeStyle = THEME.ink; g.lineWidth = 8; g.stroke();
  g.beginPath(); g.arc(x, y, r, Math.PI, Math.PI * 1.22); g.strokeStyle = HOT; g.lineWidth = 12; g.stroke();
  for (let i = 0; i <= 8; i++) { const a = Math.PI + i * Math.PI / 8; ln([x + Math.cos(a) * r * .82, y + Math.sin(a) * r * .82, x + Math.cos(a) * r * .92, y + Math.sin(a) * r * .92], 4, THEME.ink); }
  const a = Math.PI + clamp(v) * Math.PI; ln([x, y, x + Math.cos(a) * r * .78, y + Math.sin(a) * r * .78], 8, THEME.ink); ell(x, y, 12, 12, THEME.ink);
  noGlow(); g.fillStyle = HOT; g.font = '900 30px Figtree'; g.textAlign = 'center'; g.textBaseline = 'top'; g.fillText(label, x, y + 22); g.restore();
}
export function people(x, y, cols, rows, gap, k, opt = {}) {   // a grid of little people; the first k*N (in a seeded order) turn red
  const N = cols * rows; const ord = [...Array(N).keys()].sort((a, b) => h2(a, 9) - h2(b, 9)); const red = new Set(ord.slice(0, Math.round(clamp(k) * N)));
  for (let i = 0; i < N; i++) {
    const cx = x + (i % cols) * gap, cy = y + Math.floor(i / cols) * gap * 1.2, c = red.has(i) ? HOT : (opt.ink || THEME.ink);
    g.globalAlpha = red.has(i) ? 1 : (opt.a ?? .85); ell(cx, cy - gap * .28, gap * .14, gap * .14, c); g.beginPath(); g.ellipse(cx, cy + gap * .1, gap * .22, gap * .2, 0, Math.PI, 0); g.fillStyle = c; g.fill();
  }
  g.globalAlpha = 1;
}
export function bubble(x, y, rx, ry, a = 1) { g.save(); g.globalAlpha = a; setGlow(rgba(THEME.ink, .6), 10); g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2); g.fillStyle = THEME.glow ? '#0c0c0e' : '#fafaf8'; g.fill(); g.strokeStyle = THEME.ink; g.lineWidth = 5; g.stroke(); ell(x - rx * .55, y + ry + 26, 13, 13, THEME.ink); ell(x - rx * .7, y + ry + 58, 8, 8, THEME.ink); noGlow(); g.restore(); }
export function tag(x, y, text, opt = {}) {   // a rounded label (SKIP, FOOD, LATER…)
  g.save(); g.font = `900 ${opt.size || 30}px Figtree`; g.textAlign = 'center'; g.textBaseline = 'middle';
  const w = g.measureText(text).width + 30, h = (opt.size || 30) * 1.4; rr(x - w / 2, y - h / 2, w, h, h / 2, opt.bg || (opt.red ? HOT : THEME.ink));
  g.fillStyle = opt.fg || (opt.red ? '#fff' : THEME.bg); g.fillText(text, x, y + 1); g.restore();
}

// ---------- text
export function textW(s, font) { g.font = font; return g.measureText(s).width; }
// big caps headline: lines of [text, colour?]; '*' toggles the red accent inside a line. a: 0..1 (pop in)
export function big(lines, y, size, a = 1, opt = {}) {
  if (a <= 0) return;
  g.save(); g.globalAlpha = clamp(a); g.textBaseline = 'middle';
  const sc = lerp(.9, 1, eo(a)); g.translate(540, y); g.scale(sc, sc); g.translate(-540, -y);
  lines.forEach((ln_, i) => {
    const parts = ln_.split('*'); const font = `900 ${size}px Figtree`; g.font = font;
    const tw = parts.reduce((s, p) => s + g.measureText(p).width, 0); let x = opt.left ? 80 : 540 - tw / 2; const yy = y + i * size * 1.06;
    parts.forEach((p, j) => {
      const red = j % 2 === 1; g.fillStyle = red ? HOT : THEME.ink;
      setGlow(red ? rgba(HOT, .85) : (THEME.glow ? 'rgba(255,255,255,.45)' : 'rgba(0,0,0,0)'), red ? 30 : 18);
      g.textAlign = 'left'; g.fillText(p, x, yy); x += g.measureText(p).width;
    });
  });
  noGlow(); g.restore();
}
// the spoken words of the current sentence, revealed as they are said (burned-in subtitles, sound-off viewing)
let WORDS = [];
export function setWords(list) { WORDS = list; }   // [[t0, t1, word], …] already in film time; sentences split on . ? !
export function spokenLine(t, opt = {}) {
  if (!WORDS.length) return '';
  let s = -1; for (let i = 0; i < WORDS.length; i++) if (WORDS[i][0] <= t + .05) s = i;
  if (s < 0 || t > WORDS[s][1] + (opt.hold ?? 1.2)) return '';
  let a = s; while (a > 0 && !/[.?!]$/.test(WORDS[a - 1][2].trim()) && s - a < 9) a--;
  return WORDS.slice(a, s + 1).map(w => w[2].trim()).join(' ');
}
export function subtitle(t, y = 300, opt = {}) {
  const s = spokenLine(t, opt); if (!s) return null;
  const size = opt.size || 58, font = `800 ${size}px Figtree`; g.font = font;
  const words = s.split(' '), lines = []; let cur = '';
  for (const w of words) { const n = cur ? cur + ' ' + w : w; if (g.measureText(n).width > (opt.maxW || 880) && cur) { lines.push(cur); cur = w; } else cur = n; }
  lines.push(cur); const out = lines.slice(-2);
  g.save(); g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = font;
  if (!THEME.glow) { const mw = Math.max(...out.map(l => g.measureText(l).width)); rr(540 - mw / 2 - 34, y - size * .85, mw + 68, size * (1.18 * out.length + .5), 26, 'rgba(246,243,235,.94)'); }
  out.forEach((l, i) => { const yy = y + i * size * 1.18; g.lineJoin = 'round'; g.strokeStyle = THEME.glow ? 'rgba(0,0,0,.85)' : 'rgba(239,238,233,.9)'; g.lineWidth = 10; g.strokeText(l, 540, yy); g.fillStyle = THEME.ink; g.fillText(l, 540, yy); });
  g.restore();
  return { id: 'sub', text: out.join(' '), x0: 80, y0: y - size, x1: 1000, y1: y + size * 1.4 };
}
// film time ← reel time, given the audio cuts [[a, b], …] (reel seconds removed from the soundtrack)
export function cutMap(cuts) { return rt => { let d = 0; for (const [a, b] of cuts) { if (rt >= b) d += b - a; else if (rt > a) return null; } return rt - d; }; }
export function wordsFrom(asr, cuts = [], until = 1e9, fix = {}) {
  const m = cutMap(cuts), out = [];
  for (const sgm of asr) for (const [a, b, w] of sgm.w) { if (a >= until) continue; const A = m(a), B = m(b); if (A == null || B == null) continue; out.push([A, B, fix[w.trim()] ?? w]); }
  return out;
}

// ---------- the end card (client, 08/12): the real logo on its cream rounded square, « Download now », Apple's badge
let logo, badge;
const ICO = { cx: 540, cy: 690, s: 320, r: .22 }, CTA_Y = 1000, BADGE = { w: 440, y: 1062 };
export function endCard(t, T) {
  const { cx, cy } = ICO;
  const bgr = g.createRadialGradient(cx, cy - 60, 30, cx, cy, 1300);
  bgr.addColorStop(0, '#151215'); bgr.addColorStop(.4, '#0C0A0C'); bgr.addColorStop(1, '#040304'); g.fillStyle = bgr; g.fillRect(0, 0, W, H);
  const la = ss(seg(t, T.logo, T.logo + .45)), S_ = ICO.s * lerp(.97, 1, eo(seg(t, T.logo, T.logo + .6))), R = S_ * ICO.r;
  const gl = g.createRadialGradient(cx, cy + 240, 10, cx, cy + 240, 320);
  gl.addColorStop(0, `rgba(140,20,22,${.18 * la})`); gl.addColorStop(1, 'rgba(140,20,22,0)'); g.fillStyle = gl; g.fillRect(0, cy - 120, W, 760);
  g.save(); g.globalAlpha = la; g.shadowColor = 'rgba(0,0,0,.8)'; g.shadowBlur = 80; g.shadowOffsetY = 20;
  g.fillStyle = LOGO_BG; g.beginPath(); g.roundRect(cx - S_ / 2, cy - S_ / 2, S_, S_, R); g.fill(); noGlow();
  g.beginPath(); g.roundRect(cx - S_ / 2, cy - S_ / 2, S_, S_, R); g.clip(); g.imageSmoothingQuality = 'high'; g.drawImage(logo, cx - S_ / 2, cy - S_ / 2, S_, S_); g.restore();
  const ka = ss(seg(t, T.logo + .2, T.logo + .6)), kb = ss(seg(t, T.logo + .5, T.logo + .9));
  g.save(); g.globalAlpha = ka; g.fillStyle = CREAM; g.textAlign = 'center'; g.textBaseline = 'alphabetic';
  g.font = '800 66px Figtree'; g.fillText('Download now', W / 2, CTA_Y + (1 - eo(seg(t, T.logo + .2, T.logo + .7))) * 14); g.restore();
  const bw = BADGE.w, bh = bw * 40 / 135;
  g.save(); g.globalAlpha = kb; g.imageSmoothingQuality = 'high'; g.drawImage(badge, W / 2 - bw / 2, BADGE.y + (1 - eo(seg(t, T.logo + .5, T.logo + 1.0))) * 14, bw, bh); g.restore();
  const fin = seg(t, T.card, T.card + .3); if (fin < 1) { g.fillStyle = `rgba(0,0,0,${1 - ss(fin)})`; g.fillRect(0, 0, W, H); }
}
export function brandTag() { g.save(); g.font = 'italic 400 40px Crimson'; g.fillStyle = THEME.glow ? 'rgba(255,255,255,.8)' : 'rgba(0,0,0,.65)'; g.shadowColor = THEME.glow ? 'rgba(0,0,0,.7)' : 'rgba(0,0,0,0)'; g.shadowBlur = 8; g.textBaseline = 'middle'; g.textAlign = 'left'; g.fillText('welock.in', 64, 236); g.restore(); }

// ---------- the page contract
// story: { DUR, T: { card, logo }, EVENTS, draw(t) → [text boxes], fonts?, preload?: async () => {} }
export async function run(story) {
  const { DUR, T } = story;
  window.DUR = DUR;
  let boxes = [];
  window.render = t => {
    g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; noGlow(); g.globalCompositeOperation = 'source-over'; g.setLineDash([]);
    g.fillStyle = '#000'; g.fillRect(0, 0, W, H);
    if (t >= T.card) { endCard(t, T); boxes = t >= T.logo + .2 ? [{ id: 'cta', text: 'Download now', x0: 100, y0: 930, x1: 980, y1: 1020 }] : []; return; }
    // words that follow the reel's voice keep its timing (as in video-119): readcheck is told only the texts marked own
    boxes = (story.draw(t) || []).filter(b => b && b.own);
    if (!story.noTag) brandTag();
  };
  window.TEXTS = t => { window.render(t); return boxes; };
  window.EV = story.EVENTS.slice().sort((a, b) => a.t - b.t);
  await Promise.all(['800 66px Figtree', '900 96px Figtree', '800 58px Figtree', 'italic 400 40px Crimson', ...(story.fonts || [])].map(f => document.fonts.load(f)));
  await document.fonts.ready;
  logo = new Image(); logo.src = 'assets/logo-mascot.png'; await logo.decode();
  badge = new Image(); badge.src = 'assets/app-store-badge.svg'; await badge.decode();   // Apple's official badge, never redrawn
  if (story.preload) await story.preload();
  window.render(0); window.READY = true;
  let pt_ = 0, play = true, last = null;   // preview by hand: space = pause, arrows = frame by frame
  if (!navigator.webdriver) {
    addEventListener('keydown', e => { if (e.code === 'Space') play = !play; if (e.code === 'ArrowRight') pt_ += 1 / 30; if (e.code === 'ArrowLeft') pt_ -= 1 / 30; window.render(clamp(pt_, 0, DUR)); });
    const loop = now => { if (last != null && play) pt_ = (pt_ + (now - last) / 1000) % DUR; last = now; window.render(pt_); requestAnimationFrame(loop); };
    requestAnimationFrame(loop);
  }
}
export async function loadJSON(p) { return (await fetch(p)).json(); }
