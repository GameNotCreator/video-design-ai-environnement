// "Le pote du lycée": the cut-away house, two identical floors. Until 8 p.m. both floors are his bedroom on Friday evening
// (bed on the left, window at dusk, door on the right): his friend's text is on screen; upstairs he scrolls on, downstairs
// he locks his phone, gets up and leaves. 8 p.m.: both floors become a small kebab shop (tiled wall, a lit menu board
// with pictures, the counter and the spit, the cook, a drinks fridge, one table with two chairs). Upstairs his friend
// eats alone next to the empty chair; downstairs he walks in, they hug and laugh all through dinner. 11:40 p.m.: both
// floors become the station platform at night; the train comes in. Upstairs his friend waits alone with his bag, reads
// the late reply and boards alone, the train leaves; downstairs they talk, hug, his friend waves from the train door.
import * as THREE from 'three';
import { PX, ramp, h2, fbm, texOf, glow, woodPlanks } from './px.js';
import { mat, mesh, box } from './kit.js';
import { makePerson, walkFrame, WALK } from './people.js';
import { T } from './story.js';
import { seg, eio, lerp } from '/core/lib.js';

const FY = [2.25, 0];   // floor heights: [upstairs, downstairs]
function stoneTex() { const P = new PX(64, 32), R = ramp(['#1a1816', '#2a2622', '#3a342e', '#4a433a'], .45); P.fill((x, y) => { const row = y >> 3, off = (row % 2) * 6, edge = (y % 8 === 0) || ((x + off) % 12 === 0); return R(edge ? .15 : .5 + (h2(x >> 2, y >> 2, 3) - .5) * .4, x, y); }); return P.done(); }
function wallTex(s, upC, loC) { const P = new PX(64, 64), up = ramp(upC, .45), lo = ramp(loC, .45); P.fill((x, y) => y < 40 ? up(.55 + (fbm(x * .2, y * .2, s) - .5) * .2 + (h2(x, y, s) - .5) * .06, x, y) : y < 42 ? [60, 56, 52] : lo(.55 + (fbm(x * .2, y * .2, s + 3) - .5) * .2, x, y)); return P.done(); }
// the kebab shop wall: small cream tiles above, a brown wainscot below
function tileWallTex(s) { const P = new PX(64, 64), up = ramp(['#9c9078', '#b4a88e', '#c8bca2', '#d8ceb6'], .45), lo = ramp(['#3e2a1e', '#4e3626', '#5e422e', '#6c4e36'], .45);
  P.fill((x, y) => { if (y >= 42) return lo(.55 + (fbm(x * .2, y * .2, s) - .5) * .2, x, y); if (y >= 40) return [70, 56, 44]; const grout = x % 6 === 0 || y % 6 === 0; return up(grout ? .2 : .6 + (h2(x / 6 | 0, y / 6 | 0, s) - .5) * .18, x, y); }); return P.done(); }
