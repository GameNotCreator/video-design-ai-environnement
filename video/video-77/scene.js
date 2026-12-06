// "Le dernier cours": the cut-away house, two identical floors, one classroom on each (a green chalkboard with a
// temple and a timeline in chalk, a clock, a map of the world, a window on the right, four seats in a row facing the
// board). Upstairs he scrolls in the back row with his earbuds; downstairs he locks his phone and moves to the empty
// front seat, next to his teacher. Noon: the class claps; upstairs the room empties around him and the teacher
// switches the light off on his way out; downstairs the teacher shakes his hand. The class photo in front of the board.
import * as THREE from 'three';
import { PX, ramp, h2, fbm, texOf, glow, woodPlanks } from './px.js';
import { mat, mesh, box } from './kit.js';
import { makePerson, walkFrame, WALK } from './people.js';
import { T } from './story.js';
import { seg, eio, lerp } from '/core/lib.js';

const FY = [2.25, 0];   // floor heights: [upstairs, downstairs]
function stoneTex() { const P = new PX(64, 32), R = ramp(['#1a1816', '#2a2622', '#3a342e', '#4a433a'], .45); P.fill((x, y) => { const row = y >> 3, off = (row % 2) * 6, edge = (y % 8 === 0) || ((x + off) % 12 === 0); return R(edge ? .15 : .5 + (h2(x >> 2, y >> 2, 3) - .5) * .4, x, y); }); return P.done(); }
function wallTex(s, upC, loC) { const P = new PX(64, 64), up = ramp(upC, .45), lo = ramp(loC, .45); P.fill((x, y) => y < 40 ? up(.55 + (fbm(x * .2, y * .2, s) - .5) * .2 + (h2(x, y, s) - .5) * .06, x, y) : y < 42 ? [60, 56, 52] : lo(.55 + (fbm(x * .2, y * .2, s + 3) - .5) * .2, x, y)); return P.done(); }
// the chalkboard: a Greek temple (pediment, columns, steps), a timeline with ticks underneath, a few lines of notes
function boardTex() { const P = new PX(72, 36), ch = [212, 218, 206], ch2 = [170, 182, 168];
  P.fill((x, y) => (x < 1 || y < 1 || x > 70 || y > 34) ? [96, 72, 48] : [30 + (h2(x, y, 5) - .5) * 8 + (fbm(x * .15, y * .15, 2) - .5) * 10, 56, 44]);
  P.line(8, 11, 19, 5, ch); P.line(19, 5, 30, 11, ch); P.line(8, 11, 30, 11, ch);   // pediment
  for (let c = 0; c < 5; c++) P.rect(10 + c * 4.5, 12, 1, 9, ch);                 // columns
  P.rect(8, 21, 23, 1, ch); P.rect(7, 23, 25, 1, ch2);                           // steps
  P.line(6, 29, 66, 29, ch); for (let k = 0; k < 7; k++) P.rect(9 + k * 9, 27, 1, 5, ch);   // the timeline
  for (let k = 0; k < 4; k++) P.rect(37, 6 + k * 4, 14 + (k % 3) * 6, 1, ch2);   // notes
  P.rect(37, 22, 9, 1, ch); P.rect(52, 22, 9, 1, ch);
  return P.done(); }
// a map of the world: sea, three pale continents, a frame
function mapTex() { const P = new PX(40, 26); P.fill((x, y) => { if (x < 1 || y < 1 || x > 38 || y > 24) return [70, 54, 38]; const n = fbm(x * .16, y * .2, 7) + (x > 6 && x < 15 ? .12 : 0) + (x > 20 && x < 28 && y < 18 ? .14 : 0) + (x > 30 && y > 14 ? .1 : 0);
  return n > .62 ? [196, 182, 132] : [96 + y, 130 + y, 150 + y]; }); return P.done(); }
function deskTex() { const P = new PX(16, 8), R = ramp(['#4a3424', '#62442e', '#7a5638', '#8e6842'], .45); P.fill((x, y) => R(y < 2 ? .8 : .45 + (h2(x, y, 4) - .5) * .2, x, y)); return P.done(); }
const rbox = (w, h, d, m) => { const g = new THREE.BoxGeometry(w, h, d); g.translate(0, h / 2, 0); const me = new THREE.Mesh(g, m); me.castShadow = me.receiveShadow = true; return me; };
const std = c => new THREE.MeshStandardMaterial({ color: c, roughness: .9 });

// the row of seats (x): the front seat (empty at first), the class rep, the back seat (his, at the start)
const SX = { front: -.42, rep: .4, back: 1.2 }, SZ = -1.55;

