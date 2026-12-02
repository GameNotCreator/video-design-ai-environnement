// "La sœur qui déménage": the cut-away house, two identical floors. Until "a year later" both floors are his big
// sister's bedroom in the family house on moving day (Saturday morning): her bed on the left, where he sits, twelve
// boxes stacked against the back wall, the door on the right, a window with daylight. Upstairs he scrolls and she
// carries the boxes out one by one, alone, then sits down, worn out, half the pile still there; downstairs he locks his
// phone and they carry them together (two per trip), the room is empty by 11:30, high five. A year later both floors
// become her new flat on the night of her housewarming (beige sofa, a string of lights, a lamp, a plant on one of the
// old boxes): upstairs her friend takes the photo of her alone on the sofa, then leaves; downstairs he sits next to
// her in the photo and she tosses him a pillow: he's sleeping over.
import * as THREE from 'three';
import { PX, ramp, h2, fbm, texOf, glow, woodPlanks } from './px.js';
import { mat, mesh, box } from './kit.js';
import { makePerson, walkFrame, WALK } from './people.js';
import { T, phaseAt } from './story.js';
import { seg, eio, lerp } from '/core/lib.js';

const FY = [2.25, 0];   // floor heights: [upstairs, downstairs]
function stoneTex() { const P = new PX(64, 32), R = ramp(['#1a1816', '#2a2622', '#3a342e', '#4a433a'], .45); P.fill((x, y) => { const row = y >> 3, off = (row % 2) * 6, edge = (y % 8 === 0) || ((x + off) % 12 === 0); return R(edge ? .15 : .5 + (h2(x >> 2, y >> 2, 3) - .5) * .4, x, y); }); return P.done(); }
function wallTex(s, upC, loC) { const P = new PX(64, 64), up = ramp(upC, .45), lo = ramp(loC, .45); P.fill((x, y) => y < 40 ? up(.55 + (fbm(x * .2, y * .2, s) - .5) * .2 + (h2(x, y, s) - .5) * .06, x, y) : y < 42 ? [60, 50, 40] : lo(.55 + (fbm(x * .2, y * .2, s + 3) - .5) * .2, x, y)); return P.done(); }
function doorTex(s) { const P = new PX(16, 32), R = ramp(['#2a1a10', '#3e2818', '#543822', '#6a482c'], .45); P.fill((x, y) => { const panel = (x > 2 && x < 13) && ((y > 3 && y < 14) || (y > 17 && y < 29)), edge = panel && (x === 3 || x === 12 || y === 4 || y === 13 || y === 18 || y === 28); return R(edge ? .2 : panel ? .65 : .45 + (h2(x, y, s) - .5) * .1, x, y); }); P.set(13, 16, [210, 180, 100]); P.set(13, 17, [210, 180, 100]); return P.done(); }
// a moving box seen from the front: brown card, the tape across the top, a white label with a scribble
function cardTex(s) { const P = new PX(16, 16), R = ramp(['#5a3c1e', '#7a5430', '#9a7044', '#b48a58'], .45); P.fill((x, y) => { if (y < 2) return [196, 176, 130]; if (x > 3 && x < 10 && y > 7 && y < 12) return (y === 9 && x > 4 && x < 9 && h2(x, s, 2) > .3) ? [60, 60, 80] : [226, 220, 204]; return R(.55 + (h2(x, y, s) - .5) * .16 - (x === 0 || x === 15 || y === 15 ? .25 : 0), x, y); }); return P.done(); }
function quiltTex() { const P = new PX(16, 16); P.fill((x, y) => { const c = ((x >> 2) + (y >> 2)) % 2, n = (h2(x, y, 9) - .5) * 10; return c ? [92 + n, 110 + n, 140 + n] : [150 + n, 160 + n, 176 + n]; }); return P.done(); }
function photoTex() { const P = new PX(16, 12); P.fill((x, y) => y > 8 ? [70, 90, 60] : [200 - y * 6, 170 - y * 4, 120]); for (const [x, c] of [[5, [40, 40, 60]], [9, [60, 40, 40]]]) { P.rect(x, 4, 2, 5, c); P.set(x, 3, [220, 180, 150]); P.set(x + 1, 3, [220, 180, 150]); } return P.done(); }
const rbox = (w, h, d, m) => { const g = new THREE.BoxGeometry(w, h, d); g.translate(0, h / 2, 0); const me = new THREE.Mesh(g, m); me.castShadow = me.receiveShadow = true; return me; };