function floorTileTex() { const P = new PX(32, 32); P.fill((x, y) => { const c = ((x >> 3) + (y >> 3)) % 2, n = (h2(x, y, 4) - .5) * 8; return c ? [196 + n, 184 + n, 160 + n] : [96 + n, 72 + n, 56 + n]; }); return P.done(); }
function doorTex(s) { const P = new PX(16, 32), R = ramp(['#2a1a10', '#3e2818', '#543822', '#6a482c'], .45); P.fill((x, y) => { const panel = (x > 2 && x < 13) && ((y > 3 && y < 14) || (y > 17 && y < 29)), edge = panel && (x === 3 || x === 12 || y === 4 || y === 13 || y === 18 || y === 28); return R(edge ? .2 : panel ? .65 : .45 + (h2(x, y, s) - .5) * .1, x, y); }); P.set(13, 16, [210, 180, 100]); P.set(13, 17, [210, 180, 100]); return P.done(); }
function quiltTex() { const P = new PX(16, 16); P.fill((x, y) => { const c = ((x >> 2) + (y >> 2)) % 2, n = (h2(x, y, 9) - .5) * 10; return c ? [52 + n, 66 + n, 96 + n] : [92 + n, 108 + n, 140 + n]; }); return P.done(); }
function posterTex() { const P = new PX(12, 16); P.fill((x, y) => y < 10 ? [40 + y * 4, 60 + y * 5, 90 + y * 4] : [30, 34, 44]); P.rect(3, 4, 6, 6, [230, 200, 120]); return P.done(); }
// the lit menu board: four pictures (a wrap, fries, a plate, a drink) with a price bar under each, no words
function menuTex() { const P = new PX(64, 20); P.fill((x, y) => (y < 1 || y > 18) ? [70, 52, 36] : [34, 28, 26]);
  for (let i = 0; i < 4; i++) { const x0 = 3 + i * 15; P.rect(x0, 3, 12, 10, [236, 214, 160]);
    if (i === 0) { P.rect(x0 + 4, 5, 4, 7, [244, 240, 228]); P.rect(x0 + 4, 4, 4, 2, [150, 96, 50]); P.rect(x0 + 5, 4, 2, 1, [110, 150, 80]); }
    if (i === 1) { P.rect(x0 + 3, 8, 6, 4, [200, 160, 60]); for (let k = 0; k < 5; k++) P.rect(x0 + 3 + k, 5 + (k % 2), 1, 3, [244, 214, 110]); }
    if (i === 2) { P.rect(x0 + 2, 9, 8, 2, [246, 244, 236]); P.rect(x0 + 3, 7, 6, 2, [150, 96, 50]); P.rect(x0 + 4, 6, 2, 1, [110, 150, 80]); }
    if (i === 3) { P.rect(x0 + 4, 5, 4, 7, [62, 132, 148]); P.rect(x0 + 4, 5, 4, 1, [200, 210, 214]); }
    P.rect(x0 + 3, 15, 6, 1, [236, 214, 160]); }
  return P.done(); }
// the drinks fridge seen through the glass: shelves of cans and bottles in muted colours (never the hero's red)
const CANS = [[62, 132, 148], [110, 150, 90], [226, 190, 80], [200, 200, 190], [208, 140, 70], [120, 140, 190]];
function fridgeTex() { const P = new PX(16, 32); P.fill((x, y) => { if (y % 8 === 7) return [160, 170, 176]; if (y % 8 < 2) return [210, 232, 238]; const c = CANS[Math.floor(h2(x >> 1, y >> 3, 6) * CANS.length)]; return x % 2 ? c : c.map(v => v * .8); }); return P.done(); }
function paveTex(s) { const P = new PX(48, 48), R = ramp(['#3a3a40', '#4a4a50', '#5a5a60', '#6a6a70'], .45); P.fill((x, y) => { const edge = (x % 16 === 0) || (y % 16 === 0); return R(edge ? .25 : .55 + (h2(x >> 1, y >> 1, s) - .5) * .25, x, y); }); return P.done(); }
function staWallTex() { const P = new PX(64, 64), R = ramp(['#3c3a38', '#4c4946', '#5c5854', '#6a6660'], .45); P.fill((x, y) => { const row = y >> 3, off = (row % 2) * 8, mortar = (y % 8 === 0) || ((x + off) % 16 === 0); return mortar ? [36, 34, 32] : R(.55 + (h2((x + off) >> 4, row, 7) - .5) * .3, x, y); }); return P.done(); }
const rbox = (w, h, d, m) => { const g = new THREE.BoxGeometry(w, h, d); g.translate(0, h / 2, 0); const me = new THREE.Mesh(g, m); me.castShadow = me.receiveShadow = true; return me; };
const std = c => new THREE.MeshStandardMaterial({ color: c, roughness: .9 });

