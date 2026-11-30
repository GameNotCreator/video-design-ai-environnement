// "L'appel de papa": the cut-away house, two identical floors. First his bedroom (desk, laptop, bed): downstairs he locks
// his phone and writes on the laptop; at 8 p.m. his father calls (the call card, extra.js): upstairs he declines while
// scrolling; downstairs at 10 p.m. he calls him back and talks, laughing. A month later both floors are his father's
// living room (sofa, lamp, side table): upstairs his father sits alone, his phone dark on the side table; downstairs he
// laughs on a call with his son.
import * as THREE from 'three';
import { PX, ramp, hex, h2, fbm, texOf, glow, woodPlanks } from './px.js';
import { mat, mesh, box } from './kit.js';
import { makePerson } from './people.js';
import { T, phaseAt } from './story.js';
import { seg, eio, lerp } from '/core/lib.js';

const FY = [2.25, 0];   // floor heights: [upstairs, downstairs]
function wallTex(cols, s) { const P = new PX(64, 64), R = ramp(cols, .45); P.fill((x, y) => R(.5 + (fbm(x * .2, y * .2, s) - .5) * .25 + (h2(x, y, s) - .5) * .1, x, y)); return P.done(); }
function blanketTex() { const P = new PX(48, 30), R = ramp(['#1c2236', '#2a3350', '#3c4870', '#56658e'], .45); P.fill((x, y) => R(.5 + .2 * Math.sin(x * .5 + Math.sin(y * .3) * 2) + (h2(x, y, 4) - .5) * .2 + ((x + y) % 8 === 0 ? -.15 : 0), x, y)); return P.done(); }
function stoneTex() { const P = new PX(64, 32), R = ramp(['#1a1816', '#2a2622', '#3a342e', '#4a433a'], .45); P.fill((x, y) => { const row = y >> 3, off = (row % 2) * 6, edge = (y % 8 === 0) || ((x + off) % 12 === 0); return R(edge ? .15 : .5 + (h2(x >> 2, y >> 2, 3) - .5) * .4, x, y); }); return P.done(); }
function pageTex() { const P = new PX(68, 44); P.fill((x, y) => y < 6 ? [44, 62, 110] : [238, 236, 230]); for (let k = 0; k < 10; k++) { const y = 10 + k * 3, len = 20 + Math.floor(h2(k, 2, 7) * 36); for (let x = 5; x < 5 + len; x++) if (h2(x, y, k) > .18) P.set(x, y, [70, 76, 96]); } return P.done(); }
function wallpaperTex(s) { const P = new PX(64, 64), R = ramp(['#4a4034', '#5a4e40', '#6a5c4c', '#7a6a58'], .45); P.fill((x, y) => { const f = ((x + 8) % 16 < 2 && (y + (x >> 4) * 8) % 16 < 2); return f ? [160, 140, 110] : R(.55 + (fbm(x * .2, y * .2, s) - .5) * .15 + (h2(x, y, s) - .5) * .08, x, y); }); return P.done(); }
function sofaTex() { const P = new PX(32, 16), R = ramp(['#3a2a22', '#4e3a2e', '#644a3a', '#7a5c48'], .45); P.fill((x, y) => R(.5 + (h2(x, y, 5) - .5) * .25 - (x % 8 === 0 ? .2 : 0), x, y)); return P.done(); }
function rugTex() { const P = new PX(48, 28), R = ramp(['#2e3a44', '#3e4c58', '#506270', '#647888'], .45); P.fill((x, y) => { const b = x < 2 || x > 45 || y < 2 || y > 25, d = (x + y) % 6 === 0 || (x - y + 60) % 6 === 0; return R(b ? .2 : d ? .75 : .5, x, y); }); return P.done(); }

