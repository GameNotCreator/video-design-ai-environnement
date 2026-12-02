// "La fête surprise": the cut-away house, two identical floors, a student flat set for a surprise party on a Friday
// evening: bunting across the back wall, two balloons, the table laid in the middle with an empty cake stand, the sofa
// on the left (he scrolls there), the front door at the back right. His friend sets the table and asks him to fetch the
// cake. Upstairs he stays on the sofa; downstairs he locks his phone, goes out, comes back with the cake box and lights
// the candles. 8 p.m.: lights off, they hide behind the table, Julie opens the door. Upstairs the lights come on over an
// empty stand; downstairs she blows out the candles.
import * as THREE from 'three';
import { PX, ramp, hex, h2, fbm, texOf, glow, woodPlanks } from './px.js';
import { mat, mesh, box } from './kit.js';
import { makePerson, walkFrame, WALK } from './people.js';
import { T } from './story.js';
import { seg, ss, eio, lerp } from '/core/lib.js';

const FY = [2.25, 0];   // floor heights: [upstairs, downstairs]
function stoneTex() { const P = new PX(64, 32), R = ramp(['#1a1816', '#2a2622', '#3a342e', '#4a433a'], .45); P.fill((x, y) => { const row = y >> 3, off = (row % 2) * 6, edge = (y % 8 === 0) || ((x + off) % 12 === 0); return R(edge ? .15 : .5 + (h2(x >> 2, y >> 2, 3) - .5) * .4, x, y); }); return P.done(); }
function wallTex(s) { const P = new PX(64, 64), R = ramp(['#4a3a40', '#5a4850', '#6a5660', '#7a6470'], .45); P.fill((x, y) => R(.55 + (fbm(x * .2, y * .2, s) - .5) * .2 + (h2(x, y, s) - .5) * .06 + ((x >> 3) % 2 ? .04 : 0), x, y)); return P.done(); }
function doorTex(s) { const P = new PX(16, 32), R = ramp(['#2a1a10', '#3e2818', '#543822', '#6a482c'], .45); P.fill((x, y) => { const panel = (x > 2 && x < 13) && ((y > 3 && y < 14) || (y > 17 && y < 29)), edge = panel && (x === 3 || x === 12 || y === 4 || y === 13 || y === 18 || y === 28); return R(edge ? .2 : panel ? .65 : .45 + (h2(x, y, s) - .5) * .1, x, y); }); P.set(2, 16, [210, 180, 100]); P.set(2, 17, [210, 180, 100]); return P.done(); }
function sofaTex() { const P = new PX(32, 16), R = ramp(['#1e2a3a', '#2a3a50', '#3a4c66', '#4a5e7a'], .45); P.fill((x, y) => R(.5 + (h2(x, y, 5) - .5) * .25 - (x % 8 === 0 ? .2 : 0), x, y)); return P.done(); }
function clothTex() { const P = new PX(40, 24), R = ramp(['#8a8478', '#b0a898', '#cfc6b4', '#e6dece'], .45); P.fill((x, y) => R(.62 + (((x >> 2) + (y >> 2)) % 2) * .1 + (h2(x, y, 3) - .5) * .1, x, y)); return P.done(); }
function stripeTex(c) { const P = new PX(8, 16), A = hex(c), W = [236, 232, 224]; P.fill((x, y) => (((y + x) >> 2) % 2) ? A : W); return texOf(P.done()); }

