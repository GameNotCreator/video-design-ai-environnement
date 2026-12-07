// "Le premier Noël loin": the cut-away building, two floors, two sets. The kitchen of a student residence (cold pale
// tiles, a grey lino floor, the counter and sink at the back left, the fridge at the back right, a fluorescent tube over
// a formica table, the window: snow on a December night). The dining room at his parents' (warm wallpaper, parquet, the
// Christmas tree in the back left corner with its gold and white lights and the presents under it, a cream cloth, the
// candles, the roast, the pendant lamp). Phase 0, the 23rd: both floors in the kitchen, him and Matteo at the table.
// Phase 1, the 24th at 8 p.m.: upstairs Matteo alone in the kitchen, one plate; downstairs the dining room, his mother
// puts one more plate on the table, for Matteo. Phase 2: the Christmas Eve photo (upstairs Matteo photographs his
// plate, alone; downstairs the family photo: the camera on its tripod, its timer light, the flash).
import * as THREE from 'three';
import { PX, ramp, h2, fbm, texOf, glow, woodPlanks } from './px.js';
import { mat, mesh, box } from './kit.js';
import { makePerson, walkFrame, WALK } from './people.js';
import { T, phaseAt } from './story.js';
import { seg, ss, eio, lerp } from '/core/lib.js';

const FY = [2.25, 0];   // floor heights: [upstairs, downstairs]
function stoneTex() { const P = new PX(64, 32), R = ramp(['#1a1816', '#2a2622', '#3a342e', '#4a433a'], .45); P.fill((x, y) => { const row = y >> 3, off = (row % 2) * 6, edge = (y % 8 === 0) || ((x + off) % 12 === 0); return R(edge ? .15 : .5 + (h2(x >> 2, y >> 2, 3) - .5) * .4, x, y); }); return P.done(); }
// 48x48: pale cold tiles (the residence kitchen), grey grout, a dark skirting
function tileTex(s) { const P = new PX(48, 48), R = ramp(['#66706a', '#7a847c', '#8c968c', '#9ea69a'], .45);
  P.fill((x, y) => y >= 45 ? [40, 44, 46] : (x % 8 === 0 || y % 8 === 0) ? [74, 80, 78] : R(.6 + (h2(x >> 3, y >> 3, s) - .5) * .25 + (h2(x, y, s) - .5) * .06, x, y)); return P.done(); }
// 48x48: the grey lino floor, large squares
function linoTex(s) { const P = new PX(48, 48), A = ramp(['#2a2e30', '#363a3c', '#42464a'], .45), B = ramp(['#3e4244', '#4a4e52', '#565a5e'], .45);
  P.fill((x, y) => (((x >> 3) + (y >> 3)) % 2 ? A : B)(.5 + (h2(x, y, s) - .5) * .3, x, y)); return P.done(); }
// 48x48: warm striped wallpaper over a skirting board (the parents' dining room)
function wallTex(s) { const P = new PX(48, 48), R = ramp(['#5e4632', '#6e543c', '#7e6246', '#8c7052'], .45);
  P.fill((x, y) => y >= 45 ? [46, 32, 22] : R(.55 + ((x % 8) < 3 ? .1 : 0) + (fbm(x * .2, y * .2, s) - .5) * .2 + (h2(x, y, s) - .5) * .05, x, y)); return P.done(); }
// the night outside: deep blue, roofs, snow on the sill and a few flakes in the air
function nightTex() { const P = new PX(24, 20); P.fill((x, y) => { const k = y / 20; let c = [18 + k * 14, 26 + k * 16, 58 + k * 20];
  if (y > 13 - Math.round(h2(x >> 2, 1, 5) * 4)) c = [12, 14, 26]; if (y > 17) c = [210, 216, 228]; if (h2(x, y, 9) > .93 && y < 15) c = [220, 226, 236]; return c; }); return P.done(); }
// a cream tablecloth with a gold band along its edges
function clothTex() { const P = new PX(48, 16), C = [228, 220, 200], D = [214, 204, 182], G = [176, 146, 80]; P.fill((x, y) => (y === 2 || y === 13) ? G : ((x + y) % 6 === 0 ? D : C)); return P.done(); }
const rbox = (w, h, d, m) => { const g = new THREE.BoxGeometry(w, h, d); g.translate(0, h / 2, 0); const me = new THREE.Mesh(g, m); me.castShadow = me.receiveShadow = true; return me; };
const std = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: .85, ...o });
const at = (o, x, y, z) => { o.position.set(x, y, z); return o; };
const cyl = (r0, r1, h, m, n = 16) => new THREE.Mesh(new THREE.CylinderGeometry(r0, r1, h, n).translate(0, h / 2, 0), m);

