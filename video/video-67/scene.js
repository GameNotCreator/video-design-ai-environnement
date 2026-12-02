// "Le match du samedi": the cut-away house, two identical floors, both open onto the same club pitch on a Saturday
// morning: a mowed pitch, the dugout on the left (he sits in it in his kit, his bag beside him), the goal at the back
// right, trees and a fence behind. Warm-up: two teammates pass the ball, the coach calls him. Upstairs he scrolls and
// stays on the bench; at 9:00 the others play and score without him. Downstairs he locks his phone, puts it in his bag,
// warms up with them, plays, calls for the ball, scores; his teammates run to him, all three arms up.
import * as THREE from 'three';
import { PX, ramp, hex, h2, fbm, texOf, glow, woodPlanks } from './px.js';
import { mat, mesh, box } from './kit.js';
import { makePerson, WALK } from './people.js';
import { T } from './story.js';
import { seg, ss, eio, lerp } from '/core/lib.js';

const FY = [2.25, 0];   // floor heights: [upstairs, downstairs]
function stoneTex() { const P = new PX(64, 32), R = ramp(['#1a1816', '#2a2622', '#3a342e', '#4a433a'], .45); P.fill((x, y) => { const row = y >> 3, off = (row % 2) * 6, edge = (y % 8 === 0) || ((x + off) % 12 === 0); return R(edge ? .15 : .5 + (h2(x >> 2, y >> 2, 3) - .5) * .4, x, y); }); return P.done(); }
function skyTex(s) {   // Saturday-morning sky over a row of trees and the club fence
  const P = new PX(64, 64), sky = ramp(['#f2dcb8', '#d6e0e6', '#a8c6e4', '#80a8d8'], .4), tr = ramp(['#16301c', '#22422a', '#305a36', '#447040'], .45);
  P.fill((x, y) => {
    const top = 36 + Math.round(Math.sin(x * .33 + s) * 3 + Math.sin(x * .9) * 2 + (h2(x >> 2, 1, s) - .5) * 4);
    if (y >= 52) return (x % 4 === 0 || y === 52 || y === 57) ? [70, 78, 76] : tr(.35 + (h2(x, y, s) - .5) * .3, x, y);   // the wire fence
    return y > top ? tr(.5 + (fbm(x * .3, y * .3, s) - .5) * .5, x, y) : sky(1 - y / 42, x, y);
  });
  return P.done();
}
function grassTex(s) { const P = new PX(96, 64), R = ramp(['#24401c', '#305224', '#3e662e', '#4e7a38'], .45); P.fill((x, y) => R(.5 + (((x >> 3) % 2) ? .12 : -.06) + (h2(x, y, s) - .5) * .35, x, y)); return P.done(); }
function ballTex() { const P = new PX(16, 8); P.fill((x, y) => ((x % 8 === 2 || x % 8 === 3) && (y === 3 || y === 4)) || (x % 8 === 6 && (y === 0 || y === 7)) ? [30, 30, 36] : [240, 238, 232]); return P.done(); }

