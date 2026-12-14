// video-107 « Le décollage » — page contract (render(t), DUR, READY, EV, TEXTS) for the lemo-opuscar render tools.
// Pure function of t, drawn in 2D: the reference reel's glowing white line art on black with one red accent (a rocket
// leaving the ground, the moon, a stick figure who quits the gym, the alarm, the business, a 66-day grid, a curve).
// Ours: in the last scene a phone stands on the floor; it locks (red padlock) on « GOOD. » and stays down when he lifts off.
import * as ST from './story.js';
import { seg, ss, eo, eio, clamp, lerp, hash } from '/core/lib.js';
const { SC, TXT, PARA, LOCK, LIFT, T, DUR } = ST;

const W = 1080, H = 1920, GR = 1450;
const cv = document.getElementById('c'); cv.width = W; cv.height = H;
cv.style.width = (innerWidth || W) + 'px'; cv.style.height = (innerHeight || H) + 'px';
const g = cv.getContext('2d');
const WH = '#F4F4F6', RD = '#FF2A4F', CREAM = '#F5F0E8', LOGO_BG = '#F9EBDE', CTA = 'Download now';
const WGL = 'rgba(255,255,255,.85)', RGL = 'rgba(255,42,79,.95)';
let logo, badge;
function noGlow() { g.shadowBlur = 0; g.shadowColor = 'rgba(0,0,0,0)'; g.shadowOffsetY = 0; }
function glow(x, y, r, col, a) { const gr = g.createRadialGradient(x, y, 1, x, y, r); gr.addColorStop(0, col.replace('A', a)); gr.addColorStop(1, col.replace('A', 0)); g.fillStyle = gr; g.fillRect(x - r, y - r, 2 * r, 2 * r); }
// one glowing stroke: fn() builds the path
function S(fn, w = 6, col = WH, blur = 16, gc = WGL, a = 1) {
  g.save(); g.globalAlpha *= a; g.strokeStyle = col; g.lineWidth = w; g.lineCap = 'round'; g.lineJoin = 'round';
  g.shadowColor = gc; g.shadowBlur = blur; g.beginPath(); fn(); g.stroke(); g.restore();
}
function F(fn, col = WH, blur = 16, gc = WGL, a = 1) { g.save(); g.globalAlpha *= a; g.fillStyle = col; g.shadowColor = gc; g.shadowBlur = blur; g.beginPath(); fn(); g.fill(); g.restore(); }
function txt(s, x, y, font, col = WH, align = 'center', a = 1, gc = null) {
  g.save(); g.globalAlpha *= a; g.font = font; g.fillStyle = col; g.textAlign = align; g.textBaseline = 'middle';
  if (gc) { g.shadowColor = gc; g.shadowBlur = 22; } g.fillText(s, x, y); g.restore();
}

// ———————————————————— the stage ————————————————————
function spot(a = 1, red = 0) {
  const c = red ? '255,60,90' : '255,255,255';
  for (const [w0, w1, al] of [[60, 300, .05], [85, 350, .04], [110, 400, .03]]) {
    const gr = g.createLinearGradient(0, 0, 0, GR);
    gr.addColorStop(0, `rgba(${c},${al * 2.4 * a})`); gr.addColorStop(1, `rgba(${c},${al * 1.3 * a})`);
    g.fillStyle = gr; g.beginPath(); g.moveTo(540 - w0, -40); g.lineTo(540 + w0, -40); g.lineTo(540 + w1, GR); g.lineTo(540 - w1, GR); g.fill();
  }
  g.save(); g.translate(540, GR); g.scale(1, .14); glow(0, 0, 430, `rgba(${c},A)`, .3 * a); g.restore();
}
function ground(y = GR, a = 1) {
  const gr = g.createLinearGradient(0, 0, W, 0);
  gr.addColorStop(0, 'rgba(255,255,255,0)'); gr.addColorStop(.5, `rgba(255,255,255,${.95 * a})`); gr.addColorStop(1, 'rgba(255,255,255,0)');
  g.save(); g.shadowColor = WGL; g.shadowBlur = 12; g.strokeStyle = gr; g.lineWidth = 4; g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); g.restore();
}
function fuel(p, a = 1) {
  const x = 880, y = 730, w = 40, h = 520, red = p < 40, col = red ? RD : WH, gc = red ? RGL : WGL;
  g.save(); g.globalAlpha = a;
  txt('FUEL', x + w / 2, y - 26, '800 24px Figtree');
  S(() => g.roundRect(x, y, w, h, 12), 4);
  const fh = (h - 14) * p / 100; F(() => g.roundRect(x + 7, y + h - 7 - fh, w - 14, fh, 6), col, 18, gc);
  txt(Math.round(p) + '%', x + w / 2, y + h + 34, '800 24px Figtree', red ? RD : WH);
  g.restore();
}
function arrowDown(x, y, len, a) {
  S(() => { g.moveTo(x, y); g.lineTo(x, y + len); g.moveTo(x - 20, y + len - 24); g.lineTo(x, y + len); g.lineTo(x + 20, y + len - 24); }, 7, RD, 18, RGL, a);
}
function ring(x, y, r, a, col = RD, gc = RGL) { S(() => g.arc(x, y, r, 0, Math.PI * 2), 4, col, 16, gc, a); }

