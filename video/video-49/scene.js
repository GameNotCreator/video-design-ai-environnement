// "Le concours": the cut-away house, two identical floors. Three months before his entrance exam. Upstairs he scrolls at
// his desk, then on his bed, month after month, and opens his books the night before; downstairs he locks his phone and
// studies, the books pile up on the desk and the notes on the wall, and he sleeps the night before. Results day: both
// floors become the same corridor in front of the results board, his friend beside him.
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
function sketchTex() {   // the idea: a phone drawn in pen on a cream note, three cards on its screen
  const P = new PX(17, 17); P.fill((x, y) => (x === 0 || x === 16 || y === 0 || y === 16) ? [190, 180, 140] : [236, 226, 180]);
  for (let y = 3; y < 15; y++) { P.set(5, y, [40, 46, 80]); P.set(11, y, [40, 46, 80]); } for (let x = 5; x < 12; x++) { P.set(x, 3, [40, 46, 80]); P.set(x, 14, [40, 46, 80]); }
  for (const y of [5, 8, 11]) for (let x = 7; x < 10; x++) P.set(x, y, [60, 90, 150]);
  return P.done();
}
function noteTex(s) { const P = new PX(17, 17); P.fill((x, y) => (x === 0 || x === 16 || y === 0 || y === 16) ? [190, 180, 140] : [236, 226, 180]); for (let y = 4; y < 14; y += 3) for (let x = 3; x < 14; x++) if (h2(x, y, s) > .3) P.set(x, y, [40, 46, 80]); if (s % 2) for (let k = 0; k < 6; k++) P.set(4 + k, 12 - k, [60, 90, 150]); return P.done(); }
function codeTex() { const P = new PX(34, 22); P.fill(() => [16, 20, 30]); for (let y = 2; y < 21; y += 2) { const ind = (y % 6 === 0 ? 4 : 2) + Math.floor(h2(1, y, 3) * 3), len = 6 + Math.floor(h2(y, 2, 5) * 18); for (let x = ind; x < Math.min(32, ind + len); x++) P.set(x, y, h2(x >> 2, y, 7) > .55 ? [120, 200, 180] : [150, 170, 220]); } return P.done(); }
function appTex() {   // the lecture slide: a title bar, a curve on axes, three bullet lines
  const P = new PX(64, 36); P.fill(() => [236, 234, 226]);
  for (let x = 4; x < 40; x++) { P.set(x, 4, [40, 50, 90]); P.set(x, 5, [40, 50, 90]); }
  for (let y = 10; y < 32; y++) P.set(6, y, [60, 60, 70]); for (let x = 6; x < 34; x++) P.set(x, 31, [60, 60, 70]);
  for (let x = 7; x < 33; x++) { const y = Math.round(30 - 18 / (1 + Math.exp(-(x - 19) / 3))); P.set(x, y, [60, 100, 170]); P.set(x, y + 1, [60, 100, 170]); }
  for (const y of [12, 18, 24]) { P.set(40, y, [40, 50, 90]); for (let x = 43; x < 43 + 8 + (y % 5) * 2; x++) P.set(x, y, [90, 96, 110]); }
  return P.done();
}
function listTex() { const P = new PX(30, 38); P.fill((x, y) => (x < 1 || x > 28 || y < 1 || y > 36) ? [200, 192, 170] : [240, 236, 224]); for (let x = 7; x < 23; x++) { P.set(x, 4, [40, 50, 90]); P.set(x, 5, [40, 50, 90]); } for (let k = 0; k < 8; k++) { const y = 10 + k * 3, len = 8 + Math.floor(h2(k, 4, 2) * 12); for (let x = 4; x < 4 + len; x++) if (h2(x, y, k) > .2) P.set(x, y, [70, 76, 96]); } return P.done(); }
function bannerTex() { const P = new PX(48, 6); P.fill((x, y) => (y === 0 || y === 5) ? [150, 120, 60] : [32, 36, 60]); for (let x = 6; x < 42; x++) if (x % 3 && h2(x, 1, 3) > .2) { P.set(x, 2, [216, 190, 130]); P.set(x, 3, [216, 190, 130]); } return P.done(); }

