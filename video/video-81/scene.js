// "La raclette": the cut-away building, two identical floors: the living room of a student flat on a December Friday
// night. Warm striped wallpaper, a parquet floor, the window at the left (snow outside), the sofa under it, the front door
// at the back right (the lit landing behind it), a pendant lamp over the table. The table is laid for a raclette: a
// green check cloth, the raclette grill in the middle, a bowl of potatoes, the cheese board (empty until he brings the
// cheese). Phase 0: Léa holds the empty board out to him. Phase 1: 9 p.m. Phase 2: the group photo (a camera on a
// tripod at the front right, its red timer light, the flash).
import * as THREE from 'three';
import { PX, ramp, h2, fbm, texOf, glow, woodPlanks } from './px.js';
import { mat, mesh, box } from './kit.js';
import { makePerson, walkFrame, WALK } from './people.js';
import { T, phaseAt } from './story.js';
import { seg, ss, eio, lerp } from '/core/lib.js';

const FY = [2.25, 0];   // floor heights: [upstairs, downstairs]
function stoneTex() { const P = new PX(64, 32), R = ramp(['#1a1816', '#2a2622', '#3a342e', '#4a433a'], .45); P.fill((x, y) => { const row = y >> 3, off = (row % 2) * 6, edge = (y % 8 === 0) || ((x + off) % 12 === 0); return R(edge ? .15 : .5 + (h2(x >> 2, y >> 2, 3) - .5) * .4, x, y); }); return P.done(); }
// 48x48 wall texture: warm striped wallpaper over a skirting board
function wallTex(s) { const P = new PX(48, 48), R = ramp(['#5e4632', '#6e543c', '#7e6246', '#8c7052'], .45);
  P.fill((x, y) => y >= 45 ? [46, 32, 22] : R(.55 + ((x % 8) < 3 ? .1 : 0) + (fbm(x * .2, y * .2, s) - .5) * .2 + (h2(x, y, s) - .5) * .05, x, y)); return P.done(); }
// the night outside: deep blue, roofs, snow on the sill and a few flakes in the air
function nightTex() { const P = new PX(24, 20); P.fill((x, y) => { const k = y / 20; let c = [18 + k * 14, 26 + k * 16, 58 + k * 20];
  if (y > 13 - Math.round(h2(x >> 2, 1, 5) * 4)) c = [12, 14, 26]; if (y > 17) c = [210, 216, 228]; if (h2(x, y, 9) > .93 && y < 15) c = [220, 226, 236]; return c; }); return P.done(); }
function doorTex(s) { const P = new PX(16, 32), R = ramp(['#2a1a10', '#3e2818', '#543822', '#6a482c'], .45); P.fill((x, y) => { const panel = (x > 2 && x < 13) && ((y > 3 && y < 14) || (y > 17 && y < 29)), edge = panel && (x === 3 || x === 12 || y === 4 || y === 13 || y === 18 || y === 28); return R(edge ? .2 : panel ? .65 : .45 + (h2(x, y, s) - .5) * .1, x, y); }); P.set(2, 16, [210, 180, 100]); P.set(2, 17, [210, 180, 100]); return P.done(); }
function sofaTex() { const P = new PX(32, 16), R = ramp(['#1e2a3a', '#2a3a50', '#3a4c66', '#4a5e7a'], .45); P.fill((x, y) => R(.5 + (h2(x, y, 5) - .5) * .25 - (x % 8 === 0 ? .2 : 0), x, y)); return P.done(); }
// a green and cream check tablecloth
function clothTex() { const P = new PX(48, 16), G = [52, 96, 70], C = [226, 218, 196], M = [139, 157, 133]; P.fill((x, y) => { const a = (x >> 2) % 2, b = (y >> 2) % 2; return a && b ? G : a || b ? M : C; }); return P.done(); }
const rbox = (w, h, d, m) => { const g = new THREE.BoxGeometry(w, h, d); g.translate(0, h / 2, 0); const me = new THREE.Mesh(g, m); me.castShadow = me.receiveShadow = true; return me; };
const std = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: .85, ...o });
const at = (o, x, y, z) => { o.position.set(x, y, z); return o; };