export function build() {
  const scene = new THREE.Scene(); scene.background = new THREE.Color('#070912');
  for (let i = 0; i < 40; i++) { const s = glow('#dfe8ff', .05 + h2(i, 3, 1) * .05, 1.2); s.position.set(-6 + h2(i, 1, 1) * 12, -1 + h2(i, 2, 1) * 8, -6); scene.add(s); }
  const found = box(3.6, 1.8, 2.6, mat(stoneTex())); found.position.set(0, -2.05, -1.1); scene.add(found);
  const slabM = new THREE.MeshStandardMaterial({ color: '#241c18', roughness: .9 }), trimM = new THREE.MeshBasicMaterial({ color: '#d8c28e' });
  for (const y of [-.25, 2.0, 4.25]) { const s = box(3.5, .25, 2.5, slabM); s.position.set(0, y, -1.1); scene.add(s); const tr = box(3.5, .025, .02, trimM); tr.position.set(0, y + .11, .16); scene.add(tr); }
  const wrapM = std('#efe9dc'), meatM = std('#8a5a30'), canM = [std('#3e8494'), std('#6a9a5a')], friesM = std('#c4a040');
  const kebabOn = (g, x, z) => { const k = new THREE.Group(); k.position.set(x, .4, z); g.add(k);
    const w = new THREE.Mesh(new THREE.CylinderGeometry(.035, .03, .14, 10), wrapM); w.rotation.z = Math.PI / 2 - .25; w.position.y = .04; k.add(w);
    const m = new THREE.Mesh(new THREE.CylinderGeometry(.03, .03, .02, 10), meatM); m.rotation.z = Math.PI / 2 - .25; m.position.set(.07, .058, 0); k.add(m); return k; };
  const floors = FY.map((y0, f) => {
    const g = new THREE.Group(); g.position.y = y0; scene.add(g);
    const fl = mesh(new THREE.BoxGeometry(3.2, .02, 2.25).translate(0, .01, -1.1), mat(woodPlanks(48, 48, { pw: 4, len: 40, seed: 3 + f }))); g.add(fl);
    const frameM = new THREE.MeshStandardMaterial({ color: '#2a2018', roughness: .9 });
    const walls = (wM) => { const s = new THREE.Group(); const back = box(3.2, 2.0, .1, wM); back.position.set(0, 0, -2.25); s.add(back); for (const x of [-1.65, 1.65]) { const sw = box(.1, 2.0, 2.4, wM); sw.position.set(x, 0, -1.1); s.add(sw); } g.add(s); return s; };
    const wallsA = walls(mat(wallTex(2 + f, ['#4e5a6a', '#5a6676', '#667282', '#727e8e'], ['#4a4038', '#564a40', '#625448', '#6e5e50'])));
    const wallsB = walls(mat(tileWallTex(5 + f)));
    const wallsC = walls(mat(staWallTex()));
    // —— set A: his bedroom, Friday 6 p.m. ——
    const A = new THREE.Group(); g.add(A);
    const door = new THREE.Mesh(new THREE.PlaneGeometry(.5, 1.05), new THREE.MeshStandardMaterial({ map: texOf(doorTex(1 + f)), roughness: .8 })); door.position.set(1.2, .53, -2.185); A.add(door);
    for (const [w, h, dx, y] of [[.6, .05, 0, 1.08], [.05, 1.08, -.28, .54], [.05, 1.08, .28, .54]]) { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, .04), frameM); b.position.set(1.2 + dx, y, -2.18); A.add(b); }
    const doorway = new THREE.Mesh(new THREE.PlaneGeometry(.5, 1.05), new THREE.MeshBasicMaterial({ color: '#0c0a0c' })); doorway.position.set(1.2, .53, -2.19); A.add(doorway);
    const win = new THREE.Mesh(new THREE.PlaneGeometry(.55, .6), new THREE.MeshBasicMaterial({ color: '#c8b0c8' })); win.position.set(-.5, 1.3, -2.19); A.add(win);
    for (const [w, h, dx, dy] of [[.62, .04, 0, .31], [.62, .04, 0, -.31], [.04, .62, -.29, 0], [.04, .62, .29, 0], [.04, .6, 0, 0]]) { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, .03), std('#e8e0d0')); b.position.set(-.5 + dx, 1.3 + dy, -2.17); A.add(b); }
    const dusk = glow('#ffd8b0', .7, .35); dusk.position.set(-.5, 1.3, -2.1); A.add(dusk);
    const bed = rbox(.9, .3, .75, std('#4a3424')); bed.position.set(-1.12, 0, -1.65); A.add(bed);
    const quilt = rbox(.88, .1, .73, new THREE.MeshStandardMaterial({ map: texOf(quiltTex()), roughness: .95 })); quilt.position.set(-1.12, .3, -1.65); A.add(quilt);
    const pil = rbox(.32, .08, .2, std('#e8e2d6')); pil.position.set(-1.12, .4, -1.92); A.add(pil);
    const poster = new THREE.Mesh(new THREE.PlaneGeometry(.3, .4), new THREE.MeshStandardMaterial({ map: texOf(posterTex()), roughness: .8 })); poster.position.set(.35, 1.25, -2.19); A.add(poster);
    const desk = rbox(.6, .42, .35, std('#5a4030')); desk.position.set(.35, 0, -2.0); A.add(desk);
    // —— set B: the kebab shop, 8 p.m. ——
    const B = new THREE.Group(); g.add(B);
    const ftile = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 2.25).rotateX(-Math.PI / 2), mat(floorTileTex())); ftile.position.set(0, .022, -1.1); B.add(ftile);
    const menu = new THREE.Mesh(new THREE.PlaneGeometry(1.5, .47), new THREE.MeshStandardMaterial({ map: texOf(menuTex()), roughness: .6, emissive: '#3a2c1c', emissiveIntensity: .6 })); menu.position.set(-.72, 1.6, -2.185); B.add(menu);
    const menuG = glow('#ffe6b8', .22, 1.3); menuG.position.set(-.72, 1.6, -2.12); B.add(menuG);
    const counter = rbox(1.25, .55, .35, std('#6a4a34')); counter.position.set(-.88, 0, -1.86); B.add(counter);
    const ctop = rbox(1.29, .03, .39, std('#a8acb0')); ctop.position.set(-.88, .55, -1.86); B.add(ctop);
    const heater = new THREE.Mesh(new THREE.PlaneGeometry(.2, .42), new THREE.MeshBasicMaterial({ color: '#e8a050' })); heater.position.set(-1.3, .82, -2.06); B.add(heater);
    const heatG = glow('#ffb060', .4, 1.0); heatG.position.set(-1.3, .8, -1.98); B.add(heatG);
    const spit = new THREE.Mesh(new THREE.CylinderGeometry(.085, .055, .36, 10), meatM); spit.position.set(-1.3, .78, -1.93); B.add(spit);
    const rod = rbox(.012, .5, .012, std('#a8acb0')); rod.position.set(-1.3, .56, -1.93); B.add(rod);
    const fridge = rbox(.45, 1.15, .3, std('#2a2e34')); fridge.position.set(1.3, 0, -2.04); B.add(fridge);
    const fglass = new THREE.Mesh(new THREE.PlaneGeometry(.37, 1.0), new THREE.MeshBasicMaterial({ map: texOf(fridgeTex()), color: '#dceef2' })); fglass.position.set(1.3, .6, -1.885); B.add(fglass);
    const fridgeG = glow('#cdeef6', .25, .8); fridgeG.position.set(1.3, .7, -1.82); B.add(fridgeG);
    const table = rbox(.86, .4, .36, std('#7a5638')); table.position.set(.46, 0, -1.3); B.add(table);
    const chairs = [.2, .72].map(x => { const c = new THREE.Group(); c.position.set(x, 0, -1.75); B.add(c); const m = std('#5a3c28');
      const seat = rbox(.28, .03, .28, m); seat.position.y = .3; c.add(seat); const backr = rbox(.28, .46, .03, std('#9a7048')); backr.position.set(0, .33, -.14); c.add(backr); const rail = rbox(.3, .04, .04, std('#b08458')); rail.position.set(0, .78, -.14); c.add(rail);
      for (const [lx, lz] of [[-.12, -.12], [.12, -.12], [-.12, .12], [.12, .12]]) { const l = rbox(.025, .3, .025, m); l.position.set(lx, 0, lz); c.add(l); } return c; });
    const kebabH = kebabOn(B, .22, -1.3), kebabY = kebabOn(B, .7, -1.3);   // Hugo's and his
    const canH = new THREE.Mesh(new THREE.CylinderGeometry(.022, .022, .07, 8), canM[0]); canH.position.set(.38, .435, -1.36); B.add(canH);
    const canY = new THREE.Mesh(new THREE.CylinderGeometry(.022, .022, .07, 8), canM[1]); canY.position.set(.56, .435, -1.36); B.add(canY);
    const fries = rbox(.07, .06, .05, friesM); fries.position.set(.47, .4, -1.26); B.add(fries);
    // —— set C: the station platform at night ——
    const C = new THREE.Group(); g.add(C);
    const plat = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 2.25).rotateX(-Math.PI / 2), mat(paveTex(6 + f))); plat.position.set(0, .022, -1.1); C.add(plat);
    const edge = box(3.2, .03, .08, new THREE.MeshBasicMaterial({ color: '#d8bc48' })); edge.position.set(0, .02, -1.5); C.add(edge);
    const pole = box(.04, 1.5, .04, std('#2a2a30')); pole.position.set(-1.35, 0, -1.3); C.add(pole);
    const sclock = new THREE.Mesh(new THREE.CircleGeometry(.14, 20), new THREE.MeshStandardMaterial({ color: '#f0ece2', roughness: .8, emissive: '#5a5850', emissiveIntensity: .5 })); sclock.position.set(-1.35, 1.6, -1.27); C.add(sclock);
    const handM = new THREE.MeshBasicMaterial({ color: '#222' });
    for (const [len, a] of [[.07, (11 + 40 / 60) / 12], [.11, 40 / 60]]) { const h = new THREE.Mesh(new THREE.BoxGeometry(.014, len, .01).translate(0, len / 2, 0), handM); h.position.set(-1.35, 1.6, -1.255); h.rotation.z = -Math.PI * 2 * a; C.add(h); }
    const sign = box(.9, .2, .03, std('#2c3e6e')); sign.position.set(.2, 1.75, -2.18); C.add(sign);
    const signT = box(.6, .04, .01, new THREE.MeshBasicMaterial({ color: '#e8ecf4' })); signT.position.set(.2, 1.84, -2.16); C.add(signT);
    const lamps = [-.9, .2, 1.2].map(x => { const s = glow('#ffe2b0', .35, 1.1); s.position.set(x, 1.95, -2.1); C.add(s); return s; });
    const train = new THREE.Group(); C.add(train);
    const body = box(3.6, 1.15, .5, new THREE.MeshStandardMaterial({ color: '#9c9890', roughness: .6 })); body.position.set(0, .12, -1.95); train.add(body);
    const stripe = box(3.6, .1, .01, new THREE.MeshBasicMaterial({ color: '#2a6a8a' })); stripe.position.set(0, .45, -1.69); train.add(stripe);
    for (let k = 0; k < 6; k++) { if (k === 3) continue; const w = new THREE.Mesh(new THREE.PlaneGeometry(.36, .3), new THREE.MeshBasicMaterial({ color: '#f0dca8' })); w.position.set(-1.5 + k * .6, .95, -1.695); train.add(w); }
    const tdoorway = new THREE.Mesh(new THREE.PlaneGeometry(.38, .95), new THREE.MeshBasicMaterial({ color: '#4a3e2e' })); tdoorway.position.set(.6, .6, -1.694); train.add(tdoorway);
    const tdoor = new THREE.Mesh(new THREE.PlaneGeometry(.38, .95), new THREE.MeshStandardMaterial({ color: '#6a7a8a', roughness: .5 })); tdoor.position.set(.6, .6, -1.692); train.add(tdoor);
    // Hugo's bag (navy holdall with a strap)
    const bag = new THREE.Group(); g.add(bag);
    const bagB = rbox(.3, .17, .15, std('#2c3754')); bag.add(bagB); const bagS = rbox(.12, .05, .02, std('#1a1a1e')); bagS.position.set(0, .17, 0); bag.add(bagS);
    // the lights of each set
    const lightF = new THREE.PointLight('#ffe8cc', 2.8, 3.6, 1.3); lightF.position.set(0, 1.35, -.45); g.add(lightF);
    const winL = new THREE.PointLight('#ffd8b8', 1.4, 3.0, 1.3); winL.position.set(-.5, 1.3, -1.6); g.add(winL);
    const shopL = new THREE.PointLight('#ffdcaa', 1.8, 3.0, 1.3); shopL.position.set(-.2, 1.2, -1.4); g.add(shopL);
    const staL = new THREE.PointLight('#ffe8c4', 1.6, 3.2, 1.3); staL.position.set(.1, 1.6, -1.2); g.add(staL);
    // —— him, Hugo, the cook ——
    const SIT = { sit: { pose: 'sit', smile: 1 }, stalk: { pose: 'sittalk', mouth: 1, smile: 1 }, stalk2: { pose: 'sittalk', smile: 1 }, slaugh: { pose: 'sitclap', smile: 1 }, slaugh2: { pose: 'sitclap', smile: 1, bob: -1 } };
    const hero = makePerson({ top: 'red', bottom: 'grey', hair: 'hairDark', shoe: 'sneaker' }, {
      phone: { pose: 'phone' }, blink: { pose: 'phone', blink: 1 }, ptalk: { pose: 'phone', mouth: 1 },
      stand: { pose: 'stand' }, smile: { pose: 'stand', smile: 1 }, talk: { pose: 'talk', mouth: 1, smile: 1 },
      wave: { pose: 'wave', smile: 1 }, push: { pose: 'push', smile: 1 }, ...SIT, ...WALK,
    });
    const hugo = makePerson({ top: 'teal', bottom: 'jean', hair: 'hairBrown', hairStyle: 'short', shoe: 'sneaker' }, {
      phone: { pose: 'phone' }, pblink: { pose: 'phone', blink: 1 }, sphone: { pose: 'standphone' }, sphone2: { pose: 'standphone', blink: 1 },
      sitlow: { pose: 'sit', blink: 1 }, stand: { pose: 'stand' }, sad: { pose: 'stand', blink: 1, bob: 1 }, smile: { pose: 'stand', smile: 1 },
      talk: { pose: 'talk', mouth: 1, smile: 1 }, wave: { pose: 'wave', smile: 1 }, wave2: { pose: 'wave', smile: 1, mouth: 1 }, push: { pose: 'push', smile: 1 }, ...SIT, ...WALK,
    });
    const cook = makePerson({ top: 'white', bottom: 'black', hair: 'hairDark', beard: 1, shoe: 'shoe' }, { stand: { pose: 'stand' }, push: { pose: 'push' }, smile: { pose: 'stand', smile: 1 } });
    for (const P of [hero, hugo, cook]) { P.shadow.visible = false; g.add(P.root); }
    const phoneL = new THREE.PointLight('#8fc0ff', 1.0, 1.4, 2); g.add(phoneL);
    const phoneL2 = new THREE.PointLight('#8fc0ff', 1.0, 1.4, 2); g.add(phoneL2);
    return { g, A, B, C, wallsA, wallsB, wallsC, door, spit, chairs, kebabY, canY, fries, train, tdoor, bag, hero, hugo, cook, phoneL, phoneL2, lightF, winL, shopL, staL, lamps };
  });
  scene.add(new THREE.HemisphereLight('#7080b0', '#1c1418', 1.3));
  const fill = new THREE.PointLight('#c0c8e8', 3.0, 20, 1.2); fill.position.set(0, 2.3, 5); scene.add(fill);
  const _v = new THREE.Vector3(), alt = (t, r, k = 0) => Math.floor(t * r + k) % 2;
  const path = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)];
  const BED = [-1.0, .02, -1.2], DOORA = [1.2, 0, -1.95];
  const STREET = [1.55, 0, -1.25], HSTAND = [.8, 0, -1.6], USTAND = [.14, 0, -1.6], SEATL = [.2, .02, -1.55], SEATR = [.72, .02, -1.55], COOK = [-.72, 0, -2.08];
  const PU = [-.3, 0, -1.1], PH = [-.82, 0, -1.08], PG = [-.08, 0, -1.08], TDOOR = [.6, .06, -1.6], BAGP = [.18, 0, -1.15];
  const walk = (t, a, b, k0, k1, fr = walkFrame) => t >= k0 && t < k1 ? { p: path(a, b, eio(seg(t, k0, k1)) * .15 + seg(t, k0, k1) * .85), f: fr(t), flip: b[0] < a[0] } : null;

  function update(t, shot, cam, post, renderer) {
    const u = eio(seg(t, 0, T.end)); cam.position.set(0, 2.17, lerp(13.2, 12.9, u)); cam.lookAt(0, 2.17, -1); cam.fov = 24.0; cam.updateProjectionMatrix();
    const ph = t < 3.0 ? 0 : t < T.train ? 1 : 2;
    floors.forEach((F, f) => {
      const up = f === 0, H = F.hero, G = F.hugo, K = F.cook;
      F.A.visible = F.wallsA.visible = ph === 0; F.B.visible = F.wallsB.visible = ph === 1; F.C.visible = F.wallsC.visible = ph === 2;
      F.winL.intensity = ph === 0 ? 1.4 : 0; F.shopL.intensity = ph === 1 ? 1.8 : 0; F.staL.intensity = ph === 2 ? 1.6 : 0;
      F.lamps.forEach((s, i) => s.material.opacity = .85 + .15 * Math.sin(t * 1.7 + i * 2.1));
      F.spit.rotation.y = t * 1.6;
      let hp = BED, hf = t % 2.9 < .1 ? 'blink' : 'phone', hflip = false, hv = true;
      let gp = SEATL, gf = 'sit', gflip = false, gv = false, kv = ph === 1, kf = 'stand', bagAt = null, bagP = null, doorOpen = false, tOpen = false;
      if (ph === 0) {
        // 6 p.m., his bedroom: the text on screen; upstairs he scrolls on; downstairs he reads it, locks his phone and leaves
        if (!up) {
          if (t >= .3 && t < T.lock) hf = alt(t, 6) ? 'ptalk' : 'phone';
          else if (t >= T.lock && t < T.stand) hf = 'sit';
          else if (t >= T.stand && t < T.go) hf = 'stand';
          else if (t >= T.go) { const w = walk(t, BED, DOORA, T.go, 2.95); hp = w ? w.p : DOORA; hf = w ? w.f : 'stand'; hv = t < 2.95; }
          doorOpen = t >= T.out && t < 3.0;
        }
      } else if (ph === 1) {
        // 8 p.m., the kebab shop
        gv = true; kf = (t >= 5.0 && t < 5.4) || (t >= 7.0 && t < 7.4) ? 'push' : 'stand';
        if (up) {
          hv = false; gp = SEATL; gflip = false;
          gf = t < 6.95 ? (t % 2.7 < .1 ? 'pblink' : 'phone') : t < 7.6 ? 'sitlow' : 'sit';
        } else {
          if (t < T.sit) {
            const w = walk(t, STREET, HSTAND, T.arrive, 3.9); if (w) { hp = w.p; hf = w.f; hflip = true; } else { hp = HSTAND; hf = t >= T.greet ? 'push' : 'smile'; hflip = true; }
            gp = USTAND; gflip = false; gf = t >= 3.15 && t < T.greet ? 'wave' : t >= T.greet ? 'push' : 'smile';
          } else {
            hp = SEATR; hflip = true; gp = SEATL; gflip = false;
            const lau = [T.laugh1, T.laugh2, T.laugh3].some(a => t >= a && t < a + .55);
            if (lau) { hf = alt(t, 5) ? 'slaugh' : 'slaugh2'; gf = alt(t, 5, 1) ? 'slaugh' : 'slaugh2'; }
            else if (t < T.laugh1) { gf = alt(t, 3) ? 'stalk' : 'stalk2'; hf = 'sit'; }
            else if (t >= 6.0 && t < T.laugh2) { hf = alt(t, 3) ? 'stalk' : 'stalk2'; gf = 'sit'; }
            else if (t >= 6.95 && t < T.laugh3) { gf = alt(t, 3) ? 'stalk' : 'stalk2'; hf = 'sit'; }
            else { hf = 'sit'; gf = 'sit'; }
          }
        }
        if (!up) bagP = [-.14, 0, -1.62]; else bagP = [-.14, 0, -1.62];
      } else {
        // 11:40 p.m., the platform: the train comes in; upstairs it leaves after the verdict with Hugo alone on it
        gv = true; kv = false;
        if (up) {
          hv = false;
          if (t < 12.4) { gp = PU; gf = t % 2.6 < .1 ? 'sphone2' : 'sphone'; gflip = false; bagP = [-.62, 0, -1.12]; }
          else if (t < T.board) { gp = PU; gf = 'sad'; gflip = false; bagP = [-.62, 0, -1.12]; }
          else { const w = walk(t, PU, TDOOR, T.board, 13.3); if (w) { gp = w.p; gf = w.f; gflip = false; bagAt = G; } else gv = false; }
          tOpen = t >= 9.0 && t < 13.4;
        } else {
          hp = PH; hflip = false; gp = PG; gflip = true;
          if (t < T.hug) { const talkH = t >= 9.4 && t < 10.2; gf = talkH ? 'smile' : (alt(t, 3) ? 'talk' : 'smile'); hf = talkH ? (alt(t, 3) ? 'talk' : 'smile') : 'smile'; bagP = BAGP; }
          else if (t < 11.55) { const k = eio(seg(t, T.hug, T.hug + .25)) * (1 - eio(seg(t, 11.3, 11.55))); hp = [lerp(-.82, -.6, k), 0, -1.08]; gp = [lerp(-.08, -.3, k), 0, -1.08]; hf = 'push'; gf = 'push'; bagP = BAGP; }
          else {
            const w = walk(t, PG, TDOOR, 11.6, 12.4); hf = 'smile';
            if (w) { gp = w.p; gf = w.f; gflip = false; bagAt = G; }
            else if (t < 11.6) { gf = 'smile'; bagP = BAGP; }
            else { gp = TDOOR; gflip = true; bagP = [.82, 0, -1.6];
              if (t < T.verdict - .05) gf = t >= 12.6 ? (alt(t, 3) ? 'wave' : 'smile') : 'smile';
              else gf = t < 16.9 ? (alt(t, 3) ? 'wave2' : 'talk') : 'wave';
              if (t >= 14.35) hf = alt(t, 3) ? 'wave' : 'smile'; }
          }
          tOpen = t >= 9.0;
        }
        const kin = eio(seg(t, T.train, 8.7)), kout = up ? eio(seg(t, T.depart, T.depart + 1.5)) : 0;
        F.train.position.x = lerp(3.8, 0, kin) - kout * 4.4;
      }
      F.door.visible = !(doorOpen && ph === 0);
      F.tdoor.visible = !tOpen;
      F.kebabY.visible = !up; F.canY.visible = !up; F.fries.visible = !up;
      H.root.visible = hv; H.root.position.set(...hp); H.frame(hf); H.face(cam, hflip);
      G.root.visible = gv; G.root.position.set(...gp); G.frame(gf); G.face(cam, gflip);
      K.root.visible = kv; K.root.position.set(...COOK); K.frame(kf); K.face(cam, false);
      F.bag.visible = ph > 0 && (!!bagAt || !!bagP);
      if (bagAt) { F.bag.position.copy(bagAt.local(30, 30)).add(_v.set(0, -.12, .06)); } else if (bagP) F.bag.position.set(...bagP);
      const lit = ['phone', 'blink', 'ptalk'].includes(hf) && hv;
      F.phoneL.intensity = lit ? 1.0 : 0; if (lit) F.phoneL.position.copy(H.local(25, 18)).add(_v.set(.2, .05, .2));
      const lit2 = ['phone', 'pblink', 'sphone', 'sphone2'].includes(gf) && gv;
      F.phoneL2.intensity = lit2 ? 1.0 : 0; if (lit2) F.phoneL2.position.copy(G.local(25, 18)).add(_v.set(.2, .05, .2));
    });
    post.dof.focus = cam.position.distanceTo(_v.set(0, 2.1, -1.0)); post.dof.aper = 2; post.dof.maxCoc = 3;
    renderer.toneMappingExposure = 1.25; post.bloom.strength = .3; post.bloom.threshold = .88;
  }
  return { scene, update };
}
