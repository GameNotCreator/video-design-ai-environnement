// "La collecte": the cut-away house, two identical floors. Until 10:30 both floors are his bedroom on Saturday morning
// (bed on the left, window, door on the right): upstairs he scrolls on the bed, downstairs he locks his phone, gets up
// and leaves. From 10:30 both floors become the food drive in front of the supermarket: a light façade with a green
// sign, a lit shop window and sliding glass doors, a folding table with a cream cloth and three boxes that fill up, a
// folding chair at the right end (his spot), a trolley on the left. His two friends hold the table. Upstairs his
// spot stays empty: the old lady who comes out of the store gives her pasta to his friend, he runs in at 12:30 when
// they are carrying the boxes away and ends up alone on the folding chair, scrolling. Downstairs he holds the table,
// the lady gives the pasta to him and shakes his hand, four full boxes, the group photo with him in it.
import * as THREE from 'three';
import { PX, ramp, h2, fbm, texOf, glow, woodPlanks } from './px.js';
import { mat, mesh, box } from './kit.js';
import { makePerson, walkFrame, WALK } from './people.js';
import { T } from './story.js';
import { seg, eio, lerp } from '/core/lib.js';

const FY = [2.25, 0];   // floor heights: [upstairs, downstairs]
function stoneTex() { const P = new PX(64, 32), R = ramp(['#1a1816', '#2a2622', '#3a342e', '#4a433a'], .45); P.fill((x, y) => { const row = y >> 3, off = (row % 2) * 6, edge = (y % 8 === 0) || ((x + off) % 12 === 0); return R(edge ? .15 : .5 + (h2(x >> 2, y >> 2, 3) - .5) * .4, x, y); }); return P.done(); }
function wallTex(s, upC, loC) { const P = new PX(64, 64), up = ramp(upC, .45), lo = ramp(loC, .45); P.fill((x, y) => y < 40 ? up(.55 + (fbm(x * .2, y * .2, s) - .5) * .2 + (h2(x, y, s) - .5) * .06, x, y) : y < 42 ? [60, 56, 52] : lo(.55 + (fbm(x * .2, y * .2, s + 3) - .5) * .2, x, y)); return P.done(); }
function doorTex(s) { const P = new PX(16, 32), R = ramp(['#2a1a10', '#3e2818', '#543822', '#6a482c'], .45); P.fill((x, y) => { const panel = (x > 2 && x < 13) && ((y > 3 && y < 14) || (y > 17 && y < 29)), edge = panel && (x === 3 || x === 12 || y === 4 || y === 13 || y === 18 || y === 28); return R(edge ? .2 : panel ? .65 : .45 + (h2(x, y, s) - .5) * .1, x, y); }); P.set(13, 16, [210, 180, 100]); P.set(13, 17, [210, 180, 100]); return P.done(); }
function quiltTex() { const P = new PX(16, 16); P.fill((x, y) => { const c = ((x >> 2) + (y >> 2)) % 2, n = (h2(x, y, 9) - .5) * 10; return c ? [52 + n, 66 + n, 96 + n] : [92 + n, 108 + n, 140 + n]; }); return P.done(); }
function posterTex() { const P = new PX(12, 16); P.fill((x, y) => y < 10 ? [40 + y * 4, 60 + y * 5, 90 + y * 4] : [30, 34, 44]); P.rect(3, 4, 6, 6, [230, 200, 120]); return P.done(); }
// a moving box seen from the front: brown card, the tape across the top
function cardTex(s) { const P = new PX(16, 16), R = ramp(['#5a3c1e', '#7a5430', '#9a7044', '#b48a58'], .45); P.fill((x, y) => { if (y < 2) return [196, 176, 130]; return R(.55 + (h2(x, y, s) - .5) * .16 - (x === 0 || x === 15 || y === 15 ? .25 : 0), x, y); }); return P.done(); }
// the shop seen through the glass: white shelves, rows of products in muted colours (never the hero's red)
const PROD = [[226, 190, 80], [120, 150, 190], [110, 150, 100], [210, 140, 70], [200, 200, 190], [150, 120, 170]];
function shelfTex(s) { const P = new PX(32, 24); P.fill((x, y) => { if (y % 8 === 7) return [150, 156, 164]; if (y % 8 < 2) return [232, 238, 244]; const c = PROD[Math.floor(h2(x >> 1, (y >> 3) + s, 5) * PROD.length)]; return (x % 2 === 0 && h2(x, y, s) > .85) ? [232, 238, 244] : c; }); return P.done(); }
function signTex() { const P = new PX(64, 8); P.fill((x, y) => [30 + (h2(x, y, 4) - .5) * 6, 74, 52]); const C = [236, 236, 228];   // a pixel trolley in the middle, no name
  for (let x = 28; x < 36; x++) P.set(x, 2, C); for (let x = 29; x < 35; x++) P.set(x, 4, C); P.set(28, 3, C); P.set(35, 3, C); P.set(26, 1, C); P.set(27, 2, C); P.set(30, 6, C); P.set(34, 6, C); return P.done(); }