// the chairs (x), the seat depth; the table; Matteo's mother's first place (front right, the plate held out)
const C = { me: -.18, mat: .43, mom: 1.04 }, SZ = -1.58, MOM0 = [.95, 0, -1.0];
const TABLE = [.43, 0, -1.3], TOPY = .5, PZ = -1.2, PHD = [.04, TOPY, -1.16], CAMP = [-.72, 0, -.74], TREE = [-1.2, 0, -1.86];

export function build() {
  const scene = new THREE.Scene(); scene.background = new THREE.Color('#141826');
  const found = box(3.6, 1.8, 2.6, mat(stoneTex())); found.position.set(0, -2.05, -1.1); scene.add(found);
  const slabM = std('#2a2622', { roughness: .9 }), trimM = new THREE.MeshBasicMaterial({ color: '#d8c28e' });
  for (const y of [-.25, 2.0, 4.25]) { const s = box(3.5, .25, 2.5, slabM); s.position.set(0, y, -1.1); scene.add(s); const tr = box(3.5, .025, .02, trimM); tr.position.set(0, y + .11, .16); scene.add(tr); }
  const nightT = texOf(nightTex()), clothM = mat(clothTex());
  const floors = FY.map((y0, f) => {
    const g = new THREE.Group(); g.position.y = y0; scene.add(g);
    const kit = new THREE.Group(), din = new THREE.Group(); g.add(kit); g.add(din);
    // —— the shell of each set: walls, floor ——
    for (const [G, wM, fM] of [[kit, mat(tileTex(5 + f)), mat(linoTex(3 + f))], [din, mat(wallTex(5 + f)), mat(woodPlanks(48, 48, { pw: 4, len: 40, seed: 7 + f, cols: ['#1a120e', '#2c1e16', '#43301f', '#5a4128', '#6e5032'] }))]]) {
      G.add(at(box(3.2, 2.0, .1, wM), 0, 0, -2.25)); for (const x of [-1.65, 1.65]) G.add(at(box(.1, 2.0, 2.4, wM), x, 0, -1.1));
      G.add(mesh(new THREE.BoxGeometry(3.2, .02, 2.25).translate(0, .01, -1.1), fM));
    }
    // the window behind the table (both sets): snow on a December night
    const frM = std('#e4dccc');
    for (const G of [kit, din]) {
      const wx = G === kit ? .43 : -.3;
      G.add(at(new THREE.Mesh(new THREE.PlaneGeometry(.6, .42), new THREE.MeshBasicMaterial({ map: nightT })), wx, 1.42, -2.19));
      for (const [bw, bh, dx, dy] of [[.66, .05, 0, .21], [.66, .05, 0, -.21], [.05, .46, -.31, 0], [.05, .46, .31, 0], [.03, .42, 0, 0]]) G.add(at(new THREE.Mesh(new THREE.BoxGeometry(bw, bh, .03), frM), wx + dx, 1.42 + dy, -2.17));
    }
    // —— the kitchen: the counter and sink, the wall cupboards, the fridge, the fluorescent tube ——
    const cabM = std('#8a9096', { roughness: .6 }), topM = std('#b8b6ae', { roughness: .5 });
    kit.add(at(rbox(1.1, .5, .34, cabM), -1.05, 0, -2.02)); kit.add(at(rbox(1.14, .03, .38, topM), -1.05, .5, -2.02));
    for (const x of [-1.42, -1.05, -.68]) kit.add(at(rbox(.012, .4, .006, std('#5a6066')), x + .18, .05, -1.848));
    kit.add(at(rbox(.36, .012, .22, std('#4a4e54', { roughness: .3, metalness: .4 })), -.86, .53, -2.0));
    kit.add(at(cyl(.012, .012, .16, std('#a8acb2', { roughness: .3, metalness: .5 })), -.86, .53, -2.14)); kit.add(at(rbox(.012, .012, .08, std('#a8acb2', { metalness: .5 })), -.86, .68, -2.1));
    kit.add(at(rbox(1.1, .38, .26, cabM), -1.05, 1.18, -2.08));
    kit.add(at(cyl(.05, .045, .14, std('#d8d4cc', { roughness: .5 })), -1.3, .53, -2.0));   // the kettle
    kit.add(at(rbox(.44, 1.28, .4, std('#c4c8cc', { roughness: .5 })), 1.36, 0, -1.98)); kit.add(at(rbox(.02, .3, .02, std('#6a6e74')), 1.17, .72, -1.77));
    kit.add(at(rbox(.44, .006, .405, std('#8a8e94')), 1.36, .86, -1.98));
    const tubeM = new THREE.MeshBasicMaterial({ color: '#eef4ff' }); kit.add(at(rbox(.012, .1, .012, std('#3a3a3a')), TABLE[0], 1.9, -1.3)); kit.add(at(rbox(.8, .03, .07, tubeM), TABLE[0], 1.88, -1.3));
    const tubeG = glow('#dfe8ff', .5, .9); kit.add(at(tubeG, TABLE[0], 1.86, -1.3));
    const tubeL = new THREE.PointLight('#dfe8ff', 1.5, 3.0, 1.3); kit.add(at(tubeL, TABLE[0], 1.7, -1.3));
    // —— the dining room: the Christmas tree (gold and white lights, presents), a framed picture, the pendant lamp ——
    const tree = new THREE.Group(); din.add(at(tree, ...TREE));
    tree.add(at(rbox(.06, .16, .06, std('#4a3020')), 0, 0, 0));
    const tM = std('#2c5238', { roughness: .9 });
    for (const [r, h, y] of [[.36, .5, .14], [.29, .44, .44], [.2, .36, .72], [.11, .26, .96]]) { const c = new THREE.Mesh(new THREE.ConeGeometry(r, h, 10).translate(0, h / 2, 0), tM); c.position.y = y; c.castShadow = true; tree.add(c); }
    const star = glow('#ffd98a', .16, 1.6); tree.add(at(star, 0, 1.24, .02));
    const bulbs = []; for (let i = 0; i < 16; i++) { const k = i / 16, y = .2 + k * .92, r = .34 * (1 - k * .78), a = i * 2.4; const b = glow(i % 3 ? '#ffd890' : '#fff4dc', .07, 1.6); tree.add(at(b, Math.cos(a) * r * .9, y, Math.abs(Math.sin(a)) * r * .9 + .02)); bulbs.push(b); }
    for (const [w, h, d, x, z, c] of [[.18, .12, .16, .26, .12, '#2a3a6a'], [.14, .16, .14, .02, .26, '#b8964a'], [.2, .1, .14, -.24, .2, '#3a6a4a'], [.12, .09, .12, .2, .34, '#e0d4bc']]) {
      const p = new THREE.Group(); tree.add(at(p, x, 0, z)); p.add(rbox(w, h, d, std(c, { roughness: .7 }))); p.add(at(rbox(w + .004, .02, .025, std('#d8bc70', { roughness: .4 })), 0, h - .01, 0)); p.add(at(rbox(.025, h + .004, d + .004, std('#d8bc70', { roughness: .4 })), 0, 0, 0));
    }
    const treeL = new THREE.PointLight('#ffd890', .9, 2.2, 1.4); din.add(at(treeL, TREE[0] + .2, .8, TREE[2] + .4));
    din.add(at(rbox(.4, .3, .02, std('#b8964a', { roughness: .4 })), 1.12, 1.18, -2.19)); din.add(at(rbox(.34, .24, .01, std('#6a7a6a')), 1.12, 1.21, -2.175));
    din.add(at(rbox(.006, .3, .006, std('#1a1a1a')), TABLE[0], 1.7, -1.3)); din.add(at(new THREE.Mesh(new THREE.ConeGeometry(.12, .1, 16, 1, true), std('#8a6a3a', { side: THREE.DoubleSide })), TABLE[0], 1.66, -1.3));
    din.add(at(glow('#ffd08a', .28, .9), TABLE[0], 1.6, -1.3));
    const lampL = new THREE.PointLight('#ffe2c0', 1.3, 2.8, 1.3); din.add(at(lampL, TABLE[0], 1.5, -1.3));
    // —— the table (formica in the kitchen, the cream cloth at the parents'), three chairs behind it ——
    const formM = std('#bdb6a4', { roughness: .6 });
    kit.add(at(rbox(1.5, .03, .42, formM), TABLE[0], TOPY - .03, TABLE[2])); kit.add(at(rbox(1.5, .2, .012, formM), TABLE[0], TOPY - .22, TABLE[2] + .212));
    din.add(at(rbox(1.5, .03, .42, clothM), TABLE[0], TOPY - .03, TABLE[2])); din.add(at(rbox(1.5, .2, .012, clothM), TABLE[0], TOPY - .22, TABLE[2] + .212));
    for (const [G, lc] of [[kit, '#8a9096'], [din, '#4a3020']]) for (const [x, z] of [[-.27, -1.48], [1.13, -1.48], [-.27, -1.12], [1.13, -1.12]]) G.add(at(rbox(.04, TOPY - .03, .04, std(lc)), x, 0, z));
    for (const [G, cc] of [[kit, '#4e5e70'], [din, '#5a3c26']]) for (const x of [C.me, C.mat, C.mom]) { const c = new THREE.Group(); G.add(at(c, x, 0, -1.74)); const m = std(cc); c.add(at(rbox(.26, .03, .26, m), 0, .3, 0)); c.add(at(rbox(.26, .38, .03, m), 0, .33, -.13)); }
    // what is on the table: the kitchen (two mugs; at 8 p.m. one plate of pasta, a glass), the parents' (plates, the
    // roast, two candles, glasses); the plate the mother brings for Matteo
    const plateM = std('#eeeae2', { roughness: .4 }), glassM = std('#c8dce8', { roughness: .1, transparent: true, opacity: .55 });
    const plate = (food) => { const p = new THREE.Group(); p.add(cyl(.085, .065, .014, plateM)); if (food) p.add(at(cyl(.05, .055, .016, std(food, { roughness: .8 })), 0, .012, 0)); return p; };
    const mugs = new THREE.Group(); kit.add(mugs); for (const [x, c] of [[C.me + .2, '#d8d0c0'], [C.mat - .16, '#6a7a8a']]) { mugs.add(at(cyl(.03, .028, .07, std(c, { roughness: .5 })), x, TOPY, -1.24)); }
    const lone = new THREE.Group(); kit.add(lone); lone.add(at(cyl(.075, .05, .065, plateM), C.mat, TOPY, PZ)); const pasta = new THREE.Mesh(new THREE.SphereGeometry(.065, 12, 8), std('#e2c068', { roughness: .8 })); pasta.scale.set(1, .45, 1); lone.add(at(pasta, C.mat, TOPY + .065, PZ)); lone.add(at(cyl(.022, .02, .08, glassM), C.mat + .17, TOPY, PZ - .06));
    for (const x of [C.me, C.mom]) din.add(at(plate(null), x, TOPY, PZ));
    for (const x of [C.me + .17, C.mat + .17, C.mom + .17]) din.add(at(cyl(.022, .02, .08, glassM), x, TOPY, PZ - .06));
    din.add(at(cyl(.15, .12, .016, std('#e0d8c8', { roughness: .4 })), .73, TOPY, -1.32));
    const roast = new THREE.Mesh(new THREE.SphereGeometry(.09, 12, 8), std('#a8642a', { roughness: .7 })); roast.scale.set(1.1, .6, .8); din.add(at(roast, .73, TOPY + .05, -1.32));
    const flames = []; for (const x of [.1, 1.3]) { din.add(at(cyl(.018, .018, .14, std('#f0ead8', { roughness: .6 })), x, TOPY, -1.36)); const fl = glow('#ffcf70', .09, 1.6); din.add(at(fl, x, TOPY + .17, -1.36)); flames.push(fl); }
    const candleL = new THREE.PointLight('#ffcf80', .6, 1.6, 1.5); din.add(at(candleL, .7, TOPY + .3, -1.1));
    const mPlate = plate('#c89a5a'); din.add(mPlate);
    const facedown = at(rbox(.08, .012, .15, std('#16161c', { roughness: .4 })), ...PHD); facedown.visible = false; g.add(facedown);
    // the camera on its tripod (the family photo): three legs, the body, the red timer light, the flash
    const cam3 = new THREE.Group(); g.add(at(cam3, ...CAMP)); cam3.rotation.y = -.6;
    for (const a of [0, 2.1, 4.2]) { const l = rbox(.012, .5, .012, std('#1c1c22')); l.position.set(Math.cos(a) * .06, 0, Math.sin(a) * .06); l.rotation.set(Math.sin(a) * .12, 0, -Math.cos(a) * .12); cam3.add(l); }
    cam3.add(at(rbox(.13, .08, .07, std('#1a1a20', { roughness: .4 })), 0, .5, 0)); cam3.add(at(new THREE.Mesh(new THREE.CylinderGeometry(.03, .03, .05, 12).rotateX(Math.PI / 2), std('#2a2a32', { roughness: .3 })), 0, .54, -.055));
    const led = glow('#ff3a2a', .05, 1.4); led.visible = false; g.add(at(led, CAMP[0] + .04, .62, CAMP[2] - .02));
    const flashG = glow('#ffffff', .6, 2.0); flashG.visible = false; g.add(flashG);
    const flashL = new THREE.PointLight('#ffffff', 0, 4.0, 1.2); g.add(flashL);
    // the light in front of the characters so the sprites are lit
    const lightF = new THREE.PointLight('#ffeedc', 2.5, 3.6, 1.3); g.add(at(lightF, 0, 1.4, -.45));
    // —— him, Matteo, his mother ——
    const hero = makePerson({ top: 'red', bottom: 'grey', hair: 'hairDark', shoe: 'sneaker', buds: f === 0 }, {
      phone: { pose: 'phone' }, pblink: { pose: 'phone', blink: 1 }, sit: { pose: 'sit' }, ssmile: { pose: 'sit', smile: 1 }, sblink: { pose: 'sit', blink: 1 },
      stalk: { pose: 'sittalk', mouth: 1, smile: 1 }, sclap: { pose: 'sitclap', smile: 1 }, sclap2: { pose: 'sitclap', smile: 1, step: 1 },
    });
    const mat0 = makePerson({ top: 'mustard', bottom: 'jean', hair: 'hairDark', beard: 1, shoe: 'sneaker' }, {
      stalk: { pose: 'sittalk', mouth: 1, smile: 1 }, sit: { pose: 'sit' }, sblink: { pose: 'sit', blink: 1 }, ssmile: { pose: 'sit', smile: 1 },
      sclap: { pose: 'sitclap', smile: 1 }, sclap2: { pose: 'sitclap', smile: 1, step: 1 }, eat0: { pose: 'write', step: 0 }, eat1: { pose: 'write', step: 1 },
      phone: { pose: 'phone', still: 1 }, pblink: { pose: 'phone', blink: 1, still: 1 },
    });
    const mom = makePerson({ top: 'green', bottom: 'navy', hair: 'hairGrey', hairStyle: 'bun', glasses: 1, shoe: 'shoe' }, {
      offer: { pose: 'push', smile: 1 }, offer2: { pose: 'push', smile: 1, mouth: 1 }, stand: { pose: 'stand', smile: 1 },
      sit: { pose: 'sit' }, ssmile: { pose: 'sit', smile: 1 }, sclap: { pose: 'sitclap', smile: 1 }, sclap2: { pose: 'sitclap', smile: 1, step: 1 }, ...WALK,
    });
    for (const P of [hero, mat0, mom]) { P.shadow.visible = false; g.add(P.root); }
    const phoneL = new THREE.PointLight('#8fc0ff', 1.0, 1.4, 2); g.add(phoneL);
    const phoneF = glow('#ffffff', .25, 2.0); phoneF.visible = false; g.add(phoneF);
    return { g, kit, din, tubeL, tubeG, tubeM, bulbs, star, treeL, lampL, flames, candleL, mugs, lone, mPlate, facedown, cam3, led, flashG, flashL, lightF, hero, mat: mat0, mom, phoneL, phoneF };
  });
  scene.add(new THREE.HemisphereLight('#7a88b8', '#1c1814', 1.3));
  const fill = new THREE.PointLight('#c8d0ec', 3.0, 20, 1.2); fill.position.set(0, 2.3, 5); scene.add(fill);
  const _v = new THREE.Vector3(), alt = (t, r, k = 0) => Math.floor(t * r + k) % 2;
  const path = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)];
  // a walk through waypoints: [[x, z, t], ...]
  const route = (t, pts) => { for (let i = 0; i < pts.length - 1; i++) { const [x0, z0, t0] = pts[i], [x1, z1, t1] = pts[i + 1]; if (t >= t0 && t < t1) return { p: path([x0, 0, z0], [x1, 0, z1], seg(t, t0, t1)), flip: x1 < x0 }; } return null; };
  const seat = x => [x, .02, SZ];

  function update(t, shot, cam, post, renderer) {
    const u = eio(seg(t, 0, T.end)); cam.position.set(0, 2.17, lerp(13.2, 12.9, u)); cam.lookAt(0, 2.17, -1); cam.fov = 24.0; cam.updateProjectionMatrix();
    const ph = phaseAt(t);
    floors.forEach((F, f) => {
      const up = f === 0, H = F.hero, M = F.mat, Mo = F.mom;
      const dining = !up && ph >= 1;
      let hp = seat(C.me), hf = t % 2.9 < .1 ? 'pblink' : 'phone', hflip = false, hv = true;
      let mp = seat(C.mat), mf = 'ssmile', mflip = true;
      let op = MOM0, of = 'offer', oflip = true, ov = false, platePos = null, plateOn = false;
      let camOn = false, flick = 1;
      if (ph === 0) {
        // the 23rd: Matteo asks; upstairs he keeps scrolling, downstairs he locks his phone and invites him
        mf = t < 1.4 ? (alt(t, 4) ? 'stalk' : 'ssmile') : (t % 2.2 < .1 ? 'sblink' : 'ssmile');
        if (up) {
          if (t >= T.rep + .5) { mf = t % 1.9 < .1 ? 'sblink' : 'sit'; }
          if (t >= 6.2) mflip = false;   // he gives up and looks away
        } else {
          if (t >= T.lock) hf = t < T.down + .2 ? 'sit' : (t % 2.6 < .1 ? 'sblink' : 'ssmile');
          if (t >= T.inv && t < T.inv + 1.6) hf = alt(t, 4) ? 'stalk' : 'ssmile';
          if (t >= T.clap && t < T.clap + .9) mf = alt(t, 5) ? 'sclap' : 'sclap2';
          else if (t >= T.clap + .9 && t < T.clap + 2.0) mf = alt(t, 4) ? 'stalk' : 'ssmile';
        }
      } else if (ph === 1) {
        if (up) {
          // the 24th, 8 p.m.: the kitchen is empty; Matteo eats alone, then checks his phone: nothing
          hv = false; mflip = false;
          if (t < T.phone) mf = alt(t, 2.5) ? 'eat1' : 'eat0';
          else if (t < T.chatEnd) mf = t % 2.4 < .1 ? 'pblink' : 'phone';
          else mf = t % 1.8 < .1 ? 'sblink' : 'sit';
          flick = t >= 10.9 && t < 11.15 ? (alt(t, 22) ? .55 : 1) : 1;   // the tube flickers once
        } else {
          // the 24th, 8 p.m.: his mother puts one more plate on the table, for Matteo; she goes to her seat
          hf = t % 2.6 < .1 ? 'sblink' : 'ssmile'; mflip = false; mf = t % 2.3 < .1 ? 'sblink' : 'ssmile'; ov = true;
          if (t < T.put) { of = 'offer'; platePos = 'hands'; }
          else if (t < T.put + .25) { of = 'offer'; platePos = 'slide'; }
          else plateOn = true;
          if (t >= T.plate && t < T.plateEnd - .2) of = alt(t, 4) ? 'offer2' : 'offer';
          else if (t >= T.put + .25 && t < T.momGo) of = 'stand';
          if (t >= T.momGo) {
            const w = route(t, [[MOM0[0], MOM0[2], T.momGo], [1.38, -1.25, T.momGo + .35], [1.38, -1.66, T.momGo + .65], [C.mom, -1.64, T.momSit]]);
            if (w) { op = w.p; of = walkFrame(t); oflip = w.flip; } else { op = seat(C.mom); of = 'ssmile'; oflip = true; }
          }
          if (t >= T.plate + .4 && t < T.plate + 1.4) mf = alt(t, 4) ? 'stalk' : 'ssmile';
        }
      } else {
        // the Christmas Eve photo
        const pose = t >= T.flash - .5 && t < T.flash + .6;
        if (up) {
          // Matteo photographs his plate, alone
          hv = false; mflip = false; mf = t < 15.9 ? 'phone' : (t % 1.8 < .1 ? 'sblink' : 'sit');
        } else {
          camOn = true; plateOn = true; ov = true; op = seat(C.mom); oflip = true; mflip = true;
          hf = pose ? (alt(t, 5) ? 'sclap' : 'sclap2') : (t > T.flash + .6 && t < 16.4 && alt(t, 3) ? 'stalk' : 'ssmile');
          mf = pose ? (alt(t, 5, 1) ? 'sclap' : 'sclap2') : (t > T.flash + .8 && t < 16.6 && alt(t, 3, 1) ? 'stalk' : 'ssmile');
          of = pose ? (alt(t, 5) ? 'sclap2' : 'sclap') : 'ssmile';
        }
      }
      F.kit.visible = !dining; F.din.visible = dining;
      H.root.visible = hv; H.root.position.set(...hp); H.frame(hf); H.face(cam, hflip);
      M.root.position.set(...mp); M.frame(mf); M.face(cam, mflip);
      Mo.root.visible = ov; Mo.root.position.set(...op); Mo.frame(of); Mo.face(cam, oflip);
      // the plate for Matteo: in her hands, sliding onto the table, then at his place
      F.mPlate.visible = dining && (platePos || plateOn);
      if (platePos === 'hands') F.mPlate.position.copy(Mo.local(30, 22)).add(_v.set(0, -.04, .08));
      else if (platePos === 'slide') { const k = ss(seg(t, T.put, T.put + .25)), a = Mo.local(30, 22).add(_v.set(0, -.04, .08)); F.mPlate.position.set(lerp(a.x, C.mat, k), lerp(a.y, TOPY, k), lerp(a.z, PZ, k)); }
      else F.mPlate.position.set(C.mat, TOPY, PZ);
      F.mugs.visible = ph === 0; F.lone.visible = up && ph >= 1;
      F.facedown.visible = !up && ph === 0 && t >= T.down;
      // the lights: the cold tube in the kitchen (it flickers once), the tree, the candles, the lamp at the parents'
      F.tubeL.intensity = 1.5 * flick; F.tubeG.material.opacity = flick; F.tubeM.color.set(flick < 1 ? '#9aa0aa' : '#eef4ff');
      F.bulbs.forEach((b, i) => { b.material.opacity = .55 + .45 * (.5 + .5 * Math.sin(t * (1.1 + (i % 4) * .37) + i * 1.7)); });
      F.flames.forEach((fl, i) => { fl.material.opacity = .85 + .15 * Math.sin(t * 9 + i * 2); });
      F.candleL.intensity = .6 * (.94 + .06 * Math.sin(t * 8));
      F.lightF.color.set(dining ? '#ffeedc' : '#eef2ff'); F.lightF.intensity = up && ph >= 1 ? 2.1 : 2.5;
      // the camera and its timer light, the flash; upstairs the flash of Matteo's phone
      F.cam3.visible = camOn; F.led.visible = camOn && t < T.flash && ((t >= T.beep1 && t < T.beep1 + .2) || (t >= T.beep2 && t < T.beep2 + .2) || (t >= T.verdict + .1 && t < T.beep1 && alt(t, 2)));
      const fl = ph === 2 ? 1 - seg(t, T.flash, T.flash + .3) : 0, flashOn = ph === 2 && t >= T.flash && fl > 0;
      if (camOn) { F.flashG.position.set(CAMP[0] + .05, .6, CAMP[2] - .05); F.flashL.position.set(CAMP[0] + .3, .9, CAMP[2] - .1); }
      F.flashG.visible = flashOn && camOn; F.flashG.material.opacity = fl; F.flashL.intensity = flashOn && camOn ? 6 * fl : 0;
      F.phoneF.visible = flashOn && up; if (up) { F.phoneF.position.copy(M.local(25, 18)).add(_v.set(0, 0, .1)); F.phoneF.material.opacity = fl; }
      const plit = ['phone', 'pblink'].includes(up && ph >= 1 ? mf : hf), who = up && ph >= 1 ? M : H;
      F.phoneL.intensity = plit && (who !== H || hv) ? .8 : 0; if (plit) F.phoneL.position.copy(who.local(25, 18)).add(_v.set(0, .05, .25));
    });
    post.dof.focus = cam.position.distanceTo(_v.set(0, 2.1, -1.0)); post.dof.aper = 2; post.dof.maxCoc = 3;
    renderer.toneMappingExposure = 1.2; post.bloom.strength = .3; post.bloom.threshold = .88;
  }
  return { scene, update };
}
