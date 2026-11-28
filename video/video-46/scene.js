// "Le petit frère": the cut-away house, two identical floors, the family living room. Sunday 5 p.m., his little brother
// has a maths test tomorrow and he promised to help. Upstairs he stays on the sofa scrolling: the boy works alone at the
// desk, turns round to wait for him, falls asleep on his homework; on Monday he comes home holding 7/20. Downstairs he
// locks his phone, sits down next to him, they work, the boy gets it; on Monday he runs in holding 17/20.
import * as THREE from 'three';
import { PX, ramp, hex, h2, fbm, texOf, glow, woodPlanks } from './px.js';
import { mat, mesh, box } from './kit.js';
import { makePerson, walkFrame, WALK } from './people.js';
import { T, phaseAt } from './story.js';
import { seg, eio, lerp } from '/core/lib.js';

const FY = [2.25, 0];   // floor heights: [upstairs, downstairs]
const KID = .8;         // the little brother is drawn smaller (body) and scaled down (sprite)
function stoneTex() { const P = new PX(64, 32), R = ramp(['#1a1816', '#2a2622', '#3a342e', '#4a433a'], .45); P.fill((x, y) => { const row = y >> 3, off = (row % 2) * 6, edge = (y % 8 === 0) || ((x + off) % 12 === 0); return R(edge ? .15 : .5 + (h2(x >> 2, y >> 2, 3) - .5) * .4, x, y); }); return P.done(); }
function wallpaperTex(s) { const P = new PX(64, 64), R = ramp(['#3e3a52', '#4a4662', '#585474', '#686486'], .45); P.fill((x, y) => { const st = (x % 12) < 2; return st ? [96, 88, 122] : R(.55 + (fbm(x * .2, y * .2, s) - .5) * .2 + (h2(x, y, s) - .5) * .1, x, y); }); return P.done(); }
function sofaTex() { const P = new PX(48, 24), R = ramp(['#2a1a14', '#4a2e22', '#6a4430', '#8a5c40'], .45); P.fill((x, y) => R(.5 + (h2(x >> 1, y >> 1, 9) - .5) * .25 + ((x % 16 === 0) ? -.25 : 0), x, y)); return P.done(); }
function rugTex() { const P = new PX(48, 32), R = ramp(['#3a1e1a', '#5a2e26', '#7a4a30', '#a07040'], .45); P.fill((x, y) => { const b = Math.min(x, y, 47 - x, 31 - y); return R(b < 2 ? .85 : b < 4 ? .3 : .5 + ((x + y) % 6 === 0 ? .2 : 0) + (h2(x, y, 5) - .5) * .1, x, y); }); return P.done(); }

