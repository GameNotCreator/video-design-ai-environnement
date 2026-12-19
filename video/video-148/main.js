// video-148 « Leaving the ground » — the reel DhGG4MoRluh redone in 2D on its own soundtrack (times = the reel's).
// Black ink on pale paper under a soft spotlight, one red: a rocket burns its fuel in the first minutes, coasts to the
// moon, and the voice says the hard part is leaving the ground; a stick figure quits at the gym, on the alarm, at his
// desk; every restart pays for the launch again; a 66-day calendar fills (Lally et al., 2010, UCL); the effort curve
// flattens into autopilot; the figure, pressed down by red arrows, stands up and lifts off. Ours: as he leaves the ground,
// his phone locks (red padlock, 59:59); then the end card.
import { g, W, H, HOT, RED, seg, eo, ss, lerp, clamp, h2, ln, rr, rrs, ell, circ, glow, rgba, run, fadeBlack, figure, P, lerpPose, walkPose,
  paper, phone, fmtTimer, bed, desk, chair } from './kit.js';

paper();
const T = { card: 36.6 }; T.logo = T.card + .25; const DUR = T.card + 3.3;
const LOCK = 35.9;
const EVENTS = [{ t: 0, type: 'audio', cuts: [], end: T.card, fade: .3 }, { t: LOCK, type: 'lock' }, { t: T.card, type: 'card' }, { t: T.logo, type: 'end' }];
const INK = '#141414', GY = 1400, F = (w, s) => `${w} ${s}px Figtree`;

// ---------- drawing helpers
function stage(cone = 1) {   // pale grey, a soft white spotlight from above, a light vignette
  g.fillStyle = '#e2e2df'; g.fillRect(0, 0, W, H);
  if (cone > 0) { g.save(); g.globalAlpha = cone; g.filter = 'blur(36px)'; const gr = g.createLinearGradient(0, 0, 0, 1520);
    gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(1, 'rgba(255,255,255,.6)'); g.fillStyle = gr;
    g.beginPath(); g.moveTo(410, -40); g.lineTo(670, -40); g.lineTo(1010, 1520); g.lineTo(70, 1520); g.closePath(); g.fill(); g.restore(); g.filter = 'none'; }
  const v = g.createRadialGradient(540, 900, 380, 540, 900, 1250); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,.16)'); g.fillStyle = v; g.fillRect(0, 0, W, H);
}
function white() { g.fillStyle = '#f7f7f5'; g.fillRect(0, 0, W, H); }
function floor(y = GY, a = 1) { g.save(); g.globalAlpha = a; ln([60, y, 1020, y], 4, INK); g.restore(); }
function tx(s, x, y, size, c = INK, w = 900, al = 'center', a = 1) {
  if (!s || a <= 0) return; g.save(); g.globalAlpha = clamp(a); g.font = F(w, size); g.textAlign = al; g.textBaseline = 'middle';
  let sc = 1; const mw = g.measureText(s).width; if (al === 'center' && mw > 900) sc = 900 / mw;
  g.translate(x, y); g.scale(sc, sc); g.fillStyle = c; g.fillText(s, 0, 0); g.restore();
}
const upto = (ws, t) => ws.filter(w => t >= w[1]).map(w => w[0]).join(' ');
function strike(s, y, size, k) { if (k <= 0) return; g.font = F(900, size); const w = Math.min(900, g.measureText(s).width); ln([540 - w / 2 - 8, y + 2, 540 - w / 2 - 8 + (w + 16) * eo(k), y + 2], 7, INK); }
function ring(x, y, r, t, at) { if (t < at) return; const k = eo(seg(t, at, at + .35)); g.save(); g.globalAlpha = 1 - .55 * seg(t, at + .35, at + 1.2); circ(x, y, r * lerp(.6, 1, k), HOT, 5); g.restore(); }
function arrowDown(x, y, len, a = 1) { g.save(); g.globalAlpha = a; ln([x, y, x, y + len], 9, HOT); ln([x - 24, y + len - 28, x, y + len, x + 24, y + len - 28], 9, HOT); g.restore(); }
function gauge(x, y, h, pct, label = true) {   // the fuel gauge: a capsule draining black, red when low
  const w = 54; rrs(x - w / 2, y, w, h, w / 2, INK, 5);
  const fh = (h - 16) * clamp(pct); g.save(); g.beginPath(); g.roundRect(x - w / 2 + 8, y + 8, w - 16, h - 16, (w - 16) / 2); g.clip();
  g.fillStyle = pct < .3 ? HOT : INK; g.fillRect(x - w / 2, y + h - 8 - fh, w, fh); g.restore();
  if (label) { tx('FUEL', x, y - 30, 26, INK, 800); tx(`${Math.round(pct * 100)}%`, x, y + h + 34, 30, pct < .3 ? HOT : INK, 800); }
}
function rocket(x, y, s, flame = 0, t = 0) {   // nozzle at (x, y), about 340*s tall
  g.save(); g.translate(x, y); g.scale(s, s); g.lineJoin = 'round';
  if (flame > 0) { const L = (110 + 26 * Math.sin(t * 47) + 14 * Math.sin(t * 31)) * flame; glow(0, L * .4, 120 * flame, HOT, .3);
    g.fillStyle = HOT; g.beginPath(); g.moveTo(-19, 0); g.quadraticCurveTo(-16, L * .55, 0, L); g.quadraticCurveTo(16, L * .55, 19, 0); g.closePath(); g.fill();
    g.fillStyle = '#ffd3cc'; g.beginPath(); g.moveTo(-8, 0); g.quadraticCurveTo(-6, L * .3, 0, L * .45); g.quadraticCurveTo(6, L * .3, 8, 0); g.closePath(); g.fill(); }
  g.fillStyle = INK; g.beginPath(); g.moveTo(-22, 0); g.lineTo(22, 0); g.lineTo(15, -18); g.lineTo(-15, -18); g.closePath(); g.fill();
  g.fillStyle = '#fbfbfa'; g.strokeStyle = INK; g.lineWidth = 5;
  for (const sd of [-1, 1]) { g.beginPath(); g.moveTo(sd * 30, -96); g.lineTo(sd * 66, -34); g.lineTo(sd * 66, 0); g.lineTo(sd * 30, -18); g.closePath(); g.fill(); g.stroke(); }
  g.beginPath(); g.moveTo(-32, -18); g.lineTo(-32, -250); g.quadraticCurveTo(-30, -300, 0, -342); g.quadraticCurveTo(30, -300, 32, -250); g.lineTo(32, -18); g.closePath(); g.fill(); g.stroke();
  g.beginPath(); g.arc(0, -215, 13, 0, 6.283); g.stroke(); ln([-32, -150, 32, -150], 4, INK); ln([-32, -64, 32, -64], 4, INK);
  g.restore();
}
function tower(x, y, h) { ln([x, y, x, y - h], 6, INK); ln([x + 52, y, x + 52, y - h], 6, INK);
  for (let k = 0; k * 52 < h - 10; k++) ln([x, y - k * 52, x + 52, y - (k + 1) * 52, x, y - (k + 1) * 52], 3, INK); ln([x + 52, y - h * .7, x + 100, y - h * .7], 6, INK); }
