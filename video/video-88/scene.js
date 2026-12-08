// "La première neige": the cut-away building, two floors, two sets. His room in the residence at midnight (dark blue
// walls, a wooden floor, his bed under the window on the right, the night and the falling snow through the glass, his
// desk and its lamp on the left, the door in the back wall). The yard of the residence (the façade with its windows,
// his own window up on the right, the snow on the ground, a lamp post, snowy roofs on the right, snow falling).
// Phase 0, midnight: a snowball bursts on his window. Upstairs he scrolls on the edge of his bed, a second snowball
// hits the glass; downstairs he locks his phone, goes to the window, waves, runs out of the door.
// Phase 1, the yard: upstairs Léo and Sarah throw a snowball, roll a snowman, take the photo without him, his window
// lit blue above them, then dark; downstairs the snowball fight with him, the snowman built together, the three of
// them in the photo, then snow thrown in the air.
import * as THREE from 'three';
import { PX, ramp, h2, fbm, texOf, glow, woodPlanks } from './px.js';
import { mat, mesh, box } from './kit.js';
import { makePerson, walkFrame, WALK } from './people.js';
import { T, phaseAt } from './story.js';
import { seg, ss, eio, eo, lerp, hash } from '/core/lib.js';

const FY = [2.25, 0];   // floor heights: [upstairs, downstairs]
function stoneTex() { const P = new PX(64, 32), R = ramp(['#1a1816', '#2a2622', '#3a342e', '#4a433a'], .45); P.fill((x, y) => { const row = y >> 3, off = (row % 2) * 6, edge = (y % 8 === 0) || ((x + off) % 12 === 0); return R(edge ? .15 : .5 + (h2(x >> 2, y >> 2, 3) - .5) * .4, x, y); }); return P.done(); }
function roomWallTex(s) { const P = new PX(48, 48), R = ramp(['#1c2030', '#262c40', '#323a52', '#3e4862'], .45);
  P.fill((x, y) => y >= 45 ? [26, 22, 20] : R(.5 + (fbm(x * .2, y * .2, s) - .5) * .25 + (h2(x, y, s) - .5) * .1, x, y)); return P.done(); }
function blanketTex() { const P = new PX(48, 30), R = ramp(['#1c2236', '#2a3350', '#3c4870', '#56658e'], .45); P.fill((x, y) => R(.5 + .2 * Math.sin(x * .5 + Math.sin(y * .3) * 2) + (h2(x, y, 4) - .5) * .2 + ((x + y) % 8 === 0 ? -.15 : 0), x, y)); return P.done(); }
// through his window: the night, the snowy roofs across the yard, a few lit windows
function nightTex(s = 5) { const P = new PX(24, 20); P.fill((x, y) => { const k = y / 20; let c = [18 + k * 14, 24 + k * 16, 54 + k * 18];
  const roof = 11 - Math.round(h2(x >> 2, 1, s) * 4); if (y > roof) c = [16, 18, 30]; if (y === roof + 1 || y === roof + 2) c = [206, 214, 232];
  if (y > roof + 3 && h2(x >> 1, y >> 1, s + 2) > .8) c = [220, 180, 110]; return c; }); return P.done(); }
// a snowball burst on the glass: a white star of snow, a few drips
function splatTex() { const P = new PX(16, 16); P.fill(() => [0, 0, 0, 0]);
  for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) { const dx = x - 7.5, dy = y - 6.5, r = Math.hypot(dx, dy), a = Math.atan2(dy, dx), edge = 4.2 + 1.6 * Math.sin(a * 5 + 1) + (h2(x, y, 2) - .5) * 1.2;
    if (r < edge) P.set(x, y, r < 2.5 ? [250, 252, 255, 255] : [226, 234, 246, 255]); }
  for (const x of [5, 9, 11]) for (let y = 10; y < 10 + (x % 3) + 2; y++) P.set(x, y, [214, 224, 240, 255]);
  return P.done(); }
