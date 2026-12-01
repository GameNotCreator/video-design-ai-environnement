// "Le sapin": the cut-away house, two identical floors, the living room on a Saturday in December. The tree on the
// left (gold, blue and white baubles, a string of lights that comes on in the evening), a wooden stool beside it, the
// sofa on the right under the window, a floor lamp in the corner. His little sister holds the star. Upstairs he scrolls
// on the sofa ("Hang on…") and she hangs the star on a low branch herself; downstairs he locks his phone, she climbs
// on the stool and puts it on top. That evening the tree is lit: upstairs she sits alone on the stool in front of it,
// downstairs they sit together on the sofa and she points at her star.
import * as THREE from 'three';
import { PX, ramp, hex, h2, fbm, texOf, glow, woodPlanks } from './px.js';
import { mat, mesh, box } from './kit.js';
import { makePerson, walkFrame, WALK } from './people.js';
import { T, phaseAt } from './story.js';
import { seg, eio, lerp } from '/core/lib.js';

const FY = [2.25, 0];   // floor heights: [upstairs, downstairs]
const KID = .65;        // the little sister is drawn smaller (body) and scaled down (sprite)
function stoneTex() { const P = new PX(64, 32), R = ramp(['#1a1816', '#2a2622', '#3a342e', '#4a433a'], .45); P.fill((x, y) => { const row = y >> 3, off = (row % 2) * 6, edge = (y % 8 === 0) || ((x + off) % 12 === 0); return R(edge ? .15 : .5 + (h2(x >> 2, y >> 2, 3) - .5) * .4, x, y); }); return P.done(); }
function wallpaperTex(s) { const P = new PX(64, 64), R = ramp(['#3e4a44', '#4a5850', '#58665c', '#667468'], .45); P.fill((x, y) => { const f = (x % 16 === 0); return f ? [96, 112, 100] : R(.55 + (fbm(x * .2, y * .2, s) - .5) * .15 + (h2(x, y, s) - .5) * .08, x, y); }); return P.done(); }
function sofaTex() { const P = new PX(32, 16), R = ramp(['#4a3a2e', '#5e4a3a', '#745c48', '#8a6e56'], .45); P.fill((x, y) => R(.5 + (h2(x, y, 5) - .5) * .25 - (x % 8 === 0 ? .2 : 0), x, y)); return P.done(); }
function needleTex(s) { const P = new PX(32, 32), R = ramp(['#0e2216', '#183a24', '#245232', '#346c42', '#4a8656'], .45); P.fill((x, y) => R(.45 + (h2(x, y, s) - .5) * .35 + ((y + (x >> 1)) % 4 === 0 ? .18 : 0) - (y % 8 === 7 ? .15 : 0), x, y)); return P.done(); }
function starGeo(r = .07) {
  const s = new THREE.Shape();
  for (let i = 0; i < 10; i++) { const a = Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * .45 : r; const x = Math.cos(a) * rr, y = Math.sin(a) * rr; i ? s.lineTo(x, y) : s.moveTo(x, y); }
  s.closePath(); return new THREE.ShapeGeometry(s);
}

