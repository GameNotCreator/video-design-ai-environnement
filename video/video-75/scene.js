// "Le spectacle de Noël": the cut-away house, two identical floors.
// Thursday 6 p.m., the family living room: blue-grey wallpaper, a sofa under the window (night, snow outside), the
// lit Christmas tree in the corner, the side table and its lamp, a floor lamp. His little sister (8), in her gold star
// costume, holds her script; the sheet passes to his hand downstairs.
// Friday, the school hall: a small stage on the right (painted night backdrop, a paper star, curtains that open, a
// spotlight on her), folding chairs on the left (him in the front row, Mom and Dad behind), paper bunting on the wall.
import * as THREE from 'three';
import { PX, ramp, h2, fbm, texOf, glow, woodPlanks } from './px.js';
import { mat, mesh, box } from './kit.js';
import { makePerson, WALK } from './people.js';
import { T } from './story.js';
import { seg, eio, ss, lerp, hash } from '/core/lib.js';

const FY = [2.25, 0];   // floor heights: [upstairs, downstairs]
const KID = .65;        // his sister is drawn smaller (body) and scaled down (sprite)
function stoneTex() { const P = new PX(64, 32), R = ramp(['#1a1816', '#2a2622', '#3a342e', '#4a433a'], .45); P.fill((x, y) => { const row = y >> 3, off = (row % 2) * 6, edge = (y % 8 === 0) || ((x + off) % 12 === 0); return R(edge ? .15 : .5 + (h2(x >> 2, y >> 2, 3) - .5) * .4, x, y); }); return P.done(); }
// blue-grey wallpaper, thin stripes and a small diamond
function wallpaperTex(s) { const P = new PX(64, 64), R = ramp(['#222a36', '#2c3644', '#384454', '#465466'], .45);
  P.fill((x, y) => { const st = (x % 16) < 1, dm = Math.abs((x % 16) - 8) + Math.abs((y % 16) - 8) === 2; return dm ? [104, 118, 140] : st ? [70, 82, 100] : R(.55 + (fbm(x * .2, y * .2, s) - .5) * .2 + (h2(x, y, s) - .5) * .1, x, y); }); return P.done(); }
// the school hall: painted wall above a dark green wainscot
function hallTex(s) { const P = new PX(64, 64), R = ramp(['#3a3630', '#4a453c', '#5a5448', '#6a6456'], .45), G = ramp(['#14201a', '#1e3026', '#2a4032', '#365040'], .45);
  P.fill((x, y) => y > 46 ? G(y === 47 ? .9 : .5 + ((x % 12) === 0 ? -.3 : 0) + (h2(x, y, s) - .5) * .1, x, y) : R(.5 + (fbm(x * .15, y * .15, s) - .5) * .25 + (h2(x, y, s) - .5) * .08, x, y)); return P.done(); }
// the painted backdrop: a night sky with stars and a crescent, cardboard hills with lit windows at the bottom
function backdropTex() { const P = new PX(64, 48);
  P.fill((x, y) => { const k = y / 48; const hill = 38 + Math.sin(x * .2) * 3 + Math.sin(x * .07 + 1) * 3; if (y > hill) return (x % 9 === 4 && y > hill + 3 && y < hill + 5) ? [230, 200, 120] : [22 + (h2(x, y, 4) * 8 | 0), 30, 44];
    const st = h2(x, y, 9) > .975; return st ? [236, 226, 190] : [16 + k * 18 + (h2(x >> 1, y >> 1, 2) - .5) * 6 | 0, 22 + k * 22 | 0, 52 + k * 30 | 0]; });
  for (let y = 0; y < 48; y++) for (let x = 0; x < 64; x++) { const d1 = Math.hypot(x - 50, y - 10), d2 = Math.hypot(x - 52.5, y - 8.5); if (d1 < 5 && d2 > 4.2) P.set(x, y, [232, 222, 180]); }
  return P.done(); }