export function build() {
  const scene = new THREE.Scene(); scene.background = new THREE.Color('#070912');
  for (let i = 0; i < 40; i++) { const s = glow('#dfe8ff', .05 + h2(i, 3, 1) * .05, 1.2); s.position.set(-6 + h2(i, 1, 1) * 12, -1 + h2(i, 2, 1) * 8, -6); scene.add(s); }
  const stone = mat(stoneTex()); const found = box(3.6, 1.8, 2.6, stone); found.position.set(0, -2.05, -1.1); scene.add(found);
  const slabM = new THREE.MeshStandardMaterial({ color: '#241c18', roughness: .9 }), trimM = new THREE.MeshBasicMaterial({ color: '#d8c28e' });
  for (const y of [-.25, 2.0, 4.25]) { const s = box(3.5, .25, 2.5, slabM); s.position.set(0, y, -1.1); scene.add(s); const tr = box(3.5, .025, .02, trimM); tr.position.set(0, y + .11, .16); scene.add(tr); }
  const sketch = texOf(sketchTex()), app = texOf(appTex()), code = texOf(codeTex()), banner = texOf(bannerTex());
  const floors = FY.map((y0, f) => {
    const g = new THREE.Group(); g.position.y = y0; scene.add(g);
    const wood = mesh(new THREE.BoxGeometry(3.2, .02, 2.25).translate(0, .01, -1.1), mat(woodPlanks(96, 64, { pw: 6, len: 48, seed: 3 + f, cols: ['#1a120e', '#2c1e16', '#43301f', '#5a4128', '#6e5032'] }))); g.add(wood);
    // —— his bedroom (the year of the project) ——
    const bed = new THREE.Group(); g.add(bed);
    const wM = mat(wallTex(['#1c2030', '#262c40', '#323a52', '#3e4862'], 2 + f));
    const back = box(3.2, 2.0, .1, wM); back.position.set(0, 0, -2.25); bed.add(back);
    for (const x of [-1.65, 1.65]) { const sw = box(.1, 2.0, 2.4, wM); sw.position.set(x, 0, -1.1); bed.add(sw); }
    const woodM = mat(woodPlanks(48, 48, { pw: 48, len: 96, seed: 6 + f, nails: false, cols: ['#1e140e', '#33231a', '#4a3424', '#5e4430'] }));
    const bf = box(.95, .3, 1.9, woodM); bf.position.set(-1.05, 0, -1.2); bed.add(bf);
    const mt = box(.92, .14, 1.86, mat(blanketTex())); mt.position.set(-1.05, .3, -1.2); bed.add(mt);
    const pil = box(.7, .1, .35, new THREE.MeshStandardMaterial({ color: '#b8b4c4', roughness: 1 })); pil.position.set(-1.05, .44, -1.95); bed.add(pil);
    const lump = new THREE.Group(); lump.add(new THREE.Mesh(new THREE.CapsuleGeometry(.2, 1.0, 4, 8).rotateX(Math.PI / 2), mat(blanketTex()))); lump.children[0].position.set(0, .56, -1.0);
    const hair = new THREE.Mesh(new THREE.SphereGeometry(.12, 10, 8), new THREE.MeshStandardMaterial({ color: '#1f1619', roughness: .9 })); hair.position.set(0, .58, -1.85); lump.add(hair); lump.position.x = -1.05; bed.add(lump);
    const win = new THREE.Mesh(new THREE.PlaneGeometry(.8, .6), new THREE.MeshBasicMaterial({ color: '#0a1028' })); win.position.set(-.1, 1.32, -2.19); bed.add(win);
    const frM = new THREE.MeshStandardMaterial({ color: '#2a2018', roughness: .9 });
    for (const [w, h, x, y] of [[.88, .05, -.1, 1.63], [.88, .05, -.1, 1.02], [.05, .66, -.52, 1.32], [.05, .66, .32, 1.32], [.03, .6, -.1, 1.32]]) { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, .05), frM); b.position.set(x, y, -2.18); bed.add(b); }
    const moon = glow('#c8d8ff', .25, 1.0); moon.position.set(.1, 1.5, -2.18); bed.add(moon);
    const desk = box(1.05, .05, .62, woodM); desk.position.set(1.05, .72, -1.05); bed.add(desk);
    for (const [x, z] of [[.6, -1.3], [1.5, -1.3], [.6, -.8], [1.5, -.8]]) { const l = box(.05, .72, .05, woodM); l.position.set(x, 0, z); bed.add(l); }
    const chair = box(.4, .05, .4, woodM); chair.position.set(.22, .42, -1.02); bed.add(chair);
    for (const [x, z] of [[.05, -1.19], [.39, -1.19], [.05, -.85], [.39, -.85]]) { const l = box(.04, .42, .04, woodM); l.position.set(x, 0, z); bed.add(l); }
    const lampB = box(.06, .32, .06, new THREE.MeshStandardMaterial({ color: '#202028' })); lampB.position.set(1.42, .745, -1.25); bed.add(lampB);
    const lampG = glow('#ffc070', .3, 1.0); lampG.position.set(1.36, 1.1, -1.2); bed.add(lampG);
    // his notes above the desk: one upstairs; downstairs they pile up month after month
    const cards = Array.from({ length: 6 }, (_, i) => { const p = new THREE.Mesh(new THREE.PlaneGeometry(.17, .17), new THREE.MeshStandardMaterial({ map: texOf(noteTex(i + 3 * f)), roughness: .95 })); p.position.set(.62 + (i % 3) * .26, 1.6 - Math.floor(i / 3) * .22 + (h2(i, 2, 4) - .5) * .04, -2.185); p.rotation.z = (h2(i, 5, 2) - .5) * .16; p.visible = i === 0; bed.add(p); return p; });
    // the laptop stays shut (unused here); the books on the desk are below
    const lapM = new THREE.MeshStandardMaterial({ color: '#2a2c34', roughness: .5, metalness: .3 });
    const lapBase = box(.34, .02, .24, lapM); lapBase.position.set(1.05, .745, -1.05); bed.add(lapBase);
    const lid = new THREE.Mesh(new THREE.PlaneGeometry(.34, .22), new THREE.MeshBasicMaterial({ map: app })); lid.position.set(1.05, .87, -1.17); lid.rotation.x = -.18; lid.visible = false; bed.add(lid);
    const lidBack = box(.34, .015, .24, lapM); lidBack.position.set(1.05, .767, -1.05); bed.add(lidBack);
    const screenL = new THREE.PointLight('#9fc8ff', 0, 1.6, 2); screenL.position.set(1.0, .95, -.9); g.add(screenL);
    const facedown = box(.08, .015, .15, new THREE.MeshStandardMaterial({ color: '#16161c', roughness: .4 })); facedown.position.set(.68, .745, -.85); facedown.visible = false; bed.add(facedown);
    const lampL = new THREE.PointLight('#ffcf90', 2.2, 2.6, 1.5); lampL.position.set(1.2, 1.2, -.9); g.add(lampL);
    const moonL = new THREE.PointLight('#8aa0e0', .8, 3, 1.5); moonL.position.set(-.1, 1.3, -1.6); g.add(moonL);
    // the books on the desk: one upstairs (opened the night before); downstairs the pile grows
    const bookCols = ['#7a2a2a', '#2a4a7a', '#3a6a3a', '#8a6a2a', '#4a3a6a', '#6a2a5a'];
    const books = bookCols.map((c, i) => { const b = box(.26, .045, .19, new THREE.MeshStandardMaterial({ color: c, roughness: .9 })); b.position.set(1.32, .745 + i * .045, -1.2); b.rotation.y = (h2(i, 3, 7) - .5) * .3; b.visible = false; bed.add(b); return b; });
    const openBook = new THREE.Group(); for (const [x, r] of [[-.08, .08], [.08, -.08]]) { const pg = box(.16, .01, .22, new THREE.MeshStandardMaterial({ color: '#ece6d6', roughness: .8 })); pg.position.x = x; pg.rotation.z = r; openBook.add(pg); }
    openBook.position.set(.82, .755, -1.0); openBook.visible = false; bed.add(openBook);
    // —— results day: the corridor, the results board on the wall, a bench ——
    const hall = new THREE.Group(); hall.visible = false; g.add(hall);
    const hM = mat(wallTex(['#4e4a44', '#625c54', '#767066', '#8a8478'], 12 + f));
    const hb = box(3.2, 2.0, .1, hM); hb.position.set(0, 0, -2.25); hall.add(hb);
    for (const x of [-1.65, 1.65]) { const sw = box(.1, 2.0, 2.4, hM); sw.position.set(x, 0, -1.1); hall.add(sw); }
    const cork = box(1.3, .85, .04, new THREE.MeshStandardMaterial({ color: '#8a6440', roughness: 1 })); cork.position.set(.35, .85, -2.19); hall.add(cork);
    const sheetM = new THREE.MeshStandardMaterial({ map: texOf(listTex()), roughness: .9 });
    for (const [x, y, r] of [[.05, 1.3, -.03], [.5, 1.32, .02], [.82, 1.24, -.02], [.2, .98, .03]]) { const s = new THREE.Mesh(new THREE.PlaneGeometry(.3, .38), sheetM); s.position.set(x, y, -2.165); s.rotation.z = r; hall.add(s); }
    const tit = new THREE.Mesh(new THREE.PlaneGeometry(.7, .1), new THREE.MeshBasicMaterial({ color: '#f2ecdc' })); tit.position.set(.35, 1.66, -2.165); hall.add(tit);
    const bench = box(.9, .06, .3, new THREE.MeshStandardMaterial({ color: '#4a3424', roughness: .8 })); bench.position.set(-1.0, .42, -1.85); hall.add(bench);
    for (const x of [-1.35, -.65]) { const l = box(.05, .42, .25, new THREE.MeshStandardMaterial({ color: '#2a2018' })); l.position.set(x, 0, -1.85); hall.add(l); }
    const hallL = new THREE.PointLight('#fff2dc', 0, 4.0, 1.2); hallL.position.set(.0, 1.7, -.4); g.add(hallL);
    // —— him and his friend ——
    const hero = makePerson({ top: 'red', bottom: 'grey', hair: 'hairDark', shoe: 'sneaker' }, {
      phone: { pose: 'phone' }, blink: { pose: 'phone', blink: 1 }, laugh: { pose: 'sitlaugh' }, write: { pose: 'write' }, write2: { pose: 'write', blink: 1 },
      panic: { pose: 'write', bob: 1 }, sit: { pose: 'sit' }, stand: { pose: 'stand' }, look: { pose: 'stand', blink: 1 }, sad: { pose: 'stand', blink: 1, bob: 1 },
      talk: { pose: 'talk', mouth: 1 }, joy: { pose: 'wave', smile: 1, mouth: 1 }, joy2: { pose: 'wave', smile: 1, bob: -1 }, smile: { pose: 'stand', smile: 1 },
    });
    const amie = makePerson({ top: 'purple', bottom: 'jean', hair: 'hairBlond', hairStyle: 'long', shoe: 'sneaker' }, {
      stand: { pose: 'stand' }, smile: { pose: 'stand', smile: 1 }, talk: { pose: 'talk', mouth: 1 }, talk2: { pose: 'talk' }, clap: { pose: 'clap', smile: 1 },
      point: { pose: 'push', smile: 1, mouth: 1 }, sad: { pose: 'stand', blink: 1 },
    });
    for (const P of [hero, amie]) { P.shadow.visible = false; g.add(P.root); }
    const phoneL = new THREE.PointLight('#8fc0ff', 1.0, 1.4, 2); g.add(phoneL);
    return { g, bed, hall, lump, cards, books, openBook, facedown, lampL, lampG, moonL, hallL, hero, amie, phoneL };
  });
  scene.add(new THREE.HemisphereLight('#7080b0', '#1c1418', 1.3));
  const fill = new THREE.PointLight('#c0c8e8', 3.0, 20, 1.2); fill.position.set(0, 2.3, 5); scene.add(fill);
  const _v = new THREE.Vector3(), alt = (t, r, k = 0) => Math.floor(t * r + k) % 2;

  function update(t, shot, cam, post, renderer) {
    const u = eio(seg(t, 0, T.end)); cam.position.set(0, 2.17, lerp(13.2, 12.9, u)); cam.lookAt(0, 2.17, -1); cam.fov = 24.0; cam.updateProjectionMatrix();
    const ph = phaseAt(t), results = ph >= 4, verdict = ph >= 5;
    floors.forEach((F, f) => {
      const up = f === 0, H = F.hero, A = F.amie;
      F.bed.visible = !results; F.hall.visible = results; A.root.visible = results; F.hallL.intensity = results ? 3.0 : 0;
      F.lump.visible = false; F.openBook.visible = false; F.books.forEach(b => { b.visible = false; });
      let pos = [.22, .02, -1.0], fr = t % 2.9 < .1 ? 'blink' : 'phone', hv = true, flip = false;
      if (!results) {
        F.lampL.intensity = 2.2; F.lampG.visible = true; F.moonL.intensity = .8;
        if (up) {
          F.facedown.visible = false; F.cards.forEach((c, i) => { c.visible = i === 0; }); F.books[0].visible = true;
          if (ph === 1 || ph === 2) { pos = [-.7, .02, -.95]; if (ph === 2) fr = 'laugh'; }
          if (ph === 3) { fr = alt(t, 2.5) ? 'panic' : 'write2'; F.openBook.visible = true; }   // the night before, too late
        } else {
          F.facedown.visible = t >= T.down;
          const n = ph === 0 ? (t >= T.work ? 2 : 1) : ph === 1 ? 3 : ph === 2 ? 5 : 6;
          F.cards.forEach((c, i) => { c.visible = i < n; }); F.books.forEach((b, i) => { b.visible = i < n; });
          if (t >= T.work && ph < 3) { fr = alt(t, 2.5) ? 'write2' : 'write'; F.openBook.visible = true; }
          else if (t >= T.down && ph < 3) fr = 'sit';
          if (ph === 3) { hv = false; F.lump.visible = true; F.lampL.intensity = 0; F.lampG.visible = false; F.moonL.intensity = 1.2; }   // he sleeps
        }
      } else {
        F.lampL.intensity = 0; F.lampG.visible = false; F.moonL.intensity = 0; F.facedown.visible = false;
        pos = [-.25, 0, -1.25]; A.root.position.set(-1.05, 0, -1.2); A.face(cam, false);
        if (up) {
          if (!verdict) { fr = t >= 11.1 && t < 13.9 ? (alt(t, 3) ? 'talk' : 'look') : 'look'; A.frame(t >= 8.2 && t < 11.0 ? (alt(t, 3) ? 'talk' : 'talk2') : 'smile'); flip = false; }
          else { fr = 'sad'; A.frame('sad'); }
        } else {
          if (!verdict) { fr = 'look'; A.frame('smile'); }
          else { fr = alt(t, 3) ? 'joy' : 'joy2'; A.frame(t >= 14.2 && t < 16.9 && alt(t, 3) ? 'point' : 'clap'); }
        }
      }
      H.root.visible = hv; H.root.position.set(...pos); H.frame(fr); H.face(cam, flip);
      const lit = hv && ['phone', 'blink', 'laugh'].includes(fr);
      F.phoneL.intensity = lit ? 1.0 : 0; if (lit) F.phoneL.position.copy(H.local(25, 18)).add(_v.set(.2, .05, .2));
    });
    post.dof.focus = cam.position.distanceTo(_v.set(0, 2.1, -1.0)); post.dof.aper = 2; post.dof.maxCoc = 3;
    renderer.toneMappingExposure = 1.25; post.bloom.strength = .3; post.bloom.threshold = .88;
  }
  return { scene, update };
}
