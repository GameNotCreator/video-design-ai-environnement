// "Le meilleur ami de papi": the cut-away house, two identical floors, Papi's living room. The sofa on the right under
// the window, a low coffee table with his laptop, his armchair, a bookshelf and a wall clock, the floor lamp in the corner.
// Phase 0, the evening: Papi holds out an old class photo. Upstairs his grandson scrolls ("Plus tard, papi."): Papi leaves
// the photo on the coffee table and sits alone in his armchair. Downstairs he locks his phone, opens the laptop, Papi sits
// beside him and they search together until they find the number.
// Phase 1, one week later. Upstairs the same room by day: Papi in his armchair with the photo, the grandson scrolling.
// Downstairs the station platform: the train comes in, Michel steps out holding the same photo, the two old friends hug.
import * as THREE from 'three';
import { PX, ramp, h2, fbm, glow, woodPlanks, texOf } from './px.js';
import { mat, mesh, box } from './kit.js';
import { makePerson, walkFrame, WALK } from './people.js';
import { T, phaseAt } from './story.js';
import { seg, eio, eo, lerp } from '/core/lib.js';

const FY = [2.25, 0];   // floor heights: [upstairs, downstairs]
function stoneTex() { const P = new PX(64, 32), R = ramp(['#1a1816', '#2a2622', '#3a342e', '#4a433a'], .45); P.fill((x, y) => { const row = y >> 3, off = (row % 2) * 6, edge = (y % 8 === 0) || ((x + off) % 12 === 0); return R(edge ? .15 : .5 + (h2(x >> 2, y >> 2, 3) - .5) * .4, x, y); }); return P.done(); }
// an old-fashioned wallpaper: warm ochre with a small repeating motif
function wallpaperTex(s) { const P = new PX(64, 64), R = ramp(['#4a3e2c', '#5a4c36', '#6a5a40', '#7a6a4c'], .45); P.fill((x, y) => { const m = ((x + (y >> 4) * 8) % 16 === 8) && (y % 16 === 8); const f = (x % 16 === 0); return m ? [150, 128, 88] : f ? [108, 94, 68] : R(.55 + (fbm(x * .2, y * .2, s) - .5) * .15 + (h2(x, y, s) - .5) * .08, x, y); }); return P.done(); }
function sofaTex() { const P = new PX(32, 16), R = ramp(['#4a3a2e', '#5e4a3a', '#745c48', '#8a6e56'], .45); P.fill((x, y) => R(.5 + (h2(x, y, 5) - .5) * .25 - (x % 8 === 0 ? .2 : 0), x, y)); return P.done(); }
function velvetTex() { const P = new PX(32, 16), R = ramp(['#1e3028', '#2a4236', '#365444', '#446652'], .45); P.fill((x, y) => R(.5 + (h2(x, y, 8) - .5) * .25 - (y % 6 === 0 ? .15 : 0), x, y)); return P.done(); }
function concreteTex() { const P = new PX(64, 32), R = ramp(['#5e5a54', '#6e6a62', '#7e7a72', '#8e8a80'], .45); P.fill((x, y) => R(.5 + (h2(x >> 1, y >> 1, 4) - .5) * .3 - ((x % 16 === 0) ? .2 : 0), x, y)); return P.done(); }
function booksTex() { const P = new PX(24, 32), C = [[120, 52, 40], [52, 70, 108], [70, 96, 64], [150, 120, 70], [96, 70, 100], [140, 130, 110]];
  P.fill((x, y) => { const sh = y >> 3, iy = y % 8; if (iy === 7) return [52, 36, 24]; const bx = Math.floor((x + sh * 3) / 3), c = C[Math.floor(h2(bx, sh, 2) * 6)], top = iy < Math.floor(h2(bx, sh, 5) * 3); return top ? [40, 28, 20] : c.map(v => v - (x % 3 === 0 ? 14 : 0)); }); return P.done(); }
// through the window: the evening sky over the town, or the pale day a week later
function windowTex(day) { const P = new PX(24, 20); P.fill((x, y) => { const k = y / 20; let c = day ? [150 + k * 40, 190 + k * 30, 232] : [18 + k * 14, 24 + k * 16, 54 + k * 18];
  const roof = 13 - Math.round(h2(x >> 2, 1, 5) * 4); if (y > roof) c = day ? [120, 128, 150] : [16, 18, 30];
  if (!day && y > roof + 2 && h2(x >> 1, y >> 1, 7) > .8) c = [220, 180, 110]; return c; }); return P.done(); }
