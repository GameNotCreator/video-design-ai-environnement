// "Le train": the cut-away house, two identical floors. The night before going home, the 7:12 train. Upstairs he scrolls
// until 2 a.m. and sleeps through the alarm; downstairs he locks his phone, sleeps, and leaves at 6:45 with his bag. 10:30:
// both floors become the same platform of the station at home, his parents waiting as the train comes in. Upstairs nobody
// steps off; downstairs he does.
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
function brickTex() { const P = new PX(64, 64), R = ramp(['#4a2a1e', '#6a3c28', '#8a5234', '#a66a44'], .45); P.fill((x, y) => { const row = y >> 3, off = (row % 2) * 8, mortar = (y % 8 === 0) || ((x + off) % 16 === 0); return mortar ? [70, 60, 52] : R(.5 + (h2((x + off) >> 4, row, 7) - .5) * .35 + (h2(x, y, 3) - .5) * .1, x, y); }); return P.done(); }
function chalkTex() {   // the menu board: a title and five lines of chalk with prices
  const P = new PX(40, 30); P.fill((x, y) => (x < 1 || x > 38 || y < 1 || y > 28) ? [90, 64, 40] : [30, 36, 34]);
  for (let x = 12; x < 28; x++) if (x % 3) { P.set(x, 4, [230, 226, 210]); P.set(x, 5, [230, 226, 210]); }
  for (let k = 0; k < 5; k++) { const y = 10 + k * 4, len = 10 + Math.floor(h2(k, 2, 9) * 12); for (let x = 4; x < 4 + len; x++) if (h2(x, y, k) > .25) P.set(x, y, [210, 206, 190]); for (let x = 31; x < 35; x++) P.set(x, y, [240, 200, 120]); }
  return P.done();
}

