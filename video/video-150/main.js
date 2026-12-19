// video-150 « I deleted the app » — the reel DhCySZbzF82 redone in 2D on its own soundtrack (times = the reel's).
// A man in a dark long-sleeve top and jeans, seated in a wooden armchair on black, a podcast mic on a boom arm, telling how
// he got hooked on the app; the reel's two-line condensed-serif headlines (a small line, the key words huge, the addiction
// words in our red), cut on the reel's own shots (wide / medium / close). Ours: during « a little wind up before bed » his
// phone is in his hand; on the reel's last word ENOUGH. the phone locks (red padlock, 59:59); then the end card.
import { g, W, H, RED, seg, eo, lerp, ln, ell, rr, glow, run, fadeBlack, phone } from './kit.js';
import { font, lockCard } from './cards.js';
import { speaker, voice, holdBack, holdFront, GEST } from './speaker.js';

const T = { card: 46.0 }; T.logo = T.card + .25; const DUR = T.card + 3.3;
const LOCK = 44.8, ENOUGH = 44.53;
const EVENTS = [{ t: 0, type: 'audio', cuts: [], end: T.card, fade: .3 }, { t: LOCK, type: 'lock' }, { t: T.card, type: 'card' }, { t: T.logo, type: 'end' }];
const TOP = '#1b2134', JEANS = '#33415c', WOOD = '#2a1d15', CANE = '#6e5434', HAIR = '#4e3a2c', RIM = 'rgba(255,214,180,.24)', INK = '#f4f1ea', SKIN = '#c99a80';

// the voice (faster-whisper word times; 10.5–13.4 from the speech energy, the ASR missed it), for the mouth and the hands' beat
const WORDS = [[0, .62], [.62, .76], [.76, 1.08], [1.08, 1.58], [1.58, 2.34], [2.34, 2.48], [2.48, 2.6], [2.6, 2.76], [2.76, 3], [3, 3.82], [3.82, 4.38],
  [4.38, 4.6], [4.6, 4.82], [4.82, 4.9], [4.9, 5.08], [5.08, 5.3], [5.3, 5.4], [5.4, 5.58], [5.58, 5.8], [5.8, 5.9], [5.9, 6.02], [6.02, 6.26], [6.26, 6.42],
  [6.42, 6.58], [6.58, 6.86], [6.86, 7.56], [7.56, 7.74], [7.74, 8.04], [8.04, 8.2], [8.2, 8.48], [8.48, 8.66], [8.66, 9.06], [9.06, 9.36], [9.36, 9.48],
  [9.48, 9.62], [9.62, 9.78], [9.78, 9.94], [9.94, 10.14], [10.14, 10.4], [10.55, 10.85], [10.85, 11.32], [11.38, 11.75], [11.75, 12.38], [12.6, 12.95],
  [12.95, 13.4], [14.12, 14.48], [14.48, 14.84], [14.84, 14.96], [14.96, 15.12], [15.12, 15.26], [15.26, 15.4], [15.4, 15.56], [15.56, 15.92],
  [15.92, 16.08], [16.08, 16.2], [16.2, 16.3], [16.3, 16.46], [16.46, 16.72], [16.72, 16.94], [16.94, 17.08], [17.08, 17.22], [17.22, 17.28],
  [17.28, 17.54], [17.54, 17.72], [17.72, 17.84], [17.84, 18.02], [18.02, 18.2], [18.2, 18.3], [18.3, 18.52], [18.52, 18.72], [18.72, 18.84],
  [18.84, 18.98], [18.98, 19.26], [19.26, 19.82], [19.82, 20.06], [20.06, 20.28], [20.28, 20.4], [20.4, 20.56], [20.56, 20.78], [20.78, 20.98],
  [20.98, 21.1], [21.1, 21.22], [21.22, 21.34], [21.34, 21.6], [21.6, 21.76], [21.76, 22], [22, 22.14], [22.14, 22.56], [23.18, 23.54], [23.54, 23.64],
  [23.64, 23.7], [23.7, 23.76], [23.76, 23.86], [23.86, 23.98], [23.98, 24.2], [24.2, 24.4], [24.4, 24.7], [24.7, 25.1], [25.1, 25.22], [25.22, 25.44],
  [25.44, 25.68], [25.68, 25.96], [25.96, 26.1], [26.1, 26.24], [26.24, 26.34], [26.34, 26.42], [26.42, 26.58], [26.58, 26.82], [26.82, 27.18],
  [28.14, 28.5], [28.5, 28.58], [28.58, 28.68], [28.68, 28.84], [28.84, 29.04], [29.04, 29.2], [29.2, 29.5], [30.36, 30.72], [30.72, 30.9], [30.9, 31.02],
  [31.02, 31.2], [31.2, 31.32], [31.32, 31.5], [31.5, 31.66], [31.66, 31.78], [31.78, 31.94], [31.94, 32.04], [32.04, 32.24], [32.24, 32.8],
  [33.38, 33.74], [33.74, 34.1], [34.1, 34.48], [34.48, 34.64], [34.64, 34.88], [34.88, 35.06], [35.06, 35.18], [35.18, 35.44], [35.44, 36.04],
  [36.04, 36.7], [36.7, 36.86], [36.86, 37.14], [37.14, 37.32], [37.32, 37.5], [37.5, 37.68], [37.68, 37.84], [37.84, 38.18], [38.18, 38.3],
  [38.3, 38.42], [38.42, 38.6], [38.6, 38.86], [38.86, 39.08], [39.08, 39.18], [39.18, 39.3], [39.3, 39.5], [39.5, 39.82], [39.82, 39.96],
  [39.96, 40.06], [40.06, 40.16], [40.16, 40.3], [40.3, 40.4], [40.4, 40.52], [40.52, 40.74], [40.74, 40.92], [40.92, 41.14], [41.14, 41.24],
  [41.24, 41.38], [41.38, 41.72], [41.72, 42.24], [42.24, 42.78], [42.78, 43.06], [43.06, 43.16], [43.16, 43.26], [43.26, 43.42], [43.42, 43.58],
  [43.58, 43.78], [43.78, 43.92], [43.92, 44.06], [44.06, 44.16], [44.16, 44.24], [44.24, 44.46]];