export function build() {
  const scene = new THREE.Scene(); scene.background = new THREE.Color('#070912');
  for (let i = 0; i < 40; i++) { const s = glow('#dfe8ff', .05 + h2(i, 3, 1) * .05, 1.2); s.position.set(-6 + h2(i, 1, 1) * 12, -1 + h2(i, 2, 1) * 8, -6); scene.add(s); }
  const stone = mat(stoneTex()); const found = box(3.6, 1.8, 2.6, stone); found.position.set(0, -2.05, -1.1); scene.add(found);
  const slabM = new THREE.MeshStandardMaterial({ color: '#241c18', roughness: .9 }), trimM = new THREE.MeshBasicMaterial({ color: '#d8c28e' });
  for (const y of [-.25, 2.0, 4.25]) { const s = box(3.5, .25, 2.5, slabM); s.position.set(0, y, -1.1); scene.add(s); const tr = box(3.5, .025, .02, trimM); tr.position.set(0, y + .11, .16); scene.add(tr); }
  const sofaT = texOf(sofaTex());
  const floors = FY.map((y0, f) => {
    const g = new THREE.Group(); g.position.y = y0; scene.add(g);
    const wood = mesh(new THREE.BoxGeometry(3.2, .02, 2.25).translate(0, .01, -1.1), mat(woodPlanks(96, 64, { pw: 6, len: 48, seed: 3 + f, cols: ['#1a120e', '#2c1e16', '#43301f', '#5a4128', '#6e5032'] }))); g.add(wood);
    const rug = new THREE.Mesh(new THREE.PlaneGeometry(1.5, .9), mat(rugTex())); rug.rotation.x = -Math.PI / 2; rug.position.set(-.55, .025, -1.0); g.add(rug);
    const wM = mat(wallpaperTex(2 + f));
    const back = box(3.2, 2.0, .1, wM); back.position.set(0, 0, -2.25); g.add(back);
    for (const x of [-1.65, 1.65]) { const sw = box(.1, 2.0, 2.4, wM); sw.position.set(x, 0, -1.1); g.add(sw); }
    // the window above the sofa (its colour tells the hour), a framed picture, a shelf of school books
    const win = new THREE.Mesh(new THREE.PlaneGeometry(.8, .58), new THREE.MeshBasicMaterial({ color: '#8cc4f0' })); win.position.set(-1.0, 1.36, -2.19); g.add(win);
    const frM = new THREE.MeshStandardMaterial({ color: '#2a2018', roughness: .9 });
    for (const [w, h, x, y] of [[.88, .05, -1.0, 1.66], [.88, .05, -1.0, 1.06], [.05, .64, -1.42, 1.36], [.05, .64, -.58, 1.36], [.03, .58, -1.0, 1.36]]) { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, .05), frM); b.position.set(x, y, -2.18); g.add(b); }
    const pic = new THREE.Mesh(new THREE.PlaneGeometry(.34, .26), new THREE.MeshStandardMaterial({ color: '#b89a6a', roughness: .9 })); pic.position.set(.15, 1.45, -2.19); g.add(pic);
    const picF = box(.4, .32, .02, frM); picF.position.set(.15, 1.29, -2.2); g.add(picF);
    const shelf = box(.7, .04, .22, frM); shelf.position.set(1.1, 1.35, -2.08); g.add(shelf);
    ['#7a2a2a', '#2a4a7a', '#3a6a3a', '#8a6a2a', '#4a3a6a'].forEach((c, i) => { const bk = box(.07, .2 + (i % 2) * .04, .16, new THREE.MeshStandardMaterial({ color: c, roughness: .9 })); bk.position.set(.84 + i * .09, 1.39, -2.08); g.add(bk); });
    // the sofa (left), facing the room
    const sM = new THREE.MeshStandardMaterial({ map: sofaT, roughness: .95 });
    const seat = box(1.2, .38, .62, sM); seat.position.set(-1.05, 0, -1.4); g.add(seat);
    const sback = box(1.2, .5, .18, sM); sback.position.set(-1.05, .38, -1.72); g.add(sback);
    for (const x of [-1.6, -.5]) { const arm = box(.14, .22, .62, sM); arm.position.set(x, .38, -1.4); g.add(arm); }
    const cush = box(.34, .26, .1, new THREE.MeshStandardMaterial({ color: '#c8a050', roughness: 1 })); cush.position.set(-1.38, .4, -1.6); cush.rotation.z = .2; g.add(cush);
    // the desk (right) with his chair, a stool beside it, the open notebook, a desk lamp
    const woodM = mat(woodPlanks(48, 48, { pw: 48, len: 96, seed: 6 + f, nails: false, cols: ['#1e140e', '#33231a', '#4a3424', '#5e4430'] }));
    const desk = box(1.05, .05, .62, woodM); desk.position.set(1.05, .72, -1.05); g.add(desk);
    for (const [x, z] of [[.6, -1.3], [1.5, -1.3], [.6, -.8], [1.5, -.8]]) { const l = box(.05, .72, .05, woodM); l.position.set(x, 0, z); g.add(l); }
    const chair = box(.36, .05, .36, woodM); chair.position.set(.42, .4, -1.0); g.add(chair);
    for (const [x, z] of [[.27, -1.15], [.57, -1.15], [.27, -.85], [.57, -.85]]) { const l = box(.04, .4, .04, woodM); l.position.set(x, 0, z); g.add(l); }
    const stool = box(.32, .05, .32, woodM); stool.position.set(-.4, .4, -1.2); g.add(stool);
    const stl = box(.06, .4, .06, woodM); stl.position.set(-.4, 0, -1.2); g.add(stl);
    const pageM = new THREE.MeshStandardMaterial({ color: '#ece6d6', roughness: .8 });
    const nbOpen = new THREE.Group(); g.add(nbOpen);
    for (const [x, r] of [[-.065, .06], [.065, -.06]]) { const pg = box(.13, .008, .18, pageM); pg.position.set(x, 0, 0); pg.rotation.z = r; nbOpen.add(pg); }
    for (let i = 0; i < 4; i++) { const ln = box(.1, .002, .006, new THREE.MeshBasicMaterial({ color: '#5a6a9a' })); ln.position.set(.065, .012, -.06 + i * .04); nbOpen.add(ln); }
    nbOpen.position.set(.85, .755, -1.0);
    const nbShut = box(.14, .025, .19, new THREE.MeshStandardMaterial({ color: '#2a4a8a', roughness: .7 })); nbShut.position.set(.9, .745, -1.05); g.add(nbShut);
    const lampB = box(.06, .32, .06, new THREE.MeshStandardMaterial({ color: '#202028' })); lampB.position.set(1.42, .745, -1.25); g.add(lampB);
    const lampG = glow('#ffc070', .3, 1.0); lampG.position.set(1.36, 1.1, -1.2); g.add(lampG);
    const deskL = new THREE.PointLight('#ffd098', 0, 2.2, 1.4); deskL.position.set(1.0, 1.25, -.5); g.add(deskL);
    const facedown = box(.08, .015, .15, new THREE.MeshStandardMaterial({ color: '#16161c', roughness: .4 })); facedown.position.set(-.5, .505, -1.35); facedown.visible = false; g.add(facedown);
    const paper = new THREE.Mesh(new THREE.PlaneGeometry(.16, .2), new THREE.MeshStandardMaterial({ color: '#f2ecdc', roughness: .9, side: THREE.DoubleSide })); paper.visible = false; g.add(paper);
    const mark = new THREE.Mesh(new THREE.PlaneGeometry(.07, .05), new THREE.MeshBasicMaterial({ color: f ? '#2a7a3a' : '#b02020' })); mark.visible = false; g.add(mark);
    // lights in front of the characters (z ≈ -.4) so the sprites are lit
    const lampL = new THREE.PointLight('#fff0dc', 2.6, 3.4, 1.3); lampL.position.set(-.1, 1.5, -.4); g.add(lampL);
    // —— him and his little brother ——
    const hero = makePerson({ top: 'red', bottom: 'grey', hair: 'hairDark', shoe: 'sneaker' }, {
      phone: { pose: 'phone' }, blink: { pose: 'phone', blink: 1 }, ptalk: { pose: 'phone', mouth: 1 },
      sit: { pose: 'sit', smile: 1 }, point: { pose: 'sitpoint', smile: 1 }, point2: { pose: 'sitpoint', mouth: 1, smile: 1 },
      sclap: { pose: 'sitclap', smile: 1 }, stand: { pose: 'stand', smile: 1 }, ...WALK,
    });
    const bro = makePerson({ top: 'mustard', bottom: 'jean', hair: 'hairBrown', small: 6, shoe: 'sneaker' }, {
      write: { pose: 'write' }, write2: { pose: 'write', blink: 1 }, look: { pose: 'look', nophone: 1 }, lookb: { pose: 'look', nophone: 1, blink: 1 },
      doze: { pose: 'write', doze: 1, blink: 1 }, sclap: { pose: 'sitclap', smile: 1 }, swrite: { pose: 'write', smile: 1 },
      wave: { pose: 'wave', smile: 1 }, hold: { pose: 'push' }, holdt: { pose: 'push', mouth: 1 }, holds: { pose: 'push', smile: 1 },
      holdst: { pose: 'push', smile: 1, mouth: 1 }, sad: { pose: 'stand', blink: 1 }, ...WALK,
    });
    bro.root.scale.setScalar(KID);
    for (const P of [hero, bro]) { P.shadow.visible = false; g.add(P.root); }
    const phoneL = new THREE.PointLight('#8fc0ff', 1.0, 1.4, 2); g.add(phoneL);
    return { g, win, nbOpen, nbShut, lampG, deskL, facedown, paper, mark, lampL, hero, bro, phoneL };
  });
  scene.add(new THREE.HemisphereLight('#7080b0', '#1c1418', 1.3));
  const fill = new THREE.PointLight('#c0c8e8', 3.0, 20, 1.2); fill.position.set(0, 2.3, 5); scene.add(fill);
  const _v = new THREE.Vector3(), alt = (t, r, k = 0) => Math.floor(t * r + k) % 2;
  const WIN = ['#8cc4f0', '#f0a868', '#3a4a8a', '#121a3a', '#9cccf0', '#9cccf0'];   // 5 p.m., 6, 7, 9, Monday 5 p.m.
  const kidAt = (B, px, py) => { const v = B.local(px, py); return v.sub(B.root.position).multiplyScalar(KID).add(B.root.position); };

  function update(t, shot, cam, post, renderer) {
    const u = eio(seg(t, 0, T.end)); cam.position.set(0, 2.17, lerp(13.2, 12.9, u)); cam.lookAt(0, 2.17, -1); cam.fov = 24.0; cam.updateProjectionMatrix();
    const ph = phaseAt(t), verdict = ph >= 5;
    floors.forEach((F, f) => {
      const up = f === 0, H = F.hero, B = F.bro;
      F.win.material.color.set(WIN[ph]);
      const evening = ph === 2 || ph === 3;
      F.lampG.visible = evening; F.deskL.intensity = evening ? 1.6 : 0; F.lampL.intensity = ph === 3 ? 1.6 : 2.6;
      F.paper.visible = false; F.mark.visible = false; F.nbOpen.visible = ph <= 3 && !(ph === 3 && !up); F.nbShut.visible = !F.nbOpen.visible && ph <= 3;
      F.facedown.visible = !up && t >= T.down;
      // him: on the sofa (upstairs always; downstairs until he gets up, and again on Monday)
      let hp = [-1.05, .02, -1.2], hf = t % 2.9 < .1 ? 'blink' : 'phone', hflip = false;
      // the boy: at the desk chair, turned round to look at his big brother
      let bp = [.42, .02, -.98], bf = 'look', bflip = true, bv = true, hold = false;
      if (ph === 0) {
        if (!up && t >= T.down) {
          const k = seg(t, T.leave, 2.9); hf = k > 0 && k < 1 ? walkFrame(t) : (k >= 1 ? 'sit' : 'stand');
          hp = k >= 1 ? [-.4, .02, -1.2] : [lerp(-1.05, -.4, k), 0, lerp(-1.2, -1.15, k)];
          if (t >= T.leave) { bf = 'write'; bflip = false; }
        }
      } else if (ph <= 3) {
        if (up) {
          if (ph === 1) { bf = alt(t, 2.5) ? 'write2' : 'write'; bflip = false; }
          else if (ph === 2) { bf = alt(t, 1.2) ? 'lookb' : 'look'; bflip = true; }
          else { bf = 'doze'; bflip = false; }
        } else {
          hp = [-.4, .02, -1.2];
          if (ph === 1) { hf = alt(t, 2.5) ? 'point2' : 'point'; bf = alt(t, 2.5, 1) ? 'write' : 'swrite'; bflip = false; }
          else if (ph === 2) { hf = 'sit'; bf = alt(t, 3) ? 'sclap' : 'swrite'; bflip = false; }
          else { hf = 'sit'; bp = [.55, 0, -.85]; bf = 'wave'; bflip = true; }
        }
      } else {             // Monday 5 p.m.: he comes home with his test
        const k = seg(t, T.home, T.home + .8), x1 = up ? -.15 : -.05;
        bp = [lerp(1.5, x1, k), 0, lerp(-.8, -.95, k)]; bflip = true;
        if (k < 1) bf = walkFrame(t);
        else if (up) { bf = verdict ? 'sad' : (t >= 8.2 && t < 11.0 && alt(t, 3)) ? 'holdt' : 'hold'; hold = !verdict; }
        else { bf = t >= 14.2 && t < 16.9 && alt(t, 3) ? 'holdst' : 'holds'; hold = true; }
        if (up) hf = t >= 11.1 && t < 13.9 && alt(t, 3) ? 'ptalk' : hf;
        else { hp = [-1.05, .02, -1.2]; hf = verdict ? (alt(t, 3) ? 'sclap' : 'sit') : 'sit'; }
      }
      B.root.visible = bv; B.root.position.set(...bp); B.frame(bf); B.face(cam, bflip);
      H.root.position.set(...hp); H.frame(hf); H.face(cam, hflip);
      if (hold) {   // the marked test, held out to his big brother
        F.paper.visible = true; F.paper.position.copy(kidAt(B, 27, 24)).add(_v.set(-.04, 0, .06)); F.paper.rotation.set(0, B.root.rotation.y, .08);
        F.mark.visible = true; F.mark.position.copy(F.paper.position).add(_v.set(-.03, .05, .005)); F.mark.rotation.copy(F.paper.rotation);
      }
      const lit = ['phone', 'blink', 'ptalk'].includes(hf);
      F.phoneL.intensity = lit ? 1.0 : 0; if (lit) F.phoneL.position.copy(H.local(25, 18)).add(_v.set(.2, .05, .2));
    });
    post.dof.focus = cam.position.distanceTo(_v.set(0, 2.1, -1.0)); post.dof.aper = 2; post.dof.maxCoc = 3;
    renderer.toneMappingExposure = 1.25; post.bloom.strength = .3; post.bloom.threshold = .88;
  }
  return { scene, update };
}
