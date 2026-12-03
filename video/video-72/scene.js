// "La permanence": the cut-away house, two identical floors. Tuesday 4 p.m., the university corridor (her office door
// open and lit, a nameplate, the notice board, the bench, a clock): his maths teacher waits at her door. Upstairs he
// scrolls on the bench until the clock reaches 5, she looks out, closes her door and leaves. Downstairs he locks his
// phone and goes in: her office (the whiteboard with exercise 3's graph, a desk, books, a clock), she explains, he gets
// up and circles the answer on the board. Exam day: the exam hall on both floors (a board, a clock, desks in a row, a
// student writing); upstairs he holds his head over a blank sheet, downstairs he writes; she walks along the row.
import * as THREE from 'three';
import { PX, ramp, h2, fbm, texOf, glow, woodPlanks } from './px.js';
import { mat, mesh, box } from './kit.js';
import { makePerson, walkFrame, WALK } from './people.js';
import { T } from './story.js';
import { seg, eio, lerp } from '/core/lib.js';

const FY = [2.25, 0];   // floor heights: [upstairs, downstairs]
function stoneTex() { const P = new PX(64, 32), R = ramp(['#1a1816', '#2a2622', '#3a342e', '#4a433a'], .45); P.fill((x, y) => { const row = y >> 3, off = (row % 2) * 6, edge = (y % 8 === 0) || ((x + off) % 12 === 0); return R(edge ? .15 : .5 + (h2(x >> 2, y >> 2, 3) - .5) * .4, x, y); }); return P.done(); }
function wallTex(s, upC, loC) { const P = new PX(64, 64), up = ramp(upC, .45), lo = ramp(loC, .45); P.fill((x, y) => y < 40 ? up(.55 + (fbm(x * .2, y * .2, s) - .5) * .2 + (h2(x, y, s) - .5) * .06, x, y) : y < 42 ? [60, 56, 52] : lo(.55 + (fbm(x * .2, y * .2, s + 3) - .5) * .2, x, y)); return P.done(); }
// the corridor and exam-hall floor: speckled linoleum tiles
function linoTex(s, a, b) { const P = new PX(32, 32); P.fill((x, y) => { const c = ((x >> 4) + (y >> 4)) % 2, n = (h2(x, y, s) - .5) * 14, k = c ? a : b; return [k[0] + n, k[1] + n, k[2] + n]; }); return P.done(); }
function doorTex(s) { const P = new PX(16, 32), R = ramp(['#2a1a10', '#3e2818', '#543822', '#6a482c'], .45); P.fill((x, y) => { const panel = (x > 2 && x < 13) && ((y > 3 && y < 14) || (y > 17 && y < 29)), edge = panel && (x === 3 || x === 12 || y === 4 || y === 13 || y === 18 || y === 28); return R(edge ? .2 : panel ? .65 : .45 + (h2(x, y, s) - .5) * .1, x, y); }); P.set(13, 16, [210, 180, 100]); P.set(13, 17, [210, 180, 100]); return P.done(); }
// the notice board: cork, pinned sheets in muted colours (no words)
function corkTex() { const P = new PX(32, 20), R = ramp(['#5a3e22', '#7a5630', '#946a3c', '#a87c48'], .45); P.fill((x, y) => (x < 1 || y < 1 || x > 30 || y > 18) ? [70, 52, 36] : R(.5 + (h2(x, y, 2) - .5) * .5, x, y));
  for (const [x, y, w, h, c] of [[3, 3, 7, 9, [236, 232, 220]], [12, 2, 6, 7, [200, 214, 226]], [20, 4, 8, 10, [236, 232, 220]], [11, 11, 7, 6, [232, 216, 150]], [3, 13, 6, 4, [190, 214, 190]]]) { P.rect(x, y, w, h, c); for (let j = y + 2; j < y + h - 1; j += 2) P.rect(x + 1, j, w - 2, 1, c.map(v => v * .7)); P.set(x + (w >> 1), y, [60, 90, 150]); }
  return P.done(); }
