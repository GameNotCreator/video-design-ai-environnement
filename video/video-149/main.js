// video-149 « Finals week, except me » — the reel DhF4Il-hthE redone in 2D on its own soundtrack (times = the reel's).
// A student in a red hoodie (blocky, like the reel's voxel people, drawn flat) tells his finals week: the 192% he needs,
// the full library, the 24 h basement, a semester of lectures in one night, four energy drinks, the hill at 8 a.m., the
// exam hall, the one-line answer, everybody passed except him. The reel's word-by-word captions, swear words starred.
// Ours: on « we're low-key still in this » his phone locks (red padlock, 59:59); then the end card. Our red = his hoodie
// (no one else wears it), the failing numbers and the padlock.
import { g, W, H, RED, seg, eo, eio, clamp, lerp, h2, rr, rrs, ell, circ, ln, glow, run, fadeBlack, shake } from './kit.js';
import { lockCard } from './cards.js';

const T = { card: 100.2 }; T.logo = T.card + .25; const DUR = T.card + 3.3;
const LOCK = 99.45;
const EVENTS = [{ t: 0, type: 'audio', cuts: [], end: T.card, fade: .35 }, { t: LOCK, type: 'lock' }, { t: T.card, type: 'card' }, { t: T.logo, type: 'end' }];
const SKIN = '#ecbd92', HAIR = '#3a2417', JEANS = '#2e3a55', INK = '#16161a', PAPER = '#fbfbf9', AMBER = '#ffb347', WIN = '#ffd98a';
const MUTED = ['#5b6b7a', '#4d5c4a', '#6e5f4f', '#3f4d66', '#7a746c', '#5a5270', '#3e5c5c', '#7d6b4c', '#4f4f57', '#62707e'];
const HAIRS = ['#2b1c12', '#5a3d24', '#1d1d1d', '#7a5a33', '#3b2a1c', '#a07a4a'], SKINS = ['#ecbd92', '#d9a47a', '#b57d55', '#f1cba7', '#8d5b3a'];
const F = (w, s) => `${w} ${s}px Figtree`;
function txt(s, x, y, f, c, al = 'center') { g.font = f; g.fillStyle = c; g.textAlign = al; g.textBaseline = 'middle'; g.fillText(s, x, y); }
const CAPS = [[0, 1.18, "IN THIS TOWN,"], [1.18, 2.07, "IT'S FINALS WEEK."], [3.08, 3.74, "OR MY FINAL"], [3.74, 4.42, "WEEK."], [4.42, 5.08, "AT THIS POINT,"], [5.08, 5.42, "I DON'T GIVE"], [5.42, 6.04, "A F***."], [6.04, 6.56, "YESTERDAY,"], [6.56, 7.2, "I CALCULATED WHAT"], [7.2, 7.56, "I'D NEED ON"], [7.56, 8.1, "MY FINAL TO"], [8.1, 8.63, "PASS."], [10.36, 11.12, "WE'RE LOW-KEY"], [11.12, 12.18, "STILL IN THIS."], [12.18, 12.72, "NATURALLY,"], [12.72, 13.04, "I WENT TO"], [13.04, 13.7, "MACLENNAN TO LOCK"], [13.7, 14.55, "THE F*** IN."], [15.02, 15.64, "UNFORTUNATELY,"], [15.64, 16.54, "EVERY SINGLE F***ING"], [16.54, 17.64, "SEAT WAS TAKEN."], [17.64, 17.94, "HALF OF THESE"], [17.94, 18.46, "MOTHERF***ERS AREN'T"], [18.46, 19.2, "EVEN HERE."], [19.2, 19.62, "I'VE SEEN MORE"], [19.62, 20.2, "AVAILABLE HOUSING"], [20.2, 20.98, "IN MONTREAL THAN"], [20.98, 21.64, "AVAILABLE SEATS IN"], [21.64, 22.3, "MACLENNAN."], [22.3, 22.66, "SO,"], [22.66, 23.28, "I WENT UNDERGROUND"], [23.28, 24, "TO SALVAGE MY"], [24, 24.82, "GPA."], [24.82, 25.42, "IN THE F***ING"], [25.42, 26.29, "CYBERTHÈQUE."], [26.78, 27.32, "MEANWHILE,"], [27.32, 27.86, "MY FRIEND SAYS"], [27.86, 28.94, "HE'S ABSOLUTELY COOKED."], [28.94, 30.1, "THAT F***ER HAS"], [30.1, 30.88, "A 96 IN"], [30.88, 31.47, "THE CLASS."], [31.92, 32.36, "HE'S WORRIED ABOUT"], [32.36, 33.28, "LOSING HIS A."], [33.28, 33.88, "I'M WORRIED ABOUT"], [33.88, 34.42, "LOSING MY F***ING"], [34.42, 35.35, "STUDENT STATUS."], [35.86, 36.08, "SO,"], [36.08, 36.54, "I WATCHED AN"], [36.54, 37.42, "ENTIRE SEMESTER OF"], [37.42, 38.14, "LECTURES IN ONE"], [38.14, 38.79, "NIGHT."], [39.54, 40.82, "DID I TECHNICALLY"], [40.82, 41.92, "WATCH EVERY LECTURE?"], [41.92, 42.66, "YES."], [42.66, 43.16, "DID I RETAIN"], [43.16, 44.37, "ANY F***ING INFORMATION?"], [44.88, 45.76, "F*** NO."], [45.76, 46.48, "EVERYBODY ATTENDED"], [46.48, 47.06, "LECTURES."], [47.06, 47.72, "EVERYBODY DID THE"], [47.72, 48.2, "READINGS."], [48.2, 48.84, "EVERYBODY PREPARED"], [48.84, 49.36, "FOR THEIR F***ING"], [49.36, 50.18, "FINALS."], [50.18, 51.14, "EXCEPT ME."], [51.14, 51.54, "BY THREE IN"], [51.54, 51.98, "THE MORNING,"], [51.98, 52.44, "I HAD CONSUMED"], [52.44, 53.32, "FOUR BLOOM ENERGY"], [53.32, 53.92, "DRINKS FROM THE"], [53.92, 54.5, "COUCHE-TARD."], [54.5, 55.1, "I WASN'T RETAINING"], [55.1, 55.98, "INFORMATION ANYMORE."], [55.98, 56.32, "I WAS JUST"], [56.32, 57.06, "F***ING VIBRATING"], [57.06, 57.4, "AT THE SAME"], [57.4, 58.04, "FREQUENCY AS MY"], [58.04, 58.61, "LAPTOP."], [59.1, 60.36, "NOTHING QUITE PREPARES"], [60.36, 60.94, "YOU FOR ACADEMIC"], [60.94, 61.82, "SUCCESS LIKE CLIMBING"], [61.82, 62.56, "A F***ING MOUNTAIN"], [62.56, 63.06, "AT EIGHT IN"], [63.06, 63.53, "THE MORNING."], [63.94, 64.36, "I SAT DOWN"], [64.36, 64.78, "IN THE F***ING"], [64.78, 65.4, "FIELD HOUSE TO"], [65.4, 65.84, "WRITE A FINAL"], [65.84, 66.7, "WORTH 70%"], [66.7, 67.78, "OF MY GRADE."], [67.78, 69.48, "70 F***ING PERCENT."], [69.48, 70.67, "YOU MAY BEGIN."], [71.1, 71.82, "I HAD NEVER"], [71.82, 72.5, "SEEN ANY OF"], [72.5, 73.18, "THESE F***ING WORDS"], [73.18, 74.05, "IN MY LIFE."], [74.44, 74.82, "I WAS TRYING"], [74.82, 75.32, "TO REMEMBER WHAT"], [75.32, 76.02, "F***ING CLASS I"], [76.02, 76.77, "WAS IN."], [78.08, 78.88, "MAYBE I SHOULDN'T"], [78.88, 79.38, "HAVE SPENT ALL"], [79.38, 79.88, "OF LAST WEEK"], [79.88, 80.5, "GRINDING FOR THE"], [80.5, 81.76, "F***ING PIRATE TOKEN."], [81.76, 82.24, "I HAD COMPLETED"], [82.24, 83.46, "EVERY SINGLE FORTNITE"], [83.46, 84.24, "QUEST."], [84.24, 84.84, "I HADN'T COMPLETED"], [84.84, 85.58, "A F***ING PRACTICE"], [85.58, 86.21, "EXAM."], [86.72, 87.52, "WITH 20 MINUTES"], [87.52, 87.96, "LEFT,"], [87.96, 88.38, "I WROTE DOWN"], [88.38, 89.64, "EVERYTHING I KNEW."], [89.64, 89.98, "IT FIT ON"], [89.98, 90.75, "ONE LINE."], [91.54, 92.5, "PENS DOWN."], [92.5, 93.3, "IN THIS TOWN,"], [93.3, 94.11, "EVERYBODY PASSED."], [94.58, 95.33, "EXCEPT ME."], [97.6, 98.32, "WE'RE LOW-KEY"], [98.32, 99.11, "STILL IN THIS."]];