// ———————————————————— the rocket ————————————————————
function rocket(x, yb, fl, s = 1) {
  g.save(); g.translate(x, yb); g.scale(s, s);
  if (fl > 0) {
    const L = 110 + 300 * fl, fk = 1 + .08 * Math.sin(yb * .3 + x);
    const gr = g.createLinearGradient(0, 0, 0, L);
    gr.addColorStop(0, 'rgba(255,240,245,.95)'); gr.addColorStop(.25, 'rgba(255,42,79,.9)'); gr.addColorStop(1, 'rgba(255,42,79,0)');
    g.save(); g.shadowColor = RD; g.shadowBlur = 40; g.fillStyle = gr; g.beginPath(); g.moveTo(-24, 0); g.quadraticCurveTo(-34 * fk, L * .4, 0, L * fk); g.quadraticCurveTo(34 * fk, L * .4, 24, 0); g.fill(); g.restore();
    glow(0, 60, 200, 'rgba(255,42,79,A)', .45 * fl);
  }
  S(() => {
    g.moveTo(-18, -34); g.lineTo(-26, 0); g.lineTo(26, 0); g.lineTo(18, -34);
    g.moveTo(-36, -34); g.lineTo(36, -34); g.lineTo(36, -470); g.lineTo(-36, -470); g.closePath();
    g.moveTo(-36, -470); g.quadraticCurveTo(-32, -560, 0, -615); g.quadraticCurveTo(32, -560, 36, -470);
    g.moveTo(-36, -170); g.lineTo(36, -170); g.moveTo(-36, -340); g.lineTo(36, -340);
    g.moveTo(-36, -150); g.lineTo(-70, -64); g.lineTo(-70, -22); g.lineTo(-36, -52);
    g.moveTo(36, -150); g.lineTo(70, -64); g.lineTo(70, -22); g.lineTo(36, -52);
  }, 5);
  S(() => { for (const y of [-420, -270]) { g.rect(-16, y, 11, 28); g.rect(5, y, 11, 28); } }, 3);
  g.restore();
}
function tower(dy, arms = 1) {
  S(() => {
    g.moveTo(320, 790 + dy); g.lineTo(320, GR + dy); g.moveTo(372, 790 + dy); g.lineTo(372, GR + dy);
    for (let y = 800; y < GR - 40; y += 72) { g.moveTo(320, y + dy); g.lineTo(372, y + 36 + dy); g.lineTo(320, y + 72 + dy); }
    if (arms > 0) for (const y of [1010, 1210]) { g.moveTo(372, y + dy); g.lineTo(372 + 120 * arms, y + dy); }
  }, 4);
}
function pad(dy) { S(() => { g.moveTo(420, GR - 26 + dy); g.lineTo(660, GR - 26 + dy); g.moveTo(450, GR - 26 + dy); g.lineTo(450, GR + dy); g.moveTo(630, GR - 26 + dy); g.lineTo(630, GR + dy); }, 4); }
function smoke(t, dy, k0 = 0) {
  const k = ss(seg(t, k0, k0 + 1.8)), a = .55 * (1 - seg(t, k0 + 1.2, k0 + 2.4));
  if (a <= 0) return;
  for (let i = 0; i < 10; i++) { const s = i % 2 ? 1 : -1, d = (i >> 1) + 1; ring(540 + s * d * 70 * (1 + k * .6), GR - 40 + dy - (i % 3) * 14, 26 + 14 * d * k + 8 * hash(i), a, WH, WGL); }
}
function streaks(dy, a) {
  if (a <= 0) return;
  for (let i = 0; i < 46; i++) {
    const x = 110 + hash(i) * 860, len = 60 + hash(i + 7) * 160, y = ((hash(i + 50) * 2300 + dy * 1.7) % 2300) - 300;
    S(() => { g.moveTo(x, y); g.lineTo(x, y + len); }, 2, WH, 6, WGL, a * (.25 + .35 * hash(i + 3)));
  }
}
function timer(t) {
  const s = Math.round(lerp(1, 161, seg(t, 0, 3.6))), mm = String(Math.floor(s / 60)).padStart(2, '0'), ss_ = String(s % 60).padStart(2, '0');
  txt('T+', 92, 735, '800 24px Figtree', WH, 'left'); txt(`${mm}:${ss_}`, 92, 770, '800 40px Figtree', WH, 'left');
}

