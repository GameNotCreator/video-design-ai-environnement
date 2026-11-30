// "Le resto U": the cut-away house, two identical floors, the university cafeteria at noon. A self-service counter at the
// back, a ski poster on the wall, one table: Léa on the left, Hugo on the right, him in the middle at the back, three trays.
// Upstairs he scrolls: his food goes cold, his friends plan the ski weekend between them and leave with their trays, he
// stays alone with his phone. Downstairs he locks his phone and talks with them: they laugh, eat, and plan it together.
import * as THREE from 'three';
import { PX, ramp, hex, h2, fbm, texOf, glow } from './px.js';
import { mat, mesh, box } from './kit.js';
import { makePerson, walkFrame, WALK } from './people.js';
import { T, phaseAt } from './story.js';
import { seg, eio, lerp } from '/core/lib.js';

const FY = [2.25, 0];   // floor heights: [upstairs, downstairs]
function stoneTex() { const P = new PX(64, 32), R = ramp(['#1a1816', '#2a2622', '#3a342e', '#4a433a'], .45); P.fill((x, y) => { const row = y >> 3, off = (row % 2) * 6, edge = (y % 8 === 0) || ((x + off) % 12 === 0); return R(edge ? .15 : .5 + (h2(x >> 2, y >> 2, 3) - .5) * .4, x, y); }); return P.done(); }
// painted wall above, pale green tiles below (a canteen)
function canteenWallTex(s) {
  const P = new PX(64, 64), paint = ramp(['#8a8270', '#a49a84', '#bcb29a', '#cfc6ae'], .45), tile = ramp(['#4e6458', '#627a6c', '#789282', '#8eaa98'], .45);
  P.fill((x, y) => {
    if (y < 38) return paint(.6 + (fbm(x * .2, y * .2, s) - .5) * .18 + (h2(x, y, s) - .5) * .06, x, y);
    if (y < 40) return [70, 74, 66];
    const grout = (y - 40) % 8 === 7 || x % 8 === 7; return grout ? [150, 156, 146] : tile(.55 + (h2(x >> 3, y >> 3, s) - .5) * .25, x, y);
  });
  return P.done();
}
function linoTex() { const P = new PX(64, 64); P.fill((x, y) => { const c = ((x >> 3) + (y >> 3)) % 2, n = (h2(x, y, 9) - .5) * 10; return c ? [92 + n, 90 + n, 86 + n] : [150 + n, 144 + n, 132 + n]; }); return P.done(); }
// a ski-trip poster: sky, a snowy peak, two firs; no lettering
function posterTex() {
  const P = new PX(32, 40);
  P.fill((x, y) => {
    if (x < 1 || x > 30 || y < 1 || y > 38) return [236, 232, 220];
    const peak = Math.abs(x - 15.5) * 1.15 + 9, peak2 = Math.abs(x - 25) * 1.3 + 17;
    if (y > 33) return [60, 110, 150];
    if (y > peak || y > peak2) { const snow = y < peak + 6 && y <= peak2 ? 1 : (y < peak2 + 5 ? 1 : 0); return snow ? [244, 246, 250] : [196, 210, 226]; }
    const fir = (Math.abs(x - 6) < (y - 20) * .35 && y > 20 && y < 32) || (Math.abs(x - 9) < (y - 23) * .35 && y > 23 && y < 32);
    if (fir) return [34, 72, 58];
    return [120 + y * 2, 170 + y * 1.5, 226];
  });
  return P.done();
}

