// "Le coloc malade": the cut-away house, two identical floors, the shared flat in the evening. A sofa on the left (the
// sick one sits there under a blanket, a box of tissues on the side table), a small table on the right where he scrolls,
// the kitchen counter at the back right (a kettle, a pot). Upstairs he scrolls and answers "Two seconds…". Downstairs he
// locks his phone, makes tea and sits with his roommate. A week later he is the one under the blanket: upstairs his
// roommate scrolls at the table; downstairs his roommate brings him a bowl of soup.
import * as THREE from 'three';
import { PX, ramp, hex, h2, fbm, texOf, glow, woodPlanks } from './px.js';
import { mat, mesh, box } from './kit.js';
import { makePerson, walkFrame, WALK } from './people.js';
import { T, phaseAt } from './story.js';
import { seg, eio, lerp } from '/core/lib.js';

const FY = [2.25, 0];   // floor heights: [upstairs, downstairs]
function stoneTex() { const P = new PX(64, 32), R = ramp(['#1a1816', '#2a2622', '#3a342e', '#4a433a'], .45); P.fill((x, y) => { const row = y >> 3, off = (row % 2) * 6, edge = (y % 8 === 0) || ((x + off) % 12 === 0); return R(edge ? .15 : .5 + (h2(x >> 2, y >> 2, 3) - .5) * .4, x, y); }); return P.done(); }
function wallpaperTex(s) { const P = new PX(64, 64), R = ramp(['#3e4a44', '#4a5850', '#58665c', '#667468'], .45); P.fill((x, y) => { const f = (x % 16 === 0); return f ? [96, 112, 100] : R(.55 + (fbm(x * .2, y * .2, s) - .5) * .15 + (h2(x, y, s) - .5) * .08, x, y); }); return P.done(); }
function sofaTex() { const P = new PX(32, 16), R = ramp(['#4a3a2e', '#5e4a3a', '#745c48', '#8a6e56'], .45); P.fill((x, y) => R(.5 + (h2(x, y, 5) - .5) * .25 - (x % 8 === 0 ? .2 : 0), x, y)); return P.done(); }
function blanketTex() { const P = new PX(32, 16), R = ramp(['#3a4a6a', '#4a5c80', '#5c6e94', '#7080a8'], .45); P.fill((x, y) => R(.5 + ((x >> 2) + (y >> 2)) % 2 * .25 - .1 + (h2(x, y, 8) - .5) * .1, x, y)); return P.done(); }