function puffs(x, y, t, at) { if (t < at) return; const k = seg(t, at, at + 1.6);
  for (let i = 0; i < 7; i++) { const d = (i - 3) * 46 * (.4 + k), r = 24 + 40 * k * (1 - Math.abs(i - 3) / 5); g.save(); g.globalAlpha = 1 - k; circ(x + d, y - r * .6, r, INK, 3); g.restore(); } }
function moon(x, y, r) { g.fillStyle = '#fbfbfa'; g.beginPath(); g.arc(x, y, r, 0, 6.283); g.fill(); circ(x, y, r, INK, 5); circ(x - r * .3, y - r * .2, r * .22, INK, 3); circ(x + r * .35, y + r * .25, r * .16, INK, 3); circ(x + r * .1, y - r * .45, r * .1, INK, 3); }

// ---------- the shots
function launch(t) {   // 0–3.9: the rocket lifts off, the clock runs, the gauge drains
  stage();
  const rise = t < .6 ? 0 : Math.min(230, 520 * Math.pow(t - .6, 2)), cam = Math.max(0, 520 * Math.pow(Math.max(0, t - .6), 2) - 230);
  g.save(); g.translate(0, cam); floor(); tower(300, GY, 520); puffs(540, GY, t, .6); g.restore();
  if (cam > 0) for (let i = 0; i < 14; i++) { const x = 140 + h2(i, 3) * 800, y = ((h2(i, 4) * 1900 + cam * 1.4) % 1900); ln([x, y, x, y + 70], 3, 'rgba(20,20,20,.18)'); }
  const sh = t > .4 && t < .7 ? 3 * Math.sin(t * 90) : 0;
  rocket(540 + sh, GY - rise, 1.15, eo(seg(t, .5, .8)), t);
  tx(`T+ ${fmtTimer(Math.min(180, Math.floor(t * 52)))}`, 110, 980, 40, INK, 800, 'left');
  gauge(880, 860, 380, 1 - .8 * ss(seg(t, .6, 3.5)));
  tx(upto([['why', 0], ['does', .32], ['a', .52], ['rocket', .64], ['burn', .82]], t), 540, 500, 46, INK, 700);
  tx(upto([['80%', 1.4], ['OF', 2.0], ['ITS', 2.12], ['FUEL', 2.26]], t), 540, 600, 104, HOT);
  tx(upto([['IN', 2.52], ['THE', 2.88], ['FIRST', 3.0], ['3', 3.2], ['MINUTES?', 3.5]], t), 540, 700, 50, INK, 800);
}
function coast(t) {   // 3.9–5.55: the earth's curve, a dotted path, the rocket coasts to the moon
  stage(.5);
  g.save(); g.beginPath(); g.arc(260, 2350, 1250, -2.2, -.6); g.strokeStyle = INK; g.lineWidth = 5; g.stroke(); g.restore();
  g.save(); g.setLineDash([4, 16]); g.beginPath(); g.moveTo(330, 1110); g.quadraticCurveTo(450, 720, 690, 820); g.strokeStyle = 'rgba(20,20,20,.6)'; g.lineWidth = 4; g.stroke(); g.restore();
  moon(735, 800, 70);
  const k = lerp(.1, .7, seg(t, 3.9, 5.55)), q = (a, b, c) => (1 - k) * (1 - k) * a + 2 * (1 - k) * k * b + k * k * c;
  const px = q(330, 450, 690), py = q(1110, 720, 820), dx = 2 * (1 - k) * (450 - 330) + 2 * k * (690 - 450), dy = 2 * (1 - k) * (720 - 1110) + 2 * k * (820 - 720);
  g.save(); g.translate(px, py); g.rotate(Math.atan2(dy, dx) + Math.PI / 2); rocket(0, 50, .3); g.restore();
  tx('DAY 1', 300, 1170, 26, INK, 800); tx('DAY 3', 590, 745, 26, INK, 800); tx('coasting…', 110, 900, 34, 'rgba(20,20,20,.55)', 600, 'left');
  gauge(880, 860, 380, .2);
  tx(t >= 4.62 ? 'THE MOON' : '', 540, 500, 96);
  tx(upto([['isn\'t', 4.8], ['the', 5.16], ['hard', 5.26], ['part,', 5.44]], t), 540, 590, 46, INK, 700);
}
function pad(t) {   // 5.55–7.8: back on the pad; red arrows press it down; leaving the ground is the hard part
  stage(); floor(); tower(300, GY, 520);
  const sh = 2.5 * Math.sin(t * 70); rocket(540 + sh, GY, 1.15, .25 + .1 * Math.sin(t * 13), t);
  const p = (t * 1.6) % 1; [[400, 980], [540, 760], [680, 980]].forEach(([x, y], i) => arrowDown(x, y - 40 + 36 * eo((p + i * .2) % 1), 110, seg(t, 5.6 + i * .1, 5.9 + i * .1)));
  gauge(880, 860, 380, 1);
  tx(upto([['LEAVING', 5.9], ['THE', 6.16], ['GROUND', 6.42]], t), 540, 500, 92, HOT);
  tx(t >= 6.66 ? 'IS.' : '', 540, 600, 92);
  const k = seg(t, 7.45, 7.8); if (k > 0) { g.fillStyle = `rgba(247,247,245,${k})`; g.fillRect(0, 0, W, H); }
}
function words(t) {   // 7.8–12.25: on white, word by word: « You don't fail because your goal is too far. You quit during the launch. »
  white();
  const ROWS = [[['You', 7.94], ['don\'t', 8.36], ['fail', 8.6]], [['because', 8.76], ['your', 9.14]], [['goal', 9.3], ['is', 9.5], ['too', 9.68], ['far.', 9.84]],
    [['You', 10.4], ['quit', 10.5], ['*during', 10.78]], [['*the', 11.22], ['*launch.', 11.42]]];
  ROWS.forEach((row, r) => { let x = 110; const y = 700 + r * 104; g.font = F(900, 86);
    for (const [w0, a] of row) { const red = w0[0] === '*', w = red ? w0.slice(1) : w0; const k = eo(seg(t, a, a + .12));
      if (k > 0) { g.save(); g.globalAlpha = k; g.font = F(900, 86); g.textBaseline = 'middle'; g.fillStyle = red ? HOT : INK; g.fillText(w, x, y + 14 * (1 - k)); g.restore();
        if (w === 'launch.') { g.font = F(900, 86); const lw = g.measureText('launch.').width; ln([x, y + 52, x + lw * eo(seg(t, 11.7, 11.95)), y + 52], 7, HOT); } }
      g.font = F(900, 86); x += g.measureText(w + ' ').width; } });
}
function gym(t) {   // 12.25–14.5: he walks to the bench, sits, lies under the bar — and skips
  stage(); floor();
  ln([360, 1300, 660, 1300], 12, INK); ln([390, 1300, 390, GY], 7, INK); ln([630, 1300, 630, GY], 7, INK);
  ln([700, 1150, 700, GY], 7, INK); ln([660, GY, 740, GY], 7, INK); ln([640, 1150, 760, 1150], 7, INK); circ(700, 1150, 44, INK, 8); circ(700, 1150, 12, INK, 5);
  if (t < 12.85) figure(lerp(120, 330, seg(t, 12.25, 12.85)), GY, 1, walkPose(t * 11), { ink: INK });
  else if (t < 13.45) figure(430, GY, 1, P.sit, { ink: INK });
  else figure(430, 1300, 1, P.lie, { ink: INK });
  tx(t >= 12.82 ? 'GYM.' : '', 540, 520, 96); strike('GYM.', 520, 96, seg(t, 14.14, 14.3));
  tx(t < 14.14 ? upto([['day', 13.38], ['3…', 13.48]], t) : '', 540, 610, 46, INK, 700);
  tx(t >= 14.14 ? 'SKIP.' : '', 540, 620, 96, HOT); ring(700, 1150, 90, t, 14.14);
}
function alarm(t) {   // 14.5–17.0: to bed, the 6 a.m. alarm — snooze
  stage(); floor(); bed(300, GY, 330, 1);
  rr(700, 1300, 90, 100, 6, '#fbfbfa'); rrs(700, 1300, 90, 100, 6, INK, 5); rrs(712, 1252, 66, 46, 8, INK, 5); tx('6:00', 745, 1276, 22, HOT, 800);
  if (t > 16.05 && t < 16.52) for (let i = 0; i < 3; i++) { const a = (t * 8 + i / 3) % 1; g.save(); g.globalAlpha = 1 - a; circ(745, 1276, 40 + 50 * a, INK, 3); g.restore(); }
  if (t < 14.95) figure(lerp(130, 280, seg(t, 14.5, 14.95)), GY, 1, walkPose(t * 11), { ink: INK });
  else figure(490, 1320, 1, P.lie, { ink: INK, flip: true });
  tx(upto([['6', 15.28], ['AM.', 15.5]], t), 540, 520, 96); strike('6 AM.', 520, 96, seg(t, 16.52, 16.68));
  tx(t >= 16.52 ? 'SNOOZE.' : '', 540, 620, 96, HOT); ring(745, 1276, 80, t, 16.52);
}
function business(t) {   // 17.0–20.2: at his desk, no sales — quit
  stage(); floor(); desk(420, GY, 330, 1); chair(350, GY, 1);
  rr(560, 1080, 170, 118, 8, '#fbfbfa'); rrs(560, 1080, 170, 118, 8, INK, 5); ln([645, 1198, 645, 1250], 6, INK);
  tx('SALES TODAY', 645, 1110, 18, INK, 800); tx('0', 645, 1160, 46, HOT, 900);
  figure(350, GY - 2, 1, t < 19.4 ? P.write : lerpPose(P.write, P.sitSlump, eo(seg(t, 19.4, 19.7))), { ink: INK });
  tx(t >= 17.74 ? 'BUSINESS.' : '', 540, 520, 96); strike('BUSINESS.', 520, 96, seg(t, 19.0, 19.2));
  tx(t < 19.38 ? upto([['no', 18.5], ['sales…', 18.62]], t) : '', 540, 610, 46, INK, 700);
  tx(t >= 19.38 ? 'QUIT.' : '', 540, 620, 96, HOT); ring(645, 1150, 72, t, 19.38);
}
function restart(t) {   // 20.2–22.9: every restart pays for the launch again (the gauge drains on every beat)
  stage();
  const beats = [20.6, 21.3, 22.02]; let b = -1; beats.forEach((a, i) => { if (t >= a) b = i; });
  const pulse = b < 0 ? 0 : 1 - seg(t, beats[b], beats[b] + .6); glow(540, GY, 420, HOT, .22 + .3 * pulse);
  floor(); rr(470, GY, 140, 14, 4, INK);
  figure(540, GY, 1, P.stand, { ink: INK });
  gauge(880, 860, 380, b < 0 ? 1 : 1 - .45 * eo(seg(t, beats[b], beats[b] + .6)));
  tx(upto([['EVERY', 20.6], ['RESTART', 20.88]], t), 540, 500, 96);
  tx(upto([['pays', 21.3], ['for', 21.54], ['the', 21.74], ['launch…', 21.82]], t), 540, 590, 46, INK, 700);
  tx(t >= 22.02 ? 'AGAIN.' : '', 540, 690, 100, HOT);
  if (t >= 21.3) { g.save(); g.globalAlpha = .9; g.beginPath(); g.ellipse(540, GY + 4, 120 * eo(seg(t, 21.3, 21.6)), 26 * eo(seg(t, 21.3, 21.6)), 0, 0, 6.283); g.strokeStyle = HOT; g.lineWidth = 4; g.stroke(); g.restore(); }
}
function calendar(t) {   // 22.9–27.6: researchers at UCL timed it — the grid fills to 66 days
  white();
  const n = Math.round(1 + 65 * Math.pow(seg(t, 23.0, 26.0), 1.25)), cw = 58, gp = 10, x0 = 540 - (11 * (cw + gp) - gp) / 2, y0 = 830;
  for (let i = 0; i < 66; i++) { const x = x0 + (i % 11) * (cw + gp), y = y0 + Math.floor(i / 11) * (cw + gp);
    if (i < n) rr(x, y, cw, cw, 8, i < 11 ? HOT : INK); else rrs(x, y, cw, cw, 8, 'rgba(20,20,20,.22)', 3); }
  tx(`DAY ${n}`, 540, 1290, 40, HOT, 800); tx('Lally et al., 2010 · University College London', 540, 1345, 24, 'rgba(20,20,20,.5)', 600);
  if (t < 24.86) { tx(upto([['RESEARCHERS', 23.14], ['AT', 23.26], ['UCL', 23.56]], t), 540, 520, 70); tx(t >= 23.94 ? 'TIMED IT.' : '', 540, 620, 96, HOT); }
  else { tx(upto([['A', 24.86], ['NEW', 24.98], ['HABIT', 25.18], ['TOOK', 25.44]], t), 540, 500, 70); tx(t >= 25.84 ? '66 DAYS' : '', 540, 610, 110, HOT);
    tx(upto([['to', 26.62], ['run', 26.86], ['on', 27.08], ['autopilot.', 27.32]], t), 540, 710, 46, INK, 700); }
}
function curve(t) {   // 27.6–31.0: the effort curve: steep first days, then autopilot
  white();
  const ox = 190, oy = 1270, ex = 890, ty = 870; ln([ox, oy, ex, oy], 5, INK); ln([ox, oy, ox, ty - 50], 5, INK);
  tx('DAY 1', ox, oy + 40, 26, INK, 800); tx('DAY 66', ex, oy + 40, 26, INK, 800);
  g.save(); g.setLineDash([10, 12]); ln([ox, ty, ex, ty], 3, 'rgba(20,20,20,.45)'); g.restore(); tx('AUTOPILOT', ex, ty - 30, 26, INK, 800, 'right');
  const k = seg(t, 28.4, 29.7), pts = []; for (let i = 0; i <= 80 * k; i++) { const u = i / 80; pts.push([ox + u * (ex - ox), oy - (oy - ty) * (1 - Math.exp(-u / .17))]); }
  const red = pts.filter(p => p[0] <= ox + .24 * (ex - ox)), rest = pts.slice(Math.max(0, red.length - 1));
  if (red.length > 1) ln(red.flat(), 8, HOT); if (rest.length > 1) ln(rest.flat(), 7, INK);
  if (t >= 29.86) tx('HEAVIEST LIFTING', ox + 60, oy - 150, 24, HOT, 800, 'left', seg(t, 29.86, 30.1));
  tx(upto([['AND', 28.38], ['THE', 28.62], ['FIRST', 28.76], ['DAYS', 29.06]], t), 540, 500, 76);
  tx(upto([['did', 29.44], ['the…', 29.7]], t), 540, 590, 46, INK, 700);
  tx(upto([['HEAVIEST', 29.86], ['LIFTING.', 30.2]], t), 540, 690, 96, HOT);
}
const CROUCH = { hx: 0, hy: -108, to: .5, hd: .45, thL: 1.05, shL: -.35, thR: .95, shR: -.45, uaL: .9, faL: .4, uaR: .8, faR: .3 };
function heavy(t) {   // 31.0–36.6: pressed down by red arrows, he stands up and lifts off — ours: his phone locks
  stage();
  const up = eo(seg(t, 33.45, 33.9)), lift = Math.pow(seg(t, 35.1, 36.4), 1.6) * 110;
  glow(420, GY, 380, HOT, .45 * seg(t, 35.0, 35.5)); floor();
  if (lift > 0) { g.save(); g.globalAlpha = seg(t, 35.1, 35.3); [[-20, 1], [20, 1]].forEach(([dx]) => { g.fillStyle = HOT; g.beginPath(); g.moveTo(420 + dx - 10, GY - lift); g.quadraticCurveTo(420 + dx, GY - lift + 70, 420 + dx + 10, GY - lift); g.fill(); }); g.restore(); }
  figure(420, GY - lift, 1, lerpPose(CROUCH, P.stand, up), { ink: INK });
  const pa = 1 - seg(t, 33.2, 33.6), p = (t * 1.8) % 1;
  if (pa > 0) [320, 420, 520].forEach((x, i) => arrowDown(x, 890 + 40 * eo((p + i * .25) % 1), 120, pa * seg(t, 31.0 + i * .08, 31.25 + i * .08)));
  if (t < 33.5) {
    tx(upto([['SO', 31.22], ['IF', 31.3], ['IT', 31.52], ['FEELS', 31.62], ['HEAVY', 31.88]], t), 540, 500, 80);
    tx(upto([['right', 32.12], ['now…', 32.32]], t), 540, 590, 46, INK, 700);
    tx(t >= 32.92 ? 'GOOD.' : '', 540, 690, 104, HOT); ring(540, 690, 140, t, 32.92);
  } else {
    tx(upto([['IT', 33.62], ['ONLY', 33.74], ['FEELS', 33.9], ['THIS', 34.18], ['HEAVY…', 34.38]], t), 540, 470, 46, INK, 800);
    tx(upto([['BECAUSE', 34.62], ['YOU\'RE', 34.9]], t), 540, 560, 86);
    tx(upto([['LEAVING', 35.08], ['THE', 35.28]], t), 540, 660, 92, HOT); tx(t >= 35.46 ? 'GROUND.' : '', 540, 756, 92, HOT);
  }
  if (t >= 35.5) { const k = eo(seg(t, 35.5, 35.75)), at = LOCK, kk = seg(t, at - .25, at);
    g.save(); g.globalAlpha = k; const y = 1090 + 60 * (1 - k);
    phone(730, y, 1.75, 0, { t, screen: kk <= 0 ? 'feed' : 'lock', lockK: kk, timer: t < at ? '' : fmtTimer(3599 - Math.floor(Math.max(0, t - at - .6))) });
    if (t > at && t < at + .6) glow(730, y, 360, HOT, .35 * (1 - seg(t, at, at + .6))); g.restore(); }
}
const SHOTS = [[0, launch], [3.9, coast], [5.55, pad], [7.8, words], [12.25, gym], [14.5, alarm], [17.0, business], [20.2, restart], [22.9, calendar], [27.6, curve], [31.0, heavy]];
function draw(t) {
  let i = 0; while (i + 1 < SHOTS.length && SHOTS[i + 1][0] <= t) i++;
  SHOTS[i][1](t);
  if (t >= LOCK && t < LOCK + .3) { g.fillStyle = `rgba(232,56,61,${.22 * (1 - seg(t, LOCK, LOCK + .3))})`; g.fillRect(0, 0, W, H); }
  fadeBlack(t, T.card - .3, .3, true);
  return [];
}
run({ DUR, T, EVENTS, draw });
