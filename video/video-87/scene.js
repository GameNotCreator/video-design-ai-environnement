// "Le gala": the cut-away building, two floors, two sets. His room the night before (dark blue walls, a wooden floor,
// the bed under the window on the left, his chair, the gala poster pinned to the wall, a floor lamp, a tall standing
// mirror on the right). The ballroom of the gala on Saturday (deep green walls with gold mouldings, two tall windows on
// the night, a parquet floor, a chandelier over the dance floor and its pool of light, a table of guests on the right
// under a white cloth, a lone chair on the left).
// Phase 0, the eve: upstairs he scrolls while she waits in her gala dress, then she turns to the mirror and practises
// alone; downstairs he locks his phone, stands up, takes her hand and they practise the waltz.
// Phase 1, the gala: upstairs they stumble, he steps on her foot, she lets go, the guests stare, he takes out his phone,
// she goes and sits down alone; downstairs they waltz, the guests applaud, she spins under his arm.
import * as THREE from 'three';
import { PX, ramp, h2, fbm, texOf, glow, woodPlanks } from './px.js';
import { mat, mesh, box } from './kit.js';
import { makePerson, walkFrame, WALK } from './people.js';
import { T, phaseAt } from './story.js';
import { seg, ss, eio, lerp } from '/core/lib.js';

const FY = [2.25, 0];   // floor heights: [upstairs, downstairs]
function stoneTex() { const P = new PX(64, 32), R = ramp(['#1a1816', '#2a2622', '#3a342e', '#4a433a'], .45); P.fill((x, y) => { const row = y >> 3, off = (row % 2) * 6, edge = (y % 8 === 0) || ((x + off) % 12 === 0); return R(edge ? .15 : .5 + (h2(x >> 2, y >> 2, 3) - .5) * .4, x, y); }); return P.done(); }
// his room: dark blue walls over a skirting board
function roomWallTex(s) { const P = new PX(48, 48), R = ramp(['#1c2030', '#262c40', '#323a52', '#3e4862'], .45);
  P.fill((x, y) => y >= 45 ? [26, 22, 20] : R(.5 + (fbm(x * .2, y * .2, s) - .5) * .25 + (h2(x, y, s) - .5) * .1, x, y)); return P.done(); }
// the ballroom: deep green walls, tall gold-framed panels, a dado rail, a dark skirting
function hallWallTex(s) { const P = new PX(64, 48), R = ramp(['#0c1a16', '#14281f', '#1e382c', '#2a4a3a'], .45);
  P.fill((x, y) => { if (y >= 45) return [22, 18, 14]; if (y === 33) return [196, 160, 84];
    const px = x % 16, fr = y > 4 && y < 30 && px >= 2 && px <= 13 && (px === 2 || px === 13 || y === 5 || y === 29);
    if (fr) return [176, 140, 70];
    return R(.5 + (fbm(x * .15, y * .15, s) - .5) * .22 + (h2(x, y, s) - .5) * .08 + (y > 33 ? -.12 : 0), x, y); }); return P.done(); }
function blanketTex() { const P = new PX(48, 30), R = ramp(['#1c2236', '#2a3350', '#3c4870', '#56658e'], .45); P.fill((x, y) => R(.5 + .2 * Math.sin(x * .5 + Math.sin(y * .3) * 2) + (h2(x, y, 4) - .5) * .2 + ((x + y) % 8 === 0 ? -.15 : 0), x, y)); return P.done(); }
// the night outside: deep blue, the roofs across the street, a few lit windows, stars
function nightTex(s = 5) { const P = new PX(24, 20); P.fill((x, y) => { const k = y / 20; let c = [14 + k * 12, 20 + k * 14, 48 + k * 18];
  const roof = 12 - Math.round(h2(x >> 2, 1, s) * 4); if (y > roof) c = [12, 14, 24]; if (y > roof + 2 && h2(x >> 1, y >> 1, s + 2) > .82) c = [220, 180, 110]; if (h2(x, y, s + 4) > .94 && y < roof - 1) c = [210, 216, 232]; return c; }); return P.done(); }
