// "Le voisin": the cut-away house, two identical floors, the landing of his building at dusk. His door on the left (he
// sits on the top step beside it), hers on the right, the stairwell rail on the right front, a bulb on the ceiling. His
// 80-year-old neighbor comes up with her grocery bags. Upstairs he scrolls, earbuds in: an orange rolls away, she kneels
// to pick it up and carries on alone. Downstairs he locks his phone and carries her bags to her door. A month later:
// upstairs she walks past his "Hello!" and shuts her door; downstairs she brings him a cake.
import * as THREE from 'three';
import { PX, ramp, hex, h2, fbm, texOf, glow, woodPlanks } from './px.js';
import { mat, mesh, box } from './kit.js';
import { makePerson, walkFrame, WALK } from './people.js';
import { T, phaseAt } from './story.js';
import { seg, eio, lerp } from '/core/lib.js';

const FY = [2.25, 0];   // floor heights: [upstairs, downstairs]
function stoneTex() { const P = new PX(64, 32), R = ramp(['#1a1816', '#2a2622', '#3a342e', '#4a433a'], .45); P.fill((x, y) => { const row = y >> 3, off = (row % 2) * 6, edge = (y % 8 === 0) || ((x + off) % 12 === 0); return R(edge ? .15 : .5 + (h2(x >> 2, y >> 2, 3) - .5) * .4, x, y); }); return P.done(); }
function plasterTex(s) { const P = new PX(64, 64), up = ramp(['#6a6450', '#7a7460', '#8a8470', '#9a9480'], .45), lo = ramp(['#3a4a40', '#465a4e', '#52665a', '#5e7266'], .45); P.fill((x, y) => y < 40 ? up(.55 + (fbm(x * .2, y * .2, s) - .5) * .2 + (h2(x, y, s) - .5) * .06, x, y) : y < 42 ? [60, 50, 40] : lo(.55 + (fbm(x * .2, y * .2, s + 3) - .5) * .2, x, y)); return P.done(); }
function tileTex() { const P = new PX(64, 64); P.fill((x, y) => { const c = ((x >> 3) + (y >> 3)) % 2, n = (h2(x, y, 4) - .5) * 10; return c ? [120 + n, 70 + n, 50 + n] : [170 + n, 150 + n, 120 + n]; }); return P.done(); }
function doorTex(s) { const P = new PX(16, 32), R = ramp(['#2a1a10', '#3e2818', '#543822', '#6a482c'], .45); P.fill((x, y) => { const panel = (x > 2 && x < 13) && ((y > 3 && y < 14) || (y > 17 && y < 29)), edge = panel && (x === 3 || x === 12 || y === 4 || y === 13 || y === 18 || y === 28); return R(edge ? .2 : panel ? .65 : .45 + (h2(x, y, s) - .5) * .1, x, y); }); P.set(13, 16, [210, 180, 100]); P.set(13, 17, [210, 180, 100]); return P.done(); }