export function build() {
  const scene = new THREE.Scene(); scene.background = new THREE.Color('#070912');
  for (let i = 0; i < 40; i++) { const s = glow('#dfe8ff', .05 + h2(i, 3, 1) * .05, 1.2); s.position.set(-6 + h2(i, 1, 1) * 12, -1 + h2(i, 2, 1) * 8, -6); scene.add(s); }
  const stone = mat(stoneTex()); const found = box(3.6, 1.8, 2.6, stone); found.position.set(0, -2.05, -1.1); scene.add(found);
  const slabM = new THREE.MeshStandardMaterial({ color: '#241c18', roughness: .9 }), trimM = new THREE.MeshBasicMaterial({ color: '#d8c28e' });
  for (const y of [-.25, 2.0, 4.25]) { const s = box(3.5, .25, 2.5, slabM); s.position.set(0, y, -1.1); scene.add(s); const tr = box(3.5, .025, .02, trimM); tr.position.set(0, y + .11, .16); scene.add(tr); }
  const sofaM = mat(sofaTex()), blanketM = mat(blanketTex());
  const floors = FY.map((y0, f) => {
    const g = new THREE.Group(); g.position.y = y0; scene.add(g);
    const wood = mesh(new THREE.BoxGeometry(3.2, .02, 2.25).translate(0, .01, -1.1), mat(woodPlanks(96, 64, { pw: 6, len: 48, seed: 3 + f, cols: ['#1a120e', '#2c1e16', '#43301f', '#5a4128', '#6e5032'] }))); g.add(wood);
    const wM = mat(wallpaperTex(2 + f));
    const back = box(3.2, 2.0, .1, wM); back.position.set(0, 0, -2.25); g.add(back);
    for (const x of [-1.65, 1.65]) { const sw = box(.1, 2.0, 2.4, wM); sw.position.set(x, 0, -1.1); g.add(sw); }
    const frM = new THREE.MeshStandardMaterial({ color: '#2a2018', roughness: .9 });
    const win = new THREE.Mesh(new THREE.PlaneGeometry(.6, .5), new THREE.MeshBasicMaterial({ color: '#1e2a52' })); win.position.set(-.35, 1.42, -2.19); g.add(win);
    for (const [w, h, x, y] of [[.68, .05, -.35, 1.67], [.68, .05, -.35, 1.17], [.05, .55, -.67, 1.42], [.05, .55, -.03, 1.42]]) { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, .05), frM); b.position.set(x, y, -2.18); g.add(b); }
    const woodM = mat(woodPlanks(48, 48, { pw: 48, len: 96, seed: 6 + f, nails: false, cols: ['#1e140e', '#33231a', '#4a3424', '#5e4430'] }));
    // the sofa, the side table (tissues, then the mug / the bowl)
    const base = box(1.3, .38, .55, sofaM); base.position.set(-.35, 0, -1.55); g.add(base);
    const cush = box(1.24, .06, .5, sofaM); cush.position.set(-.35, .38, -1.52); g.add(cush);
    const bk = box(1.3, .5, .14, sofaM); bk.position.set(-.35, .38, -1.8); g.add(bk);
    for (const x of [-.96, .26]) { const a = box(.12, .22, .55, sofaM); a.position.set(x, .38, -1.55); g.add(a); }
    const st = box(.3, .46, .3, woodM); st.position.set(-1.3, 0, -1.5); g.add(st);
    const tissues = box(.14, .07, .09, new THREE.MeshStandardMaterial({ color: '#d8e0ec', roughness: .9 })); tissues.position.set(-1.32, .46, -1.55); g.add(tissues);
    const mug = new THREE.Mesh(new THREE.CylinderGeometry(.035, .03, .08, 12), new THREE.MeshStandardMaterial({ color: '#e8e0d0', roughness: .6 })); mug.position.set(-1.22, .5, -1.42); mug.visible = false; g.add(mug);
    const steam = glow('#ffffff', .06, .5); steam.position.set(-1.22, .62, -1.42); steam.visible = false; g.add(steam);
    const bowl = new THREE.Group(); const bw = new THREE.Mesh(new THREE.CylinderGeometry(.07, .05, .05, 14), new THREE.MeshStandardMaterial({ color: '#efe9dc', roughness: .5 })); bowl.add(bw);
    const soup = new THREE.Mesh(new THREE.CylinderGeometry(.062, .062, .01, 14), new THREE.MeshStandardMaterial({ color: '#d8a040', roughness: .6 })); soup.position.y = .022; bowl.add(soup); bowl.visible = false; g.add(bowl);
    const blanket = box(.46, .5, .16, blanketM); blanket.position.set(-.4, .4, -1.36); g.add(blanket);   // round his shoulders
    // the small table and chair on the right, the kitchen counter behind
    const top = new THREE.Mesh(new THREE.CylinderGeometry(.24, .24, .03, 16), woodM); top.position.set(.95, .7, -1.25); g.add(top);
    const tl = box(.04, .7, .04, woodM); tl.position.set(.95, 0, -1.25); g.add(tl);
    const chair = box(.34, .04, .34, woodM); chair.position.set(.55, .42, -1.2); g.add(chair);
    const cl = box(.03, .42, .03, woodM); cl.position.set(.55, 0, -1.2); g.add(cl);
    const facedown = box(.08, .015, .15, new THREE.MeshStandardMaterial({ color: '#16161c', roughness: .4 })); facedown.position.set(.98, .725, -1.2); facedown.visible = false; g.add(facedown);
    const counter = box(1.0, .85, .38, new THREE.MeshStandardMaterial({ color: '#c8c2b4', roughness: .6 })); counter.position.set(1.05, 0, -2.0); g.add(counter);
    const kettle = new THREE.Mesh(new THREE.CylinderGeometry(.07, .08, .14, 12), new THREE.MeshStandardMaterial({ color: '#8a9098', roughness: .4, metalness: .4 })); kettle.position.set(.68, .92, -2.0); g.add(kettle);
    const pot = new THREE.Mesh(new THREE.CylinderGeometry(.1, .1, .1, 14), new THREE.MeshStandardMaterial({ color: '#3a3a42', roughness: .5, metalness: .3 })); pot.position.set(1.25, .9, -2.0); g.add(pot);
    const kSteam = glow('#ffffff', .05, .5); kSteam.position.set(.68, 1.06, -1.95); kSteam.visible = false; g.add(kSteam);
    const lampG = glow('#ffc070', .3, 1.0); lampG.position.set(-1.3, .95, -1.5); g.add(lampG);
    const lampL = new THREE.PointLight('#ffd8a0', 2.6, 3.4, 1.3); lampL.position.set(-.2, 1.35, -.5); g.add(lampL);
    const kitL = new THREE.PointLight('#fff0d8', .9, 2.4, 1.4); kitL.position.set(.9, 1.75, -.9); g.add(kitL);
    // —— him, his roommate ——
    const frames = {
      phone: { pose: 'phone' }, blink: { pose: 'phone', blink: 1 }, ptalk: { pose: 'phone', mouth: 1 },
      sit: { pose: 'sit', smile: 1 }, talk: { pose: 'sittalk', mouth: 1, smile: 1 }, sick: { pose: 'sit', blink: 1, bob: 1 }, sicktalk: { pose: 'sittalk', mouth: 1 },
      stand: { pose: 'stand', smile: 1 }, standtalk: { pose: 'talk', mouth: 1, smile: 1 }, ...WALK,
    };
    const hero = makePerson({ top: 'red', bottom: 'grey', hair: 'hairDark', shoe: 'sneaker' }, frames);
    const mate = makePerson({ top: 'purple', bottom: 'grey', hair: 'hairBlond', shoe: 'sneaker' }, frames);
    for (const P of [hero, mate]) { P.shadow.visible = false; g.add(P.root); }
    const phoneL = new THREE.PointLight('#8fc0ff', 1.0, 1.4, 2); g.add(phoneL);
    const phoneL2 = new THREE.PointLight('#8fc0ff', 0, 1.4, 2); g.add(phoneL2);
    return { g, mug, steam, bowl, blanket, facedown, kSteam, hero, mate, phoneL, phoneL2 };
  });
  scene.add(new THREE.HemisphereLight('#7080b0', '#1c1418', 1.3));
  const fill = new THREE.PointLight('#c0c8e8', 3.0, 20, 1.2); fill.position.set(0, 2.3, 5); scene.add(fill);
  const _v = new THREE.Vector3(), alt = (t, r, k = 0) => Math.floor(t * r + k) % 2;
  const SOFA = [-.45, 0, -1.5], SOFA2 = [.05, 0, -1.5], TABLE = [.55, .02, -1.2], COUNTER = [1.2, 0, -1.7], BYSOFA = [.4, 0, -1.2];
  const path = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)];

  function update(t, shot, cam, post, renderer) {
    const u = eio(seg(t, 0, T.end)); cam.position.set(0, 2.17, lerp(13.2, 12.9, u)); cam.lookAt(0, 2.17, -1); cam.fov = 24.0; cam.updateProjectionMatrix();
    const ph = phaseAt(t), week = t >= T.week;
    floors.forEach((F, f) => {
      const up = f === 0, H = F.hero, M = F.mate;
      F.mug.visible = F.steam.visible = false; F.bowl.visible = false; F.facedown.visible = false; F.kSteam.visible = false;
      let hp = TABLE, hf = t % 2.9 < .1 ? 'blink' : 'phone', mp = SOFA, mf = alt(t, .8) ? 'sick' : 'sit', hflip = false, mflip = false;
      if (!week) {
        // the roommate is sick on the sofa, under the blanket
        mf = 'sick'; F.blanket.position.set(SOFA[0] + .03, .4, SOFA[2] + .13);
        if (up) {
          if (t >= 3.3 && t < 5.9) mf = alt(t, 3) ? 'sicktalk' : 'sick';
          if (t >= 6.0 && t < 8.4 && alt(t, 3)) hf = 'ptalk';
        } else {
          if (t >= T.lock) F.facedown.visible = true;
          if (t >= T.lock && t < T.kettle) hf = 'sit';
          else if (t >= T.kettle && t < T.tea) { const k = seg(t, T.kettle, T.kettle + .6); hp = path(TABLE, COUNTER, k); hf = k < 1 ? walkFrame(t) : 'stand'; F.kSteam.visible = t > 2.4; }
          else if (t >= T.tea) {   // the tea on the side table; he sits beside him
            const k = seg(t, T.tea, T.tea + .8); hp = k < 1 ? path(COUNTER, SOFA2, k) : SOFA2; hf = k < 1 ? walkFrame(t) : (alt(t, 2.5) ? 'talk' : 'sit');
            hflip = k < 1; F.mug.visible = F.steam.visible = t >= T.tea + .8;
            mf = t >= 3.3 && t < 5.9 && alt(t, 3) ? 'sicktalk' : (alt(t, 2.5, 1) ? 'sit' : 'sick');
          }
        }
      } else {
        // a week later: he is the one under the blanket
        hp = SOFA; hf = t >= 8.8 && t < 11.4 && alt(t, 3) ? 'sicktalk' : 'sick'; F.blanket.position.set(SOFA[0] + .03, .4, SOFA[2] + .13);
        if (up) {
          mp = TABLE; mf = t >= 11.5 && t < 14.0 && alt(t, 3) ? 'ptalk' : (t % 2.7 < .1 ? 'blink' : 'phone');
        } else {
          const k = seg(t, T.soup, T.soup + .9); mp = k < 1 ? path(COUNTER, BYSOFA, k) : BYSOFA; mf = k > 0 && k < 1 ? walkFrame(t) : (t >= 14.2 && t < 16.9 && alt(t, 3) ? 'standtalk' : 'stand'); mflip = true;
          F.bowl.visible = t >= T.soup; F.bowl.position.set(mp[0] - .16, .58, mp[2] + .08);
          if (t >= T.verdict) { hf = alt(t, 2.5) ? 'sit' : 'talk'; }
          F.steam.visible = t >= T.soup; F.steam.position.set(mp[0] - .16, .7, mp[2] + .08);
        }
      }
      H.root.position.set(...hp); H.frame(hf); H.face(cam, hflip);
      M.root.position.set(...mp); M.frame(mf); M.face(cam, mflip);
      const lit = ['phone', 'blink', 'ptalk'].includes(hf), lit2 = ['phone', 'blink', 'ptalk'].includes(mf);
      F.phoneL.intensity = lit ? 1.0 : 0; if (lit) F.phoneL.position.copy(H.local(25, 18)).add(_v.set(.2, .05, .2));
      F.phoneL2.intensity = lit2 ? 1.0 : 0; if (lit2) F.phoneL2.position.copy(M.local(25, 18)).add(_v.set(.2, .05, .2));
    });
    post.dof.focus = cam.position.distanceTo(_v.set(0, 2.1, -1.0)); post.dof.aper = 2; post.dof.maxCoc = 3;
    renderer.toneMappingExposure = 1.25; post.bloom.strength = .3; post.bloom.threshold = .88;
  }
  return { scene, update };
}