// the whiteboard: exercise 3's graph (axes, a parabola), a big "3" in the corner, a few lines of working
function boardTex() { const P = new PX(60, 36); P.fill((x, y) => (x < 1 || y < 1 || x > 58 || y > 34) ? [150, 154, 160] : [236, 238, 240]); const ink = [40, 70, 150], ink2 = [60, 60, 70];
  P.rect(4, 3, 3, 1, ink); P.rect(6, 4, 1, 2, ink); P.rect(4, 6, 3, 1, ink); P.rect(6, 7, 1, 2, ink); P.rect(4, 9, 3, 1, ink);   // "3"
  P.line(12, 30, 40, 30, ink2); P.line(24, 5, 24, 32, ink2);   // axes
  for (let x = 10; x <= 46; x++) { const y = Math.round(27 - ((x - 28) ** 2) * .09); if (y >= 4) { P.set(x, y, ink); P.set(x, y + 1, ink); } }
  for (let j = 0; j < 3; j++) P.rect(46, 26 + j * 3, 9 - (j % 2) * 3, 1, ink2);
  return P.done(); }
// the answer he circles on the board (transparent around the ring)
function ringTex() { const P = new PX(24, 16); P.ellipse(12, 8, 11, 7, [40, 120, 70]); P.ellipse(12, 8, 9.6, 5.8, () => [0, 0, 0]); for (let y = 0; y < 16; y++) for (let x = 0; x < 24; x++) { const i = (y * 24 + x) * 4; if (P.d.data[i] === 0 && P.d.data[i + 1] === 0) P.d.data[i + 3] = 0; } return P.done(); }
function booksTex() { const P = new PX(20, 32), C = [[90, 60, 50], [60, 80, 110], [120, 110, 70], [70, 100, 80], [140, 130, 120], [90, 80, 120]]; P.fill((x, y) => { if (y % 8 === 7) return [70, 50, 34]; const c = C[Math.floor(h2(x >> 1, y >> 3, 3) * C.length)]; return x % 2 ? c : c.map(v => v * .8); }); return P.done(); }
function chalkTex() { const P = new PX(48, 24); P.fill((x, y) => (x < 1 || y < 1 || x > 46 || y > 22) ? [90, 70, 50] : [34 + (h2(x, y, 5) - .5) * 8, 58, 46]); for (let j = 0; j < 4; j++) P.rect(5, 5 + j * 4, 18 + (j % 3) * 6, 1, [200, 208, 200]); return P.done(); }
const rbox = (w, h, d, m) => { const g = new THREE.BoxGeometry(w, h, d); g.translate(0, h / 2, 0); const me = new THREE.Mesh(g, m); me.castShadow = me.receiveShadow = true; return me; };
const std = c => new THREE.MeshStandardMaterial({ color: c, roughness: .9 });

