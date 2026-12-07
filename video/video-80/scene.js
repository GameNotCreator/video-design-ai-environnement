// "Le tutorat": the cut-away building, two identical floors: a study room at the university library. Warm cream walls
// over a wooden dado, a parquet floor, a window with the December afternoon, shelves of books, a green banker's lamp.
// At the left the study table with two chairs (him, then Inès), her notes and two paper coffees; at the right the
// whiteboard. Phase 0: she slides a coffee to him. Phase 1: an hour later. Phase 2: results day.
import * as THREE from 'three';
import { PX, ramp, h2, fbm, texOf, glow, woodPlanks } from './px.js';
import { mat, mesh, box } from './kit.js';
import { makePerson, walkFrame, WALK } from './people.js';
import { T, phaseAt } from './story.js';
import { seg, eio, lerp } from '/core/lib.js';

const FY = [2.25, 0];   // floor heights: [upstairs, downstairs]
function stoneTex() { const P = new PX(64, 32), R = ramp(['#1a1816', '#2a2622', '#3a342e', '#4a433a'], .45); P.fill((x, y) => { const row = y >> 3, off = (row % 2) * 6, edge = (y % 8 === 0) || ((x + off) % 12 === 0); return R(edge ? .15 : .5 + (h2(x >> 2, y >> 2, 3) - .5) * .4, x, y); }); return P.done(); }
// 48x48 wall texture, 24 px per metre: cream paint, a dark trim, a wooden dado
function wallTex(s) { const P = new PX(48, 48), paint = ramp(['#8a7c62', '#988a6e', '#a6987a', '#b2a486'], .45), dado = ramp(['#3a2618', '#4a3220', '#5a3e28', '#6a4a30'], .45);
  P.fill((x, y) => y < 28 ? paint(.55 + (fbm(x * .18, y * .18, s) - .5) * .25 + (h2(x, y, s) - .5) * .06, x, y)
    : y < 30 ? [58, 40, 26] : y >= 46 ? [30, 22, 16] : dado(.5 + (x % 12 === 0 ? -.3 : 0) + (fbm(x * .3, y * .1, s + 3) - .5) * .3, x, y)); return P.done(); }
function skyTex() { const P = new PX(24, 24); P.fill((x, y) => { const k = y / 24; let c = [138 + k * 40, 160 + k * 30, 190 + k * 16]; if (fbm(x * .2, y * .35, 4) > .56 && y < 14) c = [214, 218, 226]; if (y > 18 - Math.round(h2(x >> 2, 1, 3) * 3)) c = [84, 90, 106]; return c; }); return P.done(); }
function booksTex() { const P = new PX(20, 40), C = [[110, 60, 50], [60, 80, 110], [130, 112, 70], [70, 100, 80], [150, 138, 120], [90, 80, 120], [60, 60, 70]]; P.fill((x, y) => { if (y % 10 === 9) return [62, 42, 28]; const c = C[Math.floor(h2(x >> 1, y / 10 | 0, 3) * C.length)]; return x % 2 ? c : c.map(v => v * .8); }); return P.done(); }
// the whiteboard, stage by stage: his line ∫x dx = x²/2, a small graph, her line ∫₀² 3x² dx = 8, the tick
const GL = { x: ['000', '101', '010', '101', '000'], d: ['001', '001', '111', '101', '111'], '=': ['000', '111', '000', '111', '000'], '2': ['111', '001', '111', '100', '111'],
  '/': ['001', '001', '010', '100', '100'], '0': ['111', '101', '101', '101', '111'], '3': ['111', '001', '111', '001', '111'], '8': ['111', '101', '111', '101', '111'] };