export function build() {
  const scene = new THREE.Scene(); scene.background = new THREE.Color('#070912');
  for (let i = 0; i < 40; i++) { const s = glow('#dfe8ff', .05 + h2(i, 3, 1) * .05, 1.2); s.position.set(-6 + h2(i, 1, 1) * 12, -1 + h2(i, 2, 1) * 8, -6); scene.add(s); }
  const stone = mat(stoneTex()); const found = box(3.6, 1.8, 2.6, stone); found.position.set(0, -2.05, -1.1); scene.add(found);
  const slabM = new THREE.MeshStandardMaterial({ color: '#241c18', roughness: .9 }), trimM = new THREE.MeshBasicMaterial({ color: '#d8c28e' });
  for (const y of [-.25, 2.0, 4.25]) { const s = box(3.5, .25, 2.5, slabM); s.position.set(0, y, -1.1); scene.add(s); const tr = box(3.5, .025, .02, trimM); tr.position.set(0, y + .11, .16); scene.add(tr); }
  const chalk = texOf(chalkTex());
  const floors = FY.map((y0, f) => {
    const g = new THREE.Group(); g.position.y = y0; scene.add(g);
    const wood = mesh(new THREE.BoxGeometry(3.2, .02, 2.25).translate(0, .01, -1.1), mat(woodPlanks(96, 64, { pw: 6, len: 48, seed: 3 + f, cols: ['#1a120e', '#2c1e16', '#43301f', '#5a4128', '#6e5032'] }))); g.add(wood);
    // —— his bedroom (the night before, the morning) ——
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
    const win = new THREE.Mesh(new THREE.PlaneGeometry(.8, .6), new THREE.MeshBasicMaterial({ color: '#0a1028' })); win.position.set(.35, 1.32, -2.19); bed.add(win);
    const frM = new THREE.MeshStandardMaterial({ color: '#2a2018', roughness: .9 });
    for (const [w, h, x, y] of [[.88, .05, .35, 1.63], [.88, .05, .35, 1.02], [.05, .66, -.07, 1.32], [.05, .66, .77, 1.32], [.03, .6, .35, 1.32]]) { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, .05), frM); b.position.set(x, y, -2.18); bed.add(b); }
    const moon = glow('#c8d8ff', .25, 1.0); moon.position.set(.55, 1.5, -2.18); bed.add(moon);
    const nst = box(.34, .45, .32, woodM); nst.position.set(-.35, 0, -1.9); bed.add(nst);
    const clock = box(.16, .09, .07, new THREE.MeshStandardMaterial({ color: '#18181e', roughness: .5 })); clock.position.set(-.35, .45, -1.82); bed.add(clock);
    const digits = new THREE.Mesh(new THREE.PlaneGeometry(.11, .045), new THREE.MeshBasicMaterial({ color: '#ff3a2a' })); digits.position.set(-.35, .495, -1.784); bed.add(digits);
    const clockG = glow('#ff4030', .28, 1.2); clockG.position.set(-.35, .52, -1.75); bed.add(clockG);
    const facedown = box(.08, .015, .15, new THREE.MeshStandardMaterial({ color: '#16161c', roughness: .4 })); facedown.position.set(-.28, .455, -1.95); facedown.visible = false; bed.add(facedown);
    const bedPhone = new THREE.Mesh(new THREE.PlaneGeometry(.06, .1), new THREE.MeshBasicMaterial({ color: '#7fb8ff' })); bedPhone.rotation.x = -Math.PI / 2; bedPhone.position.set(-.8, .455, -1.7); bedPhone.visible = false; bed.add(bedPhone);
    const desk = box(1.05, .05, .62, woodM); desk.position.set(1.05, .72, -1.05); bed.add(desk);
    for (const [x, z] of [[.6, -1.3], [1.5, -1.3], [.6, -.8], [1.5, -.8]]) { const l = box(.05, .72, .05, woodM); l.position.set(x, 0, z); bed.add(l); }
    const bag = box(.42, .36, .2, new THREE.MeshStandardMaterial({ color: '#2a4a5a', roughness: .8 })); bag.position.set(.95, 0, -.75); bed.add(bag);
    const bagH = box(.16, .06, .03, new THREE.MeshStandardMaterial({ color: '#1a1a1a' })); bagH.position.set(.95, .38, -.75); bed.add(bagH);
    const lampL = new THREE.PointLight('#fff0dc', 2.4, 3.4, 1.3); lampL.position.set(-.2, 1.5, -.4); g.add(lampL);
    const moonL = new THREE.PointLight('#8aa0e0', .8, 3, 1.5); moonL.position.set(.2, 1.3, -1.6); g.add(moonL);
    const dayL = new THREE.PointLight('#fff2d8', 0, 4, 1.2); dayL.position.set(.3, 1.6, -.4); g.add(dayL);
    // —— 10:30, the station at home: a tiled wall, a platform edge, the clock, the train sliding in ——
    const sta = new THREE.Group(); sta.visible = false; g.add(sta);
    const tileM = mat(brickTex());
    const sb = box(3.2, 2.0, .1, new THREE.MeshStandardMaterial({ color: '#8a8478', roughness: .95 })); sb.position.set(0, 0, -2.25); sta.add(sb);
    for (const x of [-1.65, 1.65]) { const sw = box(.1, 2.0, 2.4, new THREE.MeshStandardMaterial({ color: '#6a665e', roughness: .95 })); sw.position.set(x, 0, -1.1); sta.add(sw); }
    const edge = box(3.2, .03, .08, new THREE.MeshBasicMaterial({ color: '#e8c840' })); edge.position.set(0, .02, -1.5); sta.add(edge);
    const pole = box(.04, 1.5, .04, new THREE.MeshStandardMaterial({ color: '#2a2a30' })); pole.position.set(-1.35, 0, -1.3); sta.add(pole);
    const sclock = new THREE.Mesh(new THREE.CircleGeometry(.14, 20), new THREE.MeshStandardMaterial({ color: '#f0ece2', roughness: .8 })); sclock.position.set(-1.35, 1.6, -1.27); sta.add(sclock);
    const sh1 = box(.014, .1, .01, new THREE.MeshBasicMaterial({ color: '#222' })); sh1.position.set(-1.35, 1.6, -1.255); sh1.rotation.z = -Math.PI * 2 * (10.5 / 12); sta.add(sh1);
    const sign = box(.9, .2, .03, new THREE.MeshStandardMaterial({ color: '#2c3e6e', roughness: .6 })); sign.position.set(.2, 1.75, -2.18); sta.add(sign);
    const signT = box(.6, .04, .01, new THREE.MeshBasicMaterial({ color: '#e8ecf4' })); signT.position.set(.2, 1.84, -2.16); sta.add(signT);
    const train = new THREE.Group(); sta.add(train);
    const body = box(3.6, 1.15, .5, new THREE.MeshStandardMaterial({ color: '#d8d4cc', roughness: .6 })); body.position.set(0, .12, -1.95); train.add(body);
    const stripe = box(3.6, .1, .01, new THREE.MeshBasicMaterial({ color: '#2a6a8a' })); stripe.position.set(0, .45, -1.69); train.add(stripe);
    for (let k = 0; k < 6; k++) { const w = new THREE.Mesh(new THREE.PlaneGeometry(.36, .3), new THREE.MeshBasicMaterial({ color: '#9cc4e0' })); w.position.set(-1.5 + k * .6, .95, -1.695); train.add(w); }
    const door = new THREE.Mesh(new THREE.PlaneGeometry(.38, .95), new THREE.MeshStandardMaterial({ color: '#6a7a8a', roughness: .5 })); door.position.set(.6, .6, -1.693); train.add(door);
    const staL = new THREE.PointLight('#fff4e0', 0, 4.0, 1.2); staL.position.set(-.1, 1.7, -.35); g.add(staL);
    // —— him, his mother, his father ——
    const hero = makePerson({ top: 'red', bottom: 'grey', hair: 'hairDark', shoe: 'sneaker' }, {
      phone: { pose: 'phone' }, blink: { pose: 'phone', blink: 1 }, tired: { pose: 'phone', blink: 1, bob: 1 },
      sit: { pose: 'sit', smile: 1 }, stand: { pose: 'stand', smile: 1 }, panic: { pose: 'standphone', blink: 1 }, joy: { pose: 'wave', smile: 1, mouth: 1 }, joy2: { pose: 'wave', smile: 1, bob: -1 }, ...WALK,
    });
    const mum = makePerson({ top: 'green', bottom: 'beige', dress: 1, hair: 'hairBrown', hairStyle: 'bun', shoe: 'shoe' }, {
      stand: { pose: 'stand' }, look: { pose: 'stand', blink: 1 }, talk: { pose: 'talk', mouth: 1 }, talk2: { pose: 'talk' }, sad: { pose: 'stand', blink: 1, bob: 1 },
      wave: { pose: 'wave', smile: 1, mouth: 1 }, clap: { pose: 'clap', smile: 1 },
    });
    const dad = makePerson({ top: 'navy', bottom: 'grey', hair: 'hairGrey', beard: 1, glasses: 1, shoe: 'shoe' }, {
      stand: { pose: 'stand' }, phone: { pose: 'standphone' }, phone2: { pose: 'standphone', mouth: 1 }, sad: { pose: 'stand', blink: 1, bob: 1 }, clap: { pose: 'clap', smile: 1 },
    });
    for (const P of [hero, mum, dad]) { P.shadow.visible = false; g.add(P.root); }
    const phoneL = new THREE.PointLight('#8fc0ff', 1.0, 1.4, 2); g.add(phoneL);
    return { g, bed, sta, train, bag, bagH, lump, win, moon, clockG, digits, facedown, bedPhone, lampL, moonL, dayL, staL, hero, mum, dad, phoneL };
  });
  scene.add(new THREE.HemisphereLight('#7080b0', '#1c1418', 1.3));
  const fill = new THREE.PointLight('#c0c8e8', 3.0, 20, 1.2); fill.position.set(0, 2.3, 5); scene.add(fill);
  const _v = new THREE.Vector3(), alt = (t, r, k = 0) => Math.floor(t * r + k) % 2;

  function update(t, shot, cam, post, renderer) {
    const u = eio(seg(t, 0, T.end)); cam.position.set(0, 2.17, lerp(13.2, 12.9, u)); cam.lookAt(0, 2.17, -1); cam.fov = 24.0; cam.updateProjectionMatrix();
    const ph = phaseAt(t), atSta = ph >= 4, verdict = ph >= 5;
    floors.forEach((F, f) => {
      const up = f === 0, H = F.hero, M = F.mum, D = F.dad;
      F.bed.visible = !atSta; F.sta.visible = atSta; F.staL.intensity = atSta ? 3.0 : 0;
      M.root.visible = D.root.visible = atSta; F.bedPhone.visible = false; F.clockG.visible = false;
      let hp = [-.7, .02, -.95], hf = t % 2.9 < .1 ? 'blink' : 'phone', hv = true, hflip = false;
      if (!atSta) {
        const morning = ph >= 2, night = !morning;
        F.win.material.color.set(morning ? (ph === 3 ? '#ffe0a8' : '#f0c890') : '#0a1028'); F.moon.visible = night;
        F.dayL.intensity = morning ? 2.4 : 0; F.moonL.intensity = night ? 1.0 : 0;
        F.digits.material.color.set(ph === 2 && alt(t, 2.5) ? '#ff7a5a' : '#ff3a2a');
        F.bag.visible = F.bagH.visible = !(!up && t >= T.out);
        if (up) {
          F.facedown.visible = false; F.lampL.intensity = ph === 0 ? 2.4 : 0;
          if (ph === 1) hf = 'tired';
          if (ph === 2) { hv = false; F.lump.visible = true; F.bedPhone.visible = true; F.clockG.visible = alt(t, 2.5) === 1; }
          else F.lump.visible = false;
          if (ph === 3) { hp = [-.55, 0, -.9]; hf = 'panic'; }
        } else {
          F.facedown.visible = t >= T.down && ph < 2; F.lampL.intensity = t < T.bed ? 2.4 : 0;
          F.lump.visible = t >= T.bed && ph < 2;
          if (t >= T.bed && ph < 2) hv = false; else if (t >= T.down && ph < 2) hf = 'sit';
          if (ph === 2) { const k = seg(t, T.out, T.out + .8); hp = [lerp(.6, 1.8, k), 0, -.9]; hf = k > 0 ? walkFrame(t) : 'stand'; hv = k < 1; F.clockG.visible = t < 5.0 && alt(t, 2.5) === 1; }
          if (ph === 3) hv = false;   // he has left: the bed is made, the bag is gone
        }
      } else {
        F.lampL.intensity = 0; F.moonL.intensity = 0; F.dayL.intensity = 0; F.lump.visible = false; F.facedown.visible = false;
        // the train slides in from the right, stops; upstairs it leaves again after the verdict
        const kin = eio(seg(t, T.station, T.arrive)), kout = up ? eio(seg(t, T.leave + .6, T.leave + 2.0)) : 0;
        F.train.position.x = lerp(3.8, 0, kin) - kout * 4.2;
        M.root.position.set(-.95, 0, -.95); D.root.position.set(-.5, 0, -1.15); M.face(cam, false); D.face(cam, false);
        if (up) {
          hv = false;
          if (!verdict) { M.frame(t >= 8.2 && t < 11.0 ? (alt(t, 3) ? 'talk' : 'talk2') : 'look'); D.frame(t >= 11.1 && t < 13.9 ? (alt(t, 3) ? 'phone2' : 'phone') : 'stand'); }
          else { M.frame('sad'); D.frame('sad'); }
        } else {
          if (t < T.step) { hv = false; M.frame('look'); D.frame('stand'); }
          else if (t < T.step + 1.0) { const k = seg(t, T.step, T.step + 1.0); hp = [lerp(.6, .1, k), 0, lerp(-1.6, -1.0, k)]; hf = walkFrame(t); hflip = true; M.frame('wave'); D.frame('clap'); }
          else if (!verdict) { hp = [.1, 0, -1.0]; hf = 'stand'; hflip = true; M.frame(alt(t, 3) ? 'wave' : 'clap'); D.frame('clap'); }
          else { const k = seg(t, T.verdict, T.verdict + .6); hp = [lerp(.1, -.25, k), 0, -1.0]; hf = alt(t, 3) ? 'joy' : 'joy2'; hflip = true; M.frame(t >= 14.2 && t < 16.9 && alt(t, 3) ? 'wave' : 'clap'); D.frame('clap'); }
        }
      }
      H.root.visible = hv; H.root.position.set(...hp); H.frame(hf); H.face(cam, hflip);
      const lit = hv && !atSta && ['phone', 'blink', 'tired', 'panic'].includes(hf);
      F.phoneL.intensity = lit ? 1.0 : 0; if (lit) F.phoneL.position.copy(H.local(25, 18)).add(_v.set(.2, .05, .2));
    });
    post.dof.focus = cam.position.distanceTo(_v.set(0, 2.1, -1.0)); post.dof.aper = 2; post.dof.maxCoc = 3;
    renderer.toneMappingExposure = 1.25; post.bloom.strength = .3; post.bloom.threshold = .88;
  }
  return { scene, update };
}