export function build() {
  const scene = new THREE.Scene(); scene.background = new THREE.Color('#070912');
  for (let i = 0; i < 40; i++) { const s = glow('#dfe8ff', .05 + h2(i, 3, 1) * .05, 1.2); s.position.set(-6 + h2(i, 1, 1) * 12, -1 + h2(i, 2, 1) * 8, -6); scene.add(s); }
  const found = box(3.6, 1.8, 2.6, mat(stoneTex())); found.position.set(0, -2.05, -1.1); scene.add(found);
  const slabM = new THREE.MeshStandardMaterial({ color: '#241c18', roughness: .9 }), trimM = new THREE.MeshBasicMaterial({ color: '#d8c28e' });
  for (const y of [-.25, 2.0, 4.25]) { const s = box(3.5, .25, 2.5, slabM); s.position.set(0, y, -1.1); scene.add(s); const tr = box(3.5, .025, .02, trimM); tr.position.set(0, y + .11, .16); scene.add(tr); }
  const frameM = new THREE.MeshStandardMaterial({ color: '#2a2018', roughness: .9 }), handM = new THREE.MeshBasicMaterial({ color: '#222' });
  const clockAt = (grp, x, y, r = .13) => { const face = new THREE.Mesh(new THREE.CircleGeometry(r, 20), new THREE.MeshStandardMaterial({ color: '#f0ece2', roughness: .8, emissive: '#5a5850', emissiveIntensity: .4 })); face.position.set(x, y, -2.18); grp.add(face);
    const rim = new THREE.Mesh(new THREE.RingGeometry(r, r + .02, 20), new THREE.MeshBasicMaterial({ color: '#2a2a2e' })); rim.position.set(x, y, -2.178); grp.add(rim);
    const hands = [r * .55, r * .85].map(len => { const h = new THREE.Mesh(new THREE.BoxGeometry(.016, len, .01).translate(0, len / 2, 0), handM); h.position.set(x, y, -2.17); grp.add(h); return h; });
    return (hh, mm) => { hands[0].rotation.z = -Math.PI * 2 * ((hh % 12) + mm / 60) / 12; hands[1].rotation.z = -Math.PI * 2 * mm / 60; }; };
  const floors = FY.map((y0, f) => {
    const g = new THREE.Group(); g.position.y = y0; scene.add(g);
    const walls = (wM, flM) => { const s = new THREE.Group(); const back = box(3.2, 2.0, .1, wM); back.position.set(0, 0, -2.25); s.add(back); for (const x of [-1.65, 1.65]) { const sw = box(.1, 2.0, 2.4, wM); sw.position.set(x, 0, -1.1); s.add(sw); }
      const fl = mesh(new THREE.BoxGeometry(3.2, .02, 2.25).translate(0, .01, -1.1), flM); s.add(fl); g.add(s); return s; };
    // —— set A: the corridor, her office door ——
    const A = walls(mat(wallTex(2 + f, ['#7a7466', '#86806e', '#928c7a', '#9e9886'], ['#3e4a56', '#4a5662', '#56626e', '#626e7a'])), mat(linoTex(3 + f, [150, 150, 140], [120, 122, 116])));
    const odoor = new THREE.Mesh(new THREE.PlaneGeometry(.46, 1.04), new THREE.MeshStandardMaterial({ map: texOf(doorTex(1 + f)), roughness: .8 })); odoor.position.set(-.35, .53, -2.185); A.add(odoor);
    for (const [w, h, dx, y] of [[.56, .05, 0, 1.07], [.05, 1.07, -.26, .53], [.05, 1.07, .26, .53]]) { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, .04), frameM); b.position.set(-.35 + dx, y, -2.18); A.add(b); }
    const lit = new THREE.Mesh(new THREE.PlaneGeometry(.46, 1.04), new THREE.MeshBasicMaterial({ color: '#e8c890' })); lit.position.set(-.35, .53, -2.19); A.add(lit);
    const litG = glow('#ffd8a0', .7, .7); litG.position.set(-.35, .6, -2.05); A.add(litG);
    const plate = rbox(.16, .07, .01, std('#d8c8a0')); plate.position.set(.0, .95, -2.18); A.add(plate);
    const cork = new THREE.Mesh(new THREE.PlaneGeometry(.8, .5), new THREE.MeshStandardMaterial({ map: texOf(corkTex()), roughness: .9 })); cork.position.set(-1.1, 1.2, -2.185); A.add(cork);
    const bench = rbox(.9, .05, .32, std('#8a6a48')); bench.position.set(.85, .4, -1.84); A.add(bench);
    for (const lx of [.48, 1.22]) { const l = rbox(.04, .4, .28, std('#3a3a40')); l.position.set(lx, 0, -1.84); A.add(l); }
    const clockA = clockAt(A, 1.38, 1.42, .12);
    const ceilA = glow('#fff0d8', .35, 1.0); ceilA.position.set(.2, 1.92, -1.3); A.add(ceilA);
    // —— set B: her office ——
    const B = walls(mat(wallTex(5 + f, ['#6a5e4e', '#766a58', '#827664', '#8e8270'], ['#4a3a2c', '#56463a', '#625246', '#6e5e50'])), mat(woodPlanks(48, 48, { pw: 4, len: 40, seed: 3 + f })));
    const wb = new THREE.Mesh(new THREE.PlaneGeometry(1.0, .6), new THREE.MeshStandardMaterial({ map: texOf(boardTex()), roughness: .5, emissive: '#3a3a3a', emissiveIntensity: .35 })); wb.position.set(-.5, 1.2, -2.185); B.add(wb);
    const tray = rbox(1.0, .02, .05, std('#9a9ea4')); tray.position.set(-.5, .88, -2.17); B.add(tray);
    const ring = new THREE.Mesh(new THREE.PlaneGeometry(.26, .17), new THREE.MeshBasicMaterial({ map: texOf(ringTex()), transparent: true })); ring.position.set(-.533, 1.04, -2.178); B.add(ring);
    const desk = rbox(.7, .4, .34, std('#6a4a32')); desk.position.set(.72, 0, -1.3); B.add(desk);
    const note = rbox(.16, .006, .12, std('#f2ecdc')); note.position.set(.77, .4, -1.3); B.add(note);
    const dchair = new THREE.Group(); dchair.position.set(.72, 0, -1.75); B.add(dchair); { const m = std('#3a3a40'); const seat = rbox(.28, .03, .28, m); seat.position.y = .3; dchair.add(seat); const backr = rbox(.28, .4, .03, std('#4a4a52')); backr.position.set(0, .33, -.14); dchair.add(backr); }
    const shelf = new THREE.Mesh(new THREE.BoxGeometry(.5, 1.3, .28).translate(0, .65, 0), new THREE.MeshStandardMaterial({ map: texOf(booksTex()), roughness: .9 })); shelf.position.set(1.3, 0, -2.05); B.add(shelf);
    const clockB = clockAt(B, 1.3, 1.58, .12);
    const lampB = glow('#ffe2b0', .3, 1.2); lampB.position.set(.1, 1.9, -1.3); B.add(lampB);
    // —— set C: the exam hall ——
    const C = walls(mat(wallTex(8 + f, ['#6e7078', '#7a7c84', '#868890', '#92949c'], ['#4a4a52', '#56565e', '#62626a', '#6e6e76'])), mat(linoTex(9 + f, [140, 136, 124], [112, 110, 100])));
    const chalk = new THREE.Mesh(new THREE.PlaneGeometry(.9, .45), new THREE.MeshStandardMaterial({ map: texOf(chalkTex()), roughness: .8 })); chalk.position.set(-.75, 1.3, -2.185); C.add(chalk);
    const clockC = clockAt(C, .44, 1.45, .1);
    const deskAt = x => { const d = rbox(.5, .38, .3, std('#8a6e4e')); d.position.set(x, 0, -1.3); C.add(d); const c = new THREE.Group(); c.position.set(x, 0, -1.72); C.add(c); const m = std('#3a3a40'); const seat = rbox(.26, .03, .26, m); seat.position.y = .3; c.add(seat); const backr = rbox(.26, .36, .03, std('#4a4a52')); backr.position.set(0, .33, -.13); c.add(backr);
      const sh = rbox(.16, .006, .12, std('#f2ecdc')); sh.position.set(x + .04, .38, -1.27); C.add(sh); };
    deskAt(-1.3); deskAt(-.55);
    const winC = new THREE.Mesh(new THREE.PlaneGeometry(.5, .6), new THREE.MeshBasicMaterial({ color: '#c8d4e0' })); winC.position.set(1.0, 1.25, -2.19); C.add(winC);
    for (const [w, h, dx, dy] of [[.56, .04, 0, .31], [.56, .04, 0, -.31], [.04, .62, -.27, 0], [.04, .62, .27, 0], [.04, .6, 0, 0]]) { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, .03), std('#e8e0d0')); b.position.set(1.0 + dx, 1.25 + dy, -2.17); C.add(b); }
    const dayG = glow('#e8f0ff', .6, .5); dayG.position.set(1.0, 1.25, -2.1); C.add(dayG);
    // the lights of each set
    const lightF = new THREE.PointLight('#ffe8cc', 2.4, 3.6, 1.3); lightF.position.set(0, 1.35, -.45); g.add(lightF);
    const doorL = new THREE.PointLight('#ffd8a0', 1.2, 2.0, 1.4); doorL.position.set(-.35, .9, -1.7); g.add(doorL);
    const ceilL = new THREE.PointLight('#f4ead8', 1.4, 3.0, 1.3); ceilL.position.set(.2, 1.7, -1.3); g.add(ceilL);
    const offL = new THREE.PointLight('#ffdcaa', 1.6, 3.0, 1.3); offL.position.set(.0, 1.5, -1.3); g.add(offL);
    const hallL = new THREE.PointLight('#eef2ff', 1.8, 3.2, 1.3); hallL.position.set(.2, 1.7, -1.2); g.add(hallL);
    // —— him, his teacher, a student ——
    const W = { write0: { pose: 'write', step: 0 }, write1: { pose: 'write', step: 1 } };
    const hero = makePerson({ top: 'red', bottom: 'grey', hair: 'hairDark', shoe: 'sneaker', buds: f === 0 }, {
      phone: { pose: 'phone' }, pblink: { pose: 'phone', blink: 1 }, look: { pose: 'look', nophone: 1 }, sit: { pose: 'sit' }, ssmile: { pose: 'sit', smile: 1 },
      stand: { pose: 'stand' }, smile: { pose: 'stand', smile: 1 }, push: { pose: 'push' }, wblink: { pose: 'write', step: 0, blink: 1 }, cry: { pose: 'sit', blink: 1, bob: 1 }, ...W, ...WALK,
    });
    const prof = makePerson({ top: 'navy', bottom: 'black', hair: 'hairGrey', hairStyle: 'bun', hairUp: 1, glasses: 1, shoe: 'shoe' }, {
      stand: { pose: 'stand' }, smile: { pose: 'stand', smile: 1 }, talk: { pose: 'talk', mouth: 1, smile: 1 }, talk2: { pose: 'talk', smile: 1 }, ask: { pose: 'talk', mouth: 1 }, ask2: { pose: 'talk' },
      point: { pose: 'push' }, point2: { pose: 'push', mouth: 1 }, clap: { pose: 'clap', smile: 1 }, clap2: { pose: 'clap', smile: 1, step: 1 }, wave: { pose: 'wave', smile: 1 }, ...WALK,
    });
    const stud = makePerson({ top: 'green', bottom: 'jean', hair: 'hairBlond', hairStyle: 'long', shoe: 'sneaker' }, { ...W });
    for (const P of [hero, prof, stud]) { P.shadow.visible = false; g.add(P.root); }
    const phoneL = new THREE.PointLight('#8fc0ff', 1.0, 1.4, 2); g.add(phoneL);
    return { g, A, B, C, odoor, lit, litG, ring, clockA, clockB, clockC, doorL, ceilL, offL, hallL, hero, prof, stud, phoneL };
  });
  scene.add(new THREE.HemisphereLight('#7080b0', '#1c1418', 1.3));
  const fill = new THREE.PointLight('#c0c8e8', 3.0, 20, 1.2); fill.position.set(0, 2.3, 5); scene.add(fill);
  const _v = new THREE.Vector3(), alt = (t, r, k = 0) => Math.floor(t * r + k) % 2;
  const path = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)];
  const SEATB = [.85, .02, -1.62], DOORP = [-.35, 0, -2.0], INSIDE = [-.35, 0, -2.4], PDOOR = [-.88, 0, -1.74], HDOOR = [.22, 0, -1.68], EXITL = [-1.7, 0, -1.4];
  const PBOARD = [-1.3, 0, -1.72], SEATD = [.72, .02, -1.58], BOARDH = [-.12, 0, -1.66];
  const SEATE = [-.55, .02, -1.55], SEATS = [-1.3, .02, -1.55], PIN = [1.7, 0, -1.02], PSTOP = [.1, 0, -1.02], POUT = [-1.75, 0, -1.02];
  const walk = (t, a, b, k0, k1, fr = walkFrame) => t >= k0 && t < k1 ? { p: path(a, b, eio(seg(t, k0, k1)) * .15 + seg(t, k0, k1) * .85), f: fr(t), flip: b[0] < a[0] } : null;
  const wr = t => alt(t, 5) ? 'write0' : 'write1';

  function update(t, shot, cam, post, renderer) {
    const u = eio(seg(t, 0, T.end)); cam.position.set(0, 2.17, lerp(13.2, 12.9, u)); cam.lookAt(0, 2.17, -1); cam.fov = 24.0; cam.updateProjectionMatrix();
    floors.forEach((F, f) => {
      const up = f === 0, H = F.hero, P = F.prof, S = F.stud;
      const set = t >= T.exam ? 'C' : (!up && t >= T.office) ? 'B' : 'A';
      F.A.visible = set === 'A'; F.B.visible = set === 'B'; F.C.visible = set === 'C';
      F.ceilL.intensity = set === 'A' ? 1.4 : 0; F.offL.intensity = set === 'B' ? 1.6 : 0; F.hallL.intensity = set === 'C' ? 1.8 : 0;
      let hp = SEATB, hf = t % 2.9 < .1 ? 'pblink' : 'phone', hflip = false, hv = true;
      let pp = PDOOR, pf = 'smile', pflip = false, pv = true, sv = false, sf = 'write0', doorOpen = true;
      if (set === 'A') {
        // the corridor: her open door, the clock from 4 to 5
        const k = up ? seg(t, T.office, T.close - .7) : 0; F.clockA(4, Math.min(59, k * 60));
        if (up) {
          // he scrolls on; she waits at her door, goes back in; at 5 she looks out, closes her door and leaves
          if (t >= T.close + .3) hf = 'look';
          const wIn = walk(t, DOORP, INSIDE, 2.3, 2.38), wOut = walk(t, INSIDE, DOORP, T.look - .15, T.look + .05), wSide = walk(t, DOORP, PDOOR, 7.0, 7.3), wGo = walk(t, PDOOR, EXITL, 7.45, 8.45);
          if (t < 2.3) { pp = DOORP; pflip = false; pf = t < 2.0 ? 'smile' : 'stand'; }
          else if (wIn) { pp = wIn.p; pf = 'stand'; pflip = true; }
          else if (t < T.look - .15) pv = false;
          else if (wOut) { pp = wOut.p; pf = 'stand'; pflip = false; }
          else if (t < 7.0) { pp = DOORP; pflip = false; pf = t >= 5.6 ? (alt(t, 4) ? 'ask' : 'ask2') : 'stand'; }
          else if (wSide) { pp = wSide.p; pf = wSide.f; pflip = true; }
          else if (t < 7.45) { pp = PDOOR; pflip = false; pf = 'stand'; }
          else if (wGo) { pp = wGo.p; pf = wGo.f; pflip = true; }
          else pv = false;
          doorOpen = t < 7.3;
        } else {
          // he reads her question, locks his phone, gets up and goes in with her
          if (t >= .3 && t < T.lock) hf = 'phone';
          else if (t >= T.lock && t < T.stand) hf = 'sit';
          else if (t >= T.stand && t < T.go) hf = 'stand';
          else if (t >= T.go) { const w = walk(t, SEATB, HDOOR, T.go, 2.5), w2 = walk(t, HDOOR, DOORP, 2.62, 2.98); hp = w ? w.p : w2 ? w2.p : HDOOR; hf = w ? w.f : w2 ? w2.f : 'smile'; hflip = true; hv = t < 2.96; if (w || w2) hflip = true; }
          const pIn = walk(t, DOORP, INSIDE, 2.3, 2.38);
          if (pIn) { pp = pIn.p; pf = 'smile'; pflip = true; } else if (t >= 2.38) pv = false; else { pp = DOORP; pflip = false; pf = t >= 1.6 && t < 2.3 ? 'wave' : 'smile'; }
        }
      } else if (set === 'B') {
        // her office: she explains exercise 3 at the board, he writes; he gets up and circles the answer; she claps
        F.clockB(4, 5 + seg(t, T.office, T.exam) * 45);
        if (t < T.board) { hp = SEATD; hflip = false; hf = t < 4.0 ? 'sit' : wr(t); }
        else { const w = walk(t, SEATD, BOARDH, T.board, 6.8); if (w) { hp = w.p; hf = w.f; hflip = true; } else { hp = BOARDH; hflip = true; hf = t < T.clap ? 'push' : 'smile'; } }
        pp = PBOARD; pflip = false;   // left of the board: the board and him both to her right
        if (t < T.board) { const pt = alt(t, 1.1); pf = pt ? (alt(t, 4) ? 'point' : 'point2') : (alt(t, 4) ? 'talk' : 'talk2'); }
        else pf = t >= T.clap && t < 8.3 ? (alt(t, 6) ? 'clap' : 'clap2') : 'smile';
      } else {
        // exam day: exercise 3 again; she walks along the row
        F.clockC(9, 5 + seg(t, T.exam, T.end) * 40);
        sv = true; sf = wr(t + .37);
        hp = SEATE; hflip = false;
        if (up) hf = t < T.sheet ? 'sit' : t < 11.5 ? (t % 2.3 < .12 ? 'wblink' : 'write0') : 'cry';
        else hf = t < T.write ? (t < T.sheet ? 'sit' : 'write0') : t < T.done ? wr(t) : 'ssmile';
        const wIn = walk(t, PIN, PSTOP, T.prof, 13.3), wOn = up ? walk(t, PSTOP, POUT, 14.4, 15.5) : null;
        if (t < T.prof) pv = false;
        else if (wIn) { pp = wIn.p; pf = wIn.f; pflip = true; }
        else if (wOn) { pp = wOn.p; pf = wOn.f; pflip = true; }
        else if (up && t >= 15.5) pv = false;
        else { pp = PSTOP; pflip = true; pf = up ? 'stand' : t >= T.verdict && t < 16.97 ? (alt(t, 3) ? 'talk' : 'talk2') : 'smile'; }
      }
      F.odoor.visible = !doorOpen; F.lit.visible = F.litG.visible = doorOpen; F.doorL.intensity = set === 'A' && doorOpen ? 1.2 : 0;
      F.ring.visible = set === 'B' && t >= T.solved;
      H.root.visible = hv; H.root.position.set(...hp); H.frame(hf); H.face(cam, hflip);
      P.root.visible = pv; P.root.position.set(...pp); P.frame(pf); P.face(cam, pflip);
      S.root.visible = sv; S.root.position.set(...SEATS); S.frame(sf); S.face(cam, false);
      const plit = hv && ['phone', 'pblink'].includes(hf);
      F.phoneL.intensity = plit ? 1.0 : 0; if (plit) F.phoneL.position.copy(H.local(25, 18)).add(_v.set(.2, .05, .2));
    });
    post.dof.focus = cam.position.distanceTo(_v.set(0, 2.1, -1.0)); post.dof.aper = 2; post.dof.maxCoc = 3;
    renderer.toneMappingExposure = 1.25; post.bloom.strength = .3; post.bloom.threshold = .88;
  }
  return { scene, update };
}