function write(P, s, x, y, col, n = 99) {
  let k = 0;
  for (const ch of s) {
    if (k++ >= n) break;
    if (ch === ' ') { x += 2; continue; }
    if (ch === '∫') { for (const [a, b] of [[2, -1], [1, 0], [1, 1], [1, 2], [1, 3], [1, 4], [1, 5], [0, 6]]) P.set(x + a, y + b, col); x += 4; continue; }
    if (ch === '²') { for (const [a, b] of [[0, -1], [1, -1], [1, 0], [0, 1], [1, 1]]) P.set(x + a, y + b - 1, col); x += 3; continue; }
    if (ch === '₀') { for (const [a, b] of [[0, 0], [1, 0], [0, 1], [1, 1]]) P.set(x - 2 + a, y + 5 + b, col); continue; }
    const g = GL[ch]; if (!g) { x += 4; continue; }
    g.forEach((row, j) => [...row].forEach((c, i) => { if (c === '1') P.set(x + i, y + j, col); })); x += 4;
  }
}
const L1 = '∫x dx = x²/2', L2 = '∫₀² 3x² dx = 8';
function boardTex(stage) { const P = new PX(60, 36); P.fill((x, y) => (x < 1 || y < 1 || x > 58 || y > 34) ? [150, 154, 160] : [236, 238, 240]); const ink = [40, 70, 150], ink2 = [52, 52, 64], ok = [40, 130, 70];
  const n1 = [0, 1, 5, 99, 99, 99, 99, 99, 99][stage]; if (n1) write(P, L1, 9, 5, ink, n1);
  if (stage >= 4) { P.line(40, 15, 56, 15, ink2); P.line(42, 3, 42, 16, ink2); for (let i = 0; i <= 11; i++) { P.set(42 + i, 14 - i, ink); for (let j = 15 - i; j < 15; j++) if ((i + j) % 2 === 0) P.set(42 + i, j, [170, 190, 226]); } }
  const n2 = [0, 0, 0, 0, 0, 3, 9, 99, 99][stage]; if (n2) write(P, L2, 9, 21, ink2, n2);
  if (stage >= 8) for (const [a, b] of [[0, 2], [1, 3], [2, 4], [3, 3], [4, 2], [5, 1], [6, 0], [7, -1]]) { P.set(50 + a, 22 + b, ok); P.set(50 + a, 23 + b, ok); }
  return P.done(); }
const rbox = (w, h, d, m) => { const g = new THREE.BoxGeometry(w, h, d); g.translate(0, h / 2, 0); const me = new THREE.Mesh(g, m); me.castShadow = me.receiveShadow = true; return me; };
const std = c => new THREE.MeshStandardMaterial({ color: c, roughness: .9 });
const at = (o, x, y, z) => { o.position.set(x, y, z); return o; };
// a paper coffee cup: cream cup, brown sleeve, dark lid
function cup() { const c = new THREE.Group(); c.add(at(new THREE.Mesh(new THREE.CylinderGeometry(.034, .026, .09, 12).translate(0, .045, 0), std('#ece4d2')), 0, 0, 0));
  c.add(at(new THREE.Mesh(new THREE.CylinderGeometry(.033, .029, .035, 12), std('#8a5a34')), 0, .045, 0)); c.add(at(new THREE.Mesh(new THREE.CylinderGeometry(.037, .037, .012, 12), std('#3a3a40')), 0, .094, 0)); return c; }

// the chairs (x), the seat depth, where he stands at the board, where she stands at the board, where she stops on results day
const CH = { me: -1.1, her: -.35 }, SZ = -1.58, BH = [-.2, 0, -1.74], BI = [1.05, 0, -1.66], STOP = [.08, 0, -1.5], OUT = 1.95;
const TABLE = [-.72, 0, -1.3], TOPY = .5, CUP = { me: [-1.02, TOPY, -1.2], her: [-.27, TOPY, -1.22], down: [-.8, TOPY, -1.2] };