export function build() {
  const scene = new THREE.Scene(); scene.background = new THREE.Color('#070912');
  for (let i = 0; i < 40; i++) { const s = glow('#dfe8ff', .05 + h2(i, 3, 1) * .05, 1.2); s.position.set(-6 + h2(i, 1, 1) * 12, -1 + h2(i, 2, 1) * 8, -6); scene.add(s); }
  const found = box(3.6, 1.8, 2.6, mat(stoneTex())); found.position.set(0, -2.05, -1.1); scene.add(found);
  const slabM = new THREE.MeshStandardMaterial({ color: '#241c18', roughness: .9 }), trimM = new THREE.MeshBasicMaterial({ color: '#d8c28e' });
  for (const y of [-.25, 2.0, 4.25]) { const s = box(3.5, .25, 2.5, slabM); s.position.set(0, y, -1.1); scene.add(s); const tr = box(3.5, .025, .02, trimM); tr.position.set(0, y + .11, .16); scene.add(tr); }
  const handM = new THREE.MeshBasicMaterial({ color: '#222' });
  const clockAt = (grp, x, y, r = .13) => { const face = new THREE.Mesh(new THREE.CircleGeometry(r, 20), new THREE.MeshStandardMaterial({ color: '#f0ece2', roughness: .8, emissive: '#5a5850', emissiveIntensity: .4 })); face.position.set(x, y, -2.18); grp.add(face);
    const rim = new THREE.Mesh(new THREE.RingGeometry(r, r + .02, 20), new THREE.MeshBasicMaterial({ color: '#2a2a2e' })); rim.position.set(x, y, -2.178); grp.add(rim);
    const hands = [r * .55, r * .85].map(len => { const h = new THREE.Mesh(new THREE.BoxGeometry(.016, len, .01).translate(0, len / 2, 0), handM); h.position.set(x, y, -2.17); grp.add(h); return h; });
    return (hh, mm) => { hands[0].rotation.z = -Math.PI * 2 * ((hh % 12) + mm / 60) / 12; hands[1].rotation.z = -Math.PI * 2 * mm / 60; }; };
  const floors = FY.map((y0, f) => {
    const g = new THREE.Group(); g.position.y = y0; scene.add(g);
    const wM = mat(wallTex(2 + f, ['#8a8470', '#968e78', '#a29a84', '#aea690'], ['#3e4e46', '#4a5a52', '#56665e', '#62726a']));
    const back = box(3.2, 2.0, .1, wM); back.position.set(0, 0, -2.25); g.add(back);
    for (const x of [-1.65, 1.65]) { const sw = box(.1, 2.0, 2.4, wM); sw.position.set(x, 0, -1.1); g.add(sw); }
    g.add(mesh(new THREE.BoxGeometry(3.2, .02, 2.25).translate(0, .01, -1.1), mat(woodPlanks(48, 48, { pw: 4, len: 40, seed: 7 + f }))));
    // the chalkboard, its tray, the map, the clock, the window
    const board = new THREE.Mesh(new THREE.PlaneGeometry(1.2, .6), new THREE.MeshStandardMaterial({ map: texOf(boardTex()), roughness: .85, emissive: '#1c2a22', emissiveIntensity: .3 })); board.position.set(-.95, 1.22, -2.185); g.add(board);
    const tray = rbox(1.2, .02, .05, std('#6a5038')); tray.position.set(-.95, .9, -2.17); g.add(tray);
    const map = new THREE.Mesh(new THREE.PlaneGeometry(.5, .32), new THREE.MeshStandardMaterial({ map: texOf(mapTex()), roughness: .9 })); map.position.set(.32, 1.3, -2.185); g.add(map);
    const clock = clockAt(g, .32, 1.7, .1);
    const win = new THREE.Mesh(new THREE.PlaneGeometry(.55, .66), new THREE.MeshBasicMaterial({ color: '#cfdceb' })); win.position.set(1.15, 1.2, -2.19); g.add(win);
    for (const [w, h, dx, dy] of [[.6, .04, 0, .34], [.6, .04, 0, -.34], [.04, .7, -.29, 0], [.04, .7, .29, 0], [.04, .66, 0, 0], [.6, .03, 0, .05]]) { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, .03), std('#e8e0d0')); b.position.set(1.15 + dx, 1.2 + dy, -2.17); g.add(b); }
    const dayG = glow('#eaf2ff', .55, .5); dayG.position.set(1.15, 1.2, -2.1); g.add(dayG);
    // the seats: a desk in front, a chair behind
    const dM = new THREE.MeshStandardMaterial({ map: texOf(deskTex()), roughness: .85 }), cM = std('#3a3a40'), cbM = std('#4a4a52');
    for (const x of Object.values(SX)) {
      const d = rbox(.5, .38, .3, dM); d.position.set(x, 0, -1.3); g.add(d);
      const c = new THREE.Group(); c.position.set(x, 0, -1.72); g.add(c);
      const seat = rbox(.26, .03, .26, cM); seat.position.y = .3; c.add(seat); const backr = rbox(.26, .36, .03, cbM); backr.position.set(0, .33, -.13); c.add(backr);
    }
    // notebooks: on the class rep's desk, and on his when he is downstairs at the front
    const notes = {}; for (const k of ['front', 'rep', 'back']) { const n = rbox(.16, .006, .12, std('#f2ecdc')); n.position.set(SX[k] + .04, .38, -1.27); g.add(n); notes[k] = n; }
    // the lights: the ceiling lamp (switched off upstairs when the room empties), the window's daylight
    const ceilG = glow('#fff0d8', .35, 1.0); ceilG.position.set(.1, 1.92, -1.3); g.add(ceilG);
    const ceilL = new THREE.PointLight('#ffe8cc', 1.4, 3.0, 1.3); ceilL.position.set(.1, 1.7, -1.3); g.add(ceilL);
    const lightF = new THREE.PointLight('#ffe8cc', 2.4, 3.6, 1.3); lightF.position.set(0, 1.35, -.45); g.add(lightF);
    const dayL = new THREE.PointLight('#dce8ff', 1.2, 2.6, 1.4); dayL.position.set(1.15, 1.2, -1.6); g.add(dayL);
    // —— him, his teacher, the girl, the class rep ——
    const W = { write0: { pose: 'write', step: 0 }, write1: { pose: 'write', step: 1 } };
    const hero = makePerson({ top: 'red', bottom: 'grey', hair: 'hairDark', shoe: 'sneaker', buds: f === 0 }, {
      phone: { pose: 'phone' }, pblink: { pose: 'phone', blink: 1 }, look: { pose: 'look', nophone: 1 }, sit: { pose: 'sit' }, ssmile: { pose: 'sit', smile: 1 },
      stand: { pose: 'stand' }, smile: { pose: 'stand', smile: 1 }, push: { pose: 'push', smile: 1 }, clap: { pose: 'clap', smile: 1 }, clap2: { pose: 'clap', smile: 1, step: 1 }, ...W, ...WALK,
    });
    const prof = makePerson({ skin: 'skinOld', top: 'beige', bottom: 'grey', hair: 'hairWhite', hairStyle: 'bald', beard: 2, glasses: 1, shoe: 'shoe' }, {
      stand: { pose: 'stand' }, smile: { pose: 'stand', smile: 1 }, talk: { pose: 'talk', mouth: 1, smile: 1 }, talk2: { pose: 'talk', smile: 1 }, point: { pose: 'push' }, point2: { pose: 'push', mouth: 1 },
      push: { pose: 'push', smile: 1 }, push2: { pose: 'push', smile: 1, mouth: 1 }, ...WALK,
    });
    const girl = makePerson({ top: 'teal', bottom: 'jean', hair: 'hairBrown', hairStyle: 'long', shoe: 'sneaker' }, { sit: { pose: 'sit' }, smile: { pose: 'stand', smile: 1 }, clap: { pose: 'clap', smile: 1 }, clap2: { pose: 'clap', smile: 1, step: 1 }, ...W, ...WALK });
    const rep = makePerson({ top: 'mustard', bottom: 'black', hair: 'hairBlond', hairStyle: 'bun', hairUp: 1, shoe: 'sneaker' }, {
      sit: { pose: 'sit' }, offer: { pose: 'sitpoint' }, push: { pose: 'push', smile: 1 }, smile: { pose: 'stand', smile: 1 }, clap: { pose: 'clap', smile: 1 }, clap2: { pose: 'clap', smile: 1, step: 1 }, ...W, ...WALK,
    });
    for (const P of [hero, prof, girl, rep]) { P.shadow.visible = false; g.add(P.root); }
    const phoneL = new THREE.PointLight('#8fc0ff', 1.0, 1.4, 2); g.add(phoneL);
    return { g, clock, ceilG, ceilL, lightF, dayL, notes, hero, prof, girl, rep, phoneL };
  });
  scene.add(new THREE.HemisphereLight('#7080b0', '#1c1418', 1.3));
  const fill = new THREE.PointLight('#c0c8e8', 3.0, 20, 1.2); fill.position.set(0, 2.3, 5); scene.add(fill);
  const _v = new THREE.Vector3(), alt = (t, r, k = 0) => Math.floor(t * r + k) % 2;
  const path = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)];
  const seatP = x => [x, .02, SZ], AISLE = -1.0, PBOARD = [-1.28, 0, -1.8], EXIT = 1.9;
  const walk = (t, a, b, k0, k1, fr = walkFrame) => t >= k0 && t < k1 ? { p: path(a, b, eio(seg(t, k0, k1)) * .15 + seg(t, k0, k1) * .85), f: fr(t), flip: b[0] < a[0] } : null;
  // a walk through waypoints: [[x, z, t], ...]
  const route = (t, pts) => { for (let i = 0; i < pts.length - 1; i++) { const [x0, z0, t0] = pts[i], [x1, z1, t1] = pts[i + 1]; if (t >= t0 && t < t1) return { p: path([x0, 0, z0], [x1, 0, z1], seg(t, t0, t1)), f: walkFrame(t), flip: x1 < x0 }; } return null; };
  const wr = (t, k = 0) => alt(t, 5, k) ? 'write0' : 'write1';
  const clapF = (t, k = 0) => alt(t, 6, k) ? 'clap' : 'clap2';
  // the class photo line-ups (x), in front of the board, everyone standing; the girl only comes for the photo
  const LINE_UP = { a: -1.42, prof: -1.0, hero: -.6, rep: -.2 }, LINE_UP0 = { a: -1.3, prof: -.88, rep: -.46 }, LZ = -1.82;

  function update(t, shot, cam, post, renderer) {
    const u = eio(seg(t, 0, T.end)); cam.position.set(0, 2.17, lerp(13.2, 12.9, u)); cam.lookAt(0, 2.17, -1); cam.fov = 24.0; cam.updateProjectionMatrix();
    floors.forEach((F, f) => {
      const up = f === 0, H = F.hero, P = F.prof, A = F.girl, R = F.rep;
      // the clock: 10:00 to 10:45 during the lesson, 12:00 at noon, 2 p.m. for the photo
      if (t < T.bell) F.clock(10, seg(t, 0, T.bell) * 45); else if (t < T.verdict) F.clock(12, seg(t, T.bell, T.verdict) * 6); else F.clock(14, 0);
      const lightOn = !(up && t >= T.off && t < T.verdict); F.ceilL.intensity = lightOn ? 1.4 : .25; F.lightF.intensity = lightOn ? 2.4 : 1.7; F.ceilG.visible = lightOn;
      let hp = seatP(SX.back), hf = t % 2.9 < .1 ? 'pblink' : 'phone', hflip = true, hv = true;
      let pp = PBOARD, pf = alt(t, 4) ? 'talk' : 'talk2', pflip = false, pv = true;
      let ap = [0, 0, 0], af = 'smile', aflip = false, av = false;
      let rp = seatP(SX.rep), rf = wr(t, .6), rflip = true, rv = true;
      if (t < T.bell) {
        // the last lesson: he talks to the class, and turns to point at the board once
        const pt = t >= 3.1 && t < 4.1; pf = pt ? (alt(t, 4) ? 'point' : 'point2') : (alt(t, 4) ? 'talk' : 'talk2'); pflip = pt;
        if (up) {
          // the class rep turns to him with the card, he does not look up; she gives up and passes it on
          if (t >= T.ask && t < T.give) { rf = 'offer'; rflip = false; }
        } else {
          // he locks his phone, gets up and moves to the empty front seat, takes notes, signs the card
          if (t >= .3 && t < T.lock) hf = 'phone';
          else if (t >= T.lock && t < T.stand) hf = 'sit';
          else if (t >= T.stand && t < T.go) { hf = 'stand'; hp = [SX.back, 0, SZ]; }
          else if (t >= T.go && t < T.front) { const w = route(t, [[SX.back, SZ, T.go], [SX.back + .15, AISLE + .1, T.go + .3], [SX.front + .3, AISLE, T.front - .35], [SX.front - .32, -1.55, T.front]]); hp = w ? w.p : seatP(SX.front); hf = w ? w.f : 'stand'; hflip = true; }
          else { hp = seatP(SX.front); hflip = false; hf = t < T.ask ? wr(t) : t < T.sign ? 'sit' : t < T.signEnd ? wr(t) : t < T.signEnd + .3 ? 'ssmile' : wr(t); }
          // the class rep gets up and comes to him with the card, then goes back to her seat
          const SPOT = [SX.front + .5, 0, AISLE];
          const w1 = route(t, [[SX.rep, SZ, T.rep], [SX.rep + .05, AISLE, T.rep + .2], [SPOT[0], AISLE, T.ask - .05]]), w2 = route(t, [[SPOT[0], AISLE, T.back], [SX.rep + .05, AISLE, T.back + .35], [SX.rep, SZ, T.back + .6]]);
          if (w1) { rp = w1.p; rf = w1.f; rflip = w1.flip; } else if (t >= T.ask - .05 && t < T.back) { rp = SPOT; rf = t < T.sign ? 'push' : 'smile'; rflip = true; } else if (w2) { rp = w2.p; rf = w2.f; rflip = w2.flip; }
        }
      } else if (t < T.verdict) {
        // noon: the class stands and claps
        rp = [SX.rep, 0, SZ]; pp = PBOARD; pflip = false; pf = 'smile';
        rf = t < T.clapEnd ? clapF(t, .5) : 'smile'; rflip = true;
        if (up) {
          // he scrolls on with his earbuds; the class rep leaves past him, the teacher stops by his desk, then leaves
          const wr2 = route(t, [[SX.rep, SZ, T.leave], [SX.rep + .1, AISLE, T.leave + .25], [EXIT, AISLE, T.leave + 1.5]]);
          if (wr2) { rp = wr2.p; rf = wr2.f; rflip = false; } else if (t >= T.leave + 1.5) rv = false;
          const STOP = SX.back - .55;
          const wp = route(t, [[PBOARD[0], PBOARD[2], 10.2], [-1.0, AISLE, 10.45], [STOP, AISLE, 11.2]]), wq = route(t, [[STOP, AISLE, 11.95], [EXIT, AISLE, 12.85]]);
          if (wp) { pp = wp.p; pf = wp.f; pflip = false; } else if (t >= 11.2 && t < 11.95) { pp = [STOP, 0, AISLE]; pf = 'stand'; pflip = false; } else if (wq) { pp = wq.p; pf = wq.f; pflip = false; } else if (t >= 12.85) pv = false;
          if (t >= T.up) hf = 'look';
        } else {
          // he stands and claps; the teacher comes over and shakes his hand
          hp = [SX.front, 0, SZ]; hflip = true; hf = t < T.clapEnd ? clapF(t) : t < T.shake ? 'smile' : t < T.shakeEnd ? 'push' : 'smile';
          const PS = [SX.front - .55, 0, -1.6], wp = walk(t, PBOARD, PS, T.prof, T.shake);
          if (wp) { pp = wp.p; pf = wp.f; pflip = false; } else if (t >= T.shake) { pp = PS; pflip = false; pf = t < T.shakeEnd ? (alt(t, 4) ? 'push' : 'push2') : 'smile'; }
        }
      } else {
        // the class photo: the line-up in front of the board; upstairs he stays on his phone in the back row
        const L = up ? LINE_UP0 : LINE_UP;
        av = true; ap = [L.a, 0, LZ]; aflip = false; rp = [L.rep, 0, LZ]; rf = 'smile'; rflip = true; pp = [L.prof, 0, LZ - .05]; pf = 'smile'; pflip = false;
        if (!up) { hp = [L.hero, 0, LZ]; hf = 'smile'; hflip = true; }
      }
      F.notes.back.visible = false; F.notes.rep.visible = true; F.notes.front.visible = !up && t >= T.front && t < T.verdict;
      H.root.visible = hv; H.root.position.set(...hp); H.frame(hf); H.face(cam, hflip);
      P.root.visible = pv; P.root.position.set(...pp); P.frame(pf); P.face(cam, pflip);
      A.root.visible = av; A.root.position.set(...ap); A.frame(af); A.face(cam, aflip);
      R.root.visible = rv; R.root.position.set(...rp); R.frame(rf); R.face(cam, rflip);
      const plit = hv && ['phone', 'pblink'].includes(hf);
      F.phoneL.intensity = plit ? (lightOn ? 1.0 : 1.6) : 0; if (plit) F.phoneL.position.copy(H.local(25, 18)).add(_v.set(.2, .05, .2));
    });
    post.dof.focus = cam.position.distanceTo(_v.set(0, 2.1, -1.0)); post.dof.aper = 2; post.dof.maxCoc = 3;
    renderer.toneMappingExposure = 1.25; post.bloom.strength = .3; post.bloom.threshold = .88;
  }
  return { scene, update };
}