// ——— people: a blocky student, (x, y) = centre of the head (a 100*s square) ———
function face(m, o) {
  const hair = o.hair || HAIR, lk = (o.look || 0) * 7;
  const BR = { worried: [-.35, .35], sad: [-.3, .3], mad: [.32, -.32], shock: [-.25, .25] }[m] || [0, 0];
  for (const [sd, a] of [[-1, BR[0]], [1, BR[1]]]) { g.save(); g.translate(sd * 24, m === 'smug' && sd < 0 ? -33 : -25); g.rotate(a); rr(-13, -3, 26, 7, 2, hair); g.restore(); }
  if (m === 'happy') { ln([-33, -2, -24, -11, -15, -2], 5, INK); ln([15, -2, 24, -11, 33, -2], 5, INK); }
  else if (m === 'wide' || m === 'shock') {
    const r = m === 'wide' ? 18 : 14; for (const sd of [-1, 1]) { ell(sd * 24, -4, r, r, '#fff'); if (m === 'wide') { circ(sd * 24, -4, 12, INK, 2); circ(sd * 24, -4, 7, INK, 2); } ell(sd * 24 + lk, -4, 4, 4, INK); }
  } else if (m === 'tired' || m === 'game') {
    rr(-30 + lk, -4, 12, 8, 2, INK); rr(18 + lk, -4, 12, 8, 2, INK); rr(-33, 8, 18, 4, 2, 'rgba(110,50,110,.5)'); rr(15, 8, 18, 4, 2, 'rgba(110,50,110,.5)');
  } else if (m === 'closed') { rr(-31, -2, 14, 4, 2, INK); rr(17, -2, 14, 4, 2, INK); }
  else { rr(-30 + lk, -10, 12, 16, 3, INK); rr(18 + lk, -10, 12, 16, 3, INK); }
  g.lineCap = 'round';
  if (o.open != null) ell(0, 27, 10, 2 + 9 * o.open, INK);
  else if (m === 'happy' || m === 'game') { g.beginPath(); g.arc(0, 12, 17, .35, Math.PI - .35); g.strokeStyle = INK; g.lineWidth = 5; g.stroke(); }
  else if (m === 'smug') ln([-15, 28, 4, 28, 17, 19], 5, INK);
  else if (m === 'sad' || m === 'worried') { g.beginPath(); g.arc(0, 42, 15, Math.PI + .55, -.55); g.strokeStyle = INK; g.lineWidth = 5; g.stroke(); }
  else if (m === 'shock') ell(0, 29, 8, 10, INK);
  else rr(-14, 25, 28, 5, 2, INK);
  if (m === 'worried') ell(48, -26, 6, 10, '#9fd4ff');
}
function kid(x, y, s, o = {}) {
  const hood = o.hood || RED, skin = o.skin || SKIN, hair = o.hair || HAIR, ar = o.arms || 'down';
  g.save(); g.globalAlpha *= o.alpha ?? 1; g.translate(x, y); g.scale(s, s); if (o.rot) g.rotate(o.rot);
  const arm = (ax, ay, w, h) => rr(ax, ay, w, h, 10, hood), hand = (hx, hy) => rr(hx, hy, 32, 28, 9, skin);
  if (o.body !== false) {
    if (o.legs != null) for (const sd of [-1, 1]) { const sw = Math.sin(o.legs + (sd > 0 ? Math.PI : 0)) * 16; rr(sd * 26 - 22 + sw, 172, 44, 116, 6, JEANS); rr(sd * 26 - 26 + sw * 1.2, 280, 52, 18, 6, '#151515'); }
    if (ar === 'up') { arm(-100, -76, 32, 140); arm(68, -76, 32, 140); hand(-100, -100); hand(68, -100); }
    rr(-64, 52, 128, 132, 12, hood); rr(14, 52, 50, 132, [0, 12, 12, 0], 'rgba(0,0,0,.13)');
    ln([-14, 58, -16, 98], 4, 'rgba(255,255,255,.75)'); ln([14, 58, 16, 98], 4, 'rgba(255,255,255,.75)');
    if (ar === 'down') { arm(-94, 58, 32, 116); arm(62, 58, 32, 116); hand(-94, 168); hand(62, 168); }
    if (ar === 'desk') { arm(-96, 64, 32, 84); arm(64, 64, 32, 84); arm(-96, 126, 86, 32); arm(10, 126, 86, 32); rr(-24, 126, 24, 32, 8, skin); rr(0, 126, 24, 32, 8, skin); }
    if (ar === 'cup') { arm(-94, 58, 32, 116); hand(-94, 168); arm(62, 58, 32, 64); arm(36, 98, 58, 32); rr(22, 52, 36, 54, 5, '#f4efe6'); rr(22, 52, 36, 10, 3, '#6b4a2e'); hand(26, 96); }
    if (ar === 'write') { arm(-96, 64, 32, 84); arm(64, 64, 32, 84); arm(-96, 126, 86, 32); arm(10, 126, 86, 32); hand(-24, 126); hand(40, 122); ln([62, 126, 78, 96], 6, '#e0b040'); }
  }
  rr(-50, -50, 100, 100, 8, skin); rr(16, -50, 34, 100, [0, 8, 8, 0], 'rgba(0,0,0,.07)');
  if (o.back) { rr(-54, -62, 108, 104, 10, hair); g.restore(); return; }   // seen from behind
  if (o.grey) hair2(o.grey); else { rr(-54, -62, 108, 36, 8, hair); rr(-54, -40, 15, 30, 4, hair); rr(39, -40, 15, 22, 4, hair); rr(-38, -30, 44, 12, 3, hair); }
  face(o.mood || 'flat', o);
  if (o.glasses) { g.lineWidth = 5; g.strokeStyle = INK; g.strokeRect(-42, -17, 34, 26); g.strokeRect(8, -17, 34, 26); ln([-8, -7, 8, -7], 4, INK); }
  if (o.phones) { g.lineWidth = 12; g.strokeStyle = '#26262b'; g.beginPath(); g.arc(0, -10, 62, Math.PI * 1.05, Math.PI * 1.95); g.stroke(); rr(-70, -26, 22, 46, 8, '#26262b'); rr(48, -26, 22, 46, 8, '#26262b'); }
  g.restore();
}
function hair2(c) { rr(-56, -58, 22, 40, 6, c); rr(34, -58, 22, 40, 6, c); rr(-46, -64, 92, 14, 6, c); }   // grey hair, thin on top
function crowdKid(x, y, s, id, o = {}) { kid(x, y, s, { hood: MUTED[id % MUTED.length], hair: HAIRS[id % 6], skin: SKINS[(id * 7) % 5], mood: o.mood || ['flat', 'tired', 'flat', 'flat', 'sad'][id % 5], glasses: h2(id, 9) < .25, ...o }); }

