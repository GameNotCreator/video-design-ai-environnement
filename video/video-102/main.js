// video-102 « L'abeille » — page contract (render(t), DUR, READY, EV, TEXTS) for the lemo-opuscar render tools.
// Pure function of t, drawn in 2D: the reference reel's three parts in its own look (a bee on skin with boxed captions;
// white words on black; a run of study cards, cream with the song's line stamped in red, or dark with the words),
// composed for 9:16 inside TikTok's safe zone.
import * as ST from './story.js';
import { seg, ss, eo, eio, clamp, lerp, hash } from '/core/lib.js';
const { BEE_CAPS, BLACK, CAPS, CARDS, SCENE, BEE_CUT, LOCK, T, DUR } = ST;

const W = 1080, H = 1920;
const cv = document.getElementById('c'); cv.width = W; cv.height = H;
cv.style.width = (innerWidth || W) + 'px'; cv.style.height = (innerHeight || H) + 'px';
const g = cv.getContext('2d');
const RED = '#C41919', CREAM = '#F5F0E8', LOGO_BG = '#F9EBDE', CTA = 'Download now';
let logo, badge;
const PAL = [
  { bg: '#F4F2EC', ink: '#3b3b3b', title: '#7a7a7a', faint: 'rgba(60,60,60,.35)', soft: 'rgba(60,60,60,.12)', blue: '#5468b8', fill: 'rgba(84,104,184,.22)', paper: '#ffffff' },
  { bg: '#0e0e10', ink: '#e8e8e8', title: '#f1f1f1', faint: 'rgba(230,230,230,.4)', soft: 'rgba(230,230,230,.12)', blue: '#4f63b8', fill: '#1b2852', paper: '#1a1a1e' },
];
function noGlow() { g.shadowBlur = 0; g.shadowColor = 'rgba(0,0,0,0)'; g.shadowOffsetY = 0; }
function ln(pts, w, c, dash) {
  g.beginPath(); g.moveTo(pts[0], pts[1]); for (let i = 2; i < pts.length; i += 2) g.lineTo(pts[i], pts[i + 1]);
  g.strokeStyle = c; g.lineWidth = w; g.lineCap = 'round'; g.lineJoin = 'round'; g.setLineDash(dash || []); g.stroke(); g.setLineDash([]);
}
function txt(s, x, y, font, color, align = 'center') { g.font = font; g.fillStyle = color; g.textAlign = align; g.textBaseline = 'middle'; g.fillText(s, x, y); }
function fitFont(s, max, size, fam) { let z = size; g.font = `${fam.replace('$', z)}`; while (g.measureText(s).width > max && z > 30) { z -= 2; g.font = fam.replace('$', z); } return g.font; }
function circ(x, y, r, fill, stroke, w = 3) { g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); if (fill) { g.fillStyle = fill; g.fill(); } if (stroke) { g.strokeStyle = stroke; g.lineWidth = w; g.stroke(); } }

