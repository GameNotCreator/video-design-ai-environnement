// "Le télescope": the cut-away house, two identical floors.
// Monday 9 p.m., the family living room: blue-grey wallpaper, the sofa, the lit Christmas tree in the corner, a floor
// lamp, and on the right the night window (snow falling, the Moon) with the cousin's new telescope standing beside it.
// The same night, downstairs only: the snowy garden under the Moon (night sky, a fence, two snowy pines), the
// telescope on its tripod, the cousin at the eyepiece. Upstairs the living room stays in the dark, the cousin asleep.
// Christmas Eve: the living room again, the aunt on the sofa, the uncle by the lamp, the cousin with his drawing.
import * as THREE from 'three';
import { PX, ramp, h2, fbm, texOf, glow, woodPlanks } from './px.js';
import { mat, mesh, box } from './kit.js';
import { makePerson, WALK } from './people.js';
import { T } from './story.js';
import { seg, eio, ss, lerp, hash } from '/core/lib.js';

const FY = [2.25, 0];   // floor heights: [upstairs, downstairs]
const KID = .68;        // the cousin (9) is drawn smaller (body) and scaled down (sprite)
function stoneTex() { const P = new PX(64, 32), R = ramp(['#1a1816', '#2a2622', '#3a342e', '#4a433a'], .45); P.fill((x, y) => { const row = y >> 3, off = (row % 2) * 6, edge = (y % 8 === 0) || ((x + off) % 12 === 0); return R(edge ? .15 : .5 + (h2(x >> 2, y >> 2, 3) - .5) * .4, x, y); }); return P.done(); }
function wallpaperTex(s) { const P = new PX(64, 64), R = ramp(['#222a36', '#2c3644', '#384454', '#465466'], .45);
  P.fill((x, y) => { const st = (x % 16) < 1, dm = Math.abs((x % 16) - 8) + Math.abs((y % 16) - 8) === 2; return dm ? [104, 118, 140] : st ? [70, 82, 100] : R(.55 + (fbm(x * .2, y * .2, s) - .5) * .2 + (h2(x, y, s) - .5) * .1, x, y); }); return P.done(); }
function sofaTex() { const P = new PX(48, 24), R = ramp(['#2a2010', '#4a3818', '#6a5226', '#8a6c36'], .45); P.fill((x, y) => R(.5 + (h2(x >> 1, y >> 1, 9) - .5) * .25 + ((x % 16 === 0) ? -.25 : 0), x, y)); return P.done(); }
function rugTex() { const P = new PX(48, 32), R = ramp(['#1e2a2e', '#2e4044', '#44585a', '#8a8a78'], .45); P.fill((x, y) => { const b = Math.min(x, y, 47 - x, 31 - y); return R(b < 2 ? .85 : b < 4 ? .3 : .5 + ((x + y) % 6 === 0 ? .2 : 0) + (h2(x, y, 5) - .5) * .1, x, y); }); return P.done(); }
function photoTex() { const P = new PX(20, 14); P.fill((x, y) => [170 + (h2(x, y, 2) - .5) * 10, 160, 130]);
  [[4, '#3e8494', '#5a3e2c'], [9, '#40507a', '#1f1619'], [13, '#c4a040', '#5a3e2c'], [17, '#c41919', '#1f1619']].forEach(([x, top, hair], i) => { const h = i === 2 ? 3 : 0; P.rect(x - 1, 5 + h, 3, 3, [232, 180, 147]); P.rect(x - 1, 4 + h, 3, 1, hair); P.rect(x - 2, 8 + h, 5, 6 - h, top); }); return P.done(); }
// the garden: snow on the ground, a few blue shadows and glints
function snowTex(s) { const P = new PX(64, 48), R = ramp(['#7a8aa8', '#a4b2cc', '#c8d2e4', '#e4ecf6'], .45); P.fill((x, y) => { const g = h2(x, y, s) > .985; return g ? [255, 255, 255] : R(.62 + (fbm(x * .12, y * .2, s) - .5) * .35 + (h2(x >> 1, y, s + 1) - .5) * .08, x, y); }); return P.done(); }
// the night sky behind the fence: deep blue, stars, a faint band of hills at the bottom
function skyTex() { const P = new PX(96, 64);
  P.fill((x, y) => { const k = y / 64, hill = 54 + Math.sin(x * .09) * 3 + Math.sin(x * .23 + 2) * 1.5; if (y > hill) return [18, 22, 34];
    const st = h2(x, y, 6) > .978, br = h2(x, y, 8) > .5; return st ? (br ? [240, 236, 214] : [150, 160, 196]) : [10 + k * 16 + (h2(x >> 2, y >> 2, 2) - .5) * 4 | 0, 14 + k * 20 | 0, 34 + k * 30 | 0]; });
  return P.done(); }