// the class photo, 1965: sepia, a white border, three rows of children, the teacher on the right
function photoTex() { const P = new PX(16, 12); P.fill((x, y) => (x === 0 || x === 15 || y === 0 || y === 11) ? [236, 228, 210] : [150 + y * 3, 124 + y * 3, 92 + y * 2]);
  for (const [r, y] of [[0, 3], [1, 6], [2, 9]]) for (let x = 2 + (r % 2); x < 13; x += 2) { P.set(x, y, [70, 52, 36]); P.set(x, y + 1, [104, 80, 56]); }
  P.set(13, 4, [60, 44, 30]); P.set(13, 5, [60, 44, 30]); P.set(13, 6, [60, 44, 30]); return P.done(); }
const paperM = canvas => new THREE.MeshBasicMaterial({ map: texOf(canvas), color: '#ddd6c8', transparent: true, side: THREE.DoubleSide });

export function build() {
  const scene = new THREE.Scene(); scene.background = new THREE.Color('#070912');
  for (let i = 0; i < 40; i++) { const s = glow('#dfe8ff', .05 + h2(i, 3, 1) * .05, 1.2); s.position.set(-6 + h2(i, 1, 1) * 12, -1 + h2(i, 2, 1) * 8, -6); scene.add(s); }
  const stone = mat(stoneTex()); const found = box(3.6, 1.8, 2.6, stone); found.position.set(0, -2.05, -1.1); scene.add(found);
  const slabM = new THREE.MeshStandardMaterial({ color: '#241c18', roughness: .9 }), trimM = new THREE.MeshBasicMaterial({ color: '#d8c28e' });
  for (const y of [-.25, 2.0, 4.25]) { const s = box(3.5, .25, 2.5, slabM); s.position.set(0, y, -1.1); scene.add(s); const tr = box(3.5, .025, .02, trimM); tr.position.set(0, y + .11, .16); scene.add(tr); }
  const sofaM = mat(sofaTex()), velM = mat(velvetTex()), photoC = photoTex();
  const winDay = texOf(windowTex(true)), winNight = texOf(windowTex(false));
  const floors = FY.map((y0, f) => {
    const g = new THREE.Group(); g.position.y = y0; scene.add(g);
    // —— the living room ——
    const rm = new THREE.Group(); g.add(rm);
    const wood = mesh(new THREE.BoxGeometry(3.2, .02, 2.25).translate(0, .01, -1.1), mat(woodPlanks(96, 64, { pw: 6, len: 48, seed: 3 + f, cols: ['#1a120e', '#2c1e16', '#43301f', '#5a4128', '#6e5032'] }))); rm.add(wood);
    const rug = box(1.5, .006, .8, new THREE.MeshStandardMaterial({ color: '#5a2e2a', roughness: 1 })); rug.position.set(.2, .02, -1.15); rm.add(rug);
    const rugB = box(1.38, .007, .68, new THREE.MeshStandardMaterial({ color: '#7a5a3a', roughness: 1 })); rugB.position.set(.2, .02, -1.15); rm.add(rugB);
    const wM = mat(wallpaperTex(2 + f));
    const back = box(3.2, 2.0, .1, wM); back.position.set(0, 0, -2.25); rm.add(back);
    for (const x of [-1.65, 1.65]) { const sw = box(.1, 2.0, 2.4, wM); sw.position.set(x, 0, -1.1); rm.add(sw); }
    const frM = new THREE.MeshStandardMaterial({ color: '#2a2018', roughness: .9 });
    const winM = new THREE.MeshBasicMaterial({ map: winNight, color: '#c8c8c8' });
    const win = new THREE.Mesh(new THREE.PlaneGeometry(.6, .5), winM); win.position.set(.6, 1.42, -2.19); rm.add(win);
    for (const [w, h, x, y] of [[.68, .05, .6, 1.67], [.68, .05, .6, 1.17], [.05, .55, .28, 1.42], [.05, .55, .92, 1.42], [.6, .03, .6, 1.42]]) { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, .05), frM); b.position.set(x, y, -2.18); rm.add(b); }
    const woodM = mat(woodPlanks(48, 48, { pw: 48, len: 96, seed: 6 + f, nails: false, cols: ['#1e140e', '#33231a', '#4a3424', '#5e4430'] }));
    // the bookshelf (back left), the wall clock, two framed pictures
    const shelf = box(.62, 1.35, .24, woodM); shelf.position.set(-1.18, 0, -2.06); rm.add(shelf);
    const books = new THREE.Mesh(new THREE.PlaneGeometry(.52, 1.1), new THREE.MeshStandardMaterial({ map: texOf(booksTex()), roughness: .9 })); books.position.set(-1.18, .68, -1.935); rm.add(books);
    const clockB = box(.2, .36, .06, woodM); clockB.position.set(-.35, 1.2, -2.17); rm.add(clockB);
    const clockF = new THREE.Mesh(new THREE.CircleGeometry(.075, 16), new THREE.MeshStandardMaterial({ color: '#efe6cc', roughness: .8 })); clockF.position.set(-.35, 1.47, -2.135); rm.add(clockF);
    const hand = box(.008, .06, .004, new THREE.MeshBasicMaterial({ color: '#1a1410' })); hand.position.set(-.35, 1.47, -2.13); rm.add(hand);
    const pend = box(.02, .14, .01, new THREE.MeshBasicMaterial({ color: '#c8a850' })); pend.position.set(-.35, 1.22, -2.13); rm.add(pend);
    for (const [x, y, w, h, c] of [[.1, 1.35, .22, .28, '#3a4a5a'], [1.32, 1.3, .18, .22, '#5a4a3a']]) {
      const fr = box(w, h, .03, new THREE.MeshStandardMaterial({ color: '#c8a858', roughness: .6 })); fr.position.set(x, y - h / 2, -2.18); rm.add(fr);
      const pic = new THREE.Mesh(new THREE.PlaneGeometry(w - .05, h - .05), new THREE.MeshStandardMaterial({ color: c, roughness: .9 })); pic.position.set(x, y, -2.16); rm.add(pic);
    }
    // his armchair (green velvet), the sofa on the right, the floor lamp in the corner
    const ach = new THREE.Group(); ach.position.set(-.3, 0, -1.72); rm.add(ach);
    const ab = box(.56, .36, .5, velM); ach.add(ab);
    const ac = box(.48, .06, .44, velM); ac.position.set(0, .36, .02); ach.add(ac);
    const aback = box(.56, .62, .13, velM); aback.position.set(0, .36, -.22); ach.add(aback);
    for (const x of [-.25, .25]) { const a = box(.08, .2, .5, velM); a.position.set(x, .36, 0); ach.add(a); }
    const base = box(1.2, .38, .55, sofaM); base.position.set(.62, 0, -1.65); rm.add(base);
    const cush = box(1.14, .06, .5, sofaM); cush.position.set(.62, .38, -1.62); rm.add(cush);
    const bk = box(1.2, .5, .14, sofaM); bk.position.set(.62, .38, -1.9); rm.add(bk);
    for (const x of [.02, 1.22]) { const a = box(.12, .22, .55, sofaM); a.position.set(x, .38, -1.65); rm.add(a); }
    const facedown = box(.08, .015, .15, new THREE.MeshStandardMaterial({ color: '#16161c', roughness: .4 })); facedown.position.set(1.12, .45, -1.55); facedown.visible = false; rm.add(facedown);
    const lampB = box(.04, 1.3, .04, new THREE.MeshStandardMaterial({ color: '#202028' })); lampB.position.set(1.45, 0, -1.9); rm.add(lampB);
    const lampG = glow('#ffc070', .32, 1.0); lampG.position.set(1.45, 1.38, -1.9); rm.add(lampG);
    // the coffee table and his laptop (the lid hinged on the side facing us, its screen towards the sofa)
    const table = box(.56, .2, .3, woodM); table.position.set(.62, 0, -1.0); rm.add(table);
    const silver = new THREE.MeshStandardMaterial({ color: '#9a9ca6', roughness: .4, metalness: .4 });
    const lapB = box(.26, .012, .17, silver); lapB.position.set(.66, .2, -1.04); rm.add(lapB);
    const lid = new THREE.Group(); lid.position.set(.66, .212, -.955); rm.add(lid);
    const lidM = box(.26, .17, .008, silver); lid.add(lidM);
    const scr = new THREE.Mesh(new THREE.PlaneGeometry(.23, .14), new THREE.MeshBasicMaterial({ color: '#cfe2ff' })); scr.position.set(0, .085, -.006); scr.rotation.y = Math.PI; lid.add(scr);
    // lights in front of the characters so the sprites are lit
    const lampL = new THREE.PointLight('#ffe2c0', 2.4, 3.4, 1.3); lampL.position.set(-.1, 1.4, -.45); rm.add(lampL);
    const sofaL = new THREE.PointLight('#ffe8cc', 1.4, 2.6, 1.4); sofaL.position.set(.8, 1.2, -.6); rm.add(sofaL);
    const dayL = new THREE.PointLight('#dce8ff', 0, 3.0, 1.4); dayL.position.set(.6, 1.4, -1.3); rm.add(dayL);
    const lapL = new THREE.PointLight('#c8d8ff', 0, 1.3, 2); lapL.position.set(.62, .55, -1.2); rm.add(lapL);
    // —— the station platform (downstairs, one week later): a tiled wall, the yellow edge, the clock, the train ——
    const sta = new THREE.Group(); sta.visible = false; g.add(sta);
    const plat = mesh(new THREE.BoxGeometry(3.2, .02, 1.5).translate(0, .01, -.75), mat(concreteTex())); sta.add(plat);
    const bed = box(3.2, .01, .75, new THREE.MeshStandardMaterial({ color: '#2a2622', roughness: 1 })); bed.position.set(0, -.02, -1.875); sta.add(bed);
    const sb = box(3.2, 2.0, .1, new THREE.MeshStandardMaterial({ color: '#8a8478', roughness: .95 })); sb.position.set(0, 0, -2.25); sta.add(sb);
    for (const x of [-1.65, 1.65]) { const sw = box(.1, 2.0, 2.4, new THREE.MeshStandardMaterial({ color: '#6a665e', roughness: .95 })); sw.position.set(x, 0, -1.1); sta.add(sw); }
    const edge = box(3.2, .03, .08, new THREE.MeshBasicMaterial({ color: '#e8c840' })); edge.position.set(0, .02, -1.46); sta.add(edge);
    const pole = box(.04, 1.5, .04, new THREE.MeshStandardMaterial({ color: '#2a2a30' })); pole.position.set(-1.35, 0, -1.3); sta.add(pole);
    const sclock = new THREE.Mesh(new THREE.CircleGeometry(.14, 20), new THREE.MeshStandardMaterial({ color: '#f0ece2', roughness: .8 })); sclock.position.set(-1.35, 1.6, -1.27); sta.add(sclock);
    const sh1 = box(.014, .1, .01, new THREE.MeshBasicMaterial({ color: '#222' })); sh1.position.set(-1.35, 1.6, -1.255); sh1.rotation.z = -Math.PI * 2 * (3 / 12); sta.add(sh1);
    const sign = box(.9, .2, .03, new THREE.MeshStandardMaterial({ color: '#2c3e6e', roughness: .6 })); sign.position.set(.2, 1.75, -2.18); sta.add(sign);
    const signT = box(.6, .04, .01, new THREE.MeshBasicMaterial({ color: '#e8ecf4' })); signT.position.set(.2, 1.84, -2.16); sta.add(signT);
    const train = new THREE.Group(); sta.add(train);
    const under = box(3.6, .12, .44, new THREE.MeshStandardMaterial({ color: '#16161a', roughness: .9 })); under.position.set(0, 0, -1.95); train.add(under);
    const body = box(3.6, 1.15, .5, new THREE.MeshStandardMaterial({ color: '#d8d4cc', roughness: .6 })); body.position.set(0, .12, -1.95); train.add(body);
    const stripe = box(3.6, .1, .01, new THREE.MeshBasicMaterial({ color: '#2a6a8a' })); stripe.position.set(0, .45, -1.69); train.add(stripe);
    for (let k = 0; k < 6; k++) { if (k === 3) continue; const w = new THREE.Mesh(new THREE.PlaneGeometry(.36, .3), new THREE.MeshBasicMaterial({ color: '#9cc4e0' })); w.position.set(-1.5 + k * .6, .95, -1.695); train.add(w); }
    const inside = new THREE.Mesh(new THREE.PlaneGeometry(.38, .95), new THREE.MeshStandardMaterial({ color: '#2a2e36', roughness: .9 })); inside.position.set(.6, .6, -1.694); train.add(inside);
    const door = new THREE.Mesh(new THREE.PlaneGeometry(.38, .95), new THREE.MeshStandardMaterial({ color: '#6a7a8a', roughness: .5 })); door.position.set(.6, .6, -1.692); train.add(door);
    const staL = new THREE.PointLight('#fff4e0', 0, 4.0, 1.2); staL.position.set(-.1, 1.7, -.35); g.add(staL);
    // the photo (his), Michel's copy, the glow when Michel holds his up
    const photo = new THREE.Mesh(new THREE.PlaneGeometry(.2, .15), paperM(photoC)); g.add(photo);
    const photo2 = new THREE.Mesh(new THREE.PlaneGeometry(.2, .15), paperM(photoC)); photo2.visible = false; g.add(photo2);
    const photoG = glow('#ffe08a', .2, 1.2); photoG.visible = false; g.add(photoG);
    // —— him, Papi, Michel ——
    const hero = makePerson({ top: 'red', bottom: 'grey', hair: 'hairDark', shoe: 'sneaker' }, {
      phone: { pose: 'phone' }, blink: { pose: 'phone', blink: 1 }, ptalk: { pose: 'phone', mouth: 1 },
      sit: { pose: 'sit', smile: 1 }, sitN: { pose: 'sit' }, talk: { pose: 'sittalk', mouth: 1, smile: 1 }, talk0: { pose: 'sittalk', smile: 1 },
      point: { pose: 'sitpoint', smile: 1 }, pointN: { pose: 'sitpoint' },
      stand: { pose: 'stand', smile: 1 }, ttalk: { pose: 'push', mouth: 1, smile: 1 }, tpoint: { pose: 'push', smile: 1 },
      clap: { pose: 'clap', smile: 1 }, clap2: { pose: 'clap', step: 1, bob: -1, smile: 1 },
    });
    const papi = makePerson({ skin: 'skinOld', hair: 'hairGrey', glasses: 1, top: 'beige', bottom: 'navy', shoe: 'shoe', hunch: 1 }, {
      hold: { pose: 'push', smile: 1 }, holdt: { pose: 'push', mouth: 1 }, hold0: { pose: 'push' },
      stand: { pose: 'stand' }, standS: { pose: 'stand', smile: 1 }, sit: { pose: 'sit' }, sitS: { pose: 'sit', smile: 1 }, sitt: { pose: 'sit', mouth: 1 },
      sad: { pose: 'sit', blink: 1 }, spoint: { pose: 'sitpoint', smile: 1 }, sclap: { pose: 'sitclap', smile: 1 }, sclap2: { pose: 'sitclap', step: 1, smile: 1 },
      hug: { pose: 'push', smile: 1, blink: 1 }, hugW: { pose: 'push', smile: 1, wink: 1 }, ...WALK,
    });
    const mic = makePerson({ skin: 'skinOld', hair: 'hairWhite', beard: 1, top: 'green', bottom: 'grey', shoe: 'shoe', hunch: 1 }, {
      stand: { pose: 'stand' }, standS: { pose: 'stand', smile: 1 }, hold: { pose: 'push', smile: 1 }, holdt: { pose: 'push', mouth: 1, smile: 1 },
      hug: { pose: 'push', smile: 1, blink: 1 }, ...WALK,
    });
    for (const P of [hero, papi, mic]) { P.shadow.visible = false; g.add(P.root); }
    const phoneL = new THREE.PointLight('#8fc0ff', 1.0, 1.4, 2); g.add(phoneL);
    return { g, rm, sta, train, door, winM, lampG, lampL, sofaL, dayL, lapL, staL, facedown, lid, scr, photo, photo2, photoG, hero, papi, mic, phoneL };
  });
  scene.add(new THREE.HemisphereLight('#7080b0', '#1c1418', 1.3));
  const fill = new THREE.PointLight('#c0c8e8', 3.0, 20, 1.2); fill.position.set(0, 2.3, 5); scene.add(fill);
  const _v = new THREE.Vector3(), alt = (t, r, k = 0) => Math.floor(t * r + k) % 2;
  // where everyone is: him on the sofa (right end); Papi in front of him, beside him, in his armchair; the platform
  const HS = [.95, 0, -1.55];
  const P0 = [-.02, 0, -1.2], PB = [.42, 0, -1.55], ARMF = [-.3, 0, -1.3], ARM = [-.3, 0, -1.6];
  const GP = [-1.0, 0, -1.0], PP = [-.55, 0, -1.08], DOOR = [.6, .12, -1.64], MP = [.62, 0, -1.15], HG1 = [-.08, 0, -1.12], HG2 = [.3, 0, -1.14];
  const path = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)];
  const TABLE = new THREE.Vector3(.44, .215, -1.0);
  // a photo in someone's hand: held up facing us, or lying on a lap / the table (tilted back)
  const place = (o, p, cam, lap = 0, s = 1) => { o.position.copy(p); o.quaternion.copy(cam.quaternion); if (lap) o.rotateX(-lap); o.scale.setScalar(s); };

  function update(t, shot, cam, post, renderer) {
    const u = eio(seg(t, 0, T.end)); cam.position.set(0, 2.17, lerp(13.2, 12.9, u)); cam.lookAt(0, 2.17, -1); cam.fov = 24.0; cam.updateProjectionMatrix();
    const ph = phaseAt(t), verdict = t >= T.verdict;
    floors.forEach((F, f) => {
      const up = f === 0, H = F.hero, P = F.papi, M = F.mic, atSta = ph === 1 && !up;
      F.rm.visible = !atSta; F.sta.visible = atSta; F.staL.intensity = atSta ? 3.0 : 0;
      F.winM.map = ph ? winDay : winNight; F.winM.color.set(ph ? '#e8e8e8' : '#c8c8c8');
      F.dayL.intensity = ph ? 1.2 : 0; F.lampG.material.opacity = ph ? .45 : 1; F.lampL.intensity = atSta ? 0 : ph ? 2.0 : 2.4; F.sofaL.intensity = atSta ? 0 : 1.4;
      F.facedown.visible = false; F.photo2.visible = false; F.photoG.visible = false; F.photo.visible = true; M.root.visible = false;
      F.lid.rotation.x = -Math.PI / 2; F.scr.visible = false; F.lapL.intensity = 0;
      let hp = HS, hf = t % 2.9 < .1 ? 'blink' : 'phone', hflip = false, hv = true, pp = P0, pf = 'hold', pflip = false;
      let sheet = 'hand';   // where his photo is: 'hand' (held out), 'lap', 'table', 'chest', 'none'
      let mp = MP, mf = 'stand', mflip = true;
      if (ph === 0) {
        if (t < T.capOut) pf = alt(t, 3) ? 'holdt' : 'hold0';
        if (up) {
          if (t >= T.rep && t < T.rep + 1.4 && alt(t, 3)) hf = 'ptalk';
          if (t >= T.capOut && t < T.turn) pf = 'hold0';
          if (t >= T.turn) {   // he gives up: the photo left on the coffee table, then his armchair
            sheet = 'table';
            if (t >= T.walk) {
              const k = seg(t, T.walk, T.chair); pflip = k < 1; pp = k < 1 ? path(P0, ARMF, eio(k)) : ARM;
              pf = k < 1 ? walkFrame(t) : (t < T.chair + .4 ? 'sit' : 'sad');
            } else pf = 'hold0';
          }
        } else {
          if (t >= T.lock) { hf = 'sitN'; F.facedown.visible = true; }
          // he opens the laptop; Papi sits beside him; they search together
          const op = eio(seg(t, T.open, T.open + .35)); F.lid.rotation.x = lerp(-Math.PI / 2, .28, op);
          if (t >= T.open) { hflip = t < T.open + .5; hf = t < T.open + .5 ? 'pointN' : 'sit'; F.scr.visible = op > .5; F.lapL.intensity = .6 * op; }
          if (t >= T.sit) {
            const k = eio(seg(t, T.sit, T.sit + .4)); pp = path(P0, PB, k); pf = k < 1 ? walkFrame(t) : 'spoint';
            if (t >= T.type) { hflip = true; hf = alt(t, 5) ? 'point' : 'pointN'; }
            if (t >= T.again3) { hflip = true; hf = t < T.repEnd ? (alt(t, 4) ? 'talk' : 'talk0') : 'sit'; pf = t < T.again3 + 1.6 ? (alt(t, 4) ? 'sclap2' : 'sclap') : 'sitS'; }
            sheet = k < 1 ? 'hand' : (t >= T.again3 + .1 ? 'lap' : 'hand');
          }
        }
      } else if (up) {
        // one week later, by day: Papi in his armchair with the photo; the grandson scrolling
        pp = ARM; sheet = 'lap';
        pf = (t >= T.um && t < T.um + 1.6) || (t >= T.verdict && t < T.verdict + 1.8) ? (alt(t, 3) ? 'sitt' : 'sit') : 'sad';
      } else {
        // the platform: the train comes in, Michel steps out with the same photo, they hug
        hp = GP; hf = 'stand'; hflip = false; pp = PP; pf = 'standS'; sheet = 'chest';
        F.train.position.x = lerp(3.8, 0, eio(seg(t, T.next, T.arrive)));
        const dk = eio(seg(t, T.door, T.door + .3)); F.door.position.x = .6 + dk * .38; F.door.visible = dk < 1;
        if (t >= T.um && t < T.umEnd) hf = alt(t, 3) ? 'ttalk' : 'tpoint';
        if (t >= T.out) {
          M.root.visible = true;
          const k = seg(t, T.out, T.out + .55); mp = path(DOOR, MP, eio(k)); mf = k < 1 ? walkFrame(t) : 'standS'; mflip = k >= 1;
          if (t >= T.read) { mf = verdict && t < T.verdict + 1.2 && alt(t, 3) ? 'holdt' : 'hold'; F.photo2.visible = true; pf = 'hold'; sheet = 'hand'; }
        }
        if (t >= T.meet) {   // they walk to each other
          const k = seg(t, T.meet, T.hug - .05);
          pp = path(PP, HG1, eio(k)); mp = path(MP, HG2, eio(k));
          if (k < 1) { pf = walkFrame(t); mf = walkFrame(t + .2); mflip = true; sheet = 'none'; F.photo2.visible = false; }
          else { pf = 'hug'; mf = 'hug'; mflip = true; sheet = 'none'; F.photo2.visible = false; }
        }
        if (t >= T.wink && t < T.wink + .7) pf = 'hugW';
        if (t >= T.spin) hf = alt(t, 4) ? 'clap2' : 'clap';
      }
      H.root.visible = hv; H.root.position.set(...hp); H.frame(hf); H.face(cam, hflip);
      P.root.position.set(...pp); P.frame(pf); P.face(cam, pflip);
      M.root.position.set(...mp); M.frame(mf); M.face(cam, mflip);
      // his photo
      const sitting = ['sit', 'sitS', 'sitt', 'sad', 'spoint', 'sclap', 'sclap2'].includes(pf);
      if (sheet === 'none') F.photo.visible = false;
      else if (sheet === 'table') {
        const k = eio(seg(t, T.turn, T.turn + .3)), h = P.local(29, 23).add(_v.set(.04, .02, .05));
        if (k < 1) place(F.photo, h.lerp(TABLE, k), cam, 1.25 * k); else place(F.photo, TABLE, cam, 1.25);
      } else if (sheet === 'lap' || (sheet === 'hand' && sitting && pf !== 'spoint')) { place(F.photo, P.local(24, 33).add(_v.set(.02, 0, .06)), cam, 1.0); }
      else if (sheet === 'chest' || pf.startsWith('w') || pf === 'stand' || pf === 'standS') { place(F.photo, P.local(21, 30).add(_v.set(0, 0, .05)), cam, 0, .85); }
      else place(F.photo, P.local(29, 23).add(_v.set(pflip ? -.04 : .04, .03, .05)), cam);
      if (F.photo2.visible) {
        place(F.photo2, M.local(29, 23).add(_v.set(mflip ? -.04 : .04, .03, .05)), cam);
        const pop = seg(t, T.read, T.read + .25) * (1 - seg(t, T.read + .7, T.read + 1.5));
        if (pop > 0) { F.photoG.visible = true; F.photoG.position.copy(F.photo2.position).add(_v.set(0, 0, .02)); F.photoG.material.opacity = pop; }
      }
      const lit = ['phone', 'blink', 'ptalk'].includes(hf);
      F.phoneL.intensity = lit ? 1.0 : 0; if (lit) F.phoneL.position.copy(H.local(25, 18)).add(_v.set(.2, .05, .2));
    });
    post.dof.focus = cam.position.distanceTo(_v.set(0, 2.1, -1.0)); post.dof.aper = 2; post.dof.maxCoc = 3;
    renderer.toneMappingExposure = 1.25; post.bloom.strength = .3; post.bloom.threshold = .88;
  }
  return { scene, update };
}