export function build() {
  const scene = new THREE.Scene(); scene.background = new THREE.Color('#070912');
  for (let i = 0; i < 40; i++) { const s = glow('#dfe8ff', .05 + h2(i, 3, 1) * .05, 1.2); s.position.set(-6 + h2(i, 1, 1) * 12, -1 + h2(i, 2, 1) * 8, -6); scene.add(s); }
  const stone = mat(stoneTex()); const found = box(3.6, 1.8, 2.6, stone); found.position.set(0, -2.05, -1.1); scene.add(found);
  const slabM = new THREE.MeshStandardMaterial({ color: '#241c18', roughness: .9 }), trimM = new THREE.MeshBasicMaterial({ color: '#d8c28e' });
  for (const y of [-.25, 2.0, 4.25]) { const s = box(3.5, .25, 2.5, slabM); s.position.set(0, y, -1.1); scene.add(s); const tr = box(3.5, .025, .02, trimM); tr.position.set(0, y + .11, .16); scene.add(tr); }
  const sofaM = mat(sofaTex()), needleM = mat(needleTex(4));
  const TREE = [-.9, -1.7];
  const LAYERS = [[.48, .45, .42], [.38, .42, .72], [.28, .36, .97], [.17, .28, 1.17]];   // radius, height, centre y
  const TOP = [TREE[0], 1.37, TREE[1] + .02];
  const onTree = (y, ang, out = 1.0) => {   // a point on the front surface of the tree at height y, angle from the front
    let r = 0; for (const [R, h, c] of LAYERS) { const k = (c + h / 2 - y) / h; if (k >= 0 && k <= 1) r = Math.max(r, R * k); }
    return [TREE[0] + Math.sin(ang) * r * out, y, TREE[1] + Math.cos(ang) * r * out];
  };
  const floors = FY.map((y0, f) => {
    const g = new THREE.Group(); g.position.y = y0; scene.add(g);
    const wood = mesh(new THREE.BoxGeometry(3.2, .02, 2.25).translate(0, .01, -1.1), mat(woodPlanks(96, 64, { pw: 6, len: 48, seed: 3 + f, cols: ['#1a120e', '#2c1e16', '#43301f', '#5a4128', '#6e5032'] }))); g.add(wood);
    const wM = mat(wallpaperTex(2 + f));
    const back = box(3.2, 2.0, .1, wM); back.position.set(0, 0, -2.25); g.add(back);
    for (const x of [-1.65, 1.65]) { const sw = box(.1, 2.0, 2.4, wM); sw.position.set(x, 0, -1.1); g.add(sw); }
    const frM = new THREE.MeshStandardMaterial({ color: '#2a2018', roughness: .9 });
    // the window above the sofa: daylight, then night
    const winM = new THREE.MeshBasicMaterial({ color: '#9cc8f0' });
    const win = new THREE.Mesh(new THREE.PlaneGeometry(.6, .5), winM); win.position.set(.6, 1.42, -2.19); g.add(win);
    for (const [w, h, x, y] of [[.68, .05, .6, 1.67], [.68, .05, .6, 1.17], [.05, .55, .28, 1.42], [.05, .55, .92, 1.42], [.6, .03, .6, 1.42]]) { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, .05), frM); b.position.set(x, y, -2.18); g.add(b); }
    const woodM = mat(woodPlanks(48, 48, { pw: 48, len: 96, seed: 6 + f, nails: false, cols: ['#1e140e', '#33231a', '#4a3424', '#5e4430'] }));
    // the tree: a wicker pot, a short trunk, four tiers of needles
    const pot = new THREE.Mesh(new THREE.CylinderGeometry(.15, .12, .2, 10).translate(0, .1, 0), new THREE.MeshStandardMaterial({ color: '#8a6a44', roughness: .9 })); pot.position.set(TREE[0], 0, TREE[1]); g.add(pot);
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(.04, .05, .12, 8).translate(0, .26, 0), woodM); trunk.position.set(TREE[0], 0, TREE[1]); g.add(trunk);
    for (const [R, h, c] of LAYERS) { const k = new THREE.Mesh(new THREE.ConeGeometry(R, h, 10), needleM); k.position.set(TREE[0], c, TREE[1]); g.add(k); }
    // baubles: gold, blue, white, silver (no red: red is his)
    const BC = ['#d8b04a', '#4a78c8', '#e8e8f0', '#a8b0c0'];
    [[.32, -.5], [.36, .35], [.48, -.15], [.58, .6], [.62, -.65], [.74, .1], [.84, -.4], [.94, .4], [1.04, -.1]].forEach(([y, a], i) => {
      const b = new THREE.Mesh(new THREE.SphereGeometry(.032, 8, 6), new THREE.MeshStandardMaterial({ color: BC[i % 4], roughness: .3, metalness: .5 }));
      b.position.set(...onTree(y, a, 1.02)); g.add(b);
    });
    // the string of lights (off until the evening)
    const LC = ['#ffe2a0', '#ffd060', '#a8ccff', '#ffe2a0'];
    const lights = [];
    for (let i = 0; i < 18; i++) { const y = .28 + i * .055, a = -1.1 + ((i * 1.37) % 2.2); const s = glow(LC[i % 4], .07, 1.6); s.position.set(...onTree(y, a, 1.06)); s.visible = false; g.add(s); lights.push(s); }
    const treeL = new THREE.PointLight('#ffcc80', 0, 3.0, 1.4); treeL.position.set(TREE[0] + .45, 1.0, TREE[1] + .8); g.add(treeL);
    // the star (in her hand, then on the tree)
    const star = new THREE.Group(); star.add(new THREE.Mesh(starGeo(.075), new THREE.MeshBasicMaterial({ color: '#f4d46a', side: THREE.DoubleSide })));
    const starG = glow('#ffe08a', .22, .6); star.add(starG); g.add(star);
    // the decoration box, the stool
    const crate = box(.34, .2, .26, new THREE.MeshStandardMaterial({ color: '#a8885e', roughness: .9 })); crate.position.set(-.2, 0, -2.0); g.add(crate);
    const stool = box(.26, .45, .26, woodM); stool.position.set(-.6, 0, -1.25); g.add(stool);
    // the sofa on the right, the floor lamp in the corner
    const base = box(1.2, .38, .55, sofaM); base.position.set(.62, 0, -1.65); g.add(base);
    const cush = box(1.14, .06, .5, sofaM); cush.position.set(.62, .38, -1.62); g.add(cush);
    const bk = box(1.2, .5, .14, sofaM); bk.position.set(.62, .38, -1.9); g.add(bk);
    for (const x of [.02, 1.22]) { const a = box(.12, .22, .55, sofaM); a.position.set(x, .38, -1.65); g.add(a); }
    const facedown = box(.08, .015, .15, new THREE.MeshStandardMaterial({ color: '#16161c', roughness: .4 })); facedown.position.set(1.0, .45, -1.55); facedown.visible = false; g.add(facedown);
    const lampB = box(.04, 1.3, .04, new THREE.MeshStandardMaterial({ color: '#202028' })); lampB.position.set(1.45, 0, -1.9); g.add(lampB);
    const lampG = glow('#ffc070', .32, 1.0); lampG.position.set(1.45, 1.38, -1.9); g.add(lampG);
    // lights in front of the characters so the sprites are lit
    const lampL = new THREE.PointLight('#ffe2c0', 2.4, 3.4, 1.3); lampL.position.set(-.1, 1.4, -.45); g.add(lampL);
    const dayL = new THREE.PointLight('#dce8ff', 1.0, 3.0, 1.4); dayL.position.set(.6, 1.4, -1.3); g.add(dayL);
    // —— him, his little sister ——
    const hero = makePerson({ top: 'red', bottom: 'grey', hair: 'hairDark', shoe: 'sneaker' }, {
      phone: { pose: 'phone' }, blink: { pose: 'phone', blink: 1 }, ptalk: { pose: 'phone', mouth: 1 },
      sit: { pose: 'sit', smile: 1 }, talk: { pose: 'sittalk', mouth: 1, smile: 1 }, sclap: { pose: 'sitclap', smile: 1 },
      stand: { pose: 'stand', smile: 1 }, clap: { pose: 'clap', smile: 1 }, clap2: { pose: 'clap', step: 1, smile: 1 }, ...WALK,
    });
    const sis = makePerson({ top: 'teal', bottom: 'jean', hair: 'hairBlond', hairStyle: 'long', small: 6, shoe: 'sneaker' }, {
      hold: { pose: 'push', smile: 1 }, holdt: { pose: 'push', mouth: 1, smile: 1 }, reach: { pose: 'wave' }, reach2: { pose: 'wave', bob: -1 },
      reachs: { pose: 'wave', smile: 1 }, stand: { pose: 'stand' }, standS: { pose: 'stand', smile: 1 }, sad: { pose: 'stand', blink: 1 },
      sit: { pose: 'sit' }, sitS: { pose: 'sit', smile: 1 }, sittalk: { pose: 'sittalk', mouth: 1 }, sleep: { pose: 'sit', blink: 1, bob: 1 },
      point: { pose: 'sitpoint', smile: 1 }, point2: { pose: 'sitpoint', mouth: 1, smile: 1 }, ...WALK,
    });
    sis.root.scale.setScalar(KID);
    for (const P of [hero, sis]) { P.shadow.visible = false; g.add(P.root); }
    const phoneL = new THREE.PointLight('#8fc0ff', 1.0, 1.4, 2); g.add(phoneL);
    return { g, winM, lights, treeL, star, starG, facedown, lampG, lampL, dayL, hero, sis, phoneL };
  });
  scene.add(new THREE.HemisphereLight('#7080b0', '#1c1418', 1.3));
  const fill = new THREE.PointLight('#c0c8e8', 3.0, 20, 1.2); fill.position.set(0, 2.3, 5); scene.add(fill);
  const _v = new THREE.Vector3(), alt = (t, r, k = 0) => Math.floor(t * r + k) % 2;
  const DAY = new THREE.Color('#9cc8f0'), NIGHT = new THREE.Color('#141c40');
  const SOFA = [.5, 0, -1.55], SOFA_UP = [.75, 0, -1.55], SOFA_H = [.55, 0, -1.55], SOFA_S = [.12, .14, -1.5], BYSTOOL = [.1, 0, -1.2];
  const SIS0 = [-.3, 0, -1.15], SIS_UP = [-.42, 0, -1.12], STOOL = [-.6, .45, -1.25];
  const LOW = onTree(.7, .9, 1.08);
  const path = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)];
  const kidAt = (B, px, py) => { const v = B.local(px, py); return v.sub(B.root.position).multiplyScalar(KID).add(B.root.position); };

  function update(t, shot, cam, post, renderer) {
    const u = eio(seg(t, 0, T.end)); cam.position.set(0, 2.17, lerp(13.2, 12.9, u)); cam.lookAt(0, 2.17, -1); cam.fov = 24.0; cam.updateProjectionMatrix();
    const eve = seg(t, T.eve, T.eve + .5), verdict = t >= T.verdict;
    floors.forEach((F, f) => {
      const up = f === 0, H = F.hero, S = F.sis;
      F.winM.color.copy(DAY).lerp(NIGHT, eve); F.dayL.intensity = 1.0 * (1 - eve);
      F.lights.forEach((s, i) => { s.visible = eve > 0; s.material.opacity = eve * (.75 + .25 * Math.sin(t * 2.2 + i * 1.7)); });
      F.treeL.intensity = 1.6 * eve;
      F.lampL.intensity = up && verdict ? lerp(2.4, 1.4, seg(t, T.verdict, T.verdict + .8)) : 2.4;
      F.lampG.material.opacity = up && verdict ? lerp(1, .5, seg(t, T.verdict, T.verdict + .8)) : 1;
      F.facedown.visible = false;
      let hp = SOFA, hf = t % 2.9 < .1 ? 'blink' : 'phone', hflip = false, sp = SIS0, sf = 'hold', sflip = false;
      let starAt = null, starOn = 0;   // null: in her hand; else a world position on the tree
      if (t < T.eve) {
        if (t >= T.ask && t < 6.25) sf = alt(t, 3) ? 'holdt' : 'hold';
        if (up) {
          if (t >= 6.3 && t < 8.5 && alt(t, 3)) hf = 'ptalk';
          // she tries on tiptoe, then hangs the star on a low branch herself
          if (t >= T.climb) { const k = eio(seg(t, T.climb, T.climb + .4)); sp = path(SIS0, SIS_UP, k); sflip = true; sf = k < 1 ? 'hold' : (t < T.low ? (alt(t, 3) ? 'reach2' : 'reach') : 'sad'); }
          if (t >= T.low) { starAt = LOW; starOn = .6; }
        } else {
          if (t >= T.lock) F.facedown.visible = true;
          if (t >= T.lock && t < T.go) hf = 'sit';
          else if (t >= T.go) {   // he gets up and goes to the tree
            const k = seg(t, T.go, T.go + .8); hp = k < 1 ? path(SOFA, BYSTOOL, k) : BYSTOOL; hf = k < 1 ? walkFrame(t) : 'stand'; hflip = true;
            if (t >= T.climb) {   // she climbs on the stool and puts the star on top
              const c = eio(seg(t, T.climb, T.climb + .35)); sp = path(SIS0, STOOL, c); sflip = true; sf = t < T.reach ? 'hold' : 'reachs';
              if (t >= T.starUp) { S.root.position.set(...sp); S.face(cam, true); const h = kidAt(S, 23, 15); starAt = path([h.x, h.y, h.z + .04], TOP, eio(seg(t, T.starUp, T.starOn))); starOn = seg(t, T.starUp, T.starOn); }
              if (t >= T.starOn + .4) { hf = alt(t, 4) ? 'clap' : 'clap2'; sf = 'standS'; }
            }
          }
        }
      } else {
        // that evening: the tree is lit
        if (up) {
          hp = SOFA_UP; sp = SOFA_S; sflip = true; sf = verdict ? 'sleep' : (t >= 8.8 && t < 11.4 && alt(t, 3) ? 'sittalk' : 'sit');
          if (t >= 11.5 && t < 14.0 && alt(t, 3)) hf = 'ptalk';
          starAt = LOW; starOn = .6;
        } else {
          hp = SOFA_H; hflip = true; hf = verdict ? (alt(t, 2.5) ? 'sit' : 'talk') : 'sit';
          sp = SOFA_S; sflip = true; sf = verdict ? (t >= 14.2 && t < 16.9 && alt(t, 3) ? 'point2' : 'point') : (alt(t, .6) ? 'sitS' : 'sit');
          starAt = TOP; starOn = 1;
        }
      }
      H.root.position.set(...hp); H.frame(hf); H.face(cam, hflip);
      S.root.position.set(...sp); S.frame(sf); S.face(cam, sflip);
      if (starAt) F.star.position.set(...starAt);
      else { const r = sf.startsWith('reach'), h = kidAt(S, r ? 23 : 29, r ? (sf === 'reach2' ? 14 : 15) : 28); F.star.position.set(h.x, h.y, h.z + .04); }
      F.starG.material.opacity = .45 + .55 * starOn + (eve > 0 ? .3 : 0);
      F.star.scale.setScalar(starAt === TOP || (starAt && starOn === 1) ? 1.15 : 1);
      F.star.quaternion.copy(cam.quaternion);
      const lit = ['phone', 'blink', 'ptalk'].includes(hf);
      F.phoneL.intensity = lit ? 1.0 : 0; if (lit) F.phoneL.position.copy(H.local(25, 18)).add(_v.set(.2, .05, .2));
    });
    post.dof.focus = cam.position.distanceTo(_v.set(0, 2.1, -1.0)); post.dof.aper = 2; post.dof.maxCoc = 3;
    renderer.toneMappingExposure = 1.25; post.bloom.strength = .3; post.bloom.threshold = .88;
  }
  return { scene, update };
}