const std = c => new THREE.MeshStandardMaterial({ color: c, roughness: .9 });
const BULBS = ['#ffe2a0', '#a8d8ff', '#b8f0b0', '#ffd27a', '#ffffff'];
// the cousin's telescope: a tripod, a cream tube on a pivot (elevation = tube.rotation.z), an eyepiece on top of the
// back end, a black dust cap on the front
function telescope() {
  const g = new THREE.Group(), legM = std('#5a5a66'), metal = new THREE.MeshStandardMaterial({ color: '#9aa0aa', roughness: .5, metalness: .3 });
  for (let i = 0; i < 3; i++) { const a = i * Math.PI * 2 / 3 + .4, l = box(.024, .44, .024, legM); l.position.set(Math.cos(a) * .09, 0, Math.sin(a) * .09); l.rotation.set(Math.sin(a) * .22, 0, -Math.cos(a) * .22); g.add(l); }
  const head = box(.07, .05, .07, legM); head.position.y = .4; g.add(head);
  const tube = new THREE.Group(); tube.position.y = .45; g.add(tube);
  const body = new THREE.Mesh(new THREE.CylinderGeometry(.042, .042, .46, 14).rotateZ(Math.PI / 2), new THREE.MeshStandardMaterial({ color: '#e6dcc6', roughness: .6 })); body.position.x = .04; tube.add(body);
  const dew = new THREE.Mesh(new THREE.CylinderGeometry(.05, .05, .1, 14).rotateZ(Math.PI / 2), std('#20242c')); dew.position.x = .3; tube.add(dew);
  const ring = new THREE.Mesh(new THREE.CylinderGeometry(.046, .046, .02, 14).rotateZ(Math.PI / 2), metal); ring.position.x = -.12; tube.add(ring);
  const ep = new THREE.Mesh(new THREE.CylinderGeometry(.016, .016, .07, 10), legM); ep.position.set(-.17, .05, 0); tube.add(ep);
  const fnd = new THREE.Mesh(new THREE.CylinderGeometry(.012, .012, .12, 8).rotateZ(Math.PI / 2), std('#20242c')); fnd.position.set(.02, .06, 0); tube.add(fnd);
  const cap = new THREE.Mesh(new THREE.CylinderGeometry(.052, .052, .02, 14).rotateZ(Math.PI / 2), std('#0c0c10')); cap.position.x = .355; tube.add(cap);
  const lens = new THREE.Mesh(new THREE.CircleGeometry(.04, 14), new THREE.MeshBasicMaterial({ color: '#7fa8d8' })); lens.rotation.y = Math.PI / 2; lens.position.x = .351; tube.add(lens);
  return { g, tube, cap, lens };
}
function pine(g, x, z, s) {
  const tr = new THREE.Group(); tr.position.set(x, 0, z); tr.scale.setScalar(s); g.add(tr);
  for (const [r, h, y] of [[.42, .55, .15], [.33, .5, .5], [.23, .45, .82], [.13, .34, 1.1]]) {
    const c = new THREE.Mesh(new THREE.ConeGeometry(r, h, 9), std('#132a20')); c.position.set(0, y + h / 2, 0); tr.add(c);
    const sn = new THREE.Mesh(new THREE.ConeGeometry(r * .62, h * .42, 9), std('#dfe8f4')); sn.position.set(0, y + h * .8, 0); tr.add(sn);
  }
  const trunk = box(.07, .18, .07, std('#2e2016')); tr.add(trunk);
}