function curtainTex() { const P = new PX(32, 64), R = ramp(['#170c16', '#261424', '#361c32', '#4a2844', '#5c3454'], .4); P.fill((x, y) => R(.5 + .38 * Math.sin(x * .9) + (h2(x, y >> 2, 7) - .5) * .08 - (y < 3 ? .2 : 0), x, y)); return P.done(); }
function sofaTex() { const P = new PX(48, 24), R = ramp(['#2a2010', '#4a3818', '#6a5226', '#8a6c36'], .45); P.fill((x, y) => R(.5 + (h2(x >> 1, y >> 1, 9) - .5) * .25 + ((x % 16 === 0) ? -.25 : 0), x, y)); return P.done(); }
function rugTex() { const P = new PX(48, 32), R = ramp(['#1e2a2e', '#2e4044', '#44585a', '#8a8a78'], .45); P.fill((x, y) => { const b = Math.min(x, y, 47 - x, 31 - y); return R(b < 2 ? .85 : b < 4 ? .3 : .5 + ((x + y) % 6 === 0 ? .2 : 0) + (h2(x, y, 5) - .5) * .1, x, y); }); return P.done(); }
// her script: a sheet with lines of text and a pencil star at the top
function sheetTex() { const P = new PX(12, 16); P.fill((x, y) => [238 - (h2(x, y, 3) * 10 | 0), 232, 216]);
  [[3, 9], [5, 7], [7, 10], [9, 6], [11, 9], [13, 8]].forEach(([y, w]) => P.rect(1, y, w, 1, [70, 70, 84])); P.set(10, 1, [200, 160, 60]); P.rect(9, 2, 3, 1, [200, 160, 60]); P.set(10, 3, [200, 160, 60]); return P.done(); }
function photoTex() { const P = new PX(20, 14); P.fill((x, y) => [170 + (h2(x, y, 2) - .5) * 10, 160, 130]);
  [[4, '#3e8494', '#5a3e2c'], [9, '#40507a', '#1f1619'], [13, '#c4a040', '#5a3e2c'], [17, '#c41919', '#1f1619']].forEach(([x, top, hair], i) => { const h = i === 2 ? 3 : 0; P.rect(x - 1, 5 + h, 3, 3, [232, 180, 147]); P.rect(x - 1, 4 + h, 3, 1, hair); P.rect(x - 2, 8 + h, 5, 6 - h, top); }); return P.done(); }
const std = c => new THREE.MeshStandardMaterial({ color: c, roughness: .9 });
const BULBS = ['#ffe2a0', '#a8d8ff', '#b8f0b0', '#ffd27a', '#ffffff'];
function starShape(r0, r1) { const s = new THREE.Shape(); for (let i = 0; i < 10; i++) { const a = Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? r1 : r0; i ? s.lineTo(Math.cos(a) * r, Math.sin(a) * r) : s.moveTo(Math.cos(a) * r, Math.sin(a) * r); } return s; }
function chair(g, x, z, col) {
  const m = std(col), seat = box(.34, .04, .32, m); seat.position.set(x, .34, z); g.add(seat);
  const back = box(.04, .34, .32, m); back.position.set(x - .17, .36, z); g.add(back);
  for (const [dx, dz] of [[-.15, -.13], [.15, -.13], [-.15, .13], [.15, .13]]) { const l = box(.03, .34, .03, std('#24242a')); l.position.set(x + dx, 0, z + dz); g.add(l); }
}