// ———————————————————— the stick figure ————————————————————
const P = {
  stand: { h: [0, -238], n: [0, -206], hip: [0, -112], kl: [-10, -56], kr: [10, -56], fl: [-20, 0], fr: [20, 0], el: [-26, -156], er: [26, -156], hl: [-30, -106], hr: [30, -106] },
  crouch: { h: [34, -168], n: [22, -142], hip: [-28, -74], kl: [26, -62], kr: [32, -54], fl: [-6, 0], fr: [12, 0], el: [34, -98], er: [28, -94], hl: [48, -62], hr: [42, -58] },
  lieBench: { h: [152, -122], n: [120, -114], hip: [0, -112], kl: [-56, -156], kr: [-66, -150], fl: [-82, 0], fr: [-98, 0], el: [116, -164], er: [124, -160], hl: [118, -212], hr: [126, -208] },
  lieBed: { h: [142, -112], n: [110, -104], hip: [0, -100], kl: [-70, -102], kr: [-72, -96], fl: [-142, -100], fr: [-144, -94], el: [60, -100], er: [62, -96], hl: [10, -100], hr: [12, -96] },
  reach: { h: [128, -140], n: [98, -118], hip: [0, -100], kl: [-70, -102], kr: [-72, -96], fl: [-142, -100], fr: [-144, -94], el: [60, -100], er: [150, -150], hl: [10, -100], hr: [196, -136] },
  sit: { h: [18, -248], n: [12, -216], hip: [0, -126], kl: [62, -130], kr: [56, -126], fl: [64, 0], fr: [54, 0], el: [52, -166], er: [46, -160], hl: [102, -152], hr: [96, -148] },
  slump: { h: [96, -168], n: [62, -182], hip: [0, -126], kl: [62, -130], kr: [56, -126], fl: [64, 0], fr: [54, 0], el: [74, -148], er: [70, -146], hl: [118, -148], hr: [112, -146] },
};
function pmix(a, b, k) { const o = {}; for (const j in a) o[j] = [lerp(a[j][0], b[j][0], k), lerp(a[j][1], b[j][1], k)]; return o; }
function walk(ph) {
  const s = Math.sin(ph), o = { ...P.stand };
  o.kl = [-4 + 22 * s, -58]; o.fl = [-6 + 44 * s, -Math.max(0, 10 * Math.cos(ph))]; o.kr = [4 - 22 * s, -58]; o.fr = [6 - 44 * s, -Math.max(0, -10 * Math.cos(ph))];
  o.hl = [-12 - 30 * s, -108]; o.hr = [12 + 30 * s, -108]; o.el = [-14 - 14 * s, -158]; o.er = [14 + 14 * s, -158];
  return o;
}
function fig(x, y, p, a = 1) {
  g.save(); g.translate(x, y);
  S(() => { const L = (...k) => { g.moveTo(...p[k[0]]); for (const j of k.slice(1)) g.lineTo(...p[j]); }; L('n', 'hip'); L('hip', 'kl', 'fl'); L('hip', 'kr', 'fr'); L('n', 'el', 'hl'); L('n', 'er', 'hr'); }, 11, WH, 18, WGL, a);
  F(() => g.arc(p.h[0], p.h[1], 24, 0, Math.PI * 2), WH, 20, WGL, a);
  g.restore();
}
function jets(x, y, k) {
  if (k <= 0) return;
  for (const dx of [-14, 14]) {
    const L = 60 + 120 * k, gr = g.createLinearGradient(0, y, 0, y + L);
    gr.addColorStop(0, 'rgba(255,240,245,.95)'); gr.addColorStop(.3, 'rgba(255,42,79,.9)'); gr.addColorStop(1, 'rgba(255,42,79,0)');
    g.save(); g.shadowColor = RD; g.shadowBlur = 30; g.fillStyle = gr; g.beginPath(); g.moveTo(x + dx - 10, y); g.quadraticCurveTo(x + dx - 14, y + L * .4, x + dx, y + L); g.quadraticCurveTo(x + dx + 14, y + L * .4, x + dx + 10, y); g.fill(); g.restore();
  }
  glow(x, y + 30, 150, 'rgba(255,42,79,A)', .5 * k);
}

