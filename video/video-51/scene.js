// "La course": the cut-away house, two identical floors, both open onto the same park at 5 p.m. Three months before his
// first 10K. Upstairs he sits on the bench in his running clothes and scrolls, month after month; downstairs he locks his
// phone and runs laps along the path, then stretches the day before. Race day: a finish arch over the path, his two
// friends waiting beside it. Upstairs nobody comes; downstairs he runs in and crosses the line.
import * as THREE from 'three';
import { PX, ramp, hex, h2, fbm, texOf, glow, woodPlanks } from './px.js';
import { mat, mesh, box } from './kit.js';
import { makePerson, walkFrame, WALK } from './people.js';
import { T, phaseAt } from './story.js';
import { seg, eio, lerp } from '/core/lib.js';

const FY = [2.25, 0];   // floor heights: [upstairs, downstairs]
function stoneTex() { const P = new PX(64, 32), R = ramp(['#1a1816', '#2a2622', '#3a342e', '#4a433a'], .45); P.fill((x, y) => { const row = y >> 3, off = (row % 2) * 6, edge = (y % 8 === 0) || ((x + off) % 12 === 0); return R(edge ? .15 : .5 + (h2(x >> 2, y >> 2, 3) - .5) * .4, x, y); }); return P.done(); }
function skyTex(s) {   // late-afternoon sky over a row of trees
  const P = new PX(64, 64), sky = ramp(['#f0b070', '#e8c090', '#a8c0d8', '#7898c0'], .4), tr = ramp(['#14261a', '#1e3826', '#2c4a30', '#3c5e3a'], .45);
  P.fill((x, y) => { const top = 34 + Math.round(Math.sin(x * .35 + s) * 3 + Math.sin(x * .9) * 2 + (h2(x >> 2, 1, s) - .5) * 4); return y > top ? tr(.5 + (fbm(x * .3, y * .3, s) - .5) * .5, x, y) : sky(1 - y / 40, x, y); });
  return P.done();
}
function grassTex(s) { const P = new PX(96, 64), R = ramp(['#1e3016', '#2a4220', '#3a542a', '#4c6834'], .45); P.fill((x, y) => { const path = y > 22 && y < 40; return path ? [150 + (h2(x, y, s) * 20 | 0), 130 + (h2(y, x, s) * 18 | 0), 100] : R(.5 + (h2(x, y, s) - .5) * .5, x, y); }); return P.done(); }
function checkTex() { const P = new PX(32, 4); P.fill((x, y) => ((x >> 1) + (y >> 1)) % 2 ? [24, 24, 28] : [240, 236, 226]); return P.done(); }