// ——— backgrounds ———
function sky(a, b) { const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, a); gr.addColorStop(1, b); g.fillStyle = gr; g.fillRect(0, 0, W, H); }
function stars(n, a = .7) { for (let i = 0; i < n; i++) ell(h2(i, 1) * W, h2(i, 2) * 820, 1.5 + 1.5 * h2(i, 3), 1.5 + 1.5 * h2(i, 3), `rgba(255,255,255,${a * (.35 + .65 * h2(i, 4))})`); }
function snow(t, n = 110, a = .85) { for (let i = 0; i < n; i++) { const sp = 50 + 90 * h2(i, 7), x = ((h2(i, 5) * W + 30 * Math.sin(t * .8 + i)) % W + W) % W, y = (h2(i, 6) * H + t * sp) % H, r = 2 + 3 * h2(i, 8); ell(x, y, r, r, `rgba(255,255,255,${a * (.45 + .55 * h2(i, 9))})`); } }
function block(x, y, w, h, col, seed, lit = .5) {   // a building, its windows lit at random, snow on the roof
  rr(x, y, w, h, 2, col);
  for (let i = 0; x + 14 + i * 44 + 26 < x + w; i++) for (let j = 0; y + 22 + j * 56 + 34 < y + h; j++) rr(x + 14 + i * 44, y + 22 + j * 56, 26, 34, 2, h2(seed + i, j * 7) < lit ? WIN : 'rgba(255,255,255,.05)');
  rr(x - 3, y - 6, w + 6, 12, 4, '#e8eef8');
}
function skyline(seed, y0, lit = .45) { for (let i = 0; i < 9; i++) { const x = i * 128 - 40, w = 120 + 70 * h2(seed, i), top = y0 + 360 * h2(seed + 1, i); block(x, top, w, H - top, ['#111735', '#161d3f', '#1b2348'][i % 3], seed * 31 + i * 5, lit); } }
function wall(c, floor, fy = 1160) { g.fillStyle = c; g.fillRect(0, 0, W, H); g.fillStyle = floor; g.fillRect(0, fy, W, H - fy); }
function dim(a) { g.fillStyle = `rgba(6,8,18,${a})`; g.fillRect(0, 0, W, H); }

// ——— objects ———
function laptop(x, y, w, h, c = '#b8bcc6') { rr(x, y, w, h, 20, c); rr(x, y, w, 10, 5, 'rgba(255,255,255,.35)'); ell(x + w / 2, y + h * .45, 26, 26, 'rgba(255,255,255,.28)'); }
function card(x, y, w, h, title, sub, c = PAPER) {
  g.save(); g.shadowColor = 'rgba(0,0,0,.35)'; g.shadowBlur = 40; g.shadowOffsetY = 12; rr(x, y, w, h, 30, c); g.restore();
  if (title) txt(title, x + 48, y + 74, F(800, 50), INK, 'left'); if (sub) txt(sub, x + 48, y + 124, F(500, 32), '#8a8a90', 'left');
}
function field(x, y, w, label, val, k = 1, vc = INK) {   // a labelled box, its value typed in at k
  txt(label, x, y, F(600, 34), '#55555c', 'left'); rrs(x, y + 28, w, 74, 14, k > 0 && k < 1 ? INK : '#d8d8dc', 3);
  if (k > 0) txt(val.slice(0, Math.ceil(val.length * clamp(k))), x + w - 24, y + 66, F(800, 40), vc, 'right');
}
function button(x, y, w, label, press = 0) { rr(x, y + 4 * press, w, 86, 18, press > 0 ? '#3a3a40' : INK); txt(label, x + w / 2, y + 44 + 4 * press, F(800, 38), '#fff'); }
function cursor(x, y) { g.fillStyle = '#fff'; g.strokeStyle = INK; g.lineWidth = 3; g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + 52); g.lineTo(x + 14, y + 40); g.lineTo(x + 26, y + 62); g.lineTo(x + 34, y + 58); g.lineTo(x + 22, y + 36); g.lineTo(x + 40, y + 36); g.closePath(); g.fill(); g.stroke(); }
function bar(x, y, w, v, col, label, pct) { txt(label, x, y, F(700, 36), INK, 'left'); txt(pct, x + w, y, F(900, 46), col, 'right'); rr(x, y + 34, w, 30, 15, '#e4e4e8'); if (v > 0) rr(x, y + 34, Math.max(30, w * v), 30, 15, col); }
function bubbleMsg(x, y, w, text, mine, k) {   // a chat bubble that pops in at k
  if (k <= 0) return; g.save(); g.globalAlpha = clamp(k * 3); g.font = F(600, 36); const lines = wrap(text, w - 60), h = 30 + lines.length * 46;
  const bx = mine ? x + 820 - w : x; rr(bx, y, w, h, 28, mine ? '#2c2c33' : '#e9e9ee');
  lines.forEach((l, i) => txt(l, bx + 30, y + 38 + i * 46, F(600, 36), mine ? '#fff' : INK, 'left')); g.restore(); return h;
}
function wrap(s, mw) { const out = []; let cur = ''; for (const w of s.split(' ')) { const t = cur ? cur + ' ' + w : w; if (g.measureText(t).width > mw && cur) { out.push(cur); cur = w; } else cur = t; } if (cur) out.push(cur); return out; }
function rows(x, y, w, n, k, done) {   // the lecture list, its rows ticked as k grows
  for (let i = 0; i < n; i++) { const yy = y + i * 64, on = done || i < k * n; txt(`Lecture ${i + 1}`, x, yy, F(600, 32), '#3a3a40', 'left'); ln([x, yy + 30, x + w, yy + 30], 2, '#ececf0');
    if (on) { rr(x + w - 170, yy - 20, 170, 40, 20, '#e6e6ea'); txt('watched ✓', x + w - 85, yy, F(700, 26), INK); } else txt('not watched', x + w - 85, yy, F(600, 26), '#a0a0a8'); }
}
function clockDigits(x, y, s, str, col = AMBER) { rr(x - 250 * s, y - 120 * s, 500 * s, 240 * s, 30 * s, '#101014'); g.save(); g.shadowColor = col; g.shadowBlur = 30; txt(str, x, y + 6 * s, F(900, 190 * s), col); g.restore(); }
function paperSheet(x, y, w, h, rot = 0) { g.save(); g.translate(x, y); g.rotate(rot); g.shadowColor = 'rgba(0,0,0,.3)'; g.shadowBlur = 30; rr(-w / 2, -h / 2, w, h, 6, PAPER); g.restore(); }
function scribbleLine(x, y, w, seed, k = 1, c = '#8a8a92', lw = 4) { g.beginPath(); for (let i = 0; i <= 40 * k; i++) { const xx = x + i / 40 * w; g.lineTo(xx, y + 7 * Math.sin(i * 1.7 + seed) * h2(seed, i)); } g.strokeStyle = c; g.lineWidth = lw; g.stroke(); }
function bag(x, y, s, c) { rr(x - 52 * s, y - 40 * s, 104 * s, 120 * s, 22 * s, c); rr(x - 34 * s, y - 4 * s, 68 * s, 40 * s, 10 * s, 'rgba(0,0,0,.18)'); ln([x - 30 * s, y - 40 * s, x - 22 * s, y - 70 * s, x + 22 * s, y - 70 * s, x + 30 * s, y - 40 * s], 8 * s, c); }