// ———————————————————— the scenes ————————————————————
function sceneA(t) {
  const lift = t > 1 ? 300 * (t - 1) ** 2 : 0, rise = Math.min(lift, 200), dy = lift - rise;
  spot(1 - clamp(dy / 700, 0, 1)); streaks(dy, clamp((t - 1.5) / .6, 0, 1));
  tower(dy, 1 - ss(seg(t, .8, 1.1))); pad(dy); ground(GR + dy); smoke(t, dy);
  rocket(540 + (t < 1.3 ? Math.sin(t * 70) * 2 : 0), GR - 30 - rise, clamp(.25 + (t - .2) * .7, 0, 1));
  fuel(lerp(99, 33, ss(seg(t, .1, 3.6)))); timer(t);
}
function sceneB(t) {
  const k = seg(t, SC.B[0], SC.B[1]);
  S(() => g.arc(200, 2900 - 40 * k, 1700, -1.85, -.85), 5);
  g.save(); g.beginPath(); g.arc(200, 2900 - 40 * k, 1700, 0, Math.PI * 2); g.clip(); glow(540, 1350 - 40 * k, 700, 'rgba(255,255,255,A)', .06); g.restore();
  const mx = 770, my = 900; S(() => g.arc(mx, my, 72, 0, Math.PI * 2), 5); S(() => { g.arc(mx - 22, my - 14, 14, 0, 7); g.moveTo(mx + 34, my + 10); g.arc(mx + 22, my + 10, 12, 0, 7); g.moveTo(mx - 2, my + 34); g.arc(mx - 10, my + 34, 8, 0, 7); }, 3);
  const bz = u => [lerp(lerp(430, 470, u), lerp(470, 680, u), u), lerp(lerp(1240, 940, u), lerp(940, 880, u), u)];
  const q = eo(k) * .92;
  for (let i = 0; i < 40; i++) { const u = i / 40 * q; if (u > q - .03) break; const [px, py] = bz(u); F(() => g.arc(px, py, 3, 0, 7), WH, 6, WGL, .6); }
  const [cx, cy] = bz(q), [qx, qy] = bz(Math.max(0, q - .01));
  g.save(); g.translate(cx, cy); g.rotate(Math.atan2(cy - qy, cx - qx) + Math.PI / 2); S(() => { g.roundRect(-13, -22, 26, 40, 10); g.moveTo(-8, 22); g.lineTo(8, 22); }, 4); g.restore();
  txt('DAY ' + Math.min(3, 1 + Math.floor(k * 3)), cx - 60, cy + 10, '800 22px Figtree', WH, 'right');
  txt('coasting…', 92, 760, '600 26px Figtree', 'rgba(255,255,255,.7)', 'left');
  fuel(33);
}
function sceneC(t) {
  spot(); tower(0); pad(0); ground(); smoke(t, 0, SC.C[0] - .4);
  rocket(540 + Math.sin(t * 70) * 2, GR - 30, .2 + .08 * Math.sin(t * 30));
  const k = (t * 1.4) % 1;
  for (const x of [415, 665]) { arrowDown(x, 1010 + 30 * k, 200, .9 * (1 - k * .5)); }
  txt('GRAVITY', 120, 1290, '800 24px Figtree', RD, 'left', 1, RGL);
  fuel(lerp(98, 90, seg(t, SC.C[0], SC.C[1])));
}
function sceneD(t) {
  const sizes = PARA.map(l => l.map(w => w[1]).join(' ')); g.font = '900 100px Figtree';
  const fs = Math.min(100, 100 * 840 / Math.max(...sizes.map(s => g.measureText(s).width)));
  g.font = `900 ${fs}px Figtree`; const sp = g.measureText(' ').width;
  PARA.forEach((line, i) => {
    let x = 92; const y = 480 + i * fs * 1.22;
    for (const [tw, w, red] of line) {
      const a = ss(seg(t, tw - .12, tw + .12));
      if (a > 0) txt(w, x, y, `900 ${fs}px Figtree`, red ? RD : WH, 'left', a, red ? RGL : null);
      x += g.measureText(w).width + sp;
    }
  });
}
function bench() { S(() => { g.moveTo(360, GR - 95); g.lineTo(600, GR - 95); g.moveTo(385, GR - 95); g.lineTo(385, GR); g.moveTo(575, GR - 95); g.lineTo(575, GR); g.moveTo(628, GR - 290); g.lineTo(628, GR); g.moveTo(600, GR - 230); g.lineTo(628, GR - 230); }, 6); }
function sceneGym(t) {
  spot(); ground(); bench();
  const FX = 470; let x = FX, p, plate = [588, GR - 238];
  if (t < 12.5) { x = lerp(170, 360, seg(t, 11.95, 12.5)); p = walk(t * 9); }
  else if (t < 12.9) { x = lerp(360, FX, ss(seg(t, 12.5, 12.75))); p = t < 12.75 ? walk(t * 9) : P.stand; }
  else if (t < 13.1) { p = pmix(P.stand, P.lieBench, ss(seg(t, 12.9, 13.1))); }
  else if (t < 14.05) { const d = .5 - .5 * Math.cos((t - 13.1) / .48 * Math.PI * 2), q = P.lieBench; p = { ...q, el: [q.el[0] - 30 * d, q.el[1] + 25 * d], er: [q.er[0] - 30 * d, q.er[1] + 25 * d], hl: [q.hl[0], q.hl[1] + 70 * d], hr: [q.hr[0], q.hr[1] + 70 * d] }; plate = [FX + p.hl[0], GR + p.hl[1] - 26]; }
  else if (t < 14.25) { p = pmix(P.lieBench, P.stand, ss(seg(t, 14.05, 14.25))); }
  else { x = lerp(FX, 980, seg(t, 14.25, 14.95)); p = walk(t * 10); }
  fig(x, GR, p);
  ring(plate[0], plate[1], 30, 1, WH, WGL); F(() => g.arc(plate[0], plate[1], 7, 0, 7));
}
function sceneBed(t) {
  spot(); ground();
  S(() => { g.moveTo(220, GR - 80); g.lineTo(530, GR - 80); g.moveTo(236, GR - 80); g.lineTo(236, GR); g.moveTo(520, GR - 175); g.lineTo(520, GR); g.moveTo(220, GR - 80); g.lineTo(220, GR - 120); }, 6);
  S(() => { g.moveTo(548, GR - 95); g.lineTo(620, GR - 95); g.moveTo(556, GR - 95); g.lineTo(556, GR); g.moveTo(612, GR - 95); g.lineTo(612, GR); }, 5);
  const ringing = t > 15.5 && t < 16.6, sh = ringing ? Math.sin(t * 90) * 4 : 0, cx = 584 + sh;
  S(() => g.roundRect(cx - 30, GR - 160, 60, 60, 10), 5);
  const on = !ringing || Math.sin(t * 24) > 0;
  txt('06:00', cx, GR - 130, '800 20px Figtree', on ? RD : 'rgba(255,42,79,.3)', 'center', 1, on ? RGL : null);
  if (ringing) for (const s of [-1, 1]) S(() => { g.arc(cx, GR - 130, 50, s > 0 ? -.6 : Math.PI - .6, s > 0 ? .6 : Math.PI + .6); }, 3, WH, 10, WGL, .5 + .5 * Math.sin(t * 20));
  const k = ss(seg(t, 16.3, 16.55)) * (1 - ss(seg(t, 16.75, 17.0)));
  fig(370, GR, pmix(P.lieBed, P.reach, k));
}
function sceneDesk(t) {
  spot(); ground();
  S(() => { g.moveTo(425, GR - 115); g.lineTo(510, GR - 115); g.moveTo(430, GR - 115); g.lineTo(420, GR - 240); g.moveTo(440, GR - 115); g.lineTo(440, GR); g.moveTo(500, GR - 115); g.lineTo(500, GR); }, 6);
  S(() => { g.moveTo(535, GR - 140); g.lineTo(790, GR - 140); g.moveTo(550, GR - 140); g.lineTo(550, GR); g.moveTo(775, GR - 140); g.lineTo(775, GR); g.moveTo(585, GR - 144); g.lineTo(665, GR - 144); g.lineTo(682, GR - 235); }, 6);
  const ca = ss(seg(t, 17.5, 17.8)), cx = 640, cy = 1110;
  g.save(); g.globalAlpha = ca;
  S(() => g.roundRect(cx - 150, cy - 85, 300, 170, 16), 4);
  F(() => { for (let i = 0; i < 3; i++) g.arc(cx - 128 + i * 14, cy - 66, 4, 0, 7); }, WH, 4, WGL, .7);
  txt('SALES TODAY', cx, cy - 34, '800 24px Figtree');
  txt('0', cx, cy + 28, '900 64px Figtree', RD, 'center', 1, RGL);
  for (let y = cy + 95; y < GR - 245; y += 22) F(() => g.arc(cx + 30, y, 3, 0, 7), WH, 4, WGL, .6);
  g.restore();
  const k = ss(seg(t, 19.38, 19.7)), typing = (1 - k) * Math.abs(Math.sin(t * 16)) * 6;
  const p = pmix(P.sit, P.slump, k); p.hl = [p.hl[0], p.hl[1] - typing]; p.hr = [p.hr[0], p.hr[1] + typing - 6];
  fig(470, GR, p);
  if (t > 19.4) ring(470 + p.h[0], GR + p.h[1], 30 + 50 * seg(t, 19.4, 19.9), 1 - seg(t, 19.4, 19.9));
}
function sceneF(t) {
  spot(1, 1); ground();
  S(() => { g.moveTo(470, GR - 24); g.lineTo(610, GR - 24); g.moveTo(470, GR - 24); g.lineTo(470, GR); g.moveTo(610, GR - 24); g.lineTo(610, GR); }, 5, RD, 16, RGL);
  const yr = t < 21.05 ? 2026 : t < 21.95 ? 2027 : 2028;
  txt('JAN ' + yr, 540, GR + 48, '900 28px Figtree', RD, 'center', 1, RGL);
  const c = .5 - .5 * Math.cos(clamp((t - 20.55) / .55, 0, 3) * Math.PI * 2);
  const hop = t > 22.0 ? 0 : 0, up = 40 * ss(seg(t, 22.0, 22.45));
  fig(540, GR - 24 - up - hop, pmix(P.stand, P.crouch, t < 22.0 ? c * .7 : 0));
  jets(540, GR - 24 - up, ss(seg(t, 21.95, 22.15)));
  if (t > 21.95) ring(540, GR - 10, 40 + 60 * seg(t, 21.95, 22.4), 1 - seg(t, 21.95, 22.4));
  fuel(t < 20.85 ? 96 : lerp(96, 54, ss(seg(t, 20.85, 21.1))));
}
function sceneG(t) {
  if (t < 22.95) return;
  const a = ss(seg(t, 22.95, 23.2)) * (1 - ss(seg(t, 28.1, 28.35)));
  const n = Math.round(66 * eio(seg(t, 24.88, 25.95)));
  const s = 58, gp = 12, x0 = (W - (11 * s + 10 * gp)) / 2, y0 = 690;
  g.save(); g.globalAlpha = a;
  for (let i = 0; i < 66; i++) {
    const x = x0 + (i % 11) * (s + gp), y = y0 + Math.floor(i / 11) * (s + gp);
    if (i < n) F(() => g.roundRect(x, y, s, s, 8), i < 14 ? RD : WH, 14, i < 14 ? RGL : WGL);
    else S(() => g.roundRect(x, y, s, s, 8), 2, 'rgba(255,255,255,.35)', 0);
  }
  txt('DAY ' + Math.max(1, n), 540, 1190, '900 30px Figtree', n >= 66 ? RD : WH, 'center', 1, n >= 66 ? RGL : null);
  txt('LALLY ET AL., 2010 · UCL · 96 PEOPLE · MEDIAN 66 DAYS (RANGE 18–254)', 540, 1300, '700 20px Figtree', 'rgba(255,255,255,.5)');
  g.restore();
}
function sceneH(t) {
  const a = ss(seg(t, 28.35, 28.6)), ox = 160, oy = 1340, X = 770, Y = 560;
  g.save(); g.globalAlpha = a;
  S(() => { g.moveTo(ox, oy - Y - 60); g.lineTo(ox, oy); g.lineTo(ox + X, oy); }, 4);
  g.save(); g.setLineDash([8, 12]); S(() => { g.moveTo(ox, oy - Y); g.lineTo(ox + X, oy - Y); }, 2, 'rgba(255,255,255,.6)', 0); g.restore();
  txt('AUTOPILOT', ox + X, oy - Y - 28, '800 22px Figtree', WH, 'right');
  txt('DAY 1', ox, oy + 36, '800 22px Figtree'); txt('DAY 66', ox + X * .72, oy + 36, '800 22px Figtree');
  const f = u => [ox + u * X, oy - Y * (1 - Math.exp(-u * 4.2)) / (1 - Math.exp(-4.2))];
  const p = eio(seg(t, 28.5, 29.7)), N = 80;
  for (const [u0, u1, col, gc] of [[0, .24, RD, RGL], [.24, 1, WH, WGL]]) {
    const e = Math.min(u1, p); if (e <= u0) continue;
    S(() => { for (let i = 0; i <= N; i++) { const [x, y] = f(lerp(u0, e, i / N)); i ? g.lineTo(x, y) : g.moveTo(x, y); } }, col === RD ? 9 : 5, col, 18, gc);
  }
  const [rx, ry] = f(p), [qx, qy] = f(Math.max(0, p - .01));
  g.save(); g.translate(rx, ry); g.rotate(Math.atan2(ry - qy, rx - qx) + Math.PI / 2); g.translate(0, 16); rocket(0, 0, .4, .09); g.restore();
  txt('BIGGEST JUMPS', ox + 170, oy - 120, '900 22px Figtree', RD, 'center', ss(seg(t, 29.88, 30.1)), RGL);
  txt('LALLY ET AL., 2010 · UCL · 96 PEOPLE', 540, oy + 100, '700 20px Figtree', 'rgba(255,255,255,.5)');
  g.restore();
}
function phone(t, x, y) {
  const k = ss(seg(t, LOCK, LOCK + .2));
  if (k > 0) glow(x, y - 62, 170, 'rgba(255,42,79,A)', .5 * k);
  S(() => g.roundRect(x - 34, y - 124, 68, 124, 12), 5, k > .5 ? RD : WH, 16, k > .5 ? RGL : WGL);
  if (k > 0) {
    F(() => g.roundRect(x - 13, y - 66, 26, 22, 4), RD, 16, RGL, k);
    S(() => { g.arc(x, y - 66, 9, Math.PI, 0); }, 5, RD, 12, RGL, k);
  } else S(() => { g.moveTo(x - 14, y - 70); g.lineTo(x + 14, y - 70); g.moveTo(x - 14, y - 58); g.lineTo(x + 8, y - 58); }, 3, WH, 6, WGL, .7);
}
function sceneI(t) {
  spot(); ground();
  const up = 420 * eio(seg(t, LIFT + .2, 37.7)), stand = ss(seg(t, 34.25, 34.6));
  phone(t, 790, GR);
  if (t < 34.6) { const k = (t * 1.3) % 1; for (const x of [470, 540, 610]) arrowDown(x, 960 + 40 * k, 120, .9 * (1 - k * .6) * (1 - stand)); }
  fig(540, GR - up, pmix(P.crouch, P.stand, stand));
  jets(540, GR - up, ss(seg(t, LIFT, LIFT + .3)));
  if (t > 34.95) ring(540, GR - 4, 40 + 90 * seg(t, 34.95, 35.6), 1 - seg(t, 34.95, 35.6));
}