// the ball: passes between feet (warm-up, then the match). [t0, t1, from, to, y0, y1, arc, kicker]
const A = [.2, -1.55], B = [1.05, -1.85], H = [.62, -1.05], SC = .82;   // people at 0.82 here: five on a pitch             // warm-up spots: him (downstairs), the two teammates
const foot = (p, flip) => [p[0] + (flip ? -.14 : .14), p[1] + .04];
const FA = foot(A, false), FB = foot(B, true), FH = foot(H, false);
const M2 = [[.15, -1.95], [.05, -1.95]], M1 = [[.6, -1.6], [.95, -1.95]], HK = [.55, -1.25], DRIB = [.85, -1.7];   // [up, down]
const GOAL = [1.3, -2.07], R = .07;
const P = (t0, a, b, k, y1 = R, arc = .04, d = .55) => [t0, t0 + d, a, b, R, y1, arc, k];
const WARM = [P(.5, FA, FB, 'm1'), P(1.8, FB, FA, 'm2'), P(3.1, FA, FB, 'm1'), P(4.4, FB, FA, 'm2')];
const BALL = [
  [...WARM, P(5.7, FA, FB, 'm1'), P(7.0, FB, FA, 'm2'), P(8.3, FA, FB, 'm1', R, .04, .3),
    P(T.kick, foot(M2[0], false), foot(M2[0], false), '', R, 0, .01), P(9.5, foot(M2[0], false), foot(M1[0], false), 'm2'),
    P(T.shot, foot(DRIB, false), GOAL, 'm1', .25, .12, .35), P(T.goal, GOAL, [GOAL[0], -2.1], '', R, 0, .3)],
  [...WARM, P(5.7, FA, FH, 'm1'), P(7.0, FH, FB, 'h'), P(8.3, FB, FA, 'm2', R, .04, .3),
    P(T.kick, foot(M1[1], true), foot(M1[1], true), '', R, 0, .01), P(9.5, foot(M1[1], true), foot(M2[1], false), 'm1'),
    P(11.6, foot(M2[1], false), foot(HK, false), 'm2', R, .04, .5), P(T.shot, foot(HK, false), GOAL, 'h', .25, .12, .35), P(T.goal, GOAL, [GOAL[0], -2.1], '', R, 0, .3)],
];
const kicking = (f, t, who) => BALL[f].some(s => s[7] === who && t >= s[0] - .12 && t < s[0] + .2);
function ballAt(f, t) {
  let pos = [...FA, R];
  for (const [t0, t1, a, b, y0, y1, arc] of BALL[f]) {
    if (t < t0) break;
    const k = Math.min(1, (t - t0) / (t1 - t0)), e = arc > .1 ? k : eio(k);
    pos = [lerp(a[0], b[0], e), lerp(a[1], b[1], e), lerp(y0, y1, k) + arc * Math.sin(Math.PI * k)];
  }
  return pos;
}