export function build() {
  const scene = new THREE.Scene(); scene.background = new THREE.Color('#070912');
  for (let i = 0; i < 40; i++) { const s = glow('#dfe8ff', .05 + h2(i, 3, 1) * .05, 1.2); s.position.set(-6 + h2(i, 1, 1) * 12, -1 + h2(i, 2, 1) * 8, -6); scene.add(s); }
  const found = box(3.6, 1.8, 2.6, mat(stoneTex())); found.position.set(0, -2.05, -1.1); scene.add(found);
  const slabM = new THREE.MeshStandardMaterial({ color: '#241c18', roughness: .9 }), trimM = new THREE.MeshBasicMaterial({ color: '#d8c28e' });
  for (const y of [-.25, 2.0, 4.25]) { const s = box(3.5, .25, 2.5, slabM); s.position.set(0, y, -1.1); scene.add(s); const tr = box(3.5, .025, .02, trimM); tr.position.set(0, y + .11, .16); scene.add(tr); }
  const sofaT = new THREE.MeshStandardMaterial({ map: texOf(sofaTex()), roughness: .95 }), photoT = texOf(photoTex());
  const skyM = new THREE.MeshBasicMaterial({ map: texOf(skyTex()) });
  const floors = FY.map((y0, f) => {
    const g = new THREE.Group(); g.position.y = y0; scene.add(g);
    // —— the living room ——
    const room = new THREE.Group(); g.add(room);
    const wood = mesh(new THREE.BoxGeometry(3.2, .02, 2.25).translate(0, .01, -1.1), mat(woodPlanks(96, 64, { pw: 6, len: 48, seed: 3 + f, cols: ['#1a120e', '#2c1e16', '#43301f', '#5a4128', '#6e5032'] }))); room.add(wood);
    const rug = new THREE.Mesh(new THREE.PlaneGeometry(1.7, .9), mat(rugTex())); rug.rotation.x = -Math.PI / 2; rug.position.set(.05, .025, -.95); room.add(rug);
    const wM = mat(wallpaperTex(2 + f));
    const back = box(3.2, 2.0, .1, wM); back.position.set(0, 0, -2.25); room.add(back);
    for (const x of [-1.65, 1.65]) { const sw = box(.1, 2.0, 2.4, wM); sw.position.set(x, 0, -1.1); room.add(sw); }
    // the night window on the right: snow and the Moon behind the glass
    const WX = .78;
    const win = new THREE.Mesh(new THREE.PlaneGeometry(.78, .56), new THREE.MeshBasicMaterial({ color: '#141c40' })); win.position.set(WX, 1.34, -2.19); room.add(win);
    const rmoon = glow('#f4ecd0', .16, 1.6); rmoon.position.set(WX + .2, 1.5, -2.188); room.add(rmoon);
    const rmoonD = new THREE.Mesh(new THREE.CircleGeometry(.045, 16), new THREE.MeshBasicMaterial({ color: '#f6f0dc' })); rmoonD.position.set(WX + .2, 1.5, -2.187); room.add(rmoonD);
    const frM = new THREE.MeshStandardMaterial({ color: '#e8dcc4', roughness: .9 });
    for (const [w, h, x, y] of [[.86, .05, 0, 1.63], [.86, .05, 0, 1.05], [.05, .62, -.41, 1.34], [.05, .62, .41, 1.34], [.03, .56, 0, 1.34], [.78, .03, 0, 1.34]]) { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, .05), frM); b.position.set(WX + x, y, -2.17); room.add(b); }
    const sill = box(.92, .04, .1, frM); sill.position.set(WX, 1.0, -2.14); room.add(sill);
    const snow = []; for (let i = 0; i < 14; i++) { const s = glow('#ffffff', .03 + h2(i, 5, f) * .02, 1.0); room.add(s); snow.push(s); }
    const pf = box(.42, .32, .03, std('#2a2018')); pf.position.set(-.15, 1.2, -2.19); room.add(pf);
    const pic = new THREE.Mesh(new THREE.PlaneGeometry(.36, .26), new THREE.MeshStandardMaterial({ map: photoT, roughness: .9 })); pic.position.set(-.15, 1.36, -2.17); room.add(pic);
    const seat = box(1.35, .38, .62, sofaT); seat.position.set(-.15, 0, -1.4); room.add(seat);
    const sback = box(1.35, .5, .18, sofaT); sback.position.set(-.15, .38, -1.72); room.add(sback);
    for (const x of [-.82, .52]) { const arm = box(.14, .22, .62, sofaT); arm.position.set(x, .38, -1.4); room.add(arm); }
    const cush = box(.3, .24, .1, std('#3e8494')); cush.position.set(-.66, .4, -1.6); cush.rotation.z = .18; room.add(cush);
    const blanket = box(.36, .04, .5, std('#40507a')); blanket.position.set(.28, .38, -1.36); room.add(blanket);
    const pole = box(.04, 1.4, .04, std('#2a2420')); pole.position.set(1.36, 0, -1.5); room.add(pole);
    const shadeM = new THREE.MeshStandardMaterial({ color: '#e8d4a8', roughness: .9, side: THREE.DoubleSide, emissive: '#ffcf8a', emissiveIntensity: .6 });
    const shade = new THREE.Mesh(new THREE.CylinderGeometry(.12, .2, .22, 12, 1, true), shadeM); shade.position.set(1.36, 1.48, -1.5); room.add(shade);
    const flG = glow('#ffcf8a', .6, 1.0); flG.position.set(1.36, 1.42, -1.45); room.add(flG);
    const tree = new THREE.Group(); room.add(tree); tree.position.set(-1.2, 0, -1.95);
    for (const [r, h, y] of [[.38, .5, .2], [.3, .45, .5], [.21, .4, .78], [.12, .3, 1.02]]) { const c = new THREE.Mesh(new THREE.ConeGeometry(r, h, 10), std('#1c3a2a')); c.position.set(0, y + h / 2, 0); tree.add(c); }
    const trunk = box(.06, .22, .06, std('#3a2818')); tree.add(trunk);
    const treeLights = [];
    for (let i = 0; i < 14; i++) { const k = i / 13, y = .3 + k * .95, r = .34 * (1 - k * .8), a = i * 2.2; const b = glow(BULBS[i % BULBS.length], .07, 1.2); b.position.set(Math.sin(a) * r, y, Math.abs(Math.cos(a)) * r * .6 + .04); tree.add(b); treeLights.push(b); }
    const tstar = glow('#ffe6a0', .18, 1.6); tstar.position.set(0, 1.36, .05); tree.add(tstar); treeLights.push(tstar);
    const lampL = new THREE.PointLight('#ffcf8a', 1.1, 2.6, 1.4); lampL.position.set(1.25, 1.35, -1.1); room.add(lampL);
    const treeL = new THREE.PointLight('#ffe2b0', .6, 1.8, 1.5); treeL.position.set(-1.1, .8, -1.6); room.add(treeL);
    const moonR = new THREE.PointLight('#9ab4ff', 0, 2.4, 1.4); moonR.position.set(WX, 1.2, -1.7); room.add(moonR);
    // his phone, left on the sofa downstairs (locked)
    const phone = new THREE.Mesh(new THREE.BoxGeometry(.05, .012, .09), new THREE.MeshStandardMaterial({ color: '#101018', roughness: .4, emissive: '#3a4a70', emissiveIntensity: .5 })); phone.position.set(-.5, .385, -1.25); phone.rotation.y = .4; room.add(phone);
    // —— the garden (downstairs, that night) ——
    const garden = new THREE.Group(); g.add(garden);
    const ground = mesh(new THREE.BoxGeometry(3.2, .03, 2.25).translate(0, .015, -1.1), mat(snowTex(7 + f))); garden.add(ground);
    const sky = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 2.0), skyM); sky.position.set(0, 1.0, -2.22); garden.add(sky);
    const moon = new THREE.Mesh(new THREE.CircleGeometry(.11, 24), new THREE.MeshBasicMaterial({ color: '#f6f0dc' })); moon.position.set(1.0, 1.58, -2.2); garden.add(moon);
    const moonG = glow('#e8eeff', .55, 1.0); moonG.position.set(1.0, 1.58, -2.21); garden.add(moonG);
    const saturnDot = glow('#ffe6b0', .07, 1.6); saturnDot.position.set(-.35, 1.78, -2.2); garden.add(saturnDot);
    const fenceM = std('#3a2c22'), snowM = std('#dfe8f4');
    for (let i = 0; i < 13; i++) { const x = -1.5 + i * .25; const p = box(.05, .42, .04, fenceM); p.position.set(x, 0, -1.98); garden.add(p); const c = box(.06, .03, .05, snowM); c.position.set(x, .42, -1.98); garden.add(c); }
    for (const y of [.14, .32]) { const r = box(3.1, .035, .025, fenceM); r.position.set(0, y, -1.96); garden.add(r); }
    const rs = box(3.1, .02, .03, snowM); rs.position.set(0, .345, -1.96); garden.add(rs);
    pine(garden, -1.3, -1.6, .95); pine(garden, 1.32, -1.75, .8);
    const gsnow = []; for (let i = 0; i < 22; i++) { const s = glow('#ffffff', .025 + h2(i, 9, f) * .02, 1.0); garden.add(s); gsnow.push(s); }
    const moonL = new THREE.PointLight('#a8c0ff', 2.2, 4.0, 1.2); moonL.position.set(.9, 1.9, -.4); garden.add(moonL);
    const houseL = new THREE.PointLight('#ffcf8a', .9, 2.4, 1.4); houseL.position.set(-1.45, .9, -.5); garden.add(houseL);
    // lights: a warm fill in front of the characters (on the faces)
    const lightF = new THREE.PointLight('#fff0dc', 2.6, 3.6, 1.3); lightF.position.set(-.05, 1.4, -.4); g.add(lightF);
    const tel = telescope(); g.add(tel.g);
    // —— him, his cousin, his aunt and uncle ——
    const hero = makePerson({ top: 'red', bottom: 'grey', hair: 'hairDark', shoe: 'sneaker', buds: f === 0 }, {
      phone: { pose: 'phone' }, pblink: { pose: 'phone', blink: 1 }, ptalk: { pose: 'phone', mouth: 1 }, sit: { pose: 'sit' }, ssmile: { pose: 'sit', smile: 1 },
      clapS: { pose: 'sitclap', smile: 1 }, clapS2: { pose: 'sitclap', step: 1, smile: 1 }, stand: { pose: 'stand' }, standS: { pose: 'stand', smile: 1 },
      point: { pose: 'push', smile: 1 }, ...Object.fromEntries(Object.entries(WALK).map(([k, v]) => [k, { ...v }])),
    });
    const kid = makePerson({ top: 'green', bottom: 'jean', hair: 'hairBrown', small: 6, shoe: 'sneaker' }, {
      ask: { pose: 'talk', mouth: 1 }, ask2: { pose: 'talk' }, stand: { pose: 'stand' }, standS: { pose: 'stand', smile: 1 }, sad: { pose: 'stand', blink: 1, bob: 1 },
      sit: { pose: 'sit' }, sitb: { pose: 'sit', blink: 1 }, sleep: { pose: 'sit', blink: 1, bob: 1 }, point: { pose: 'push', mouth: 1, smile: 1 }, point2: { pose: 'push', smile: 1 },
      show: { pose: 'talk', mouth: 1, smile: 1 }, show2: { pose: 'talk', smile: 1 }, ...Object.fromEntries(Object.entries(WALK).map(([k, v]) => [k, { ...v }])),
    });
    kid.root.scale.setScalar(KID);
    const aunt = makePerson({ top: 'teal', bottom: 'jean', hair: 'hairBrown', hairStyle: 'long', shoe: 'shoe' }, { sit: { pose: 'sit' }, sitS: { pose: 'sit', smile: 1 }, clap: { pose: 'sitclap', smile: 1 }, clap2: { pose: 'sitclap', step: 1, smile: 1 } });
    const uncle = makePerson({ top: 'navy', bottom: 'grey', hair: 'hairDark', beard: 1, shoe: 'shoe' }, { stand: { pose: 'stand' }, standS: { pose: 'stand', smile: 1 }, clap: { pose: 'clap', smile: 1 }, clap2: { pose: 'clap', step: 1, smile: 1 } });
    for (const P of [hero, aunt, uncle]) { P.shadow.visible = false; g.add(P.root); }
    g.add(kid.root);
    for (const P of [hero, kid]) { P.mesh.material.transparent = true; }
    const phoneL = new THREE.PointLight('#8fc0ff', 1.0, 1.4, 2); g.add(phoneL);
    return { g, room, garden, snow, gsnow, treeLights, treeL, lampL, flG, shadeM, moonR, phone, lightF, tel, hero, kid, aunt, uncle, phoneL };
  });
  scene.add(new THREE.HemisphereLight('#7080b0', '#1c1418', 1.3));
  const fill = new THREE.PointLight('#c0c8e8', 3.0, 20, 1.2); fill.position.set(0, 2.3, 5); scene.add(fill);
  const _v = new THREE.Vector3(), alt = (t, r, k = 0) => Math.floor(t * r + k) % 2;
  const HERO0 = [-.45, .02, -1.2], HEROT = [-.02, .02, -.95], KID0 = [.42, .02, -.92], KIDS = [.27, .2, -1.3];
  const TELR = [1.04, .02, -1.55], TELG = [.42, .02, -1.12], KIDG = [.12, .02, -1.0], HEROG = [-.36, .02, -1.2];
  const AUNT = [.08, .02, -1.2], UNCLE = [1.12, .02, -1.05], KID2 = [.66, .02, -.8], EXIT = 1.5;

  function update(t, shot, cam, post, renderer) {
    const u = eio(seg(t, 0, T.end)); cam.position.set(0, 2.17, lerp(13.2, 12.9, u)); cam.lookAt(0, 2.17, -1); cam.fov = 24.0; cam.updateProjectionMatrix();
    const ph = t >= T.verdict ? 2 : t >= T.show ? 1 : 0;
    floors.forEach((F, f) => {
      const up = f === 0, H = F.hero, K = F.kid, out = !up && ph === 1;
      F.room.visible = !out; F.garden.visible = out;
      // lights: downstairs the lamp goes off before they go out; upstairs the late night is dark, the tree goes off later
      const lampOn = ph === 2 || (ph === 0 && (up || t < T.dark));
      const lk = ph === 0 && !up ? 1 - ss(seg(t, T.dark, T.dark + .15)) : lampOn ? 1 : 0;
      F.lampL.intensity = 1.1 * lk; F.flG.material.opacity = lk; F.shadeM.emissiveIntensity = .6 * lk;
      const treeK = up && ph === 1 ? 1 - ss(seg(t, T.treeOff, T.treeOff + .12)) : 1;
      F.treeLights.forEach((b, i) => b.material.opacity = treeK * (.75 + .25 * Math.sin(t * 2.4 + i * 1.7)));
      F.treeL.intensity = .6 * treeK;
      F.moonR.intensity = (1 - lk) * 1.4;
      F.lightF.intensity = out ? 1.2 : lk > .5 ? 2.6 : 1.5; F.lightF.position.set(out ? -.1 : -.05, 1.4, -.4);
      F.snow.forEach((s, i) => { const k = (t * (.1 + hash(i * 3.1 + f) * .06) + hash(i * 7.7 + f)) % 1; s.position.set(.42 + hash(i * 1.3 + f) * .72 + Math.sin(t * .8 + i) * .02, 1.6 - k * .52, -2.18); s.material.opacity = .85; });
      F.gsnow.forEach((s, i) => { const k = (t * (.08 + hash(i * 2.3 + f) * .05) + hash(i * 5.1 + f)) % 1; s.position.set(-1.5 + hash(i * 1.7 + f) * 3.0 + Math.sin(t * .7 + i) * .03, 1.9 - k * 1.85, -2.0 + hash(i * 4.4) * 1.6); s.material.opacity = .8; });
      F.phone.visible = !up && ph === 0 && t >= T.out;
      // him
      let hp = HERO0, hf = t % 2.9 < .1 ? 'pblink' : 'phone', hflip = false, hop = 1;
      if (up) { if (ph === 0 && t >= 4.5 && t < 7.2) hf = alt(t, 4) ? 'ptalk' : 'phone'; }
      else if (ph === 0 && t >= T.lock) {
        if (t < T.stand) hf = 'sit';
        else if (t < T.walk) hf = 'standS';
        else if (t < T.walkEnd) { const k = seg(t, T.walk, T.walkEnd); hp = [lerp(HERO0[0], HEROT[0], k), .02, lerp(HERO0[2], HEROT[2], k)]; hf = 'w' + (Math.floor(t * 8) % 4); }
        else if (t < T.out) { hp = HEROT; hf = t >= T.dark - .15 && t < T.dark + .3 ? 'point' : 'standS'; }
        else { const k = seg(t, T.out, T.outEnd); hp = [lerp(HEROT[0], EXIT + .2, k), .02, HEROT[2]]; hf = 'w' + (Math.floor(t * 8) % 4); hop = 1 - ss(seg(hp[0], EXIT - .15, EXIT + .1)); }
      } else if (out) { hp = HEROG; hf = t >= T.wow && t < T.bubOut ? 'point' : 'standS'; }
      else if (!up && ph === 2) hf = t >= T.verdict + .3 ? (alt(t, 5) ? 'clapS2' : 'clapS') : 'ssmile';
      H.root.position.set(...hp); H.frame(hf); H.face(cam, hflip); H.mesh.material.opacity = hop; H.root.visible = hop > .01;
      // his cousin
      let kp = KID0, kf = alt(t, 4) ? 'ask' : 'ask2', kflip = true, kop = 1, tilt = 0;
      if (ph === 0 && t >= 3.2) {
        if (up) {
          if (t < T.wait) kf = t % 1.9 < .1 ? 'sad' : 'stand';
          else if (t < T.sit) { const k = seg(t, T.wait, T.sit); kp = [lerp(KID0[0], KIDS[0], k), lerp(.02, KIDS[1], ss(seg(k, .7, 1))), lerp(KID0[2], KIDS[2], k)]; kf = 'w' + (Math.floor(t * 8) % 4); }
          else { kp = KIDS; kf = t < T.sleep ? (t % 1.3 < .12 ? 'sitb' : 'sit') : 'sleep'; tilt = ss(seg(t, T.sleep - .2, T.sleep + .5)) * -.32; }
        } else {
          if (t < T.out) kf = t >= T.cap && t < T.cap + .4 ? 'point2' : 'standS';
          else { const k = seg(t, T.out, T.outEnd); kp = [lerp(KID0[0], EXIT + .35, k), .02, KID0[2]]; kf = 'w' + (Math.floor(t * 8 + 2) % 4); kflip = false; kop = 1 - ss(seg(kp[0], EXIT - .15, EXIT + .1)); }
        }
      } else if (ph === 1) {
        if (up) { kp = KIDS; kf = 'sleep'; tilt = -.32; }
        else { kp = KIDG; kflip = false; kf = t < T.look ? 'standS' : t >= T.wow && t < T.bubOut ? (alt(t, 3) ? 'point' : 'point2') : t >= T.bubOut ? 'standS' : 'stand'; }
      } else if (ph === 2) {
        kp = KID2;
        if (up) kf = t % 1.7 < .12 ? 'sad' : 'stand';
        else kf = t >= 13.9 && t < 16.97 ? (alt(t, 3.5) ? 'show' : 'show2') : 'standS';
      }
      K.root.position.set(...kp); K.root.rotation.set(0, 0, 0); K.frame(kf); K.face(cam, kflip); K.root.rotateZ(tilt); K.mesh.material.opacity = kop; K.root.visible = kop > .01;
      // his aunt and uncle, on Christmas Eve
      for (const [P, pos, k] of [[F.aunt, AUNT, 0], [F.uncle, UNCLE, 1]]) {
        P.root.visible = ph === 2; if (ph !== 2) continue;
        let pf = k ? 'stand' : 'sit';
        if (!up && t >= T.verdict + .3) pf = k ? (alt(t, 5, .5) ? 'clap2' : 'clap') : (alt(t, 5) ? 'clap2' : 'clap');
        else if (up) pf = k ? (t % 2.3 < .1 ? 'stand' : 'standS') : 'sitS';
        P.root.position.set(...pos); P.frame(pf); P.face(cam, k === 1);
      }
      // the telescope: by the window (cap on), downstairs carried out, in the garden pointed at the Moon, then higher
      const TL = F.tel;
      TL.g.visible = true; TL.g.rotation.set(0, 0, 0); TL.g.position.set(...TELR); TL.g.rotation.y = Math.PI; TL.tube.rotation.z = .72;
      let capOn = up || (ph === 0 && t < T.cap + .15);
      if (!up && ph === 0 && t >= T.out) { const k = seg(t, T.out, T.outEnd), x = lerp(TELR[0], EXIT + .55, k); TL.g.position.set(x, .06, TELR[2] + .35 * ss(seg(k, 0, .3))); TL.g.visible = x < EXIT + .05; }
      if (out) { TL.g.position.set(...TELG); TL.g.rotation.y = 0; TL.tube.rotation.z = lerp(.62, .98, eio(seg(t, T.swing, T.saturn))); capOn = false; }
      TL.cap.visible = capOn; TL.lens.visible = !capOn;
      const plit = ['phone', 'pblink', 'ptalk'].includes(hf);
      F.phoneL.intensity = plit ? .7 : 0; if (plit) F.phoneL.position.copy(H.local(25, 18)).add(_v.set(.2, .05, .2));
    });
    post.dof.focus = cam.position.distanceTo(_v.set(0, 2.1, -1.0)); post.dof.aper = 2; post.dof.maxCoc = 3;
    renderer.toneMappingExposure = 1.25; post.bloom.strength = .3; post.bloom.threshold = .88;
  }
  return { scene, update };
}