// ———————————————————— part 1: the bee ————————————————————
function skin(top) {   // the arm: a curved pink surface, a few dark hairs
  const bg = g.createLinearGradient(0, 0, 0, top + 200); bg.addColorStop(0, '#9e978f'); bg.addColorStop(1, '#cbc3ba');
  g.fillStyle = bg; g.fillRect(0, 0, W, H);
  const sk = g.createLinearGradient(0, top - 80, 0, H); sk.addColorStop(0, '#f3c8bb'); sk.addColorStop(.35, '#eebcac'); sk.addColorStop(1, '#e2a796');
  g.fillStyle = sk; g.beginPath(); g.moveTo(-20, top + 140); g.quadraticCurveTo(540, top - 120, W + 20, top + 90); g.lineTo(W + 20, H); g.lineTo(-20, H); g.closePath(); g.fill();
  for (let i = 0; i < 14; i++) {
    const x = 60 + 960 * hash(i + 40), y = top + 160 + (H - top - 300) * hash(i + 60), l = 70 + 80 * hash(i + 80), a = -1.2 + .6 * hash(i + 90);
    g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + Math.cos(a) * l * .6, y + Math.sin(a) * l * .9, x + Math.cos(a + .7) * l, y + Math.sin(a + .7) * l * .4);
    g.strokeStyle = 'rgba(55,35,30,.75)'; g.lineWidth = 2.2; g.stroke();
  }
}
function redness(x, y, r, a) {
  const rg = g.createRadialGradient(x, y, 2, x, y, r); rg.addColorStop(0, `rgba(225,60,70,${.75 * a})`); rg.addColorStop(.5, `rgba(235,95,100,${.4 * a})`); rg.addColorStop(1, 'rgba(235,110,110,0)');
  g.fillStyle = rg; g.beginPath(); g.ellipse(x, y, r, r * .5, 0, 0, Math.PI * 2); g.fill();
}
// a fuzzy body part: filled, then short hairs around its edge (seeded, so the same every frame)
function fuzz(cx, cy, rx, ry, rot, colAt, n, len, seed) {
  g.save(); g.translate(cx, cy); g.rotate(rot);
  g.beginPath(); g.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2); g.save(); g.clip();
  for (let k = 0; k < 40; k++) { const x0 = -rx + 2 * rx * k / 40; g.fillStyle = colAt(x0 / rx); g.fillRect(x0, -ry, 2 * rx / 40 + 1, 2 * ry); }
  const sh = g.createRadialGradient(-rx * .3, -ry * .45, 5, 0, 0, Math.max(rx, ry) * 1.1); sh.addColorStop(0, 'rgba(255,255,255,.22)'); sh.addColorStop(.6, 'rgba(0,0,0,0)'); sh.addColorStop(1, 'rgba(0,0,0,.35)');
  g.fillStyle = sh; g.fillRect(-rx, -ry, 2 * rx, 2 * ry); g.restore();
  g.lineCap = 'round';
  for (let i = 0; i < n; i++) {
    const a = 6.2832 * hash(seed + i * 1.37), px = Math.cos(a) * rx * (.86 + .12 * hash(seed + i)), py = Math.sin(a) * ry * (.86 + .12 * hash(seed + i + 9));
    const l = len * (.5 + hash(seed + i * 2.1)), da = a + (hash(seed + i * 3.3) - .5) * .9;
    g.strokeStyle = colAt(px / rx); g.lineWidth = 2.4; g.beginPath(); g.moveTo(px, py); g.lineTo(px + Math.cos(da) * l, py + Math.sin(da) * l); g.stroke();
  }
  g.restore();
}
const YEL = '#e8b324', BLK = '#1c1a17', WHT = '#efe9df';
const band = u => u < -.42 ? WHT : u < -.05 ? BLK : u < .38 ? YEL : BLK;
function bee(t, x, y, s) {   // side view, facing right; the abdomen's tip at the bottom left, in the skin
  g.save(); g.translate(x, y); g.scale(s, s);
  const fl = Math.sin(t * 70) * .12;
  g.globalAlpha = .55; for (const [dx, r0] of [[20, -.5], [-10, -.85]]) { g.save(); g.translate(150 + dx, -120); g.rotate(r0 + fl);
    g.fillStyle = 'rgba(225,230,235,.8)'; g.strokeStyle = 'rgba(90,90,90,.7)'; g.lineWidth = 2; g.beginPath(); g.ellipse(-90, 0, 100, 36, 0, 0, Math.PI * 2); g.fill(); g.stroke(); g.restore(); }
  g.globalAlpha = 1;
  for (const [ax, bx, by] of [[110, 70, 150], [160, 175, 160], [200, 260, 150]]) ln([ax, 40, (ax + bx) / 2 + 10, 95, bx, by], 9, BLK);
  fuzz(0, 0, 165, 135, .35, band, 260, 22, 3);
  fuzz(160, -40, 92, 88, 0, u => u < .2 ? YEL : BLK, 160, 18, 11);
  fuzz(250, 10, 52, 56, 0, () => BLK, 80, 10, 17);
  ln([268, -30, 300, -110, 340, -120], 6, BLK); ln([280, -25, 330, -90, 370, -88], 6, BLK);
  ln([-110, 105, -128, 150], 6, '#3a1c18');
  g.restore();
}
function beeScene(t) {
  if (t < BEE_CUT) {   // wide: on the arm
    const z = 1 + .03 * seg(t, 0, BEE_CUT);
    g.save(); g.translate(540, 960); g.scale(z, z); g.translate(-540, -960);
    skin(980); redness(310, 1040, 170 * (.6 + .4 * seg(t, 0, BEE_CUT)), .8);
    g.save(); g.globalAlpha = .22; g.fillStyle = '#5a3028'; g.beginPath(); g.ellipse(540, 1050, 340, 46, 0, 0, Math.PI * 2); g.fill(); g.restore();
    bee(t, 500, 800, 1.5);
    g.restore();
  } else {             // close: the abdomen and the stinger in the skin, the red spreading
    const u = seg(t, BEE_CUT, SCENE.bee[1]), z = 1 + .05 * u;
    g.save(); g.translate(540, 1000); g.scale(z, z); g.translate(-540, -1000);
    skin(960);
    const [sx, sy] = [520, 1150];
    const dim = g.createRadialGradient(sx, sy + 10, 4, sx, sy + 10, 120); dim.addColorStop(0, 'rgba(120,50,45,.45)'); dim.addColorStop(1, 'rgba(120,50,45,0)');
    g.fillStyle = dim; g.beginPath(); g.ellipse(sx, sy + 10, 120, 50, 0, 0, Math.PI * 2); g.fill();
    redness(sx, sy + 8, lerp(60, 320, eo(seg(t, 2.4, 5.1))), lerp(.4, 1, seg(t, 2.4, 4.5)));
    const sg = g.createLinearGradient(640, 860, sx, sy); sg.addColorStop(0, '#2a120e'); sg.addColorStop(1, '#8a2b22');
    g.strokeStyle = sg; g.lineWidth = 14; g.lineCap = 'round'; g.beginPath(); g.moveTo(660, 840); g.lineTo(sx, sy); g.stroke();
    fuzz(860, 520, 400, 360, -.55, u2 => u2 < -.35 ? WHT : u2 < .1 ? BLK : u2 < .45 ? YEL : BLK, 520, 34, 5);
    g.restore();
  }
  const c = [...BEE_CAPS].reverse().find(c => t >= c[0] - .03);
  if (c && !NOCAP) {
    g.font = '800 54px Figtree'; const w = g.measureText(c[1]).width + 44;
    g.fillStyle = '#0d6a99'; g.fillRect(540 - w / 2, 1352, w, 86); g.strokeStyle = 'rgba(255,255,255,.85)'; g.lineWidth = 2; g.strokeRect(540 - w / 2, 1352, w, 86);
    txt(c[1], 540, 1396, '800 54px Figtree', '#fff');
  }
}

