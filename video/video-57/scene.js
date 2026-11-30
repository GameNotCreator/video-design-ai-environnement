// "Le chat": the cut-away house, two identical floors, his living room at dusk. A sofa in the middle, a side table and a
// lamp on the left, the cat's basket on the right. His cat comes with a piece of string in its mouth. Upstairs he scrolls:
// the cat paws at his leg, gives up and goes to sleep alone in its basket, its back turned to him, and a month later it
// ignores him. Downstairs he locks his phone and plays with it on the rug (a ball of wool); that evening it sleeps on his
// lap, and a month later it is still there.
import * as THREE from 'three';
import { PX, ramp, hex, h2, fbm, texOf, glow, woodPlanks } from './px.js';
import { mat, mesh, box } from './kit.js';
import { makePerson } from './people.js';
import { makeCat } from './cat.js';
import { T, phaseAt } from './story.js';
import { seg, eio, lerp } from '/core/lib.js';

const FY = [2.25, 0];   // floor heights: [upstairs, downstairs]
function stoneTex() { const P = new PX(64, 32), R = ramp(['#1a1816', '#2a2622', '#3a342e', '#4a433a'], .45); P.fill((x, y) => { const row = y >> 3, off = (row % 2) * 6, edge = (y % 8 === 0) || ((x + off) % 12 === 0); return R(edge ? .15 : .5 + (h2(x >> 2, y >> 2, 3) - .5) * .4, x, y); }); return P.done(); }
function wallpaperTex(s) { const P = new PX(64, 64), R = ramp(['#3a3a4a', '#464658', '#545468', '#626278'], .45); P.fill((x, y) => { const f = ((x + 8) % 16 < 2 && (y + (x >> 4) * 8) % 16 < 2); return f ? [150, 140, 120] : R(.55 + (fbm(x * .2, y * .2, s) - .5) * .15 + (h2(x, y, s) - .5) * .08, x, y); }); return P.done(); }
function rugTex() { const P = new PX(48, 28), R = ramp(['#4a3a30', '#6a5040', '#8a6a50', '#a88664'], .45); P.fill((x, y) => { const b = x < 2 || x > 45 || y < 2 || y > 25, d = (x + y) % 6 === 0 || (x - y + 60) % 6 === 0; return R(b ? .2 : d ? .75 : .5, x, y); }); return P.done(); }
function sofaTex() { const P = new PX(32, 16), R = ramp(['#24303a', '#33424e', '#445664', '#566a78'], .45); P.fill((x, y) => R(.5 + (h2(x, y, 5) - .5) * .25 - (x % 8 === 0 ? .2 : 0), x, y)); return P.done(); }