// ——— the scenes: f(t, d), d = time since the scene began ———
function city(t, d) { sky('#060a20', '#1d2858'); stars(80); g.save(); g.translate(0, -70 * eio(clamp(d / 1.33))); skyline(3, 760, .5); g.restore(); snow(t); }
function campus(t, d) {   // the old university hall at night, the avenue full of students in the snow
  sky('#0a0f2a', '#2a356b'); stars(40, .5);
  const z = 1 + .05 * d; g.save(); g.translate(540, 900); g.scale(z, z); g.translate(-540, -900);
  skyline(7, 560, .35);
  rr(230, 600, 620, 340, 4, '#5d6272'); g.fillStyle = '#4e5262'; g.beginPath(); g.moveTo(206, 604); g.lineTo(540, 470); g.lineTo(874, 604); g.closePath(); g.fill();
  rr(200, 592, 680, 18, 4, '#e8eef8');
  for (let i = 0; i < 7; i++) { rr(300 + i * 76, 650, 30, 74, 3, WIN); rr(300 + i * 76, 776, 30, 74, 3, WIN); }
  for (let i = 0; i < 8; i++) rr(266 + i * 76, 628, 20, 304, 3, '#7d8292');
  glow(540, 780, 520, '#ffd98a', .14);
  g.fillStyle = '#dde5f1'; g.fillRect(0, 930, W, H - 930);
  g.fillStyle = '#b8c2d6'; g.beginPath(); g.moveTo(470, 930); g.lineTo(610, 930); g.lineTo(980, H); g.lineTo(100, H); g.closePath(); g.fill();
  for (const sd of [-1, 1]) for (let i = 0; i < 3; i++) { const yy = 1000 + i * 230, xx = 540 + sd * (200 + i * 150), hh = 150 + i * 60; ln([xx, yy, xx, yy - hh], 4 + i * 2, '#23262f'); ell(xx, yy - hh, 9 + i * 3, 9 + i * 3, '#ffe9b0'); glow(xx, yy - hh, 80 + i * 40, '#ffd98a', .4); }
  const P = []; for (let i = 0; i < 46; i++) P.push([960 + Math.pow(h2(i, 3), 1.6) * 860, i]); P.sort((a, b) => a[0] - b[0]);
  for (const [fy, i] of P) { const s = .1 + .42 * (fy - 960) / 860, x = 540 + (h2(i, 4) - .5) * (240 + (fy - 960) * 1.05); crowdKid(x, fy - 298 * s, s, i, { legs: t * 7 + i, back: true }); }
  g.restore(); snow(t);
}
function bedroom(t, o = {}) {   // his desk at night: the window and the city behind, the lamp, the laptop's back in front
  wall('#1a2045', '#141834', 1400);
  g.save(); g.beginPath(); g.rect(80, 330, 440, 560); g.clip(); sky('#070b22', '#1c2654'); skyline(11, 520, .5); snow(t, 40, .6); g.restore();
  rrs(80, 330, 440, 560, 4, '#0d1026', 16); ln([300, 330, 300, 890], 10, '#0d1026'); ln([80, 610, 520, 610], 10, '#0d1026');
  ln([930, 1300, 900, 760, 790, 690], 12, '#2a2c38'); g.fillStyle = '#2f3240'; g.beginPath(); g.moveTo(720, 730); g.lineTo(840, 680); g.lineTo(816, 636); g.closePath(); g.fill();
  glow(760, 760, 460, '#ffcf8a', .26);
  const sh = o.shake || 0, sx = Math.sin(t * 83) * sh, sy = Math.cos(t * 71) * sh;
  kid(540 + sx, 860 + sy, 2.6, { mood: o.mood, arms: 'desk', look: o.look, phones: o.phones });
  if (o.mood === 'wide') for (const sd of [-1, 1]) for (let i = 0; i < 3; i++) { g.beginPath(); g.arc(540 + sx, 860 + sy, 190 + i * 34, sd > 0 ? -.5 : Math.PI - .5, sd > 0 ? .5 : Math.PI + .5); g.strokeStyle = `rgba(255,255,255,${.5 * clamp(sh / 10) * (1 - i * .25)})`; g.lineWidth = 6; g.stroke(); }
  glow(540, 900, 380, o.screen || '#cfe0ff', .2);
  rr(0, 1290, W, 630, 0, '#2a2232');
  if (!o.noLaptop) laptop(250 + sx * .6, 1120 + sy * .6, 580, 360);
}
function calcScene(t, d) {
  bedroom(t, { mood: 'flat' }); dim(.6);
  const k = eo(seg(d, 0, .25)), y = 500 + 40 * (1 - k);
  g.save(); g.globalAlpha = k; card(110, y, 860, 740, 'Final Grade Calculator', 'What do I need on my final to pass?');
  field(158, y + 180, 764, 'Assignment 1', '12%', seg(t, 6.5, 6.8)); field(158, y + 310, 764, 'Assignment 2', '0%', seg(t, 7.2, 7.4)); field(158, y + 440, 764, 'Midterm', '23%', seg(t, 7.8, 8.1));
  button(158, y + 600, 764, 'Calculate', t > 8.75 && t < 9.05 ? 1 : 0);
  if (t > 8.25) { const ck = eio(seg(t, 8.25, 8.7)); cursor(lerp(860, 600, ck), lerp(y + 470, y + 640, ck)); }
  g.restore();
}
function need(t, d, big, title) {   // the result: « You need » and the number, in our red
  wall('#fbe9e9', '#fbe9e9'); if (title) txt(title, 540, 560, F(700, 44), '#9a7a7a');
  txt('You need', 540, 700, F(600, 66), '#7a6a6a');
  const k = eo(seg(d, .05, .3)); g.save(); g.translate(540, 920); g.scale(1.15 - .15 * k, 1.15 - .15 * k); g.globalAlpha = k; txt(big, 0, 0, F(900, 290), RED); g.restore();
}
function toLibrary(t, d) {
  sky('#0a0f2c', '#27336c'); stars(30, .5);
  block(470, 300, 560, 1000, '#3a3f54', 21, .75);
  rr(560, 340, 380, 84, 10, '#16192a'); txt('LIBRARY', 750, 384, F(800, 50), '#eef0f6');
  rr(620, 1080, 220, 220, 4, '#ffe4ad'); glow(730, 1190, 340, '#ffd98a', .4);
  g.fillStyle = '#dde5f1'; g.fillRect(0, 1290, W, H - 1290);
  const x = lerp(150, 450, clamp(d / 2.4)); kid(x, 1290 - 298 * 1.05, 1.05, { arms: 'cup', legs: t * 9, mood: 'flat' });
  snow(t);
}
function libHall(t, o = {}) {   // a library floor: rows of long desks, every seat taken; o.bags: half of them leave, the coat and the bag stay
  wall('#cdbb9c', '#8a6f52', 1180);
  rr(0, 0, W, 330, 0, '#b19f80'); for (let i = 0; i < 4; i++) { rr(80 + i * 260, 250, 140, 18, 6, '#fff6dc'); glow(150 + i * 260, 270, 200, '#fff1c8', .35); }
  for (let i = 0; i < 6; i++) { rr(40 + i * 170, 360, 150, 260, 4, '#5e4630'); for (let j = 0; j < 4; j++) for (let b = 0; b < 7; b++) rr(48 + i * 170 + b * 20, 372 + j * 62, 16, 54, 2, MUTED[(i * 7 + j * 3 + b) % 10]); }
  for (let r = 0; r < 4; r++) {
    const s = .34 + .15 * r, dy = 720 + r * 170 + r * r * 14, n = 7 - r, sp = 1080 / (n - .4);
    for (let j = 0; j < n; j++) {
      const x = 540 + (j - (n - 1) / 2) * sp, id = r * 10 + j, hy = dy - 140 * s, gone = o.bags && h2(id, 3) < .5, bk = o.bagK ?? 0;
      if (gone) rr(x - 70 * s, hy - 10 * s, 140 * s, 190 * s, 24 * s, MUTED[(id + 4) % 10]);
      if (!gone || bk < 1) crowdKid(x, hy, s, id, { arms: 'desk', alpha: gone ? 1 - bk : 1, look: Math.sin(t * 2 + id) * .3 });
      if (gone && bk > 0) { g.save(); g.globalAlpha = bk; bag(x + 10 * s, dy - 50 * s, s * 1.1, MUTED[(id + 7) % 10]); g.restore(); }
    }
    rr(-20, dy, W + 40, 70 * s, 6, '#6b5038'); rr(-20, dy, W + 40, 12 * s, 6, '#7d6046');
    for (let j = 0; j < n - 1; j++) { const x = 540 + (j - (n - 1) / 2) * sp + sp * .5; ln([x, dy, x, dy - 60 * s], 5 * s, '#2a2a2a'); ell(x, dy - 64 * s, 26 * s, 12 * s, '#2f6a52'); glow(x, dy - 50 * s, 90 * s, '#ffe9b0', .3); }
  }
  if (o.floor) { rr(70, 330, 210, 250, 16, '#f4f4f2'); txt(o.floor, 175, 440, F(900, 170), INK); txt('FLOOR', 175, 545, F(800, 30), '#55555c'); }
  if (o.hero) kid(250, 1040, 1.3, { arms: 'cup', mood: 'flat', look: Math.sin(t * 3) });
}
function rent(t, d) {   // a Montreal triplex: the outside stairs, an À LOUER sign in every window
  sky('#0b1030', '#2a3466'); stars(25, .5);
  rr(60, 380, 960, 1000, 4, '#6e4436'); for (let i = 0; i < 33; i++) ln([60, 400 + i * 30, 1020, 400 + i * 30], 2, 'rgba(0,0,0,.14)');
  rr(40, 360, 1000, 30, 4, '#e8eef8');
  const WN = [[120, 440], [430, 440], [740, 440], [120, 760], [430, 760], [740, 760], [430, 1080], [740, 1080]];
  WN.forEach(([x, y], i) => { rr(x, y, 220, 250, 4, h2(i, 2) < .5 ? '#ffd98a' : '#2a2f45'); rrs(x, y, 220, 250, 4, '#e9e1d4', 8);
    const k = eo(seg(t, 19.3 + i * .18, 19.5 + i * .18)); if (k > 0) { g.save(); g.globalAlpha = k; rr(x + 30, y + 70, 160, 110, 8, '#fdfdfb'); txt('À LOUER', x + 110, y + 104, F(900, 32), INK); txt('4½', x + 110, y + 148, F(800, 36), INK); g.restore(); } });
  rr(60, 1020, 340, 18, 3, '#1b1b22'); for (let i = 0; i < 9; i++) rr(70 + i * 36, 1020, 6, -70, 2, '#1b1b22');
  g.strokeStyle = '#1b1b22'; g.lineWidth = 14; g.beginPath(); g.moveTo(380, 1030); g.bezierCurveTo(520, 1080, 520, 1260, 300, 1380); g.stroke();
  for (let i = 0; i < 9; i++) { const k = i / 8, x = lerp(380, 300, k) + Math.sin(k * Math.PI) * 140, y = lerp(1030, 1380, k); ln([x - 50, y, x + 30, y], 8, '#1b1b22'); ln([x - 50, y - 4, x + 30, y - 4], 3, '#e8eef8'); }
  g.fillStyle = '#dde5f1'; g.fillRect(0, 1380, W, H - 1380); snow(t);
}
function under(t, d) {   // down the stairs, into the 24-hour basement
  wall('#1b1f2e', '#1b1f2e');
  rr(380, 700, 320, 420, 8, '#e9f2ee'); glow(540, 900, 520, '#d8fff0', .3);
  rr(370, 590, 340, 84, 10, '#0f1218'); txt('↓  OPEN 24 H', 540, 632, F(800, 38), '#e9f2ee');
  for (let i = 0; i < 12; i++) { const k = i / 11, y = 1600 - i * 42, w = lerp(940, 330, k); rr(540 - w / 2, y, w, 44, 2, i % 2 ? '#3a3f50' : '#454b5e'); }
  const k = eio(clamp(d / 2.5)), s = lerp(1.15, .55, k), fy = lerp(1700, 1130, k); kid(540, fy - 298 * s, s, { legs: t * 8, back: true });
}
function cyber(t, d) {   // the basement study hall: white desks, screens, the hero among them
  wall('#e4eaec', '#c9d2d4', 1100);
  rr(0, 0, W, 300, 0, '#d4dcde'); for (let i = 0; i < 5; i++) rr(60 + i * 210, 250, 160, 14, 6, '#ffffff');
  rr(300, 350, 480, 110, 12, '#16191e'); txt('OPEN 24 H', 540, 405, F(800, 46), '#d9f7e8');
  for (let r = 0; r < 3; r++) {
    const s = .45 + .2 * r, dy = 760 + r * 200 + r * r * 20, n = 5 - r, sp = 1080 / (n - .2);
    for (let j = 0; j < n; j++) { const x = 540 + (j - (n - 1) / 2) * sp, id = 50 + r * 10 + j, hero = r === 2 && j === 1;
      rr(x - 60 * s, dy - 150 * s, 120 * s, 80 * s, 6 * s, '#22262c'); rr(x - 52 * s, dy - 144 * s, 104 * s, 66 * s, 4 * s, '#cfeee0');
      if (hero) kid(x, dy - 140 * s - 40 * s, s, { arms: 'desk', mood: 'tired' }); else crowdKid(x, dy - 180 * s, s, id, { arms: 'desk' }); }
    rr(-20, dy, W + 40, 60 * s, 6, '#f7f9f9'); rr(-20, dy + 60 * s, W + 40, 8, 0, '#b8c2c4');
  }
}
function texts(t, d) {   // the friend's messages
  wall('#20222c', '#20222c');
  rr(170, 300, 740, 1300, 80, '#0e0f13'); rr(196, 326, 688, 1248, 60, '#ffffff'); rr(450, 350, 180, 40, 20, '#0e0f13');
  ell(540, 470, 44, 44, '#c9c9d1'); txt('my friend', 540, 545, F(700, 32), INK); ln([196, 590, 884, 590], 2, '#ececf0');
  const msg = (y, text, mine, k) => { if (k <= 0) return; g.save(); g.globalAlpha = clamp(k * 3); g.font = F(600, 38); const L = wrap(text, 480), w = Math.max(...L.map(l => g.measureText(l).width)) + 64, h = 34 + L.length * 50, bx = mine ? 856 - w : 224;
    rr(bx, y, w, h, 30, mine ? '#2c2c33' : '#ececf0'); L.forEach((l, i) => txt(l, bx + 32, y + 42 + i * 50, F(600, 38), mine ? '#fff' : INK, 'left')); g.restore(); };
  msg(640, 'yo did you start studying', true, seg(t, 27.0, 27.2)); msg(800, "bro I'm actually so cooked for this exam", false, seg(t, 27.9, 28.1));
}
function grades(t, d) {   // his friend's grades: 96%
  wall('#20222c', '#20222c'); card(130, 400, 820, 820, 'Grades', 'His course page');
  [['Assignment 1', '100%'], ['Assignment 2', '98%'], ['Midterm', '94%']].forEach(([a, b], i) => { txt(a, 180, 600 + i * 86, F(600, 38), '#3a3a40', 'left'); txt(b, 900, 600 + i * 86, F(800, 38), INK, 'right'); ln([180, 640 + i * 86, 900, 640 + i * 86], 2, '#ececf0'); });
  rr(178, 880, 724, 290, 24, '#f0f0f3'); txt('Current grade', 220, 940, F(700, 36), '#55555c', 'left');
  const k = eo(seg(t, 30.0, 30.3)); g.save(); g.globalAlpha = k; txt('96%', 220, 1060, F(900, 150), INK, 'left'); ell(800, 1040, 70, 70, INK); txt('A', 800, 1046, F(900, 88), '#fff'); g.restore();
}
function friend(t, d) {   // he's worried about losing his A
  wall('#2a2f3e', '#232734', 1500);
  card(170, 320, 740, 290, null, null); txt('To keep your A, you need', 540, 400, F(600, 38), '#6a6a72'); txt('71%', 540, 515, F(900, 120), INK);
  kid(540, 1000, 2.3, { hood: '#5b6b7a', hair: '#141414', glasses: true, mood: 'worried', skin: '#d9a47a' });
}
function status(t, d) {   // ours to lose: the student card, UNDER REVIEW
  wall('#20222c', '#20222c');
  card(250, 290, 580, 270, null, null, '#fbe9e9'); txt('You need', 540, 350, F(600, 34), '#7a6a6a'); txt('192%', 540, 465, F(900, 120), RED);
  card(140, 640, 800, 520, null, null); rr(140, 640, 800, 110, [30, 30, 0, 0], '#3a3f50'); txt('STUDENT CARD', 190, 695, F(800, 40), '#fff', 'left');
  rr(190, 800, 210, 260, 12, '#e7e7ea'); kid(295, 930, .95, { body: false, mood: 'flat' });
  rr(440, 820, 420, 26, 8, '#dcdce2'); rr(440, 880, 330, 26, 8, '#dcdce2'); rr(440, 940, 380, 26, 8, '#dcdce2');
  for (let i = 0; i < 40; i++) rr(440 + i * 10, 1000, h2(i, 3) > .5 ? 7 : 3, 70, 0, INK);
  const k = eo(seg(t, 34.35, 34.55)); if (k > 0) { g.save(); g.translate(540, 900); g.rotate(-.18); g.scale(1.6 - .6 * k, 1.6 - .6 * k); g.globalAlpha = k; rrs(-340, -84, 680, 168, 18, RED, 12); txt('UNDER REVIEW', 0, 4, F(900, 90), RED); g.restore(); }
}
function lectures(t, d) {   // a whole semester in one night, at 3×
  wall('#14161f', '#14161f');
  rr(70, 360, 940, 680, 26, '#2b2e38'); rr(100, 390, 880, 600, 10, '#f6f6f8');
  rr(120, 410, 840, 420, 6, '#e8ece9'); ln([540, 470, 540, 790, 930, 790], 4, '#55555c');
  ln([560, 500, 910, 770], 6, '#3d5a8a'); ln([560, 770, 910, 500], 6, '#7a5a3a'); txt('SUPPLY & DEMAND', 735, 450, F(800, 30), '#55555c');
  kid(320, 600, .95, { grey: '#c9c9cf', glasses: true, hood: '#6b6b78', open: Math.abs(Math.sin(t * 22)) * .7 });
  const p = (d * 1.3) % 1; rr(120, 860, 840, 12, 6, '#d4d4da'); rr(120, 860, 840 * p, 12, 6, INK); ell(120 + 840 * p, 866, 14, 14, INK);
  rr(856, 894, 104, 56, 14, INK); txt('3×', 908, 923, F(900, 34), '#fff');
  txt(`Lecture ${1 + Math.floor(25 * clamp(d / 3.6))} of 26`, 120, 922, F(700, 36), INK, 'left');
  rr(20, 1040, 1040, 44, 16, '#9da1ab');
}
function watched(t, d) {   // every lecture: watched
  wall('#14161f', '#14161f'); card(110, 300, 860, 920, 'Lecture recordings', null);
  const k = clamp(d / 1.8); txt(`${Math.round(26 * k)} / 26`, 922, 374, F(800, 38), INK, 'right'); rows(160, 470, 760, 11, k);
}
function brain(t, d) {   // the cross-section of his brain: a desert
  wall('#141a33', '#141a33'); txt('CROSS-SECTION: MY BRAIN', 540, 330, F(800, 42), '#c9d0e6');
  g.save(); g.translate(500, 800);
  rr(-200, 300, 400, 400, 30, RED); rr(-110, 250, 220, 80, 10, '#d9a47a');
  rr(-330, -330, 620, 640, 40, SKIN); rr(-350, -360, 660, 150, 40, HAIR); rr(-350, -250, 120, 220, 30, HAIR);
  rr(280, -20, 60, 80, 16, SKIN); rr(170, -70, 34, 44, 6, INK); rr(170, 170, 90, 12, 5, INK); rr(-160, -20, 70, 110, 24, '#dca982');
  g.save(); g.beginPath(); g.roundRect(-270, -250, 470, 250, 30); g.clip();
  const gr = g.createLinearGradient(0, -250, 0, 0); gr.addColorStop(0, '#ffe9c4'); gr.addColorStop(1, '#f6d6a0'); g.fillStyle = gr; g.fillRect(-270, -250, 470, 250);
  ell(130, -200, 30, 30, '#fff4cc'); ell(-120, 40, 260, 90, '#e2bd80'); ell(150, 50, 220, 80, '#d9b072');
  rr(-60, -150, 26, 140, 12, '#6b7f52'); rr(-96, -110, 20, 60, 10, '#6b7f52'); rr(-76, -70, 30, 18, 8, '#6b7f52'); rr(-14, -130, 20, 54, 10, '#6b7f52');
  ln([60, -20, 60, -120], 8, '#7a5a3a'); rr(10, -170, 150, 56, 6, '#9a7448'); txt('KNOWLEDGE', 85, -141, F(900, 22), '#fff4dc');
  const tx = lerp(-320, 240, clamp(d / 3)), ty = -36 - Math.abs(Math.sin(d * 7)) * 28;
  for (let i = 0; i < 7; i++) circ(tx + 4 * Math.sin(i * 2), ty + 3 * Math.cos(i * 3), 18 + i % 3 * 4, '#8a6a42', 3);
  g.restore(); rrs(-270, -250, 470, 250, 30, '#c28c6a', 10);
  g.restore();
}
function lectureHall(t, d) {   // everybody attended lectures
  wall('#2c2a35', '#2c2a35'); rr(140, 250, 800, 200, 6, '#e9eaf0'); ln([200, 400, 500, 300, 860, 360], 5, '#7a7a86');
  for (let r = 0; r < 5; r++) { const s = .28 + .12 * r, dy = 620 + r * 150 + r * r * 16, n = 8 - r, sp = 1080 / (n - .5);
    for (let j = 0; j < n; j++) crowdKid(540 + (j - (n - 1) / 2) * sp, dy - 140 * s, s, 70 + r * 10 + j, { arms: 'write', mood: 'flat' });
    rr(-20, dy, W + 40, 60 * s, 4, '#5a4636'); }
}
function reading(t, d) {   // everybody did the readings
  wall('#3b3346', '#2c2534', 1300); glow(820, 700, 520, '#ffcf8a', .3); ln([900, 1300, 880, 760, 800, 700], 10, '#26232c');
  kid(540, 880, 2.2, { hood: '#7d6b4c', hair: '#1d1d1d', skin: '#b57d55', glasses: true, mood: 'flat', arms: 'desk', look: -.3 });
  rr(0, 1250, W, 670, 0, '#4a3a2c'); rr(200, 1120, 330, 230, 10, '#f4efe2'); rr(550, 1120, 330, 230, 10, '#f4efe2'); ln([540, 1120, 540, 1350], 6, '#b8ab90');
  for (let i = 0; i < 6; i++) { ln([230, 1160 + i * 30, 500, 1160 + i * 30], 4, '#c9bfa8'); ln([580, 1160 + i * 30, 850, 1160 + i * 30], 4, '#c9bfa8'); }
}
function preparing(t, d) {   // everybody prepared
  wall('#2e3a3a', '#263030', 1300);
  for (let i = 0; i < 5; i++) for (let j = 0; j < 3; j++) { g.save(); g.translate(150 + i * 190, 380 + j * 150); g.rotate((h2(i, j) - .5) * .2); rr(-60, -55, 120, 110, 4, ['#d9cf9a', '#b9cfa8', '#cdb8a8', '#a8bccd'][(i + j) % 4]); for (let l = 0; l < 3; l++) ln([-40, -25 + l * 22, 30, -25 + l * 22], 4, 'rgba(0,0,0,.25)'); g.restore(); }
  kid(540, 900, 2.2, { hood: '#3e5c5c', hair: '#5a3d24', mood: 'flat', arms: 'write', look: .2 });
  rr(0, 1260, W, 660, 0, '#3a3330'); rr(240, 1150, 600, 180, 8, '#f8f6ee'); for (let i = 0; i < 4; i++) ln([280, 1185 + i * 36, 800, 1185 + i * 36], 4, '#c9c4b4');
}
function gaming(t, d) {   // except him: gaming at night
  wall('#0d0f1c', '#0b0c16', 1320); glow(540, 1000, 720, '#8ff2c8', .16);
  kid(540, 880, 2.5, { mood: 'game', phones: true, arms: 'desk' });
  rr(170, 1170, 740, 440, 16, '#1d202b'); rr(500, 1610, 80, 120, 0, '#1d202b');
}
function clock3(t, d) { wall('#07080f', '#07080f'); clockDigits(540, 860, 1.5, '3:00'); txt('AM', 540 + 300, 860 - 104, F(900, 46), AMBER); rr(120, 1080, 840, 40, 8, '#241e2a'); }
function dep(t, d) {   // the corner store: a fridge wall of cans, four on the counter
  wall('#e9eef2', '#bfc6cc', 1240); rr(0, 230, W, 90, 0, '#1d2a44'); txt('FROIDES · COLD DRINKS', 540, 275, F(900, 44), '#fff');
  for (let i = 0; i < 4; i++) { rr(30 + i * 260, 340, 250, 760, 8, '#2d3440'); for (let j = 0; j < 7; j++) for (let c = 0; c < 6; c++) rr(46 + i * 260 + c * 38, 360 + j * 104, 30, 88, 6, MUTED[(i * 13 + j * 5 + c) % 10]); rr(30 + i * 260, 340, 250, 760, 8, 'rgba(200,230,255,.12)'); }
  kid(540, 960, 1.4, { mood: 'tired', arms: 'down' });
  rr(0, 1130, W, 420, 0, '#6b5240'); rr(0, 1130, W, 20, 0, '#7d6450');
  for (let n = 0; n < 4; n++) { const k = eo(seg(t, 52.45 + n * .22, 52.6 + n * .22)); if (k <= 0) continue; const x = 300 + n * 130; g.save(); g.globalAlpha = k; rr(x, 1130 - 150 * k, 86, 150 * k, 12, '#5a7d8f'); rr(x, 1130 - 110 * k, 86, 30 * k, 0, '#f2f2f2'); g.restore(); }
}
function mountain(t, d) {   // the hill at 8 a.m.
  sky('#c4d2e6', '#f4e8da'); ell(860, 420, 60, 60, '#fff6e0'); glow(860, 420, 300, '#fff1d0', .5);
  block(560, 330, 320, 420, '#8a96aa', 41, .12); block(860, 420, 260, 340, '#7d8aa0', 43, .1);
  g.fillStyle = '#eef3fa'; g.beginPath(); g.moveTo(0, 1500); g.lineTo(W, 640); g.lineTo(W, H); g.lineTo(0, H); g.closePath(); g.fill();
  for (let i = 0; i < 16; i++) { const x = i * 70, y = 1500 - x * (860 / 1080); ln([x, y + 10, x + 50, y + 10 - 40], 4, '#c9d3e2'); }
  for (let i = 0; i < 9; i++) { const x = 40 + i * 130, y = 1500 - x * (860 / 1080) - 130; ln([x, y, x, y + 120], 5, '#3a3f50'); }
  ln([40, 1500 - 40 * (860 / 1080) - 130, W, 640 - 130], 5, '#3a3f50');
  const k = clamp(d / 4.8), x = lerp(220, 470, k), y = 1500 - x * (860 / 1080); kid(x, y - 290 * .85, .85, { legs: t * 6, rot: .14, mood: 'tired' });
  snow(t, 50, .7);
}
function fieldHouse(t, o = {}) {   // the exam hall: hundreds of little desks in rows
  wall('#d6d0c6', '#c09a6a', 760);
  rr(0, 0, W, 240, 0, '#bdb6aa'); for (let i = 0; i < 6; i++) { rr(40 + i * 180, 200, 120, 14, 6, '#fffdf2'); glow(100 + i * 180, 210, 160, '#fff8e0', .4); }
  for (let i = 0; i < 5; i++) rr(80 + i * 200, 290, 140, 250, 4, ['#3f4d66', '#5a5270', '#4d5c4a', '#6e5f4f', '#3e5c5c'][i]);
  for (let r = 0; r < 9; r++) { const s = .13 + .06 * r, y = 800 + r * 52 + r * r * 8, n = 9, sp = 70 + r * 30;
    for (let j = 0; j < n; j++) { const x = 540 + (j - 4) * sp, id = 100 + r * 10 + j, hero = o.hero && r === 8 && j === 4;
      if (hero) kid(x, y - 140 * s, s, { arms: 'desk', mood: o.hero });
      else if (!o.empty) crowdKid(x, y - (o.up ? 190 : 140) * s, s, id, { arms: o.up ? 'up' : 'desk', mood: o.up ? 'happy' : 'flat', legs: o.up ? 0 : null });
      rr(x - 70 * s, y, 140 * s, 34 * s, 3, '#ece6da'); rr(x - 60 * s, y + 34 * s, 8 * s, 60 * s, 0, '#7d7a74'); rr(x + 52 * s, y + 34 * s, 8 * s, 60 * s, 0, '#7d7a74'); } }
  if (o.papers) for (let i = 0; i < 40; i++) { const sp = 280 + 260 * h2(i, 2), y = 1300 - ((t * sp + h2(i, 3) * 1100) % 1100), x = h2(i, 1) * W + 40 * Math.sin(t * 2 + i);
    g.save(); g.translate(x, y); g.rotate(t * 2.5 * (h2(i, 4) - .5) + i); rr(-30, -40, 60, 80, 3, PAPER); g.restore(); }
}
function examDesk(t, d) { fieldHouse(t, {}); dim(.35); kid(540, 900, 2.3, { arms: 'desk', mood: 'flat' }); rr(0, 1260, W, 660, 0, '#e8e2d6'); paperSheet(540, 1400, 640, 380, -.04); }
function examCover(t, d) {   // worth 70% of the grade
  wall('#c09a6a', '#c09a6a'); paperSheet(540, 820, 840, 1020, -.02);
  g.save(); g.translate(540, 820); g.rotate(-.02);
  txt('FINAL EXAMINATION', 0, -400, F(900, 64), INK); txt('Economics · Microeconomic Analysis', 0, -330, F(600, 34), '#55555c'); ln([-360, -280, 360, -280], 3, INK);
  txt('Name', -360, -210, F(700, 34), INK, 'left'); ln([-250, -190, 360, -190], 3, '#999'); txt('Student ID', -360, -120, F(700, 34), INK, 'left'); ln([-170, -100, 360, -100], 3, '#999');
  txt('This examination is worth', 0, 20, F(700, 46), INK);
  const k = eo(seg(t, 67.8, 68.05)); g.save(); g.translate(0, 140); g.scale(1.2 - .2 * k, 1.2 - .2 * k); txt('70%', 0, 0, F(900, 160), k > 0 ? RED : INK); g.restore();
  txt('of your final grade.', 0, 260, F(700, 46), INK);
  g.restore();
}
function invig(t, d, o = {}) {   // the invigilator, the hall clock
  wall('#3a2f3f', '#2c2530', 1500); clockDigits(540, 420, .85, o.clock);
  const sp = o.say, open = sp && t > sp[0] && t < sp[1] ? Math.abs(Math.sin((t - sp[0]) * 16)) : 0;
  kid(540, 1000, 2.3, { grey: '#cfcfd6', glasses: true, hood: '#5d4a66', skin: '#f1cba7', open, arms: o.arms || 'down' });
}
function questions(t, d) {   // never seen these words
  wall('#c09a6a', '#c09a6a'); paperSheet(540, 800, 860, 1000, .01);
  g.save(); g.translate(540, 800); g.rotate(.01); const q4 = t > 72.45;
  txt(q4 ? 'Question 4' : 'Question 1', -370, -430, F(800, 50), INK, 'left'); txt('(20 marks)', 370, -430, F(600, 32), '#777', 'right');
  if (!q4) for (let i = 0; i < 12; i++) scribbleLine(-370, -340 + i * 52, 740 - 200 * h2(i, 2), i);
  else { txt('Derive:', -370, -340, F(800, 46), INK, 'left');
    g.strokeStyle = INK; g.lineWidth = 6; g.lineCap = 'round'; g.beginPath(); g.ellipse(0, 0, 170, 80, 0, 0, Math.PI * 2); g.stroke();
    ln([-120, 60, -140, 260], 6, INK); ln([-60, 70, -50, 260], 6, INK); ln([80, 70, 60, 260], 6, INK); ln([130, 55, 160, 260], 6, INK);
    ln([150, -30, 230, -170, 300, -150, 260, -110, 200, -30], 6, INK); ln([-170, -10, -250, 90], 6, INK); ell(255, -150, 6, 6, INK); }
  g.restore();
  kid(880, 1140, .85, { mood: 'worried', body: false });
}
function thoughts(t, d) {   // trying to remember which class this is
  fieldHouse(t, {}); dim(.45); kid(540, 1060, 2.0, { mood: 'worried', arms: 'desk' });
  for (const [bx, by, kind, at] of [[290, 560, 'guitar', 74.7], [790, 520, 'bust', 75.5]]) { const k = eo(seg(t, at, at + .25)); if (k <= 0) continue;
    g.save(); g.globalAlpha = k; ell(540 + (bx - 540) * .3, 830, 16, 16, '#fff'); ell(540 + (bx - 540) * .6, 730, 26, 26, '#fff'); ell(bx, by, 190 * k, 160 * k, '#fff');
    if (kind === 'guitar') { ell(bx - 20, by + 40, 60, 54, '#9a6a3a'); ell(bx + 30, by - 10, 46, 42, '#9a6a3a'); ln([bx + 40, by - 20, bx + 140, by - 120], 14, '#5a3d24'); ell(bx - 4, by + 20, 16, 16, '#2a1d12'); }
    else { rr(bx - 60, by - 110, 120, 130, 40, '#d9d6cf'); rr(bx - 90, by + 30, 180, 90, 30, '#d9d6cf'); rr(bx - 40, by + 10, 80, 30, 6, '#d9d6cf'); rr(bx - 30, by - 60, 16, 8, 3, '#8a877f'); rr(bx + 14, by - 60, 16, 8, 3, '#8a877f'); }
    g.restore(); }
}
function week(t, d) {   // last week: every day's « study » crossed out for « quests »
  wall('#1b1e2c', '#1b1e2c'); card(150, 330, 780, 900, 'Last week', null);
  ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'].forEach((dn, i) => { const y = 500 + i * 100, k = seg(t, 79.0 + i * .12, 79.12 + i * .12);
    txt(dn, 200, y, F(800, 38), '#55555c', 'left'); txt('study', 380, y, F(600, 40), k > 0 ? '#b0b0b8' : INK, 'left');
    if (k > 0) { ln([370, y, 370 + 110 * k, y], 6, RED); txt('quests', 560, y, F(800, 40), INK, 'left'); } });
}
function game(t, d) {   // the chest is empty
  sky('#2a6a8a', '#e9c27a'); ell(540, 1400, 760, 300, '#d9b572'); ell(300, 1180, 140, 40, '#c9a562');
  rr(60, 300, 440, 140, 18, 'rgba(10,12,20,.78)'); txt('CHESTS OPENED', 90, 340, F(800, 30), '#cfd6e6', 'left'); txt('4,810', 90, 398, F(900, 56), '#fff', 'left');
  rr(580, 300, 440, 140, 18, 'rgba(10,12,20,.78)'); txt('TOKEN DROP CHANCE', 610, 340, F(800, 30), '#cfd6e6', 'left'); txt('1 / 137,500', 610, 398, F(900, 50), '#fff', 'left');
  rr(330, 860, 420, 260, 18, '#7a5230'); rr(330, 860, 420, 30, 0, '#5a3a20'); rr(520, 900, 40, 60, 6, '#c9a24a');
  g.save(); g.translate(330, 860); g.rotate(-.5); rr(0, -150, 420, 150, 18, '#8a6038'); g.restore(); rr(360, 880, 360, 40, 6, '#2a1a10');
  const k = eo(seg(t, 80.6, 80.85)); if (k > 0) { g.save(); g.globalAlpha = k; rr(390, 640, 300, 110, 20, '#fdfdfb'); txt('EMPTY', 540, 697, F(900, 60), INK); g.restore(); }
}
function progress(t, d) {   // quests 100%, exam prep 3% (the reel's own card)
  wall('#14161f', '#14161f');
  card(110, 400, 860, 320, null, null); const a = eo(seg(t, 82.3, 83.4)); bar(160, 480, 760, a, INK, 'Game quests', `${Math.round(100 * a)}%`); if (t > 83.4) txt('ALL QUESTS COMPLETE ✓', 160, 640, F(800, 32), '#3a3a40', 'left');
  const b = eo(seg(t, 84.3, 84.6)); if (b > 0) { g.save(); g.globalAlpha = b; card(110, 800, 860, 320, null, null); bar(160, 880, 760, .03, RED, 'Final exam preparation', '3%'); txt('PRACTICE EXAMS DONE: 0', 160, 1040, F(800, 32), RED, 'left'); g.restore(); }
}
function oneLine(t, d) {   // twenty minutes left: everything he knew, on one line
  wall('#c09a6a', '#c09a6a'); paperSheet(540, 860, 840, 1080, -.015);
  g.save(); g.translate(540, 860); g.rotate(-.015);
  txt('Answer', -380, -470, F(800, 44), INK, 'left'); for (let i = 0; i < 15; i++) ln([-380, -400 + i * 58, 380, -400 + i * 58], 2, '#d3deeb');
  const k = seg(t, 88.0, 89.5); if (k > 0) scribbleLine(-370, -420, 640, 5, k, '#23234f', 5);
  if (k > 0 && k < 1) { g.save(); g.translate(-370 + 640 * k, -430); g.rotate(-.7); rr(-8, -150, 16, 140, 4, '#e0b040'); g.restore(); }
  g.restore();
  rr(360, 250, 360, 90, 45, INK); txt('20 min left', 540, 295, F(800, 40), '#fff');
}
function supp(t, d) {   // the supplemental exam calculator
  wall('#20222c', '#20222c'); card(110, 420, 860, 700, 'Supplemental Exam', 'What do I need on the supp to pass?');
  field(158, 600, 764, 'Final exam', '4%', 1, RED); field(158, 730, 764, 'Assignment 1', '12%', 1); field(158, 860, 764, 'Midterm', '23%', 1);
  button(158, 1000, 764, 'Calculate', t > 96.75 ? 1 : 0); if (t > 96.35) { const ck = eio(seg(t, 96.35, 96.7)); cursor(lerp(860, 600, ck), lerp(900, 1030, ck)); }
}
function still(t, d) {   // « we're low-key still in this » — ours: his phone comes up and locks
  bedroom(t, { mood: 'smug', noLaptop: t > 98.9 });
  if (t > 98.9) { const k = eo(seg(t, 98.9, 99.2)), y = 1080 + 700 * (1 - k), s = 2.2;
    rr(600, y + 160, 200, 800, 40, RED); rr(400, y + 40, 260, 230, 60, SKIN);
    lockCard(W, H, t, LOCK, 540, y, s); g.save(); g.translate(400, y + 30); g.rotate(-.3); rr(-26, -70, 52, 140, 26, SKIN); g.restore();
    for (let i = 0; i < 3; i++) rr(650, y - 40 + i * 64, 50, 50, 20, SKIN); }
}