// the chairs (x), the seat depth, the sofa, the door; the table and what is on it
const C = { me: -.18, lea: .43, sami: 1.04 }, SZ = -1.58, SOFA = [-1.15, .02, -1.6], DOOR = [-.35, 0, -2.0], LEA0 = [-.2, 0, -1.0];
const TABLE = [.43, 0, -1.3], TOPY = .5, BOARD = [-.1, TOPY, -1.22], GRILL = [.43, TOPY, -1.32], POT = [.98, TOPY, -1.22], BOWL = [.76, TOPY, -1.13];
const CAMP = [-.6, 0, -.72];

export function build() {
  const scene = new THREE.Scene(); scene.background = new THREE.Color('#141826');
  const found = box(3.6, 1.8, 2.6, mat(stoneTex())); found.position.set(0, -2.05, -1.1); scene.add(found);
  const slabM = std('#2a2622', { roughness: .9 }), trimM = new THREE.MeshBasicMaterial({ color: '#d8c28e' });
  for (const y of [-.25, 2.0, 4.25]) { const s = box(3.5, .25, 2.5, slabM); s.position.set(0, y, -1.1); scene.add(s); const tr = box(3.5, .025, .02, trimM); tr.position.set(0, y + .11, .16); scene.add(tr); }
  const nightT = texOf(nightTex()), clothM = mat(clothTex()), sofaM = mat(sofaTex());
  const floors = FY.map((y0, f) => {
    const g = new THREE.Group(); g.position.y = y0; scene.add(g);
    const wM = mat(wallTex(5 + f));
    g.add(at(box(3.2, 2.0, .1, wM), 0, 0, -2.25)); for (const x of [-1.65, 1.65]) g.add(at(box(.1, 2.0, 2.4, wM), x, 0, -1.1));
    g.add(mesh(new THREE.BoxGeometry(3.2, .02, 2.25).translate(0, .01, -1.1), mat(woodPlanks(48, 48, { pw: 4, len: 40, seed: 7 + f, cols: ['#1a120e', '#2c1e16', '#43301f', '#5a4128', '#6e5032'] }))));
    // the window over the sofa: snow on a December night
    g.add(at(new THREE.Mesh(new THREE.PlaneGeometry(.6, .5), new THREE.MeshBasicMaterial({ map: nightT })), -1.12, 1.3, -2.19));
    const frM = std('#e4dccc');
    for (const [bw, bh, dx, dy] of [[.66, .05, 0, .25], [.66, .05, 0, -.25], [.05, .54, -.31, 0], [.05, .54, .31, 0], [.03, .5, 0, 0]]) g.add(at(new THREE.Mesh(new THREE.BoxGeometry(bw, bh, .03), frM), -1.12 + dx, 1.3 + dy, -2.17));
    // the front door at the back right: it opens onto the lit landing
    const DX = DOOR[0], dfr = std('#2a2018', { roughness: .9 });
    const door = new THREE.Mesh(new THREE.PlaneGeometry(.5, 1.05), std('#ffffff', { map: texOf(doorTex(3 + f)), roughness: .8 })); g.add(at(door, DX, .53, -2.185));
    const hall = new THREE.Mesh(new THREE.PlaneGeometry(.5, 1.05), new THREE.MeshBasicMaterial({ color: '#c89a60' })); g.add(at(hall, DX, .53, -2.19));
    for (const [w, h, dx, y] of [[.6, .05, 0, 1.08], [.05, 1.08, -.28, .54], [.05, 1.08, .28, .54]]) g.add(at(new THREE.Mesh(new THREE.BoxGeometry(w, h, .04), dfr), DX + dx, y, -2.18));
    const hallL = new THREE.PointLight('#ffd8a0', 0, 2.2, 1.4); g.add(at(hallL, DX - .1, 1.0, -1.7));
    // the sofa under the window (his phone face down on the cushion once he locks it)
    g.add(at(box(.9, .38, .5, sofaM), -1.12, 0, -1.72)); g.add(at(box(.84, .06, .46, sofaM), -1.12, .38, -1.7)); g.add(at(box(.9, .5, .14, sofaM), -1.12, .38, -1.96));
    for (const x of [-1.52, -.72]) g.add(at(box(.1, .22, .5, sofaM), x, .38, -1.72));
    const facedown = at(box(.08, .015, .15, std('#16161c', { roughness: .4 })), -.85, .45, -1.62); facedown.visible = false; g.add(facedown);
    // the table: legs, the check cloth and its front drop (hides their knees), three chairs behind it
    g.add(at(rbox(1.5, .03, .42, clothM), TABLE[0], TOPY - .03, TABLE[2]));
    g.add(at(rbox(1.5, .2, .012, clothM), TABLE[0], TOPY - .22, TABLE[2] + .212));
    for (const [x, z] of [[-.27, -1.48], [1.13, -1.48], [-.27, -1.12], [1.13, -1.12]]) g.add(at(rbox(.04, TOPY - .03, .04, std('#4a3020')), x, 0, z));
    for (const x of [C.me, C.lea, C.sami]) { const c = new THREE.Group(); g.add(at(c, x, 0, -1.74)); const m = std('#5a3c26'); c.add(at(rbox(.26, .03, .26, m), 0, .3, 0)); c.add(at(rbox(.26, .38, .03, m), 0, .33, -.13)); }
    // the raclette grill: a dark base, the heating element (orange when on), the grill plate, three little pans in front
    const grill = new THREE.Group(); g.add(at(grill, ...GRILL));
    grill.add(at(rbox(.52, .06, .24, std('#2c2c34', { roughness: .45 })), 0, 0, 0));
    grill.add(at(rbox(.5, .012, .02, std('#8a8a94', { roughness: .3, metalness: .4 })), 0, .055, .121));
    const elemM = std('#4a3028', { emissive: '#ff6a1a', emissiveIntensity: 0 }); grill.add(at(rbox(.46, .02, .2, elemM), 0, .07, 0));
    for (const x of [-.23, .23]) grill.add(at(rbox(.025, .09, .025, std('#2c2c34')), x, .06, -.1));
    grill.add(at(rbox(.52, .022, .24, std('#5a5a64', { roughness: .35, metalness: .3 })), 0, .15, 0));
    for (const x of [-.16, 0, .16]) { grill.add(at(rbox(.11, .014, .07, std('#1c1c22', { roughness: .4 })), x, .02, .16)); grill.add(at(rbox(.022, .014, .08, std('#7a5434')), x, .02, .235)); }
    const grillL = new THREE.PointLight('#ff8a3a', 0, 1.8, 1.4); g.add(at(grillL, GRILL[0], TOPY + .25, GRILL[2] + .35));
    const grillG = glow('#ff9a3a', .42, 1.2); grillG.visible = false; g.add(at(grillG, GRILL[0], TOPY + .09, GRILL[2] + .14));
    const steam = [0, 1, 2, 3, 4].map(() => { const s = glow('#e8e0d6', .05, .45); s.visible = false; g.add(s); return s; });
    // the cheese board (empty; the slices appear when he brings the cheese), the paper bag from the cheese shop
    const board = new THREE.Group(); board.add(at(rbox(.24, .016, .13, std('#9a6a3a', { roughness: .7 })), 0, 0, 0)); g.add(board);
    const cheese = new THREE.Group(); board.add(cheese);
    for (let i = 0; i < 4; i++) cheese.add(at(rbox(.045, .02, .09, std(i % 2 ? '#f0cf6a' : '#e8c25a', { roughness: .6 })), -.075 + i * .05, .016, 0));
    const bag = new THREE.Group(); bag.add(at(rbox(.13, .15, .08, std('#b48a5a', { roughness: .95 })), 0, 0, 0)); bag.add(at(rbox(.132, .03, .082, std('#8a6440', { roughness: .95 })), 0, .12, 0)); g.add(bag);
    // the bowl of potatoes; the pot (upstairs at 9 p.m.: pasta under the lid)
    const bowl = new THREE.Group(); g.add(at(bowl, ...BOWL)); bowl.add(at(new THREE.Mesh(new THREE.CylinderGeometry(.075, .05, .05, 14).translate(0, .025, 0), std('#e6e0d4', { roughness: .4 })), 0, 0, 0));
    for (const [x, z] of [[-.03, 0], [.025, -.01], [0, .025], [.01, -.03]]) bowl.add(at(new THREE.Mesh(new THREE.SphereGeometry(.026, 8, 6), std('#c8a050', { roughness: .8 })), x, .055, z));
    const pot = new THREE.Group(); g.add(at(pot, ...POT)); pot.add(at(new THREE.Mesh(new THREE.CylinderGeometry(.09, .085, .11, 16).translate(0, .055, 0), std('#9a9ca4', { roughness: .35, metalness: .3 })), 0, 0, 0));
    pot.add(at(new THREE.Mesh(new THREE.CylinderGeometry(.084, .084, .01, 16), std('#e8d8a8', { roughness: .8 })), 0, .1, 0));
    const lid = new THREE.Group(); pot.add(at(lid, 0, .112, 0)); lid.add(new THREE.Mesh(new THREE.CylinderGeometry(.094, .094, .01, 16), std('#8a8c94', { roughness: .35, metalness: .3 }))); lid.add(at(new THREE.Mesh(new THREE.SphereGeometry(.018, 8, 6), std('#2a2a30')), 0, .012, 0));
    const potSteam = [0, 1].map(() => { const s = glow('#e8e0d6', .05, .4); s.visible = false; g.add(s); return s; });
    // the camera on its tripod (the group photo): three legs, the body, the red timer light, the flash
    const cam3 = new THREE.Group(); g.add(at(cam3, ...CAMP)); cam3.rotation.y = -.6;
    for (const a of [0, 2.1, 4.2]) { const l = rbox(.012, .5, .012, std('#1c1c22')); l.position.set(Math.cos(a) * .06, 0, Math.sin(a) * .06); l.rotation.set(Math.sin(a) * .12, 0, -Math.cos(a) * .12); cam3.add(l); }
    cam3.add(at(rbox(.13, .08, .07, std('#1a1a20', { roughness: .4 })), 0, .5, 0)); cam3.add(at(new THREE.Mesh(new THREE.CylinderGeometry(.03, .03, .05, 12).rotateX(Math.PI / 2), std('#2a2a32', { roughness: .3 })), 0, .54, -.055));
    const led = glow('#ff3a2a', .05, 1.4); led.visible = false; g.add(at(led, CAMP[0] + .04, .62, CAMP[2] - .02));
    const flashG = glow('#ffffff', .6, 2.0); flashG.visible = false; g.add(at(flashG, CAMP[0] + .05, .6, CAMP[2] - .05));
    const flashL = new THREE.PointLight('#ffffff', 0, 4.0, 1.2); g.add(at(flashL, CAMP[0] + .3, .9, CAMP[2] - .1));
    // the pendant lamp over the table; the light in front of the characters so the sprites are lit
    g.add(at(rbox(.006, .3, .006, std('#1a1a1a')), TABLE[0], 1.7, -1.3)); g.add(at(new THREE.Mesh(new THREE.ConeGeometry(.12, .1, 16, 1, true), std('#2e4a3a', { side: THREE.DoubleSide })), TABLE[0], 1.66, -1.3));
    g.add(at(glow('#ffd08a', .28, .9), TABLE[0], 1.6, -1.3));
    const lampL = new THREE.PointLight('#ffe2c0', 1.3, 2.8, 1.3); g.add(at(lampL, TABLE[0], 1.5, -1.3));
    const lightF = new THREE.PointLight('#ffeedc', 2.5, 3.6, 1.3); g.add(at(lightF, 0, 1.4, -.45));
    // —— him, Léa, Sami ——
    const hero = makePerson({ top: 'red', bottom: 'grey', hair: 'hairDark', shoe: 'sneaker', buds: f === 0 }, {
      phone: { pose: 'phone' }, pblink: { pose: 'phone', blink: 1 }, look: { pose: 'look' }, sit: { pose: 'sit' }, ssmile: { pose: 'sit', smile: 1 }, stalk: { pose: 'sittalk', mouth: 1, smile: 1 },
      sclap: { pose: 'sitclap', smile: 1 }, sclap2: { pose: 'sitclap', smile: 1, step: 1 }, stand: { pose: 'stand', smile: 1 }, put: { pose: 'push', smile: 1 },
      c0: { pose: 'push', step: 0, smile: 1 }, c1: { pose: 'push', step: 1, bob: -1, smile: 1 }, c2: { pose: 'push', step: 2, smile: 1 }, c3: { pose: 'push', step: 3, bob: -1, smile: 1 }, ...WALK,
    });
    const lea = makePerson({ top: 'purple', bottom: 'jean', hair: 'hairBrown', hairStyle: 'long', shoe: 'sneaker' }, {
      offer: { pose: 'push', smile: 1 }, offer2: { pose: 'push', smile: 1, mouth: 1 }, stand: { pose: 'stand' }, blink: { pose: 'stand', blink: 1 },
      sit: { pose: 'sit' }, sblink: { pose: 'sit', blink: 1 }, ssmile: { pose: 'sit', smile: 1 }, stalk: { pose: 'sittalk', mouth: 1, smile: 1 }, spoint: { pose: 'sitpoint', smile: 1 },
      sclap: { pose: 'sitclap', smile: 1 }, sclap2: { pose: 'sitclap', smile: 1, step: 1 }, ...WALK,
    });
    const sami = makePerson({ top: 'teal', bottom: 'beige', hair: 'hairDark', beard: 1, shoe: 'shoe' }, {
      sit: { pose: 'sit' }, sblink: { pose: 'sit', blink: 1 }, ssmile: { pose: 'sit', smile: 1 }, stalk: { pose: 'sittalk', mouth: 1 }, stalkS: { pose: 'sittalk', mouth: 1, smile: 1 },
      lid: { pose: 'sitpoint' }, sclap: { pose: 'sitclap', smile: 1 }, sclap2: { pose: 'sitclap', smile: 1, step: 1 },
    });
    for (const P of [hero, lea, sami]) { P.shadow.visible = false; g.add(P.root); }
    const phoneL = new THREE.PointLight('#8fc0ff', 1.0, 1.4, 2); g.add(phoneL);
    return { g, door, hall, hallL, facedown, elemM, grillL, grillG, steam, board, cheese, bag, pot, lid, potSteam, cam3, led, flashG, flashL, lampL, lightF, hero, lea, sami, phoneL };
  });
  scene.add(new THREE.HemisphereLight('#7a88b8', '#1c1814', 1.3));
  const fill = new THREE.PointLight('#c8d0ec', 3.0, 20, 1.2); fill.position.set(0, 2.3, 5); scene.add(fill);
  const _v = new THREE.Vector3(), alt = (t, r, k = 0) => Math.floor(t * r + k) % 2;
  const path = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)];
  // a walk through waypoints: [[x, z, t], ...]
  const route = (t, pts) => { for (let i = 0; i < pts.length - 1; i++) { const [x0, z0, t0] = pts[i], [x1, z1, t1] = pts[i + 1]; if (t >= t0 && t < t1) return { p: path([x0, 0, z0], [x1, 0, z1], seg(t, t0, t1)), flip: x1 < x0 }; } return null; };
  const carry = t => ['c0', 'c1', 'c2', 'c3'][Math.floor(t * 7) % 4];

  function update(t, shot, cam, post, renderer) {
    const u = eio(seg(t, 0, T.end)); cam.position.set(0, 2.17, lerp(13.2, 12.9, u)); cam.lookAt(0, 2.17, -1); cam.fov = 24.0; cam.updateProjectionMatrix();
    const ph = phaseAt(t);
    floors.forEach((F, f) => {
      const up = f === 0, H = F.hero, L = F.lea, S = F.sami;
      let hp = SOFA, hf = t % 2.9 < .1 ? 'pblink' : 'phone', hflip = false, hv = true, bagOn = false;
      let lp = LEA0, lf = t < 1.4 && alt(t, 4) ? 'offer2' : 'offer', lflip = true, held = true;
      let sp = [C.sami, .02, SZ], sf = t % 2.3 < .1 ? 'sblink' : 'ssmile', sflip = true;
      let full = false, heat = 0, potOn = false, lidUp = 0, camOn = false, door = false;
      const seatL = (fr = 'ssmile') => { lp = [C.lea, .02, SZ]; lf = fr; lflip = true; held = false; };
      if (ph === 0) {
        // Léa holds the empty board out to him; she puts it down and sits
        const down = up ? T.boardDown : T.boardDownD;
        if (t >= down) {
          held = false; const w = route(t, [[LEA0[0], LEA0[2], down + .1], [-.45, -1.3, down + .35], [-.42, -1.66, down + .55], [C.lea, -1.64, down + .95]]);
          if (t < down + .1) { lf = 'offer'; } else if (w) { lp = w.p; lf = walkFrame(t); lflip = w.flip; } else seatL(t % 1.7 < .1 ? 'sblink' : 'ssmile');
        }
        if (up) {
          if (t >= T.boardDown + .95) lf = t % 1.6 < .1 ? 'sblink' : 'sit';   // she waits, unsmiling
        } else {
          // he locks the phone, gets up and goes out to the cheese shop
          if (t >= T.lock && t < T.stand) hf = 'sit';
          if (t >= T.stand) {
            const w = route(t, [[SOFA[0], SOFA[2] + .05, T.toDoor], [-.75, -1.95, 2.1], [DOOR[0], DOOR[2], T.door]]);
            if (t < T.toDoor) { hp = [SOFA[0], 0, SOFA[2] + .05]; hf = 'stand'; } else if (w) { hp = w.p; hf = walkFrame(t); hflip = w.flip; } else { hp = DOOR; hf = 'stand'; hv = t < T.gone; }
          }
          door = t >= T.door && t < T.gone + .25;
        }
      } else if (ph === 1) {
        seatL(t % 1.7 < .1 ? 'sblink' : 'ssmile');
        if (up) {
          // 9 p.m.: he comes to the table empty-handed, still on his phone; Sami lifts the lid: pasta
          potOn = true; lf = t % 1.6 < .1 ? 'sblink' : 'sit';
          const w = route(t, [[SOFA[0], SOFA[2] + .05, T.upGo], [-.55, -1.88, 8.55], [C.me, SZ + .06, T.upSit]]);
          if (t < T.upGo) { hp = SOFA; } else if (w) { hp = w.p; hf = walkFrame(t); hflip = w.flip; } else { hp = [C.me, .02, SZ]; }
          lidUp = ss(seg(t, T.lid, T.lid + .25));
          sf = t < T.lid - .15 ? sf : t < T.lid + .5 ? 'lid' : (t < T.pastaEnd - .3 ? (alt(t, 4) ? 'stalk' : 'sit') : 'sit');
        } else {
          // 9 p.m.: he walks in with the cheese, puts it on the board; Léa switches the grill on; he sits
          door = t >= T.inDoor && t < T.inWalk + .45;
          full = t >= T.put;
          const w = route(t, [[DOOR[0], DOOR[2], T.inWalk], [-.32, -1.85, 8.4], [C.me, -1.62, T.put]]), w2 = null;
          if (w) { hp = w.p; hf = carry(t); hflip = w.flip; bagOn = true; }
          else if (t < T.sitD) { hp = [C.me, 0, -1.62]; hf = 'put'; hflip = false; }
          else if (w2) { hp = w2.p; hf = walkFrame(t); hflip = w2.flip; }
          else { hp = [C.me, .02, SZ]; hf = t < 11.0 ? 'ssmile' : (t < 12.2 && alt(t, 4) ? 'stalk' : 'ssmile'); }
          if (t >= T.on - .3 && t < T.on + .3) lf = 'spoint';
          else if (t >= T.fin && t < T.finEnd - .3) lf = alt(t, 4) ? 'stalk' : 'ssmile';
          heat = ss(seg(t, T.on, T.on + .4));
          if (t >= T.on + .2 && t < T.on + 1.0) sf = alt(t, 5) ? 'sclap' : 'sclap2';
        }
      } else {
        // the group photo: the camera's timer, the flash
        seatL('ssmile'); camOn = true;
        const pose = t >= T.flash - .5 && t < T.flash + .6;
        if (up) {
          // the two of them and their pasta; he is back on the sofa, out of the frame; the flash makes him look up
          potOn = true; lidUp = 1; hp = SOFA; hf = t >= T.flash + .1 && t < T.flash + 1.4 ? 'look' : hf;
          lf = pose ? 'ssmile' : (t % 1.6 < .1 ? 'sblink' : 'sit'); sf = pose ? 'ssmile' : (t % 2.1 < .1 ? 'sblink' : 'sit');
        } else {
          full = true; heat = 1; hp = [C.me, .02, SZ];
          hf = pose ? (alt(t, 5) ? 'sclap' : 'sclap2') : (t > T.flash + .6 && t < 16.4 && alt(t, 3) ? 'stalk' : 'ssmile');
          lf = pose ? (alt(t, 5, 1) ? 'sclap' : 'sclap2') : 'ssmile';
          sf = pose ? (alt(t, 5) ? 'sclap2' : 'sclap') : (t > T.flash + .8 && t < 16.6 && alt(t, 3, 1) ? 'stalkS' : 'ssmile');
        }
      }
      H.root.visible = hv; H.root.position.set(...hp); H.frame(hf); H.face(cam, hflip);
      L.root.position.set(...lp); L.frame(lf); L.face(cam, lflip);
      S.root.position.set(...sp); S.frame(sf); S.face(cam, sflip);
      // the board: in her hands, then on the table (full once he has brought the cheese)
      if (held) { F.board.position.copy(L.local(30, 22)).add(_v.set(0, -.04, .08)); } else F.board.position.set(...BOARD);
      F.cheese.visible = full;
      F.bag.visible = bagOn; if (bagOn) F.bag.position.copy(H.local(29, 24)).add(_v.set(0, -.1, .06));
      F.facedown.visible = !up && t >= T.lock && ph === 0 && t >= T.stand;
      F.door.visible = !door; F.hall.visible = door; F.hallL.intensity = door ? 1.2 : 0;
      // the grill heats up: the element glows, an orange light on the table and the faces, steam rising
      F.elemM.emissiveIntensity = 2.2 * heat; F.grillL.intensity = 2.2 * heat * (.94 + .06 * Math.sin(t * 9)); F.grillG.visible = heat > .02; F.grillG.material.opacity = .75 * heat;
      F.steam.forEach((s, i) => { const k = ((t * .45 + i / 5) % 1); s.visible = heat > .5; s.position.set(GRILL[0] - .18 + i * .09 + Math.sin(t * 2 + i) * .015, TOPY + .2 + k * .34, GRILL[2]); s.material.opacity = .5 * heat * Math.sin(Math.PI * k); s.scale.setScalar(.05 + k * .06); });
      F.pot.visible = potOn; F.lid.position.set(lidUp * .06, .112 + lidUp * .12, lidUp * .04); F.lid.rotation.z = -lidUp * .7;
      F.potSteam.forEach((s, i) => { const k = ((t * .4 + i / 2) % 1); s.visible = potOn && lidUp > .5; s.position.set(POT[0] + (i - .5) * .05, TOPY + .14 + k * .26, POT[2]); s.material.opacity = .45 * Math.sin(Math.PI * k); s.scale.setScalar(.05 + k * .05); });
      // the camera and its timer light, the flash
      F.cam3.visible = camOn; F.led.visible = camOn && t < T.flash && ((t >= T.beep1 && t < T.beep1 + .2) || (t >= T.beep2 && t < T.beep2 + .2) || (t >= T.verdict + .1 && t < T.beep1 && alt(t, 2)));
      const fl = camOn ? 1 - seg(t, T.flash, T.flash + .3) : 0, flashOn = camOn && t >= T.flash && fl > 0;
      F.flashG.visible = flashOn; F.flashG.material.opacity = fl; F.flashL.intensity = flashOn ? 6 * fl : 0;
      F.lampL.intensity = 1.3; F.lightF.intensity = up && ph >= 1 ? 2.3 : 2.5;
      const plit = ['phone', 'pblink', 'look'].includes(hf);
      F.phoneL.intensity = plit ? .8 : 0; if (plit) F.phoneL.position.copy(H.local(25, 18)).add(_v.set(0, .05, .25));
    });
    post.dof.focus = cam.position.distanceTo(_v.set(0, 2.1, -1.0)); post.dof.aper = 2; post.dof.maxCoc = 3;
    renderer.toneMappingExposure = 1.2; post.bloom.strength = .3; post.bloom.threshold = .88;
  }
  return { scene, update };
}