export function build() {
  const scene = new THREE.Scene(); scene.background = new THREE.Color('#1c2232');
  const found = box(3.6, 1.8, 2.6, mat(stoneTex())); found.position.set(0, -2.05, -1.1); scene.add(found);
  const slabM = new THREE.MeshStandardMaterial({ color: '#2a2622', roughness: .9 }), trimM = new THREE.MeshBasicMaterial({ color: '#d8c28e' });
  for (const y of [-.25, 2.0, 4.25]) { const s = box(3.5, .25, 2.5, slabM); s.position.set(0, y, -1.1); scene.add(s); const tr = box(3.5, .025, .02, trimM); tr.position.set(0, y + .11, .16); scene.add(tr); }
  const skyT = texOf(skyTex()), booksT = texOf(booksTex()), boardT = [...Array(9)].map((_, i) => texOf(boardTex(i)));
  const floors = FY.map((y0, f) => {
    const g = new THREE.Group(); g.position.y = y0; scene.add(g);
    const wM = mat(wallTex(2 + f));
    g.add(at(box(3.2, 2.0, .1, wM), 0, 0, -2.25)); for (const x of [-1.65, 1.65]) g.add(at(box(.1, 2.0, 2.4, wM), x, 0, -1.1));
    g.add(mesh(new THREE.BoxGeometry(3.2, .02, 2.25).translate(0, .01, -1.1), mat(woodPlanks(48, 48, { pw: 4, len: 40, seed: 3 + f }))));
    // the window over the table: the December afternoon
    g.add(at(new THREE.Mesh(new THREE.PlaneGeometry(.66, .52), new THREE.MeshBasicMaterial({ map: skyT })), -.72, 1.36, -2.19));
    const frM = std('#e4dccc');
    for (const [bw, bh, dx, dy] of [[.72, .05, 0, .26], [.72, .05, 0, -.26], [.05, .56, -.34, 0], [.05, .56, .34, 0], [.03, .52, 0, 0]]) g.add(at(new THREE.Mesh(new THREE.BoxGeometry(bw, bh, .03), frM), -.72 + dx, 1.36 + dy, -2.17));
    const sunL = new THREE.PointLight('#e8eeff', .9, 3.0, 1.2); g.add(at(sunL, -.72, 1.35, -1.75));
    // shelves of books, left and right
    for (const [x, w] of [[-1.38, .44], [1.36, .44]]) g.add(at(new THREE.Mesh(new THREE.BoxGeometry(w, 1.55, .26).translate(0, .775, 0), new THREE.MeshStandardMaterial({ map: booksT, roughness: .9 })), x, 0, -2.06));
    // the whiteboard and its tray
    const wb = new THREE.Mesh(new THREE.PlaneGeometry(.9, .54), new THREE.MeshStandardMaterial({ map: boardT[0], roughness: .5, emissive: '#3a3a3a', emissiveIntensity: .35 })); g.add(at(wb, .5, 1.38, -2.185));
    g.add(at(rbox(.9, .02, .05, std('#9a9ea4')), .5, 1.09, -2.17));
    // the study table, two chairs behind it, her notes, a green banker's lamp
    g.add(at(rbox(1.15, .04, .36, std('#7a5434')), TABLE[0], TOPY - .04, TABLE[2]));
    for (const [x, z] of [[-1.27, -1.44], [-.17, -1.44], [-1.27, -1.16], [-.17, -1.16]]) g.add(at(rbox(.04, TOPY - .04, .04, std('#4a3020')), x, 0, z));
    g.add(at(rbox(1.1, .2, .02, std('#6a4a2e')), TABLE[0], TOPY - .24, -1.13));   // front apron (hides their knees)
    for (const x of [CH.me, CH.her]) { const c = new THREE.Group(); g.add(at(c, x, 0, -1.74)); const m = std('#5a3c26'); c.add(at(rbox(.26, .03, .26, m), 0, .3, 0)); c.add(at(rbox(.26, .38, .03, m), 0, .33, -.13)); }
    const notes = new THREE.Group(); g.add(at(notes, -.46, TOPY, -1.3)); notes.add(at(rbox(.16, .006, .12, std('#f2ecdc')), 0, 0, 0)); notes.add(at(rbox(.12, .012, .03, std('#3a4a6a')), .13, 0, .02));
    const bag = rbox(.2, .26, .12, std('#2c3a52')); g.add(at(bag, -.02, 0, -1.84));
    const cups = { me: cup(), her: cup(), held: cup(), down: cup() }; for (const c of Object.values(cups)) g.add(c);
    cups.me.position.set(...CUP.me); cups.her.position.set(...CUP.her); cups.down.position.set(...CUP.down);
    // her exam sheet (results day)
    const sheet = new THREE.Mesh(new THREE.PlaneGeometry(.14, .18), new THREE.MeshStandardMaterial({ color: '#f2ecdc', roughness: .9, side: THREE.DoubleSide })); g.add(sheet);
    // the ceiling lights
    for (const x of [-.8, .6]) { g.add(at(rbox(.6, .03, .08, new THREE.MeshBasicMaterial({ color: '#f6f2e6' })), x, 1.93, -1.3)); g.add(at(glow('#fff6e4', .4, .55), x, 1.9, -1.3)); }
    const ceilL = new THREE.PointLight('#f6eedc', 1.2, 3.2, 1.3); g.add(at(ceilL, 0, 1.8, -1.3));
    const lightF = new THREE.PointLight('#fff0dc', 2.5, 3.6, 1.3); g.add(at(lightF, 0, 1.4, -.45));
    // —— him, Inès ——
    const W = { write0: { pose: 'write', step: 0 }, write1: { pose: 'write', step: 1 }, wblink: { pose: 'write', step: 0, blink: 1 } };
    const hero = makePerson({ top: 'red', bottom: 'grey', hair: 'hairDark', shoe: 'sneaker', buds: f === 0 }, {
      phone: { pose: 'phone' }, pblink: { pose: 'phone', blink: 1 }, look: { pose: 'look' }, sit: { pose: 'sit' }, ssmile: { pose: 'sit', smile: 1 },
      stand: { pose: 'stand' }, smile: { pose: 'stand', smile: 1 }, point: { pose: 'push' }, talk: { pose: 'talk', mouth: 1, smile: 1 }, talk2: { pose: 'talk', smile: 1 },
      clap: { pose: 'clap', smile: 1 }, clap2: { pose: 'clap', smile: 1, step: 1 }, ...W, ...WALK,
    });
    const ines = makePerson({ top: 'mustard', bottom: 'jean', hair: 'hairDark', hairStyle: 'long', glasses: 1, shoe: 'sneaker' }, {
      offer: { pose: 'sitpoint', smile: 1 }, offer2: { pose: 'sitpoint', smile: 1, mouth: 1 }, sit: { pose: 'sit' }, sblink: { pose: 'sit', blink: 1 }, ssmile: { pose: 'sit', smile: 1 },
      stand: { pose: 'stand' }, blink: { pose: 'stand', blink: 1 }, smile: { pose: 'stand', smile: 1 }, point: { pose: 'push' }, talk: { pose: 'talk', mouth: 1, smile: 1 },
      give: { pose: 'push', smile: 1 }, give2: { pose: 'push', smile: 1, mouth: 1 }, ...W, ...WALK,
    });
    for (const P of [hero, ines]) { P.shadow.visible = false; g.add(P.root); }
    const phoneL = new THREE.PointLight('#8fc0ff', 1.0, 1.4, 2); g.add(phoneL);
    return { g, wb, sunL, ceilL, lightF, notes, bag, cups, sheet, hero, ines, phoneL };
  });
  scene.add(new THREE.HemisphereLight('#8090b8', '#1c1814', 1.35));
  const fill = new THREE.PointLight('#c8d0ec', 3.0, 20, 1.2); fill.position.set(0, 2.3, 5); scene.add(fill);
  const _v = new THREE.Vector3(), alt = (t, r, k = 0) => Math.floor(t * r + k) % 2;
  const path = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)];
  // a walk through waypoints: [[x, z, t], ...]
  const route = (t, pts) => { for (let i = 0; i < pts.length - 1; i++) { const [x0, z0, t0] = pts[i], [x1, z1, t1] = pts[i + 1]; if (t >= t0 && t < t1) return { p: path([x0, 0, z0], [x1, 0, z1], seg(t, t0, t1)), f: walkFrame(t), flip: x1 < x0 }; } return null; };
  const wr = t => alt(t, 5) ? 'write0' : 'write1';

  function update(t, shot, cam, post, renderer) {
    const u = eio(seg(t, 0, T.end)); cam.position.set(0, 2.17, lerp(13.2, 12.9, u)); cam.lookAt(0, 2.17, -1); cam.fov = 24.0; cam.updateProjectionMatrix();
    const ph = phaseAt(t);
    floors.forEach((F, f) => {
      const up = f === 0, H = F.hero, I = F.ines;
      const alone = up && ph >= 1; F.ceilL.intensity = alone ? .95 : 1.2; F.lightF.intensity = alone ? 2.2 : 2.5;
      let hp = [CH.me, .02, SZ], hf = t % 2.9 < .1 ? 'pblink' : 'phone', hflip = false;
      let ip = [CH.her, .02, SZ], iff = 'ssmile', iflip = true, iv = true, held = false, sheetOn = false;
      let stage = 0, meCup = true, herCup = true, downCup = false, notesOn = true, bagOn = true;
      if (ph === 0) {
        // she slides a coffee to him; upstairs he answers without looking up, she packs and leaves; downstairs he goes to the board
        const offering = t < (up ? T.cupDown : T.stand);
        meCup = !offering;
        if (offering) { iff = t < 1.4 && alt(t, 4) ? 'offer2' : 'offer'; held = true; }
        if (up) {
          if (!offering) iff = t < T.pack ? (t % 1.4 < .1 ? 'sblink' : 'sit') : 'sit';
          if (t >= T.pack) notesOn = false;
          if (t >= T.rise) { bagOn = false; ip = [CH.her, 0, SZ + .08]; iff = t % 1.3 < .1 ? 'blink' : 'stand'; iflip = false; }
          if (t >= T.leave) { const w = route(t, [[CH.her, SZ + .08, T.leave], [.35, -1.05, 6.8], [OUT, -1.0, T.gone]]); if (w) { ip = w.p; iff = w.f; iflip = false; } else iv = false; }
        } else {
          if (t >= T.lock && t < T.stand) hf = 'sit';
          else if (t >= T.stand) {
            const w = route(t, [[CH.me, SZ + .08, T.toBoard], [-.75, -1.9, 2.0], [BH[0], BH[2], T.atBoard]]);
            if (t < T.toBoard) { hp = [CH.me, 0, SZ + .08]; hf = 'stand'; } else if (w) { hp = w.p; hf = w.f; } else { hp = BH; hf = t < T.w3 + .3 || (t >= T.w4 - .3 && t < T.w4 + .4) ? 'point' : (t < T.holdEnd && alt(t, 4) ? 'talk' : 'talk2'); }
          }
          stage = t >= T.w4 ? 4 : t >= T.w3 ? 3 : t >= T.w2 ? 2 : t >= T.w1 ? 1 : 0;
          // she gets up and joins him at the board, on its other side
          if (t >= 2.0) { const w = route(t, [[CH.her, SZ + .08, 2.1], [.25, -1.35, 2.6], [BI[0], BI[2], 3.0]]); if (w) { ip = w.p; iff = w.f; iflip = false; } else if (t < 2.1) { ip = [CH.her, 0, SZ + .08]; iff = 'stand'; } else { ip = BI; iflip = true; iff = t >= 5.0 && t < 5.6 ? (alt(t, 4) ? 'talk' : 'smile') : t % 1.9 < .1 ? 'blink' : 'smile'; } }
          else if (!offering) iff = t % 1.6 < .1 ? 'sblink' : 'ssmile';
        }
      } else if (ph === 1) {
        // an hour later: upstairs he is still on his phone, two coffees, her chair empty; downstairs she writes, he ticks it
        if (up) { iv = false; notesOn = false; bagOn = false; if (t >= T.look && t < T.lookEnd) hf = 'look'; }
        else {
          bagOn = true; ip = BI; iflip = true; hp = BH; hflip = false;
          stage = t >= T.tick ? 8 : t >= T.h3 ? 7 : t >= T.h2 ? 6 : t >= T.h1 ? 5 : 4;
          iff = t < T.h1 ? (alt(t, 4) ? 'talk' : 'smile') : t < T.h3 + .4 ? 'point' : (t < T.tick + .6 ? 'smile' : t % 1.7 < .1 ? 'blink' : 'smile');
          hf = t < T.tick - .3 ? (t % 2.3 < .1 ? 'stand' : 'smile') : t < T.tick + .4 ? 'point' : t < 12.6 ? (alt(t, 5) ? 'clap' : 'clap2') : 'smile';
        }
      } else {
        // results day: upstairs her text, he reads it alone; downstairs she walks in with her sheet and a coffee for him
        meCup = false; herCup = false; notesOn = false; bagOn = false;
        if (up) { iv = false; hf = t >= T.reply + .3 ? 'look' : (t % 2.9 < .1 ? 'pblink' : 'phone'); }
        else {
          stage = 8; hf = t < T.stop ? wr(t) : 'ssmile'; downCup = t >= T.cup;
          const w = route(t, [[OUT, -1.05, T.enter], [.4, -1.3, 14.25], [STOP[0], STOP[2], T.stop]]);
          if (w) { ip = w.p; iff = w.f; iflip = true; } else { ip = STOP; iflip = true; iff = t < T.cup + .2 ? (t < T.sheet + .8 && alt(t, 4) ? 'give2' : 'give') : 'smile'; sheetOn = t < T.cup; }
        }
      }
      if (F.wb.userData.s !== stage) { F.wb.material.map = boardT[stage]; F.wb.material.needsUpdate = true; F.wb.userData.s = stage; }
      H.root.position.set(...hp); H.frame(hf); H.face(cam, hflip);
      I.root.visible = iv; I.root.position.set(...ip); I.frame(iff); I.face(cam, iflip);
      F.cups.me.visible = meCup; F.cups.her.visible = herCup; F.cups.down.visible = downCup; F.notes.visible = notesOn; F.bag.visible = bagOn;
      F.cups.held.visible = held && iv; if (F.cups.held.visible) F.cups.held.position.copy(I.local(30, 22)).add(_v.set(0, -.05, .07));
      F.sheet.visible = sheetOn && iv; if (F.sheet.visible) { F.sheet.position.copy(I.local(30, 20)).add(_v.set(0, 0, .07)); F.sheet.rotation.set(0, 0, -.12); }
      const plit = ['phone', 'pblink', 'look'].includes(hf);
      F.phoneL.intensity = plit ? (alone ? 1.4 : 1.0) : 0; if (plit) F.phoneL.position.copy(H.local(25, 18)).add(_v.set(.2, .05, .2));
    });
    post.dof.focus = cam.position.distanceTo(_v.set(0, 2.1, -1.0)); post.dof.aper = 2; post.dof.maxCoc = 3;
    renderer.toneMappingExposure = 1.2; post.bloom.strength = .3; post.bloom.threshold = .88;
  }
  return { scene, update };
}