export function build() {
  const scene = new THREE.Scene(); scene.background = new THREE.Color('#070912');
  for (let i = 0; i < 40; i++) { const s = glow('#dfe8ff', .05 + h2(i, 3, 1) * .05, 1.2); s.position.set(-6 + h2(i, 1, 1) * 12, -1 + h2(i, 2, 1) * 8, -6); scene.add(s); }
  const stone = mat(stoneTex()); const found = box(3.6, 1.8, 2.6, stone); found.position.set(0, -2.05, -1.1); scene.add(found);
  const slabM = new THREE.MeshStandardMaterial({ color: '#241c18', roughness: .9 }), trimM = new THREE.MeshBasicMaterial({ color: '#d8c28e' });
  for (const y of [-.25, 2.0, 4.25]) { const s = box(3.5, .25, 2.5, slabM); s.position.set(0, y, -1.1); scene.add(s); const tr = box(3.5, .025, .02, trimM); tr.position.set(0, y + .11, .16); scene.add(tr); }
  const page = new THREE.MeshBasicMaterial({ map: texOf(pageTex()) }), rugT = texOf(rugTex()), sofaM = mat(sofaTex());
  const floors = FY.map((y0, f) => {
    const g = new THREE.Group(); g.position.y = y0; scene.add(g);
    const wood = mesh(new THREE.BoxGeometry(3.2, .02, 2.25).translate(0, .01, -1.1), mat(woodPlanks(96, 64, { pw: 6, len: 48, seed: 3 + f, cols: ['#1a120e', '#2c1e16', '#43301f', '#5a4128', '#6e5032'] }))); g.add(wood);
    const woodM = mat(woodPlanks(48, 48, { pw: 48, len: 96, seed: 6 + f, nails: false, cols: ['#1e140e', '#33231a', '#4a3424', '#5e4430'] }));
    const frM = new THREE.MeshStandardMaterial({ color: '#2a2018', roughness: .9 });
    // —— his bedroom ——
    const room = new THREE.Group(); g.add(room);
    const wM = mat(wallTex(['#1c2030', '#262c40', '#323a52', '#3e4862'], 2 + f));
    const back = box(3.2, 2.0, .1, wM); back.position.set(0, 0, -2.25); room.add(back);
    for (const x of [-1.65, 1.65]) { const sw = box(.1, 2.0, 2.4, wM); sw.position.set(x, 0, -1.1); room.add(sw); }
    const bf = box(.95, .3, 1.9, woodM); bf.position.set(-1.05, 0, -1.2); room.add(bf);
    const mt = box(.92, .14, 1.86, mat(blanketTex())); mt.position.set(-1.05, .3, -1.2); room.add(mt);
    const pil = box(.7, .1, .35, new THREE.MeshStandardMaterial({ color: '#b8b4c4', roughness: 1 })); pil.position.set(-1.05, .44, -1.95); room.add(pil);
    const win = new THREE.Mesh(new THREE.PlaneGeometry(.8, .6), new THREE.MeshBasicMaterial({ color: '#0a1028' })); win.position.set(-.1, 1.32, -2.19); room.add(win);
    for (const [w, h, x, y] of [[.88, .05, -.1, 1.63], [.88, .05, -.1, 1.02], [.05, .66, -.52, 1.32], [.05, .66, .32, 1.32], [.03, .6, -.1, 1.32]]) { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, .05), frM); b.position.set(x, y, -2.18); room.add(b); }
    const moon = glow('#c8d8ff', .25, 1.0); moon.position.set(.1, 1.5, -2.18); room.add(moon);
    // a family photo above the desk (him and his father, two small figures)
    const fp = new PX(14, 11); fp.fill((x, y) => (x === 0 || x === 13 || y === 0 || y === 10) ? [200, 180, 140] : y > 7 ? [90, 120, 80] : [150, 180, 210]);
    for (const [cx, top, col] of [[5, 3, [40, 50, 80]], [9, 4, [170, 30, 30]]]) { for (let y = top; y < 9; y++) fp.set(cx, y, col); fp.set(cx, top - 1, [230, 190, 160]); }
    const photo = new THREE.Mesh(new THREE.PlaneGeometry(.28, .22), new THREE.MeshStandardMaterial({ map: texOf(fp.done()), roughness: .9 })); photo.position.set(.95, 1.45, -2.19); room.add(photo);
    const desk = box(1.05, .05, .62, woodM); desk.position.set(1.05, .72, -1.05); room.add(desk);
    for (const [x, z] of [[.6, -1.3], [1.5, -1.3], [.6, -.8], [1.5, -.8]]) { const l = box(.05, .72, .05, woodM); l.position.set(x, 0, z); room.add(l); }
    const chair = box(.4, .05, .4, woodM); chair.position.set(.22, .42, -1.02); room.add(chair);
    for (const [x, z] of [[.05, -1.19], [.39, -1.19], [.05, -.85], [.39, -.85]]) { const l = box(.04, .42, .04, woodM); l.position.set(x, 0, z); room.add(l); }
    const lampB = box(.06, .32, .06, new THREE.MeshStandardMaterial({ color: '#202028' })); lampB.position.set(1.42, .745, -1.25); room.add(lampB);
    const lampG = glow('#ffc070', .3, 1.0); lampG.position.set(1.36, 1.1, -1.2); room.add(lampG);
    const lapM = new THREE.MeshStandardMaterial({ color: '#2a2c34', roughness: .5, metalness: .3 });
    const lapBase = box(.34, .02, .24, lapM); lapBase.position.set(1.05, .745, -1.05); room.add(lapBase);
    const lid = new THREE.Mesh(new THREE.PlaneGeometry(.34, .22), page); lid.position.set(1.05, .87, -1.17); lid.rotation.x = -.18; lid.visible = false; room.add(lid);
    const facedown = box(.08, .015, .15, new THREE.MeshStandardMaterial({ color: '#16161c', roughness: .4 })); facedown.position.set(.68, .745, -.85); facedown.visible = false; room.add(facedown);
    const screenL = new THREE.PointLight('#9fc8ff', 0, 1.6, 2); screenL.position.set(1.0, .95, -.9); g.add(screenL);
    const lampL = new THREE.PointLight('#ffcf90', 2.2, 2.6, 1.5); lampL.position.set(1.2, 1.2, -.9); g.add(lampL);
    const moonL = new THREE.PointLight('#8aa0e0', .8, 3, 1.5); moonL.position.set(-.1, 1.3, -1.6); g.add(moonL);
    // —— his father's living room (a month later) ——
    const liv = new THREE.Group(); liv.visible = false; g.add(liv);
    const pM = mat(wallpaperTex(7 + f));
    const lb = box(3.2, 2.0, .1, pM); lb.position.set(0, 0, -2.25); liv.add(lb);
    for (const x of [-1.65, 1.65]) { const sw = box(.1, 2.0, 2.4, pM); sw.position.set(x, 0, -1.1); liv.add(sw); }
    const lwin = new THREE.Mesh(new THREE.PlaneGeometry(.7, .55), new THREE.MeshBasicMaterial({ color: '#2a3a6a' })); lwin.position.set(.75, 1.4, -2.19); liv.add(lwin);
    for (const [w, h, x, y] of [[.78, .05, .75, 1.68], [.78, .05, .75, 1.12], [.05, .6, .38, 1.4], [.05, .6, 1.12, 1.4], [.03, .55, .75, 1.4]]) { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, .05), frM); b.position.set(x, y, -2.18); liv.add(b); }
    const photo2 = new THREE.Mesh(new THREE.PlaneGeometry(.34, .27), new THREE.MeshStandardMaterial({ map: photo.material.map, roughness: .9 })); photo2.position.set(-.55, 1.45, -2.19); liv.add(photo2);
    const rug = new THREE.Mesh(new THREE.PlaneGeometry(1.6, .9), new THREE.MeshStandardMaterial({ map: rugT, roughness: 1 })); rug.rotation.x = -Math.PI / 2; rug.position.set(.1, .025, -.95); liv.add(rug);
    const base = box(1.3, .38, .55, sofaM); base.position.set(-.1, 0, -1.55); liv.add(base);
    const cush = box(1.24, .06, .5, sofaM); cush.position.set(-.1, .38, -1.52); liv.add(cush);
    const bk = box(1.3, .5, .14, sofaM); bk.position.set(-.1, .38, -1.8); liv.add(bk);
    for (const x of [-.71, .51]) { const a = box(.12, .22, .55, sofaM); a.position.set(x, .38, -1.55); liv.add(a); }
    const st = box(.32, .46, .32, woodM); st.position.set(-1.05, 0, -1.55); liv.add(st);
    const lb2 = box(.05, .3, .05, new THREE.MeshStandardMaterial({ color: '#202028' })); lb2.position.set(-1.1, .46, -1.6); liv.add(lb2);
    const shade = new THREE.Mesh(new THREE.CylinderGeometry(.08, .13, .14, 12), new THREE.MeshStandardMaterial({ color: '#d8c8a0', roughness: .8, emissive: '#5a4020' })); shade.position.set(-1.1, .82, -1.6); liv.add(shade);
    const lg2 = glow('#ffc070', .34, 1.0); lg2.position.set(-1.1, .8, -1.55); liv.add(lg2);
    const dadPhone = box(.08, .015, .15, new THREE.MeshStandardMaterial({ color: '#16161c', roughness: .4 })); dadPhone.position.set(-.98, .465, -1.48); liv.add(dadPhone);
    const livL = new THREE.PointLight('#ffd8a0', 2.6, 3.4, 1.3); livL.position.set(-.3, 1.35, -.55); g.add(livL);
    // —— him, his father ——
    const hero = makePerson({ top: 'red', bottom: 'grey', hair: 'hairDark', shoe: 'sneaker' }, {
      phone: { pose: 'phone' }, blink: { pose: 'phone', blink: 1 }, ptalk: { pose: 'phone', mouth: 1 }, laugh: { pose: 'sitlaugh' },
      write: { pose: 'write' }, write2: { pose: 'write', blink: 1 }, sit: { pose: 'sit', smile: 1 }, talk: { pose: 'sittalk', mouth: 1, smile: 1 }, talk2: { pose: 'sittalk', smile: 1 },
    });
    const dad = makePerson({ top: 'navy', bottom: 'grey', hair: 'hairGrey', beard: 1, glasses: 1, shoe: 'shoe' }, {
      sit: { pose: 'sit' }, sad: { pose: 'sit', blink: 1, bob: 1 }, talk: { pose: 'sittalk', mouth: 1 }, laugh: { pose: 'sittalk', mouth: 1, smile: 1 }, smile: { pose: 'sittalk', smile: 1 },
    });
    for (const P of [hero, dad]) { P.shadow.visible = false; g.add(P.root); }
    const phoneL = new THREE.PointLight('#8fc0ff', 1.0, 1.4, 2); g.add(phoneL);
    return { g, room, liv, lg2, lid, facedown, screenL, lampL, moonL, livL, hero, dad, phoneL };
  });
  scene.add(new THREE.HemisphereLight('#7080b0', '#1c1418', 1.3));
  const fill = new THREE.PointLight('#c0c8e8', 3.0, 20, 1.2); fill.position.set(0, 2.3, 5); scene.add(fill);
  const _v = new THREE.Vector3(), alt = (t, r, k = 0) => Math.floor(t * r + k) % 2;

  function update(t, shot, cam, post, renderer) {
    const u = eio(seg(t, 0, T.end)); cam.position.set(0, 2.17, lerp(13.2, 12.9, u)); cam.lookAt(0, 2.17, -1); cam.fov = 24.0; cam.updateProjectionMatrix();
    const ph = phaseAt(t), atDad = t >= T.dad;
    floors.forEach((F, f) => {
      const up = f === 0, H = F.hero, D = F.dad;
      F.room.visible = !atDad; F.liv.visible = atDad;
      F.lampL.intensity = atDad ? 0 : 2.2; F.moonL.intensity = atDad ? 0 : .8;
      const dim = up ? seg(t, T.verdict + .3, T.verdict + 1.1) : 0;   // upstairs, at the verdict, his father turns the lamp off
      F.livL.intensity = atDad ? lerp(2.6, .7, dim) : 0; F.lg2.visible = dim < .5;
      F.lid.visible = false; F.screenL.intensity = 0;
      H.root.visible = !atDad; D.root.visible = atDad;
      let hp = [.22, .02, -1.0], hf = t % 2.9 < .1 ? 'blink' : 'phone';
      if (atDad) {
        D.root.position.set(-.2, 0, -1.5);
        let df;
        if (up) df = t >= 8.2 && t < 13.9 && alt(t, 3) ? 'talk' : 'sad';
        else df = t >= 14.2 && t < 16.9 && alt(t, 3) ? 'laugh' : (alt(t, 2) ? 'smile' : 'laugh');
        D.frame(df); D.face(cam, false);
      } else if (up) {
        F.facedown.visible = false;
        if (ph === 1 && t >= 3.3 && t < 6.0 && alt(t, 3)) hf = 'ptalk';
        if (ph >= 2) { hp = [-.7, .02, -.95]; if (ph === 3) hf = 'laugh'; }
      } else {
        F.facedown.visible = t >= T.down && t < T.back;
        if (t >= T.work && t < T.back) { F.lid.visible = true; F.screenL.intensity = 1.2; hf = alt(t, 2.5) ? 'write2' : 'write'; }
        else if (t >= T.down && t < T.work) hf = 'sit';
        else if (t >= T.back) hf = alt(t, 2.5) ? 'talk' : 'talk2';
      }
      H.root.position.set(...hp); H.frame(hf); H.face(cam, false);
      const lit = !atDad && ['phone', 'blink', 'ptalk', 'laugh'].includes(hf);
      F.phoneL.intensity = lit ? 1.0 : 0; if (lit) F.phoneL.position.copy(H.local(25, 18)).add(_v.set(.2, .05, .2));
    });
    post.dof.focus = cam.position.distanceTo(_v.set(0, 2.1, -1.0)); post.dof.aper = 2; post.dof.maxCoc = 3;
    renderer.toneMappingExposure = 1.25; post.bloom.strength = .3; post.bloom.threshold = .88;
  }
  return { scene, update };
}
