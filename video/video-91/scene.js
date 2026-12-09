// "La cabane": the cut-away house, two identical floors, the living room on a Wednesday. The sofa on the right under the
// window, the floor lamp in the corner, two chairs on the left, the door at the back left. His little cousin Léa, six,
// holds out a blanket: "On fait une cabane ?".
// Phase 0, the afternoon: upstairs he scrolls on the sofa ("Après, promis."); she tries alone, the blanket slides off the
// chairs and falls. Downstairs he locks his phone, they drape the blanket over the two chairs, she kneels inside, he kneels
// at the entrance and switches on a flashlight.
// Phase 1, 6 p.m. (night at the window): her mother comes in by the door. Upstairs Léa is asleep on a chair under the
// fallen blanket, he still scrolls. Downstairs the fort glows; Léa runs to her mother; he winks.
import * as THREE from 'three';
import { PX, ramp, h2, fbm, glow, woodPlanks, texOf } from './px.js';
import { mat, mesh, box } from './kit.js';
import { makePerson, walkFrame, WALK } from './people.js';
import { T, phaseAt } from './story.js';
import { seg, eio, eo, lerp } from '/core/lib.js';

const FY = [2.25, 0];   // floor heights: [upstairs, downstairs]
const KID = .65;        // Léa is drawn smaller (body) and scaled down (sprite)
function stoneTex() { const P = new PX(64, 32), R = ramp(['#1a1816', '#2a2622', '#3a342e', '#4a433a'], .45); P.fill((x, y) => { const row = y >> 3, off = (row % 2) * 6, edge = (y % 8 === 0) || ((x + off) % 12 === 0); return R(edge ? .15 : .5 + (h2(x >> 2, y >> 2, 3) - .5) * .4, x, y); }); return P.done(); }
function wallpaperTex(s) { const P = new PX(64, 64), R = ramp(['#3a4250', '#465062', '#525e72', '#5e6a80'], .45); P.fill((x, y) => { const f = (x % 16 === 0); return f ? [100, 110, 130] : R(.55 + (fbm(x * .2, y * .2, s) - .5) * .15 + (h2(x, y, s) - .5) * .08, x, y); }); return P.done(); }
function sofaTex() { const P = new PX(32, 16), R = ramp(['#4a3a2e', '#5e4a3a', '#745c48', '#8a6e56'], .45); P.fill((x, y) => R(.5 + (h2(x, y, 5) - .5) * .25 - (x % 8 === 0 ? .2 : 0), x, y)); return P.done(); }
// the blanket: a plaid, teal and cream with a mustard thread
function plaidTex() { const P = new PX(32, 32); P.fill((x, y) => { const a = (x >> 3) % 2, b = (y >> 3) % 2, th = (x % 8 === 4) || (y % 8 === 4);
  let c = a && b ? [40, 98, 112] : (a || b) ? [140, 170, 168] : [226, 218, 196]; if (th) c = [196, 160, 64]; const n = (h2(x, y, 3) - .5) * 14; return c.map(v => v + n); }); return P.done(); }
// through the window: the afternoon sky over the roofs, or the night at 6 p.m. in December
function windowTex(day) { const P = new PX(24, 20); P.fill((x, y) => { const k = y / 20; let c = day ? [150 + k * 40, 190 + k * 30, 232] : [18 + k * 14, 24 + k * 16, 54 + k * 18];
  const roof = 13 - Math.round(h2(x >> 2, 1, 5) * 4); if (y > roof) c = day ? [120, 128, 150] : [16, 18, 30];
  if (!day && y > roof + 2 && h2(x >> 1, y >> 1, 7) > .8) c = [220, 180, 110]; return c; }); return P.done(); }