// ———————————————————— part 2: words on black ————————————————————
function blackScene(t) {
  g.fillStyle = '#000'; g.fillRect(0, 0, W, H);
  const c = [...BLACK].reverse().find(c => t >= c[0] - .03);
  if (c && !NOCAP) txt(c[1], 540, 960, fitFont(c[1], 900, 74, '900 $px Figtree'), '#fff');
}

// ———————————————————— part 3: the study cards ————————————————————
const CX = 540, CY = 930;
const D = {
  momentum(u, P, dark) {   // the red 2 kg block slides into the 1 kg one; they move off together
    const y = 1000; ln([90, y, 990, y], 3, P.faint); ln([300, y, 300, 1380], 2, P.soft);
    const hit = .55, x1 = u < hit ? lerp(200, 470, u / hit) : 470 + (u - hit) * 120, x2 = u < hit ? 620 : 620 + (u - hit) * 120;
    g.fillStyle = RED; g.fillRect(x1 - 75, y - 120, 150, 120); txt('2 kg', x1, y - 60, '400 40px DMMono', '#fff');
    g.fillStyle = dark ? '#2b2b30' : '#fbfbf9'; g.fillRect(x2 - 3, y - 100, 120, 100); g.strokeStyle = P.ink; g.lineWidth = 3; g.strokeRect(x2 - 3, y - 100, 120, 100);
    txt('1 kg', x2 + 57, y - 50, '400 36px DMMono', P.ink);
    ln([x1 - 60, y - 190, x1 + 110, y - 190], 4, RED); g.fillStyle = RED; g.beginPath(); g.moveTo(x1 + 128, y - 190); g.lineTo(x1 + 104, y - 202); g.lineTo(x1 + 104, y - 178); g.fill();
    txt('p = 12', x1 + 20, y - 236, '400 38px DMMono', RED);
    return 'm₁v₁ = (m₁ + m₂)v′';
  },
  mito(u, P) {   // the mitochondrion: a capsule, its folded inner membrane drawn on
    g.strokeStyle = P.ink; g.lineWidth = 4; g.beginPath(); g.roundRect(170, 760, 740, 360, 180); g.stroke();
    g.save(); g.beginPath(); g.roundRect(200, 790, 680, 300, 150); g.clip();
    g.strokeStyle = 'rgba(196,25,25,.55)'; g.lineWidth = 4; g.beginPath(); const n = 9, k = Math.min(1, u / .5);
    for (let i = 0; i <= n * k; i++) { const x = 250 + i * 66; g.moveTo(x, 800); g.lineTo(x, 1010 - (i % 2) * 120); g.lineTo(x + 33, 1010 - (i % 2) * 120); g.lineTo(x + 33, 800); }
    g.stroke(); g.restore();
    return 'C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O';
  },
  expo(u, P) {   // y = 2^x drawn, a dot riding it
    ln([180, 1230, 920, 1230], 3, P.faint); ln([200, 1250, 200, 640], 3, P.faint);
    const f = x => 1230 - 9 * Math.pow(2, (x - 200) / 105), k = Math.min(1, .2 + u / .9), pts = [];
    for (let x = 200; x <= 200 + 700 * k; x += 10) pts.push(x, Math.max(620, f(x)));
    ln(pts, 5, P.blue); const xd = 200 + 700 * k; circ(xd, Math.max(620, f(xd)), 12, RED);
    return 'y = a·bˣ  ⇔  x = log_b(y/a)';
  },
  cone(u, P) {   // the inverted cone filling, a red float on the surface, the dipstick
    ln([130, 620, 540, 1340, 950, 620], 4, P.ink);
    const h = lerp(.18, .62, eio(Math.min(1, u / 2.4))), yS = 1340 - h * 720, half = (1340 - yS) * 410 / 720;
    g.fillStyle = P.fill; g.beginPath(); g.moveTo(540 - half, yS); g.lineTo(540, 1340); g.lineTo(540 + half, yS); g.closePath(); g.fill();
    ln([540 - half, yS, 540 + half, yS], 4, '#6f86e0');
    g.fillStyle = '#4256a8'; g.fillRect(530, 560, 20, yS - 560); g.strokeStyle = P.ink; g.lineWidth = 3; g.strokeRect(505, 540, 70, 34);
    for (let k = 0; k < 6; k++) circ(560, 640 + k * 80, 5, '#6f86e0');
    circ(540, yS, 15, RED, '#fff', 3);
    return 'V = πh³/12 → dV/dt = (πh²/4)·dh/dt';
  },
  gears(u, P) {
    const gear = (x, y, r, n, a, col) => { g.save(); g.translate(x, y); g.rotate(a); g.strokeStyle = col; g.lineWidth = 4; g.beginPath();
      for (let i = 0; i < n * 2; i++) { const rr = i % 2 ? r : r + 22, a0 = i * Math.PI / n, a1 = (i + 1) * Math.PI / n; g.arc(0, 0, rr, a0, a1); }
      g.closePath(); g.stroke(); circ(0, 0, r * .35, null, col, 4); ln([0, 0, r * .8, 0], 3, col); g.restore(); };
    gear(380, 980, 170, 12, u * 1.2, P.faint); gear(380 + 330, 980 - 40, 130, 9, -u * 1.2 * 170 / 130 + .2, 'rgba(196,25,25,.6)');
    circ(380 + Math.cos(u * 1.2) * 136, 980 + Math.sin(u * 1.2) * 136, 12, RED);
    return 'dy/dx = dy/du · du/dx';
  },
  punnett(u, P) {
    const x0 = 330, y0 = 760, s = 210; g.strokeStyle = P.ink; g.lineWidth = 4; g.strokeRect(x0, y0, 2 * s, 2 * s); ln([x0 + s, y0, x0 + s, y0 + 2 * s], 4, P.ink); ln([x0, y0 + s, x0 + 2 * s, y0 + s], 4, P.ink);
    ['A', 'a'].forEach((L, i) => { txt(L, x0 + s / 2 + i * s, y0 - 50, '400 56px Crimson', P.ink); txt(L, x0 - 60, y0 + s / 2 + i * s, '400 56px Crimson', i ? P.ink : RED); });
    ['AA', 'Aa', 'Aa', 'aa'].forEach((c, i) => { const a = ss(seg(u, .12 + i * .1, .22 + i * .1)); if (a <= 0) return;
      g.globalAlpha = a; txt(c, x0 + s / 2 + (i % 2) * s, y0 + s / 2 + Math.floor(i / 2) * s, '400 72px Crimson', i === 3 ? RED : P.ink); g.globalAlpha = 1; });
    return 'Aa × Aa';
  },
  bond(u, P) {   // the energy well; the dot rolls to the bottom
    ln([170, 700, 170, 1300, 930, 1300], 3, P.faint); txt('energy', 180, 680, '400 30px DMMono', P.faint, 'left'); txt('distance', 920, 1340, '400 30px DMMono', P.faint, 'right');
    const f = x => { const r = (x - 150) / 190; return 1060 - 300 * (Math.pow(1 / r, 12) - 2 * Math.pow(1 / r, 6)) * .5 - 0; }, pts = [];
    for (let x = 290; x <= 930; x += 6) pts.push(x, clamp(f(x), 640, 1290)); ln(pts, 5, P.ink);
    const xd = lerp(300, 340, 0) + lerp(0, 60, eo(Math.min(1, u / .5))) + 40; circ(xd, clamp(f(xd), 640, 1290) - 14, 14, RED);
    return 'shared electrons, lowest energy';
  },
  vote(u, P) {   // a ballot box; the crowd under it, voters turning red
    g.strokeStyle = P.ink; g.lineWidth = 4; g.strokeRect(410, 660, 260, 170); ln([470, 660, 610, 660], 8, P.bg); ln([480, 655, 600, 655], 4, P.ink);
    txt('VOTE', 540, 760, '400 44px DMMono', P.ink);
    for (let r = 0; r < 6; r++) for (let c = 0; c < 15; c++) { const k = r * 15 + c, on = hash(k + 3) < seg(u, 0, .9) * .55;
      const x = 120 + c * 60, y = 930 + r * 70; circ(x, y, 10, on ? RED : P.faint); g.fillStyle = on ? RED : P.faint; g.fillRect(x - 8, y + 12, 16, 30); }
    return 'turnout = votes ÷ eligible voters';
  },
  hist(u, P) {
    ln([150, 1260, 930, 1260], 3, P.faint);
    const n = 15; for (let i = 0; i < n; i++) { const x = 170 + i * 50, m = Math.exp(-Math.pow((i - 7) / 3, 2)), h = 420 * m * ss(seg(u, i * .03, .5 + i * .03));
      g.fillStyle = 'rgba(70,70,80,.75)'; g.fillRect(x, 1260 - h, 42, h); }
    const pts = []; for (let x = 150; x <= 930; x += 8) { const i = (x - 191) / 50; pts.push(x, 1260 - 440 * Math.exp(-Math.pow((i - 7) / 3, 2))); } ln(pts, 4, P.blue);
    return 'SD = √( p(1 − p) / n )';
  },
  fluids(u, P, dark) {   // a tank; the block floats, buoyancy up, weight down
    g.fillStyle = dark ? '#16224a' : 'rgba(150,175,230,.35)'; g.fillRect(250, 820, 580, 460); ln([250, 640, 250, 1280, 830, 1280, 830, 640], 4, P.ink);
    const by = 820 - 30 + Math.sin(u * 4) * 8; g.fillStyle = RED; g.fillRect(380, by - 50, 110, 90); g.fillStyle = dark ? '#2b2b30' : '#fff'; g.fillRect(490, by - 40, 90, 80); g.strokeStyle = P.ink; g.lineWidth = 3; g.strokeRect(490, by - 40, 90, 80);
    ln([480, by - 70, 480, by - 230], 5, P.blue); ln([470, by + 50, 470, by + 220], 5, RED); txt('F_B', 520, by - 220, '400 34px DMMono', P.blue, 'left'); txt('mg', 440, by + 210, '400 34px DMMono', RED, 'right');
    return 'F_B = ρVg   ·   P = P₀ + ρgh';
  },
  globe(u, P) {   // a globe; a ship's dot crosses the ocean on a dotted route
    circ(540, 930, 330, null, P.faint, 3);
    for (let k = -2; k <= 2; k++) { g.beginPath(); g.ellipse(540, 930, 330 * Math.abs(Math.cos(k * .55 + u * .4)), 330, 0, 0, Math.PI * 2); g.strokeStyle = P.soft; g.lineWidth = 2; g.stroke(); }
    for (let k = -2; k <= 2; k++) { const y = 930 + k * 120, w = Math.sqrt(330 * 330 - (k * 120) ** 2); ln([540 - w, y, 540 + w, y], 2, P.soft); }
    const p = (s) => [lerp(330, 760, s), 930 + Math.sin(s * Math.PI) * -170 + 60];
    const pts = []; for (let s = 0; s <= 1; s += .02) pts.push(...p(s)); ln(pts, 3, 'rgba(230,230,230,.7)', [6, 12]);
    const [x, y] = p(Math.min(1, u / 3.2)); circ(x, y, 13, RED); circ(330, 990, 8, P.ink); circ(760, 990, 8, P.ink);
    return 'c. 1450–1750';
  },
  scroll(u, P) {   // a charter: ten articles lit one by one
    g.fillStyle = P.paper; g.strokeStyle = P.ink; g.lineWidth = 4; g.beginPath(); g.roundRect(170, 700, 740, 460, 10); g.fill(); g.stroke();
    txt('Bill of Rights', 540, 770, 'italic 400 54px Crimson', P.ink);
    for (let i = 0; i < 10; i++) { const x = 215 + i * 67, on = u > i * .1; g.strokeStyle = on ? RED : P.faint; g.lineWidth = 3; g.strokeRect(x, 860, 52, 70);
      txt(['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X'][i], x + 26, 895, '400 26px Crimson', on ? RED : P.faint); }
    for (let i = 0; i < 3; i++) ln([220, 1000 + i * 45, 860 - i * 90, 1000 + i * 45], 3, P.soft);
    return 'First Amendment · speech, press, assembly';
  },
  piano(u, P) {   // three chord names; the keys of the chord light
    const k0 = Math.floor(u / .25) % 3, chords = ['C', 'F', 'G'], keys = [[0, 2, 4], [3, 5, 7], [4, 6, 8]];
    chords.forEach((c, i) => { const x = 330 + i * 210, on = i === k0; g.strokeStyle = on ? RED : P.ink; g.lineWidth = 3; g.beginPath(); g.roundRect(x - 55, 720, 110, 90, 14); g.stroke(); txt(c, x, 765, '400 56px Crimson', on ? RED : P.ink); });
    for (let i = 0; i < 12; i++) { const x = 90 + i * 75, on = keys[k0].includes(i); g.fillStyle = on ? 'rgba(196,25,25,.75)' : '#fff'; g.fillRect(x, 980, 72, 300); g.strokeStyle = '#222'; g.lineWidth = 2; g.strokeRect(x, 980, 72, 300); }
    for (const i of [0, 1, 3, 4, 5, 7, 8, 10]) { g.fillStyle = '#1b1b1b'; g.fillRect(90 + i * 75 + 50, 980, 44, 180); }
    return 'I – IV – V – I';
  },
  flask(u, P) {   // the flask; molecules bouncing, some pairing
    ln([450, 640, 450, 860, 220, 1280, 860, 1280, 630, 860, 630, 640], 4, P.ink); ln([430, 640, 650, 640], 4, P.ink);
    g.save(); g.beginPath(); g.moveTo(452, 862); g.lineTo(224, 1278); g.lineTo(856, 1278); g.lineTo(628, 862); g.closePath(); g.clip();
    for (let i = 0; i < 26; i++) { const x = 300 + 480 * ((hash(i) + u * (.15 + .3 * hash(i + 5))) % 1), y = 900 + 360 * ((hash(i + 9) + u * (.1 + .25 * hash(i + 7))) % 1);
      circ(x, y, i < 4 ? 16 : 13, i < 4 ? RED : 'rgba(120,140,220,.85)', '#fff', 2); }
    g.restore();
    return 'N₂ + 3H₂ ⇌ 2NH₃';
  },
  cell(u, P) {   // the galvanic cell: two electrodes, the meter climbing to 1.10 V
    for (const [x, col] of [[300, '#8a8f99'], [780, '#b36a3a']]) { ln([x - 140, 1000, x - 140, 1290, x + 140, 1290, x + 140, 1000], 4, P.ink); g.fillStyle = '#15204a'; g.fillRect(x - 136, 1080, 272, 206); g.fillStyle = col; g.fillRect(x - 22, 820, 44, 380); }
    ln([300, 820, 300, 700, 470, 700], 4, P.ink); ln([610, 700, 780, 700, 780, 820], 4, P.ink); circ(540, 700, 70, P.bg, P.ink, 4);
    txt(`${(1.10 * eo(Math.min(1, u / .7))).toFixed(2)} V`, 540, 700, '400 34px DMMono', P.ink);
    ln([450, 1130, 450, 1020, 630, 1020, 630, 1130], 14, 'rgba(230,230,230,.25)');
    return 'E° = 0.34 − (−0.76) = 1.10 V';
  },
  slides(u, P) {   // the same slides, again and again: a stack flipping, the pass counter climbing
    for (let k = 3; k >= 0; k--) { g.fillStyle = k ? '#232329' : '#2e2e36'; g.fillRect(230 + k * 18, 700 - k * 18, 620, 380); g.strokeStyle = P.faint; g.lineWidth = 3; g.strokeRect(230 + k * 18, 700 - k * 18, 620, 380); }
    const flip = (u * 3.2) % 1, n = Math.floor(u * 3.2);
    ln([280, 770, 640, 770], 10, 'rgba(230,230,230,.6)'); for (let i = 0; i < 4; i++) ln([280, 840 + i * 50, 780 - (i * 37 % 120), 840 + i * 50], 6, 'rgba(230,230,230,.25)');
    g.save(); g.globalAlpha = 1 - flip; g.fillStyle = '#3a3a44'; g.fillRect(230 + flip * 300, 700 - flip * 60, 620 * (1 - flip), 380); g.restore();
    txt(`slide ${(n * 7) % 48 + 1} / 48`, 540, 1130, '400 34px DMMono', P.faint);
    txt(`pass ${6 + Math.floor(u * 1.6)}`, 540, 1180, '400 34px DMMono', 'rgba(230,230,230,.55)');
    return '10 hours · 0 questions';
  },
  phone(u, P, dark, t) {   // the phone: a 10:00 timer; « 10 minutes » — it locks (red padlock) and counts down
    const x = 540, y = 860, w = 300, h = 540, lock = ss(seg(t, LOCK, LOCK + .2));
    g.fillStyle = '#050505'; g.beginPath(); g.roundRect(x - w / 2 - 14, y - h / 2 - 14, w + 28, h + 28, 46); g.fill(); g.strokeStyle = 'rgba(230,230,230,.6)'; g.lineWidth = 3; g.stroke();
    g.fillStyle = lock > 0 ? `rgb(${Math.round(lerp(26, 42, lock))},${Math.round(lerp(26, 6, lock))},${Math.round(lerp(32, 6, lock))})` : '#1a1a20';
    g.beginPath(); g.roundRect(x - w / 2, y - h / 2, w, h, 34); g.fill();
    if (lock > 0) { g.save(); g.globalAlpha = lock; g.shadowColor = 'rgba(196,25,25,.95)'; g.shadowBlur = 40;
      g.fillStyle = RED; g.fillRect(x - 48, y - 120, 96, 78); g.strokeStyle = RED; g.lineWidth = 14; g.beginPath(); g.arc(x, y - 120, 32, Math.PI, 0); g.stroke(); noGlow(); g.restore(); }
    const left = 600 - Math.max(0, t - LOCK), mm = Math.floor(left / 60), sc = Math.floor(left % 60);
    txt(`${String(mm).padStart(2, '0')}:${String(sc).padStart(2, '0')}`, x, y + 40, '800 92px Figtree', '#fff');
    txt(lock > .5 ? 'locked' : 'lock for', x, y + 120, '400 32px DMMono', lock > .5 ? '#ff6b6b' : 'rgba(230,230,230,.7)');
    return 'nothing turns it off before the timer ends';
  },
  quiz(u, P, dark, t, card) {   // a practice question; an answer picked and checked; the phone still locked beside it
    const Q = [
      ['A 2 kg cart at 6 m/s sticks to a 1 kg cart at rest. Final speed?', ['2 m/s', '3 m/s', '4 m/s', '6 m/s'], 2],
      ['Aa × Aa: what share of the offspring is aa?', ['0', '1/4', '1/2', '3/4'], 1],
      ['At the bottom of the energy curve, the bond is…', ['breaking', 'most stable', 'repulsive', 'gone'], 1],
    ][card.q];
    g.fillStyle = P.paper; g.strokeStyle = P.faint; g.lineWidth = 3; g.beginPath(); g.roundRect(130, 640, 820, 640, 26); g.fill(); g.stroke();
    const words = Q[0].split(' '), lines = ['']; g.font = '400 46px Crimson';
    for (const w of words) { const tl = lines[lines.length - 1] ? lines[lines.length - 1] + ' ' + w : w; if (g.measureText(tl).width > 700) lines.push(w); else lines[lines.length - 1] = tl; }
    lines.forEach((L, i) => txt(L, 180, 710 + i * 56, '400 46px Crimson', P.ink, 'left'));
    const pick = u > .3;
    Q[1].forEach((o, i) => { const y = 900 + i * 92, on = pick && i === Q[2];
      circ(210, y, 26, on ? RED : null, on ? RED : P.faint, 3); txt('ABCD'[i], 210, y, '400 30px DMMono', on ? '#fff' : P.ink);
      txt(o, 262, y, '400 44px Crimson', on ? RED : P.ink, 'left'); if (on && u > .45) ln([770, y, 795, y + 22, 840, y - 26], 8, RED); });
    // the phone, locked, timer running (the session started on « 10 minutes »)
    const px = 860, py = 1240, left = 600 - (t - LOCK);
    g.fillStyle = '#050505'; g.beginPath(); g.roundRect(px - 62, py - 110, 124, 220, 20); g.fill();
    g.fillStyle = '#2a0606'; g.beginPath(); g.roundRect(px - 54, py - 102, 108, 204, 16); g.fill();
    g.save(); g.shadowColor = 'rgba(196,25,25,.9)'; g.shadowBlur = 18; g.fillStyle = RED; g.fillRect(px - 18, py - 44, 36, 30); g.strokeStyle = RED; g.lineWidth = 6; g.beginPath(); g.arc(px, py - 44, 12, Math.PI, 0); g.stroke(); noGlow(); g.restore();
    txt(`${String(Math.floor(left / 60)).padStart(2, '0')}:${String(Math.floor(left % 60)).padStart(2, '0')}`, px, py + 30, '800 34px Figtree', '#fff');
    return 'practice · ' + (card.q + 1) + ' / 3';
  },
};
function cardAt(t) { let c = CARDS[0]; for (const k of CARDS) if (t >= k.a) c = k; return c; }
function header(c, P) {
  txt(c.unit, 540, 252, '400 34px DMMono', RED);
  txt(c.title, 540, 338, fitFont(c.title, 940, 108, '400 $px Crimson'), P.title);
  for (let i = 0; i < 8; i++) { const x = 540 + (i - 3.5) * 34, y = 424; if (i < c.dot) circ(x, y, 8, P.title); else if (i === c.dot) circ(x, y, 9, RED); else circ(x, y, 8, null, P.faint, 2); }
}
function stamp(c, t) {
  const L = c.stamp === 'LOVE' ? ['LOVE', 'ME'] : ['TEST', 'YOURSELF'], u = eo(seg(t, c.a, c.a + .12)), sc = lerp(1.05, 1, u);
  const fade = c.d === 'quiz' ? 1 - .85 * ss(seg(t, c.a + .32, c.a + .5)) : 1;   // the practice cards: the stamp, then the answer under it
  g.save(); g.translate(540, 960); g.scale(sc, sc); g.globalAlpha = .92 * fade;
  const f = c.stamp === 'LOVE' ? '400 230px Gloock' : fitFont('YOURSELF', 930, 190, '400 $px Gloock');
  L.forEach((s, i) => txt(s, 0, (i - .5) * (c.stamp === 'LOVE' ? 200 : 170), f, RED));
  g.restore();
}
function capOn(t) {
  const c = cardAt(t); if (!c.dark || NOCAP) return;
  let cur = null; for (const k of CAPS) if (t >= k[0] - .03 && k[0] >= c.a - .05) cur = k;
  if (!cur) return;
  g.save(); g.font = fitFont(cur[1], 940, 72, '900 $px Figtree'); g.textAlign = 'center'; g.textBaseline = 'middle';
  g.lineJoin = 'round'; g.strokeStyle = '#000'; g.lineWidth = 12; g.strokeText(cur[1], 540, 1192); g.fillStyle = '#fff'; g.fillText(cur[1], 540, 1192); g.restore();
}
function cardsScene(t) {
  const c = cardAt(t), P = PAL[c.dark], u = t - c.a;
  g.fillStyle = P.bg; g.fillRect(0, 0, W, H);
  header(c, P);
  const f = D[c.d](u, P, c.dark, t, c);
  if (f) txt(f, 540, 1440, fitFont(f, 960, 56, 'italic 400 $px Crimson'), P.faint);
  if (c.stamp) stamp(c, t);
  capOn(t);
}

