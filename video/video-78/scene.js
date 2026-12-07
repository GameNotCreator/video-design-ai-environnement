// "La recette de maman": the cut-away house, two identical floors. The night before he leaves: his mother's kitchen
// (warm paint, a band of cream tiles, the cupboards and the stove at the back, the fridge, a dark window, the island
// under a pendant lamp with the gratin dish, the chopping board, the garlic). He sits on a stool at the end of the
// island; she stands behind it and holds out the wooden spoon. A month later: his residence kitchen (blue-grey paint,
// a poster, a kitchenette with a hot plate and a small oven, a table with three chairs under a bare ceiling lamp).
// Upstairs: a pot of plain pasta, a plate with ketchup, the flatmate turns away, he eats alone. Downstairs: the gratin
// out of the oven, two flatmates at the table; he stands to take the photo for his mother.
import * as THREE from 'three';
import { PX, ramp, h2, fbm, texOf, glow, woodPlanks } from './px.js';
import { mat, mesh, box } from './kit.js';
import { makePerson, walkFrame, WALK } from './people.js';
import { T, phaseAt } from './story.js';
import { seg, eio, lerp } from '/core/lib.js';

const FY = [2.25, 0];   // floor heights: [upstairs, downstairs]
function stoneTex() { const P = new PX(64, 32), R = ramp(['#1a1816', '#2a2622', '#3a342e', '#4a433a'], .45); P.fill((x, y) => { const row = y >> 3, off = (row % 2) * 6, edge = (y % 8 === 0) || ((x + off) % 12 === 0); return R(edge ? .15 : .5 + (h2(x >> 2, y >> 2, 3) - .5) * .4, x, y); }); return P.done(); }
// 48x48 wall textures, 24 px per metre: row r is the height 2.0 - r / 24 on the wall
function kitWallTex(s) { const P = new PX(48, 48), paint = ramp(['#6a5a40', '#7a6a4c', '#8a7a58', '#9a8a64'], .45), tile = ramp(['#a69c86', '#b8ae98', '#c8c0aa', '#d8d0bc'], .45), low = ramp(['#4a3e2e', '#56483a', '#625444'], .45);
  P.fill((x, y) => y < 19 ? paint(.55 + (fbm(x * .2, y * .2, s) - .5) * .25 + (h2(x, y, s) - .5) * .06, x, y)
    : y < 35 ? ((x % 4 === 0 || (y - 19) % 4 === 0) ? [128, 118, 100] : tile(.55 + (h2(x >> 2, (y - 19) >> 2, s) - .5) * .3 + (h2(x, y, s + 1) - .5) * .06, x, y))
    : low(.5 + (h2(x, y, s + 2) - .5) * .2, x, y)); return P.done(); }
function resWallTex(s) { const P = new PX(48, 48), paint = ramp(['#3e4652', '#4a5260', '#565e6c', '#626a78'], .45);
  P.fill((x, y) => y >= 44 ? [40, 38, 42] : paint(.55 + (fbm(x * .18, y * .18, s) - .5) * .25 + (h2(x, y, s) - .5) * .06, x, y)); return P.done(); }
function checkTex() { const P = new PX(48, 48), A = ramp(['#8a7e68', '#9a8e76', '#a89c84'], .45), B = ramp(['#3e3a34', '#4a453e', '#56504a'], .45);
  P.fill((x, y) => (((x >> 3) + (y >> 3)) % 2 ? A : B)(.5 + (h2(x, y, 4) - .5) * .3, x, y)); return P.done(); }
// a gig poster in the residence: navy, a mustard sun, three lines of title
function posterTex() { const P = new PX(14, 20); P.fill((x, y) => [38 + (h2(x, y, 1) - .5) * 8, 46, 76]); P.ellipse(7, 7, 4, 4, [196, 160, 64]); P.rect(2, 13, 10, 1, [230, 220, 200]); P.rect(3, 15, 8, 1, [200, 190, 170]); P.rect(4, 17, 6, 1, [200, 190, 170]); return P.done(); }
// the gratin's top: golden with browned spots (baked) or pale potato slices in cream (raw)
function gratinTex(baked) { const P = new PX(16, 10); P.fill((x, y) => { const v = h2(x, y, baked ? 3 : 8); if (baked) return v > .82 ? [120, 70, 30] : v > .55 ? [200, 140, 60] : [222, 172, 84];
  return ((x + (y % 2) * 2) % 4 === 0) ? [200, 186, 150] : [236, 226, 196]; }); return P.done(); }