export function build() {
  const scene = new THREE.Scene(); scene.background = new THREE.Color('#070912');
  for (let i = 0; i < 40; i++) { const s = glow('#dfe8ff', .05 + h2(i, 3, 1) * .05, 1.2); s.position.set(-6 + h2(i, 1, 1) * 12, -1 + h2(i, 2, 1) * 8, -6); scene.add(s); }
  const stone = mat(stoneTex()); const found = box(3.6, 1.8, 2.6, stone); found.position.set(0, -2.05, -1.1); scene.add(found);
  const slabM = new THREE.MeshStandardMaterial({ color: '#241c18', roughness: .9 }), trimM = new THREE.MeshBasicMaterial({ color: '#d8c28e' });
  for (const y of [-.25, 2.0, 4.25]) { const s = box(3.5, .25, 2.5, slabM); s.position.set(0, y, -1.1); scene.add(s); const tr = box(3.5, .025, .02, trimM); tr.position.set(0, y + .11, .16); scene.add(tr); }
  const sofaM = mat(sofaTex()), plaidM = new THREE.MeshStandardMaterial({ map: texOf(plaidTex()), roughness: .95, side: THREE.DoubleSide });
  const winDay = texOf(windowTex(true)), winNight = texOf(windowTex(false));
  const CH = [-1.08, -.22], CZ = -1.62;   // the two chairs (x), their depth
  const floors = FY.map((y0, f) => {
    const g = new THREE.Group(); g.position.y = y0; scene.add(g);
    const wood = mesh(new THREE.BoxGeometry(3.2, .02, 2.25).translate(0, .01, -1.1), mat(woodPlanks(96, 64, { pw: 6, len: 48, seed: 3 + f, cols: ['#1a120e', '#2c1e16', '#43301f', '#5a4128', '#6e5032'] }))); g.add(wood);
    const rug = box(1.4, .006, .7, new THREE.MeshStandardMaterial({ color: '#3e4a5a', roughness: 1 })); rug.position.set(-.55, .02, -1.3); g.add(rug);
    const wM = mat(wallpaperTex(2 + f));
    const back = box(3.2, 2.0, .1, wM); back.position.set(0, 0, -2.25); g.add(back);
    for (const x of [-1.65, 1.65]) { const sw = box(.1, 2.0, 2.4, wM); sw.position.set(x, 0, -1.1); g.add(sw); }
    const frM = new THREE.MeshStandardMaterial({ color: '#2a2018', roughness: .9 });
    const winM = new THREE.MeshBasicMaterial({ map: winDay, color: '#e8e8e8' });
    const win = new THREE.Mesh(new THREE.PlaneGeometry(.6, .5), winM); win.position.set(.6, 1.42, -2.19); g.add(win);
    for (const [w, h, x, y] of [[.68, .05, .6, 1.67], [.68, .05, .6, 1.17], [.05, .55, .28, 1.42], [.05, .55, .92, 1.42], [.6, .03, .6, 1.42]]) { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, .05), frM); b.position.set(x, y, -2.18); g.add(b); }
    const woodM = mat(woodPlanks(48, 48, { pw: 48, len: 96, seed: 6 + f, nails: false, cols: ['#1e140e', '#33231a', '#4a3424', '#5e4430'] }));
    // the door at the back left (it opens at 6 p.m.: a dark doorway, then the hall light)
    const doorF = box(.46, 1.1, .05, frM); doorF.position.set(-1.35, 0, -2.18); g.add(doorF);
    const doorIn = new THREE.Mesh(new THREE.PlaneGeometry(.38, 1.02), new THREE.MeshBasicMaterial({ color: '#d8c49a' })); doorIn.position.set(-1.35, .51, -2.15); g.add(doorIn);
    const door = new THREE.Mesh(new THREE.PlaneGeometry(.38, 1.02), new THREE.MeshStandardMaterial({ color: '#6a4a32', roughness: .8 })); door.position.set(-1.35, .51, -2.14); g.add(door);
    const knob = new THREE.Mesh(new THREE.SphereGeometry(.018, 6, 4), new THREE.MeshStandardMaterial({ color: '#d8b04a', metalness: .6, roughness: .3 })); knob.position.set(-1.21, .5, -2.12); g.add(knob);
    // the two chairs: legs, seat, back
    const chairs = CH.map(x => { const c = new THREE.Group(); c.position.set(x, 0, CZ); g.add(c);
      for (const [lx, lz] of [[-.13, -.13], [.13, -.13], [-.13, .13], [.13, .13]]) { const l = box(.03, .42, .03, woodM); l.position.set(lx, 0, lz); c.add(l); }
      const seat = box(.32, .04, .32, woodM); seat.position.set(0, .42, 0); c.add(seat);
      const bk = box(.32, .5, .04, woodM); bk.position.set(0, .46, -.14); c.add(bk); return c; });
    // the sofa on the right, the floor lamp in the corner
    const base = box(1.2, .38, .55, sofaM); base.position.set(.62, 0, -1.65); g.add(base);
    const cush = box(1.14, .06, .5, sofaM); cush.position.set(.62, .38, -1.62); g.add(cush);
    const bk = box(1.2, .5, .14, sofaM); bk.position.set(.62, .38, -1.9); g.add(bk);
    for (const x of [.02, 1.22]) { const a = box(.12, .22, .55, sofaM); a.position.set(x, .38, -1.65); g.add(a); }
    const facedown = box(.08, .015, .15, new THREE.MeshStandardMaterial({ color: '#16161c', roughness: .4 })); facedown.position.set(1.12, .45, -1.55); facedown.visible = false; g.add(facedown);
    const lampB = box(.04, 1.3, .04, new THREE.MeshStandardMaterial({ color: '#202028' })); lampB.position.set(1.45, 0, -1.9); g.add(lampB);
    const lampG = glow('#ffc070', .32, 1.0); lampG.position.set(1.45, 1.38, -1.9); g.add(lampG);
    // the fort: the blanket over the two chair backs (a roof, a back wall, a short front flap); its pivot at floor level
    const fort = new THREE.Group(); fort.position.set((CH[0] + CH[1]) / 2, 0, CZ); g.add(fort);
    const roof = new THREE.Mesh(new THREE.PlaneGeometry(1.16, .5), plaidM); roof.rotation.x = -Math.PI / 2; roof.position.set(0, .965, -.02); fort.add(roof);
    const rear = new THREE.Mesh(new THREE.PlaneGeometry(1.16, .92), plaidM); rear.position.set(0, .5, -.27); fort.add(rear);
    const flap = new THREE.Mesh(new THREE.PlaneGeometry(1.16, .22), plaidM); flap.position.set(0, .86, .23); fort.add(flap);
    // the blanket alone: folded in her arms, sliding off one chair, fallen in a heap
    const bundle = box(.24, .1, .12, plaidM); bundle.visible = false; g.add(bundle);
    const slide = new THREE.Mesh(new THREE.PlaneGeometry(.9, .55), plaidM); slide.visible = false; g.add(slide);
    const heap = new THREE.Group(); heap.visible = false; g.add(heap);
    const h1 = box(.7, .08, .42, plaidM); h1.position.set(0, 0, 0); heap.add(h1);
    const h2b = box(.36, .06, .26, plaidM); h2b.position.set(.08, .08, .02); heap.add(h2b);
    const lapB = new THREE.Mesh(new THREE.PlaneGeometry(.36, .26), plaidM); lapB.visible = false; g.add(lapB);
    // the flashlight's glow inside the fort
    const torchG = glow('#ffe2a0', .24, 1.0); torchG.visible = false; g.add(torchG);
    const torchL = new THREE.PointLight('#ffd890', 0, 1.6, 1.6); torchL.position.set(-.6, .45, -1.35); g.add(torchL);
    // lights in front of the characters so the sprites are lit
    const lampL = new THREE.PointLight('#ffe2c0', 2.4, 3.4, 1.3); lampL.position.set(-.1, 1.4, -.45); g.add(lampL);
    const sofaL = new THREE.PointLight('#ffe8cc', 1.4, 2.6, 1.4); sofaL.position.set(.8, 1.2, -.6); g.add(sofaL);
    const dayL = new THREE.PointLight('#dce8ff', 1.2, 3.0, 1.4); dayL.position.set(.6, 1.4, -1.3); g.add(dayL);
    const hallL = new THREE.PointLight('#ffe0b0', 0, 1.8, 1.6); hallL.position.set(-1.35, 1.0, -1.7); g.add(hallL);
    // —— him, Léa, her mother ——
    const hero = makePerson({ top: 'red', bottom: 'grey', hair: 'hairDark', shoe: 'sneaker' }, {
      phone: { pose: 'phone' }, blink: { pose: 'phone', blink: 1 }, ptalk: { pose: 'phone', mouth: 1 },
      sit: { pose: 'sit', smile: 1 }, sitN: { pose: 'sit' }, stand: { pose: 'stand', smile: 1 }, reach: { pose: 'wave', smile: 1 },
      kneel: { pose: 'kneel', open: 1, smile: 1 }, kneelT: { pose: 'kneel', open: 1, mouth: 1, smile: 1 },
      torch: { pose: 'kneel', smile: 1 }, torchT: { pose: 'kneel', mouth: 1, smile: 1 }, torchW: { pose: 'kneel', wink: 1, smile: 1 }, ...WALK,
    });
    const kid = makePerson({ top: 'mustard', bottom: 'jean', hair: 'hairBrown', hairStyle: 'long', small: 6, shoe: 'sneaker' }, {
      hold: { pose: 'push', smile: 1 }, holdt: { pose: 'push', mouth: 1 }, hold0: { pose: 'push' },
      reach: { pose: 'wave' }, reachS: { pose: 'wave', smile: 1 }, stand: { pose: 'stand' }, standS: { pose: 'stand', smile: 1 }, sad: { pose: 'stand', blink: 1 },
      sleep: { pose: 'sit', doze: 1, blink: 1 }, sit: { pose: 'sit' }, sitt: { pose: 'sit', mouth: 1 },
      kn: { pose: 'kneel', open: 1, smile: 1 }, kn2: { pose: 'kneel', open: 1, bob: -1, smile: 1 }, knt: { pose: 'kneel', open: 1, mouth: 1, smile: 1 },
      talk: { pose: 'wave', mouth: 1, smile: 1 }, clap: { pose: 'clap', smile: 1 }, clap2: { pose: 'clap', step: 1, bob: -1, smile: 1 }, ...WALK,
    });
    kid.root.scale.setScalar(KID);
    const mum = makePerson({ top: 'purple', bottom: 'black', hair: 'hairBlond', hairStyle: 'long', shoe: 'shoe' }, {
      stand: { pose: 'stand' }, standS: { pose: 'stand', smile: 1 }, talk: { pose: 'talk', mouth: 1 }, talkS: { pose: 'talk', mouth: 1, smile: 1 }, talk0: { pose: 'talk' },
      open: { pose: 'kneel', open: 1, smile: 1 }, ...WALK,
    });
    for (const P of [hero, kid, mum]) { P.shadow.visible = false; g.add(P.root); }
    const phoneL = new THREE.PointLight('#8fc0ff', 1.0, 1.4, 2); g.add(phoneL);
    return { g, winM, door, doorIn, hallL, fort, bundle, slide, heap, lapB, torchG, torchL, facedown, lampG, lampL, dayL, hero, kid, mum, phoneL };
  });
  scene.add(new THREE.HemisphereLight('#7080b0', '#1c1418', 1.3));
  const fill = new THREE.PointLight('#c0c8e8', 3.0, 20, 1.2); fill.position.set(0, 2.3, 5); scene.add(fill);
  const _v = new THREE.Vector3(), alt = (t, r, k = 0) => Math.floor(t * r + k) % 2;
  // where everyone is: him on the sofa, then kneeling at the fort; Léa in front of him, at the chairs, inside, on a chair
  const HS = [.95, 0, -1.55], HK = [.02, 0, -1.28];
  const SIS0 = [.22, 0, -1.15], FRONT = [-.62, 0, -1.22], INSIDE = [-.62, 0, -1.5], ONCH = [CH[1], .16, CZ + .12], TOMUM = [-1.0, 0, -1.08];
  const DOOR = [-1.35, 0, -2.0], MUM = [-1.3, 0, -1.08];
  const path = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)];
  const kidAt = (B, px, py) => { const v = B.local(px, py); return v.sub(B.root.position).multiplyScalar(KID).add(B.root.position); };

  function update(t, shot, cam, post, renderer) {
    const u = eio(seg(t, 0, T.end)); cam.position.set(0, 2.17, lerp(13.2, 12.9, u)); cam.lookAt(0, 2.17, -1); cam.fov = 24.0; cam.updateProjectionMatrix();
    const ph = phaseAt(t), verdict = t >= T.verdict;
    floors.forEach((F, f) => {
      const up = f === 0, H = F.hero, K = F.kid, M = F.mum;
      F.winM.map = ph ? winNight : winDay; F.winM.color.set(ph ? '#c8c8c8' : '#e8e8e8');
      F.dayL.intensity = ph ? 0 : 1.2; F.lampG.material.opacity = ph ? 1 : .45; F.lampL.intensity = ph ? 2.4 : 2.0;
      F.facedown.visible = false; F.fort.visible = false; F.bundle.visible = false; F.slide.visible = false; F.heap.visible = false; F.lapB.visible = false;
      F.torchG.visible = false; F.torchL.intensity = 0; M.root.visible = false;
      // the door: opens at 6 p.m. while her mother comes in, closes behind her
      const dOpen = ph === 1 && t >= T.door && t < T.door + 1.0; F.door.visible = !dOpen; F.hallL.intensity = dOpen ? 1.2 : 0;
      let hp = HS, hf = t % 2.9 < .1 ? 'blink' : 'phone', hflip = false, kp = SIS0, kf = 'hold', kflip = false;
      let blanket = 'arms';   // where the blanket is: 'arms', 'slide', 'heap', 'fort', 'lap'
      let mp = MUM, mf = 'stand', mflip = false;
      if (ph === 0) {
        if (t < T.capOut) kf = alt(t, 3) ? 'holdt' : 'hold0';
        if (up) {
          if (t >= T.rep && t < T.rep + 1.4 && alt(t, 3)) hf = 'ptalk';
          if (t >= T.capOut && t < T.turn) kf = 'hold0';
          if (t >= T.turn) {   // she tries alone: the blanket slides off the chairs, then falls
            const k = seg(t, T.turn, T.again2); kp = path(SIS0, FRONT, eio(k)); kflip = k < 1; kf = k < 1 ? walkFrame(t) : 'reach';
            if (t >= T.again2) { blanket = 'slide'; kf = t < T.again3 ? (alt(t, 3) ? 'reach' : 'reachS') : 'sad'; }
            if (t >= T.again3) blanket = 'heap';
          }
        } else {
          if (t >= T.lock) { hf = 'sitN'; F.facedown.visible = true; }
          if (t >= T.down) hf = 'sit';
          if (t >= T.go) {   // they go to the chairs; the blanket over the backs; she kneels inside, he at the entrance
            const k = seg(t, T.go, T.drape); hp = path(HS, HK, eio(k)); hf = k < 1 ? walkFrame(t) : 'reach'; hflip = k < 1;
            kp = path(SIS0, FRONT, eio(k)); kf = k < 1 ? walkFrame(t + .2) : 'reachS'; kflip = k < 1;
            if (t >= T.drape) blanket = 'fort';
            if (t >= T.kneel) {
              const kk = eio(seg(t, T.kneel, T.kneel + .3)); kp = path(FRONT, INSIDE, kk); kf = alt(t, 2.5) ? 'kn2' : 'kn';
              hflip = true; hf = 'kneel';
              if (t >= T.rep && t < T.repEnd) hf = alt(t, 4) ? 'kneelT' : 'kneel';
              if (t >= T.again2) { hf = t >= T.rep && t < T.repEnd && alt(t, 4) ? 'torchT' : 'torch'; }
              if ((t >= T.again2 && t < T.again2 + .6) || (t >= T.again3 && t < T.again3 + .6)) kf = alt(t, 4) ? 'knt' : 'kn2';
            }
          }
        }
      } else {
        // 6 p.m.: her mother comes in by the door and stops at the left
        if (t >= T.door) {
          M.root.visible = true; const k = seg(t, T.door + .1, T.door + .8); mp = path(DOOR, MUM, eio(k)); mf = k < 1 ? walkFrame(t) : 'stand';
          if (t >= T.um && t < T.um + 1.8 && k >= 1) mf = alt(t, 3) ? 'talk' : 'talk0';
        }
        if (up) {
          // Léa asleep on a chair under the fallen blanket; he scrolls
          kp = ONCH; kf = t < T.wake ? 'sleep' : 'sit'; blanket = 'lap';
          if (verdict && t < T.verdict + 2.0) kf = alt(t, 3) ? 'sitt' : 'sit';
          if (verdict) mf = 'stand';
        } else {
          // the fort glows; she pops out and runs to her mother; he winks
          hp = HK; hflip = true; hf = 'torch'; blanket = 'fort';
          kp = INSIDE; kf = alt(t, 2.5) ? 'kn2' : 'kn';
          if (verdict) {
            const k = seg(t, T.run, T.run + .8); kp = t < T.run ? path(INSIDE, FRONT, eio(seg(t, T.verdict, T.run))) : path(FRONT, TOMUM, eio(k));
            kflip = true; kf = t < T.run ? (alt(t, 3) ? 'talk' : 'reachS') : (k < 1 ? walkFrame(t) : (alt(t, 3) ? 'talk' : 'reachS'));
            if (t >= T.run + .3) mf = 'open';
            if (t >= T.spin) kf = alt(t, 4) ? 'clap2' : 'clap';
          }
          if (t >= T.wink && t < T.wink + .7) hf = 'torchW';
        }
      }
      H.root.position.set(...hp); H.frame(hf); H.face(cam, hflip);
      K.root.position.set(...kp); K.frame(kf); K.face(cam, kflip);
      M.root.position.set(...mp); M.frame(mf); M.face(cam, mflip);
      // the blanket
      if (blanket === 'arms') { F.bundle.visible = true; const h = kidAt(K, 29, 29); F.bundle.position.copy(h.add(_v.set(kflip ? -.03 : .03, -.06, .06))); }
      else if (blanket === 'fort') {
        F.fort.visible = true; const k = ph === 1 ? 1 : eo(seg(t, T.drape, T.drape + .6)); F.fort.scale.set(lerp(.6, 1, k), lerp(.15, 1, k), 1);
        const on = ph === 1 || t >= T.again2;
        if (on) { F.torchG.visible = true; F.torchG.position.set(-.3, .62, -1.66); F.torchG.material.opacity = .4 + .06 * Math.sin(t * 7); F.torchL.intensity = 1.0; }
      } else if (blanket === 'slide') {   // one corner still on the left chair back, the rest slipping to the floor
        const k = eo(seg(t, T.again2, T.again2 + .5)); F.slide.visible = true; F.slide.position.set(lerp(-.66, -.78, k), lerp(.72, .5, k), CZ - .1);
        F.slide.rotation.set(0, 0, lerp(-.15, -.7, k));
      } else if (blanket === 'heap') { F.heap.visible = true; F.heap.position.set(-.66, .02, -1.5); }
      else if (blanket === 'lap') {
        F.heap.visible = true; F.heap.position.set(-.8, .02, -1.5); F.heap.scale.set(.7, .7, .7);
        F.lapB.visible = true; const h = kidAt(K, 22, 34); F.lapB.position.copy(h.add(_v.set(.02, 0, .08))); F.lapB.quaternion.copy(cam.quaternion);
      }
      if (blanket !== 'lap') F.heap.scale.set(1, 1, 1);
      const lit = ['phone', 'blink', 'ptalk'].includes(hf);
      F.phoneL.intensity = lit ? 1.0 : 0; if (lit) F.phoneL.position.copy(H.local(25, 18)).add(_v.set(.2, .05, .2));
    });
    post.dof.focus = cam.position.distanceTo(_v.set(0, 2.1, -1.0)); post.dof.aper = 2; post.dof.maxCoc = 3;
    renderer.toneMappingExposure = 1.25; post.bloom.strength = .3; post.bloom.threshold = .88;
  }
  return { scene, update };
}
