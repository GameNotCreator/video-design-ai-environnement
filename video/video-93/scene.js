// "La maison de famille": the cut-away attic of his grandparents' house, two identical floors. Wooden plank walls under
// the roof beams, a skylight, cardboard boxes stacked on the left, an open box in the middle, an old sofa under a white
// sheet on the right, a bare bulb. His mother (teal top) empties the attic: the house is sold, it is the last weekend.
// Phase 0, Saturday: upstairs he scrolls on the covered sofa ("J'arrive."); she kneels at the boxes and sorts alone.
// Downstairs he locks his phone, they kneel at the open box and find his childhood drawings: 1, 2, 3.
// Phase 1, Sunday night (stars in the skylight, the boxes taped shut): upstairs she sits alone on a box, he is still on
// his phone; downstairs they sit side by side on the boxes, his framed drawing of the house in her hands; he winks.
import * as THREE from 'three';
import { PX, ramp, h2, fbm, glow, woodPlanks, texOf } from './px.js';
import { mat, mesh, box } from './kit.js';
import { makePerson, walkFrame, WALK } from './people.js';
import { T, phaseAt } from './story.js';
import { seg, eio, lerp } from '/core/lib.js';

const FY = [2.25, 0];   // floor heights: [upstairs, downstairs]
function stoneTex() { const P = new PX(64, 32), R = ramp(['#1a1816', '#2a2622', '#3a342e', '#4a433a'], .45); P.fill((x, y) => { const row = y >> 3, off = (row % 2) * 6, edge = (y % 8 === 0) || ((x + off) % 12 === 0); return R(edge ? .15 : .5 + (h2(x >> 2, y >> 2, 3) - .5) * .4, x, y); }); return P.done(); }
// cardboard: a plain one, and one taped shut (a pale stripe down the middle)
function cardTex(taped, s) { const P = new PX(24, 24), R = ramp(['#5a4024', '#76552e', '#8e6a3a', '#a27c46'], .45); P.fill((x, y) => { if (taped && x >= 10 && x <= 13) return [196, 178, 140]; return R(.55 + (fbm(x * .3, y * .3, s) - .5) * .2 + (h2(x, y, s) - .5) * .1 - (y === 0 || x === 0 ? .2 : 0), x, y); }); return P.done(); }
// the white sheet over the old sofa (soft folds)
function sheetTex() { const P = new PX(32, 16), R = ramp(['#8a8a84', '#aeaca4', '#cac6bc', '#dedad0'], .45); P.fill((x, y) => R(.6 + Math.sin(x * .7 + y * .2) * .12 + (h2(x, y, 4) - .5) * .1, x, y)); return P.done(); }
// a child's drawing on paper: 0 the house (the one they keep), 1 the family, 2 the tree and the sun
function drawTex(k) {
  const P = new PX(20, 16); P.fill((x, y) => {
    let c = [236, 228, 206];
    if (y >= 13) c = [120, 170, 90];                                   // the grass
    if (k === 0) {
      if (x >= 6 && x <= 13 && y >= 8 && y <= 12 && (x === 6 || x === 13 || y === 8 || y === 12)) c = [60, 90, 170];   // walls
      if (x >= 9 && x <= 10 && y >= 10 && y <= 12) c = [140, 90, 50];  // door
      if (y >= 3 && y <= 7 && Math.abs(x - 9.5) <= (y - 2) * .95 && Math.abs(x - 9.5) >= (y - 2) * .95 - 1.2) c = [196, 110, 40];   // roof
      if (Math.hypot(x - 16.5, y - 3) < 1.8) c = [236, 196, 60];      // sun
    } else if (k === 1) {
      for (const [hx, hh] of [[5, 6], [10, 5], [14, 8]]) { if (Math.hypot(x - hx, y - hh) < 1.3) c = [70, 70, 90]; if (x === hx && y > hh + 1 && y < 13) c = [70, 70, 90]; if (y === hh + 3 && Math.abs(x - hx) <= 2) c = [70, 70, 90]; }
      if (Math.hypot(x - 17, y - 2.5) < 1.6) c = [236, 196, 60];
    } else {
      if (x >= 7 && x <= 8 && y >= 8 && y <= 12) c = [110, 70, 40];   // trunk
      if (Math.hypot(x - 7.5, y - 5.5) < 3.4) c = [70, 140, 70];       // leaves
      if (Math.hypot(x - 15.5, y - 3.5) < 2.2) c = [236, 196, 60];
    }
    return c; }); return P.done();
}
// the skylight: Saturday afternoon (a pale sky, a cloud), Sunday night (stars)
function skyTex(night) { const P = new PX(20, 16); P.fill((x, y) => { const k = y / 16;
  if (night) return h2(x, y, 3) > .93 ? [220, 226, 250] : [14 + k * 10, 18 + k * 12, 44 + k * 14];
  const cl = fbm(x * .25, y * .4, 5) > .58; return cl ? [236, 236, 232] : [150 - k * 20, 186 - k * 14, 222 - k * 8]; }); return P.done(); }