export function build() {
  const scene = new THREE.Scene(); scene.background = new THREE.Color('#070912');
  for (let i = 0; i < 40; i++) { const s = glow('#dfe8ff', .05 + h2(i, 3, 1) * .05, 1.2); s.position.set(-6 + h2(i, 1, 1) * 12, -1 + h2(i, 2, 1) * 8, -6); scene.add(s); }
  const stone = mat(stoneTex()); const found = box(3.6, 1.8, 2.6, stone); found.position.set(0, -2.05, -1.1); scene.add(found);
  const slabM = new THREE.MeshStandardMaterial({ color: '#241c18', roughness: .9 }), trimM = new THREE.MeshBasicMaterial({ color: '#d8c28e' });
  for (const y of [-.25, 2.0, 4.25]) { const s = box(3.5, .25, 2.5, slabM); s.position.set(0, y, -1.1); scene.add(s); const tr = box(3.5, .025, .02, trimM); tr.position.set(0, y + .11, .16); scene.add(tr); }
  const rugT = texOf(rugTex()), sofaM = mat(sofaTex());
  const floors = FY.map((y0, f) => {
    const g = new THREE.Group(); g.position.y = y0; scene.add(g);
    const wood = mesh(new THREE.BoxGeometry(3.2, .02, 2.25).translate(0, .01, -1.1), mat(woodPlanks(96, 64, { pw: 6, len: 48, seed: 3 + f, cols: ['#1a120e', '#2c1e16', '#43301f', '#5a4128', '#6e5032'] }))); g.add(wood);
    const wM = mat(wallpaperTex(2 + f));
    const back = box(3.2, 2.0, .1, wM); back.position.set(0, 0, -2.25); g.add(back);
    for (const x of [-1.65, 1.65]) { const sw = box(.1, 2.0, 2.4, wM); sw.position.set(x, 0, -1.1); g.add(sw); }
    // the window at dusk
    const win = new THREE.Mesh(new THREE.PlaneGeometry(.7, .55), new THREE.MeshBasicMaterial({ color: '#2a3a6a' })); win.position.set(.75, 1.4, -2.19); g.add(win);
    const frM = new THREE.MeshStandardMaterial({ color: '#2a2018', roughness: .9 });
    for (const [w, h, x, y] of [[.78, .05, .75, 1.68], [.78, .05, .75, 1.12], [.05, .6, .38, 1.4], [.05, .6, 1.12, 1.4], [.03, .55, .75, 1.4]]) { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, .05), frM); b.position.set(x, y, -2.18); g.add(b); }
    // a picture frame, the rug
    const pic = new THREE.Mesh(new THREE.PlaneGeometry(.36, .28), new THREE.MeshStandardMaterial({ color: '#7a6a50', roughness: .9 })); pic.position.set(-.55, 1.45, -2.19); g.add(pic);
    const pf = box(.4, .32, .02, frM); pf.position.set(-.55, 1.29, -2.2); g.add(pf);
    const rug = new THREE.Mesh(new THREE.PlaneGeometry(1.6, .9), new THREE.MeshStandardMaterial({ map: rugT, roughness: 1 })); rug.rotation.x = -Math.PI / 2; rug.position.set(.1, .025, -.95); g.add(rug);
    // the sofa
    const base = box(1.3, .38, .55, sofaM); base.position.set(-.1, 0, -1.55); g.add(base);
    const cush = box(1.24, .06, .5, sofaM); cush.position.set(-.1, .38, -1.52); g.add(cush);
    const bk = box(1.3, .5, .14, sofaM); bk.position.set(-.1, .38, -1.8); g.add(bk);
    for (const x of [-.71, .51]) { const a = box(.12, .22, .55, sofaM); a.position.set(x, .38, -1.55); g.add(a); }
    // the side table and the lamp
    const woodM = mat(woodPlanks(48, 48, { pw: 48, len: 96, seed: 6 + f, nails: false, cols: ['#1e140e', '#33231a', '#4a3424', '#5e4430'] }));
    const st = box(.32, .46, .32, woodM); st.position.set(-1.05, 0, -1.55); g.add(st);
    const lampB = box(.05, .3, .05, new THREE.MeshStandardMaterial({ color: '#202028' })); lampB.position.set(-1.1, .46, -1.6); g.add(lampB);
    const shade = new THREE.Mesh(new THREE.CylinderGeometry(.08, .13, .14, 12), new THREE.MeshStandardMaterial({ color: '#d8c8a0', roughness: .8, emissive: '#5a4020' })); shade.position.set(-1.1, .82, -1.6); g.add(shade);
    const lampG = glow('#ffc070', .34, 1.0); lampG.position.set(-1.1, .8, -1.55); g.add(lampG);
    const facedown = box(.08, .015, .15, new THREE.MeshStandardMaterial({ color: '#16161c', roughness: .4 })); facedown.position.set(-.98, .465, -1.48); facedown.visible = false; g.add(facedown);
    // the cat's basket
    const basket = new THREE.Mesh(new THREE.CylinderGeometry(.24, .2, .1, 16), new THREE.MeshStandardMaterial({ color: '#8a6a40', roughness: .9 })); basket.position.set(1.05, .05, -1.35); g.add(basket);
    const pad = new THREE.Mesh(new THREE.CylinderGeometry(.2, .2, .02, 16), new THREE.MeshStandardMaterial({ color: '#b8a8c0', roughness: 1 })); pad.position.set(1.05, .1, -1.35); g.add(pad);
    // the ball of wool (downstairs, they play)
    const wool = new THREE.Mesh(new THREE.SphereGeometry(.05, 10, 8), new THREE.MeshStandardMaterial({ color: '#5a7aa8', roughness: 1 })); wool.visible = false; g.add(wool);
    const lampL = new THREE.PointLight('#ffd8a0', 2.6, 3.4, 1.3); lampL.position.set(-.3, 1.35, -.55); g.add(lampL);
    // —— him, his cat ——
    const hero = makePerson({ top: 'red', bottom: 'grey', hair: 'hairDark', shoe: 'sneaker' }, {
      phone: { pose: 'phone' }, blink: { pose: 'phone', blink: 1 }, ptalk: { pose: 'phone', mouth: 1 }, laugh: { pose: 'sitlaugh' },
      sit: { pose: 'sit', smile: 1 }, pet: { pose: 'sit', smile: 1, blink: 1 }, talk: { pose: 'sittalk', mouth: 1, smile: 1 },
      kneel: { pose: 'kneel', open: 1, smile: 1 }, kneel2: { pose: 'kneel', smile: 1, mouth: 1 },
    });
    const cat = makeCat({
      str: { pose: 'sit', string: 1, look: 1 }, sit: { pose: 'sit', look: 1 }, sad: { pose: 'sit', sad: 1 }, stand: { pose: 'stand' },
      play: { pose: 'play' }, lie: { pose: 'lie' }, w0: { pose: 'walk', step: 0 }, w1: { pose: 'walk', step: 1 }, w2: { pose: 'walk', step: 2 }, w3: { pose: 'walk', step: 3 },
    });
    hero.shadow.visible = false; g.add(hero.root); cat.shadow.visible = false; g.add(cat.root);
    const phoneL = new THREE.PointLight('#8fc0ff', 1.0, 1.4, 2); g.add(phoneL);
    return { g, facedown, wool, hero, cat, phoneL };
  });
  scene.add(new THREE.HemisphereLight('#7080b0', '#1c1418', 1.3));
  const fill = new THREE.PointLight('#c0c8e8', 3.0, 20, 1.2); fill.position.set(0, 2.3, 5); scene.add(fill);
  const _v = new THREE.Vector3(), alt = (t, r, k = 0) => Math.floor(t * r + k) % 2, cwalk = t => 'w' + (Math.floor(t * 8) % 4);
  const SOFA = [-.2, 0, -1.5], FRONT = [.42, 0, -1.0], LEG = [.2, 0, -1.22], BASKET = [1.05, .1, -1.35], LAP = [-.06, .36, -1.36], KNEEL = [-.15, .02, -.95];

  function update(t, shot, cam, post, renderer) {
    const u = eio(seg(t, 0, T.end)); cam.position.set(0, 2.17, lerp(13.2, 12.9, u)); cam.lookAt(0, 2.17, -1); cam.fov = 24.0; cam.updateProjectionMatrix();
    const ph = phaseAt(t);
    floors.forEach((F, f) => {
      const up = f === 0, H = F.hero, C = F.cat;
      let hp = SOFA, hf = t % 2.9 < .1 ? 'blink' : 'phone', cp = FRONT, cf = 'str', cflip = true, cs = .85;
      F.wool.visible = false;
      if (up) {
        F.facedown.visible = false;
        if (ph === 1) { cp = LEG; cf = alt(t, 3) ? 'play' : 'stand'; }
        else if (ph === 2) { cf = 'sad'; hf = 'laugh'; }
        else if (ph >= 3) {   // it gives up and goes to sleep alone, its back to him
          const k = seg(t, T.away, T.away + .8);
          if (k < 1) { cp = [lerp(FRONT[0], BASKET[0], k), 0, lerp(FRONT[2], BASKET[2], k)]; cf = cwalk(t); cflip = false; }
          else { cp = BASKET; cf = 'lie'; cflip = false; }
          if (ph >= 4 && t >= 8.2 && t < 13.9 && alt(t, 3)) hf = 'ptalk';
        }
      } else {
        F.facedown.visible = t >= T.down;
        if (t >= T.down && ph === 0) hf = 'sit';
        else if (ph === 1) { hp = KNEEL; hf = 'kneel'; cp = FRONT; cf = alt(t, 3) ? 'play' : 'stand';
          F.wool.visible = true; F.wool.position.set(.15, .05, -.95); }
        else if (ph === 2) {   // it chases the ball of wool
          hp = KNEEL; hf = alt(t, 2.5) ? 'kneel2' : 'kneel';
          const k = (Math.sin((t - 4.6) * 3.2) + 1) / 2; F.wool.visible = true; F.wool.position.set(lerp(.15, .75, k), .05, -.9);
          cp = [lerp(.35, .95, k) + .12, 0, -.95]; cf = Math.cos((t - 4.6) * 3.2) > 0 ? cwalk(t) : 'play'; cflip = Math.cos((t - 4.6) * 3.2) < 0;
        }
        else if (ph >= 3) {   // asleep on his lap
          cp = LAP; cf = 'lie'; cflip = false; cs = .7;
          hf = ph >= 5 && t >= 14.2 && t < 16.9 && alt(t, 3) ? 'talk' : (alt(t, 1.5) ? 'pet' : 'sit');
        }
      }
      H.root.position.set(...hp); H.frame(hf); H.face(cam, false);
      C.root.position.set(...cp); C.root.scale.setScalar(cs); C.frame(cf); C.face(cam, cflip);
      const lit = ['phone', 'blink', 'ptalk', 'laugh'].includes(hf);
      F.phoneL.intensity = lit ? 1.0 : 0; if (lit) F.phoneL.position.copy(H.local(25, 18)).add(_v.set(.2, .05, .2));
    });
    post.dof.focus = cam.position.distanceTo(_v.set(0, 2.1, -1.0)); post.dof.aper = 2; post.dof.maxCoc = 3;
    renderer.toneMappingExposure = 1.25; post.bloom.strength = .3; post.bloom.threshold = .88;
  }
  return { scene, update };
}
