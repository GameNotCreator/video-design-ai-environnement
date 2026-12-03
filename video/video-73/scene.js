// "La patinoire": the cut-away house, two identical floors, each an open-air Christmas ice rink at dusk (the night sky
// and snowy roofs behind the boards, a lit tree, a string of lights, a lamp post, falling snow). On the left, the rubber
// mat and a bench; on the right, the ice. His little brother sits next to him in his skates: "Will you teach me?".
// Upstairs he scrolls; his brother goes onto the ice alone and falls; an hour later he sits on the bench, skates off.
// Downstairs he locks his phone, takes his brother's hands and skates backwards in front of him across the ice; an hour
// later his brother skates on his own, he claps, his brother waves.
import * as THREE from 'three';
import { PX, ramp, h2, fbm, texOf, glow, woodPlanks } from './px.js';
import { mat, mesh, box } from './kit.js';
import { makePerson, walkFrame, WALK } from './people.js';
import { T } from './story.js';
import { seg, eio, lerp, hash } from '/core/lib.js';

const FY = [2.25, 0];   // floor heights: [upstairs, downstairs]
const KID = .65;        // the little brother is drawn smaller (body) and scaled down (sprite)
function stoneTex() { const P = new PX(64, 32), R = ramp(['#1a1816', '#2a2622', '#3a342e', '#4a433a'], .45); P.fill((x, y) => { const row = y >> 3, off = (row % 2) * 6, edge = (y % 8 === 0) || ((x + off) % 12 === 0); return R(edge ? .15 : .5 + (h2(x >> 2, y >> 2, 3) - .5) * .4, x, y); }); return P.done(); }
// the sky behind the rink: dusk gradient, a few stars, snowy roofs and lit windows along the bottom
function skyTex(s) { const P = new PX(96, 64); const top = [22, 30, 62], low = [70, 74, 120];
  P.fill((x, y) => { const k = y / 63, c = [0, 1, 2].map(i => top[i] + (low[i] - top[i]) * k); if (y < 30 && h2(x, y, s) > .985) return [230, 232, 250]; return c.map(v => v + (h2(x, y, s + 1) - .5) * 4); });
  for (let x = 0; x < 96; x++) { const roof = 44 + Math.round(Math.abs(((x + 7) % 24) - 12) * .45) + ((x >> 4) % 2) * 2; for (let y = roof; y < 64; y++) P.set(x, y, y === roof || y === roof + 1 ? [214, 220, 236] : [30, 30, 44]); }
  for (let i = 0; i < 14; i++) { const x = 3 + Math.floor(h2(i, 2, s) * 88), y = 54 + Math.floor(h2(i, 3, s) * 7); P.rect(x, y, 2, 2, [240, 196, 110]); }
  return P.done(); }
function iceTex(s) { const P = new PX(64, 64); P.fill((x, y) => { const n = (fbm(x * .08, y * .08, s) - .5) * 26 + (h2(x, y, s) - .5) * 6; return [196 + n, 216 + n, 232 + n * .6]; });
  for (let i = 0; i < 18; i++) { const cx = h2(i, 1, s) * 64, cy = h2(i, 2, s) * 64, r = 6 + h2(i, 3, s) * 16, a0 = h2(i, 4, s) * 6; for (let a = 0; a < 1.4; a += .03) { const x = Math.round(cx + Math.cos(a0 + a) * r), y = Math.round(cy + Math.sin(a0 + a) * r * .5); if (x >= 0 && x < 64 && y >= 0 && y < 64) P.set(x, y, [238, 244, 250]); } }
  return P.done(); }
