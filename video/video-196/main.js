// The page: window.render(t) paints the frame at t from still sequences (out/frames) and the timeline.
import { DUR, T, VO, HOOK, CAPS, NAME, SUB, CTA, mirrorAt } from './timeline.js';
import { clamp, lerp, seg, eio, eo, ss } from '/core/lib.js';
const W = 1080, H = 1920, BLUE = '#1f3fd6', INK = '#0d1433', WHITE = '#ffffff';
const c = document.getElementById('c'); c.width = W; c.height = H; c.style.width = innerWidth + 'px'; c.style.height = innerHeight + 'px';
const g = c.getContext('2d');
const words = await (await fetch('voice/words.json')).json();
const bars = await fetch('bars.json').then(r => r.ok ? r.json() : null).catch(() => null);

// —— clips: folder, number of frames, film time of frame 0 (video-26 only)
const CLIPS = { mirror: [375, 3.2], intro: [105, 0], wire: [90], flat: [60], lit: [57], evo: [225], train: [225], guard: [225], statue: [225], dog: [225], island: [225], zoo: [225], comet: [225] };
const IMG = {};
const load = (k, i) => new Promise((ok, no) => { const m = new Image(); m.onload = () => ok(m); m.onerror = () => no(new Error(`missing out/frames/${k}/${i}`)); m.src = `out/frames/${k}/${String(i).padStart(4, '0')}.jpg`; });
await Promise.all(Object.entries(CLIPS).map(async ([k, [n]]) => { IMG[k] = await Promise.all([...Array(n)].map((_, i) => load(k, i))); }));
await Promise.all(['800 60px Fig', '900 60px Fig', '700 34px Mono'].map(f => document.fonts.load(f))); await document.fonts.ready;
const at = (k, s) => IMG[k][clamp(Math.floor(s * 30 + 1e-4), 0, CLIPS[k][0] - 1)];
const mirror = f => f < 3.3 ? at('intro', f) : at('mirror', f - 3.2);

const rr = (x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };
const mix = (A, B, k) => A.map((a, i) => lerp(a, B[i], k));
// draw a 9:16 picture: src = [sx, sy, sw, sh] in 1080x1920 units, dst = [x, y, w, h, radius]
function pic(im, src, dst, smooth = true) {
  const k = im.width / 1080, [x, y, w, h, r] = dst; g.save(); if (r > .5) { rr(x, y, w, h, r); g.clip(); }
  g.imageSmoothingEnabled = smooth; g.imageSmoothingQuality = 'high'; g.drawImage(im, src[0] * k, src[1] * k, src[2] * k, src[3] * k, x, y, w, h); g.restore();
}
const FULL_S = [0, 0, 1080, 1920], FULL_D = [0, 0, 1080, 1920, 0], CARD_S = [0, 440, 1080, 1012.5], CARD_D = [60, 200, 960, 900, 32];

function paper(t) {   // brand blue with the faint grid of a blueprint
  g.fillStyle = BLUE; g.fillRect(0, 0, W, H); g.strokeStyle = 'rgba(255,255,255,.07)'; g.lineWidth = 2; g.beginPath();
  for (let x = 0; x <= W; x += 60) { g.moveTo(x, 0); g.lineTo(x, H); } for (let y = 0; y <= H; y += 60) { g.moveTo(0, y); g.lineTo(W, y); } g.stroke();
}

// —— the typed panel
const FS = 66, LH = 80;
const parsed = CAPS.map(C => { const list = []; let i = 0;
  const lines = C.lines.map(L => { let hot = false; return L.split(' ').map(w => { if (w.startsWith('{')) hot = true; const o = { s: w.replace(/[{}]/g, ''), hot, i: i++ }; if (w.endsWith('}')) hot = false; list.push(o); return o; }); });
  const ws = words[C.id]; list.forEach((o, k) => { o.t = VO[C.id] + ws[k][1]; o.e = VO[C.id] + ws[k][2]; }); if (list.length !== ws.length) throw new Error('words of ' + C.id);
  return { ...C, lines, list }; });