// the façade of the residence: pale render, two rows of windows (some lit, some dark), a cornice
function facadeTex(s) { const P = new PX(64, 48), R = ramp(['#3a3a44', '#4c4c58', '#5e5e6a', '#70707c'], .45);
  P.fill((x, y) => { const wx = x % 16, wy = y % 22; if (y < 2) return [190, 196, 210]; if (y === 2) return [60, 60, 70];
    if (wx >= 4 && wx <= 11 && wy >= 6 && wy <= 16 && y < 44) { const lit = h2(x >> 4, y / 22 | 0, s) > .55; if (wx === 4 || wx === 11 || wy === 6 || wy === 16) return [34, 32, 36]; if (wy === 7) return [214, 220, 236]; return lit ? [200, 160, 96] : [22, 26, 40]; }
    return R(.5 + (fbm(x * .2, y * .2, s) - .5) * .25 + (h2(x, y, s) - .5) * .08 - (y >= 44 ? .2 : 0), x, y); }); return P.done(); }
// fresh snow on the ground: blue-white with soft drifts and a few footprints
function snowTex(s) { const P = new PX(64, 64); P.fill((x, y) => { const n = (fbm(x * .1, y * .1, s) - .5) * 30 + (h2(x, y, s) - .5) * 8; return [206 + n, 214 + n, 232 + n * .6]; });
  for (let i = 0; i < 16; i++) { const x = Math.floor(h2(i, 1, s) * 60), y = Math.floor(h2(i, 2, s) * 60); P.rect(x, y, 2, 3, [170, 180, 204]); }
  return P.done(); }
const rbox = (w, h, d, m) => { const g = new THREE.BoxGeometry(w, h, d); g.translate(0, h / 2, 0); const me = new THREE.Mesh(g, m); me.castShadow = me.receiveShadow = true; return me; };
const std = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: .85, ...o });
const at = (o, x, y, z) => { o.position.set(x, y, z); return o; };
const cyl = (r0, r1, h, m, n = 16) => new THREE.Mesh(new THREE.CylinderGeometry(r0, r1, h, n).translate(0, h / 2, 0), m);
const chair = m => { const c = new THREE.Group(); c.add(at(rbox(.26, .03, .26, m), 0, .3, 0)); c.add(at(rbox(.26, .38, .03, m), 0, .33, -.13));
  for (const [x, z] of [[-.11, -.11], [.11, -.11], [-.11, .11], [.11, .11]]) c.add(at(rbox(.025, .3, .025, m), x, 0, z)); return c; };

// his room: the bed under the window (right), his seat on its edge, his place at the window, the door
const WINX = 1.12, WINY = 1.5, BED = [.72, .14, -1.0], WINP = [.3, 0, -1.35], DOORX = -.2;
// the yard: his window in the façade, the snowman, the lamp post
const HISW = [.72, 1.42], SMX = [-.92, 0, -1.78], LAMPX = -1.38, BX0 = .25, RE = T.roll + 1.15, SR = .25;
// the yard, where everyone stands
// the fight: him on the right, Léo on the left, Sarah at the back; the snowman goes up by the lamp post, Léo waits there;
// the photo: Léo, the snowman, him (an empty place upstairs), Sarah holding the phone
const P0 = { hero: [.75, 0, -1.45], leo: [-.55, 0, -1.5], sarah: [.1, 0, -2.0], sarahU: [.6, 0, -1.55] };
const PL = [-1.32, 0, -1.5], PS = [SMX[0] + .44, 0, SMX[2] + .1], PHh = [-.45, 0, -1.55], PF = [.2, 0, -1.5];