function matTex(s) { const P = new PX(32, 32); P.fill((x, y) => (x % 16 === 0 || y % 16 === 0) ? [34, 38, 48] : [56 + (h2(x, y, s) - .5) * 10, 62, 74]); return P.done(); }
// the rink boards: white panels, blue cap, no words
function boardsTex() { const P = new PX(64, 12); P.fill((x, y) => y < 2 ? [40, 70, 130] : (x % 16 === 0) ? [170, 176, 186] : [226 + (h2(x, y, 4) - .5) * 8, 230, 236]); return P.done(); }
const rbox = (w, h, d, m) => { const g = new THREE.BoxGeometry(w, h, d); g.translate(0, h / 2, 0); const me = new THREE.Mesh(g, m); me.castShadow = me.receiveShadow = true; return me; };
const std = c => new THREE.MeshStandardMaterial({ color: c, roughness: .9 });
const BULBS = ['#ffe2a0', '#a8d8ff', '#b8f0b0', '#ffd27a', '#ffffff'];

export function build() {
  const scene = new THREE.Scene(); scene.background = new THREE.Color('#070912');
  for (let i = 0; i < 40; i++) { const s = glow('#dfe8ff', .05 + h2(i, 3, 1) * .05, 1.2); s.position.set(-6 + h2(i, 1, 1) * 12, -1 + h2(i, 2, 1) * 8, -6); scene.add(s); }
  const found = box(3.6, 1.8, 2.6, mat(stoneTex())); found.position.set(0, -2.05, -1.1); scene.add(found);
  const slabM = new THREE.MeshStandardMaterial({ color: '#241c18', roughness: .9 }), trimM = new THREE.MeshBasicMaterial({ color: '#d8c28e' });
  for (const y of [-.25, 2.0, 4.25]) { const s = box(3.5, .25, 2.5, slabM); s.position.set(0, y, -1.1); scene.add(s); const tr = box(3.5, .025, .02, trimM); tr.position.set(0, y + .11, .16); scene.add(tr); }
  const floors = FY.map((y0, f) => {
    const g = new THREE.Group(); g.position.y = y0; scene.add(g);
    // the sky (back and right), the chalet's wooden wall (left)
    const skyM = new THREE.MeshBasicMaterial({ map: texOf(skyTex(3 + f)) });
    const back = box(3.2, 2.0, .1, skyM); back.position.set(0, 0, -2.25); g.add(back);
    const right = box(.1, 2.0, 2.4, skyM); right.position.set(1.65, 0, -1.1); g.add(right);
    const left = box(.1, 2.0, 2.4, mat(woodPlanks(48, 48, { pw: 4, len: 40, seed: 5 + f }))); left.position.set(-1.65, 0, -1.1); g.add(left);
    // the floor: rubber mat on the left, ice on the right
    const matF = mesh(new THREE.BoxGeometry(1.1, .02, 2.25).translate(-1.05, .01, -1.1), mat(matTex(2 + f))); g.add(matF);
    const ice = mesh(new THREE.BoxGeometry(2.1, .02, 2.25).translate(.55, .01, -1.1), new THREE.MeshStandardMaterial({ map: texOf(iceTex(7 + f)), roughness: .35, metalness: .05 })); g.add(ice);
    // the boards along the back of the ice, a short return at the gate
    const bM = new THREE.MeshStandardMaterial({ map: texOf(boardsTex()), roughness: .6 });
    const boards = rbox(2.1, .42, .06, bM); boards.position.set(.55, 0, -2.12); g.add(boards);
    const ret = rbox(.06, .42, .3, bM); ret.position.set(-.5, 0, -1.98); g.add(ret);
    // the tree behind the boards, its lights and star
    const treeM = std('#1c3a2a');
    for (const [r, h, y] of [[.42, .55, .35], [.34, .5, .7], [.24, .45, 1.02], [.14, .35, 1.3]]) { const c = new THREE.Mesh(new THREE.ConeGeometry(r, h, 10), treeM); c.position.set(1.08, y + h / 2, -2.18); g.add(c); }
    const trunk = rbox(.06, .35, .06, std('#3a2818')); trunk.position.set(1.08, 0, -2.18); g.add(trunk);
    const treeLights = [];
    for (let i = 0; i < 16; i++) { const k = i / 15, y = .45 + k * 1.05, r = .38 * (1 - k * .8), a = i * 2.2; const b = glow(BULBS[i % BULBS.length], .07, 1.2); b.position.set(1.08 + Math.sin(a) * r, y, -2.18 + Math.abs(Math.cos(a)) * r * .6 + .02); g.add(b); treeLights.push(b); }
    const star = glow('#ffe6a0', .2, 1.6); star.position.set(1.08, 1.72, -2.1); g.add(star);
    // the string of lights across the top
    const strLights = [];
    for (let i = 0; i < 22; i++) { const k = i / 21, x = -1.5 + k * 3.0, y = 1.86 - Math.sin(Math.PI * ((k * 3) % 1)) * .12; const b = glow(BULBS[i % BULBS.length], .08, 1.3); b.position.set(x, y, -2.05); g.add(b); strLights.push(b); }
    // the lamp post by the bench
    const pole = rbox(.04, 1.55, .04, std('#1e2026')); pole.position.set(-1.48, 0, -2.0); g.add(pole);
    const lampG = glow('#ffd9a0', .45, 1.4); lampG.position.set(-1.48, 1.58, -1.98); g.add(lampG);
    // the bench
    const bench = rbox(.8, .05, .32, std('#7a5a3c')); bench.position.set(-.95, .4, -1.84); g.add(bench);
    for (const lx of [-1.3, -.6]) { const l = rbox(.04, .4, .28, std('#2a2a30')); l.position.set(lx, 0, -1.84); g.add(l); }
    const backr = rbox(.8, .2, .03, std('#6a4c32')); backr.position.set(-.95, .55, -1.99); g.add(backr);
    // falling snow (from the open sky), seeded per flake
    const snow = []; for (let i = 0; i < 26; i++) { const s = glow('#f4f8ff', .035 + h2(i, 5, f) * .02, 1.0); g.add(s); snow.push(s); }
    // lights: a warm fill from the front (on the faces), the lamp, the cool sky over the ice
    const lightF = new THREE.PointLight('#ffe8cc', 2.4, 3.6, 1.3); lightF.position.set(0, 1.35, -.45); g.add(lightF);
    const lampL = new THREE.PointLight('#ffd9a0', 1.3, 2.4, 1.4); lampL.position.set(-1.3, 1.4, -1.6); g.add(lampL);
    const iceL = new THREE.PointLight('#c8d8ff', 1.2, 3.2, 1.3); iceL.position.set(.6, 1.6, -1.3); g.add(iceL);
    const treeL = new THREE.PointLight('#ffe2b0', .6, 1.8, 1.5); treeL.position.set(1.05, .9, -1.9); g.add(treeL);
    // —— him and his little brother ——
    const hero = makePerson({ top: 'red', bottom: 'grey', hair: 'hairDark', shoe: 'sneaker', buds: f === 0 }, {
      phone: { pose: 'phone' }, pblink: { pose: 'phone', blink: 1 }, sit: { pose: 'sit' }, ssmile: { pose: 'sit', smile: 1 },
      stand: { pose: 'stand' }, smile: { pose: 'stand', smile: 1 }, hold: { pose: 'push', smile: 1 }, hold2: { pose: 'push', smile: 1, step: 1 },
      clap: { pose: 'clap', smile: 1 }, clap2: { pose: 'clap', smile: 1, step: 1 }, wave: { pose: 'wave', smile: 1 }, ...WALK,
    });
    const bro = makePerson({ top: 'teal', bottom: 'navy', hair: 'hairBrown', small: 6, shoe: 'white' }, {
      sit: { pose: 'sit' }, sitS: { pose: 'sit', smile: 1 }, ask: { pose: 'sittalk', mouth: 1 }, ask2: { pose: 'sittalk' }, sad: { pose: 'sit', blink: 1, bob: 1 },
      stand: { pose: 'stand' }, standS: { pose: 'stand', smile: 1 }, hold: { pose: 'push', smile: 1 }, hold2: { pose: 'push', smile: 1, step: 1 }, holdw: { pose: 'push', bob: 1 },
      fall: { pose: 'kneel', blink: 1 }, wave: { pose: 'wave', smile: 1, mouth: 1 }, wave2: { pose: 'wave', smile: 1 }, ...WALK,
    });
    bro.root.scale.setScalar(KID);
    for (const P of [hero, bro]) { P.shadow.visible = false; g.add(P.root); }
    const phoneL = new THREE.PointLight('#8fc0ff', 1.0, 1.4, 2); g.add(phoneL);
    return { g, skyM, treeLights, star, strLights, lampG, snow, iceL, hero, bro, phoneL };
  });
  scene.add(new THREE.HemisphereLight('#7080b0', '#1c1418', 1.3));
  const fill = new THREE.PointLight('#c0c8e8', 3.0, 20, 1.2); fill.position.set(0, 2.3, 5); scene.add(fill);
  const _v = new THREE.Vector3(), alt = (t, r, k = 0) => Math.floor(t * r + k) % 2;
  const path = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)];
  // the bench: him on the right, his brother on the left (raised so the small body sits on the seat)
  const BENCH_H = [-.72, .02, -1.62], BENCH_B = [-1.16, .14, -1.64], STAND_B = [-1.16, 0, -1.6];
  const ICE_H0 = [.02, 0, -1.5], ICE_B0 = [-.4, 0, -1.52], ICE_H1 = [1.14, 0, -1.5], ICE_B1 = [.72, 0, -1.52];
  const ICE_U = [.3, 0, -1.55], ICE_U2 = [.5, 0, -1.55];
  const WATCH = [-.26, 0, -1.48], LAP = [[1.18, 0, -1.78], [.22, 0, -1.8], [.62, 0, -1.6], [.98, 0, -1.6]];
  const walk = (t, a, b, k0, k1, fr = walkFrame) => t >= k0 && t < k1 ? { p: path(a, b, eio(seg(t, k0, k1)) * .15 + seg(t, k0, k1) * .85), f: fr(t), flip: b[0] < a[0] } : null;
  const glideF = t => (Math.floor(t * 2.2) % 2) ? 'w1' : 'w3';   // a slow skating stride

  function update(t, shot, cam, post, renderer) {
    const u = eio(seg(t, 0, T.end)); cam.position.set(0, 2.17, lerp(13.2, 12.9, u)); cam.lookAt(0, 2.17, -1); cam.fov = 24.0; cam.updateProjectionMatrix();
    const late = seg(t, T.hour - .2, T.hour + .2);   // an hour later: darker sky, brighter lights
    floors.forEach((F, f) => {
      const up = f === 0, H = F.hero, B = F.bro;
      F.skyM.color.setScalar(lerp(1, .62, late));
      F.treeLights.forEach((b, i) => b.material.opacity = (.7 + .3 * late) * (.75 + .25 * Math.sin(t * 2.4 + i * 1.7)));
      F.strLights.forEach((b, i) => b.material.opacity = (.75 + .25 * late) * (.8 + .2 * Math.sin(t * 1.9 + i * 2.3)));
      F.iceL.intensity = lerp(1.2, .9, late);
      F.snow.forEach((s, i) => { const k = (t * (.16 + hash(i * 3.1 + f) * .08) + hash(i * 7.7 + f)) % 1; s.position.set(-1.5 + hash(i * 1.3 + f) * 3.0 + Math.sin(t * .8 + i) * .05, 2.0 - k * 2.0, -2.0 + hash(i * 5.9 + f) * 1.4); });
      let hp = BENCH_H, hf = t % 2.9 < .1 ? 'pblink' : 'phone', hflip = false;
      let bp = BENCH_B, bf = t < 3.2 ? (alt(t, 4) ? 'ask' : 'ask2') : 'sit', bflip = false;
      if (t < T.hour) {
        if (up) {
          // he scrolls; his brother waits, then goes onto the ice alone and falls
          const w = walk(t, STAND_B, ICE_U, T.alone + .2, T.fall - .3, t2 => glideF(t2));
          if (t >= T.alone && t < T.alone + .2) { bp = STAND_B; bf = 'stand'; }
          else if (w) { bp = w.p; bf = w.f; bflip = false; }
          else if (t >= T.fall - .3) { const k = seg(t, T.fall - .3, T.fall); bp = path(ICE_U, ICE_U2, k); bf = t < T.fall ? 'holdw' : 'fall'; bflip = false; }
        } else {
          // he locks his phone, stands, takes his brother's hands and skates backwards in front of him
          if (t >= T.lock && t < T.stand) hf = 'sit';
          else if (t >= T.stand && t < T.hands) { hf = 'smile'; hflip = true; }
          if (t >= T.stand + .1 && t < T.hands) { bp = STAND_B; bf = 'standS'; }
          const wh = walk(t, BENCH_H, ICE_H0, T.hands, T.ice), wb = walk(t, STAND_B, ICE_B0, T.hands + .05, T.ice);
          if (wh) { hp = wh.p; hf = wh.f; hflip = false; }
          if (wb) { bp = wb.p; bf = wb.f; bflip = false; }
          if (t >= T.ice) { const k = eio(seg(t, T.ice, T.hour - .1)); hp = path(ICE_H0, ICE_H1, k); bp = path(ICE_B0, ICE_B1, k); hflip = true; hf = alt(t, 1.6) ? 'hold' : 'hold2'; bflip = false; bf = alt(t, 1.6, .5) ? 'hold' : (t % 3.1 < .25 ? 'holdw' : 'hold2'); }
        }
      } else if (up) {
        // an hour later: his brother back on the bench, skates off; he scrolls on
        bp = BENCH_B; bflip = false; bf = t >= 9.4 && t < 12.4 ? (alt(t, 4) ? 'ask' : 'ask2') : 'sad';
      } else {
        // an hour later: his brother skates a lap on his own; he watches, claps; his brother waves
        hp = WATCH; hflip = false; hf = t >= T.clap && t < T.clap + .8 ? (alt(t, 6) ? 'clap' : 'clap2') : t >= T.verdict && t < 15.6 ? (alt(t, 5) ? 'clap' : 'clap2') : 'smile';
        const l1 = walk(t, LAP[0], LAP[1], T.lap, 10.7, glideF), l2 = walk(t, LAP[1], LAP[2], 10.9, 12.1, glideF), l3 = walk(t, LAP[2], LAP[3], 13.2, 13.9, glideF);
        if (t < T.lap) { bp = LAP[0]; bf = 'standS'; bflip = true; }
        else if (l1) { bp = l1.p; bf = l1.f; bflip = true; }
        else if (t < 10.9) { bp = LAP[1]; bf = 'standS'; bflip = false; }
        else if (l2) { bp = l2.p; bf = l2.f; bflip = false; }
        else if (t < 13.2) { bp = LAP[2]; bf = 'standS'; bflip = true; }
        else if (l3) { bp = l3.p; bf = l3.f; bflip = false; }
        else { bp = LAP[3]; bflip = true; bf = t < 16.97 ? (alt(t, 3) ? 'wave' : 'wave2') : 'standS'; }
      }
      H.root.position.set(...hp); H.frame(hf); H.face(cam, hflip);
      B.root.position.set(...bp); B.frame(bf); B.face(cam, bflip);
      const plit = ['phone', 'pblink'].includes(hf);
      F.phoneL.intensity = plit ? 1.0 : 0; if (plit) F.phoneL.position.copy(H.local(25, 18)).add(_v.set(.2, .05, .2));
    });
    post.dof.focus = cam.position.distanceTo(_v.set(0, 2.1, -1.0)); post.dof.aper = 2; post.dof.maxCoc = 3;
    renderer.toneMappingExposure = 1.25; post.bloom.strength = .3; post.bloom.threshold = .88;
  }
  return { scene, update };
}
