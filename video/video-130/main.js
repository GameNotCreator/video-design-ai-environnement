// video-130 « One chord » — the reel Dg4-fMIg-V9 redone in 2D on its own soundtrack (voice + music). Its brand line
// (« Tap [app name]. ») is cut from the sound (reel 11.5–12.45 s): in its place his phone locks, with the padlock click.
// Square cinematic images in the middle of a black frame, like the reel; big words over them. Then the end card.
import { g, W, H, HOT, RED, seg, ss, eo, clamp, lerp, pop, env, figure, ghost, P, lerpPose, phone, lockBeat, padlock, subtitle, setWords, wordsFrom, loadJSON,
  ell, rr, ln, glow, rgba, setGlow, noGlow, h2, fadeBlack, run } from './kit.js';
const CUTS = [[11.5, 12.45]], CUT = CUTS[0][1] - CUTS[0][0];
const f = rt => rt > CUTS[0][0] ? rt - CUT : rt;   // film time of a reel time
const LOCK = 11.15;
const T = { card: f(16.6) }; T.logo = T.card + .25; const DUR = T.card + 3.3;
const EVENTS = [{ t: 0, type: 'audio', cuts: CUTS, end: 16.6, fade: .5 }, { t: LOCK, type: 'lock' }, { t: T.card, type: 'card' }, { t: T.logo, type: 'end' }];
const Y0 = 420, S = 1080;   // the square image
function words(list, t) {   // [text, x, y, size, from, colour?, font?] — big words, each popping in on its own beat
  for (const [s, x, y, size, a, col, wt] of list) { if (t < a) continue; const k = pop(t, a, .25);
    g.save(); g.globalAlpha = k; g.font = `${wt || 900} ${size}px Figtree`; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.shadowColor = 'rgba(0,0,0,.55)'; g.shadowBlur = 30; g.fillStyle = col || '#f6f2ea'; g.fillText(s, x, y + (1 - k) * 16); g.restore(); }
}
function square(fn) { g.save(); g.beginPath(); g.rect(0, Y0, W, S); g.clip(); fn(); g.restore(); }
function vgrad(c0, c1) { const gr = g.createLinearGradient(0, Y0, 0, Y0 + S); gr.addColorStop(0, c0); gr.addColorStop(1, c1); g.fillStyle = gr; g.fillRect(0, Y0, W, S); }
function guitar(x, y, s, rot, col) {   // a guitar silhouette (body, sound hole, neck, head)
  g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); g.fillStyle = col;
  ell(0, 60, 120, 110, col); ell(0, -60, 92, 86, col); g.fillRect(-16, -420, 32, 330); rr(-26, -490, 52, 80, 10, col);
  ell(0, 0, 34, 34, 'rgba(0,0,0,.55)'); g.restore();
}
const SHOTS = [
  [0, t => {   // the question on black
    words([['How many', 540, 820, 70, 0, '#f6f2ea', 800], ['times did you', 540, 900, 70, .35, '#f6f2ea', 800], ['check your', 540, 1010, 128, .9], ['phone today?', 540, 1120, 76, 1.2, '#f6f2ea', 800]], t);
  }],
  [2.9, t => square(() => {   // imagine: a head in profile, a warm rim of light, sparks
    vgrad('#09070a', '#140a08'); glow(640, 900, 420, '#ff7a2a', .35);
    g.fillStyle = '#050405'; g.beginPath(); g.ellipse(560, 880, 190, 230, -.15, 0, Math.PI * 2); g.fill(); g.fillRect(470, 1000, 200, 420);
    g.save(); g.strokeStyle = '#ffb060'; g.lineWidth = 5; g.shadowColor = '#ff7a2a'; g.shadowBlur = 30; g.beginPath(); g.ellipse(560, 880, 192, 232, -.15, -1.3, .9); g.stroke(); g.restore();
    for (let i = 0; i < 40; i++) { const a = h2(i, 1) * 6.28, r = 240 + 120 * h2(i, 2) + (t - 2.9) * 40; ell(560 + Math.cos(a) * r, 880 + Math.sin(a) * r, 2.5, 2.5, `rgba(255,170,90,${.6 * h2(i, 3)})`); }
    words([['imagine.', 540, 640, 130, 3.0, '#ffd2b0']], t);
  })],
  [3.88, t => square(() => {   // every time you checked: a hand, a spark at the fingertip
    vgrad('#04101a', '#020609'); glow(560, 760, 300, '#7fd0ff', .5 * env(t, 4.2, 5.48, .1, .3));
    g.fillStyle = '#0b1720'; g.beginPath(); g.moveTo(380, 1500); g.lineTo(470, 1020); g.lineTo(540, 790); g.lineTo(570, 790); g.lineTo(560, 1000); g.lineTo(640, 900); g.lineTo(660, 920); g.lineTo(600, 1060); g.lineTo(640, 1500); g.fill();
    ell(555, 770, 14, 14, '#dff4ff');
    words([['checked,', 540, 640, 130, 4.48, '#e8f4ff']], t);
  })],
  [5.48, t => square(() => {   // you played one chord: strings, a hand strumming, warm light
    vgrad('#1a0c06', '#060302'); glow(540, 980, 520, '#ff8a3a', .35);
    for (let i = 0; i < 6; i++) { const y = 900 + i * 34, vib = Math.sin(t * 60 + i) * 3 * (1 - seg(t, 6.1, 7.4)) * (t > 6.1 ? 1 : 0); ln([0, y, W, y + vib], 3, `rgba(255,210,160,${.7 - i * .06})`); }
    const sx = 520 + Math.sin(Math.min(t, 6.3) * 9) * 30; g.fillStyle = '#0d0705'; g.beginPath(); g.ellipse(sx, 860, 70, 110, .5, 0, Math.PI * 2); g.fill();
    words([['you played', 540, 600, 66, 5.48, '#ffd8b8', 800], ['one', 540, 720, 170, 5.8, '#ff9a5a']], t);
  })],
  [7.9, t => square(() => {   // you wouldn't need more time: a snowfield, a bench, a figure with a guitar
    vgrad('#e9ecee', '#c9ced2'); for (let i = 0; i < 70; i++) ell(h2(i, 1) * W, Y0 + ((h2(i, 2) * S + (t - 7.9) * 60 * (1 + h2(i, 3))) % S), 2 + 2 * h2(i, 4), 2 + 2 * h2(i, 4), 'rgba(255,255,255,.9)');
    g.fillStyle = '#2a2d30'; g.fillRect(440, 1130, 200, 12); g.fillRect(450, 1142, 8, 50); g.fillRect(622, 1142, 8, 50);
    figure(540, 1192, .6, P.sit, { ink: '#1a1c1e', glowC: 'rgba(0,0,0,0)', backDim: .9 }); guitar(585, 1080, .28, .9, '#1a1c1e');
    words([['You wouldn’t need', 540, 640, 66, 7.9, '#25282b', 800], ['more time.', 540, 740, 110, 8.78, '#15171a']], t);
  })],
  [9.7, t => square(() => {   // you'd have a song: a warm room, on the bed, playing
    vgrad('#2b1a0c', '#0e0804'); glow(760, 700, 380, '#ffc070', .45);
    g.fillStyle = '#120b06'; rr(120, 1180, 840, 120, 20, '#1a110a'); g.fillRect(140, 1300, 20, 160); g.fillRect(920, 1300, 20, 160);
    figure(500, 1180, .9, P.sit, { ink: '#0a0604', glowC: 'rgba(0,0,0,0)', backDim: .9 }); guitar(560, 1030, .36, 1.0, '#0a0604');
    words([['You’d have a', 540, 610, 66, 9.7, '#ffe2c0', 800], ['song.', 540, 730, 150, 10.08, '#ffe9d0']], t);
  })],
  [10.75, t => square(() => {   // ours, where the reel says its app's name: his phone locks on the table
    vgrad('#2a160c', '#0b0604'); g.fillStyle = '#3a2412'; g.fillRect(0, 1150, W, 350);
    glow(540, 980, 360, HOT, .18 * seg(t, LOCK, LOCK + .3));
    lockBeat(t, LOCK, 540, 990, 1.55, -.08);
    if (t < LOCK + .1) { const k = seg(t, 10.75, LOCK); g.fillStyle = '#e8d0b8'; g.beginPath(); g.ellipse(lerp(700, 560, eo(k)), lerp(760, 960, eo(k)), 26, 60, -.5, 0, Math.PI * 2); g.fill(); }
    words([['Lock it.', 540, 560, 120, LOCK + .1, '#ffe9d0']], t);
  })],
  [f(13.2), t => square(() => {   // pause the apps you choose: a figure in a column of blue light
    vgrad('#020812', '#01040a'); const gr = g.createLinearGradient(440, 0, 640, 0); gr.addColorStop(0, 'rgba(90,180,255,0)'); gr.addColorStop(.5, 'rgba(160,220,255,.55)'); gr.addColorStop(1, 'rgba(90,180,255,0)');
    g.fillStyle = gr; g.fillRect(440, Y0, 200, S); figure(540, 1400, 1.0, P.stand, { ink: '#03060a', glowC: 'rgba(0,0,0,0)', backDim: 1 });
    words([['you', 540, 640, 70, f(13.2), '#e8f4ff', 800], ['choose.', 540, 760, 140, f(13.38), '#f2f8ff']], t);
  })],
  [f(14.18), t => square(() => {   // go play it: on a stage, lights behind him
    vgrad('#03101c', '#010409'); glow(540, 900, 520, '#4ab0ff', .45);
    for (let i = 0; i < 60; i++) ell(h2(i, 1) * W, Y0 + S * (.55 + .45 * h2(i, 2)), 3, 3, `rgba(120,200,255,${.5 * h2(i, 3) * (.6 + .4 * Math.sin(t * 3 + i))})`);
    figure(540, 1360, 1.15, P.stand, { ink: '#02060b', glowC: 'rgba(0,0,0,0)', backDim: 1 }); guitar(560, 1150, .45, .9, '#02060b');
    words([['Go', 400, 560, 90, f(14.18), '#e8f4ff', 800], ['play', 560, 700, 190, f(14.38), '#f2f8ff'], ['it.', 760, 840, 110, f(14.64), '#f2f8ff']], t);
  })],
];
function draw(t) {
  g.fillStyle = '#000'; g.fillRect(0, 0, W, H);
  let s = SHOTS[0][1]; for (const [a, fn] of SHOTS) if (t >= a) s = fn; s(t);
  fadeBlack(t, T.card - .3, .3, true);
  return [subtitle(t, 300)];
}
const asr = await loadJSON('assets/words.json');
setWords(wordsFrom(asr, CUTS));
run({ DUR, T, EVENTS, draw, fonts: ['900 128px Figtree', '800 70px Figtree'] });