export function build() {
  const scene = new THREE.Scene(); scene.background = new THREE.Color('#0a0c18');
  const found = box(3.6, 1.8, 2.6, mat(stoneTex())); found.position.set(0, -2.05, -1.1); scene.add(found);
  const slabM = std('#2a2622', { roughness: .9 }), trimM = new THREE.MeshBasicMaterial({ color: '#d8c28e' });
  for (const y of [-.25, 2.0, 4.25]) { const s = box(3.5, .25, 2.5, slabM); s.position.set(0, y, -1.1); scene.add(s); const tr = box(3.5, .025, .02, trimM); tr.position.set(0, y + .11, .16); scene.add(tr); }
  const splT = texOf(splatTex());
  const floors = FY.map((y0, f) => {
    const g = new THREE.Group(); g.position.y = y0; scene.add(g);
    const room = new THREE.Group(), yard = new THREE.Group(); g.add(room); g.add(yard);
    // —— his room ——
    const roomW = mat(roomWallTex(5 + f)), roomF = mat(woodPlanks(48, 48, { pw: 4, len: 40, seed: 7 + f, cols: ['#1a120e', '#2c1e16', '#43301f', '#5a4128', '#6e5032'] }));
    room.add(at(box(3.2, 2.0, .1, roomW), 0, 0, -2.25)); for (const x of [-1.65, 1.65]) room.add(at(box(.1, 2.0, 2.4, roomW), x, 0, -1.1));
    room.add(mesh(new THREE.BoxGeometry(3.2, .02, 2.25).translate(0, .01, -1.1), roomF));
    room.add(at(box(.8, .34, 1.5, mat(woodPlanks(48, 48, { pw: 48, len: 96, seed: 6 + f, nails: false, cols: ['#1e140e', '#33231a', '#4a3424', '#5e4430'] }))), WINX - .1, 0, -1.4));
    room.add(at(box(.78, .12, 1.46, mat(blanketTex())), WINX - .1, .34, -1.4)); room.add(at(box(.6, .09, .3, std('#b8b4c4', { roughness: 1 })), WINX - .1, .46, -1.98));
    room.add(at(new THREE.Mesh(new THREE.PlaneGeometry(.62, .46), new THREE.MeshBasicMaterial({ map: texOf(nightTex(5 + f)) })), WINX, WINY, -2.19));
    const frM = std('#2a2018', { roughness: .9 });
    for (const [bw, bh, dx, dy] of [[.68, .05, 0, .23], [.68, .05, 0, -.23], [.05, .5, -.33, 0], [.05, .5, .33, 0], [.03, .46, 0, 0]]) room.add(at(new THREE.Mesh(new THREE.BoxGeometry(bw, bh, .03), frM), WINX + dx, WINY + dy, -2.17));
    const moonL = new THREE.PointLight('#8aa0e0', .8, 3, 1.5); room.add(at(moonL, WINX, WINY - .1, -1.7));
    // the snow bursts on the glass (the first one is there at frame 0), the flakes falling behind the glass
    const splats = [[-.16, WINY + .08], [.17, WINY - .08]].map(([dx, y]) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(.2, .2), new THREE.MeshBasicMaterial({ map: splT, transparent: true, depthWrite: false })); room.add(at(m, WINX + dx, y, -2.15)); return m; });
    const splG = splats.map(s => { const gl = glow('#eef4ff', .3, 1.0); room.add(at(gl, s.position.x, s.position.y, -2.12)); return gl; });
    const winFl = []; for (let i = 0; i < 10; i++) { const s = glow('#f4f8ff', .03 + h2(i, 5, f) * .015, 1.0); room.add(s); winFl.push(s); }
    // the desk and its lamp on the left, his desk chair, the door in the back wall
    room.add(at(rbox(.7, .04, .4, std('#3a2a1e')), -1.1, .7, -1.95)); for (const x of [-1.42, -.78]) room.add(at(rbox(.04, .7, .36, std('#2a1e16')), x, 0, -1.95));
    room.add(at(rbox(.36, .24, .02, std('#16181e')), -1.2, .74, -2.08));
    room.add(at(cyl(.05, .06, .02, std('#202028')), -.86, .74, -2.0)); room.add(at(rbox(.015, .3, .015, std('#202028')), -.86, .74, -2.0));
    room.add(at(new THREE.Mesh(new THREE.ConeGeometry(.08, .1, 12, 1, true), std('#c8a050', { side: THREE.DoubleSide })), -.86, 1.06, -2.0));
    const lampG = glow('#ffc070', .26, 1.0); room.add(at(lampG, -.86, 1.0, -1.97)); room.add(at(new THREE.PointLight('#ffcf90', 1.1, 2.2, 1.5), -.8, 1.0, -1.7));
    room.add(at(chair(std('#3a3e4e')), -1.1, 0, -1.6));
    const doorM = std('#4a3424', { roughness: .8 });
    for (const [bw, bh, dx, dy] of [[.56, .05, 0, 1.4], [.05, 1.42, -.27, 0], [.05, 1.42, .27, 0]]) room.add(at(rbox(bw, bh, .05, frM), DOORX + dx, dy, -2.18));
    const doorHall = new THREE.Mesh(new THREE.PlaneGeometry(.5, 1.38), new THREE.MeshBasicMaterial({ color: '#c8b48c' })); room.add(at(doorHall, DOORX, .69, -2.185));
    const door = new THREE.Group(); room.add(at(door, DOORX - .25, 0, -2.16)); door.add(at(rbox(.5, 1.38, .03, doorM), .25, 0, 0)); door.add(at(rbox(.03, .03, .05, std('#c8b070', { metalness: .6 })), .44, .7, .03));
    // —— the yard ——
    const facM = mat(facadeTex(3 + f));
    yard.add(at(box(3.2, 2.0, .1, facM), 0, 0, -2.25)); for (const x of [-1.65, 1.65]) yard.add(at(box(.1, 2.0, 2.4, facM), x, 0, -1.1));
    yard.add(mesh(new THREE.BoxGeometry(3.2, .03, 2.25).translate(0, .015, -1.1), new THREE.MeshStandardMaterial({ map: texOf(snowTex(9 + f)), roughness: .95 })));
    // his window up in the façade: lit by his phone upstairs, dark downstairs
    for (const [bw, bh, dx, dy] of [[.34, .03, 0, .2], [.34, .03, 0, -.2], [.03, .4, -.16, 0], [.03, .4, .16, 0]]) yard.add(at(new THREE.Mesh(new THREE.BoxGeometry(bw, bh, .03), frM), HISW[0] + dx, HISW[1] + dy, -2.18));
    const hisWin = new THREE.Mesh(new THREE.PlaneGeometry(.3, .38), new THREE.MeshBasicMaterial({ color: '#1a2030' })); yard.add(at(hisWin, HISW[0], HISW[1], -2.19));
    const hisG = glow('#7fb0ff', .5, .8); yard.add(at(hisG, HISW[0], HISW[1], -2.14));
    yard.add(at(rbox(.36, .05, .06, new THREE.MeshStandardMaterial({ color: '#e8eef8', roughness: 1 })), HISW[0], HISW[1] - .22, -2.16));
    // the lamp post, its pool of light on the snow
    yard.add(at(rbox(.04, 1.82, .04, std('#1e2026')), LAMPX, 0, -1.95)); yard.add(at(rbox(.14, .06, .1, std('#1e2026')), LAMPX + .05, 1.82, -1.95));
    const lampYG = glow('#ffd9a0', .45, 1.4); yard.add(at(lampYG, LAMPX + .06, 1.79, -1.9));
    yard.add(at(new THREE.PointLight('#ffd9a0', 1.6, 2.8, 1.3), LAMPX + .3, 1.6, -1.5));
    yard.add(at(new THREE.Mesh(new THREE.CircleGeometry(.6, 28).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: '#ffd9a0', transparent: true, opacity: .14, depthWrite: false, blending: THREE.AdditiveBlending })), LAMPX + .3, .035, -1.6));
    // a low wall along the façade with snow on top
    yard.add(at(rbox(3.0, .16, .1, std('#3a3a44')), 0, 0, -2.12)); yard.add(at(rbox(3.0, .035, .12, new THREE.MeshStandardMaterial({ color: '#e8eef8', roughness: 1 })), 0, .16, -2.12));
    // the snowman: the base rolled, the middle, the head with coal eyes and a carrot, two stick arms
    const snowM = new THREE.MeshStandardMaterial({ color: '#eef2fa', roughness: .95 });
    const sm = { base: new THREE.Mesh(new THREE.SphereGeometry(SR, 16, 12), snowM), mid: new THREE.Group(), head: new THREE.Group() };
    yard.add(sm.base); yard.add(at(sm.mid, SMX[0], .64, SMX[2])); yard.add(at(sm.head, SMX[0], .92, SMX[2]));
    sm.mid.add(new THREE.Mesh(new THREE.SphereGeometry(.18, 16, 12), snowM));
    for (const s of [-1, 1]) { const a = rbox(.014, .26, .014, std('#3a2818')); a.rotation.z = -s * 1.0; sm.mid.add(at(a, s * .14, .03, 0)); }
    sm.head.add(new THREE.Mesh(new THREE.SphereGeometry(.12, 14, 10), snowM));
    for (const s of [-1, 1]) sm.head.add(at(new THREE.Mesh(new THREE.SphereGeometry(.015, 6, 5), std('#111')), s * .04, .03, .108));
    const nose = new THREE.Mesh(new THREE.ConeGeometry(.017, .09, 8), std('#e07a20')); nose.rotation.x = Math.PI / 2; sm.head.add(at(nose, 0, -.005, .15));
    // falling snow in the yard; the snowballs in flight and their puffs; the camera flash
    const flakes = []; for (let i = 0; i < 30; i++) { const s = glow('#f4f8ff', .035 + h2(i, 5, f) * .02, 1.0); yard.add(s); flakes.push(s); }
    const balls = [0, 1].map(() => { const b = new THREE.Mesh(new THREE.SphereGeometry(.035, 10, 8), new THREE.MeshBasicMaterial({ color: '#f4f8ff' })); yard.add(b); return b; });
    const puffs = [0, 1].map(() => { const p = glow('#f4f8ff', .3, 1.0); yard.add(p); return p; });
    const burst = []; for (let i = 0; i < 24; i++) { const s = glow('#f4f8ff', .14, 1.3); yard.add(s); burst.push(s); }
    const flashL = new THREE.PointLight('#ffffff', 0, 3, 1.2); yard.add(at(flashL, -.3, 1.2, -1.0));
    const flashG = glow('#ffffff', .5, 1.0); yard.add(flashG);
    // the light in front of the characters so the sprites are lit
    const lightF = new THREE.PointLight('#ffeedc', 2.4, 3.6, 1.3); g.add(at(lightF, 0, 1.4, -.45));
    // —— him, Léo, Sarah ——
    const act = { stand: { pose: 'stand' }, sbl: { pose: 'stand', blink: 1 }, smile: { pose: 'stand', smile: 1 }, talk: { pose: 'stand', mouth: 1 }, laugh: { pose: 'stand', smile: 1, mouth: 1 },
      th0: { pose: 'wave', smile: 1 }, th1: { pose: 'push', smile: 1 }, r0: { pose: 'push', step: 0, smile: 1 }, r1: { pose: 'push', step: 1 }, r2: { pose: 'push', step: 2, smile: 1 }, r3: { pose: 'push', step: 3 },
      wave: { pose: 'wave', smile: 1 }, wave2: { pose: 'wave', mouth: 1 }, film: { pose: 'film', smile: 1 }, clap: { pose: 'clap', smile: 1 }, clap2: { pose: 'clap', smile: 1, step: 1 }, ...WALK };
    const hero = makePerson({ top: 'red', bottom: 'grey', hair: 'hairDark', shoe: 'sneaker', buds: f === 0 }, {
      ...act, phone: { pose: 'phone' }, pblink: { pose: 'phone', blink: 1 }, sit: { pose: 'sit' }, ssmile: { pose: 'sit', smile: 1 } });
    const leo = makePerson({ top: 'teal', bottom: 'navy', hair: 'hairDark', shoe: 'sneaker' }, act);
    const sarah = makePerson({ top: 'mustard', bottom: 'jean', hair: 'hairBrown', hairStyle: 'long', shoe: 'sneaker' }, act);
    for (const P of [hero, leo, sarah]) { P.shadow.visible = false; g.add(P.root); }
    const phoneL = new THREE.PointLight('#8fc0ff', 1.0, 1.4, 2); g.add(phoneL);
    return { g, room, yard, splats, splG, winFl, door, hisG, hisWin, sm, flakes, balls, puffs, burst, flashL, flashG, lightF, hero, leo, sarah, phoneL };
  });
  scene.add(new THREE.HemisphereLight('#7a88b8', '#1c1814', 1.3));
  const fill = new THREE.PointLight('#c8d0ec', 3.0, 20, 1.2); fill.position.set(0, 2.3, 5); scene.add(fill);
  const _v = new THREE.Vector3(), alt = (t, r, k = 0) => Math.floor(t * r + k) % 2;
  const path = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)];
  // walking from a to b between k0 and k1: the position, the walk frame, which way they face
  const walk = (t, a, b, k0, k1) => t >= k0 && t < k1 ? { p: path(a, b, seg(t, k0, k1)), f: walkFrame(t), flip: b[0] < a[0] } : null;
  // a snowball thrown at ta from a person's hand to another's chest (0.42 s); afterwards the puff on impact
  const FLY = .42;
  function snowball(F, i, t, ta, A, B) {
    const b = F.balls[i], p = F.puffs[i], k = seg(t, ta, ta + FLY);
    b.visible = t >= ta && t < ta + FLY; p.visible = t >= ta + FLY && t < ta + FLY + .35;
    const from = A.local(29, 20), to = _v.copy(B.root.position).add(new THREE.Vector3(0, 1.0, .05));
    if (b.visible) b.position.set(lerp(from.x, to.x, k), lerp(from.y, to.y, k) + .3 * Math.sin(Math.PI * k), lerp(from.z, to.z, k));
    if (p.visible) { const q = seg(t, ta + FLY, ta + FLY + .35); p.position.copy(to); p.scale.setScalar(.15 + .3 * eo(q)); p.material.opacity = 1 - q; }
  }

  function update(t, shot, cam, post, renderer) {
    const u = eio(seg(t, 0, T.end)); cam.position.set(0, 2.17, lerp(13.2, 12.9, u)); cam.lookAt(0, 2.17, -1); cam.fov = 24.0; cam.updateProjectionMatrix();
    const ph = phaseAt(t), yardOn = ph >= 1;
    floors.forEach((F, f) => {
      const up = f === 0, H = F.hero, L = F.leo, S = F.sarah;
      F.room.visible = !yardOn; F.yard.visible = yardOn;
      let hp = BED, hf = t % 2.9 < .1 ? 'pblink' : 'phone', hflip = true, hvis = true;
      let lp = P0.leo, lf = 'smile', lflip = false, sp = P0.sarah, sf = 'smile', sflip = false, lvis = yardOn, svis = yardOn;
      F.balls.forEach(b => { b.visible = false; }); F.puffs.forEach(p => { p.visible = false; });
      if (!yardOn) {
        // the snow bursts on the window: the first one at frame 0 (both floors), the second at 5.3 (upstairs only)
        F.splats.forEach((s, i) => { const a = i === 0 ? -.1 : (up ? T.turn : 99); s.visible = t >= a; s.scale.setScalar(t >= a ? 1 + .25 * (1 - eo(seg(t, a, a + .25))) : 1);
          F.splG[i].visible = t >= a && t < a + .5; F.splG[i].material.opacity = 1 - seg(t, a, a + .5); });
        F.winFl.forEach((s, i) => { const k = (t * (.18 + hash(i * 3.1 + f) * .1) + hash(i * 7.7 + f)) % 1; s.position.set(WINX - .27 + hash(i * 1.3 + f) * .54 + Math.sin(t + i) * .02, WINY + .21 - k * .42, -2.16); });
        let dk = 0;
        if (!up) {
          // he locks his phone, gets up, goes to the window and waves, then runs out of the door
          if (t >= T.down) hf = t < T.rise ? 'ssmile' : 'smile';
          const w1 = walk(t, BED, WINP, T.rise + .15, T.go + .5);
          if (t >= T.rise + .15) { hp = WINP; hflip = false; hf = t < T.rep ? 'smile' : (alt(t, 3) ? 'wave' : 'wave2'); }
          if (w1) { hp = w1.p; hf = w1.f; hflip = w1.flip; hp[1] = 0; }
          if (t >= T.repEnd - 1.9) hf = 'smile';
          const w2 = walk(t, WINP, [DOORX, 0, -2.0], T.turn, T.door);
          if (w2) { hp = w2.p; hf = w2.f; hflip = w2.flip; }
          if (t >= T.door) { hp = [DOORX, 0, -2.0]; hf = 'w0'; hflip = false; }
          if (t >= T.out) hvis = false;
          dk = ss(seg(t, T.door - .2, T.door)) - ss(seg(t, T.out, T.out + .25));
        }
        F.door.rotation.y = -1.3 * dk;
      } else {
        // falling snow in the yard
        F.flakes.forEach((s, i) => { const k = (t * (.16 + hash(i * 3.1 + f) * .08) + hash(i * 7.7 + f)) % 1; s.position.set(-1.5 + hash(i * 1.3 + f) * 3.0 + Math.sin(t * .8 + i) * .05, 2.0 - k * 2.0, -2.0 + hash(i * 5.9 + f) * 1.5); });
        // the snowman: the base rolled from the middle of the yard to the lamp post (growing), then the middle, then the head
        const r = seg(t, T.roll, RE), bx = lerp(BX0, SMX[0], eio(r)), bs = lerp(.35, 1, r), rz = lerp(-1.6, SMX[2], r);
        F.sm.base.position.set(bx, SR * bs, rz); F.sm.base.scale.setScalar(bs); F.sm.base.rotation.z = r * 6; F.sm.base.visible = t >= T.roll - .4;
        F.sm.mid.visible = t >= RE; F.sm.mid.scale.setScalar(ss(seg(t, RE, RE + .25)));
        F.sm.head.visible = t >= T.head; F.sm.head.scale.setScalar(ss(seg(t, T.head, T.head + .3)));
        F.burst.forEach(b => { b.visible = false; });
        F.flashL.intensity = 0; F.flashG.visible = false;
        const rolling = t >= T.roll && t < RE, push = 'r' + (Math.floor(t * 6) % 4), roller = [bx + .34, 0, rz + .05];
        // after the fight Léo walks to the lamp post, where the snowman goes up; he puts its head on
        const lw = walk(t, P0.leo, PL, T.throw2 + .5, T.throw2 + 1.0);
        lp = P0.leo; lflip = false; lf = 'smile';
        if (lw) { lp = lw.p; lf = lw.f; lflip = lw.flip; }
        if (t >= T.throw2 + 1.0) { lp = PL; lflip = false; lf = 'smile'; }
        if (t >= T.head - .3 && t < T.head + .3) lf = 'th1';
        const k = seg(t, T.verdict, T.verdict + .5);
        if (up) {
          // without him: Léo calls up at his window, Sarah throws a snowball at Léo, she rolls the snowman, the photo
          // with an empty place
          hvis = false; sp = P0.sarahU; sflip = true;
          if (t >= T.um && t < T.um + .9) lf = alt(t, 3) ? 'talk' : 'stand';
          sf = t < T.throw2 - .3 ? 'smile' : t < T.throw2 ? 'th0' : t < T.throw2 + .3 ? 'th1' : 'smile';
          if (t >= T.throw2 + FLY && t < T.throw2 + FLY + .5) lf = 'laugh';
          snowball(F, 0, t, T.throw2, S, L);
          if (t >= T.look && t < T.look + 1.2) lf = 'sbl';
          if (rolling) { sp = roller; sf = push; sflip = true; }
          if (t >= RE) { sp = PS; sf = 'smile'; }
          if (t >= T.verdict) { sp = path(PS, PF, k); sf = k < 1 ? walkFrame(t) : 'film'; sflip = k >= 1; if (t >= T.flash + .5) { sf = 'stand'; lf = 'sbl'; } }
        } else {
          // with him: the snowball fight, he rolls the snowman, the photo with three, snow thrown in the air
          hp = P0.hero; hflip = true; sp = P0.sarah; sflip = false;
          hf = t < T.um - .3 ? 'laugh' : t < T.um ? 'th0' : t < T.um + .3 ? 'th1' : 'smile';
          snowball(F, 0, t, T.um, H, L);
          if (t >= T.um + FLY && t < T.throw2 - .3) lf = 'laugh';
          if (t >= T.throw2 - .3 && t < T.throw2) lf = 'th0';
          if (t >= T.throw2 && t < T.throw2 + .3) lf = 'th1';
          snowball(F, 1, t, T.throw2, L, H);
          if (t >= T.throw2 + FLY && t < T.roll) hf = 'laugh';
          sf = t >= T.um + .3 && t < RE ? (alt(t, 5) ? 'clap' : 'clap2') : 'smile';
          if (rolling) { hp = roller; hf = push; hflip = true; }
          if (t >= RE) { hp = PS; hf = t < RE + .3 ? 'th1' : 'laugh'; }
          if (t >= T.verdict) {
            hp = path(PS, PHh, k); sp = path(P0.sarah, PF, k); hf = k < 1 ? walkFrame(t) : 'laugh'; sf = k < 1 ? walkFrame(t) : 'film'; hflip = false; sflip = k >= 1;
            if (t >= T.flash + .5) lf = 'laugh';
            // they throw snow up in the air
            if (t >= T.spin) { hf = alt(t, 3) ? 'wave' : 'laugh'; lf = 'wave'; sf = alt(t, 3, .5) ? 'wave' : 'smile'; sflip = true;
              F.burst.forEach((b, i) => { const q = seg(t, T.spin + (i % 3) * .08, T.spin + 1.0 + (i % 3) * .08), src = [PL, PHh, PF][i % 3];
                b.visible = q > 0 && q < 1; b.position.set(src[0] + (hash(i * 2.3) - .5) * .6 * q, 1.6 + q * .6 - q * q * 1.0, src[2] + .05); b.material.opacity = 1 - q; }); }
          }
        }
        // the flash of the photo
        if (t >= T.flash && t < T.flash + .3) { const q = seg(t, T.flash, T.flash + .3); F.flashL.intensity = 6 * (1 - q); F.flashG.visible = true; F.flashG.position.set(PF[0] - .22, 1.72, PF[2] + .1); F.flashG.material.opacity = 1 - q; }
        // his window up in the façade: the phone's glow upstairs until he falls asleep, dark downstairs
        const lit = up && t < T.spin; F.hisG.visible = lit; F.hisG.material.opacity = .55 + .2 * Math.sin(t * 3.3); F.hisWin.material.color.set(lit ? '#3c5a8c' : '#141824');
      }
      H.root.visible = hvis; H.root.position.set(...hp); H.frame(hf); H.face(cam, hflip);
      L.root.visible = lvis; L.root.position.set(...lp); L.frame(lf); L.face(cam, lflip);
      S.root.visible = svis; S.root.position.set(...sp); S.frame(sf); S.face(cam, sflip);
      F.lightF.color.set(yardOn ? '#e8f0ff' : '#ffe8d0'); F.lightF.intensity = yardOn ? 2.3 : 2.0;
      const plit = hvis && ['phone', 'pblink'].includes(hf);
      F.phoneL.intensity = plit ? .8 : 0; if (plit) F.phoneL.position.copy(H.local(25, 18)).add(_v.set(0, .05, .25));
    });
    post.dof.focus = cam.position.distanceTo(_v.set(0, 2.1, -1.0)); post.dof.aper = 2; post.dof.maxCoc = 3;
    renderer.toneMappingExposure = 1.2; post.bloom.strength = .3; post.bloom.threshold = .88;
  }
  return { scene, update };
}