export function build() {
  const scene = new THREE.Scene(); scene.background = new THREE.Color('#070912');
  for (let i = 0; i < 40; i++) { const s = glow('#dfe8ff', .05 + h2(i, 3, 1) * .05, 1.2); s.position.set(-6 + h2(i, 1, 1) * 12, -1 + h2(i, 2, 1) * 8, -6); scene.add(s); }
  const stone = mat(stoneTex()); const found = box(3.6, 1.8, 2.6, stone); found.position.set(0, -2.05, -1.1); scene.add(found);
  const slabM = new THREE.MeshStandardMaterial({ color: '#241c18', roughness: .9 }), trimM = new THREE.MeshBasicMaterial({ color: '#d8c28e' });
  for (const y of [-.25, 2.0, 4.25]) { const s = box(3.5, .25, 2.5, slabM); s.position.set(0, y, -1.1); scene.add(s); const tr = box(3.5, .025, .02, trimM); tr.position.set(0, y + .11, .16); scene.add(tr); }
  const lineM = new THREE.MeshBasicMaterial({ color: '#e8e6dc' }), postM = new THREE.MeshStandardMaterial({ color: '#f2f0ea', roughness: .4 });
  const netM = new THREE.MeshBasicMaterial({ color: '#d8dcd8', transparent: true, opacity: .55 });
  const dugM = new THREE.MeshStandardMaterial({ color: '#2a3a58', roughness: .7 }), roofM = new THREE.MeshStandardMaterial({ color: '#1c2638', roughness: .8 });
  const ballMat = new THREE.MeshStandardMaterial({ map: texOf(ballTex()), roughness: .5 });
  const floors = FY.map((y0, f) => {
    const g = new THREE.Group(); g.position.y = y0; scene.add(g);
    const grass = mesh(new THREE.BoxGeometry(3.2, .02, 2.25).translate(0, .01, -1.1), mat(grassTex(3 + f))); g.add(grass);
    const sky = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 2.0), new THREE.MeshBasicMaterial({ map: texOf(skyTex(2 + f)) })); sky.position.set(0, 1.0, -2.2); g.add(sky);
    const sideM = new THREE.MeshStandardMaterial({ color: '#1c2a1c', roughness: 1 });
    for (const x of [-1.65, 1.65]) { const sw = box(.1, 2.0, 2.4, sideM); sw.position.set(x, 0, -1.1); g.add(sw); }
    // the pitch lines: the goal line and the penalty box on the right
    for (const [w, d, x, z] of [[1.05, .025, 1.08, -2.0], [.025, .8, .62, -1.6], [.98, .025, 1.11, -1.2], [.025, .3, -.4, -.4]]) { const l = box(w, .004, d, lineM); l.position.set(x, .02, z); g.add(l); }
    // the goal at the back right (no keeper: their side of the pitch is out of frame): posts, crossbar, the net behind (it bulges on the goal)
    for (const x of [1.0, 1.52]) { const p = box(.04, .7, .04, postM); p.position.set(x, 0, -2.0); g.add(p); }
    const bar = box(.56, .04, .04, postM); bar.position.set(1.26, .68, -2.0); g.add(bar);
    const net = new THREE.Group(); net.position.set(1.26, 0, -2.13); g.add(net);
    for (let i = 0; i <= 5; i++) { const v = box(.008, .66, .008, netM); v.position.set(-.25 + i * .1, 0, 0); net.add(v); }
    for (let j = 0; j <= 6; j++) { const h = box(.52, .008, .008, netM); h.position.set(0, .02 + j * .105, 0); net.add(h); }
    for (const x of [1.0, 1.52]) { const s = box(.008, .008, .13, netM); s.position.set(x, .68, -2.07); g.add(s); }
    // the dugout on the left: back, roof, one side panel, the bench; his bag on the bench, two water bottles
    const back = box(1.05, .9, .05, dugM); back.position.set(-1.05, 0, -2.08); g.add(back);
    const roof = box(1.15, .05, .55, roofM); roof.position.set(-1.05, .9, -1.85); g.add(roof);
    const side = box(.05, .9, .5, dugM); side.position.set(-1.6, 0, -1.85); g.add(side);
    const woodM = mat(woodPlanks(48, 24, { pw: 6, len: 48, seed: 7 + f, nails: false, cols: ['#3a2618', '#523622', '#6a482e', '#82603c'] }));
    const seat = box(.95, .06, .28, woodM); seat.position.set(-1.05, .38, -1.8); g.add(seat);
    for (const x of [-1.45, -.65]) { const l = box(.05, .38, .24, new THREE.MeshStandardMaterial({ color: '#202020' })); l.position.set(x, 0, -1.8); g.add(l); }
    const bag = box(.24, .13, .14, new THREE.MeshStandardMaterial({ color: '#1e2840', roughness: .7 })); bag.position.set(-.62, .44, -1.8); g.add(bag);
    for (const [x, z] of [[-1.42, -1.5], [-1.34, -1.48]]) { const b = new THREE.Mesh(new THREE.CylinderGeometry(.03, .03, .14, 10), new THREE.MeshStandardMaterial({ color: '#5a8ab8', roughness: .4 })); b.position.set(x, .09, z); g.add(b); }
    for (const [x, z] of [[-.2, -1.9], [.3, -1.95]]) { const c = new THREE.Mesh(new THREE.ConeGeometry(.05, .13, 10), new THREE.MeshStandardMaterial({ color: '#c88a40', roughness: .7 })); c.position.set(x, .075, z); g.add(c); }
    const ball = new THREE.Mesh(new THREE.SphereGeometry(R, 14, 12), ballMat); g.add(ball);
    const ballSh = blobFlat(); g.add(ballSh);
    // daylight in front of the players so the sprites are lit
    const sunL = new THREE.PointLight('#fff4e0', 2.8, 4.2, 1.2); sunL.position.set(-.1, 1.6, -.4); g.add(sunL);
    // —— him, his two teammates, the coach ——
    const hero = makePerson({ top: 'red', bottom: 'black', hair: 'hairDark', shoe: 'sneaker' }, {
      phone: { pose: 'phone' }, blink: { pose: 'phone', blink: 1 }, ptalk: { pose: 'phone', mouth: 1 }, look: { pose: 'look' },
      pstill: { pose: 'phone', still: 1 }, put: { pose: 'sitpoint', smile: 1 }, sit: { pose: 'sit', smile: 1 },
      stand: { pose: 'stand', smile: 1 }, call: { pose: 'wave', mouth: 1 }, kick: { pose: 'kick' },
      cheer: { pose: 'wave', smile: 1, mouth: 1 }, cheer2: { pose: 'wave', smile: 1, bob: -1 }, ...WALK,
    });
    const mateLook = (hair, s) => makePerson({ top: 'navy', bottom: 'black', hair, shoe: 'sneaker', ...s }, {
      stand: { pose: 'stand' }, standS: { pose: 'stand', smile: 1 }, kick: { pose: 'kick' }, cheer: { pose: 'wave', smile: 1, mouth: 1 }, cheer2: { pose: 'wave', smile: 1, bob: -1 },
      clap: { pose: 'clap', smile: 1 }, clap2: { pose: 'clap', step: 1, smile: 1 }, ...WALK,
    });
    const m1 = mateLook('hairBrown', {}), m2 = mateLook('hairBlond', { glasses: 0 });
    const coach = makePerson({ top: 'grey', bottom: 'grey', hair: 'hairGrey', beard: 1, shoe: 'sneaker' }, {
      stand: { pose: 'stand' }, talk: { pose: 'talk', mouth: 1 }, talk2: { pose: 'talk' }, call: { pose: 'wave', mouth: 1 }, clap: { pose: 'clap', smile: 1 }, clap2: { pose: 'clap', step: 1, smile: 1 },
    });
    for (const Q of [hero, m1, m2, coach]) { Q.shadow.visible = false; Q.root.scale.setScalar(SC); g.add(Q.root); }
    const phoneL = new THREE.PointLight('#8fc0ff', 1.0, 1.4, 2); g.add(phoneL);
    return { g, net, ball, ballSh, hero, m1, m2, coach, phoneL };
  });
  function blobFlat() { const m = new THREE.Mesh(new THREE.CircleGeometry(.08, 14), new THREE.MeshBasicMaterial({ color: '#0a1408', transparent: true, opacity: .35 })); m.rotation.x = -Math.PI / 2; return m; }
  const hemi = new THREE.HemisphereLight('#b8c8ec', '#22301a', 1.5); scene.add(hemi);
  const fill = new THREE.PointLight('#e8ecf8', 3.2, 20, 1.2); fill.position.set(0, 2.3, 5); scene.add(fill);
  const _v = new THREE.Vector3(), alt = (t, r, k = 0) => Math.floor(t * r + k) % 2;
  const BENCH = [-1.15, 0, -1.68], COACH = [-.35, 0, -1.05], COACH_M = [-.5, 0, -1.0];
  const path = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)];
  const walk = (t, a, b, t0, t1) => { const k = seg(t, t0, t1); return { p: path(a, b, eio(k)), moving: k > 0 && k < 1 }; };
  const run = t => ['w0', 'w1', 'w2', 'w3'][Math.floor(t * 10) % 4];
  const p3 = (xz) => [xz[0], 0, xz[1]];

  function update(t, shot, cam, post, renderer) {
    const u = eio(seg(t, 0, T.end)); cam.position.set(0, 2.17, lerp(13.2, 12.9, u)); cam.lookAt(0, 2.17, -1); cam.fov = 24.0; cam.updateProjectionMatrix();
    const match = t >= T.kick, verdict = t >= T.verdict, scored = t >= T.goal;
    floors.forEach((F, f) => {
      const up = f === 0, Hh = F.hero, M1p = F.m1, M2p = F.m2, C = F.coach;
      // the ball and its shadow
      const b = ballAt(f, t); F.ball.position.set(b[0], b[2], b[1]); F.ball.rotation.z = -b[0] * 14; F.ballSh.position.set(b[0], .022, b[1]);
      // the net bulges when the ball goes in
      const bulge = scored ? Math.sin(Math.PI * seg(t, T.goal, T.goal + .35)) : 0; F.net.position.z = -2.13 - bulge * .06;
      // —— him ——
      let hp = BENCH, hf = t % 2.9 < .1 ? 'blink' : 'phone', hflip = false, lift = 0;
      if (up) {
        if (t >= 6.36 && t < 8.56 && alt(t, 3)) hf = 'ptalk';
        if (verdict) hf = 'look';   // he looks up from the bench
      } else if (!match) {
        if (t >= T.lock && t < 1.9) hf = 'pstill';
        else if (t >= 1.9 && t < 2.5) hf = 'put';
        else if (t >= 2.5 && t < T.go) hf = 'sit';
        else if (t >= T.go) {
          const w = walk(t, BENCH, p3(H), T.go, T.warm); hp = w.p; hf = w.moving ? run(t) : (kicking(f, t, 'h') ? 'kick' : 'stand');
        }
      } else {
        const w = walk(t, [.3, 0, -1.15], p3(HK), 10.4, 11.4); hp = w.p;
        hf = w.moving ? run(t) : (t >= T.pass && t < 12.1 ? 'call' : 'stand');
        if (kicking(f, t, 'h')) hf = 'kick';
        if (scored) hf = alt(t, 3) ? 'cheer' : 'cheer2';
        if (scored) lift = .1 * Math.abs(Math.sin((t - T.goal) * 5.5));   // he jumps for joy
      }
      // —— the teammates ——
      let m1p = p3(A), m1f = 'stand', m1flip = false, m2p = p3(B), m2f = 'stand', m2flip = true;
      if (match) {
        m2p = p3(M2[f]); m2flip = false; m1p = p3(M1[f]); m1flip = !up && t < T.goal;
        if (up && t >= 10.1) { const w = walk(t, p3(M1[0]), p3(DRIB), 10.1, 12.2); m1p = w.p; if (w.moving) m1f = run(t); }
        if (up && t >= 10.6) { const w = walk(t, p3(M2[0]), [.42, 0, -1.85], 10.6, 12.3); m2p = w.p; if (w.moving) m2f = run(t); }
        if (scored) {
          if (up) {   // they celebrate together, far from the bench
            const w = walk(t, [.42, 0, -1.85], [.42, 0, -1.65], T.goal + .1, T.goal + .6); m2p = w.p; m2f = w.moving ? run(t) : (alt(t, 2.6) ? 'clap' : 'clap2');
            m1f = alt(t, 3) ? 'cheer' : 'cheer2'; m1flip = false; m2flip = false;
          } else {   // they run to him, all three arms up
            const hx = HK[0], hz = HK[1];
            const w1 = walk(t, p3(M1[1]), [hx + .46, 0, hz - .08], T.goal + .15, T.goal + 1.0), w2 = walk(t, p3(M2[1]), [hx - .46, 0, hz - .08], T.goal + .15, T.goal + 1.0);
            m1p = w1.p; m2p = w2.p; m1flip = true; m2flip = false;
            m1f = w1.moving ? run(t) : (alt(t, 3) ? 'cheer' : 'cheer2'); m2f = w2.moving ? run(t) : (alt(t, 3, 1) ? 'cheer' : 'cheer2');
          }
        }
      } else if (t % 1.3 > .9) { m1f = 'standS'; }
      if (up && t >= 10.1 && t < T.shot) { const fp = foot([m1p[0], m1p[2]], false); F.ball.position.set(fp[0], R, fp[1]); F.ballSh.position.set(fp[0], .022, fp[1]); }   // he dribbles
      if (kicking(f, t, 'm1')) m1f = 'kick';
      if (kicking(f, t, 'm2')) m2f = 'kick';
      // —— the coach: calls him during the warm-up, whistles at 9, "on the bench" (upstairs), claps at the goal ——
      let cf = 'stand', cflip = true;
      if (t >= T.ask && t < 6.32) cf = alt(t, 3) ? 'call' : 'talk';
      else if (t >= 6.32 && t < T.kick) { cflip = !(up && t > 7.6); cf = 'stand'; }   // upstairs he gives up and turns to the pitch
      else if (match) {
        cflip = false;
        if (t < T.kick + .4) cf = 'talk';   // the whistle
        if (up && t >= 8.8 && t < 11.4) { cflip = true; cf = alt(t, 3) ? 'talk' : 'talk2'; }
        if (scored) cf = alt(t, 2.6) ? 'clap' : 'clap2';
        if (t >= 14.2 && t < 16.9 && alt(t, 3)) cf = 'talk';
      }
      Hh.root.position.set(hp[0], hp[1] + lift, hp[2]); Hh.frame(hf); Hh.face(cam, hflip);
      M1p.root.position.set(...m1p); M1p.frame(m1f); M1p.face(cam, m1flip);
      M2p.root.position.set(...m2p); M2p.frame(m2f); M2p.face(cam, m2flip);
      C.root.position.set(...(match ? COACH_M : COACH)); C.frame(cf); C.face(cam, cflip);
      const lit = ['phone', 'blink', 'ptalk', 'pstill'].includes(hf);
      F.phoneL.intensity = lit ? .9 : 0; if (lit) F.phoneL.position.set(hp[0] + .25, .75, hp[2] + .2);
    });
    post.dof.focus = cam.position.distanceTo(_v.set(0, 2.1, -1.0)); post.dof.aper = 2; post.dof.maxCoc = 3;
    renderer.toneMappingExposure = 1.2; post.bloom.strength = .25; post.bloom.threshold = .9;
  }
  return { scene, update };
}
