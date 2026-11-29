// "Le dîner de famille": the cut-away house, two identical floors, his parents' dining room. His father at the head of
// the table on the left, his mother on the right, him in the middle at the back. Upstairs he scrolls under the table: the
// story stops, the plates empty in silence, his parents leave the table at the end. Downstairs he locks his phone and
// listens: they laugh, share the dessert, and his father hands the conversation over to him.
import * as THREE from 'three';
import { PX, ramp, hex, h2, fbm, texOf, glow, woodPlanks } from './px.js';
import { mat, mesh, box } from './kit.js';
import { makePerson, walkFrame, WALK } from './people.js';
import { T, phaseAt } from './story.js';
import { seg, eio, lerp } from '/core/lib.js';

const FY = [2.25, 0];   // floor heights: [upstairs, downstairs]
function stoneTex() { const P = new PX(64, 32), R = ramp(['#1a1816', '#2a2622', '#3a342e', '#4a433a'], .45); P.fill((x, y) => { const row = y >> 3, off = (row % 2) * 6, edge = (y % 8 === 0) || ((x + off) % 12 === 0); return R(edge ? .15 : .5 + (h2(x >> 2, y >> 2, 3) - .5) * .4, x, y); }); return P.done(); }
function wallpaperTex(s) { const P = new PX(64, 64), R = ramp(['#5a3a2e', '#6a4636', '#7a5440', '#8a624c'], .45); P.fill((x, y) => { const f = ((x + 8) % 16 < 2 && (y + (x >> 4) * 8) % 16 < 2); return f ? [170, 130, 90] : R(.55 + (fbm(x * .2, y * .2, s) - .5) * .15 + (h2(x, y, s) - .5) * .08, x, y); }); return P.done(); }
function clothTex() { const P = new PX(48, 24); P.fill((x, y) => ((x >> 2) + (y >> 2)) % 2 ? [236, 228, 210] : [214, 200, 176]); return P.done(); }