export function build() {
  const scene = new THREE.Scene(); scene.background = new THREE.Color('#070912');
  for (let i = 0; i < 40; i++) { const s = glow('#dfe8ff', .05 + h2(i, 3, 1) * .05, 1.2); s.position.set(-6 + h2(i, 1, 1) * 12, -1 + h2(i, 2, 1) * 8, -6); scene.add(s); }
  const stone = mat(stoneTex()); const found = box(3.6, 1.8, 2.6, stone); found.position.set(0, -2.05, -1.1); scene.add(found);
  const slabM = new THREE.MeshStandardMaterial({ color: '#241c18', roughness: .9 }), trimM = new THREE.MeshBasicMaterial({ color: '#d8c28e' });
  for (const y of [-.25, 2.0, 4.25]) { const s = box(3.5, .25, 2.5, slabM); s.position.set(0, y, -1.1); scene.add(s); const tr = box(3.5, .025, .02, trimM); tr.position.set(0, y + .11, .16); scene.add(tr); }
  const boxM = mat(cardTex(false, 3)), tapeM = mat(cardTex(true, 3)), sheetM = mat(sheetTex());
  const drawM = [0, 1, 2].map(k => new THREE.MeshBasicMaterial({ map: texOf(drawTex(k)), color: '#e8e8e8' }));
  const skyDay = texOf(skyTex(false)), skyNight = texOf(skyTex(true));
  const OB = [-.55, -1.38], SB2 = [.08, -1.38];   // the open box (it becomes a seat on Sunday), the second seat box
  const floors = FY.map((y0, f) => {
    const g = new THREE.Group(); g.position.y = y0; scene.add(g);
    const wood = mesh(new THREE.BoxGeometry(3.2, .02, 2.25).translate(0, .01, -1.1), mat(woodPlanks(96, 64, { pw: 6, len: 48, seed: 23 + f, cols: ['#1a120e', '#2c1e16', '#43301f', '#5a4128', '#6e5032'] }))); g.add(wood);
    const wM = mat(woodPlanks(64, 64, { pw: 8, len: 96, seed: 31 + f, nails: false, cols: ['#2a1c12', '#3c2a1a', '#4e3822', '#60462c'] }));
    const back = box(3.2, 2.0, .1, wM); back.position.set(0, 0, -2.25); g.add(back);
    for (const x of [-1.65, 1.65]) { const sw = box(.1, 2.0, 2.4, wM); sw.position.set(x, 0, -1.1); g.add(sw); }
    const beamM = new THREE.MeshStandardMaterial({ color: '#1e140c', roughness: .9 });
    for (const s of [-1, 1]) { const b = box(1.9, .08, .08, beamM); b.position.set(s * .82, 1.22, -2.16); b.rotation.z = -s * .5; g.add(b); }
    const ridge = box(.1, .5, .08, beamM); ridge.position.set(0, 1.5, -2.16); g.add(ridge);
    // the skylight (back wall, left of the ridge)
    const frM = new THREE.MeshStandardMaterial({ color: '#2a2018', roughness: .9 });
    const winM = new THREE.MeshBasicMaterial({ map: skyDay, color: '#d8d8d8' });
    const win = new THREE.Mesh(new THREE.PlaneGeometry(.5, .4), winM); win.position.set(.62, 1.28, -2.19); g.add(win);
    for (const [w, h, x, y] of [[.58, .05, .62, 1.49], [.58, .05, .62, 1.07], [.05, .46, .35, 1.28], [.05, .46, .89, 1.28]]) { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, .05), frM); b.position.set(x, y, -2.18); g.add(b); }
    // the stack of boxes on the left (taped on Sunday)
    const stack = [];
    for (const [x, y, z, w, h, d] of [[-1.3, 0, -1.9, .5, .4, .4], [-1.32, .4, -1.9, .44, .34, .38], [-1.28, 0, -1.45, .44, .36, .38], [-1.3, .74, -1.9, .36, .28, .32], [-.85, 0, -2.0, .4, .32, .3]]) {
      const b = box(w, h, d, boxM); b.position.set(x, y, z); g.add(b); stack.push(b); }
    // the open box in the middle: body, two flaps folded out; taped shut on Sunday
    const ob = box(.5, .42, .38, boxM); ob.position.set(OB[0], 0, OB[1]); g.add(ob);
    const flaps = []; for (const s of [-1, 1]) { const fl = new THREE.Mesh(new THREE.PlaneGeometry(.24, .16), boxM); fl.position.set(OB[0] + s * .33, .44, OB[1] + .02); fl.rotation.z = s * -.9; g.add(fl); flaps.push(fl); }
    const sb2 = box(.46, .42, .36, tapeM); sb2.position.set(SB2[0], 0, SB2[1]); g.add(sb2);
    // the drawings found in the box: leaning in front of it (downstairs), [x offset]
    const draws = [0, 1, 2].map(k => { const p = new THREE.Mesh(new THREE.PlaneGeometry(.25, .2), drawM[k]); p.rotation.x = -.1; p.position.set(OB[0] + [0, -.17, .17][k], .58, OB[1] + .22); p.visible = false; g.add(p); return p; });
    // the framed drawing of the house (Sunday, in her hands)
    const framed = new THREE.Group(); g.add(framed);
    const fb = box(.27, .23, .02, new THREE.MeshStandardMaterial({ color: '#4a3020', roughness: .7 })); fb.position.set(0, -.115, 0); framed.add(fb);
    const fp = new THREE.Mesh(new THREE.PlaneGeometry(.22, .18), drawM[0]); fp.position.set(0, 0, .015); framed.add(fp);
    framed.rotation.x = -.15; framed.visible = false;
    // the old sofa on the right, under a white sheet
    const base = box(1.2, .38, .55, sheetM); base.position.set(.62, 0, -1.65); g.add(base);
    const cush = box(1.14, .06, .5, sheetM); cush.position.set(.62, .38, -1.62); g.add(cush);
    const sb = box(1.2, .5, .14, sheetM); sb.position.set(.62, .38, -1.9); g.add(sb);
    for (const x of [.02, 1.22]) { const a = box(.12, .22, .55, sheetM); a.position.set(x, .38, -1.65); g.add(a); }
    const facedown = box(.08, .015, .15, new THREE.MeshStandardMaterial({ color: '#16161c', roughness: .4 })); facedown.position.set(1.12, .61, -1.55); facedown.visible = false; g.add(facedown);
    // the bare bulb on its cord, warm
    const cord = box(.01, .4, .01, new THREE.MeshBasicMaterial({ color: '#141414' })); cord.position.set(-1.0, 1.8, -1.5); g.add(cord);
    const bulb = glow('#ffd690', .26, 1.0); bulb.position.set(-1.0, 1.78, -1.5); g.add(bulb);
    const bulbL = new THREE.PointLight('#ffd8a8', 1.5, 3.0, 1.4); bulbL.position.set(-.5, 1.75, -.5); g.add(bulbL);
    const lampL = new THREE.PointLight('#ffe2c0', 2.0, 3.4, 1.3); lampL.position.set(-.1, 1.4, -.45); g.add(lampL);
    const sofaL = new THREE.PointLight('#ffe8cc', 1.3, 2.6, 1.4); sofaL.position.set(.8, 1.2, -.6); g.add(sofaL);
    // —— him, his mother ——
    const hero = makePerson({ top: 'red', bottom: 'grey', hair: 'hairDark', shoe: 'sneaker' }, {
      phone: { pose: 'phone' }, blink: { pose: 'phone', blink: 1 }, ptalk: { pose: 'phone', mouth: 1 },
      sit: { pose: 'sit', smile: 1 }, sitN: { pose: 'sit' }, stalk: { pose: 'sittalk', mouth: 1, smile: 1 }, spoint: { pose: 'sitpoint', smile: 1 },
      kneel: { pose: 'kneel', open: 1, smile: 1 }, kneelO: { pose: 'kneel', open: 1, blink: 1, smile: 1 }, kneelT: { pose: 'kneel', open: 1, mouth: 1, smile: 1 },
      sitW: { pose: 'sit', wink: 1, smile: 1 }, ...WALK,
    });
    const mum = makePerson({ top: 'teal', bottom: 'jean', hair: 'hairBrown', hairStyle: 'long', shoe: 'sneaker' }, {
      stand: { pose: 'stand' }, standS: { pose: 'stand', smile: 1 }, talk: { pose: 'talk', mouth: 1, smile: 1 }, talk0: { pose: 'talk', smile: 1 },
      kneel: { pose: 'kneel', open: 1 }, kneelB: { pose: 'kneel', open: 1, blink: 1 }, kneelS: { pose: 'kneel', open: 1, smile: 1 }, kneelT: { pose: 'kneel', open: 1, mouth: 1, smile: 1 },
      sit: { pose: 'sit' }, sitB: { pose: 'sit', blink: 1 }, sitS: { pose: 'sit', smile: 1 }, stalk: { pose: 'sittalk', mouth: 1 }, stalkS: { pose: 'sittalk', mouth: 1, smile: 1 }, sclap: { pose: 'sitclap', smile: 1 },
      ...WALK,
    });
    for (const P of [hero, mum]) { P.shadow.visible = false; g.add(P.root); }
    const phoneL = new THREE.PointLight('#8fc0ff', 1.0, 1.4, 2); g.add(phoneL);
    return { g, winM, stack, ob, flaps, sb2, draws, framed, facedown, hero, mum, phoneL };
  });
  scene.add(new THREE.HemisphereLight('#7080b0', '#1c1418', 1.3));
  const fill = new THREE.PointLight('#c0c8e8', 3.0, 20, 1.2); fill.position.set(0, 2.3, 5); scene.add(fill);
  const _v = new THREE.Vector3(), alt = (t, r, k = 0) => Math.floor(t * r + k) % 2;
  // where everyone is: him on the sofa, kneeling right of the box, seated on the second box; her in front of him, kneeling
  // left of the box, seated on the box
  const HS = [.95, 0, -1.55], HK = [-.02, 0, -1.12], MK = [-1.08, 0, -1.12], M0 = [.22, 0, -1.15];
  const MB = [OB[0], .02, OB[1] + .12], HB = [SB2[0], .02, SB2[1] + .12], MU = [-.2, 0, -1.12];
  const path = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)];

  function update(t, shot, cam, post, renderer) {
    const u = eio(seg(t, 0, T.end)); cam.position.set(0, 2.17, lerp(13.2, 12.9, u)); cam.lookAt(0, 2.17, -1); cam.fov = 24.0; cam.updateProjectionMatrix();
    const ph = phaseAt(t), verdict = t >= T.verdict;
    floors.forEach((F, f) => {
      const up = f === 0, H = F.hero, M = F.mum;
      F.winM.map = ph ? skyNight : skyDay;
      F.facedown.visible = false; F.framed.visible = false;
      F.stack.forEach(b => { b.material = ph ? tapeM : boxM; });
      F.ob.material = ph ? tapeM : boxM; F.flaps.forEach(fl => { fl.visible = ph === 0; }); F.sb2.visible = ph === 1;
      let hp = HS, hf = t % 2.9 < .1 ? 'blink' : 'phone', hflip = false, mp = M0, mf = 'talk0', mflip = false, nDraw = 0;
      if (ph === 0) {
        if (t < T.capOut) mf = alt(t, 3) ? 'talk' : 'talk0';
        if (up) {
          if (t >= T.rep && t < T.rep + 1.2 && alt(t, 3)) hf = 'ptalk';
          if (t >= T.capOut && t < T.turn) mf = 'standS';
          if (t >= T.turn) {   // she goes to the boxes alone and sorts, kneeling
            const k = seg(t, T.turn, T.again2); mp = k < 1 ? path(M0, MK, eio(k)) : MK; mflip = k < 1; mf = k < 1 ? walkFrame(t) : (t % 2.3 < .12 ? 'kneelB' : 'kneel');
          }
        } else {
          if (t >= T.lock) { hf = 'sitN'; F.facedown.visible = true; }
          if (t >= T.down) hf = 'sit';
          if (t >= T.go) {   // to the box; they kneel; the drawings come out, one, two, three
            const k = seg(t, T.go, T.kneel); hp = k < 1 ? path(HS, HK, eio(k)) : HK; hf = k < 1 ? walkFrame(t) : 'kneel'; hflip = true;
            mp = k < 1 ? path(M0, MK, eio(k)) : MK; mf = k < 1 ? walkFrame(t + .2) : 'kneelS'; mflip = k < 1;
            if (t >= T.open) {
              nDraw = t >= T.again3 ? 3 : t >= T.again2 ? 2 : 1;
              hf = alt(t, 2.2) ? 'kneel' : 'kneelO';
              if (t >= T.rep && t < T.repEnd) mf = alt(t, 4) ? 'kneelT' : 'kneelS';
              if ((t >= T.again2 && t < T.again2 + .7) || (t >= T.again3 && t < T.again3 + .7)) hf = alt(t, 4) ? 'kneelT' : 'kneelO';
            }
          }
        }
      } else {
        // Sunday night: the boxes taped; her last evening in the house
        const talking = t >= T.um && t < T.um + 1.6;
        if (up) {
          // he is still on his phone; she stands, then sits alone on the box
          const k = seg(t, T.sitBox - .5, T.sitBox); mp = t < T.sitBox - .5 ? MU : k < 1 ? path(MU, MB, eio(k)) : MB; mflip = true;
          mf = t < T.sitBox - .5 ? (talking ? (alt(t, 3) ? 'talk' : 'talk0') : 'stand') : k < 1 ? walkFrame(t) : (t % 2.6 < .12 ? 'sitB' : 'sit');
          if (t >= T.sitBox && talking) mf = alt(t, 3) ? 'stalk' : 'sit';
          if (verdict && t < T.verdict + 1.8) mf = alt(t, 3) ? 'stalk' : 'sit';
        } else {
          // side by side on the boxes, his drawing of the house in her hands; the wink
          mp = MB; hp = HB; mf = 'sitS'; hf = 'sit';
          if (talking) mf = alt(t, 3) ? 'stalkS' : 'sitS';
          if (verdict && t < T.verdict + 2.0) mf = alt(t, 3) ? 'stalkS' : 'sitS';
          if (t >= T.spin) mf = alt(t, 4) ? 'sclap' : 'sitS';
          if (t >= T.wink && t < T.wink + .7) hf = 'sitW';
          F.framed.visible = true; F.framed.position.set((MB[0] + HB[0]) / 2, .62, MB[2] + .06);
        }
      }
      H.root.position.set(...hp); H.frame(hf); H.face(cam, hflip);
      M.root.position.set(...mp); M.frame(mf); M.face(cam, mflip);
      F.draws.forEach((d, i) => { d.visible = i < nDraw; });
      const lit = ['phone', 'blink', 'ptalk'].includes(hf);
      F.phoneL.intensity = lit ? 1.0 : 0; if (lit) F.phoneL.position.copy(H.local(25, 18)).add(_v.set(.2, .05, .2));
    });
    post.dof.focus = cam.position.distanceTo(_v.set(0, 2.1, -1.0)); post.dof.aper = 2; post.dof.maxCoc = 3;
    renderer.toneMappingExposure = 1.25; post.bloom.strength = .3; post.bloom.threshold = .88;
  }
  return { scene, update };
}