function clothTex() { const P = new PX(32, 12); P.fill((x, y) => [226 + (h2(x, y, 8) - .5) * 8, 214, 186]); const H = [200, 160, 60];   // a small mustard heart
  for (const [x, y] of [[14, 3], [15, 3], [17, 3], [18, 3], [13, 4], [14, 4], [15, 4], [16, 4], [17, 4], [18, 4], [19, 4], [14, 5], [15, 5], [16, 5], [17, 5], [18, 5], [15, 6], [16, 6], [17, 6], [16, 7]]) P.set(x, y, H); return P.done(); }
function paveTex() { const P = new PX(48, 48), R = ramp(['#4a4a4e', '#5c5c60', '#6e6e70', '#808080'], .45); P.fill((x, y) => { const edge = (x % 12 === 0) || (y % 12 === 0); return R(edge ? .2 : .55 + (h2(x >> 1, y >> 1, 6) - .5) * .25, x, y); }); return P.done(); }
const rbox = (w, h, d, m) => { const g = new THREE.BoxGeometry(w, h, d); g.translate(0, h / 2, 0); const me = new THREE.Mesh(g, m); me.castShadow = me.receiveShadow = true; return me; };
const std = c => new THREE.MeshStandardMaterial({ color: c, roughness: .9 });

export function build() {
  const scene = new THREE.Scene(); scene.background = new THREE.Color('#070912');
  for (let i = 0; i < 40; i++) { const s = glow('#dfe8ff', .05 + h2(i, 3, 1) * .05, 1.2); s.position.set(-6 + h2(i, 1, 1) * 12, -1 + h2(i, 2, 1) * 8, -6); scene.add(s); }
  const found = box(3.6, 1.8, 2.6, mat(stoneTex())); found.position.set(0, -2.05, -1.1); scene.add(found);
  const slabM = new THREE.MeshStandardMaterial({ color: '#241c18', roughness: .9 }), trimM = new THREE.MeshBasicMaterial({ color: '#d8c28e' });
  for (const y of [-.25, 2.0, 4.25]) { const s = box(3.5, .25, 2.5, slabM); s.position.set(0, y, -1.1); scene.add(s); const tr = box(3.5, .025, .02, trimM); tr.position.set(0, y + .11, .16); scene.add(tr); }
  const cardM = [0, 1, 2, 3].map(s => new THREE.MeshStandardMaterial({ map: texOf(cardTex(s)), roughness: .95 }));
  const goodsM = PROD.map(c => std(new THREE.Color(c[0] / 255, c[1] / 255, c[2] / 255)));
  // a box with its goods poking out of the top (the goods show once it is full)
  const fullBox = (g, m, s) => { const b = rbox(.27, .22, .3, m); const goods = new THREE.Group(); goods.position.y = .22;
    for (let i = 0; i < 4; i++) { const w = .07 + h2(i, s, 2) * .04, h = .06 + h2(i, s, 3) * .07; const it = rbox(w, h, .08, goodsM[(i * 2 + s) % goodsM.length]); it.position.set(-.08 + i * .055, 0, (i % 2 ? -.05 : .05)); it.rotation.z = (h2(i, s, 4) - .5) * .3; goods.add(it); }
    b.add(goods); g.add(b); return { b, goods }; };
  const floors = FY.map((y0, f) => {
    const g = new THREE.Group(); g.position.y = y0; scene.add(g);
    const fl = mesh(new THREE.BoxGeometry(3.2, .02, 2.25).translate(0, .01, -1.1), mat(woodPlanks(48, 48, { pw: 4, len: 40, seed: 3 + f }))); g.add(fl);
    const frameM = new THREE.MeshStandardMaterial({ color: '#2a2018', roughness: .9 });
    const walls = (wM) => { const s = new THREE.Group(); const back = box(3.2, 2.0, .1, wM); back.position.set(0, 0, -2.25); s.add(back); for (const x of [-1.65, 1.65]) { const sw = box(.1, 2.0, 2.4, wM); sw.position.set(x, 0, -1.1); s.add(sw); } g.add(s); return s; };
    const wallsA = walls(mat(wallTex(2 + f, ['#4e5a6a', '#5a6676', '#667282', '#727e8e'], ['#4a4038', '#564a40', '#625448', '#6e5e50'])));
    const wallsB = walls(mat(wallTex(5 + f, ['#8e8a84', '#a09c94', '#b2aea6', '#c2beb6'], ['#3a3a40', '#46464c', '#525258', '#5e5e64'])));
    // —— set A: his bedroom, Saturday 10 a.m. ——
    const A = new THREE.Group(); g.add(A);
    const door = new THREE.Mesh(new THREE.PlaneGeometry(.5, 1.05), new THREE.MeshStandardMaterial({ map: texOf(doorTex(1 + f)), roughness: .8 })); door.position.set(1.2, .53, -2.185); A.add(door);
    for (const [w, h, dx, y] of [[.6, .05, 0, 1.08], [.05, 1.08, -.28, .54], [.05, 1.08, .28, .54]]) { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, .04), frameM); b.position.set(1.2 + dx, y, -2.18); A.add(b); }
    const doorway = new THREE.Mesh(new THREE.PlaneGeometry(.5, 1.05), new THREE.MeshBasicMaterial({ color: '#0c0a0c' })); doorway.position.set(1.2, .53, -2.19); A.add(doorway);
    const win = new THREE.Mesh(new THREE.PlaneGeometry(.55, .6), new THREE.MeshBasicMaterial({ color: '#a8cce8' })); win.position.set(-.5, 1.3, -2.19); A.add(win);
    for (const [w, h, dx, dy] of [[.62, .04, 0, .31], [.62, .04, 0, -.31], [.04, .62, -.29, 0], [.04, .62, .29, 0], [.04, .6, 0, 0]]) { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, .03), std('#e8e0d0')); b.position.set(-.5 + dx, 1.3 + dy, -2.17); A.add(b); }
    const day = glow('#dfeeff', .9, .35); day.position.set(-.5, 1.3, -2.1); A.add(day);
    const bed = rbox(.9, .3, .75, std('#4a3424')); bed.position.set(-1.12, 0, -1.65); A.add(bed);
    const quilt = rbox(.88, .1, .73, new THREE.MeshStandardMaterial({ map: texOf(quiltTex()), roughness: .95 })); quilt.position.set(-1.12, .3, -1.65); A.add(quilt);
    const pil = rbox(.32, .08, .2, std('#e8e2d6')); pil.position.set(-1.12, .4, -1.92); A.add(pil);
    const poster = new THREE.Mesh(new THREE.PlaneGeometry(.3, .4), new THREE.MeshStandardMaterial({ map: texOf(posterTex()), roughness: .8 })); poster.position.set(.35, 1.25, -2.19); A.add(poster);
    const desk = rbox(.6, .42, .35, std('#5a4030')); desk.position.set(.35, 0, -2.0); A.add(desk);
    // —— set B: the food drive in front of the supermarket ——
    const B = new THREE.Group(); g.add(B);
    const pave = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 2.25).rotateX(-Math.PI / 2), mat(paveTex())); pave.position.set(0, .022, -1.1); B.add(pave);
    const sign = new THREE.Mesh(new THREE.PlaneGeometry(3.1, .26), new THREE.MeshStandardMaterial({ map: texOf(signTex()), roughness: .7, emissive: '#16382a', emissiveIntensity: .4 })); sign.position.set(0, 1.74, -2.185); B.add(sign);
    const garl = []; for (let i = 0; i < 9; i++) { const s = glow(i % 2 ? '#ffd890' : '#fff0c8', .1, 1.4); s.position.set(-1.4 + i * .35, 1.6 - Math.sin(Math.PI * (i % 3) / 3) * .06, -2.14); B.add(s); garl.push(s); }
    const shopW = new THREE.Mesh(new THREE.PlaneGeometry(1.1, .82), new THREE.MeshBasicMaterial({ map: texOf(shelfTex(1)), color: '#e8eef4' })); shopW.position.set(-.7, .95, -2.19); B.add(shopW);
    for (const [w, h, dx, dy] of [[1.16, .04, 0, .43], [1.16, .04, 0, -.43], [.04, .86, -.57, 0], [.04, .86, .57, 0]]) { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, .03), std('#3e4248')); b.position.set(-.7 + dx, .95 + dy, -2.17); B.add(b); }
    const inside = new THREE.Mesh(new THREE.PlaneGeometry(.8, 1.2), new THREE.MeshBasicMaterial({ map: texOf(shelfTex(4)), color: '#f0f4f8' })); inside.position.set(.95, .6, -2.2); B.add(inside);
    const glassM = new THREE.MeshStandardMaterial({ color: '#9cc0d8', transparent: true, opacity: .45, roughness: .2 });
    const panels = [-1, 1].map(sd => { const p = new THREE.Mesh(new THREE.PlaneGeometry(.4, 1.2), glassM); p.position.set(.95 + sd * .2, .6, -2.17); B.add(p); return p; });
    for (const [w, h, dx, y] of [[.86, .05, 0, 1.22], [.04, 1.22, -.42, .61], [.04, 1.22, .42, .61]]) { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, .04), std('#3e4248')); b.position.set(.95 + dx, y, -2.16); B.add(b); }
    const shopG = glow('#eef6ff', .3, .8); shopG.position.set(.95, .7, -2.1); B.add(shopG);
    // the trolley (left)
    const wireM = std('#8a9098');
    const cart = new THREE.Group(); cart.position.set(-1.32, 0, -1.95); B.add(cart);
    const basket = rbox(.42, .26, .3, new THREE.MeshStandardMaterial({ color: '#9aa2aa', roughness: .5, transparent: true, opacity: .8 })); basket.position.y = .22; cart.add(basket);
    for (const [x, z] of [[-.17, -.12], [.17, -.12], [-.17, .12], [.17, .12]]) { const w = rbox(.04, .05, .04, std('#1a1a1e')); w.position.set(x, 0, z); cart.add(w); }
    const handle = rbox(.03, .32, .03, wireM); handle.position.set(.22, .2, 0); handle.rotation.z = -.3; cart.add(handle);
    // the folding table, the cloth, the three boxes that fill up, a fourth one stacked on top at the end
    const cloth = rbox(1.2, .4, .5, new THREE.MeshStandardMaterial({ map: texOf(clothTex()), roughness: .95 })); cloth.position.set(-.25, 0, -1.4); B.add(cloth);
    const boxes = [-.62, -.25, .12].map((x, i) => { const fb = fullBox(B, cardM[i], i); fb.b.position.set(x, .4, -1.45); fb.b.rotation.y = (h2(i, 1, 7) - .5) * .1; return fb; });
    const top = fullBox(B, cardM[3], 5); top.b.position.set(-.43, .62, -1.45); top.b.rotation.y = .05;
    // his spot: a grey folding chair at the right end of the table
    const chair = new THREE.Group(); chair.position.set(.55, 0, -1.75); B.add(chair);
    const metal = std('#6a6e76');
    const seat = rbox(.3, .03, .3, metal); seat.position.y = .3; chair.add(seat);
    const backr = rbox(.3, .26, .03, metal); backr.position.set(0, .45, -.15); chair.add(backr);
    for (const [x, z] of [[-.13, -.13], [.13, -.13], [-.13, .13], [.13, .13]]) { const l = rbox(.025, .3, .025, metal); l.position.set(x, 0, z); chair.add(l); }
    // the lights of each set
    const lightF = new THREE.PointLight('#ffe8cc', 2.8, 3.6, 1.3); lightF.position.set(0, 1.35, -.45); g.add(lightF);
    const winL = new THREE.PointLight('#d8e8ff', 1.6, 3.0, 1.3); winL.position.set(-.5, 1.3, -1.6); g.add(winL);
    const shopL = new THREE.PointLight('#e8f2ff', 1.8, 3.0, 1.3); shopL.position.set(.6, 1.1, -1.5); g.add(shopL);
    // props that move: the boxes his friends carry away (upstairs), the bag of pasta, the photo flash
    const carryA = rbox(.27, .22, .3, cardM[0]), carryB = rbox(.27, .22, .3, cardM[1]); g.add(carryA, carryB);
    for (const [c, s] of [[carryA, 0], [carryB, 1]]) { const gd = fullBox(new THREE.Group(), cardM[0], s).goods; gd.position.y = .22; c.add(gd); }
    const bag = rbox(.12, .16, .07, std('#e2b84e')); g.add(bag);
    const bagBand = rbox(.122, .04, .072, std('#4a6a9a')); bagBand.position.y = .08; bag.add(bagBand);
    const flash = glow('#ffffff', .9, 2.5); flash.visible = false; g.add(flash);
    // —— him, his two friends from the association, the old lady ——
    const C = { c0: { pose: 'push', step: 0 }, c1: { pose: 'push', step: 1, bob: -1 }, c2: { pose: 'push', step: 2 }, c3: { pose: 'push', step: 3, bob: -1 } };
    const hero = makePerson({ top: 'red', bottom: 'grey', hair: 'hairDark', shoe: 'sneaker' }, {
      phone: { pose: 'phone' }, blink: { pose: 'phone', blink: 1 }, ptalk: { pose: 'phone', mouth: 1 },
      sit: { pose: 'sit', smile: 1 }, stand: { pose: 'stand' }, smile: { pose: 'stand', smile: 1 }, sphone: { pose: 'standphone' },
      wave: { pose: 'wave', smile: 1 }, push: { pose: 'push', smile: 1 }, clap: { pose: 'clap', smile: 1 }, ...WALK,
    });
    const fa = makePerson({ top: 'green', bottom: 'jean', hair: 'hairBlond', hairStyle: 'bun', shoe: 'sneaker' }, {
      stand: { pose: 'stand' }, smile: { pose: 'stand', smile: 1 }, talk: { pose: 'talk', mouth: 1 }, talks: { pose: 'talk', mouth: 1, smile: 1 },
      sphone: { pose: 'standphone' }, wave: { pose: 'wave', smile: 1 }, clap: { pose: 'clap', smile: 1 }, ...WALK, ...C,
    });
    const fb = makePerson({ top: 'purple', bottom: 'black', hair: 'hairBrown', hairStyle: 'short', shoe: 'shoe', glasses: 1 }, {
      stand: { pose: 'stand' }, smile: { pose: 'stand', smile: 1 }, push: { pose: 'push', smile: 1 }, film: { pose: 'film' },
      wave: { pose: 'wave', smile: 1 }, clap: { pose: 'clap', smile: 1 }, ...WALK, ...C,
    });
    const lady = makePerson({ skin: 'skinOld', hair: 'hairWhite', hairStyle: 'bun', top: 'beige', bottom: 'grey', shoe: 'shoe' }, {
      stand: { pose: 'stand', smile: 1 }, push: { pose: 'push', smile: 1 }, ...WALK,
    });
    for (const P of [hero, fa, fb, lady]) { P.shadow.visible = false; g.add(P.root); }
    const phoneL = new THREE.PointLight('#8fc0ff', 1.0, 1.4, 2); g.add(phoneL);
    return { g, A, B, wallsA, wallsB, door, panels, garl, boxes, top, carryA, carryB, bag, flash, hero, fa, fb, lady, phoneL, lightF, winL, shopL };
  });
  scene.add(new THREE.HemisphereLight('#7080b0', '#1c1418', 1.3));
  const fill = new THREE.PointLight('#c0c8e8', 3.0, 20, 1.2); fill.position.set(0, 2.3, 5); scene.add(fill);
  const _v = new THREE.Vector3(), alt = (t, r, k = 0) => Math.floor(t * r + k) % 2;
  const carryFrame = t => 'c' + Math.floor(t * 7) % 4, runFrame = t => ['w0', 'w1', 'w2', 'w3'][Math.floor(t * 11) % 4];
  const path = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)];
  const BED = [-1.0, .02, -1.2], DOORA = [1.2, 0, -1.95];
  const A0 = [-.72, 0, -1.8], B0 = [-.02, 0, -1.8], SPOT = [.55, 0, -1.52], SEAT = [.55, .02, -1.55], STREET = [1.55, 0, -1.25];
  const DOORS = [.95, 0, -2.0], LADY = [1.02, 0, -1.48], BSPOT = [.5, 0, -1.55], EXIT = [-1.78, 0, -1.62], PH = [-1.25, 0, -1.02], MID = [-.08, 0, -1.8];
  // walk from a to b over [k0, k1]; returns null outside
  const walk = (t, a, b, k0, k1, fr = walkFrame) => t >= k0 && t < k1 ? { p: path(a, b, eio(seg(t, k0, k1)) * .15 + seg(t, k0, k1) * .85), f: fr(t), flip: b[0] < a[0] } : null;

  function update(t, shot, cam, post, renderer) {
    const u = eio(seg(t, 0, T.end)); cam.position.set(0, 2.17, lerp(13.2, 12.9, u)); cam.lookAt(0, 2.17, -1); cam.fov = 24.0; cam.updateProjectionMatrix();
    const drive = t >= T.arrive;
    let flashK = 0;
    floors.forEach((F, f) => {
      const up = f === 0, H = F.hero, FA = F.fa, FB = F.fb, L = F.lady;
      F.A.visible = F.wallsA.visible = !drive; F.B.visible = F.wallsB.visible = drive;
      F.winL.intensity = drive ? 0 : 1.6; F.shopL.intensity = drive ? 1.8 : 0;
      F.garl.forEach((s, i) => s.material.opacity = .8 + .2 * Math.sin(t * 2.3 + i * 1.9));
      let hp = BED, hf = t % 2.9 < .1 ? 'blink' : 'phone', hflip = false, hv = true;
      let ap = A0, af = 'stand', aflip = false, av = drive, acar = false;
      let bp = B0, bf = 'stand', bflip = true, bv = drive, bcar = false;
      let lp = DOORS, lf = 'stand', lflip = true, lv = false, bagAt = null, doorOpen = false, k = 0, topV = false, tableN = 3;
      F.flash.visible = false;
      if (!drive) {
        // 10:05, his bedroom: upstairs he scrolls; downstairs he locks his phone, gets up and leaves
        if (!up) {
          if (t >= T.lock && t < T.stand) hf = 'sit';
          else if (t >= T.stand && t < T.go) hf = 'stand';
          else if (t >= T.go) { const w = walk(t, BED, DOORA, T.go, 2.95); hp = w ? w.p : DOORA; hf = w ? w.f : 'stand'; hv = t < 2.95; }
          doorOpen = t >= T.out && t < 3.0;
        }
      } else {
        // the food drive; the downstairs fill: 1 at 4.6, 2 at 5.6, 3 at 7.6 (the lady's pasta), the 4th on top at 12:30
        k = up ? (t >= T.fill ? 2 : t >= T.drop2 ? 1 : 0) : (t >= T.fill ? 3 : t >= T.drop3 ? 2 : t >= T.drop1 ? 1 : 0);
        topV = !up && t >= JUMP3;
        // the lady comes out of the shop at 11:45 with a bag of pasta
        if (t >= T.slide && t < JUMP3) {
          doorOpen = true; lv = t >= T.slide + .1;
          const w = walk(t, DOORS, LADY, T.slide + .1, 7.15);
          if (w) { lp = w.p; lf = w.f; lflip = false; } else { lp = LADY; lf = t >= T.give - .1 && t < T.give + .15 ? 'push' : 'stand'; lflip = true; }
          if (t < T.give) bagAt = L;
        }
        if (up) {
          hv = false;
          if (t < 6.2) { af = t < T.ask ? 'sphone' : (alt(t, 3) ? 'talk' : 'stand'); bf = t >= T.drop2 - .2 && t < T.drop2 + .2 ? 'push' : 'stand'; bflip = !(t >= T.drop2 - .2 && t < T.drop2 + .2); }
          else if (t < JUMP3) {
            // his friend steps into his empty spot to take the bag
            const w = walk(t, B0, BSPOT, 6.55, 7.15); if (w) { bp = w.p; bf = w.f; bflip = false; } else if (t >= 7.15) { bp = BSPOT; bf = t >= T.give - .1 && t < T.fill + .1 ? 'push' : 'smile'; bflip = t >= T.give + .1; }
            if (t >= T.give && t < T.fill) bagAt = FB;
            af = 'smile';
            if (t >= 8.0) { const w2 = walk(t, LADY, DOORS, 8.0, 8.55); if (w2) { lp = w2.p; lf = w2.f; lflip = false; } }
          } else {
            // 12:30: he runs in, it's over: they carry the boxes away, he ends up alone on the folding chair, scrolling
            const r = walk(t, STREET, [.9, 0, -1.25], T.run, 9.35, runFrame);
            hv = t >= T.run; if (r) { hp = r.p; hf = r.f; hflip = true; }
            else if (t < 13.2) { hp = [.9, 0, -1.25]; hf = t < 12.6 ? 'stand' : 'sphone'; hflip = true; }
            else { const w = walk(t, [.9, 0, -1.25], SEAT, 13.2, 13.85); if (w) { hp = w.p; hf = w.f; hflip = true; } else { hp = SEAT; hf = t % 2.9 < .1 ? 'blink' : 'phone'; hflip = false; } }
            af = t >= 8.8 && t < 10.8 ? (alt(t, 3) ? 'talk' : 'stand') : 'stand'; aflip = false; bp = B0; bf = 'stand'; bflip = false;
            const wa = walk(t, A0, EXIT, T.carry, 12.5, carryFrame), wb = walk(t, B0, EXIT, 11.25, 13.0, carryFrame);
            if (wa) { ap = wa.p; af = wa.f; aflip = wa.flip; acar = true; } else if (t >= 12.5) av = false;
            if (wb) { bp = wb.p; bf = wb.f; bflip = wb.flip; bcar = true; } else if (t >= 13.0) bv = false;
            tableN = t >= 11.25 ? 1 : t >= T.carry ? 2 : 3;   // A takes the middle box, B the right one: the empty one stays
          }
        } else {
          if (t < 6.2) {
            const w = walk(t, STREET, SPOT, T.arrive, 3.9); if (w) { hp = w.p; hf = w.f; hflip = true; }
            else { hp = SPOT; hf = t >= T.drop1 - .2 && t < T.drop1 + .2 ? 'push' : 'smile'; hflip = t >= T.drop1 - .2 && t < T.drop1 + .2; }
            af = t >= 3.3 && t < T.ask ? 'wave' : t >= T.ask ? (alt(t, 3) ? 'talks' : 'smile') : 'smile';
            bf = t >= T.drop3 - .2 && t < T.drop3 + .2 ? 'push' : 'smile'; bflip = t >= T.drop3 - .2 && t < T.drop3 + .2;
          } else if (t < JUMP3) {
            hp = SPOT; hflip = false; af = 'smile'; bf = 'smile';
            hf = (t >= T.give - .1 && t < T.give + .2) ? 'push' : (t >= T.give + .2 && t < T.fill + .05) ? 'push' : (t >= T.shake && t < 8.35) ? 'push' : 'smile';
            if (t >= T.give + .2 && t < T.fill + .05) hflip = true;   // he turns to put the bag in the box
            if (t >= T.give && t < T.fill) bagAt = H;
            if (t >= T.shake && t < 8.35) { lf = 'push'; lflip = true; }
            if (t >= 8.35) { const w2 = walk(t, LADY, DOORS, 8.35, 8.6); if (w2) { lp = w2.p; lf = w2.f; lflip = false; } }
          } else {
            // 12:30: four full boxes, the group photo (he is in it), then "same time next week?"
            const wh = walk(t, SPOT, MID, 9.55, 10.25); hp = wh ? wh.p : t < 9.55 ? SPOT : MID; hf = wh ? wh.f : 'smile'; hflip = !!wh;
            const wb = walk(t, B0, PH, 8.85, 9.55); bp = wb ? wb.p : t < 8.85 ? B0 : PH; bf = wb ? wb.f : t >= 10.4 && t < 12.3 ? 'film' : 'smile'; bflip = wb ? true : false;
            ap = [-.55, 0, -1.8]; af = t >= 8.8 && t < 9.6 ? (alt(t, 3) ? 'talks' : 'smile') : 'smile';
            if (t >= 11.3 && t < 12.1) { af = 'wave'; hf = 'wave'; }
            if (t >= T.verdict) { af = t < 16.9 && alt(t, 3) ? 'talks' : 'smile'; aflip = false; hflip = true; hf = t >= T.cheer && t < 15.6 ? (alt(t, 3) ? 'clap' : 'smile') : 'smile'; bf = t >= T.cheer && t < 15.6 ? 'clap' : 'smile'; bflip = false; }
          }
        }
      }
      F.door.visible = !(doorOpen && !drive);
      const op = drive && doorOpen ? eio(seg(t, T.slide, T.slide + .35)) * (1 - eio(seg(t, 8.6, 8.9))) : 0;
      F.panels.forEach((p, i) => p.position.x = .95 + (i ? 1 : -1) * (.2 + op * .32));
      F.boxes.forEach((b, i) => { b.b.visible = drive && !((i === 1 && tableN < 3) || (i === 2 && tableN < 2)); b.goods.visible = 2 - i < k; });
      F.top.b.visible = topV; F.top.goods.visible = true;
      H.root.visible = hv; H.root.position.set(...hp); H.frame(hf); H.face(cam, hflip);
      FA.root.visible = av; FA.root.position.set(...ap); FA.frame(af); FA.face(cam, aflip);
      FB.root.visible = bv; FB.root.position.set(...bp); FB.frame(bf); FB.face(cam, bflip);
      L.root.visible = lv; L.root.position.set(...lp); L.frame(lf); L.face(cam, lflip);
      F.carryA.visible = av && acar; if (F.carryA.visible) F.carryA.position.copy(FA.local(30, 27)).add(_v.set(0, -.11, .05));
      F.carryB.visible = bv && bcar; if (F.carryB.visible) F.carryB.position.copy(FB.local(30, 27)).add(_v.set(0, -.11, .05));
      F.bag.visible = !!bagAt; if (bagAt) F.bag.position.copy(bagAt.local(30, 27)).add(_v.set(0, -.08, .06));
      if (!up && t >= JUMP3) { const fk = seg(t, T.flash - .02, T.flash + .3); if (t >= T.flash - .02 && t < T.flash + .3) { F.flash.visible = true; F.flash.material.opacity = 1 - fk; F.flash.position.copy(FB.local(28, 14)); flashK = Math.max(flashK, 1 - fk); } }
      const lit = ['phone', 'blink', 'ptalk', 'sphone'].includes(hf) && hv;
      F.phoneL.intensity = lit ? 1.0 : 0; if (lit) F.phoneL.position.copy(H.local(25, 18)).add(_v.set(.2, .05, .2));
    });
    post.dof.focus = cam.position.distanceTo(_v.set(0, 2.1, -1.0)); post.dof.aper = 2; post.dof.maxCoc = 3;
    renderer.toneMappingExposure = 1.25 + flashK * .5; post.bloom.strength = .3 + flashK * .3; post.bloom.threshold = .88;
  }
  return { scene, update };
}
const JUMP3 = 8.6;
