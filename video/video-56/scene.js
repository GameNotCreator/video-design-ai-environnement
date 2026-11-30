// "La lettre de motivation": the cut-away house, two identical floors, his bedroom. The master's application is due on
// Friday. Downstairs he locks his phone and writes his cover letter on the laptop all week (his notes pile up on the
// wall), and sends it on Friday (a green tick). Upstairs he scrolls on his bed and types a rushed letter on Friday night
// (two lines on the page). Three weeks later, daylight: his mother comes in from the left; upstairs she leaves him alone
// with the refusal, downstairs she applauds.
import * as THREE from 'three';
import { PX, ramp, hex, h2, fbm, texOf, glow, woodPlanks } from './px.js';
import { mat, mesh, box } from './kit.js';
import { makePerson, walkFrame, WALK } from './people.js';
import { T, phaseAt } from './story.js';
import { seg, eio, lerp } from '/core/lib.js';

const FY = [2.25, 0];   // floor heights: [upstairs, downstairs]
function wallTex(cols, s) { const P = new PX(64, 64), R = ramp(cols, .45); P.fill((x, y) => R(.5 + (fbm(x * .2, y * .2, s) - .5) * .25 + (h2(x, y, s) - .5) * .1, x, y)); return P.done(); }
function blanketTex() { const P = new PX(48, 30), R = ramp(['#1c2236', '#2a3350', '#3c4870', '#56658e'], .45); P.fill((x, y) => R(.5 + .2 * Math.sin(x * .5 + Math.sin(y * .3) * 2) + (h2(x, y, 4) - .5) * .2 + ((x + y) % 8 === 0 ? -.15 : 0), x, y)); return P.done(); }
function stoneTex() { const P = new PX(64, 32), R = ramp(['#1a1816', '#2a2622', '#3a342e', '#4a433a'], .45); P.fill((x, y) => { const row = y >> 3, off = (row % 2) * 6, edge = (y % 8 === 0) || ((x + off) % 12 === 0); return R(edge ? .15 : .5 + (h2(x >> 2, y >> 2, 3) - .5) * .4, x, y); }); return P.done(); }
function noteTex(s) { const P = new PX(17, 17); P.fill((x, y) => (x === 0 || x === 16 || y === 0 || y === 16) ? [190, 180, 140] : [236, 226, 180]); for (let y = 4; y < 14; y += 3) for (let x = 3; x < 14; x++) if (h2(x, y, s) > .3) P.set(x, y, [40, 46, 80]); if (s % 2) for (let k = 0; k < 6; k++) P.set(4 + k, 12 - k, [60, 90, 150]); return P.done(); }
function pageTex(state) {   // the letter on screen: full (he writes), thin (two rushed lines), then a green tick (sent)
  const P = new PX(68, 44); P.fill((x, y) => y < 6 ? [44, 62, 110] : [238, 236, 230]);
  for (let x = 4; x < 30; x++) { P.set(x, 2, [220, 226, 240]); P.set(x, 3, [220, 226, 240]); }
  if (state === 'write' || state === 'thin') { const n = state === 'write' ? 10 : 2; for (let k = 0; k < n; k++) { const y = 10 + k * 3, len = 20 + Math.floor(h2(k, 2, 7) * 36); for (let x = 5; x < 5 + len; x++) if (h2(x, y, k) > .18) P.set(x, y, [70, 76, 96]); } }
  else { for (let x = 0; x < 68; x++) for (let y = 6; y < 44; y++) P.set(x, y, [214, 240, 220]);
    const pts = [[22, 24], [23, 25], [24, 26], [25, 27], [26, 28], [27, 27], [28, 26], [29, 25], [30, 24], [31, 23], [32, 22], [33, 21], [34, 20], [35, 19], [36, 18], [37, 17], [38, 16]];
    for (const [x, y] of pts) for (let dx = 0; dx < 3; dx++) for (let dy = 0; dy < 3; dy++) P.set(x + dx, y + dy, [40, 150, 80]); }
  return P.done();
}