const panelBox = C => C.n ? [60, 1130, 960, 350] : [60, 1490 - 60 - C.lines.length * LH, 960, 50 + C.lines.length * LH];
function panel(t) {
  const k = eo(seg(t, T.panel - .15, T.panel + .3)), out = seg(t, 21.3, 21.6); if (k <= 0 || out >= 1) return;
  let i = parsed.findIndex(C => t < C.b); if (i < 0) i = parsed.length - 1; const C = parsed[i], P = parsed[i - 1];
  let box = panelBox(C); if (P) box = mix(panelBox(P), box, eio(seg(t, C.a, C.a + .35)));
  const dy = (1 - k) * 560 + ss(out) * 760, [x, y0, w, h] = box, y = y0 + dy;
  g.save(); g.shadowColor = 'rgba(5,12,60,.35)'; g.shadowBlur = 50; g.shadowOffsetY = 14; g.fillStyle = WHITE; rr(x, y, w, h, 32); g.fill(); g.restore();
  let ty = y + 88;
  if (C.n) {
    g.font = '700 34px Mono'; g.fillStyle = BLUE; g.textBaseline = 'alphabetic'; g.fillText('THE BRIEF', x + 48, y + 64);
    for (let n = 0; n < 4; n++) { g.fillStyle = n < C.n ? BLUE : '#d5dbf5'; g.fillRect(x + w - 48 - (4 - n) * 42 + 10, y + 42, 32, 20); }
    ty = y + 146 - (C.lines.length === 3 ? 8 : 0) + (C.lines.length === 1 ? 26 : 0);
  }
  g.font = `800 ${FS}px Fig`; g.textBaseline = 'alphabetic'; let cx = x + 48, cy = ty, typing = true;
  C.lines.forEach((L, li) => { let px = x + 48; const py = ty + li * (C.n ? 76 : LH);
    L.forEach(o => { const full = g.measureText(o.s + ' ').width, d = Math.min(.32, Math.max(.1, o.e - o.t)), n = Math.ceil(o.s.length * clamp((t - o.t) / d + .001));
      if (t >= o.t) { const s = o.s.slice(0, n); g.fillStyle = o.hot ? BLUE : INK; g.fillText(s, px, py); cx = px + g.measureText(s).width + 8; cy = py; } px += full; }); });
  const last = C.list[C.list.length - 1]; typing = t < last.e + .1;
  if (typing || Math.floor(t * 2.5) % 2 === 0) { g.fillStyle = BLUE; g.fillRect(cx, cy - 50, 7, 60); }
}

// —— hook
function hook(t) {
  const o = 1 - ss(seg(t, 3.25, 3.5)); if (o <= 0) return; g.save(); g.globalAlpha = o;
  const gr = g.createLinearGradient(0, 0, 0, 640); gr.addColorStop(0, 'rgba(4,6,20,.72)'); gr.addColorStop(.62, 'rgba(4,6,20,.5)'); gr.addColorStop(1, 'rgba(4,6,20,0)'); g.fillStyle = gr; g.fillRect(0, 0, W, 640);
  g.font = '900 88px Fig'; g.textBaseline = 'alphabetic'; g.fillStyle = WHITE; g.fillText(HOOK[0], 66, 306);
  const w = g.measureText(HOOK[1]).width, k = eo(seg(t, VO.v1 + 1.66, VO.v1 + 1.98)); g.fillStyle = BLUE; if (k > 0) g.fillRect(50, 338, (w + 36) * k, 112); g.fillStyle = WHITE; g.fillText(HOOK[1], 66, 424); g.restore();
}

// —— the shot being built: blueprint, characters, light, sound
function build(t, dst, src) {
  pic(at('mirror', mirrorAt(T.blue - .02) - 3.2), src, dst);
  const s = t - T.blue, [x, y, w, h] = dst, k1 = eio(seg(t, T.blue, 15.35)), k2 = eio(seg(t, T.chars, T.chars + .5)), k3 = ei2(seg(t, T.light, T.light + .55));
  const clip = (path, draw) => { g.save(); g.beginPath(); path(); g.clip(); draw(); g.restore(); };
  if (k1 > 0 && k2 < 1) { clip(() => g.rect(x, y, w, h * k1), () => pic(at('wire', s), src, dst, false)); if (k1 < 1) { g.fillStyle = WHITE; g.fillRect(x, y + h * k1 - 5, w, 10); } }
  if (k2 > 0 && k3 < 1) { clip(() => g.rect(x, y, w * k2, h), () => pic(at('flat', t - 15.643), src, dst, false)); if (k2 < 1) { g.fillStyle = WHITE; g.fillRect(x + w * k2 - 5, y, 10, h); } }
  if (k3 > 0) clip(() => g.arc(x + 535, y + 905, Math.max(.1, 1500 * k3), 0, 7), () => pic(at('lit', t - 16.786), src, dst));
}
const ei2 = k => k * k;
function wave(t) {   // the real level of the music, band by band (bars.json, written by mix.py)
  const k = eo(seg(t, T.sound - .02, T.sound + .15)) * (1 - ss(seg(t, T.wall - .1, T.wall + .25))); if (k <= 0 || !bars) return;
  const B = bars.v[clamp(Math.round((t - bars.t0) * 30), 0, bars.v.length - 1)], n = B.length, bw = 960 / n; g.fillStyle = WHITE; g.globalAlpha = k;
  B.forEach((v, i) => { const q = Math.max(1, Math.round(v * 13)) * 14; for (let y = 0; y < q; y += 14) g.fillRect(60 + i * bw + 4, 1150 - y, bw - 8, 10); }); g.globalAlpha = 1;
}

