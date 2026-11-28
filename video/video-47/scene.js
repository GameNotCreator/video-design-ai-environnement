// "Le job étudiant": the cut-away house, two identical floors. Sunday 11 p.m., tomorrow is his first day at a café job.
// Upstairs he scrolls on the edge of his bed until 3 a.m. and sleeps through the 7 a.m. alarm; downstairs he locks his
// phone, sleeps, and is up at 7. 9 a.m.: both floors become the same café. Upstairs the boss serves alone, he walks in at
// 9:40 and she points him to the door; downstairs he is behind the counter handing out the first coffees.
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
    // —— his bedroom (Sunday night, Monday 7 a.m.) ——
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
    const bag = box(.3, .34, .16, new THREE.MeshStandardMaterial({ color: '#2a3a4a', roughness: .9 })); bag.position.set(1.3, 0, -.75); bed.add(bag);
    const lampL = new THREE.PointLight('#fff0dc', 2.4, 3.4, 1.3); lampL.position.set(-.2, 1.5, -.4); g.add(lampL);
    const moonL = new THREE.PointLight('#8aa0e0', .8, 3, 1.5); moonL.position.set(.2, 1.3, -1.6); g.add(moonL);
    const dayL = new THREE.PointLight('#fff2d8', 0, 4, 1.2); dayL.position.set(.3, 1.6, -.4); g.add(dayL);
    // —— the café: brick wall, chalk menu, the counter and the coffee machine, a wall clock, the glass door ——
    const cafe = new THREE.Group(); cafe.visible = false; g.add(cafe);
    const bM = mat(brickTex());
    const cb = box(3.2, 2.0, .1, bM); cb.position.set(0, 0, -2.25); cafe.add(cb);
    for (const x of [-1.65, 1.65]) { const sw = box(.1, 2.0, 2.4, new THREE.MeshStandardMaterial({ color: '#5a4636', roughness: .95 })); sw.position.set(x, 0, -1.1); cafe.add(sw); }
    const door = new THREE.Mesh(new THREE.PlaneGeometry(.6, 1.35), new THREE.MeshBasicMaterial({ color: '#b8d8e8' })); door.position.set(-1.15, .68, -2.19); cafe.add(door);
    for (const [w, h, x, y] of [[.68, .06, -1.15, 1.38], [.06, 1.38, -1.47, .69], [.06, 1.38, -.83, .69]]) { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, .05), frM); b.position.set(x, y, -2.18); cafe.add(b); }
    const menu = new THREE.Mesh(new THREE.PlaneGeometry(.8, .6), new THREE.MeshStandardMaterial({ map: chalk, roughness: .9 })); menu.position.set(.2, 1.45, -2.19); cafe.add(menu);
    const wclock = new THREE.Mesh(new THREE.CircleGeometry(.12, 20), new THREE.MeshStandardMaterial({ color: '#f0ece2', roughness: .8 })); wclock.position.set(1.05, 1.55, -2.18); cafe.add(wclock);
    const hand = box(.012, .09, .01, new THREE.MeshBasicMaterial({ color: '#222' })); hand.position.set(1.05, 1.55, -2.17); cafe.add(hand);
    const backC = box(1.5, .9, .4, new THREE.MeshStandardMaterial({ color: '#3a2a20', roughness: .8 })); backC.position.set(.75, 0, -2.0); cafe.add(backC);
    const mach = box(.42, .38, .3, new THREE.MeshStandardMaterial({ color: '#8a8c92', roughness: .35, metalness: .5 })); mach.position.set(1.05, .9, -2.0); cafe.add(mach);
    const machG = glow('#ffcf8a', .14, 1.0); machG.position.set(1.05, 1.12, -1.84); cafe.add(machG);
    const steam = glow('#e8eef4', .18, .8); steam.position.set(.95, 1.4, -1.9); steam.visible = false; cafe.add(steam);
    const cnt = box(1.25, .8, .42, new THREE.MeshStandardMaterial({ color: '#6a4a32', roughness: .8 })); cnt.position.set(.9, 0, -1.2); cafe.add(cnt);
    const ctop = box(1.31, .05, .48, new THREE.MeshStandardMaterial({ color: '#2a201a', roughness: .5 })); ctop.position.set(.9, .8, -1.2); cafe.add(ctop);
    const cupM = new THREE.MeshStandardMaterial({ color: '#f2efe8', roughness: .4 });
    const cups = [[.45, -1.1], [.75, -1.15]].map(([x, z]) => { const c = new THREE.Mesh(new THREE.CylinderGeometry(.04, .033, .07, 12), cupM); c.position.set(x, .86, z); cafe.add(c); return c; });
    for (const x of [-.3, .5, 1.2]) { const pl = glow('#ffd8a0', .2, 1.0); pl.position.set(x, 1.78, -1.4); cafe.add(pl); const cord = box(.01, .2, .01, new THREE.MeshBasicMaterial({ color: '#1a1410' })); cord.position.set(x, 1.82, -1.4); cafe.add(cord); }
    const cafeL = new THREE.PointLight('#ffe6c4', 0, 4.0, 1.2); cafeL.position.set(-.1, 1.7, -.35); g.add(cafeL);
    // —— him, the boss, a customer ——
    const hero = makePerson({ top: 'red', bottom: 'grey', hair: 'hairDark', shoe: 'sneaker' }, {
      phone: { pose: 'phone' }, blink: { pose: 'phone', blink: 1 }, tired: { pose: 'phone', blink: 1, bob: 1 },
      sit: { pose: 'sit', smile: 1 }, stand: { pose: 'stand', smile: 1 }, sad: { pose: 'stand', blink: 1, bob: 1 }, talk: { pose: 'talk', mouth: 1 },
      serve: { pose: 'push', smile: 1 }, ...WALK,
    });
    const boss = makePerson({ top: 'teal', bottom: 'jean', hair: 'hairBrown', hairStyle: 'long', glasses: 1, shoe: 'shoe' }, {
      stand: { pose: 'stand' }, smile: { pose: 'stand', smile: 1 }, talk: { pose: 'talk', mouth: 1 }, talk2: { pose: 'talk' },
      serve: { pose: 'push' }, point: { pose: 'push', mouth: 1 }, clap: { pose: 'clap', smile: 1 }, stalk: { pose: 'talk', mouth: 1, smile: 1 },
    });
    const client = makePerson({ top: 'mustard', bottom: 'beige', hair: 'hairBlond', hairStyle: 'bun', shoe: 'shoe' }, {
      stand: { pose: 'stand' }, wait: { pose: 'stand', blink: 1 }, take: { pose: 'push', smile: 1 }, smile: { pose: 'stand', smile: 1 },
    });
    for (const P of [hero, boss, client]) { P.shadow.visible = false; g.add(P.root); }
    const phoneL = new THREE.PointLight('#8fc0ff', 1.0, 1.4, 2); g.add(phoneL);
    return { g, bed, cafe, lump, win, moon, clockG, digits, facedown, bedPhone, lampL, moonL, dayL, cafeL, hand, steam, cups, hero, boss, client, phoneL };
  });
  scene.add(new THREE.HemisphereLight('#7080b0', '#1c1418', 1.3));
  const fill = new THREE.PointLight('#c0c8e8', 3.0, 20, 1.2); fill.position.set(0, 2.3, 5); scene.add(fill);
  const _v = new THREE.Vector3(), alt = (t, r, k = 0) => Math.floor(t * r + k) % 2;

  function update(t, shot, cam, post, renderer) {
    const u = eio(seg(t, 0, T.end)); cam.position.set(0, 2.17, lerp(13.2, 12.9, u)); cam.lookAt(0, 2.17, -1); cam.fov = 24.0; cam.updateProjectionMatrix();
    const ph = phaseAt(t), atCafe = ph >= 3, verdict = ph >= 5;
    floors.forEach((F, f) => {
      const up = f === 0, H = F.hero, Bo = F.boss, C = F.client;
      F.bed.visible = !atCafe; F.cafe.visible = atCafe; F.cafeL.intensity = atCafe ? 3.0 : 0;
      Bo.root.visible = C.root.visible = atCafe; F.steam.visible = false; F.bedPhone.visible = false; F.clockG.visible = false;
      let hp = [-.7, .02, -.95], hf = t % 2.9 < .1 ? 'blink' : 'phone', hv = true, hflip = false;
      if (!atCafe) {
        const morning = ph === 2, night = !morning;
        F.win.material.color.set(morning ? '#f0c890' : '#0a1028'); F.moon.visible = night;
        F.dayL.intensity = morning ? 2.4 : 0; F.moonL.intensity = night ? 1.0 : 0;
        F.digits.material.color.set(ph === 2 && alt(t, 2.5) ? '#ff7a5a' : '#ff3a2a');
        if (up) {
          F.facedown.visible = false; F.lampL.intensity = ph === 0 ? 2.4 : 0;
          if (ph === 1) hf = 'tired';
          if (ph === 2) { hv = false; F.lump.visible = true; F.bedPhone.visible = true; F.clockG.visible = alt(t, 2.5) === 1; }
          else F.lump.visible = false;
        } else {
          F.facedown.visible = t >= T.down; F.lampL.intensity = t < T.bed ? 2.4 : 0;
          F.lump.visible = t >= T.bed && ph < 2;
          if (t >= T.bed && ph < 2) hv = false; else if (t >= T.down && ph < 2) hf = 'sit';
          if (ph === 2) { hp = [.35, 0, -1.25]; hf = 'stand'; F.clockG.visible = t < 5.0 && alt(t, 2.5) === 1; }
        }
      } else {
        F.lampL.intensity = 0; F.moonL.intensity = 0; F.dayL.intensity = 0; F.lump.visible = false; F.facedown.visible = false;
        F.hand.rotation.z = -(ph >= 4 ? 4.2 : 0);   // 9:00, then 9:40
        F.steam.visible = (t - T.cafe) % 1.6 < .9 && t < 9.0;
        C.root.position.set(-.3, 0, -.9); C.face(cam, false);
        if (up) {
          if (ph === 3) { Bo.root.position.set(.75, 0, -1.55); Bo.frame(alt(t, 2.5) ? 'serve' : 'stand'); Bo.face(cam, true); C.frame(alt(t, 1.2) ? 'wait' : 'stand'); hv = false; }
          else {
            C.root.visible = false;
            const k = seg(t, T.late, T.late + 1.0), out = seg(t, T.out, T.out + 1.0);
            Bo.root.position.set(.6, 0, -1.55); Bo.face(cam, true);
            Bo.frame(verdict ? 'point' : (t >= 8.2 && t < 11.0) ? (alt(t, 3) ? 'talk' : 'talk2') : 'stand');
            if (!verdict) { hp = [lerp(-1.15, -.45, k), 0, lerp(-1.95, -.95, k)]; hf = k < 1 ? walkFrame(t) : (t >= 11.1 && t < 13.9 && alt(t, 3)) ? 'talk' : 'sad'; }
            else { hp = [lerp(-.45, -1.15, out), 0, lerp(-.95, -1.95, out)]; hf = out > 0 && out < 1 ? walkFrame(t) : 'sad'; hflip = out > 0; hv = out < 1; }
          }
        } else {
          hp = [.55, 0, -1.55]; hflip = true;
          Bo.root.position.set(1.2, 0, -1.55); Bo.face(cam, true);
          if (ph === 3) { hf = alt(t, 2.5) ? 'serve' : 'stand'; C.frame(alt(t, 2.5) ? 'take' : 'smile'); Bo.frame('smile'); }
          else if (!verdict) { hf = 'stand'; C.frame('smile'); Bo.frame('smile'); }
          else { hf = 'stand'; C.frame('smile'); Bo.frame(t >= 14.2 && t < 16.9 && alt(t, 3) ? 'stalk' : 'clap'); }
        }
      }
      H.root.visible = hv; H.root.position.set(...hp); H.frame(hf); H.face(cam, hflip);
      const lit = hv && !atCafe && ['phone', 'blink', 'tired'].includes(hf);
      F.phoneL.intensity = lit ? 1.0 : 0; if (lit) F.phoneL.position.copy(H.local(25, 18)).add(_v.set(.2, .05, .2));
    });
    post.dof.focus = cam.position.distanceTo(_v.set(0, 2.1, -1.0)); post.dof.aper = 2; post.dof.maxCoc = 3;
    renderer.toneMappingExposure = 1.25; post.bloom.strength = .3; post.bloom.threshold = .88;
  }
  return { scene, update };
}