// the mirror: pale silver-blue glass, darker at the bottom, two diagonal highlights
function mirrorTex() { const P = new PX(16, 40); P.fill((x, y) => { const k = y / 40, d = (x + y * .45) % 22; let c = [176 - k * 60, 188 - k * 60, 206 - k * 54];
  if (d > 4 && d < 6.5) c = c.map(v => Math.min(255, v + 46)); if (d > 8 && d < 9) c = c.map(v => Math.min(255, v + 24)); return c.map(Math.round); }); return P.done(); }
// the gala poster pinned on his wall: cream paper, a navy band, a gold chandelier, three lines of print (no words)
function posterTex() { const P = new PX(18, 24); P.fill((x, y) => y < 6 ? [32, 44, 84] : [236, 228, 206]);
  for (let x = 3; x < 15; x++) if (h2(x, 2, 4) > .25) P.set(x, 3, [226, 206, 150]);
  const G = [196, 156, 70], D = [150, 116, 52];
  P.set(9, 7, D); P.set(9, 8, D); for (let x = 5; x < 14; x++) P.set(x, 10, G); for (let x = 6; x < 13; x++) P.set(x, 9, G);
  for (const x of [5, 7, 9, 11, 13]) { P.set(x, 11, D); P.set(x, 12, G); P.set(x, 13, [244, 222, 150]); }
  for (let x = 7; x < 12; x++) P.set(x, 14, D);
  for (const y of [18, 20]) for (let x = 3; x < (y === 20 ? 11 : 15); x++) if (h2(x, y, 6) > .15) P.set(x, y, [90, 92, 104]);
  return P.done(); }
const rbox = (w, h, d, m) => { const g = new THREE.BoxGeometry(w, h, d); g.translate(0, h / 2, 0); const me = new THREE.Mesh(g, m); me.castShadow = me.receiveShadow = true; return me; };
const std = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: .85, ...o });
const at = (o, x, y, z) => { o.position.set(x, y, z); return o; };
const cyl = (r0, r1, h, m, n = 16) => new THREE.Mesh(new THREE.CylinderGeometry(r0, r1, h, n).translate(0, h / 2, 0), m);
const chair = (m, side = false) => { const c = new THREE.Group(); c.add(at(rbox(.26, .03, .26, m), 0, .3, 0)); c.add(side ? at(rbox(.03, .38, .26, m), -.13, .33, 0) : at(rbox(.26, .38, .03, m), 0, .33, -.13));
  for (const [x, z] of [[-.11, -.11], [.11, -.11], [-.11, .11], [.11, .11]]) c.add(at(rbox(.025, .3, .025, m), x, 0, z)); return c; };

// the eve: his chair, her place in front of him, her place at the mirror, the mirror, where they practise
const SZ = -1.58, ME = -.2, HER0 = [.62, 0, -1.5], HERM = [1.0, 0, -1.55], MIR = [1.38, -1.66], DR = [.22, 0, -1.5];
// the gala: the dance floor, the guests (two, seated at the table on the right), the table, her lone chair on the left
const DC = [-.45, 0, -1.48], JX = [.74, 1.2], JT = [.97, 0, -1.3], LCH = -1.12, TOPY = .5, RAD = .26;
// the couple: two points on a small circle (squashed in depth), each facing the other; the angle only sways (±.7 rad)
// so neither ever hides the other, and the centre drifts on a small loop, the waltz turning round the floor
const pair = (c, th, r = RAD) => { const dx = r * Math.cos(th), dz = r * .55 * Math.sin(th); return [[c[0] - dx, 0, c[2] - dz], [c[0] + dx, 0, c[2] + dz]]; };