export function build() {
  const scene = new THREE.Scene(); scene.background = new THREE.Color('#070912');
  for (let i = 0; i < 40; i++) { const s = glow('#dfe8ff', .05 + h2(i, 3, 1) * .05, 1.2); s.position.set(-6 + h2(i, 1, 1) * 12, -1 + h2(i, 2, 1) * 8, -6); scene.add(s); }
  const stone = mat(stoneTex()); const found = box(3.6, 1.8, 2.6, stone); found.position.set(0, -2.05, -1.1); scene.add(found);
  const slabM = new THREE.MeshStandardMaterial({ color: '#241c18', roughness: .9 }), trimM = new THREE.MeshBasicMaterial({ color: '#d8c28e' });
  for (const y of [-.25, 2.0, 4.25]) { const s = box(3.5, .25, 2.5, slabM); s.position.set(0, y, -1.1); scene.add(s); const tr = box(3.5, .025, .02, trimM); tr.position.set(0, y + .11, .16); scene.add(tr); }
  const check = texOf(checkTex()); check.wrapS = THREE.RepeatWrapping;
  const floors = FY.map((y0, f) => {
    const g = new THREE.Group(); g.position.y = y0; scene.add(g);
    const ground = mesh(new THREE.BoxGeometry(3.2, .02, 2.25).translate(0, .01, -1.1), mat(grassTex(3 + f))); g.add(ground);
    const skyM = new THREE.MeshBasicMaterial({ map: texOf(skyTex(2 + f)) });
    const sky = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 2.0), skyM); sky.position.set(0, 1.0, -2.2); g.add(sky);
    const sideM = new THREE.MeshStandardMaterial({ color: '#1c2a1c', roughness: 1 });
    for (const x of [-1.65, 1.65]) { const sw = box(.1, 2.0, 2.4, sideM); sw.position.set(x, 0, -1.1); g.add(sw); }
    // the bench, a lamp post
    const woodM = mat(woodPlanks(48, 24, { pw: 6, len: 48, seed: 7 + f, nails: false, cols: ['#3a2618', '#523622', '#6a482e', '#82603c'] }));
    const seat = box(1.0, .06, .32, woodM); seat.position.set(-1.0, .4, -1.65); g.add(seat);
    const backr = box(1.0, .28, .05, woodM); backr.position.set(-1.0, .5, -1.82); g.add(backr);
    for (const x of [-1.42, -.58]) { const l = box(.05, .4, .28, new THREE.MeshStandardMaterial({ color: '#202020' })); l.position.set(x, 0, -1.65); g.add(l); }
    const post = box(.05, 1.6, .05, new THREE.MeshStandardMaterial({ color: '#1a1a1e' })); post.position.set(1.35, 0, -1.9); g.add(post);
    const lampG = glow('#ffd8a0', .25, 1.0); lampG.position.set(1.35, 1.62, -1.9); g.add(lampG);
    const facedown = box(.08, .015, .15, new THREE.MeshStandardMaterial({ color: '#16161c', roughness: .4 })); facedown.position.set(-.7, .435, -1.62); facedown.visible = false; g.add(facedown);
    const bottle = new THREE.Mesh(new THREE.CylinderGeometry(.035, .035, .16, 10), new THREE.MeshStandardMaterial({ color: '#4a8ac0', roughness: .4 })); bottle.position.set(-1.35, .51, -1.62); g.add(bottle);
    // race day: the finish arch with its checkered banner, a few cones
    const arch = new THREE.Group(); arch.visible = false; g.add(arch);
    const pM = new THREE.MeshStandardMaterial({ color: '#d8b04a', roughness: .6 });
    for (const x of [-.7, .5]) { const p = box(.08, 1.75, .08, pM); p.position.set(x, 0, -1.3); arch.add(p); }
    const ban = new THREE.Mesh(new THREE.PlaneGeometry(1.28, .22), new THREE.MeshBasicMaterial({ map: check })); ban.position.set(-.1, 1.65, -1.28); arch.add(ban);
    const tape = box(1.2, .02, .01, new THREE.MeshBasicMaterial({ color: '#f0ece2' })); tape.position.set(-.1, .95, -1.28); arch.add(tape);
    for (const x of [-1.15, .75]) { const c = new THREE.Mesh(new THREE.ConeGeometry(.07, .2, 10), new THREE.MeshStandardMaterial({ color: '#e8a040' })); c.position.set(x, .1, -.85); arch.add(c); }
    const parkL = new THREE.PointLight('#fff0d8', 2.6, 3.8, 1.2); parkL.position.set(-.1, 1.6, -.4); g.add(parkL);
    // —— him, his two friends ——
    const hero = makePerson({ top: 'red', bottom: 'grey', hair: 'hairDark', shoe: 'sneaker' }, {
      phone: { pose: 'phone' }, blink: { pose: 'phone', blink: 1 }, laugh: { pose: 'sitlaugh' }, sit: { pose: 'sit' }, stand: { pose: 'stand' },
      stretch: { pose: 'kneel' }, joy: { pose: 'wave', smile: 1, mouth: 1 }, joy2: { pose: 'wave', smile: 1, bob: -1 }, ...WALK,
    });
    const f1 = makePerson({ top: 'green', bottom: 'jean', hair: 'hairBrown', shoe: 'sneaker' }, {
      stand: { pose: 'stand' }, talk: { pose: 'talk', mouth: 1 }, talk2: { pose: 'talk' }, sad: { pose: 'stand', blink: 1 }, clap: { pose: 'clap', smile: 1 }, look: { pose: 'stand', blink: 1 },
    });
    const f2 = makePerson({ top: 'mustard', bottom: 'beige', hair: 'hairBlond', hairStyle: 'long', shoe: 'sneaker' }, {
      stand: { pose: 'stand' }, talk: { pose: 'talk', mouth: 1 }, talk2: { pose: 'talk' }, sad: { pose: 'stand', blink: 1 }, clap: { pose: 'clap', smile: 1 },
      cheer: { pose: 'wave', smile: 1, mouth: 1 },
    });
    for (const P of [hero, f1, f2]) { P.shadow.visible = false; g.add(P.root); }
    const phoneL = new THREE.PointLight('#8fc0ff', 1.0, 1.4, 2); g.add(phoneL);
    return { g, sky, arch, facedown, lampG, parkL, hero, f1, f2, phoneL };
  });
  scene.add(new THREE.HemisphereLight('#90a0c8', '#1c1418', 1.4));
  const fill = new THREE.PointLight('#c0c8e8', 3.0, 20, 1.2); fill.position.set(0, 2.3, 5); scene.add(fill);
  const _v = new THREE.Vector3(), alt = (t, r, k = 0) => Math.floor(t * r + k) % 2;
  const lap = (t, t0, v) => { const L = 3.6, u = ((t - t0) * v) % L; return -1.8 + u; };   // x along the path, wrapping

  function update(t, shot, cam, post, renderer) {
    const u = eio(seg(t, 0, T.end)); cam.position.set(0, 2.17, lerp(13.2, 12.9, u)); cam.lookAt(0, 2.17, -1); cam.fov = 24.0; cam.updateProjectionMatrix();
    const ph = phaseAt(t), race = ph >= 4, verdict = ph >= 5;
    floors.forEach((F, f) => {
      const up = f === 0, H = F.hero, A = F.f1, B = F.f2;
      F.arch.visible = race; A.root.visible = B.root.visible = race; F.lampG.visible = ph === 3;
      F.sky.material.color.set(ph === 3 ? '#9a88a8' : '#ffffff');
      F.facedown.visible = !up && !race && t >= T.down;
      let hp = [-1.0, .02, -1.55], hf = t % 2.9 < .1 ? 'blink' : 'phone', hv = true, flip = false;
      if (!race) {
        if (up) { if (ph === 2) hf = 'laugh'; }
        else if (t >= T.run && ph < 3) { hp = [lap(t, T.run, ph === 2 ? 1.6 : 1.3), 0, -1.0]; hf = ['w0', 'w1', 'w2', 'w3'][Math.floor(t * 11) % 4]; }
        else if (t >= T.down && ph < 3) { hf = 'stand'; hp = [-1.0, 0, -1.4]; }
        else if (ph === 3) { hf = 'stretch'; hp = [-.3, 0, -1.1]; }
      } else {
        A.root.position.set(.9, 0, -1.0); B.root.position.set(1.22, 0, -1.45); A.face(cam, true); B.face(cam, true);
        if (up) {
          hv = false;
          if (!verdict) { A.frame(t >= 8.2 && t < 11.0 ? (alt(t, 3) ? 'talk' : 'talk2') : 'look'); B.frame(t >= 11.1 && t < 13.9 ? (alt(t, 3) ? 'talk' : 'talk2') : 'stand'); }
          else { A.frame('sad'); B.frame('sad'); }
        } else {
          if (t < T.sprint) { hv = false; A.frame('look'); B.frame('stand'); }
          else if (t < T.verdict + .5) { const k = seg(t, T.sprint, T.verdict + .5); hp = [lerp(-1.8, .3, k), 0, -1.0]; hf = ['w0', 'w1', 'w2', 'w3'][Math.floor(t * 11) % 4]; A.frame('clap'); B.frame('cheer'); }
          else { hp = [.3, 0, -1.0]; hf = alt(t, 3) ? 'joy' : 'joy2'; A.frame('clap'); B.frame(t >= 14.2 && t < 16.9 && alt(t, 3) ? 'cheer' : 'clap'); }
        }
      }
      H.root.visible = hv; H.root.position.set(...hp); H.frame(hf); H.face(cam, flip);
      const lit = hv && ['phone', 'blink', 'laugh'].includes(hf);
      F.phoneL.intensity = lit ? 1.0 : 0; if (lit) F.phoneL.position.copy(H.local(25, 18)).add(_v.set(.2, .05, .2));
    });
    post.dof.focus = cam.position.distanceTo(_v.set(0, 2.1, -1.0)); post.dof.aper = 2; post.dof.maxCoc = 3;
    renderer.toneMappingExposure = 1.2; post.bloom.strength = .3; post.bloom.threshold = .88;
  }
  return { scene, update };
}