// the reel's headlines: [t small, small line, t big, big line, style] — style 1 = our red, 2 = the reel's heavy sans
const CAP = [[0, 'I DELETED', .02, 'TIKTOK', 1], [2.34, 'IT WAS JUST TOO', 2.9, 'POWERFUL', 0], [7.56, 'I MADE MYSELF GET', 8.2, 'ADDICTED', 1],
  [10.55, 'AND I', 11.38, 'LOVED IT', 0], [14.84, 'I THOUGHT I COULD', 15.56, 'CONTROL IT', 0], [18.2, 'I ONLY USE IT FOR LIKE', 19.26, '10 MINUTES', 0],
  [23.54, 'THEN IT WAS', 23.86, 'AN HOUR', 1], [25.1, 'SOME SATURDAY,', 26.58, '3 HOURS', 1], [33.9, 'ENJOYING IT LIKE A', 35.18, 'DRUG', 1],
  [35.44, 'BUT I CAN TELL IT\u2019S', 37.32, 'BAD FOR ME', 0], [43.92, 'THEN I WAS JUST LIKE', ENOUGH, 'ENOUGH.', 2]];

// extra hands for a seated man (world units of speaker(); ex/ey = the elbow)
Object.assign(GEST, {
  rest: { x: 212, y: 276, k: 'fist', r: .2, ex: 190, ey: 170 },     // the forearm on the armrest
  lap: { x: 84, y: 336, k: 'fist', r: .95, ex: 160, ey: 250 },      // the hand on the thigh
  palm: { x: 92, y: 150, k: 'open', r: -.22, ex: 200, ey: 220 },     // an open hand in front of the chest
  talk: { x: 150, y: 200, k: 'open', r: 1.05, ex: 196, ey: 236 },     // a hand out to the side, belly high
  phone: { x: 62, y: 222, k: 'fist', r: .1, ex: 170, ey: 290 },     // ours: holding the phone, chest high
});
// the reel's shots: [t, framing, screen x of the neck, facing, hand right, hand left, look up/down]
const CAM = { wide: [1.3, 930], wideL: [1.46, 940], med: [1.72, 1000], phone: [1.62, 930], close: [2.02, 1130] };
const SHOTS = [[0, 'wide', 500, -.55, 'rest', 'talk', 0], [4.07, 'wide', 455, .7, 'rest', 'lap', -10], [9.1, 'med', 545, -.12, 'palm', 'palm', 0],
  [14.03, 'med', 480, -.45, 'rest', 'talk', 0], [20.57, 'close', 540, -.06, null, null, 0], [23.93, 'close', 560, .14, null, null, 0],
  [29.77, 'wideL', 470, -.62, 'rest', 'talk', 0], [33.9, 'med', 500, -.45, 'rest', 'palm', 0], [41.23, 'phone', 530, -.08, 'lap', 'phone', 14],
  [ENOUGH, 'insert']];