export function build() {
  const scene = new THREE.Scene(); scene.background = new THREE.Color('#141826');
  const found = box(3.6, 1.8, 2.6, mat(stoneTex())); found.position.set(0, -2.05, -1.1); scene.add(found);
  const slabM = std('#2a2622', { roughness: .9 }), trimM = new THREE.MeshBasicMaterial({ color: '#d8c28e' });
  for (const y of [-.25, 2.0, 4.25]) { const s = box(3.5, .25, 2.5, slabM); s.position.set(0, y, -1.1); scene.add(s); const tr = box(3.5, .025, .02, trimM); tr.position.set(0, y + .11, .16); scene.add(tr); }
  const mirT = texOf(mirrorTex()), posT = texOf(posterTex());
  const floors = FY.map((y0, f) => {
    const g = new THREE.Group(); g.position.y = y0; scene.add(g);
    const room = new THREE.Group(), hall = new THREE.Group(); g.add(room); g.add(hall);
    // —— the shell of each set: back wall, side walls, floor ——
    const roomW = mat(roomWallTex(5 + f)), roomF = mat(woodPlanks(48, 48, { pw: 4, len: 40, seed: 7 + f, cols: ['#1a120e', '#2c1e16', '#43301f', '#5a4128', '#6e5032'] }));
    room.add(at(box(3.2, 2.0, .1, roomW), 0, 0, -2.25)); for (const x of [-1.65, 1.65]) room.add(at(box(.1, 2.0, 2.4, roomW), x, 0, -1.1));
    room.add(mesh(new THREE.BoxGeometry(3.2, .02, 2.25).translate(0, .01, -1.1), roomF));
    const hallW = mat(hallWallTex(3 + f)), hallF = mat(woodPlanks(48, 48, { pw: 3, len: 12, seed: 3 + f, cols: ['#2a1a0e', '#46301a', '#6a4a28', '#8a6436', '#a47a44'] }));
    hall.add(at(box(3.2, 2.0, .1, hallW), 0, 0, -2.25)); for (const x of [-1.65, 1.65]) hall.add(at(box(.1, 2.0, 2.4, hallW), x, 0, -1.1));
    hall.add(mesh(new THREE.BoxGeometry(3.2, .02, 2.25).translate(0, .01, -1.1), hallF));
    // —— his room: the bed under the window, his chair, the poster, the floor lamp, the mirror ——
    room.add(at(box(.8, .2, 1.5, mat(woodPlanks(48, 48, { pw: 48, len: 96, seed: 6 + f, nails: false, cols: ['#1e140e', '#33231a', '#4a3424', '#5e4430'] }))), -1.18, 0, -1.4));
    room.add(at(box(.78, .12, 1.46, mat(blanketTex())), -1.18, .2, -1.4)); room.add(at(box(.6, .09, .3, std('#b8b4c4', { roughness: 1 })), -1.18, .32, -1.98));
    room.add(at(new THREE.Mesh(new THREE.PlaneGeometry(.62, .46), new THREE.MeshBasicMaterial({ map: texOf(nightTex()) })), -1.1, 1.32, -2.19));
    const frM = std('#2a2018', { roughness: .9 });
    for (const [bw, bh, dx, dy] of [[.68, .05, 0, .23], [.68, .05, 0, -.23], [.05, .5, -.33, 0], [.05, .5, .33, 0], [.03, .46, 0, 0]]) room.add(at(new THREE.Mesh(new THREE.BoxGeometry(bw, bh, .03), frM), -1.1 + dx, 1.32 + dy, -2.17));
    const moonL = new THREE.PointLight('#8aa0e0', .7, 3, 1.5); room.add(at(moonL, -1.1, 1.25, -1.7));
    room.add(at(chair(std('#3a3e4e')), ME, 0, -1.74));
    room.add(at(new THREE.Mesh(new THREE.PlaneGeometry(.27, .36), new THREE.MeshBasicMaterial({ map: posT, color: '#d8d0c0' })), .72, 1.6, -2.19));
    room.add(at(cyl(.012, .012, .02, std('#c8b070', { metalness: .5 })), .72, 1.76, -2.18));
    // the floor lamp in the back corner behind his chair, clear of the heads when they stand
    room.add(at(cyl(.08, .08, .02, std('#202028')), -.55, 0, -2.0)); room.add(at(rbox(.02, 1.32, .02, std('#202028')), -.55, 0, -2.0));
    room.add(at(new THREE.Mesh(new THREE.ConeGeometry(.12, .16, 14, 1, true), std('#c8a050', { side: THREE.DoubleSide })), -.55, 1.4, -2.0));
    const lampG = glow('#ffc070', .3, 1.0); room.add(at(lampG, -.55, 1.33, -1.97));
    const lampL = new THREE.PointLight('#ffcf90', 1.3, 2.4, 1.5); room.add(at(lampL, -.3, 1.3, -1.6));
    const mir = new THREE.Group(); room.add(at(mir, MIR[0], 0, MIR[1])); mir.rotation.y = -.62;
    const mfM = std('#3a2a1e', { roughness: .7 });
    for (const [bw, bh, dx, dy] of [[.5, .04, 0, 1.24], [.5, .04, 0, .14], [.04, 1.14, -.23, .14], [.04, 1.14, .23, .14]]) mir.add(at(rbox(bw, bh, .04, mfM), dx, dy, 0));
    mir.add(at(new THREE.Mesh(new THREE.PlaneGeometry(.42, 1.06), new THREE.MeshBasicMaterial({ map: mirT })), 0, .71, .021));
    for (const dx of [-.2, .2]) mir.add(at(rbox(.04, .03, .3, mfM), dx, 0, 0));
    // —— the ballroom: two tall windows on the night, the chandelier and its pool of light, the guests' table, her chair ——
    const winM = new THREE.MeshBasicMaterial({ map: texOf(nightTex(11 + f)) }), wfM = std('#6a5428', { metalness: .4, roughness: .6 });
    for (const wx of [-.95, .55]) {
      hall.add(at(new THREE.Mesh(new THREE.PlaneGeometry(.42, .86), winM), wx, 1.08, -2.19));
      for (const [bw, bh, dx, dy] of [[.48, .04, 0, .45], [.48, .04, 0, -.45], [.04, .9, -.23, 0], [.04, .9, .23, 0], [.02, .86, 0, 0], [.44, .02, 0, .12]]) hall.add(at(new THREE.Mesh(new THREE.BoxGeometry(bw, bh, .03), wfM), wx + dx, 1.08 + dy, -2.17));
    }
    const golds = std('#b89040', { metalness: .6, roughness: .4 });
    hall.add(at(rbox(.012, .22, .012, golds), DC[0], 1.78, -1.5));
    hall.add(at(new THREE.Mesh(new THREE.TorusGeometry(.17, .012, 6, 24).rotateX(Math.PI / 2), golds), DC[0], 1.78, -1.5));
    const chG = [];
    for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2, x = DC[0] + .17 * Math.cos(a), z = -1.5 + .17 * Math.sin(a);
      hall.add(at(cyl(.008, .008, .05, std('#f4ecd8')), x, 1.79, z)); const cg = glow('#ffd890', .12, .9); hall.add(at(cg, x, 1.86, z)); chG.push(cg); }
    for (let i = 0; i < 8; i++) { const a = (i + .5) / 8 * Math.PI * 2; hall.add(at(new THREE.Mesh(new THREE.OctahedronGeometry(.014), std('#e8f0ff', { metalness: .2, roughness: .1, emissive: '#405070' })), DC[0] + .13 * Math.cos(a), 1.72, -1.5 + .13 * Math.sin(a))); }
    const chandG = glow('#ffd8a0', .7, .55); hall.add(at(chandG, DC[0], 1.82, -1.5));
    const chandL = new THREE.PointLight('#ffe0b0', 1.7, 2.8, 1.4); hall.add(at(chandL, DC[0], 1.7, -1.25));
    const spotG = new THREE.Mesh(new THREE.CircleGeometry(.52, 28).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: '#ffd9a0', transparent: true, opacity: .16, depthWrite: false, blending: THREE.AdditiveBlending }));
    hall.add(at(spotG, DC[0], .022, DC[2]));
    const clothM = std('#b4aea2', { roughness: .95 });
    hall.add(at(rbox(.9, .03, .42, clothM), JT[0], TOPY - .03, JT[2])); hall.add(at(rbox(.9, .46, .012, clothM), JT[0], TOPY - .47, JT[2] + .212));
    for (const x of JX) { hall.add(at(chair(std('#3a3020')), x, 0, -1.74)); hall.add(at(cyl(.012, .006, .08, std('#e8e0c8', { roughness: .2, transparent: true, opacity: .7 })), x - .08, TOPY, -1.24)); }
    hall.add(at(cyl(.016, .016, .06, std('#f4ecd8')), JT[0], TOPY, -1.36)); const candG = glow('#ffc070', .16, .9); hall.add(at(candG, JT[0], TOPY + .1, -1.33));
    hall.add(at(chair(std('#4a3a26'), true), LCH, 0, SZ - .12));
    // the light in front of the characters so the sprites are lit
    const lightF = new THREE.PointLight('#ffeedc', 2.5, 3.6, 1.3); g.add(at(lightF, 0, 1.4, -.45));
    // —— him (at home, at the gala), her, the guests ——
    const dance = k => ({ pose: 'push', step: k, smile: 1 });
    const hero = makePerson({ top: 'red', bottom: 'grey', hair: 'hairDark', shoe: 'sneaker', buds: f === 0 }, {
      phone: { pose: 'phone' }, pblink: { pose: 'phone', blink: 1 }, sit: { pose: 'sit' }, ssmile: { pose: 'sit', smile: 1 }, sblink: { pose: 'sit', blink: 1 },
      stand: { pose: 'stand' }, smile: { pose: 'stand', smile: 1 }, talk: { pose: 'talk', mouth: 1 }, talk0: { pose: 'talk', smile: 1 },
      d0: dance(0), d1: dance(1), d2: dance(2), d3: dance(3), ...WALK,
    });
    const heroG = makePerson({ top: 'red', bottom: 'black', hair: 'hairDark', shoe: 'shoe', suit: 1 }, {
      stand: { pose: 'stand' }, sbl: { pose: 'stand', blink: 1 }, smile: { pose: 'stand', smile: 1 }, oops: { pose: 'stand', mouth: 1 },
      d0: dance(0), d1: dance(1), d2: dance(2), d3: dance(3), h0: { pose: 'push', step: 0 }, h2: { pose: 'push', step: 2 }, wave: { pose: 'wave', smile: 1 },
      phone: { pose: 'standphone' }, pblink: { pose: 'standphone', blink: 1 },
    });
    const her = makePerson({ top: 'purple', bottom: 'purple', hair: 'hairBrown', hairStyle: 'long', shoe: 'shoe', dress: true }, {
      stand: { pose: 'stand' }, sbl: { pose: 'stand', blink: 1 }, ssmile: { pose: 'stand', smile: 1 }, talk: { pose: 'talk', mouth: 1 }, talk0: { pose: 'talk' },
      ask: { pose: 'push', mouth: 1 }, ask0: { pose: 'push', smile: 1 }, hold: { pose: 'push' }, ouch: { pose: 'stand', mouth: 1, bob: -1 }, wave: { pose: 'wave', smile: 1 },
      sit: { pose: 'sit' }, sitbl: { pose: 'sit', blink: 1 }, ...WALK,
    });
    const gF = { sit: { pose: 'sit' }, sblink: { pose: 'sit', blink: 1 }, ssmile: { pose: 'sit', smile: 1 }, look: { pose: 'look', nophone: 1 }, talk: { pose: 'sittalk', mouth: 1 },
      c0: { pose: 'sitclap', smile: 1 }, c1: { pose: 'sitclap', smile: 1, step: 1 } };
    const guests = [
      makePerson({ top: 'navy', bottom: 'navy', hair: 'hairGrey', hairStyle: 'bun', shoe: 'shoe', dress: true }, gF),
      makePerson({ top: 'black', bottom: 'black', hair: 'hairDark', suit: 1, shoe: 'shoe' }, gF),
    ];
    for (const P of [hero, heroG, her, ...guests]) { P.shadow.visible = false; g.add(P.root); }
    const phoneL = new THREE.PointLight('#8fc0ff', 1.0, 1.4, 2); g.add(phoneL);
    return { g, room, hall, lampL, lampG, moonL, chandL, chandG, chG, spotG, lightF, hero, heroG, her, guests, phoneL };
  });
  scene.add(new THREE.HemisphereLight('#7a88b8', '#1c1814', 1.3));
  const fill = new THREE.PointLight('#c8d0ec', 3.0, 20, 1.2); fill.position.set(0, 2.3, 5); scene.add(fill);
  const _v = new THREE.Vector3(), alt = (t, r, k = 0) => Math.floor(t * r + k) % 2;
  const seat = (x, y = 0) => [x, .02 + y, SZ];
  const dstep = t => 'd' + (Math.floor(t * 5.5) % 4);
  // the couple turning: positions, frames and which way each one faces (the left one faces right)
  const drift = (c, tw, r) => [c[0] + r * Math.sin(tw * .9), 0, c[2] + r * .7 * (Math.cos(tw * .9) - 1)];
  const couple = (c, th, hfr, sfr) => { const [a, b] = pair(c, th); return { hp: a, sp: b, hf: hfr, sf: sfr, hflip: a[0] > b[0], sflip: b[0] > a[0] }; };

  function update(t, shot, cam, post, renderer) {
    const u = eio(seg(t, 0, T.end)); cam.position.set(0, 2.17, lerp(13.2, 12.9, u)); cam.lookAt(0, 2.17, -1); cam.fov = 24.0; cam.updateProjectionMatrix();
    const ph = phaseAt(t), gala = ph >= 1;
    floors.forEach((F, f) => {
      const up = f === 0;
      let H = gala ? F.heroG : F.hero, hp = seat(ME), hf = 'phone', hflip = false;
      let sp = HER0, sf = 'ask', sflip = true;
      const gf = ['sit', 'sit'], gflip = true;
      if (!gala) {
        // the eve: she holds out her hand and asks at frame 0
        sf = t < 1.2 ? (alt(t, 4) ? 'ask' : 'ask0') : 'hold';
        if (up) {
          hf = t % 2.9 < .1 ? 'pblink' : 'phone';
          // his "Ouais, ça ira samedi…" without looking up: her hand drops, then she turns to the mirror and practises alone
          if (t >= 1.2) sf = t % 2.2 < .1 ? 'sbl' : 'stand';
          if (t >= T.turn) {
            const k = seg(t, T.turn, T.turn + .5); sflip = false;
            if (k < 1) { sp = [lerp(HER0[0], HERM[0], k), 0, lerp(HER0[2], HERM[2], k)]; sf = walkFrame(t); }
            else { const sw = Math.sin((t - T.turn) * 2.6); sp = [HERM[0] + .06 * sw, 0, HERM[2]]; sf = Math.abs(sw) > .85 ? 'sbl' : 'hold'; sflip = Math.floor((t - T.turn) * .8) % 2 === 1; }
          }
        } else {
          // he locks his phone, slips it into his pocket, stands up and takes her hand
          if (t < T.down) hf = 'phone';
          else if (t < T.rise) hf = 'ssmile';
          else if (t < T.go) { const k = ss(seg(t, T.rise, T.go)); hp = [lerp(ME, DR[0] - RAD, k), 0, lerp(SZ, DR[2], k)]; hf = k < .25 ? 'smile' : walkFrame(t); sp = [lerp(HER0[0], DR[0] + RAD, k), 0, HER0[2]]; sf = 'ask0'; }
          // they practise: one, two, three… a slow turn on the spot, a short stop each time they start again
          if (t >= T.go) {
            const stop = [T.again2, T.again3].some(a => t >= a - .25 && t < a + .05), tw = t - T.go - ([T.again2, T.again3].filter(a => t >= a + .05).length) * .3;
            const o = couple(drift(DR, tw, .08), .65 * Math.sin(tw * 2.4), stop ? 'smile' : dstep(t), stop ? 'ssmile' : 'hold'); ({ hp, sp, hf, sf, hflip, sflip } = o);
            if (t >= T.rep && t < T.repEnd && !stop) hf = alt(t, 3) ? 'd1' : 'd3';
          }
        }
      } else {
        // the gala: the dance floor under the chandelier
        const tg = t - T.next;
        if (up) {
          // they stumble: a jerky turn, he steps on her foot ("Aïe !"), they try again, the guests stare, she lets go
          if (t < T.beat2) {
            const jerk = tq => .6 * Math.sin(Math.floor(tq * 3) * 1.3) + .1 * Math.sin(tq * 11), stop = t >= T.um && t < T.um + .7;
            const o = couple(DC, jerk(stop ? T.um - T.next : tg), alt(t, 2.2) ? 'h0' : 'h2', 'hold'); ({ hp, sp, hf, sf, hflip, sflip } = o);
            if (stop) { hf = 'oops'; sf = 'ouch'; }
          } else {
            // she lets go and steps back; he stands there, then takes out his phone
            const k = ss(seg(t, T.beat2, T.beat2 + .5));
            hp = [lerp(DC[0] + RAD * .3, DC[0] + .28, k), 0, DC[2]]; hflip = true; hf = t < T.phone ? 'stand' : (t % 2.9 < .1 ? 'pblink' : 'phone');
            if (t >= T.phone) hflip = false;
            sp = [lerp(DC[0] - RAD * .3, DC[0] - .34, k), 0, DC[2]]; sflip = false; sf = t % 2.4 < .1 ? 'sbl' : 'stand';
            // "Je vais m'asseoir…": she walks to the lone chair and sits down
            if (t >= T.verdict) {
              const w = seg(t, T.verdict + .1, T.sit); sflip = true;
              if (w < 1) { sp = [lerp(DC[0] - .34, LCH, w), 0, lerp(DC[2], SZ, w)]; sf = w > 0 ? walkFrame(t) : 'stand'; }
              else { sp = seat(LCH); sf = t % 2.6 < .1 ? 'sitbl' : 'sit'; sflip = false; }
            }
          }
          gf.forEach((_, i) => { gf[i] = t >= T.stare + i * .4 && t < 12.6 ? 'look' : ((t + i * .7) % 2.6 < .1 ? 'sblink' : 'sit'); });
          if (t >= 11.6 && t < 12.6) gf[0] = alt(t, 3) ? 'talk' : 'look';   // a whisper to her neighbour
        } else {
          // they waltz: a smooth turn, then a spin under his arm on the last bars
          const o = couple(drift(DC, tg, .12), .65 * Math.sin(tg * 2.4), dstep(t), 'hold'); ({ hp, sp, hf, sf, hflip, sflip } = o);
          if (t >= T.um && t < T.um + 1.1) sf = alt(t, 3) ? 'ask' : 'ask0';
          if (t >= T.verdict && t < T.verdict + 1.4) sf = alt(t, 3) ? 'ask' : 'ask0';
          if (t >= T.spin && t < T.spin + .9) { sf = 'wave'; sflip = alt(t, 7) === 1; hf = 'smile'; }
          if (t >= T.spin + .9) { sf = 'ssmile'; hf = 'smile'; }
          gf.forEach((_, i) => { gf[i] = t < 9.2 ? 'sit' : 'ssmile'; if (t >= T.clap && t < 16.7) gf[i] = alt(t, 5, i * .4) ? 'c1' : 'c0'; });
          if (t >= 10.3 && t < 11.2) gf[1] = alt(t, 3) ? 'talk' : 'ssmile';
        }
      }
      F.room.visible = !gala; F.hall.visible = gala;
      F.hero.root.visible = !gala; F.heroG.root.visible = gala;
      H.root.position.set(...hp); H.frame(hf); H.face(cam, hflip);
      F.her.root.position.set(...sp); F.her.frame(sf); F.her.face(cam, sflip);
      F.guests.forEach((J, i) => { J.root.visible = gala; J.root.position.set(...seat(JX[i])); J.frame(gf[i]); J.face(cam, gflip); });
      // the chandelier: downstairs it brightens at the last waltz, upstairs it dims
      const v = seg(t, T.verdict, T.verdict + .8);
      F.chandL.intensity = gala ? (up ? 1.7 - .5 * ss(v) : 1.7 + .5 * ss(v)) : 0;
      F.spotG.material.opacity = gala ? (up ? .15 - .07 * ss(v) : .16 + .07 * ss(v)) : 0;
      F.lightF.color.set(gala ? '#fff4e8' : '#ffe8d0'); F.lightF.intensity = gala ? 2.2 : 2.0;
      const plit = ['phone', 'pblink'].includes(hf);
      F.phoneL.intensity = plit ? .8 : 0; if (plit) F.phoneL.position.copy(H.local(25, 18)).add(_v.set(0, .05, .25));
    });
    post.dof.focus = cam.position.distanceTo(_v.set(0, 2.1, -1.0)); post.dof.aper = 2; post.dof.maxCoc = 3;
    renderer.toneMappingExposure = 1.2; post.bloom.strength = .3; post.bloom.threshold = .88;
  }
  return { scene, update };
}