// ———————————————————— the titles ————————————————————
function titles(t) {
  for (const [y, kind, red, words, from, to, strike] of TXT) {
    if (t < from || t >= to) continue;
    const vis = words.filter(w => t >= w[0] - .1); if (!vis.length) continue;
    const full = words.map(w => w[1]).join(' ');
    let fs = kind === 'S' ? 42 : kind === 'M' ? 64 : 116; const wt = kind === 'S' ? 700 : 900;
    g.font = `${wt} ${fs}px Figtree`; fs = Math.min(fs, fs * 860 / g.measureText(full).width); g.font = `${wt} ${fs}px Figtree`;
    const sp = g.measureText(' ').width, ws = vis.map(w => g.measureText(w[1]).width), tot = ws.reduce((a, b) => a + b, 0) + sp * (vis.length - 1);
    const struck = strike != null && t >= strike, dim = struck ? 1 - .6 * ss(seg(t, strike, strike + .2)) : 1;
    let x = 540 - tot / 2;
    vis.forEach((w, i) => {
      const a = ss(seg(t, w[0] - .1, w[0] + .1)) * dim, sc = lerp(1.12, 1, eo(seg(t, w[0] - .1, w[0] + .15)));
      g.save(); g.translate(x + ws[i] / 2, y); g.scale(sc, sc);
      txt(w[1], 0, 0, `${wt} ${fs}px Figtree`, red ? RD : WH, 'center', a, red ? RGL : null); g.restore();
      x += ws[i] + sp;
    });
    if (struck) { const k = eo(seg(t, strike, strike + .15)); S(() => { g.moveTo(540 - tot / 2 - 8, y); g.lineTo(540 - tot / 2 - 8 + (tot + 16) * k, y); }, 7, WH, 8, WGL, .9); }
  }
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
const SCENES = { A: sceneA, B: sceneB, C: sceneC, D: sceneD, gym: sceneGym, bed: sceneBed, desk: sceneDesk, F: sceneF, G: sceneG, H: sceneH, I: sceneI };
window.DUR = DUR;
window.render = t => {
  g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; noGlow(); g.filter = 'none';
  if (t >= T.card) { endCard(t); return; }
  g.fillStyle = '#000'; g.fillRect(0, 0, W, H);
  const bl = Math.max(0, 1 - Math.abs(t - 17.2) / .3) * 14;   // the reel's blur cut from the bed to the desk
  if (bl > .3) g.filter = `blur(${bl.toFixed(1)}px)`;
  for (const k in SC) if (t >= SC[k][0] && t < SC[k][1]) SCENES[k](t);
  if (!NOCAP) titles(t);
  g.filter = 'none';
  txt('welock.in', 64, 236, 'italic 400 40px Crimson', 'rgba(255,255,255,.6)', 'left');
};
window.TEXTS = t => {
  // the titles are the voice's (each holds while its words are said): readcheck.mjs is told only the call to action
  const out = [];
  if (t >= T.logo + .2) out.push({ id: 'cta', text: CTA, x0: 100, y0: CTA_Y - 70, x1: 980, y1: CTA_Y + 20 });
  return out;
};
window.EV = ST.EVENTS.slice().sort((a, b) => a.t - b.t);

await Promise.all(['900 116px Figtree', '700 42px Figtree', '800 66px Figtree', 'italic 400 40px Crimson'].map(f => document.fonts.load(f)));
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