export function build() {
  const scene = new THREE.Scene(); scene.background = new THREE.Color('#070912');
  for (let i = 0; i < 40; i++) { const s = glow('#dfe8ff', .05 + h2(i, 3, 1) * .05, 1.2); s.position.set(-6 + h2(i, 1, 1) * 12, -1 + h2(i, 2, 1) * 8, -6); scene.add(s); }
  const found = box(3.6, 1.8, 2.6, mat(stoneTex())); found.position.set(0, -2.05, -1.1); scene.add(found);
  const slabM = new THREE.MeshStandardMaterial({ color: '#241c18', roughness: .9 }), trimM = new THREE.MeshBasicMaterial({ color: '#d8c28e' });
  for (const y of [-.25, 2.0, 4.25]) { const s = box(3.5, .25, 2.5, slabM); s.position.set(0, y, -1.1); scene.add(s); const tr = box(3.5, .025, .02, trimM); tr.position.set(0, y + .11, .16); scene.add(tr); }
  const sofaT = new THREE.MeshStandardMaterial({ map: texOf(sofaTex()), roughness: .95 }), photoT = texOf(photoTex()), sheetT = texOf(sheetTex());
  const curM = mat(curtainTex()), backdropM = new THREE.MeshStandardMaterial({ map: texOf(backdropTex()), roughness: .95 });
  const floors = FY.map((y0, f) => {
    const g = new THREE.Group(); g.position.y = y0; scene.add(g);
    const wood = mesh(new THREE.BoxGeometry(3.2, .02, 2.25).translate(0, .01, -1.1), mat(woodPlanks(96, 64, { pw: 6, len: 48, seed: 3 + f, cols: ['#1a120e', '#2c1e16', '#43301f', '#5a4128', '#6e5032'] }))); g.add(wood);
    // —— Thursday: the living room ——
    const room = new THREE.Group(); g.add(room);
    const rug = new THREE.Mesh(new THREE.PlaneGeometry(1.7, .9), mat(rugTex())); rug.rotation.x = -Math.PI / 2; rug.position.set(.05, .025, -.95); room.add(rug);
    const wM = mat(wallpaperTex(2 + f));
    const back = box(3.2, 2.0, .1, wM); back.position.set(0, 0, -2.25); room.add(back);
    for (const x of [-1.65, 1.65]) { const sw = box(.1, 2.0, 2.4, wM); sw.position.set(x, 0, -1.1); room.add(sw); }
    const win = new THREE.Mesh(new THREE.PlaneGeometry(.78, .56), new THREE.MeshBasicMaterial({ color: '#141c40' })); win.position.set(-.15, 1.34, -2.19); room.add(win);
    const frM = new THREE.MeshStandardMaterial({ color: '#e8dcc4', roughness: .9 });
    for (const [w, h, x, y] of [[.86, .05, -.15, 1.63], [.86, .05, -.15, 1.05], [.05, .62, -.56, 1.34], [.05, .62, .26, 1.34], [.03, .56, -.15, 1.34], [.78, .03, -.15, 1.34]]) { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, .05), frM); b.position.set(x, y, -2.17); room.add(b); }
    const sill = box(.92, .04, .1, frM); sill.position.set(-.15, 1.0, -2.14); room.add(sill);
    const snow = []; for (let i = 0; i < 14; i++) { const s = glow('#ffffff', .03 + h2(i, 5, f) * .02, 1.0); room.add(s); snow.push(s); }
    const pf = box(.42, .32, .03, std('#2a2018')); pf.position.set(.98, 1.2, -2.19); room.add(pf);
    const pic = new THREE.Mesh(new THREE.PlaneGeometry(.36, .26), new THREE.MeshStandardMaterial({ map: photoT, roughness: .9 })); pic.position.set(.98, 1.36, -2.17); room.add(pic);
    const seat = box(1.35, .38, .62, sofaT); seat.position.set(-.15, 0, -1.4); room.add(seat);
    const sback = box(1.35, .5, .18, sofaT); sback.position.set(-.15, .38, -1.72); room.add(sback);
    for (const x of [-.82, .52]) { const arm = box(.14, .22, .62, sofaT); arm.position.set(x, .38, -1.4); room.add(arm); }
    const cush = box(.3, .24, .1, std('#3e8494')); cush.position.set(-.66, .4, -1.6); cush.rotation.z = .18; room.add(cush);
    const woodM = mat(woodPlanks(48, 48, { pw: 48, len: 96, seed: 6 + f, nails: false, cols: ['#1e140e', '#33231a', '#4a3424', '#5e4430'] }));
    const st = box(.42, .04, .36, woodM); st.position.set(.86, .5, -1.65); room.add(st);
    for (const [x, z] of [[.68, -1.8], [1.04, -1.8], [.68, -1.5], [1.04, -1.5]]) { const l = box(.04, .5, .04, woodM); l.position.set(x, 0, z); room.add(l); }
    const tl = box(.08, .22, .08, std('#d8c8a0')); tl.position.set(.92, .54, -1.75); room.add(tl);
    const tlG = glow('#ffd09a', .3, 1.0); tlG.position.set(.92, .82, -1.7); room.add(tlG);
    const pole = box(.04, 1.4, .04, std('#2a2420')); pole.position.set(1.36, 0, -1.5); room.add(pole);
    const shade = new THREE.Mesh(new THREE.CylinderGeometry(.12, .2, .22, 12, 1, true), new THREE.MeshStandardMaterial({ color: '#e8d4a8', roughness: .9, side: THREE.DoubleSide, emissive: '#ffcf8a', emissiveIntensity: .6 })); shade.position.set(1.36, 1.48, -1.5); room.add(shade);
    const flG = glow('#ffcf8a', .6, 1.0); flG.position.set(1.36, 1.42, -1.45); room.add(flG);
    const tree = new THREE.Group(); room.add(tree); tree.position.set(-1.2, 0, -1.95);
    for (const [r, h, y] of [[.38, .5, .2], [.3, .45, .5], [.21, .4, .78], [.12, .3, 1.02]]) { const c = new THREE.Mesh(new THREE.ConeGeometry(r, h, 10), std('#1c3a2a')); c.position.set(0, y + h / 2, 0); tree.add(c); }
    const trunk = box(.06, .22, .06, std('#3a2818')); tree.add(trunk);
    const treeLights = [];
    for (let i = 0; i < 14; i++) { const k = i / 13, y = .3 + k * .95, r = .34 * (1 - k * .8), a = i * 2.2; const b = glow(BULBS[i % BULBS.length], .07, 1.2); b.position.set(Math.sin(a) * r, y, Math.abs(Math.cos(a)) * r * .6 + .04); tree.add(b); treeLights.push(b); }
    const tstar = glow('#ffe6a0', .18, 1.6); tstar.position.set(0, 1.36, .05); tree.add(tstar);
    const lampL = new THREE.PointLight('#ffcf8a', 1.1, 2.6, 1.4); lampL.position.set(1.25, 1.35, -1.1); room.add(lampL);
    const treeL = new THREE.PointLight('#ffe2b0', .6, 1.8, 1.5); treeL.position.set(-1.1, .8, -1.6); room.add(treeL);
    // —— Friday: the school hall ——
    const hall = new THREE.Group(); g.add(hall);
    const hM = mat(hallTex(4 + f));
    const hback = box(3.2, 2.0, .1, hM); hback.position.set(0, 0, -2.25); hall.add(hback);
    for (const x of [-1.65, 1.65]) { const sw = box(.1, 2.0, 2.4, hM); sw.position.set(x, 0, -1.1); hall.add(sw); }
    const stage = box(1.5, .3, 1.6, mat(woodPlanks(64, 48, { pw: 6, len: 64, seed: 11 + f, cols: ['#20160f', '#33241a', '#4a3524', '#5e4630'] }))); stage.position.set(.85, 0, -1.4); hall.add(stage);
    const lip = box(1.5, .03, .03, std('#c8b078')); lip.position.set(.85, .29, -.6); hall.add(lip);
    const bd = new THREE.Mesh(new THREE.PlaneGeometry(1.46, 1.5), backdropM); bd.position.set(.85, 1.05, -2.19); hall.add(bd);
    const pstar = new THREE.Mesh(new THREE.ShapeGeometry(starShape(.17, .07)), new THREE.MeshStandardMaterial({ color: '#d8b04a', roughness: .6, emissive: '#d8a040', emissiveIntensity: .35, side: THREE.DoubleSide }));
    pstar.position.set(1.18, 1.5, -1.9); hall.add(pstar);
    const str = box(.006, .3, .006, std('#c8c0b0')); str.position.set(1.18, 1.65, -1.9); hall.add(str);
    const curtains = [0, 1].map(i => { const c = box(1, 1.62, .06, curM); c.position.set(0, .3, -.66); hall.add(c); return c; });
    const val = box(1.56, .2, .08, curM); val.position.set(.85, 1.8, -.64); hall.add(val);
    const bunt = []; for (let i = 0; i < 9; i++) { const tri = new THREE.Mesh(new THREE.ShapeGeometry(new THREE.Shape([new THREE.Vector2(-.06, 0), new THREE.Vector2(.06, 0), new THREE.Vector2(0, -.12)])), new THREE.MeshStandardMaterial({ color: ['#c4a040', '#3e8494', '#e8dcc4', '#7c58a0'][i % 4], roughness: .9, side: THREE.DoubleSide })); tri.position.set(-1.5 + i * .17, 1.74 - Math.sin(i / 8 * Math.PI) * .1, -2.18); hall.add(tri); bunt.push(tri); }
    chair(hall, -.12, -.95, '#4a3a2e'); chair(hall, -.76, -1.5, '#4a3a2e'); chair(hall, -1.28, -1.15, '#4a3a2e');
    const pool = new THREE.Mesh(new THREE.CircleGeometry(.42, 28), new THREE.MeshBasicMaterial({ color: '#ffe8c0', transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false }));
    pool.rotation.x = -Math.PI / 2; pool.scale.set(1, .7, 1); pool.position.set(.95, .305, -1.25); hall.add(pool);
    const beam = new THREE.Mesh(new THREE.CylinderGeometry(.05, .42, 1.75, 24, 1, true), new THREE.MeshBasicMaterial({ color: '#ffe8c0', transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
    beam.position.set(.95, 1.18, -1.25); hall.add(beam);
    const spotL = new THREE.PointLight('#ffe6bc', 0, 2.4, 1.3); spotL.position.set(.9, 1.45, -.75); hall.add(spotL);
    // lights: a warm fill in front of the characters (on the faces)
    const lightF = new THREE.PointLight('#fff0dc', 2.6, 3.6, 1.3); lightF.position.set(-.05, 1.4, -.4); g.add(lightF);
    // her script sheet
    const sheet = new THREE.Mesh(new THREE.PlaneGeometry(.12, .16), new THREE.MeshStandardMaterial({ map: sheetT, roughness: .9, side: THREE.DoubleSide, emissive: '#ffffff', emissiveMap: sheetT, emissiveIntensity: .15 })); g.add(sheet);
    // —— him, his sister, their parents ——
    const hero = makePerson({ top: 'red', bottom: 'grey', hair: 'hairDark', shoe: 'sneaker', buds: f === 0 }, {
      phone: { pose: 'phone' }, pblink: { pose: 'phone', blink: 1 }, ptalk: { pose: 'phone', mouth: 1 }, sit: { pose: 'sit' }, ssmile: { pose: 'sit', smile: 1 },
      hold: { pose: 'sitpoint', smile: 1 }, holdT: { pose: 'sitpoint', mouth: 1, smile: 1 }, clap: { pose: 'sitclap', smile: 1 }, clap2: { pose: 'sitclap', step: 1, smile: 1 },
    });
    const sis = makePerson({ top: 'gold', hair: 'hairBrown', hairStyle: 'long', dress: 1, star: 1, small: 6, shoe: 'shoe' }, {
      ask: { pose: 'talk', mouth: 1 }, ask2: { pose: 'talk' }, read: { pose: 'talk' }, readm: { pose: 'talk', mouth: 1 }, stand: { pose: 'stand' }, standS: { pose: 'stand', smile: 1 },
      sad: { pose: 'stand', blink: 1, bob: 1 }, rec: { pose: 'talk', smile: 1 }, recm: { pose: 'talk', mouth: 1 }, wave: { pose: 'wave', smile: 1 }, look: { pose: 'look', nophone: 1 }, lookb: { pose: 'look', nophone: 1, blink: 1 },
      point: { pose: 'push', mouth: 1, smile: 1 }, point2: { pose: 'push', smile: 1 }, ...Object.fromEntries(Object.entries(WALK).map(([k, v]) => [k, { ...v }])),
    });
    sis.root.scale.setScalar(KID);
    const mom = makePerson({ top: 'teal', bottom: 'jean', hair: 'hairBrown', hairStyle: 'long', shoe: 'shoe' }, { sit: { pose: 'sit' }, sitS: { pose: 'sit', smile: 1 }, clap: { pose: 'sitclap', smile: 1 }, clap2: { pose: 'sitclap', step: 1, smile: 1 }, look: { pose: 'look', nophone: 1 } });
    const dad = makePerson({ top: 'navy', bottom: 'grey', hair: 'hairDark', beard: 1, shoe: 'shoe' }, { sit: { pose: 'sit' }, sitS: { pose: 'sit', smile: 1 }, clap: { pose: 'sitclap', smile: 1 }, clap2: { pose: 'sitclap', step: 1, smile: 1 } });
    for (const P of [hero, mom, dad]) { P.shadow.visible = false; g.add(P.root); }
    g.add(sis.root);
    const phoneL = new THREE.PointLight('#8fc0ff', 1.0, 1.4, 2); g.add(phoneL);
    return { g, room, hall, snow, treeLights, curtains, pool, beam, spotL, lightF, sheet, hero, sis, mom, dad, phoneL };
  });
  scene.add(new THREE.HemisphereLight('#7080b0', '#1c1418', 1.3));
  const fill = new THREE.PointLight('#c0c8e8', 3.0, 20, 1.2); fill.position.set(0, 2.3, 5); scene.add(fill);
  const _v = new THREE.Vector3(), alt = (t, r, k = 0) => Math.floor(t * r + k) % 2;
  const kidAt = (B, px, py) => B.local(px, py).sub(B.root.position).multiplyScalar(KID).add(B.root.position);
  const HERO0 = [-.45, .02, -1.2], HEROH = [-.14, .02, -.95], SIS0 = [.25, .02, -.85], SIS1 = [.55, .02, -.85], SISH = [.95, .32, -1.25];
  const MOM = [-.78, .02, -1.5], DAD = [-1.3, .02, -1.15], REST = [.2, .4, -1.35];
  const near = (t, list, w = .25) => list.some(a => t >= a - .05 && t < a + w);

  function update(t, shot, cam, post, renderer) {
    const u = eio(seg(t, 0, T.end)); cam.position.set(0, 2.17, lerp(13.2, 12.9, u)); cam.lookAt(0, 2.17, -1); cam.fov = 24.0; cam.updateProjectionMatrix();
    const show = t >= T.show;
    floors.forEach((F, f) => {
      const up = f === 0, H = F.hero, S = F.sis;
      F.room.visible = !show; F.hall.visible = show;
      F.treeLights.forEach((b, i) => b.material.opacity = .75 + .25 * Math.sin(t * 2.4 + i * 1.7));
      F.snow.forEach((s, i) => { const k = (t * (.1 + hash(i * 3.1 + f) * .06) + hash(i * 7.7 + f)) % 1; s.position.set(-.5 + hash(i * 1.3 + f) * .7 + Math.sin(t * .8 + i) * .02, 1.6 - k * .52, -2.18); s.material.opacity = .85; });
      // the curtains open, the spotlight comes up on her (upstairs it fades once she is lost)
      const ck = eio(seg(t, T.curtain, T.curtainEnd)), cw = lerp(.76, .2, ck);
      F.curtains.forEach((c, i) => { c.scale.x = cw; c.position.x = i ? 1.6 - cw / 2 : .1 + cw / 2; });
      let sp = ss(seg(t, T.curtainEnd - .3, T.curtainEnd + .1)); if (up) sp *= lerp(1, .45, ss(seg(t, T.down2, T.down2 + .6)));
      F.spotL.intensity = 3.0 * sp; F.pool.material.opacity = .22 * sp; F.beam.material.opacity = .05 * sp;
      F.lightF.intensity = show ? 1.7 : 2.6; F.lightF.position.set(show ? -.5 : -.05, 1.4, -.4);
      // him
      let hp = show ? HEROH : HERO0, hf = t % 2.9 < .1 ? 'pblink' : 'phone';
      if (!show) {
        if (up) { if (t >= 4.5 && t < 7.2) hf = alt(t, 4) ? 'ptalk' : 'phone'; }
        else if (t >= T.lock) {
          hf = t < T.give + .3 ? 'sit' : t < T.spin ? (near(t, T.taps, .3) ? 'holdT' : 'hold') : t < T.spinEnd + .3 ? (alt(t, 6) ? 'clap2' : 'clap') : 'ssmile';
        }
      } else if (!up) {
        hf = t >= T.wave && t < T.clapEnd ? (alt(t, 5) ? 'clap2' : 'clap') : t >= T.verdict ? (alt(t, 3) ? 'clap2' : 'clap') : 'ssmile';
      }
      H.root.position.set(...hp); H.frame(hf); H.face(cam, false);
      // his sister
      let sp0 = SIS0, sf = alt(t, 4) ? 'ask' : 'ask2', flip = true;
      if (show) {
        sp0 = SISH;
        if (t < T.say) sf = t % 2.2 < .1 ? 'stand' : 'standS';
        else if (t < T.freeze) sf = alt(t, 3.5) ? 'recm' : 'rec';
        else if (up) sf = t >= T.down2 ? 'sad' : (t % 1.4 < .12 ? 'lookb' : 'look');
        else if (t < T.said) sf = alt(t, 3.5) ? 'recm' : 'rec';
        else if (t < T.wave) sf = 'standS';
        else if (t < T.clapEnd) sf = alt(t, 3) ? 'wave' : 'standS';
        else if (t >= 13.9 && t < 16.97) sf = alt(t, 3) ? 'point' : 'point2';
        else sf = t >= 16.97 ? 'wave' : 'standS';
      } else if (t >= 3.2) {
        if (up) {
          if (t < T.turn) sf = 'ask2';
          else if (t < T.down) { flip = false; sf = t >= 3.9 && t < 7.0 && alt(t, 3) ? 'readm' : 'read'; }
          else { flip = false; sf = 'sad'; }
        } else {
          sp0 = SIS1;
          if (t < T.sheet) sf = 'standS';
          else if (t < T.gold) sf = near(t, T.taps, .3) ? 'standS' : alt(t, 3.5) ? 'recm' : 'rec';
          else if (t < T.spin) sf = 'standS';
          else if (t < T.spinEnd) { sf = 'wave'; flip = alt(t, 8) === 1; }
          else sf = alt(t, 2.5) ? 'wave' : 'standS';
        }
      } else if (!up && t >= T.give + .3) {
        // downstairs she has handed him the sheet and walks back to the middle of the rug
        if (t < T.walk) sf = 'standS';
        else if (t < T.walkEnd) { const k = seg(t, T.walk, T.walkEnd); sp0 = [lerp(SIS0[0], SIS1[0], k), .02, -.85]; sf = 'w' + (Math.floor(t * 8) % 4); flip = false; }
        else { sp0 = SIS1; sf = 'standS'; }
      }
      S.root.position.set(...sp0); S.frame(sf); S.face(cam, flip);
      // their parents, in the hall
      for (const [P, pos, k] of [[F.mom, MOM, 0], [F.dad, DAD, 1]]) {
        P.root.visible = show; if (!show) continue;
        let pf = 'sit';
        if (!up && ((t >= T.wave && t < T.clapEnd) || t >= T.verdict + .2)) pf = alt(t, 5, k * .5) ? 'clap2' : 'clap';
        else if (!up && t >= T.said) pf = 'sitS';
        if (up && k === 0 && t >= T.freeze + .4) pf = 'look';
        P.root.position.set(...pos); P.frame(pf); P.face(cam, false);
      }
      // her script: in her hand; downstairs it passes to his hand, then lies on the sofa; none at the show
      const sh = F.sheet; sh.visible = !show;
      if (!show) {
        const inHer = up || t < T.give, hand = sf === 'sad' ? [22, 35] : [29, 27];
        const her = kidAt(S, ...hand).add(_v.set(0, 0, .04)), his = H.local(30, 21).add(_v.set(0, 0, .05));
        if (inHer) sh.position.copy(her);
        else if (t < T.give + .3) sh.position.copy(her.lerp(his, eio(seg(t, T.give, T.give + .3))));
        else if (t < T.spin) sh.position.copy(his);
        else sh.position.set(...REST);
        sh.rotation.set(!inHer && t >= T.spin ? -Math.PI / 2 + .1 : -.12, S.root.rotation.y, sf === 'sad' ? .5 : 0);
      }
      const plit = ['phone', 'pblink', 'ptalk'].includes(hf);
      F.phoneL.intensity = plit ? .7 : 0; if (plit) F.phoneL.position.copy(H.local(25, 18)).add(_v.set(.2, .05, .2));
    });
    post.dof.focus = cam.position.distanceTo(_v.set(0, 2.1, -1.0)); post.dof.aper = 2; post.dof.maxCoc = 3;
    renderer.toneMappingExposure = 1.25; post.bloom.strength = .3; post.bloom.threshold = .88;
  }
  return { scene, update };
}