const rbox = (w, h, d, m) => { const g = new THREE.BoxGeometry(w, h, d); g.translate(0, h / 2, 0); const me = new THREE.Mesh(g, m); me.castShadow = me.receiveShadow = true; return me; };
const std = c => new THREE.MeshStandardMaterial({ color: c, roughness: .9 });
const at = (o, x, y, z) => { o.position.set(x, y, z); return o; };

// phase 0 (the kitchen): her place behind the island, his stool, and his place next to her downstairs
const MOM = [.15, 0, -1.6], STOOL = [-1.05, .02, -1.6], SIDE = [-.5, 0, -1.62];
// phase 1-2 (the residence): the seats behind the table (x), the hot plate, the oven, where the flatmate stops
const SEAT = { me: -.55, b: .15, a: .85 }, SZ = -1.55, HOB = [-1.1, 0, -1.6], STOP = [1.2, 0, -1.1], DOOR = 1.95, BEHIND = -1.62;

export function build() {
  const scene = new THREE.Scene(); scene.background = new THREE.Color('#070912');
  for (let i = 0; i < 40; i++) { const s = glow('#dfe8ff', .05 + h2(i, 3, 1) * .05, 1.2); s.position.set(-6 + h2(i, 1, 1) * 12, -1 + h2(i, 2, 1) * 8, -6); scene.add(s); }
  const found = box(3.6, 1.8, 2.6, mat(stoneTex())); found.position.set(0, -2.05, -1.1); scene.add(found);
  const slabM = new THREE.MeshStandardMaterial({ color: '#241c18', roughness: .9 }), trimM = new THREE.MeshBasicMaterial({ color: '#d8c28e' });
  for (const y of [-.25, 2.0, 4.25]) { const s = box(3.5, .25, 2.5, slabM); s.position.set(0, y, -1.1); scene.add(s); const tr = box(3.5, .025, .02, trimM); tr.position.set(0, y + .11, .16); scene.add(tr); }
  const rawT = texOf(gratinTex(false)), bakedT = texOf(gratinTex(true)), posterT = texOf(posterTex());
  const floors = FY.map((y0, f) => {
    const g = new THREE.Group(); g.position.y = y0; scene.add(g);
    const K = new THREE.Group(), Rz = new THREE.Group(); g.add(K); g.add(Rz);
    // walls: the same boxes, the kitchen's or the residence's paint
    const kM = mat(kitWallTex(2 + f)), rM = mat(resWallTex(5 + f));
    const walls = [at(box(3.2, 2.0, .1, kM), 0, 0, -2.25)]; for (const x of [-1.65, 1.65]) walls.push(at(box(.1, 2.0, 2.4, kM), x, 0, -1.1));
    walls.forEach(w => g.add(w));
    const kFloor = mesh(new THREE.BoxGeometry(3.2, .02, 2.25).translate(0, .01, -1.1), mat(checkTex())); K.add(kFloor);
    const rFloor = mesh(new THREE.BoxGeometry(3.2, .02, 2.25).translate(0, .01, -1.1), mat(woodPlanks(48, 48, { pw: 4, len: 40, seed: 9 + f }))); Rz.add(rFloor);
    const night = new THREE.MeshBasicMaterial({ color: '#141c3c' }), frM = std('#e6dcc8');
    const winAt = (grp, x, y, w, h) => { grp.add(at(new THREE.Mesh(new THREE.PlaneGeometry(w, h), night), x, y, -2.19));
      for (const [bw, bh, dx, dy] of [[w + .06, .04, 0, h / 2], [w + .06, .04, 0, -h / 2], [.04, h + .04, -w / 2, 0], [.04, h + .04, w / 2, 0], [.03, h, 0, 0]]) grp.add(at(new THREE.Mesh(new THREE.BoxGeometry(bw, bh, .03), frM), x + dx, y + dy, -2.17)); };
    // —— the kitchen (phase 0) ——
    const cabM = mat(woodPlanks(48, 48, { pw: 48, len: 96, seed: 6 + f, nails: false, cols: ['#2a3428', '#36443a', '#44544a', '#52645a'] }));
    K.add(at(box(2.2, .55, .4, cabM), -.45, 0, -2.0));                                   // the counter's cupboards
    K.add(at(rbox(2.26, .04, .44, std('#cfc6b2')), -.45, .55, -2.0));                     // the worktop
    K.add(at(box(1.4, .42, .3, cabM), -.8, 1.38, -2.05));                                // the wall cupboards
    K.add(at(rbox(.46, .02, .34, std('#1c1c22')), -1.2, .59, -2.0));                      // the stove
    const pot = at(new THREE.Mesh(new THREE.CylinderGeometry(.1, .09, .14, 14), std('#8a8a92')), -1.2, .68, -2.0); K.add(pot);
    winAt(K, .5, 1.22, .5, .5);
    K.add(at(box(.5, 1.5, .45, std('#d4d0c6')), 1.28, 0, -1.95));                          // the fridge
    K.add(at(rbox(.02, .32, .02, std('#9a988e')), 1.08, .9, -1.72));                      // its handle
    // the island: cupboards, worktop, the gratin dish, the chopping board with sliced potatoes, garlic
    const isl = new THREE.Group(); K.add(isl);
    isl.add(at(box(1.7, .5, .42, cabM), -.25, 0, -1.3)); isl.add(at(rbox(1.76, .04, .46, std('#cfc6b2')), -.25, .5, -1.3));
    isl.add(at(rbox(.34, .06, .22, std('#e8e0cc')), .2, .54, -1.22));
    const rawTop = new THREE.Mesh(new THREE.PlaneGeometry(.3, .18), new THREE.MeshStandardMaterial({ map: rawT, roughness: .9 })); rawTop.rotation.x = -Math.PI / 2; isl.add(at(rawTop, .2, .605, -1.22));
    isl.add(at(rbox(.28, .02, .16, std('#9a6a40')), .62, .54, -1.24));
    for (let i = 0; i < 4; i++) isl.add(at(new THREE.Mesh(new THREE.CylinderGeometry(.03, .03, .008, 10), std('#e8d8a0')), .55 + i * .045, .565, -1.24));
    for (const dx of [0, .05]) isl.add(at(new THREE.Mesh(new THREE.SphereGeometry(.028, 8, 6), std('#efe8dc')), -.2 + dx, .57, -1.16));
    const note = at(rbox(.18, .006, .13, std('#f2ecdc')), -.62, .54, -1.24); K.add(note);   // his notebook (downstairs)
    const stool = new THREE.Group(); K.add(at(stool, STOOL[0], 0, STOOL[2] - .08));
    stool.add(at(rbox(.04, .3, .04, std('#3a2a20')), 0, 0, 0)); stool.add(at(new THREE.Mesh(new THREE.CylinderGeometry(.14, .14, .04, 14), std('#5a4030')), 0, .32, 0));
    // the pendant lamp over the island
    K.add(at(rbox(.01, .3, .01, std('#222')), -.25, 1.7, -1.3));
    const shade = new THREE.Mesh(new THREE.ConeGeometry(.16, .14, 14, 1, true), new THREE.MeshStandardMaterial({ color: '#2e4a3a', roughness: .8, side: THREE.DoubleSide })); K.add(at(shade, -.25, 1.66, -1.3));
    const penG = glow('#ffe0a8', .5, 1.0); K.add(at(penG, -.25, 1.56, -1.3));
    const penL = new THREE.PointLight('#ffdca8', 1.4, 2.8, 1.3); K.add(at(penL, -.25, 1.5, -1.3));
    // the wooden spoon: a handle and its bowl, in her hand, in his, or on the worktop
    const spoon = new THREE.Group(); g.add(spoon); const wd = std('#b07a44');
    spoon.add(at(new THREE.Mesh(new THREE.BoxGeometry(.24, .016, .016), wd), -.12, 0, 0));
    const bowl = new THREE.Mesh(new THREE.SphereGeometry(.04, 10, 8), wd); bowl.scale.set(1.3, .5, 1); spoon.add(at(bowl, -.27, 0, 0));
    // —— the residence (phases 1-2) ——
    Rz.add(at(box(1.0, .55, .4, std('#3a3e46')), -1.08, 0, -2.0)); Rz.add(at(rbox(1.04, .04, .44, std('#a8a49c')), -1.08, .55, -2.0));
    Rz.add(at(rbox(.36, .02, .3, std('#16161a')), -1.25, .59, -2.0));                     // the hot plate
    const hobG = glow('#ff7a3a', .16, .8); Rz.add(at(hobG, -1.25, .62, -1.95));
    const rpot = new THREE.Group(); Rz.add(at(rpot, -1.25, .61, -2.0)); rpot.add(new THREE.Mesh(new THREE.CylinderGeometry(.11, .1, .16, 14).translate(0, .08, 0), std('#6a6a72')));
    const ovenDoor = new THREE.Mesh(new THREE.PlaneGeometry(.38, .3), new THREE.MeshStandardMaterial({ color: '#141418', roughness: .4, emissive: '#ff8a3a', emissiveIntensity: 0 })); Rz.add(at(ovenDoor, -.82, .26, -1.79));
    Rz.add(at(rbox(.38, .02, .02, std('#a8a8b0')), -.82, .44, -1.77));
    Rz.add(at(box(.7, .04, .2, std('#6a5a48')), -1.1, 1.35, -2.1));                       // a shelf with mugs
    for (const [x, c] of [[-1.3, '#c8c0b0'], [-1.15, '#5a7a8a'], [-1.0, '#c4a040']]) Rz.add(at(new THREE.Mesh(new THREE.CylinderGeometry(.035, .03, .08, 10), std(c)), x, 1.43, -2.1));
    Rz.add(at(new THREE.Mesh(new THREE.PlaneGeometry(.36, .5), new THREE.MeshStandardMaterial({ map: posterT, roughness: .9 })), .1, 1.3, -2.19));
    winAt(Rz, .95, 1.25, .48, .56);
    // the table and its three chairs
    const tM = mat(woodPlanks(48, 48, { pw: 48, len: 96, seed: 11 + f, nails: false, cols: ['#3a2818', '#4e3622', '#62462e', '#76583a'] }));
    Rz.add(at(box(1.62, .42, .5, tM), .15, 0, -1.3));
    for (const x of Object.values(SEAT)) { const c = new THREE.Group(); Rz.add(at(c, x, 0, -1.74)); c.add(at(rbox(.26, .03, .26, std('#2e2e34')), 0, .3, 0)); c.add(at(rbox(.26, .36, .03, std('#3a3a42')), 0, .33, -.13)); }
    // upstairs: his plate of pasta with ketchup, the bottle; downstairs: the gratin, three plates
    const plate = (x, z) => { const p = new THREE.Group(); Rz.add(at(p, x, .42, z)); p.add(new THREE.Mesh(new THREE.CylinderGeometry(.09, .08, .015, 16).translate(0, .008, 0), std('#e8e6e0'))); return p; };
    const myPlate = plate(SEAT.me, -1.4);
    const pasta = at(new THREE.Mesh(new THREE.CylinderGeometry(.06, .07, .03, 12), std('#e0cc88')), 0, .025, 0); myPlate.add(pasta);
    const ketch = at(new THREE.Mesh(new THREE.CylinderGeometry(.03, .035, .006, 10), std('#8a3428')), .01, .043, .01); myPlate.add(ketch);
    const bottle = new THREE.Group(); Rz.add(at(bottle, SEAT.me + .25, .42, -1.32)); bottle.add(at(rbox(.05, .13, .05, std('#8a3428')), 0, 0, 0)); bottle.add(at(rbox(.03, .03, .03, std('#e8e4da')), 0, .13, 0));
    const plates = [SEAT.me, SEAT.b, SEAT.a].map(x => plate(x, -1.42));
    const dish = new THREE.Group(); g.add(dish);
    dish.add(new THREE.Mesh(new THREE.BoxGeometry(.32, .07, .2).translate(0, .035, 0), std('#e8dcc4')));
    const top = new THREE.Mesh(new THREE.PlaneGeometry(.28, .16), new THREE.MeshStandardMaterial({ map: bakedT, roughness: .9 })); top.rotation.x = -Math.PI / 2; dish.add(at(top, 0, .072, 0));
    const steam = [0, 1, 2].map(i => { const s = glow('#ffffff', .12, .25); dish.add(s); return s; });
    // the lights: the kitchen's pendant (above), the residence's bare bulb, a warm fill in front of the characters
    const bulbG = glow('#fff2dc', .3, 1.0); Rz.add(at(bulbG, .15, 1.86, -1.3)); Rz.add(at(rbox(.01, .12, .01, std('#222')), .15, 1.88, -1.3));
    const bulbL = new THREE.PointLight('#ffeedd', 1.3, 3.0, 1.3); Rz.add(at(bulbL, .15, 1.75, -1.3));
    const lightF = new THREE.PointLight('#fff0dc', 2.5, 3.6, 1.3); g.add(at(lightF, 0, 1.4, -.45));
    // —— him, his mother, two flatmates ——
    const hero = makePerson({ top: 'red', bottom: 'grey', hair: 'hairDark', shoe: 'sneaker', buds: f === 0 }, {
      phone: { pose: 'phone' }, pblink: { pose: 'phone', blink: 1 }, look: { pose: 'look' }, sit: { pose: 'sit' }, ssmile: { pose: 'sit', smile: 1 },
      stand: { pose: 'stand' }, smile: { pose: 'stand', smile: 1 }, push: { pose: 'push', smile: 1 }, sphone: { pose: 'standphone' }, film: { pose: 'film', smile: 1 },
      write0: { pose: 'write', step: 0 }, write1: { pose: 'write', step: 1 }, eat0: { pose: 'write', step: 0, smile: 1 }, eat1: { pose: 'write', step: 1, smile: 1 }, ...WALK,
    });
    const mom = makePerson({ top: 'navy', bottom: 'beige', hair: 'hairBrown', hairStyle: 'bun', hairUp: 1, shoe: 'shoe' }, {
      push: { pose: 'push', smile: 1 }, push2: { pose: 'push', smile: 1, mouth: 1 }, stand: { pose: 'stand' }, blink: { pose: 'stand', blink: 1 }, smile: { pose: 'stand', smile: 1 },
      talk: { pose: 'talk', mouth: 1, smile: 1 }, talk2: { pose: 'talk', smile: 1 }, work0: { pose: 'write', step: 0 }, work1: { pose: 'write', step: 1 },
    });
    const mateA = makePerson({ top: 'teal', bottom: 'jean', hair: 'hairBrown', hairStyle: 'long', shoe: 'sneaker' }, {
      stand: { pose: 'stand' }, talk: { pose: 'talk', mouth: 1 }, talk2: { pose: 'talk' }, ssmile: { pose: 'sit', smile: 1 }, stalk: { pose: 'sittalk', mouth: 1, smile: 1 },
      eat0: { pose: 'write', step: 0, smile: 1 }, eat1: { pose: 'write', step: 1, smile: 1 }, ...WALK,
    });
    const mateB = makePerson({ top: 'mustard', bottom: 'black', hair: 'hairDark', glasses: 1, shoe: 'sneaker' }, {
      ssmile: { pose: 'sit', smile: 1 }, stalk: { pose: 'sittalk', mouth: 1, smile: 1 }, eat0: { pose: 'write', step: 0, smile: 1 }, eat1: { pose: 'write', step: 1, smile: 1 }, ...WALK,
    });
    for (const P of [hero, mom, mateA, mateB]) { P.shadow.visible = false; g.add(P.root); }
    const phoneL = new THREE.PointLight('#8fc0ff', 1.0, 1.4, 2); g.add(phoneL);
    return { g, K, Rz, walls, kM, rM, note, penL, penG, spoon, hobG, rpot, ovenDoor, myPlate, bottle, plates, dish, steam, bulbG, bulbL, lightF, hero, mom, mateA, mateB, phoneL };
  });
  scene.add(new THREE.HemisphereLight('#7080b0', '#1c1418', 1.3));
  const fill = new THREE.PointLight('#c0c8e8', 3.0, 20, 1.2); fill.position.set(0, 2.3, 5); scene.add(fill);
  const _v = new THREE.Vector3(), alt = (t, r, k = 0) => Math.floor(t * r + k) % 2;
  const path = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)];
  // a walk through waypoints: [[x, z, t], ...]
  const route = (t, pts) => { for (let i = 0; i < pts.length - 1; i++) { const [x0, z0, t0] = pts[i], [x1, z1, t1] = pts[i + 1]; if (t >= t0 && t < t1) return { p: path([x0, 0, z0], [x1, 0, z1], seg(t, t0, t1)), f: walkFrame(t), flip: x1 < x0 }; } return null; };
  const work = (t, k = 0) => alt(t, 4, k) ? 'work0' : 'work1', eat = (t, k = 0) => alt(t, 2.5, k) ? 'eat0' : 'eat1';
  const holdSpoon = (S, P, px, py, flip) => { S.position.copy(P.local(px, py)).add(_v.set(0, 0, .06)); S.rotation.set(0, 0, flip ? -.25 : Math.PI + .25); };

  function update(t, shot, cam, post, renderer) {
    const u = eio(seg(t, 0, T.end)); cam.position.set(0, 2.17, lerp(13.2, 12.9, u)); cam.lookAt(0, 2.17, -1); cam.fov = 24.0; cam.updateProjectionMatrix();
    const ph = phaseAt(t), home = ph === 0;
    floors.forEach((F, f) => {
      const up = f === 0, H = F.hero, M = F.mom, A = F.mateA, B = F.mateB;
      F.K.visible = home; F.Rz.visible = !home; F.walls.forEach(w => w.material = home ? F.kM : F.rM);
      F.penL.intensity = home ? 1.4 : 0;
      const alone = up && ph === 2; F.bulbL.intensity = home ? 0 : alone ? .9 : 1.3; F.lightF.intensity = alone ? 2.1 : 2.5;
      let hp = [...STOOL], hf = t % 2.9 < .1 ? 'pblink' : 'phone', hflip = false, hv = true;
      let mp = MOM, mf = 'stand', mflip = true, mv = home;
      let ap = [0, 0, 0], af = 'stand', aflip = false, av = false, bp = [0, 0, 0], bf = 'ssmile', bflip = false, bv = false;
      let spoonAt = null;   // [person, px, py, flip] or null (on the worktop)
      F.spoon.visible = home; F.note.visible = !up && t >= T.write;
      if (home) {
        // her line: the spoon held out to him; upstairs she gives up and makes the gratin alone
        const offer = t < (up ? T.giveUp : T.spoon);
        if (offer) { mf = t < 1.6 && alt(t, 4) ? 'push2' : 'push'; spoonAt = [M, 29, 22, true]; }
        else if (t >= T.secret && t < 6.3) { mf = alt(t, 4) ? 'talk' : 'talk2'; }
        else mf = up && t < T.giveUp + .5 ? (t % 1.2 < .1 ? 'blink' : 'stand') : work(t);
        if (up) { if (t >= 6.3) mf = work(t); }
        else {
          // he locks the phone, gets up, comes to her side, takes the spoon, writes the recipe down
          if (t >= T.lock && t < T.stand) hf = 'sit';
          else if (t >= T.stand && t < T.go) { hf = 'stand'; hp = [STOOL[0], 0, STOOL[2]]; }
          else if (t >= T.go) {
            const w = route(t, [[STOOL[0], STOOL[2], T.go], [SIDE[0], SIDE[2], T.side]]);
            if (w) { hp = w.p; hf = w.f; hflip = false; }
            else { hp = SIDE; hflip = false; hf = t < T.spoon ? 'stand' : t < T.secret ? 'push' : t < T.write ? 'stand' : t < T.writeEnd ? (alt(t, 5) ? 'write0' : 'write1') : 'smile'; if (t >= T.spoon && t < T.secret) spoonAt = [H, 29, 22, false]; }
          }
          if (t >= T.side && t < T.spoon) mf = 'smile';
        }
      } else {
        // a month later, the residence
        const me = [SEAT.me, .02, SZ];
        if (up) {
          // the pasta on the hot plate, the flatmate stops by and turns away; he eats alone, then her text
          if (t < 9.0) { hp = HOB; hf = 'sphone'; hflip = false; }
          else { const w = route(t, [[HOB[0], HOB[2], 9.0], [SEAT.me, BEHIND, 9.4]]); if (w) { hp = w.p; hf = w.f; hflip = false; } else { hp = me; hf = ph === 2 ? (t >= 15.4 ? 'look' : 'phone') : (t % 2.9 < .1 ? 'pblink' : 'phone'); } }
          const wa = route(t, [[DOOR, -1.0, T.mate], [STOP[0], STOP[2], T.mateIn]]), wb = route(t, [[STOP[0], STOP[2], T.turn], [DOOR, -1.0, T.mateOut]]);
          if (wa) { av = true; ap = wa.p; af = wa.f; aflip = true; } else if (t >= T.mateIn && t < T.turn) { av = true; ap = STOP; aflip = true; af = t >= T.smell && t < 10.9 ? (alt(t, 4) ? 'talk' : 'talk2') : 'stand'; } else if (wb) { av = true; ap = wb.p; af = wb.f; aflip = false; }
        } else {
          // the gratin out of the oven, carried to the table where a flatmate waits; the other walks in and sits; the photo
          bv = true; bp = [SEAT.b, .02, SZ]; bflip = false; bf = ph === 2 ? 'ssmile' : t >= 12.9 && t < 13.6 ? 'stalk' : t >= T.sit ? eat(t, .5) : 'ssmile';
          if (t < T.carry) { hp = [-.82, 0, -1.6]; hf = 'push'; hflip = false; }
          else { const w = route(t, [[-.82, -1.6, T.carry], [SEAT.me, BEHIND, T.put]]); if (w) { hp = w.p; hf = w.f; hflip = false; }
            else if (t < T.sit) { hp = [SEAT.me, 0, BEHIND]; hf = 'smile'; hflip = false; }
            else if (ph === 1) { hp = me; hf = t < 12.0 ? 'ssmile' : eat(t, .3); hflip = false; }
            else { hp = [SEAT.me - .05, 0, SZ]; hflip = false; hf = t < T.reply + .35 ? 'film' : t < 15.6 ? 'sphone' : 'smile'; } }
          const wa = route(t, [[DOOR, -1.0, T.mate], [STOP[0], STOP[2], T.mateIn]]), wa2 = route(t, [[STOP[0], STOP[2], 11.0], [1.12, BEHIND, 11.3], [SEAT.a, BEHIND, 11.55]]);
          if (wa) { av = true; ap = wa.p; af = wa.f; aflip = true; } else if (t >= T.mateIn && t < 11.0) { av = true; ap = STOP; aflip = true; af = t >= T.smell && t < 10.9 ? (alt(t, 4) ? 'talk' : 'talk2') : 'stand'; }
          else if (wa2) { av = true; ap = wa2.p; af = wa2.f; aflip = wa2.flip; } else if (t >= 11.55) { av = true; ap = [SEAT.a, .02, SZ]; aflip = true; af = ph === 2 ? 'ssmile' : t >= 12.2 && t < 12.9 ? 'stalk' : eat(t); }
        }
      }
      if (spoonAt) holdSpoon(F.spoon, ...spoonAt); else { F.spoon.position.set(.05, .555, -1.12); F.spoon.rotation.set(0, .3, 0); }
      H.root.visible = hv; H.root.position.set(...hp); H.frame(hf); H.face(cam, hflip);
      M.root.visible = mv; M.root.position.set(...mp); M.frame(mf); M.face(cam, mflip);
      A.root.visible = av; A.root.position.set(...ap); A.frame(af); A.face(cam, aflip);
      B.root.visible = bv; B.root.position.set(...bp); B.frame(bf); B.face(cam, bflip);
      // the residence's food: upstairs the pasta (pot, then plate), downstairs the gratin (oven, his hands, the table)
      F.rpot.visible = up; F.hobG.visible = up && t < 9.2; F.myPlate.visible = up && t >= 9.9; F.bottle.visible = up; F.plates.forEach(p => p.visible = !up);
      F.dish.visible = !up && !home; F.ovenDoor.material.emissiveIntensity = !up && !home && t < T.carry ? .5 * (1 - seg(t, T.month, T.carry)) : 0;
      if (F.dish.visible) {
        if (t < T.put) F.dish.position.copy(H.local(t < T.carry ? 29 : 22, t < T.carry ? 23 : 30)).add(_v.set(0, -.04, .08));
        else F.dish.position.set(-.2, .42, -1.2);
        F.steam.forEach((s, i) => { const k = (t * .45 + i / 3) % 1; s.position.set(Math.sin(t * 1.3 + i * 2) * .04 + (i - 1) * .06, .1 + k * .35, 0); s.material.opacity = Math.sin(Math.PI * k) * .5; });
      }
      const plit = hv && ['phone', 'pblink', 'sphone', 'film', 'look'].includes(hf);
      F.phoneL.intensity = plit ? (alone ? 1.4 : 1.0) : 0; if (plit) F.phoneL.position.copy(H.local(25, 18)).add(_v.set(.2, .05, .2));
    });
    post.dof.focus = cam.position.distanceTo(_v.set(0, 2.1, -1.0)); post.dof.aper = 2; post.dof.maxCoc = 3;
    renderer.toneMappingExposure = 1.25; post.bloom.strength = .3; post.bloom.threshold = .88;
  }
  return { scene, update };
}