export function build() {
  const scene = new THREE.Scene(); scene.background = new THREE.Color('#070912');
  for (let i = 0; i < 40; i++) { const s = glow('#dfe8ff', .05 + h2(i, 3, 1) * .05, 1.2); s.position.set(-6 + h2(i, 1, 1) * 12, -1 + h2(i, 2, 1) * 8, -6); scene.add(s); }
  const found = box(3.6, 1.8, 2.6, mat(stoneTex())); found.position.set(0, -2.05, -1.1); scene.add(found);
  const slabM = new THREE.MeshStandardMaterial({ color: '#241c18', roughness: .9 }), trimM = new THREE.MeshBasicMaterial({ color: '#d8c28e' });
  for (const y of [-.25, 2.0, 4.25]) { const s = box(3.5, .25, 2.5, slabM); s.position.set(0, y, -1.1); scene.add(s); const tr = box(3.5, .025, .02, trimM); tr.position.set(0, y + .11, .16); scene.add(tr); }
  const cardM = [0, 1, 2, 3].map(s => new THREE.MeshStandardMaterial({ map: texOf(cardTex(s)), roughness: .95 }));
  const floors = FY.map((y0, f) => {
    const g = new THREE.Group(); g.position.y = y0; scene.add(g);
    const fl = mesh(new THREE.BoxGeometry(3.2, .02, 2.25).translate(0, .01, -1.1), mat(woodPlanks(48, 48, { pw: 4, len: 40, seed: 3 + f }))); g.add(fl);
    const frameM = new THREE.MeshStandardMaterial({ color: '#2a2018', roughness: .9 });
    // two wall sets: her bedroom (pale, daylight) and her new flat (deep green, evening)
    const walls = (wM) => { const s = new THREE.Group(); const back = box(3.2, 2.0, .1, wM); back.position.set(0, 0, -2.25); s.add(back); for (const x of [-1.65, 1.65]) { const sw = box(.1, 2.0, 2.4, wM); sw.position.set(x, 0, -1.1); s.add(sw); } g.add(s); return s; };
    const wallsA = walls(mat(wallTex(2 + f, ['#7a6a60', '#8a7a70', '#9a8a80', '#aa9a90'], ['#5a5048', '#665a52', '#72665c', '#7e7266'])));
    const wallsB = walls(mat(wallTex(5 + f, ['#2e4440', '#3a524c', '#465e58', '#526a64'], ['#3a3026', '#463a2e', '#524436', '#5e4e3e'])));
    // the door (right): it opens on a dark doorway when someone goes through
    const door = new THREE.Mesh(new THREE.PlaneGeometry(.5, 1.05), new THREE.MeshStandardMaterial({ map: texOf(doorTex(1 + f)), roughness: .8 })); door.position.set(1.2, .53, -2.185); g.add(door);
    for (const [w, h, dx, y] of [[.6, .05, 0, 1.08], [.05, 1.08, -.28, .54], [.05, 1.08, .28, .54]]) { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, .04), frameM); b.position.set(1.2 + dx, y, -2.18); g.add(b); }
    const doorway = new THREE.Mesh(new THREE.PlaneGeometry(.5, 1.05), new THREE.MeshBasicMaterial({ color: '#0c0a0c' })); doorway.position.set(1.2, .53, -2.19); g.add(doorway);
    // —— set A: her bedroom on moving day ——
    const A = new THREE.Group(); g.add(A);
    const win = new THREE.Mesh(new THREE.PlaneGeometry(.55, .6), new THREE.MeshBasicMaterial({ color: '#a8cce8' })); win.position.set(-.5, 1.3, -2.19); A.add(win);
    for (const [w, h, dx, dy] of [[.62, .04, 0, .31], [.62, .04, 0, -.31], [.04, .62, -.29, 0], [.04, .62, .29, 0], [.04, .6, 0, 0]]) { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, .03), new THREE.MeshStandardMaterial({ color: '#e8e0d0' })); b.position.set(-.5 + dx, 1.3 + dy, -2.17); A.add(b); }
    const day = glow('#dfeeff', .9, .35); day.position.set(-.5, 1.3, -2.1); A.add(day);
    const bed = rbox(.9, .3, .75, new THREE.MeshStandardMaterial({ color: '#4a3424', roughness: .9 })); bed.position.set(-1.12, 0, -1.65); A.add(bed);
    const quilt = rbox(.88, .1, .73, new THREE.MeshStandardMaterial({ map: texOf(quiltTex()), roughness: .95 })); quilt.position.set(-1.12, .3, -1.65); A.add(quilt);
    const pil = rbox(.32, .08, .2, new THREE.MeshStandardMaterial({ color: '#e8e2d6', roughness: .95 })); pil.position.set(-1.12, .4, -1.92); A.add(pil);
    // the pile: 12 boxes, 3 columns × 4 rows against the back wall (index = row * 3 + col, the top row leaves first)
    const pile = []; for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) { const b = rbox(.27, .26, .3, cardM[(r + c) % 4]); b.position.set(.02 + c * .29 + (r % 2) * .02, r * .265, -1.95); b.rotation.y = (h2(r, c, 7) - .5) * .12; A.add(b); pile.push(b); }
    // —— set B: her new flat, a year later, on the night of her housewarming ——
    const B = new THREE.Group(); g.add(B);
    const sofaM = new THREE.MeshStandardMaterial({ color: '#a8967a', roughness: .95 }), sofaD = new THREE.MeshStandardMaterial({ color: '#8a7a62', roughness: .95 });
    const seat = rbox(1.5, .36, .55, sofaM); seat.position.set(-.4, 0, -1.9); B.add(seat);
    const back = rbox(1.5, .42, .14, sofaD); back.position.set(-.4, .36, -2.1); B.add(back);
    for (const x of [-1.2, .4]) { const arm = rbox(.12, .5, .58, sofaD); arm.position.set(x, 0, -1.9); B.add(arm); }
    for (const x of [-.65, -.15]) { const seam = rbox(.012, .02, .5, sofaD); seam.position.set(x, .36, -1.88); B.add(seam); }
    const lights = []; for (let i = 0; i < 11; i++) { const x = -1.4 + i * .24, y = 1.72 - Math.sin(Math.PI * ((i % 4) / 4)) * .1; const s = glow(i % 2 ? '#ffc070' : '#ffe2a8', .13, 1.4); s.position.set(x, y, -2.14); B.add(s); lights.push(s); const bulb = rbox(.03, .04, .02, new THREE.MeshBasicMaterial({ color: '#fff0c8' })); bulb.position.set(x, y - .02, -2.15); B.add(bulb); }
    const wire = rbox(2.5, .01, .01, new THREE.MeshBasicMaterial({ color: '#1a140e' })); wire.position.set(-.2, 1.7, -2.16); B.add(wire);
    const pic = new THREE.Mesh(new THREE.PlaneGeometry(.42, .3), new THREE.MeshStandardMaterial({ map: texOf(photoTex()), roughness: .8 })); pic.position.set(-.4, 1.18, -2.18); B.add(pic);
    const picF = rbox(.48, .36, .02, new THREE.MeshStandardMaterial({ color: '#d8c8a0' })); picF.position.set(-.4, 1.0, -2.19); B.add(picF);
    const sideBox = rbox(.27, .26, .3, cardM[1]); sideBox.position.set(.75, 0, -1.95); B.add(sideBox);   // one of the old boxes, now a side table
    const pot = rbox(.12, .12, .12, new THREE.MeshStandardMaterial({ color: '#c8b8a0' })); pot.position.set(.75, .26, -1.95); B.add(pot);
    for (const [dx, dy, r] of [[0, .5, .13], [-.08, .42, .09], [.08, .44, .09]]) { const l = new THREE.Mesh(new THREE.SphereGeometry(r, 8, 6), new THREE.MeshStandardMaterial({ color: '#3e6a3a', roughness: .9 })); l.position.set(.75 + dx, dy, -1.95); B.add(l); }
    const pole = rbox(.03, 1.25, .03, frameM); pole.position.set(-1.45, 0, -1.95); B.add(pole);
    const shade = rbox(.24, .18, .24, new THREE.MeshStandardMaterial({ color: '#f0d8a8', emissive: '#c08040', emissiveIntensity: .6 })); shade.position.set(-1.45, 1.22, -1.95); B.add(shade);
    const lampG = glow('#ffcf8a', .55, .9); lampG.position.set(-1.45, 1.3, -1.9); B.add(lampG);
    const winN = new THREE.Mesh(new THREE.PlaneGeometry(.4, .5), new THREE.MeshBasicMaterial({ color: '#1a2448' })); winN.position.set(.6, 1.35, -2.19); B.add(winN);
    // the lights of each set
    const lightF = new THREE.PointLight('#ffe8cc', 2.8, 3.6, 1.3); lightF.position.set(0, 1.35, -.45); g.add(lightF);
    const winL = new THREE.PointLight('#d8e8ff', 1.6, 3.0, 1.3); winL.position.set(-.5, 1.3, -1.6); g.add(winL);
    const lampL = new THREE.PointLight('#ffc888', 1.6, 2.6, 1.3); lampL.position.set(-1.3, 1.2, -1.6); g.add(lampL);
    // props that move: the boxes they carry, the pillow (downstairs)
    const carryS = rbox(.27, .26, .3, cardM[2]), carryH = rbox(.27, .26, .3, cardM[3]); g.add(carryS, carryH);
    const pillow = rbox(.28, .1, .2, new THREE.MeshStandardMaterial({ color: '#e8dcc0', roughness: .95 })); g.add(pillow);
    const flash = glow('#ffffff', .9, 2.5); flash.visible = false; g.add(flash);
    // —— him, his big sister, her friend ——
    const hero = makePerson({ top: 'red', bottom: 'grey', hair: 'hairDark', shoe: 'sneaker' }, {
      phone: { pose: 'phone' }, blink: { pose: 'phone', blink: 1 }, ptalk: { pose: 'phone', mouth: 1 },
      sit: { pose: 'sit', smile: 1 }, sittalk: { pose: 'sittalk', mouth: 1, smile: 1 }, sitclap: { pose: 'sitclap', smile: 1 },
      stand: { pose: 'stand', smile: 1 }, wave: { pose: 'wave', smile: 1 }, kneel: { pose: 'kneel' }, ...WALK,
      c0: { pose: 'push', step: 0 }, c1: { pose: 'push', step: 1, bob: -1 }, c2: { pose: 'push', step: 2 }, c3: { pose: 'push', step: 3, bob: -1 },
    });
    const sis = makePerson({ top: 'mustard', bottom: 'jean', hair: 'hairBrown', hairStyle: 'long', shoe: 'sneaker' }, {
      stand: { pose: 'stand' }, smile: { pose: 'stand', smile: 1 }, talk: { pose: 'talk', mouth: 1 }, talks: { pose: 'talk', mouth: 1, smile: 1 },
      kneel: { pose: 'kneel' }, wave: { pose: 'wave', smile: 1 }, push: { pose: 'push', smile: 1 },
      sit: { pose: 'sit' }, sitsmile: { pose: 'sit', smile: 1 }, sitsad: { pose: 'sit', blink: 1 }, sittalk: { pose: 'sittalk', mouth: 1 }, ...WALK,
      c0: { pose: 'push', step: 0 }, c1: { pose: 'push', step: 1, bob: -1 }, c2: { pose: 'push', step: 2 }, c3: { pose: 'push', step: 3, bob: -1 },
    });
    const fr = makePerson({ top: 'teal', bottom: 'black', hair: 'hairBlond', hairStyle: 'bun', shoe: 'shoe' }, {
      sit: { pose: 'sit', smile: 1 }, stand: { pose: 'stand', smile: 1 }, film: { pose: 'film' }, ...WALK,
    });
    for (const P of [hero, sis, fr]) { P.shadow.visible = false; g.add(P.root); }
    const phoneL = new THREE.PointLight('#8fc0ff', 1.0, 1.4, 2); g.add(phoneL);
    return { g, A, B, wallsA, wallsB, pile, lights, door, carryS, carryH, pillow, flash, hero, sis, fr, phoneL, lightF, winL, lampL };
  });
  scene.add(new THREE.HemisphereLight('#7080b0', '#1c1418', 1.3));
  const fill = new THREE.PointLight('#c0c8e8', 3.0, 20, 1.2); fill.position.set(0, 2.3, 5); scene.add(fill);
  const _v = new THREE.Vector3(), alt = (t, r, k = 0) => Math.floor(t * r + k) % 2;
  const carryFrame = t => 'c' + Math.floor(t * 7) % 4;
  const BED = [-1.0, .02, -1.2], DOOR = [1.2, 0, -1.95];
  const path = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)];
  const SL = [-.9, .02, -1.5], SM = [-.42, .02, -1.5], SR = [.06, .02, -1.5], PHOTO = [.72, 0, -1.08];
  // a trip: carry from `a` to the door (k0..k1), gone through the door until r0, walk back to `b` (r0..r1)
  const trip = (t, a, b, k0, k1, r0, r1) => {
    if (t < k0) return null;
    if (t < k1) { const k = seg(t, k0, k1); return { p: path(a, DOOR, k), f: carryFrame(t), flip: false, box: true }; }
    if (t < r0) return { p: DOOR, gone: true };
    if (t < r1) { const k = seg(t, r0, r1); return { p: path(DOOR, b, k), f: walkFrame(t), flip: true }; }
    return null;
  };

  function update(t, shot, cam, post, renderer) {
    const u = eio(seg(t, 0, T.end)); cam.position.set(0, 2.17, lerp(13.2, 12.9, u)); cam.lookAt(0, 2.17, -1); cam.fov = 24.0; cam.updateProjectionMatrix();
    const ph = phaseAt(t), late = t >= T.party;
    let flashK = 0;
    floors.forEach((F, f) => {
      const up = f === 0, H = F.hero, S = F.sis, R = F.fr;
      F.A.visible = F.wallsA.visible = !late; F.B.visible = F.wallsB.visible = late;
      F.lightF.color.set(late ? '#ffd8a8' : '#ffe8cc'); F.winL.intensity = late ? 0 : 1.6; F.lampL.intensity = late ? 1.6 : 0;
      F.lights.forEach((s, i) => s.material.opacity = .85 + .15 * Math.sin(t * 2.1 + i * 1.7));
      let hp = BED, hf = t % 2.9 < .1 ? 'blink' : 'phone', hflip = false, hv = true, hbox = false;
      let sp = [-.22, 0, -1.42], sf = 'kneel', sflip = false, sv = true, sbox = false;
      let rp = SR, rf = 'sit', rflip = false, rv = false, doorOpen = false, n = 12;
      F.pillow.visible = false; F.flash.visible = false;
      if (!late) {
        if (up) {
          // he scrolls on her bed the whole morning; she carries alone, one box per trip
          n = t < T.exit1 ? 12 : t < T.h30 ? 11 : t < T.exit2 ? 7 : 6;
          if (t >= 6.36 && t < 8.56 && alt(t, 3)) hf = 'ptalk';
          if (t >= 2.2 && t < T.ask) { sf = 'stand'; sflip = true; }
          else if (t >= T.ask && t < T.lift) { sf = alt(t, 3) ? 'talk' : 'stand'; sflip = true; }
          else if (t >= T.lift && t < 4.3) { sf = 'kneel'; }
          const tr = trip(t, [-.22, 0, -1.42], [.3, 0, -1.4], 4.3, 4.95, 5.35, 6.1) || trip(t, [.62, 0, -1.45], [.3, 0, -1.32], 6.2, 6.95, 7.35, 7.9);
          if (t >= 6.1 && t < 6.2) { sp = [.3, 0, -1.4]; sf = 'stand'; }
          if (tr) { sp = tr.p; sv = !tr.gone; sf = tr.f || sf; sflip = !!tr.flip; sbox = !!tr.box; }
          if (t >= 7.9) { sp = [.3, .02, -1.72]; sf = alt(t, 1.4) ? 'sitsad' : 'sit'; sflip = true; }
          doorOpen = (t >= 4.85 && t < 5.4) || (t >= 6.9 && t < 7.4);
        } else {
          // he locks his phone, gets up and they carry two boxes per trip: empty by 11:30
          n = t < 4.9 ? 12 : t < T.h30 ? 10 : 0;
          if (t >= T.lock && t < T.stand) hf = 'sit';
          else if (t >= T.stand && t < T.go) hf = 'stand';
          else if (t >= T.go && t < 2.9) { const k = seg(t, T.go, 2.9); hp = path(BED, [-.8, 0, -1.15], k); hf = walkFrame(t); }
          else if (t >= 2.9 && t < 4.3) { hp = [-.8, 0, -1.15]; hf = 'stand'; }
          else if (t >= 4.3 && t < 4.5) { hp = path([-.8, 0, -1.15], [-.25, 0, -1.35], seg(t, 4.3, 4.5)); hf = walkFrame(t); }
          else if (t >= 4.5 && t < 4.7) { hp = [-.25, 0, -1.35]; hf = 'kneel'; }
          if (t >= 2.2 && t < T.ask) { sf = 'smile'; sflip = true; }
          else if (t >= T.ask && t < T.lift) { sf = alt(t, 3) ? 'talks' : 'smile'; sflip = true; }
          else if (t >= T.lift && t < 4.3) { sf = 'kneel'; }
          const ts = trip(t, [-.22, 0, -1.42], [.3, 0, -1.42], 4.3, 4.9, 5.3, 6.0) || trip(t, [.62, 0, -1.45], [.5, 0, -1.42], 6.2, 6.9, 7.3, 7.95);
          const th = trip(t, [-.25, 0, -1.35], [-.1, 0, -1.3], 4.7, 5.45, 5.75, 6.15) || trip(t, [-.1, 0, -1.3], [-.2, 0, -1.3], 6.2, 7.2, 7.55, 8.0);
          if (t >= 6.0 && t < 6.2) { sp = [.3, 0, -1.42]; sf = 'smile'; }
          if (t >= 6.15 && t < 6.2) { hp = [-.1, 0, -1.3]; hf = 'stand'; }
          if (ts) { sp = ts.p; sv = !ts.gone; sf = ts.f || sf; sflip = !!ts.flip; sbox = !!ts.box; }
          if (th) { hp = th.p; hv = !th.gone; hf = th.f || hf; hflip = !!th.flip; hbox = !!th.box; }
          if (t >= 8.0) { sp = [.5, 0, -1.42]; hp = [-.2, 0, -1.3]; sflip = true; hflip = false; sf = alt(t, 3) ? 'wave' : 'smile'; hf = alt(t, 3, 1) ? 'wave' : 'stand'; }
          doorOpen = (t >= 4.85 && t < 5.8) || (t >= 6.85 && t < 7.6);
        }
      } else {
        // a year later: her housewarming. The friend gets up to take the photo (flash at T.flash)
        rv = true; sp = SL; sf = 'sitsmile'; sflip = false;
        if (t < 10.4) { rp = SR; rf = 'sit'; }
        else if (t < 11.0) { rp = path(SR, PHOTO, seg(t, 10.4, 11.0)); rf = walkFrame(t); }
        else if (t < 12.4) { rp = PHOTO; rf = 'film'; rflip = true; }
        else rp = PHOTO, rf = 'stand', rflip = true;
        const fk = seg(t, T.flash - .02, T.flash + .3); if (t >= T.flash - .02 && t < T.flash + .3) { F.flash.visible = true; F.flash.material.opacity = 1 - fk; F.flash.position.copy(R.local(28, 14)); flashK = Math.max(flashK, 1 - fk); }
        if (up) {
          hv = false;
          if (t >= 8.8 && t < 11.5) { sf = alt(t, 3) ? 'sittalk' : 'sit'; }
          else if (t >= 12.2) sf = alt(t, 1.3) ? 'sitsad' : 'sit';
          if (t >= 12.4 && t < 13.8) { rp = path(PHOTO, DOOR, seg(t, 12.4, 13.8)); rf = walkFrame(t); rflip = false; }
          else if (t >= 13.8) rv = false;
          doorOpen = t >= 13.7 && t < 14.3;
        } else {
          hp = SM; hf = t >= 8.8 && t < 10.4 && alt(t, 3) ? 'sittalk' : 'sit';
          if (t >= T.verdict) {
            sp = [-1.0, 0, -1.3]; sf = t >= 14.0 && t < 16.9 && alt(t, 3) ? 'talks' : 'smile';
            hf = t >= T.pillow + .3 ? (alt(t, 2.5) ? 'sitclap' : 'sit') : 'sit';
            F.pillow.visible = true;
            const k = eio(seg(t, T.pillow - .25, T.pillow + .15)), a = S.local(30, 25), b = [SM[0] + .05, .38, SM[2] + .08];
            F.pillow.position.set(lerp(a.x, b[0], k), lerp(a.y, b[1], k) + Math.sin(Math.PI * k) * .25, lerp(a.z + .06, b[2], k));
            F.pillow.rotation.z = k * .6;
          }
        }
      }
      F.pile.forEach((b, i) => b.visible = i < n);
      F.door.visible = !doorOpen;
      H.root.visible = hv; H.root.position.set(...hp); H.frame(hf); H.face(cam, hflip);
      S.root.visible = sv; S.root.position.set(...sp); S.frame(sf); S.face(cam, sflip);
      R.root.visible = rv; R.root.position.set(...rp); R.frame(rf); R.face(cam, rflip);
      F.carryS.visible = sv && sbox; if (F.carryS.visible) F.carryS.position.copy(S.local(30, 27)).add(_v.set(0, -.13, .05));
      F.carryH.visible = hv && hbox; if (F.carryH.visible) F.carryH.position.copy(H.local(30, 27)).add(_v.set(0, -.13, .05));
      const lit = ['phone', 'blink', 'ptalk'].includes(hf) && hv;
      F.phoneL.intensity = lit ? 1.0 : 0; if (lit) F.phoneL.position.copy(H.local(25, 18)).add(_v.set(.2, .05, .2));
    });
    post.dof.focus = cam.position.distanceTo(_v.set(0, 2.1, -1.0)); post.dof.aper = 2; post.dof.maxCoc = 3;
    renderer.toneMappingExposure = 1.25 + flashK * .5; post.bloom.strength = .3 + flashK * .3; post.bloom.threshold = .88;
  }
  return { scene, update };
}