// the end card (client, 08/12): the real logo on its cream rounded square, « Download now », Apple's badge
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

const NOCAP = new URLSearchParams(location.search).has('nocap');   // a clean frame for the cover
window.DUR = DUR;
window.render = t => {
  g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; noGlow();
  if (t < SCENE.bee[1]) beeScene(t);
  else if (t < SCENE.black[1]) blackScene(t);
  else if (t < T.card) cardsScene(t);
  if (t < T.card) txt('welock.in', 64, 236, 'italic 400 40px Crimson', t >= SCENE.cards[0] && !cardAt(t).dark ? 'rgba(60,60,60,.55)' : 'rgba(255,255,255,.6)', 'left');
  endCard(t);
};
window.TEXTS = t => {
  // the captions are the subtitle bar (each holds while its words are said): readcheck.mjs is told only the call to action
  const out = [];
  if (t >= T.logo + .2) out.push({ id: 'cta', text: CTA, x0: 100, y0: CTA_Y - 70, x1: 980, y1: CTA_Y + 20 });
  return out;
};
window.EV = ST.EVENTS.slice().sort((a, b) => a.t - b.t);

await Promise.all(['900 80px Figtree', '800 54px Figtree', '400 40px Crimson', 'italic 400 40px Crimson', '400 200px Gloock', '400 34px DMMono'].map(f => document.fonts.load(f)));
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