export function build() {
  const scene = new THREE.Scene(); scene.background = new THREE.Color('#070912');
  for (let i = 0; i < 40; i++) { const s = glow('#dfe8ff', .05 + h2(i, 3, 1) * .05, 1.2); s.position.set(-6 + h2(i, 1, 1) * 12, -1 + h2(i, 2, 1) * 8, -6); scene.add(s); }
  const stone = mat(stoneTex()); const found = box(3.6, 1.8, 2.6, stone); found.position.set(0, -2.05, -1.1); scene.add(found);
  const slabM = new THREE.MeshStandardMaterial({ color: '#241c18', roughness: .9 }), trimM = new THREE.MeshBasicMaterial({ color: '#d8c28e' });
  for (const y of [-.25, 2.0, 4.25]) { const s = box(3.5, .25, 2.5, slabM); s.position.set(0, y, -1.1); scene.add(s); const tr = box(3.5, .025, .02, trimM); tr.position.set(0, y + .11, .16); scene.add(tr); }
  const sofaM = mat(sofaTex()), clothM = mat(clothTex());
  const candleM = ['#6aa0b8', '#d8b860', '#c890a8', '#8ab070', '#a888c0'].map(c => new THREE.MeshStandardMaterial({ map: stripeTex(c), roughness: .6 }));
  const flagCols = ['#d8b860', '#6aa0b8', '#c890a8', '#8ab070', '#e0d0b0'];
  const floors = FY.map((y0, f) => {
    const g = new THREE.Group(); g.position.y = y0; scene.add(g);
    const wood = mesh(new THREE.BoxGeometry(3.2, .02, 2.25).translate(0, .01, -1.1), mat(woodPlanks(96, 64, { pw: 6, len: 48, seed: 13 + f, cols: ['#1a120e', '#2c1e16', '#43301f', '#5a4128', '#6e5032'] }))); g.add(wood);
    const wM = mat(wallTex(4 + f));
    const back = box(3.2, 2.0, .1, wM); back.position.set(0, 0, -2.25); g.add(back);
    for (const x of [-1.65, 1.65]) { const sw = box(.1, 2.0, 2.4, wM); sw.position.set(x, 0, -1.1); g.add(sw); }
    const frM = new THREE.MeshStandardMaterial({ color: '#2a2018', roughness: .9 });
    // the window (night outside), the front door at the back right: it opens onto the lit landing
    const win = new THREE.Mesh(new THREE.PlaneGeometry(.5, .45), new THREE.MeshBasicMaterial({ color: '#1a2450' })); win.position.set(-.55, 1.2, -2.19); g.add(win);
    for (const [w, h, x, y] of [[.58, .05, -.55, 1.44], [.58, .05, -.55, .96], [.05, .5, -.82, 1.2], [.05, .5, -.28, 1.2]]) { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, .05), frM); b.position.set(x, y, -2.18); g.add(b); }
    const DX = 1.15;
    const door = new THREE.Mesh(new THREE.PlaneGeometry(.5, 1.05), new THREE.MeshStandardMaterial({ map: texOf(doorTex(3 + f)), roughness: .8 })); door.position.set(DX, .53, -2.185); g.add(door);
    const hall = new THREE.Mesh(new THREE.PlaneGeometry(.5, 1.05), new THREE.MeshBasicMaterial({ color: '#c89a60' })); hall.position.set(DX, .53, -2.19); g.add(hall);
    for (const [w, h, dx, y] of [[.6, .05, 0, 1.08], [.05, 1.08, -.28, .54], [.05, 1.08, .28, .54]]) { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, .04), frM); b.position.set(DX + dx, y, -2.18); g.add(b); }
    const hallL = new THREE.PointLight('#ffd8a0', 0, 2.2, 1.4); hallL.position.set(DX - .1, 1.0, -1.7); g.add(hallL);
    // bunting across the back wall, two balloons
    for (let i = 0; i < 13; i++) {
      const x = -1.5 + i * .25, y = 1.85 - Math.sin(i / 12 * Math.PI) * .2;
      const gg = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(-.09, 0, 0), new THREE.Vector3(.09, 0, 0), new THREE.Vector3(0, -.16, 0)]); gg.computeVertexNormals();
      const fl = new THREE.Mesh(gg, new THREE.MeshStandardMaterial({ color: flagCols[i % 5], roughness: .9, side: THREE.DoubleSide })); fl.position.set(x, y, -2.17); g.add(fl);
    }
    [[-1.42, 1.3, '#a888c0'], [1.48, 1.45, '#d8b860']].forEach(([x, y, c]) => {
      const b = new THREE.Mesh(new THREE.SphereGeometry(.13, 14, 12), new THREE.MeshStandardMaterial({ color: c, roughness: .35 })); b.scale.y = 1.15; b.position.set(x, y, -1.95); g.add(b);
      const s = new THREE.Mesh(new THREE.BoxGeometry(.008, .7, .008), new THREE.MeshBasicMaterial({ color: '#d0c8b8' })); s.position.set(x, y - .5, -1.95); g.add(s);
    });
    // the sofa on the left (his phone face down on the cushion once he locks it)
    const base = box(1.0, .38, .5, sofaM); base.position.set(-1.0, 0, -1.72); g.add(base);
    const cush = box(.94, .06, .46, sofaM); cush.position.set(-1.0, .38, -1.7); g.add(cush);
    const bk = box(1.0, .5, .14, sofaM); bk.position.set(-1.0, .38, -1.96); g.add(bk);
    for (const x of [-1.5, -.5]) { const a = box(.1, .22, .5, sofaM); a.position.set(x, .38, -1.72); g.add(a); }
    const facedown = box(.08, .015, .15, new THREE.MeshStandardMaterial({ color: '#16161c', roughness: .4 })); facedown.position.set(-.7, .45, -1.62); facedown.visible = false; g.add(facedown);
    // the table, laid: cloth, plates, the cake stand in the middle
    const woodM = new THREE.MeshStandardMaterial({ color: '#5a3c26', roughness: .7 });
    const top = box(.8, .04, .46, clothM); top.position.set(.2, .7, -1.4); g.add(top);
    for (const [x, z] of [[-.15, -1.58], [.55, -1.58], [-.15, -1.22], [.55, -1.22]]) { const l = box(.04, .7, .04, woodM); l.position.set(x, 0, z); g.add(l); }
    for (const [x, z] of [[-.08, -1.3], [.48, -1.3], [-.08, -1.5], [.48, -1.5]]) { const p = new THREE.Mesh(new THREE.CylinderGeometry(.06, .055, .012, 14), new THREE.MeshStandardMaterial({ color: '#e8e4dc', roughness: .4 })); p.position.set(x, .746, z); g.add(p); }
    const standM = new THREE.MeshStandardMaterial({ color: '#f2efe8', roughness: .35 });
    const stand = new THREE.Group(); const sp = new THREE.Mesh(new THREE.CylinderGeometry(.13, .12, .012, 18), standM); sp.position.y = .07; stand.add(sp);
    const st = new THREE.Mesh(new THREE.CylinderGeometry(.025, .045, .07, 10), standM); st.position.y = .035; stand.add(st); stand.position.set(.2, .74, -1.4); g.add(stand);
    // the cake (downstairs only): sponge, icing, five striped candles, their flames
    const cake = new THREE.Group(); cake.position.set(.2, .82, -1.4); cake.visible = false; g.add(cake);
    const sponge = new THREE.Mesh(new THREE.CylinderGeometry(.1, .1, .08, 20), new THREE.MeshStandardMaterial({ color: '#c89060', roughness: .8 })); sponge.position.y = .04; cake.add(sponge);
    const icing = new THREE.Mesh(new THREE.CylinderGeometry(.104, .104, .022, 20), new THREE.MeshStandardMaterial({ color: '#f0c8cc', roughness: .5 })); icing.position.y = .09; cake.add(icing);
    const candles = [0, 1, 2, 3, 4].map(i => { const a = i / 5 * Math.PI * 2 + .3, c = new THREE.Mesh(new THREE.CylinderGeometry(.007, .007, .07, 8), candleM[i]); c.position.set(Math.cos(a) * .06, .135, Math.sin(a) * .06); cake.add(c); return c; });
    const flames = candles.map(() => { const fl = glow('#ffc060', .07, 1.5); fl.visible = false; g.add(fl); return fl; });
    const smoke = candles.map(() => { const s = glow('#b8b0a8', .05, .5); s.visible = false; g.add(s); return s; });
    const candleL = new THREE.PointLight('#ffb060', 0, 2.8, 1.5); candleL.position.set(.2, 1.05, -.95); g.add(candleL);
    // the cake box he brings back (white, a ribbon)
    const cbox = new THREE.Group(); const cb = box(.2, .13, .2, new THREE.MeshStandardMaterial({ color: '#efe9de', roughness: .6 })); cbox.add(cb);
    const rib = box(.205, .135, .03, new THREE.MeshStandardMaterial({ color: '#c41919', roughness: .6 })); cbox.add(rib); cbox.visible = false; g.add(cbox);
    // the ceiling lamp over the table; lights in front of the characters so the sprites are lit
    const lampG = glow('#ffd08a', .3, 1.0); lampG.position.set(.2, 1.85, -1.4); g.add(lampG);
    const lampL = new THREE.PointLight('#ffe2c0', 2.5, 3.6, 1.3); lampL.position.set(-.1, 1.45, -.45); g.add(lampL);
    // —— him, his friend, Julie ——
    const hero = makePerson({ top: 'red', bottom: 'grey', hair: 'hairDark', shoe: 'sneaker' }, {
      phone: { pose: 'phone' }, blink: { pose: 'phone', blink: 1 }, ptalk: { pose: 'phone', mouth: 1 },
      sit: { pose: 'sit', smile: 1 }, stand: { pose: 'stand', smile: 1 }, nod: { pose: 'stand', smile: 1, bob: 1 }, light: { pose: 'push', smile: 1 },
      carry: { pose: 'push', smile: 1 }, c0: { pose: 'push', step: 0, smile: 1 }, c1: { pose: 'push', step: 1, bob: -1, smile: 1 }, c2: { pose: 'push', step: 2, smile: 1 }, c3: { pose: 'push', step: 3, bob: -1, smile: 1 },
      hide: { pose: 'kneel', open: 1, smile: 1 }, wave: { pose: 'wave', mouth: 1, smile: 1 }, clap: { pose: 'clap', smile: 1 }, clap2: { pose: 'clap', step: 1, smile: 1 }, ...WALK,
    });
    const mate = makePerson({ hair: 'hairBrown', top: 'mustard', bottom: 'jean', shoe: 'sneaker', glasses: 1 }, {
      set: { pose: 'push' }, set2: { pose: 'push', bob: 1 }, stand: { pose: 'stand' }, standS: { pose: 'stand', smile: 1 }, talk: { pose: 'talk', mouth: 1 },
      sad: { pose: 'stand', blink: 1, bob: 1 }, hide: { pose: 'kneel', open: 1, smile: 1 }, hideT: { pose: 'kneel', open: 1, mouth: 1 },
      wave: { pose: 'wave', mouth: 1, smile: 1 }, clap: { pose: 'clap', smile: 1 }, clap2: { pose: 'clap', step: 1, smile: 1 }, ...WALK,
    });
    const julie = makePerson({ hair: 'hairBrown', hairStyle: 'long', dress: 1, top: 'purple', shoe: 'shoe' }, {
      stand: { pose: 'stand' }, standS: { pose: 'stand', smile: 1 }, wow: { pose: 'clap', mouth: 1 }, wow2: { pose: 'clap', step: 1, smile: 1 },
      blow: { pose: 'stand', mouth: 1, bob: 1 }, talkS: { pose: 'talk', mouth: 1, smile: 1 }, sad: { pose: 'stand', blink: 1, bob: 1 }, ...WALK,
    });
    for (const P of [hero, mate, julie]) { P.shadow.visible = false; g.add(P.root); }
    const phoneL = new THREE.PointLight('#8fc0ff', 1.0, 1.4, 2); g.add(phoneL);
    return { g, door, hall, hallL, facedown, stand, cake, candles, flames, smoke, candleL, cbox, lampG, lampL, hero, mate, julie, phoneL };
  });
  const hemi = new THREE.HemisphereLight('#7080b0', '#1c1418', 1.3); scene.add(hemi);
  const fill = new THREE.PointLight('#c0c8e8', 3.0, 20, 1.2); fill.position.set(0, 2.3, 5); scene.add(fill);
  const _v = new THREE.Vector3(), alt = (t, r, k = 0) => Math.floor(t * r + k) % 2;
  const SOFA_H = [-1.05, 0, -1.68], TALK_H = [-.35, 0, -1.88], DOOR_P = [1.15, 0, -2.0], TAB_B = [.36, 0, -1.84], HIDE_H = [-.2, 0, -1.86];
  const ORG0 = [.62, 0, -1.25], HIDE_O = [.38, 0, -1.88], JUL = [1.0, 0, -1.25], JUL_B = [.72, 0, -1.25];
  const path = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)];
  const walk = (t, a, b, t0, t1) => { const k = seg(t, t0, t1); return { p: path(a, b, eio(k)), moving: k > 0 && k < 1 }; };
  const carryFrame = t => ['c0', 'c1', 'c2', 'c3'][Math.floor(t * 7) % 4];
  const doorOpen = (f, t) => (f === 1 && ((t >= 4.65 && t < 5.3) || (t >= 6.2 && t < 6.85))) || (t >= 9.85 && t < 10.75);

  function update(t, shot, cam, post, renderer) {
    const u = eio(seg(t, 0, T.end)); cam.position.set(0, 2.17, lerp(13.2, 12.9, u)); cam.lookAt(0, 2.17, -1); cam.fov = 24.0; cam.updateProjectionMatrix();
    const party = t >= T.party, verdict = t >= T.verdict;
    // lights off at 8 p.m. (a little less fill from the front too, so the candles read)
    const dark = party ? ss(seg(t, T.party, T.party + .2)) * (1 - ss(seg(t, T.blow + .3, T.blow + .8))) : 0;
    fill.intensity = lerp(3.0, 1.5, dark); hemi.intensity = lerp(1.3, .65, dark);
    floors.forEach((F, f) => {
      const up = f === 0, H = F.hero, M = F.mate, J = F.julie;
      // lamp: on, off at 8 p.m.; upstairs the friend switches it back on for the "surprise", it dims on the verdict;
      // downstairs it comes back after she blows the candles out
      let lamp = 1;
      if (party) {
        lamp = 1 - ss(seg(t, T.party, T.party + .15));
        if (up) lamp = Math.max(lamp, ss(seg(t, T.surprise, T.surprise + .2))) * (verdict ? lerp(1, .55, seg(t, T.verdict, T.verdict + .8)) : 1);
        else lamp = Math.max(lamp, ss(seg(t, T.blow + .3, T.blow + .8)));
      }
      F.lampL.intensity = .25 + 2.25 * lamp; F.lampG.material.opacity = .15 + .85 * lamp;
      const open = doorOpen(f, t); F.door.visible = !open; F.hall.visible = open; F.hallL.intensity = open ? 1.2 : 0;
      F.facedown.visible = !up && t >= T.lock && t < T.go;
      F.cbox.visible = false; F.cake.visible = false; F.flames.forEach(x => { x.visible = false; }); F.smoke.forEach(x => { x.visible = false; }); F.candleL.intensity = 0;
      let hp = SOFA_H, hf = t % 2.9 < .1 ? 'blink' : 'phone', hflip = false, hvis = true;
      let mp = ORG0, mf = alt(t, 1.4) ? 'set' : 'set2', mflip = true;
      let jp = DOOR_P, jf = 'stand', jflip = true, jvis = t >= T.door, boxAt = 0;
      if (!party) {
        if (t >= T.ask && t < 6.32) mf = alt(t, 3) ? 'talk' : 'stand';
        if (up) {
          if (t >= 6.36 && t < 8.56 && alt(t, 3)) hf = 'ptalk';
          if (t >= 6.32) mf = t < T.quit ? 'stand' : 'sad';   // he waits for him to get up; he gives up
        } else {
          if (t >= T.lock && t < T.go) hf = 'sit';
          else if (t >= T.go && t < T.out) { const w = walk(t, SOFA_H, TALK_H, T.go, T.go + .8); hp = w.p; hf = w.moving ? walkFrame(t) : (t >= T.ask + .4 && t < T.ask + 1.0 ? 'nod' : 'stand'); }
          else if (t >= T.out && t < T.back) { const w = walk(t, TALK_H, DOOR_P, T.out, T.exit); hp = w.p; hf = walkFrame(t); hvis = t < T.exit + .15; }
          else if (t >= T.back) {   // back with the box, onto the table; he lifts the cake out and lights the candles
            const w = walk(t, DOOR_P, TAB_B, T.back, T.back + .8); hp = w.p;
            hflip = true;
            if (t < T.box) { hf = w.moving ? carryFrame(t) : 'carry'; boxAt = 1; }
            else hf = t >= 7.9 && t < 8.4 ? 'light' : 'stand';
          }
          if (t >= T.box && t < 7.9) { F.cbox.visible = true; F.cbox.position.set(.2, .74, -1.4); }
          if (t >= 7.9) F.cake.visible = true;
          if (t >= 8.2) litCandles(F, t, 1);
          if (t >= T.box) mf = t < 8.0 ? (alt(t, 3) ? 'standS' : 'clap') : 'standS';
        }
      } else {
        // 8 p.m.: lights off, they hide behind the table; Julie opens the door
        const hide = !verdict && t < T.surprise;
        if (up) {
          const w = walk(t, ORG0, HIDE_O, T.party, T.party + .5); mp = w.p; mflip = t < T.surprise;
          mf = w.moving ? walkFrame(t) : (t < T.surprise ? (t >= 8.8 && alt(t, 3) ? 'hideT' : 'hide') : (t < 11.4 ? (alt(t, 3) ? 'talk' : 'stand') : 'sad'));
          if (t >= 11.5 && t < 14.0 && alt(t, 3)) hf = 'ptalk';
          if (t >= T.door) { const jw = walk(t, DOOR_P, JUL, T.door, T.door + .8); jp = jw.p; jf = jw.moving ? walkFrame(t) : (verdict ? 'sad' : (t < 11.6 ? 'standS' : 'stand')); }
        } else {
          F.cake.visible = true;
          const hw = walk(t, TAB_B, HIDE_H, T.party, T.party + .4), mw = walk(t, ORG0, HIDE_O, T.party, T.party + .5); hp = hw.p; mp = mw.p;
          if (hide) { hf = hw.moving ? walkFrame(t) : 'hide'; mf = mw.moving ? walkFrame(t) : 'hide'; }
          else if (!verdict) { hf = alt(t, 2.2) ? 'wave' : 'clap'; mf = alt(t, 2.2, 1) ? 'wave' : 'clap2'; }
          else { hf = alt(t, 3) ? 'clap' : 'clap2'; mf = alt(t, 3, 1) ? 'clap' : 'clap2'; }
          hflip = false; mflip = t < T.door;   // they turn to the door
          if (t >= T.door) {
            const jw = walk(t, DOOR_P, JUL, T.door, T.door + .8), jb = walk(t, JUL, JUL_B, 13.3, 13.85); jp = t < 13.3 ? jw.p : jb.p;
            jf = jw.moving || jb.moving ? walkFrame(t) : (t < T.surprise ? 'stand' : (t < 13.3 ? (alt(t, 2.4) ? 'wow' : 'wow2') : (t < T.blow ? 'standS' : (t < T.blow + .5 ? 'blow' : (t >= 14.2 && t < 16.9 && alt(t, 3) ? 'talkS' : 'standS')))));
          }
          litCandles(F, t, t < T.blow ? 1 : 1 - ss(seg(t, T.blow, T.blow + .15)));
          if (t >= T.blow && t < T.blow + 1.6) smokeUp(F, t - T.blow);
        }
      }
      H.root.visible = hvis; J.root.visible = jvis;
      H.root.position.set(...hp); H.frame(hf); H.face(cam, hflip);
      if (boxAt) { F.cbox.visible = true; F.cbox.position.copy(H.local(29, 24)); F.cbox.position.y -= .07; }
      M.root.position.set(...mp); M.frame(mf); M.face(cam, mflip);
      J.root.position.set(...jp); J.frame(jf); J.face(cam, jflip);
      const lit = ['phone', 'blink', 'ptalk'].includes(hf);
      F.phoneL.intensity = lit ? (party && lamp < .5 ? 1.4 : 1.0) : 0; if (lit) F.phoneL.position.copy(H.local(25, 18)).add(_v.set(.2, .05, .2));
    });
    post.dof.focus = cam.position.distanceTo(_v.set(0, 2.1, -1.0)); post.dof.aper = 2; post.dof.maxCoc = 3;
    renderer.toneMappingExposure = 1.25; post.bloom.strength = .3; post.bloom.threshold = .88;
  }
  function litCandles(F, t, a) {
    if (a <= 0) return;
    F.candles.forEach((c, i) => {
      c.getWorldPosition(_v); _v.sub(F.g.position);
      const fl = F.flames[i], k = .85 + .15 * Math.sin(t * 17 + i * 2.3) * Math.sin(t * 5.1 + i);
      fl.visible = true; fl.position.set(_v.x, _v.y + .05, _v.z); fl.scale.setScalar(.07 * k * a);
    });
    F.candleL.intensity = 1.6 * a * (.92 + .08 * Math.sin(t * 13));
  }
  function smokeUp(F, d) {
    F.candles.forEach((c, i) => {
      c.getWorldPosition(_v); _v.sub(F.g.position);
      const s = F.smoke[i]; s.visible = true; s.position.set(_v.x + Math.sin(d * 3 + i) * .02, _v.y + .06 + d * .25, _v.z);
      s.material.opacity = .7 * (1 - d / 1.6); s.scale.setScalar(.04 + d * .05);
    });
  }
  return { scene, update };
}