export function build() {
  const scene = new THREE.Scene(); scene.background = new THREE.Color('#070912');
  for (let i = 0; i < 40; i++) { const s = glow('#dfe8ff', .05 + h2(i, 3, 1) * .05, 1.2); s.position.set(-6 + h2(i, 1, 1) * 12, -1 + h2(i, 2, 1) * 8, -6); scene.add(s); }
  const stone = mat(stoneTex()); const found = box(3.6, 1.8, 2.6, stone); found.position.set(0, -2.05, -1.1); scene.add(found);
  const slabM = new THREE.MeshStandardMaterial({ color: '#241c18', roughness: .9 }), trimM = new THREE.MeshBasicMaterial({ color: '#d8c28e' });
  for (const y of [-.25, 2.0, 4.25]) { const s = box(3.5, .25, 2.5, slabM); s.position.set(0, y, -1.1); scene.add(s); const tr = box(3.5, .025, .02, trimM); tr.position.set(0, y + .11, .16); scene.add(tr); }
  const poster = texOf(posterTex()), lino = mat(linoTex());
  const floors = FY.map((y0, f) => {
    const g = new THREE.Group(); g.position.y = y0; scene.add(g);
    const fl = mesh(new THREE.BoxGeometry(3.2, .02, 2.25).translate(0, .01, -1.1), lino); g.add(fl);
    const wM = mat(canteenWallTex(2 + f));
    const back = box(3.2, 2.0, .1, wM); back.position.set(0, 0, -2.25); g.add(back);
    for (const x of [-1.65, 1.65]) { const sw = box(.1, 2.0, 2.4, wM); sw.position.set(x, 0, -1.1); g.add(sw); }
    // a wide window onto the midday sky
    const win = new THREE.Mesh(new THREE.PlaneGeometry(.95, .6), new THREE.MeshBasicMaterial({ color: '#9cc4ea' })); win.position.set(-.95, 1.4, -2.19); g.add(win);
    const frM = new THREE.MeshStandardMaterial({ color: '#d8d6cc', roughness: .7 });
    for (const [w, h, x, y] of [[1.03, .05, -.95, 1.72], [1.03, .05, -.95, 1.08], [.05, .66, -1.45, 1.4], [.05, .66, -.45, 1.4], [.04, .62, -.95, 1.4]]) { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, .05), frM); b.position.set(x, y, -2.18); g.add(b); }
    const sun = new THREE.PointLight('#d8e6ff', 1.2, 2.4, 1.4); sun.position.set(-.95, 1.35, -1.6); g.add(sun);
    // the ski poster
    const pst = new THREE.Mesh(new THREE.PlaneGeometry(.34, .425), new THREE.MeshStandardMaterial({ map: poster, roughness: .9 })); pst.position.set(.5, 1.42, -2.19); g.add(pst);
    // the self-service counter, a stack of trays, small plates
    const steel = new THREE.MeshStandardMaterial({ color: '#8a9098', roughness: .45, metalness: .3 }), steelTop = new THREE.MeshStandardMaterial({ color: '#c2c8cc', roughness: .3, metalness: .4 });
    const cnt = box(.9, .8, .42, steel); cnt.position.set(1.08, 0, -1.98); g.add(cnt);
    const cntT = box(.94, .03, .46, steelTop); cntT.position.set(1.08, .8, -1.98); g.add(cntT);
    const trayM = new THREE.MeshStandardMaterial({ color: '#8a6a44', roughness: .7 });
    for (let k = 0; k < 5; k++) { const tr = box(.3, .012, .22, trayM); tr.position.set(.8, .83 + k * .014, -1.98); g.add(tr); }
    const plateM = new THREE.MeshStandardMaterial({ color: '#f2efe8', roughness: .4 });
    for (const x of [1.1, 1.28]) { const p = new THREE.Mesh(new THREE.CylinderGeometry(.06, .055, .03, 12), plateM); p.position.set(x, .84, -1.98); g.add(p); }
    // the fluorescent tube
    const tube = box(.62, .03, .07, new THREE.MeshBasicMaterial({ color: '#f4f6ff' })); tube.position.set(-.05, 1.88, -1.3); g.add(tube);
    const tubeG = glow('#e8eeff', .36, .8); tubeG.position.set(-.05, 1.86, -1.3); g.add(tubeG);
    // the table, three chairs, three trays
    const topM = new THREE.MeshStandardMaterial({ color: '#b8b2a4', roughness: .6 }), legM = new THREE.MeshStandardMaterial({ color: '#5a5e64', roughness: .5, metalness: .3 });
    const chairM = new THREE.MeshStandardMaterial({ color: '#4a5a62', roughness: .7 });
    const top = box(1.5, .05, .62, topM); top.position.set(-.05, .72, -1.3); g.add(top);
    for (const [x, z] of [[-.7, -1.55], [.6, -1.55], [-.7, -1.05], [.6, -1.05]]) { const l = box(.04, .72, .04, legM); l.position.set(x, 0, z); g.add(l); }
    for (const [x, z] of [[-1.05, -1.3], [.95, -1.3], [-.05, -1.78]]) { const c = box(.34, .04, .34, chairM); c.position.set(x, .4, z); g.add(c); const cl = box(.03, .4, .03, legM); cl.position.set(x, 0, z); g.add(cl); }
    const foodM = new THREE.MeshStandardMaterial({ color: '#b86a3a', roughness: .8 }), cupM = new THREE.MeshStandardMaterial({ color: '#e8e6e0', roughness: .5 });
    const places = [[-.58, -1.3], [.48, -1.3], [-.05, -1.48]].map(([x, z]) => {
      const tg = new THREE.Group(); tg.position.set(x, .745, z); g.add(tg);
      tg.add(box(.32, .012, .24, trayM));
      const p = new THREE.Mesh(new THREE.CylinderGeometry(.09, .085, .015, 16), plateM); p.position.set(-.03, .02, 0); tg.add(p);
      const food = new THREE.Mesh(new THREE.CylinderGeometry(.06, .06, .028, 12), foodM); food.position.set(-.03, .04, 0); tg.add(food);
      const cup = new THREE.Mesh(new THREE.CylinderGeometry(.028, .024, .07, 10), cupM); cup.position.set(.11, .045, -.05); tg.add(cup);
      return { tg, food };
    });
    const facedown = box(.08, .015, .15, new THREE.MeshStandardMaterial({ color: '#16161c', roughness: .4 })); facedown.position.set(.22, .755, -1.5); facedown.visible = false; g.add(facedown);
    const roomL = new THREE.PointLight('#eef2ff', 2.8, 3.6, 1.3); roomL.position.set(-.05, 1.55, -.45); g.add(roomL);
    // —— him, Léa, Hugo ——
    const hero = makePerson({ top: 'red', bottom: 'grey', hair: 'hairDark', shoe: 'sneaker' }, {
      phone: { pose: 'phone' }, blink: { pose: 'phone', blink: 1 }, laugh: { pose: 'sitlaugh' },
      sit: { pose: 'sit', smile: 1 }, listen: { pose: 'sit', smile: 1, blink: 1 }, talk: { pose: 'sittalk', mouth: 1, smile: 1 }, clap: { pose: 'sitclap', smile: 1 },
    });
    const lea = makePerson({ top: 'mustard', bottom: 'jean', hair: 'hairBlond', hairStyle: 'long', shoe: 'sneaker' }, {
      talk: { pose: 'sittalk', mouth: 1, smile: 1 }, talk2: { pose: 'sittalk', smile: 1 }, sit: { pose: 'sit', smile: 1 }, sad: { pose: 'sit', blink: 1 },
      ask: { pose: 'sittalk', mouth: 1 }, clap: { pose: 'sitclap', smile: 1 }, point: { pose: 'sitpoint', mouth: 1, smile: 1 }, ...WALK,
    });
    const hugo = makePerson({ top: 'teal', bottom: 'beige', hair: 'hairBrown', skin: 'skinD', beard: 1, shoe: 'sneaker' }, {
      sit: { pose: 'sit', smile: 1 }, sad: { pose: 'sit' }, laugh: { pose: 'sittalk', mouth: 1, smile: 1 }, talk: { pose: 'sittalk', mouth: 1 },
      talk2: { pose: 'sittalk', smile: 1 }, clap: { pose: 'sitclap', smile: 1 }, ...WALK,
    });
    for (const P of [hero, lea, hugo]) { P.shadow.visible = false; g.add(P.root); }
    const phoneL = new THREE.PointLight('#8fc0ff', 1.0, 1.4, 2); g.add(phoneL);
    return { g, places, facedown, hero, lea, hugo, phoneL };
  });
  scene.add(new THREE.HemisphereLight('#8090b8', '#1c1418', 1.4));
  const fill = new THREE.PointLight('#c8d0e8', 3.0, 20, 1.2); fill.position.set(0, 2.3, 5); scene.add(fill);
  const _v = new THREE.Vector3(), alt = (t, r, k = 0) => Math.floor(t * r + k) % 2;

  function update(t, shot, cam, post, renderer) {
    const u = eio(seg(t, 0, T.end)); cam.position.set(0, 2.17, lerp(13.2, 12.9, u)); cam.lookAt(0, 2.17, -1); cam.fov = 24.0; cam.updateProjectionMatrix();
    const ph = phaseAt(t);
    floors.forEach((F, f) => {
      const up = f === 0, H = F.hero, L = F.lea, G = F.hugo;
      // the plates empty as they eat; upstairs his own plate stays full (he doesn't eat)
      const eat = [1, 1, .65, .35, .15, .15][ph];
      F.places.forEach((p, i) => { p.food.scale.set(eat, 1, eat); if (up && i === 2) p.food.scale.set(1, 1, 1); p.food.visible = eat > .14 || (up && i === 2); });
      F.facedown.visible = !up && t >= T.down;
      let hf = t % 2.9 < .1 ? 'blink' : 'phone', lf = alt(t, 3) ? 'talk' : 'talk2', gf = 'sit';
      let lp = [-1.05, .02, -1.3], gp = [.95, .02, -1.3], lv = true, gv = true, lflip = false, gflip = true, lwalk = false, gwalk = false;
      if (up) {
        if (ph === 0) { lf = alt(t, 3) ? 'talk' : 'sit'; gf = alt(t, 3, 1) ? 'talk' : 'sit'; }
        else if (ph === 1) { lf = alt(t, 3) ? 'ask' : 'sit'; gf = 'sit'; }
        else if (ph === 2) { lf = 'talk'; gf = 'laugh'; hf = 'laugh'; }
        else if (ph === 3) { lf = alt(t, 2.5) ? 'talk' : 'talk2'; gf = alt(t, 2.5, 1) ? 'talk' : 'talk2'; }
        else if (ph === 4) {
          lf = t >= 8.2 && t < 11.0 ? (alt(t, 3) ? 'ask' : 'sit') : 'sad';
          gf = t >= 11.1 && t < 13.9 ? (alt(t, 3) ? 'talk' : 'talk2') : 'sad';
        } else {   // they leave with their trays: he stays with his phone
          const k = seg(t, T.leave, T.leave + 1.4);
          if (k > 0) { lp = [lerp(-1.05, -1.8, k), 0, -1.0]; lflip = true; lwalk = true; lv = k < 1; gp = [lerp(.95, 1.8, k), 0, -1.0]; gflip = false; gwalk = true; gv = k < 1; }
          else { lf = 'sad'; gf = 'sad'; }
        }
        F.places[0].tg.visible = F.places[1].tg.visible = !(ph >= 5 && t >= T.leave);
      } else {
        if (t < T.down) { /* scrolling, like upstairs */ }
        else if (ph === 0) { hf = 'listen'; gf = alt(t, 3, 1) ? 'talk' : 'sit'; }
        else if (ph === 1) { hf = alt(t, 2.5) ? 'sit' : 'talk'; lf = alt(t, 2.5, 1) ? 'talk' : 'sit'; gf = 'laugh'; }
        else if (ph === 2) { hf = 'clap'; gf = 'clap'; lf = alt(t, 3) ? 'talk' : 'clap'; }
        else if (ph === 3) { hf = alt(t, 2.5) ? 'talk' : 'sit'; lf = 'talk2'; gf = 'laugh'; }
        else if (ph === 4) { hf = alt(t, 2.5) ? 'talk' : 'sit'; lf = alt(t, 2) ? 'talk' : 'sit'; gf = alt(t, 3) ? 'laugh' : 'talk2'; }
        else { lf = t >= 14.2 && t < 16.9 && alt(t, 3) ? 'point' : 'clap'; hf = alt(t, 3, 1) ? 'talk' : 'clap'; gf = 'clap'; }
      }
      L.root.visible = lv; L.root.position.set(...lp); L.frame(lwalk ? walkFrame(t) : lf); L.face(cam, lflip);
      G.root.visible = gv; G.root.position.set(...gp); G.frame(gwalk ? walkFrame(t) : gf); G.face(cam, gflip);
      H.root.position.set(-.05, .02, -1.78); H.frame(hf); H.face(cam, false);
      const lit = ['phone', 'blink', 'laugh'].includes(hf);
      F.phoneL.intensity = lit ? 1.0 : 0; if (lit) F.phoneL.position.copy(H.local(25, 18)).add(_v.set(.2, .05, .2));
    });
    post.dof.focus = cam.position.distanceTo(_v.set(0, 2.1, -1.0)); post.dof.aper = 2; post.dof.maxCoc = 3;
    renderer.toneMappingExposure = 1.25; post.bloom.strength = .3; post.bloom.threshold = .88;
  }
  return { scene, update };
}