// —— the wall of films, then the three cards of the end
const GRID = [['evo', 'train', 'guard'], ['statue', null, 'dog'], ['island', 'zoo', 'comet']];
const CARDS = { 0: [96, 300, 252, 448, 24], 1: [372, 232, 336, 597, 28], 2: [732, 300, 252, 448, 24] };
function wall(t) {
  const z = lerp(3, 1, eio(seg(t, T.wall - .05, T.wall + .85))), e = eio(seg(t, T.end - .2, T.end + .45)), order = [[0, 0], [0, 1], [0, 2], [2, 0], [2, 1], [2, 2], [1, 0], [1, 2], [1, 1]];
  if (e > 0) paper(t); else { g.fillStyle = '#000'; g.fillRect(0, 0, W, H); }
  order.forEach(([r, q]) => { const cw = 360 * z, ch = 640 * z; let d = [540 + (q - 1.5) * cw, 960 + (r - 1.5) * ch, cw, ch, 0];
    if (e > 0) d = r === 1 ? mix(d, CARDS[q], e) : [d[0], d[1] + (r - 1) * 900 * e, cw, ch, 0];
    if (d[0] > W || d[1] > H || d[0] + d[2] < 0 || d[1] + d[3] < 0) return;
    const im = GRID[r][q] ? at(GRID[r][q], t - T.wall) : mirror(mirrorAt(t)); pic(im, FULL_S, d); });
  if (e === 0 && z < 1.6) { g.fillStyle = '#000'; const o = seg(z, 1.6, 1); g.globalAlpha = o; for (const x of [360, 720]) g.fillRect(540 + (x - 540) * z - 4, 0, 8, H); for (const y of [640, 1280]) g.fillRect(0, 960 + (y - 960) * z - 4, W, 8); g.globalAlpha = 1; }
}
function endCard(t) {
  const k = i => eo(seg(t, T.end + .15 + i * .12, T.end + .55 + i * .12)); g.textAlign = 'center'; g.textBaseline = 'alphabetic';
  const line = (s, font, y, i, col = WHITE) => { const a = k(i); if (a <= 0) return; g.globalAlpha = a; g.font = font; g.fillStyle = col; g.fillText(s, 540, y + (1 - a) * 40); g.globalAlpha = 1; };
  line(NAME[0], '900 150px Fig', 984, 0); line(NAME[1], '900 150px Fig', 1122, 0); line(SUB, '700 52px Fig', 1212, 1);
  const a = k(2); if (a > 0) { g.globalAlpha = a; const y = 1276 + (1 - a) * 40; g.fillStyle = WHITE; rr(320, y, 440, 124, 62); g.fill(); g.font = '800 58px Fig'; g.fillStyle = BLUE; g.fillText(CTA, 540, y + 82); g.globalAlpha = 1; }
  g.textAlign = 'left';
}

window.render = t => {
  g.globalAlpha = 1;
  if (t < T.wall - .05) {
    const k = eio(seg(t, T.panel - .15, T.panel + .35)) * (1 - eio(seg(t, T.blue - .1, T.blue + .35))), src = mix(FULL_S, CARD_S, k), dst = mix(FULL_D, CARD_D, k);
    paper(t); if (t < T.blue) pic(mirror(mirrorAt(t)), src, dst); else build(t, dst, src);
    hook(t); wave(t);
  } else { wall(t); wave(t); if (t > T.end - .1) endCard(t); }
  panel(t);
};
window.DUR = DUR;
// captions typed with the voice are subtitles: they are not listed here
window.TEXTS = t => { const L = []; if (t < 3.3) L.push({ id: 'hook1', text: HOOK[0], x0: 66, y0: 230, x1: 930, y1: 320 }, { id: 'hook2', text: HOOK[1], x0: 66, y0: 340, x1: 860, y1: 450 });
  if (t > T.end + .4) L.push({ id: 'name', text: NAME.join(' '), x0: 150, y0: 870, x1: 930, y1: 1130 }); if (t > T.end + .5) L.push({ id: 'sub', text: SUB, x0: 200, y0: 1165, x1: 880, y1: 1225 }); if (t > T.end + .6) L.push({ id: 'cta', text: CTA, x0: 320, y0: 1276, x1: 760, y1: 1400 }); return L; };
const EV = [{ t: VO.v1 + 1.7, type: 'mark' }, { t: 1.0, type: 'step' }, { t: 2.1, type: 'back' }, { t: T.panel - .1, type: 'panel' }, { t: 7.05, type: 'drop' }, { t: 8.0, type: 'step' }, { t: 9.05, type: 'back' }, { t: T.dip, type: 'cut' }, { t: T.dip + .1, type: 'back' }, { t: T.girl, type: 'cut' }, { t: T.girl + .15, type: 'back' }, { t: T.s5, type: 'step' }, { t: T.blue, type: 'scan' }, { t: T.chars, type: 'chars' }, { t: T.light, type: 'light' }, { t: T.sound, type: 'sound' }, { t: T.wall, type: 'wall' }, { t: T.end, type: 'end' }];
parsed.forEach(C => C.list.forEach(o => { const n = Math.max(1, Math.round(o.s.length / 2)); for (let j = 0; j < n; j++) EV.push({ t: +(o.t + j * Math.min(.32, o.e - o.t) / n).toFixed(3), type: 'key' }); }));
window.EV = EV.sort((a, b) => a.t - b.t);
window.render(0); window.READY = true;