export function build() {
  const scene = new THREE.Scene(); scene.background = new THREE.Color('#070912');
  for (let i = 0; i < 40; i++) { const s = glow('#dfe8ff', .05 + h2(i, 3, 1) * .05, 1.2); s.position.set(-6 + h2(i, 1, 1) * 12, -1 + h2(i, 2, 1) * 8, -6); scene.add(s); }
  const stone = mat(stoneTex()); const found = box(3.6, 1.8, 2.6, stone); found.position.set(0, -2.05, -1.1); scene.add(found);
  const slabM = new THREE.MeshStandardMaterial({ color: '#241c18', roughness: .9 }), trimM = new THREE.MeshBasicMaterial({ color: '#d8c28e' });
  for (const y of [-.25, 2.0, 4.25]) { const s = box(3.5, .25, 2.5, slabM); s.position.set(0, y, -1.1); scene.add(s); const tr = box(3.5, .025, .02, trimM); tr.position.set(0, y + .11, .16); scene.add(tr); }
  const cloth = texOf(clothTex());
  const floors = FY.map((y0, f) => {
    const g = new THREE.Group(); g.position.y = y0; scene.add(g);
    const wood = mesh(new THREE.BoxGeometry(3.2, .02, 2.25).translate(0, .01, -1.1), mat(woodPlanks(96, 64, { pw: 6, len: 48, seed: 3 + f, cols: ['#1a120e', '#2c1e16', '#43301f', '#5a4128', '#6e5032'] }))); g.add(wood);
    const wM = mat(wallpaperTex(2 + f));
    const back = box(3.2, 2.0, .1, wM); back.position.set(0, 0, -2.25); g.add(back);
    for (const x of [-1.65, 1.65]) { const sw = box(.1, 2.0, 2.4, wM); sw.position.set(x, 0, -1.1); g.add(sw); }
    const win = new THREE.Mesh(new THREE.PlaneGeometry(.7, .55), new THREE.MeshBasicMaterial({ color: '#141c3a' })); win.position.set(-1.0, 1.4, -2.19); g.add(win);
    const frM = new THREE.MeshStandardMaterial({ color: '#2a2018', roughness: .9 });
    for (const [w, h, x, y] of [[.78, .05, -1.0, 1.68], [.78, .05, -1.0, 1.12], [.05, .6, -1.37, 1.4], [.05, .6, -.63, 1.4]]) { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, .05), frM); b.position.set(x, y, -2.18); g.add(b); }
    for (const [x, y, c] of [[.35, 1.45, '#8a7a5a'], [.75, 1.5, '#6a7a8a'], [1.15, 1.42, '#9a6a5a']]) { const pic = new THREE.Mesh(new THREE.PlaneGeometry(.26, .3), new THREE.MeshStandardMaterial({ color: c, roughness: .9 })); pic.position.set(x, y, -2.19); g.add(pic); const pf = box(.3, .34, .02, frM); pf.position.set(x, y - .17, -2.2); g.add(pf); }
    const buffet = box(1.0, .75, .4, new THREE.MeshStandardMaterial({ color: '#3a2618', roughness: .8 })); buffet.position.set(.8, 0, -2.0); g.add(buffet);
    // the table, the cloth, three chairs
    const woodM = mat(woodPlanks(48, 48, { pw: 48, len: 96, seed: 6 + f, nails: false, cols: ['#2a1c12', '#3e2a1c', '#563c28', '#6e4e34'] }));
    const top = box(1.5, .05, .62, new THREE.MeshStandardMaterial({ map: cloth, roughness: .95 })); top.position.set(-.05, .72, -1.3); g.add(top);
    const skirt = box(1.5, .2, .62, new THREE.MeshStandardMaterial({ map: cloth, roughness: .95 })); skirt.position.set(-.05, .52, -1.3); g.add(skirt);
    for (const [x, z] of [[-.7, -1.55], [.6, -1.55], [-.7, -1.05], [.6, -1.05]]) { const l = box(.05, .52, .05, woodM); l.position.set(x, 0, z); g.add(l); }
    for (const [x, z] of [[-1.05, -1.3], [.95, -1.3], [-.05, -1.78]]) { const c = box(.36, .05, .36, woodM); c.position.set(x, .4, z); g.add(c); const cl = box(.04, .4, .04, woodM); cl.position.set(x, 0, z); g.add(cl); }
    const plateM = new THREE.MeshStandardMaterial({ color: '#f2efe8', roughness: .4 });
    const foodM = new THREE.MeshStandardMaterial({ color: '#b86a3a', roughness: .8 });
    const places = [[-.6, -1.3], [.5, -1.3], [-.05, -1.48]].map(([x, z]) => {
      const p = new THREE.Mesh(new THREE.CylinderGeometry(.11, .1, .015, 16), plateM); p.position.set(x, .755, z); g.add(p);
      const food = new THREE.Mesh(new THREE.CylinderGeometry(.07, .07, .03, 12), foodM); food.position.set(x, .775, z); g.add(food);
      return food;
    });
    const cake = new THREE.Group(); const cb = new THREE.Mesh(new THREE.CylinderGeometry(.12, .12, .1, 20), new THREE.MeshStandardMaterial({ color: '#6a3a24', roughness: .8 })); cb.position.y = .05; cake.add(cb);
    const ct = new THREE.Mesh(new THREE.CylinderGeometry(.125, .125, .02, 20), new THREE.MeshStandardMaterial({ color: '#f4ecdc', roughness: .6 })); ct.position.y = .11; cake.add(ct);
    cake.position.set(-.05, .745, -1.2); cake.visible = false; g.add(cake);
    const facedown = box(.08, .015, .15, new THREE.MeshStandardMaterial({ color: '#16161c', roughness: .4 })); facedown.position.set(.25, .755, -1.45); facedown.visible = false; g.add(facedown);
    const lampG = glow('#ffd8a0', .32, 1.0); lampG.position.set(-.05, 1.75, -1.3); g.add(lampG);
    const cord = box(.01, .25, .01, new THREE.MeshBasicMaterial({ color: '#1a1410' })); cord.position.set(-.05, 1.8, -1.3); g.add(cord);
    const roomL = new THREE.PointLight('#ffe2c0', 2.8, 3.6, 1.3); roomL.position.set(-.05, 1.55, -.45); g.add(roomL);
    // —— him, his father, his mother ——
    const hero = makePerson({ top: 'red', bottom: 'grey', hair: 'hairDark', shoe: 'sneaker' }, {
      phone: { pose: 'phone' }, blink: { pose: 'phone', blink: 1 }, laugh: { pose: 'sitlaugh' }, ptalk: { pose: 'phone', mouth: 1 },
      sit: { pose: 'sit', smile: 1 }, listen: { pose: 'sit', smile: 1, blink: 1 }, talk: { pose: 'sittalk', mouth: 1, smile: 1 }, clap: { pose: 'sitclap', smile: 1 },
    });
    const dad = makePerson({ top: 'navy', bottom: 'grey', hair: 'hairGrey', beard: 1, glasses: 1, shoe: 'shoe' }, {
      talk: { pose: 'sittalk', mouth: 1, smile: 1 }, talk2: { pose: 'sittalk', smile: 1 }, sit: { pose: 'sit' }, sad: { pose: 'sit', blink: 1, bob: 1 },
      ask: { pose: 'sittalk', mouth: 1 }, clap: { pose: 'sitclap', smile: 1 }, point: { pose: 'sitpoint', mouth: 1, smile: 1 }, ...WALK,
    });
    const mum = makePerson({ top: 'green', bottom: 'beige', dress: 1, hair: 'hairBrown', hairStyle: 'bun', shoe: 'shoe' }, {
      sit: { pose: 'sit', smile: 1 }, sad: { pose: 'sit', blink: 1 }, laugh: { pose: 'sittalk', mouth: 1, smile: 1 }, clap: { pose: 'sitclap', smile: 1 }, ...WALK,
    });
    for (const P of [hero, dad, mum]) { P.shadow.visible = false; g.add(P.root); }
    const phoneL = new THREE.PointLight('#8fc0ff', 1.0, 1.4, 2); g.add(phoneL);
    return { g, places, cake, facedown, hero, dad, mum, phoneL };
  });
  scene.add(new THREE.HemisphereLight('#7080b0', '#1c1418', 1.3));
  const fill = new THREE.PointLight('#c0c8e8', 3.0, 20, 1.2); fill.position.set(0, 2.3, 5); scene.add(fill);
  const _v = new THREE.Vector3(), alt = (t, r, k = 0) => Math.floor(t * r + k) % 2;

  function update(t, shot, cam, post, renderer) {
    const u = eio(seg(t, 0, T.end)); cam.position.set(0, 2.17, lerp(13.2, 12.9, u)); cam.lookAt(0, 2.17, -1); cam.fov = 24.0; cam.updateProjectionMatrix();
    const ph = phaseAt(t), verdict = ph >= 5;
    floors.forEach((F, f) => {
      const up = f === 0, H = F.hero, D = F.dad, M = F.mum;
      F.places.forEach(p => { p.visible = ph < 3; p.scale.setScalar(ph === 2 ? .5 : 1); });
      F.cake.visible = !up && ph >= 3;
      F.facedown.visible = !up && t >= T.down;
      let hf = t % 2.9 < .1 ? 'blink' : 'phone', df = alt(t, 3) ? 'talk' : 'talk2', mf = 'sit';
      let dp = [-1.05, .02, -1.3], mp = [.95, .02, -1.3], dv = true, mv = true, dflip = false, mflip = true, dwalk = false, mwalk = false;
      if (up) {
        if (ph === 1) { df = alt(t, 3) ? 'talk' : 'talk2'; mf = 'sad'; }
        else if (ph === 2) { df = 'sad'; mf = 'sad'; hf = 'laugh'; }
        else if (ph === 3) { df = 'sad'; mf = 'sad'; }
        else if (ph === 4) { df = t >= 8.2 && t < 11.0 ? (alt(t, 3) ? 'ask' : 'sit') : 'sad'; mf = 'sad'; if (t >= 11.1 && t < 13.9 && alt(t, 3)) hf = 'ptalk'; }
        else {   // they leave the table: he stays with his phone
          const k = seg(t, T.leave, T.leave + 1.4);
          if (k > 0) { dp = [lerp(-1.05, -1.8, k), 0, -1.0]; dflip = true; dwalk = true; dv = k < 1; mp = [lerp(.95, 1.8, k), 0, -1.0]; mflip = false; mwalk = true; mv = k < 1; }
          else { df = 'sad'; mf = 'sad'; }
        }
      } else {
        if (t < T.down) { /* scrolling, like upstairs */ }
        else if (ph === 0) hf = 'listen';
        else if (ph === 1) { hf = alt(t, 2.5) ? 'sit' : 'talk'; mf = alt(t, 2.5, 1) ? 'laugh' : 'sit'; }
        else if (ph === 2) { hf = 'clap'; mf = 'clap'; df = alt(t, 3) ? 'talk' : 'clap'; }
        else if (ph === 3) { hf = alt(t, 2.5) ? 'talk' : 'sit'; mf = 'laugh'; df = 'talk2'; }
        else if (ph === 4) { hf = 'listen'; mf = alt(t, 2) ? 'laugh' : 'sit'; df = alt(t, 3) ? 'talk' : 'talk2'; }
        else { df = t >= 14.2 && t < 16.9 && alt(t, 3) ? 'point' : 'clap'; hf = alt(t, 3, 1) ? 'talk' : 'sit'; mf = 'clap'; }
      }
      D.root.visible = dv; D.root.position.set(...dp); D.frame(dwalk ? walkFrame(t) : df); D.face(cam, dflip);
      M.root.visible = mv; M.root.position.set(...mp); M.frame(mwalk ? walkFrame(t) : mf); M.face(cam, mflip);
      H.root.position.set(-.05, .02, -1.78); H.frame(hf); H.face(cam, false);
      const lit = ['phone', 'blink', 'laugh', 'ptalk'].includes(hf);
      F.phoneL.intensity = lit ? 1.0 : 0; if (lit) F.phoneL.position.copy(H.local(25, 18)).add(_v.set(.2, .05, .2));
    });
    post.dof.focus = cam.position.distanceTo(_v.set(0, 2.1, -1.0)); post.dof.aper = 2; post.dof.maxCoc = 3;
    renderer.toneMappingExposure = 1.25; post.bloom.strength = .3; post.bloom.threshold = .88;
  }
  return { scene, update };
}