const cur = (L, t) => { let i = 0; while (i + 1 < L.length && L[i + 1][0] <= t) i++; return i; };

// ——— the set: the armchair, the seated legs, the podcast mic (world units: the neck at 0,0; a head ≈ 100 wide) ———
function chairBack() {
  rr(-182, -6, 364, 340, 40, WOOD);
  g.strokeStyle = 'rgba(255,214,180,.16)'; g.lineWidth = 3; g.beginPath(); g.moveTo(-182, 330); g.lineTo(-182, 34); g.quadraticCurveTo(-182, -6, -142, -6); g.stroke();
}
function armrest(side) {   // a dark wooden arm, a cane panel under it, the front leg
  const x0 = side > 0 ? 176 : -270;
  rr(x0 + 8, 296, 86, 280, 10, CANE);
  for (let i = 0; i < 9; i++) ln([x0 + 12, 310 + i * 30, x0 + 90, 310 + i * 30], 2, 'rgba(30,18,10,.55)');
  for (let i = 0; i < 4; i++) ln([x0 + 22 + i * 20, 302, x0 + 22 + i * 20, 570], 2, 'rgba(30,18,10,.35)');
  rr(x0, 252, 94, 50, 14, WOOD); ln([x0 + 12, 256, x0 + 84, 256], 3, 'rgba(255,214,180,.25)');
  rr(side > 0 ? x0 + 66 : x0, 286, 28, 680, 8, WOOD);
}
function legs() {   // seated, facing us: the lap foreshortened, the knees, the shins down out of frame
  for (const sd of [-1, 1]) { rr(sd * 94 - 42, 470, 84, 470, 30, JEANS); ln([sd * 94 - 38, 520, sd * 94 - 32, 920], 3, 'rgba(0,0,0,.25)'); rr(sd * 98 - 52, 910, 104, 50, 22, '#141210'); }
  g.fillStyle = JEANS; g.beginPath(); g.moveTo(-142, 302); g.quadraticCurveTo(0, 282, 142, 302); g.lineTo(158, 470); g.quadraticCurveTo(150, 538, 96, 540);
  g.quadraticCurveTo(0, 510, -96, 540); g.quadraticCurveTo(-150, 538, -158, 470); g.closePath(); g.fill();
  ln([0, 330, -6, 430, 0, 522], 5, 'rgba(0,0,0,.32)');
  for (const sd of [-1, 1]) ell(sd * 94, 496, 60, 34, 'rgba(255,255,255,.05)');
  g.strokeStyle = RIM; g.lineWidth = 3; g.beginPath(); g.moveTo(-142, 304); g.lineTo(-158, 470); g.quadraticCurveTo(-150, 538, -96, 540); g.stroke();
  ln([-140, 302, 0, 286, 140, 302], 4, 'rgba(0,0,0,.4)');
}
function mic(x, y, a) {   // a broadcast mic on a boom arm, its foam head at (x, y) aimed along angle a
  g.save(); g.translate(x, y); g.rotate(a);
  g.lineCap = 'round'; ln([150, 0, 300, -40, 640, -300], 16, '#101012'); ln([150, -7, 300, -47, 640, -307], 2, 'rgba(200,205,215,.3)');
  rr(52, -30, 104, 60, 12, '#0e0e10'); rr(0, -34, 70, 68, 30, '#232327');
  g.strokeStyle = 'rgba(200,205,215,.22)'; g.lineWidth = 2; g.beginPath(); g.roundRect(0, -34, 70, 68, 30); g.stroke(); g.beginPath(); g.roundRect(52, -30, 104, 60, 12); g.stroke();
  g.strokeStyle = 'rgba(210,214,224,.38)'; g.lineWidth = 2.5; g.beginPath(); g.moveTo(8, -26); g.quadraticCurveTo(34, -38, 62, -30); g.lineTo(150, -30); g.stroke();
  g.strokeStyle = '#0a0a0b'; g.lineWidth = 8; g.beginPath(); g.arc(104, 0, 44, -1.2, 1.2); g.stroke();
  g.restore();
}
function man(t, i, sh, v) {   // the seated man, the set, framed by the shot's camera
  const [, kind, sx, f, ga, gb, look] = sh, [z0, ny] = CAM[kind], k = seg(t, sh[0], SHOTS[i + 1]?.[0] ?? T.card), z = z0 * (1 + .025 * k);
  g.save(); g.translate(sx + 6 * Math.sin(t * .7 + i), ny); g.scale(z, z);
  glow(0, 120, 720, '#ffcf9e', .07);
  chairBack();
  speaker(0, 0, 1, { f, ga, gb, open: v.open, beat: v.beat, nod: look, tilt: .025 * Math.sin(t * 1.3 + i * 2) + (look < 0 ? -.05 : 0), hair: HAIR, hairTop: true, young: true, slim: .86,
    suit: TOP, tee: true, rim: RIM, mid: () => { legs(); armrest(-1); armrest(1); } });
  if (gb === 'phone') {   // ours: his phone in his hand (thumb over its edge), its glow on his face
    const px = -70, py = 150 - v.beat * 12;
    phone(px, py, .62, -.1, { t, screen: 'feed' });
    g.save(); g.translate(px - 36, py + 26); g.rotate(-.35); rr(-9, -30, 18, 46, 9, '#e2bea6'); g.restore();
    for (let j = 0; j < 3; j++) rr(px + 30, py - 4 + j * 17, 15, 14, 7, SKIN);
    glow(px + 10, py - 80, 260, '#bcd3ff', .16);
  }
  mic(98 + f * 8, -16, .45);
  g.restore();
}
// ——— the headline: the small line, the big words (Gloock squeezed like the reel's condensed serif) ———
function line(s, y, size, maxW, col, k, heavy) {
  g.save(); g.globalAlpha = k; g.font = heavy ? font(900, size, 'Figtree') : font(400, size, 'Gloock');
  const sx = heavy ? .94 : .74, w = g.measureText(s).width * sx, fit = Math.min(1, maxW / w);
  g.translate(W / 2, y); g.scale(sx * fit * (1.03 - .03 * k), fit * (1.03 - .03 * k));
  g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.fillStyle = col; g.fillText(s, 0, 0); g.restore();
}
function headline(t) {
  const c = CAP[cur(CAP, t)]; if (t < c[0]) return;
  line(c[1], 336, 96, 800, INK, eo(seg(t, c[0], c[0] + .1)));
  if (t >= c[2]) line(c[3], c[4] === 2 ? 520 : 540, c[4] === 2 ? 190 : 232, 800, c[4] === 1 ? RED : INK, eo(seg(t, c[2], c[2] + .1)), c[4] === 2);
}
function insert(t) {   // ours: his hand, his phone, the padlock closes on ENOUGH.
  glow(540, 1120, 700, '#ffcf9e', .06);
  const y = 1150 - 40 * (1 - eo(seg(t, ENOUGH, ENOUGH + .2))), s = 2.3;
  holdBack(540, y, s, TOP, null); lockCard(W, H, t, LOCK, 540, y, s); holdFront(540, y, s);
}
function draw(t) {
  g.fillStyle = '#000'; g.fillRect(0, 0, W, H);
  const i = cur(SHOTS, t), sh = SHOTS[i];
  if (sh[1] === 'insert') insert(t); else man(t, i, sh, voice(t, WORDS));
  headline(t);
  if (t >= LOCK && t < LOCK + .3) { g.fillStyle = `rgba(232,56,61,${.22 * (1 - seg(t, LOCK, LOCK + .3))})`; g.fillRect(0, 0, W, H); }
  fadeBlack(t, T.card - .3, .3, true);
  return [];
}
run({ DUR, T, EVENTS, draw, fonts: ['400 96px Gloock'] });