// ——— the shots (the reel's cuts, its voice) ———
const SC = [[0, city], [1.33, campus], [2.9, t => bedroom(t, { mood: t < 4.42 ? 'flat' : 'tired' })], [5.13, calcScene], [9.37, (t, d) => need(t, d, '192%')],
  [10.37, t => bedroom(t, { mood: 'smug' })], [11.97, toLibrary], [14.4, t => libHall(t, { floor: t < 15.0 ? '2' : t < 15.6 ? '5' : '4', hero: 1 })],
  [15.9, t => libHall(t)], [17.64, (t, d) => libHall(t, { bags: 1, bagK: eo(seg(d, .15, .9)) })], [19.2, rent], [20.98, t => libHall(t, { bags: 1, bagK: 1 })],
  [22.3, under], [24.82, cyber], [26.78, texts], [28.94, grades], [31.92, friend], [33.28, status], [35.86, lectures], [39.54, watched], [42.66, brain],
  [45.76, lectureHall], [47.06, reading], [48.2, preparing], [50.18, gaming], [51.14, clock3], [51.98, dep],
  [54.5, (t, d) => bedroom(t, { mood: t < 55.98 ? 'tired' : 'wide', shake: t < 55.98 ? 0 : 3 + 9 * seg(t, 55.98, 57.5), screen: '#dfe9ff' })],
  [59.1, mountain], [63.94, t => fieldHouse(t)], [65.4, examDesk], [67.4, examCover], [69.48, (t, d) => invig(t, d, { clock: '9:00', say: [69.48, 70.42] })],
  [71.1, questions], [74.44, thoughts], [78.08, gaming], [79.0, week], [80.0, game], [81.76, progress], [86.72, oneLine],
  [91.54, (t, d) => invig(t, d, { clock: '12:00', say: [91.54, 92.06], arms: 'up' })], [92.5, t => fieldHouse(t, { up: 1, papers: 1 })],
  [94.58, t => fieldHouse(t, { empty: 1, hero: 'sad' })], [96.2, supp], [97.0, (t, d) => need(t, d, '347%', 'Supplemental exam')], [97.6, still]];

function caption(t) {   // the reel's captions, a few words at a time
  let c = null; for (const x of CAPS) if (t >= x[0] && t < x[1]) { c = x; break; } if (!c) return;
  const k = eo(seg(t, c[0], c[0] + .08)); g.save(); g.font = F(900, 86); const sc = Math.min(1, 880 / g.measureText(c[2]).width) * (1.04 - .04 * k);
  g.translate(540, 1300); g.scale(sc, sc); g.globalAlpha = k; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round';
  g.lineWidth = 18; g.strokeStyle = '#0c0c10'; g.strokeText(c[2], 0, 0); g.fillStyle = '#fff'; g.fillText(c[2], 0, 0); g.restore();
}
function draw(t) {
  let i = 0; while (i + 1 < SC.length && SC[i + 1][0] <= t) i++;
  g.save(); SC[i][1](t, t - SC[i][0]); g.restore();
  if (t >= LOCK && t < LOCK + .3) { g.fillStyle = `rgba(232,56,61,${.22 * (1 - seg(t, LOCK, LOCK + .3))})`; g.fillRect(0, 0, W, H); }
  caption(t);
  fadeBlack(t, T.card - .3, .3, true);
  return [];
}
run({ DUR, T, EVENTS, draw });