export function build() {
  const scene = new THREE.Scene(); scene.background = new THREE.Color('#070912');
  for (let i = 0; i < 40; i++) { const s = glow('#dfe8ff', .05 + h2(i, 3, 1) * .05, 1.2); s.position.set(-6 + h2(i, 1, 1) * 12, -1 + h2(i, 2, 1) * 8, -6); scene.add(s); }
  const stone = mat(stoneTex()); const found = box(3.6, 1.8, 2.6, stone); found.position.set(0, -2.05, -1.1); scene.add(found);
  const slabM = new THREE.MeshStandardMaterial({ color: '#241c18', roughness: .9 }), trimM = new THREE.MeshBasicMaterial({ color: '#d8c28e' });
  for (const y of [-.25, 2.0, 4.25]) { const s = box(3.5, .25, 2.5, slabM); s.position.set(0, y, -1.1); scene.add(s); const tr = box(3.5, .025, .02, trimM); tr.position.set(0, y + .11, .16); scene.add(tr); }
  const floors = FY.map((y0, f) => {
    const g = new THREE.Group(); g.position.y = y0; scene.add(g);
    const wood = mesh(new THREE.BoxGeometry(3.2, .02, 2.25).translate(0, .01, -1.1), mat(woodPlanks(96, 64, { pw: 6, len: 48, seed: 3 + f, cols: ['#1a120e', '#2c1e16', '#43301f', '#5a4128', '#6e5032'] }))); g.add(wood);
    // —— his bedroom ——
    const wM = mat(wallTex(['#1c2030', '#262c40', '#323a52', '#3e4862'], 2 + f));
    const back = box(3.2, 2.0, .1, wM); back.position.set(0, 0, -2.25); g.add(back);
    for (const x of [-1.65, 1.65]) { const sw = box(.1, 2.0, 2.4, wM); sw.position.set(x, 0, -1.1); g.add(sw); }
    const woodM = mat(woodPlanks(48, 48, { pw: 48, len: 96, seed: 6 + f, nails: false, cols: ['#1e140e', '#33231a', '#4a3424', '#5e4430'] }));
    const bf = box(.95, .3, 1.9, woodM); bf.position.set(-1.05, 0, -1.2); g.add(bf);
    const mt = box(.92, .14, 1.86, mat(blanketTex())); mt.position.set(-1.05, .3, -1.2); g.add(mt);
    const pil = box(.7, .1, .35, new THREE.MeshStandardMaterial({ color: '#b8b4c4', roughness: 1 })); pil.position.set(-1.05, .44, -1.95); g.add(pil);
    const win = new THREE.Mesh(new THREE.PlaneGeometry(.8, .6), new THREE.MeshBasicMaterial({ color: '#0a1028' })); win.position.set(-.1, 1.32, -2.19); g.add(win);
    const frM = new THREE.MeshStandardMaterial({ color: '#2a2018', roughness: .9 });
    for (const [w, h, x, y] of [[.88, .05, -.1, 1.63], [.88, .05, -.1, 1.02], [.05, .66, -.52, 1.32], [.05, .66, .32, 1.32], [.03, .6, -.1, 1.32]]) { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, .05), frM); b.position.set(x, y, -2.18); g.add(b); }
    const moon = glow('#c8d8ff', .25, 1.0); moon.position.set(.1, 1.5, -2.18); g.add(moon);
    const desk = box(1.05, .05, .62, woodM); desk.position.set(1.05, .72, -1.05); g.add(desk);
    for (const [x, z] of [[.6, -1.3], [1.5, -1.3], [.6, -.8], [1.5, -.8]]) { const l = box(.05, .72, .05, woodM); l.position.set(x, 0, z); g.add(l); }
    const chair = box(.4, .05, .4, woodM); chair.position.set(.22, .42, -1.02); g.add(chair);
    for (const [x, z] of [[.05, -1.19], [.39, -1.19], [.05, -.85], [.39, -.85]]) { const l = box(.04, .42, .04, woodM); l.position.set(x, 0, z); g.add(l); }
    const lampB = box(.06, .32, .06, new THREE.MeshStandardMaterial({ color: '#202028' })); lampB.position.set(1.42, .745, -1.25); g.add(lampB);
    const lampG = glow('#ffc070', .3, 1.0); lampG.position.set(1.36, 1.1, -1.2); g.add(lampG);
    // his notes above the desk (downstairs they pile up day after day)
    const cards = Array.from({ length: 6 }, (_, i) => { const p = new THREE.Mesh(new THREE.PlaneGeometry(.17, .17), new THREE.MeshStandardMaterial({ map: texOf(noteTex(i + 3 * f)), roughness: .95 })); p.position.set(.62 + (i % 3) * .26, 1.6 - Math.floor(i / 3) * .22 + (h2(i, 2, 4) - .5) * .04, -2.185); p.rotation.z = (h2(i, 5, 2) - .5) * .16; p.visible = i === 0; g.add(p); return p; });
    // the laptop: the cover letter on its screen
    const lapM = new THREE.MeshStandardMaterial({ color: '#2a2c34', roughness: .5, metalness: .3 });
    const lapBase = box(.34, .02, .24, lapM); lapBase.position.set(1.05, .745, -1.05); g.add(lapBase);
    const pages = { write: new THREE.MeshBasicMaterial({ map: texOf(pageTex('write')) }), thin: new THREE.MeshBasicMaterial({ map: texOf(pageTex('thin')) }), sent: new THREE.MeshBasicMaterial({ map: texOf(pageTex('sent')) }) };
    const lid = new THREE.Mesh(new THREE.PlaneGeometry(.34, .22), pages.write); lid.position.set(1.05, .87, -1.17); lid.rotation.x = -.18; lid.visible = false; g.add(lid);
    const lidBack = box(.34, .015, .24, lapM); lidBack.position.set(1.05, .767, -1.05); g.add(lidBack);
    const screenL = new THREE.PointLight('#9fc8ff', 0, 1.6, 2); screenL.position.set(1.0, .95, -.9); g.add(screenL);
    const facedown = box(.08, .015, .15, new THREE.MeshStandardMaterial({ color: '#16161c', roughness: .4 })); facedown.position.set(.68, .745, -.85); facedown.visible = false; g.add(facedown);
    // the reply: an open envelope on the desk
    const env = box(.18, .01, .12, new THREE.MeshStandardMaterial({ color: '#efe9dc', roughness: .8 })); env.position.set(.78, .745, -.92); env.rotation.y = .2; env.visible = false; g.add(env);
    const lampL = new THREE.PointLight('#ffcf90', 2.2, 2.6, 1.5); lampL.position.set(1.2, 1.2, -.9); g.add(lampL);
    const moonL = new THREE.PointLight('#8aa0e0', .8, 3, 1.5); moonL.position.set(-.1, 1.3, -1.6); g.add(moonL);
    const sunL = new THREE.PointLight('#e0eaff', 0, 3.2, 1.3); sunL.position.set(-.1, 1.4, -1.6); g.add(sunL);
    const faceL = new THREE.PointLight('#ffe6c8', 0, 2.6, 1.3); faceL.position.set(-.05, 1.35, -.3); g.add(faceL);   // in front of them, daytime
    // —— him, his mother ——
    const hero = makePerson({ top: 'red', bottom: 'grey', hair: 'hairDark', shoe: 'sneaker' }, {
      phone: { pose: 'phone' }, blink: { pose: 'phone', blink: 1 }, laugh: { pose: 'sitlaugh' }, tired: { pose: 'phone', blink: 1, bob: 1 },
      write: { pose: 'write' }, write2: { pose: 'write', blink: 1 }, panic: { pose: 'write', bob: 1 }, panic2: { pose: 'write', mouth: 1 },
      sit: { pose: 'sit', smile: 1 }, stuck: { pose: 'sit', blink: 1, bob: 1 }, stuck2: { pose: 'sittalk', mouth: 1 },
      stand: { pose: 'stand', smile: 1 }, yell: { pose: 'talk', mouth: 1, smile: 1 },
    });
    const mum = makePerson({ top: 'green', bottom: 'beige', dress: 1, hair: 'hairBrown', hairStyle: 'bun', shoe: 'shoe' }, {
      stand: { pose: 'stand', smile: 1 }, talk: { pose: 'talk', mouth: 1, smile: 1 }, sad: { pose: 'stand', blink: 1 }, clap: { pose: 'clap', smile: 1 }, ...WALK,
    });
    for (const P of [hero, mum]) { P.shadow.visible = false; g.add(P.root); }
    const phoneL = new THREE.PointLight('#8fc0ff', 1.0, 1.4, 2); g.add(phoneL);
    return { g, win, moon, cards, lid, pages, screenL, facedown, env, lampL, lampG, moonL, sunL, faceL, hero, mum, phoneL };
  });
  scene.add(new THREE.HemisphereLight('#7080b0', '#1c1418', 1.3));
  const fill = new THREE.PointLight('#c0c8e8', 3.0, 20, 1.2); fill.position.set(0, 2.3, 5); scene.add(fill);
  const _v = new THREE.Vector3(), alt = (t, r, k = 0) => Math.floor(t * r + k) % 2;

  function update(t, shot, cam, post, renderer) {
    const u = eio(seg(t, 0, T.end)); cam.position.set(0, 2.17, lerp(13.2, 12.9, u)); cam.lookAt(0, 2.17, -1); cam.fov = 24.0; cam.updateProjectionMatrix();
    const ph = phaseAt(t), day = ph >= 4;
    floors.forEach((F, f) => {
      const up = f === 0, H = F.hero, M = F.mum;
      const nCards = up ? 1 : (t < T.work ? 1 : [1, 3, 5, 6, 6, 6][ph]);
      F.cards.forEach((c, i) => { c.visible = i < nCards; });
      F.lid.visible = false; F.screenL.intensity = 0; F.env.visible = day;
      F.win.material.color.set(day ? '#8fb4dc' : '#0a1028'); F.moon.visible = !day; F.moonL.intensity = day ? 0 : .8; F.sunL.intensity = day ? 2.0 : 0; F.faceL.intensity = day ? 2.2 : 0;
      F.lampL.intensity = day ? 1.2 : 2.2; F.lampG.visible = !day;
      let pos = [.22, .02, -1.0], fr = t % 2.9 < .1 ? 'blink' : 'phone';
      // his mother: in from the left three weeks later; upstairs she leaves him alone at the verdict
      // path: along the foot of the bed (z -.15), then one step back beside his chair (z -.7)
      const path = (kx, kz) => [lerp(-1.95, -.38, kx), 0, lerp(-.15, -.7, kz)];
      let mv = t >= T.mum, mp = path(1, 1), mf = 'stand', mflip = false, mwalk = false;
      const kx = seg(t, T.mum, T.mum + .7), kz = seg(t, T.mum + .7, T.mum + .95); if (kz < 1) { mp = path(kx, kz); mwalk = true; }
      if (up) {
        F.facedown.visible = false;
        if (ph === 1) pos = [-.7, .02, -.95];
        else if (ph === 2) { pos = [-.7, .02, -.95]; fr = 'laugh'; }
        else if (ph === 3) { F.lid.visible = true; F.lid.material = F.pages.thin; F.screenL.intensity = 1.4; fr = alt(t, 6) ? 'panic' : 'panic2'; }
        else if (ph >= 4) {
          fr = t < T.reply ? 'sit' : (t < 13.9 && alt(t, 3) ? 'stuck2' : 'stuck');
          mf = t >= 8.2 && t < 11.0 ? (alt(t, 3) ? 'talk' : 'stand') : 'sad';
          const oz = seg(t, T.leave, T.leave + .25), ox = seg(t, T.leave + .25, T.leave + 1.2);
          if (oz > 0) { mp = path(1 - ox, 1 - oz); mflip = true; mwalk = true; mv = ox < 1; }
        }
      } else {
        F.facedown.visible = t >= T.down;
        if (t >= T.down && t < T.work) fr = 'sit';
        else if (t >= T.work && ph <= 3) {
          F.lid.visible = true; F.screenL.intensity = 1.2;
          const sent = t >= T.sent; F.lid.material = sent ? F.pages.sent : F.pages.write;
          fr = sent ? 'sit' : (alt(t, 2.5) ? 'write2' : 'write');
        } else if (ph === 4) { fr = 'sit'; mf = t >= 8.2 && t < 11.0 ? (alt(t, 3) ? 'talk' : 'stand') : 'stand'; }
        else if (ph >= 5) { fr = t >= 14.2 && t < 16.9 && alt(t, 3) ? 'yell' : 'stand'; mf = 'clap'; }
      }
      H.root.position.set(...pos); H.frame(fr); H.face(cam, false);
      M.root.visible = mv; M.root.position.set(...mp); M.frame(mwalk ? walkFrame(t) : mf); M.face(cam, mflip);
      const lit = ['phone', 'blink', 'laugh', 'tired'].includes(fr);
      F.phoneL.intensity = lit ? 1.0 : 0; if (lit) F.phoneL.position.copy(H.local(25, 18)).add(_v.set(.2, .05, .2));
    });
    post.dof.focus = cam.position.distanceTo(_v.set(0, 2.1, -1.0)); post.dof.aper = 2; post.dof.maxCoc = 3;
    renderer.toneMappingExposure = 1.25; post.bloom.strength = .3; post.bloom.threshold = .88;
  }
  return { scene, update };
}