export function build() {
  const scene = new THREE.Scene(); scene.background = new THREE.Color('#070912');
  for (let i = 0; i < 40; i++) { const s = glow('#dfe8ff', .05 + h2(i, 3, 1) * .05, 1.2); s.position.set(-6 + h2(i, 1, 1) * 12, -1 + h2(i, 2, 1) * 8, -6); scene.add(s); }
  const stone = mat(stoneTex()); const found = box(3.6, 1.8, 2.6, stone); found.position.set(0, -2.05, -1.1); scene.add(found);
  const slabM = new THREE.MeshStandardMaterial({ color: '#241c18', roughness: .9 }), trimM = new THREE.MeshBasicMaterial({ color: '#d8c28e' });
  for (const y of [-.25, 2.0, 4.25]) { const s = box(3.5, .25, 2.5, slabM); s.position.set(0, y, -1.1); scene.add(s); const tr = box(3.5, .025, .02, trimM); tr.position.set(0, y + .11, .16); scene.add(tr); }
  const floors = FY.map((y0, f) => {
    const g = new THREE.Group(); g.position.y = y0; scene.add(g);
    const fl = mesh(new THREE.BoxGeometry(3.2, .02, 2.25).translate(0, .01, -1.1), mat(tileTex())); g.add(fl);
    const wM = mat(plasterTex(2 + f));
    const back = box(3.2, 2.0, .1, wM); back.position.set(0, 0, -2.25); g.add(back);
    for (const x of [-1.65, 1.65]) { const sw = box(.1, 2.0, 2.4, wM); sw.position.set(x, 0, -1.1); g.add(sw); }
    const woodM = mat(woodPlanks(48, 48, { pw: 48, len: 96, seed: 6 + f, nails: false, cols: ['#1e140e', '#33231a', '#4a3424', '#5e4430'] }));
    const frameM = new THREE.MeshStandardMaterial({ color: '#2a2018', roughness: .9 });
    // two doors: his (left), hers (right; it opens: a dark doorway behind)
    const mkDoor = (x, s) => { const d = new THREE.Mesh(new THREE.PlaneGeometry(.5, 1.05), new THREE.MeshStandardMaterial({ map: texOf(doorTex(s)), roughness: .8 })); d.position.set(x, .53, -2.185); g.add(d);
      for (const [w, h, dx, y] of [[.6, .05, 0, 1.08], [.05, 1.08, -.28, .54], [.05, 1.08, .28, .54]]) { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, .04), frameM); b.position.set(x + dx, y, -2.18); g.add(b); } return d; };
    mkDoor(-.35, 1 + f); const herDoor = mkDoor(.75, 3 + f);
    const doorway = new THREE.Mesh(new THREE.PlaneGeometry(.5, 1.05), new THREE.MeshBasicMaterial({ color: '#0c0a0c' })); doorway.position.set(.75, .53, -2.19); g.add(doorway);
    const mat2 = box(.5, .01, .25, new THREE.MeshStandardMaterial({ color: '#5a4a3a', roughness: 1 })); mat2.position.set(.75, .02, -1.95); g.add(mat2);
    // the top step where he sits, the stairwell rail, a small window, the bulb
    const step = box(.6, .4, .4, mat(stoneTex())); step.position.set(-.95, 0, -1.45); g.add(step);
    const hole = box(.65, .012, .7, new THREE.MeshBasicMaterial({ color: '#0a0808' })); hole.position.set(1.25, .012, -.55); g.add(hole);
    const rail = box(.75, .04, .04, woodM); rail.position.set(1.22, .9, -.9); g.add(rail);
    for (let k = 0; k < 5; k++) { const b = box(.025, .9, .025, frameM); b.position.set(.9 + k * .16, 0, -.9); g.add(b); }
    const win = new THREE.Mesh(new THREE.PlaneGeometry(.4, .5), new THREE.MeshBasicMaterial({ color: '#2a3a6a' })); win.position.set(1.35, 1.35, -2.19); g.add(win);
    const bulbG = glow('#ffd8a0', .3, 1.0); bulbG.position.set(.2, 1.92, -1.3); g.add(bulbG);
    const cord = box(.01, .1, .01, new THREE.MeshBasicMaterial({ color: '#1a1410' })); cord.position.set(.2, 1.95, -1.3); g.add(cord);
    const lightF = new THREE.PointLight('#ffe0b8', 2.8, 3.6, 1.3); lightF.position.set(0, 1.35, -.45); g.add(lightF);
    const stairL = new THREE.PointLight('#ffe0b8', 1.8, 2.2, 1.3); stairL.position.set(1.1, 1.3, -.2); g.add(stairL);
    // props: two grocery bags (with greens), an orange, a cake
    const bagM = new THREE.MeshStandardMaterial({ color: '#b08a5a', roughness: .9 }), greenM = new THREE.MeshStandardMaterial({ color: '#5a7a3a', roughness: .9 });
    const bags = new THREE.Group(); for (const dx of [0, .17]) { const b = box(.14, .2, .1, bagM); b.position.set(dx, 0, 0); bags.add(b); const v = box(.06, .06, .04, greenM); v.position.set(dx - .02, .2, 0); bags.add(v); } g.add(bags);
    const orange = new THREE.Mesh(new THREE.SphereGeometry(.035, 10, 8), new THREE.MeshStandardMaterial({ color: '#d88a30', roughness: .6 })); orange.visible = false; g.add(orange);
    const cake = new THREE.Group(); const pl = new THREE.Mesh(new THREE.CylinderGeometry(.11, .1, .015, 16), new THREE.MeshStandardMaterial({ color: '#f2efe8', roughness: .4 })); cake.add(pl);
    const cb = new THREE.Mesh(new THREE.CylinderGeometry(.08, .08, .07, 16), new THREE.MeshStandardMaterial({ color: '#7a4a2a', roughness: .8 })); cb.position.y = .04; cake.add(cb);
    const ct = new THREE.Mesh(new THREE.CylinderGeometry(.082, .082, .015, 16), new THREE.MeshStandardMaterial({ color: '#f4ecdc', roughness: .6 })); ct.position.y = .08; cake.add(ct); cake.visible = false; g.add(cake);
    // —— him, his neighbor ——
    const hero = makePerson({ top: 'red', bottom: 'grey', hair: 'hairDark', shoe: 'sneaker', buds: f === 0 ? 1 : 0 }, {
      phone: { pose: 'phone' }, blink: { pose: 'phone', blink: 1 }, ptalk: { pose: 'phone', mouth: 1 },
      sit: { pose: 'sit', smile: 1 }, stand: { pose: 'stand', smile: 1 }, talk: { pose: 'talk', mouth: 1, smile: 1 }, wave: { pose: 'wave', smile: 1 }, ...WALK,
    });
    const nb = makePerson({ top: 'purple', bottom: 'beige', dress: 1, hair: 'hairWhite', hairStyle: 'bun', skin: 'skinOld', hunch: 1, shoe: 'shoe' }, {
      stand: { pose: 'stand' }, smile: { pose: 'stand', smile: 1 }, talk: { pose: 'talk', mouth: 1, smile: 1 }, wave: { pose: 'wave', smile: 1 }, kneel: { pose: 'kneel' }, sad: { pose: 'stand', blink: 1 }, ...WALK,
    });
    for (const P of [hero, nb]) { P.shadow.visible = false; g.add(P.root); }
    const phoneL = new THREE.PointLight('#8fc0ff', 1.0, 1.4, 2); g.add(phoneL);
    return { g, herDoor, bags, orange, cake, hero, nb, phoneL };
  });
  scene.add(new THREE.HemisphereLight('#7080b0', '#1c1418', 1.3));
  const fill = new THREE.PointLight('#c0c8e8', 3.0, 20, 1.2); fill.position.set(0, 2.3, 5); scene.add(fill);
  const _v = new THREE.Vector3(), alt = (t, r, k = 0) => Math.floor(t * r + k) % 2, slow = t => walkFrame(t * .6);
  const STEP = [-.95, .02, -1.4], STAIRS = [1.3, 0, -.7], HERDOOR = [.75, 0, -1.75];
  const path = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)];

  function update(t, shot, cam, post, renderer) {
    const u = eio(seg(t, 0, T.end)); cam.position.set(0, 2.17, lerp(13.2, 12.9, u)); cam.lookAt(0, 2.17, -1); cam.fov = 24.0; cam.updateProjectionMatrix();
    const ph = phaseAt(t);
    floors.forEach((F, f) => {
      const up = f === 0, H = F.hero, N = F.nb;
      let hp = STEP, hf = t % 2.9 < .1 ? 'blink' : 'phone', hflip = false, hv = true;
      let np = STAIRS, nf = 'stand', nflip = true, nv = true, bagsOn = 'nb', doorOpen = false;
      F.orange.visible = false; F.cake.visible = false;
      if (ph <= 3) {
        // she comes up the stairs with her bags
        const kin = seg(t, .3, 2.6); np = path(STAIRS, [1.05, 0, -1.2], kin); nf = kin < 1 ? slow(t) : 'stand';
        if (up) {
          if (t >= T.drop && t < 4.8) {   // an orange rolls away; she kneels to pick it up, alone
            const k = eio(seg(t, T.drop, 4.0)); F.orange.visible = t < 4.4; F.orange.position.set(lerp(1.0, .3, k), .035, lerp(-1.15, -1.0, k));
            if (t >= 3.6) { const kk = seg(t, 3.6, 4.0); np = path([1.05, 0, -1.2], [.42, 0, -1.02], kk); nf = kk < 1 ? slow(t) : 'kneel'; }
            bagsOn = 'floor';
          } else if (t >= 4.8 && ph <= 2) { const kk = seg(t, 4.8, 6.2); np = path([.42, 0, -1.02], HERDOOR, kk); nf = slow(t); nflip = false; }
          else if (ph === 3) { np = HERDOOR; doorOpen = t >= 6.2 && t < 7.0; nv = t < 6.6; nf = 'stand'; nflip = false; }
        } else {
          if (t >= T.lock && t < T.stand) hf = 'sit';
          else if (t >= T.stand && t < 3.0) { const k = seg(t, T.help, 2.9); hp = path(STEP, [.62, 0, -1.25], k); hf = k > 0 && k < 1 ? walkFrame(t) : 'stand'; }
          else if (ph === 1) { const k = seg(t, 3.0, 4.4); hp = path([.62, 0, -1.25], [.12, 0, -1.55], k); np = path([1.05, 0, -1.2], [.85, 0, -1.7], k); hf = k < 1 ? walkFrame(t) : 'talk'; nf = k < 1 ? slow(t) : 'talk'; bagsOn = 'hero'; }
          else if (ph === 2) { hp = [.12, 0, -1.55]; np = HERDOOR; hf = alt(t, 2.5) ? 'wave' : 'stand'; nf = alt(t, 2.5, 1) ? 'wave' : 'smile'; nflip = true; bagsOn = 'door'; }
          else if (ph === 3) { hp = STEP; hf = 'sit'; np = HERDOOR; doorOpen = t < 7.0; nv = t < 6.6; bagsOn = 'none'; }
        }
      } else {
        // a month later: she comes up the stairs again
        bagsOn = 'none';
        if (up) {
          const k = seg(t, T.back, 10.6); np = path(STAIRS, HERDOOR, k); nf = k < 1 ? slow(t) : 'sad'; nflip = !(k > .55);
          if (t >= 8.2 && t < 13.9 && alt(t, 3)) hf = 'ptalk';
          doorOpen = t >= 11.2 && t < 12.0; nv = t < 11.6;
        } else {
          hf = 'sit'; F.cake.visible = true;
          const k = seg(t, T.back, 10.8); np = path(STAIRS, [-.3, 0, -1.2], k); nf = k < 1 ? slow(t) : (t >= 14.2 && t < 16.9 && alt(t, 3) ? 'talk' : 'smile');
          if (t >= 13.4) { hp = [-.95, 0, -1.3]; hf = t >= 14.2 && alt(t, 3, 1) ? 'talk' : 'stand'; }
          const given = t >= 14.4;
          const holder = given ? hp : np; F.cake.position.set(holder[0] + (given ? .2 : -.2), .55, holder[2] + .06);
        }
      }
      // the bags: with her, on the floor, with him, at her door
      F.bags.visible = bagsOn !== 'none';
      if (bagsOn === 'nb') F.bags.position.set(np[0] - .24, .02, np[2] + .05);
      else if (bagsOn === 'floor') F.bags.position.set(.95, .02, -1.12);
      else if (bagsOn === 'hero') F.bags.position.set(hp[0] + .14, .2, hp[2] + .05);
      else if (bagsOn === 'door') F.bags.position.set(.48, .02, -1.85);
      F.herDoor.visible = !doorOpen;
      H.root.visible = hv; H.root.position.set(...hp); H.frame(hf); H.face(cam, hflip);
      N.root.visible = nv; N.root.position.set(...np); N.frame(nf); N.face(cam, nflip);
      const lit = ['phone', 'blink', 'ptalk'].includes(hf);
      F.phoneL.intensity = lit ? 1.0 : 0; if (lit) F.phoneL.position.copy(H.local(25, 18)).add(_v.set(.2, .05, .2));
    });
    post.dof.focus = cam.position.distanceTo(_v.set(0, 2.1, -1.0)); post.dof.aper = 2; post.dof.maxCoc = 3;
    renderer.toneMappingExposure = 1.25; post.bloom.strength = .3; post.bloom.threshold = .88;
  }
  return { scene, update };
}
