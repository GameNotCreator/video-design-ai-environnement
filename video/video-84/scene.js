// "Le mémoire": the cut-away building, two floors, two sets. His room in March, at night (dark blue walls, a wooden
// floor, the bed on the left, a shelf of books, the window, the desk with his laptop and a lamp, the door at the back
// right, his mother standing in it). The defence room in June (pale plaster over a dark wainscot, grey lino, the
// projection screen, a wall clock, the jury table with its green cloth and three members, his mother on a chair in the
// front row). Phase 0, March: upstairs he scrolls, the document stays on page 1, the laptop falls asleep; downstairs he
// locks his phone, puts it face down and writes, the printed pages pile up. Phase 1, June: upstairs the slide is blank,
// the jury stares, his mother looks away at the verdict; downstairs the slide is full, the jury takes notes, then
// applauds, his mother stands up and claps.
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
// the defence room: pale plaster over a dark green wainscot, a rail between them
function classWallTex(s) { const P = new PX(48, 48), R = ramp(['#7a786c', '#8e8c80', '#a29f92', '#b4b0a2'], .45), Wd = ramp(['#22302a', '#2e3e36', '#3a4c42'], .45);
  P.fill((x, y) => y >= 46 ? [30, 30, 28] : y >= 34 ? (y === 34 ? [150, 140, 110] : Wd(.5 + ((x % 12) === 0 ? -.3 : 0) + (h2(x, y, s) - .5) * .2, x, y)) : R(.55 + (fbm(x * .2, y * .2, s) - .5) * .2 + (h2(x, y, s) - .5) * .06, x, y)); return P.done(); }
// 48x48: the grey lino floor, large squares
function linoTex(s) { const P = new PX(48, 48), A = ramp(['#2a2e30', '#363a3c', '#42464a'], .45), B = ramp(['#3e4244', '#4a4e52', '#565a5e'], .45);
  P.fill((x, y) => (((x >> 3) + (y >> 3)) % 2 ? A : B)(.5 + (h2(x, y, s) - .5) * .3, x, y)); return P.done(); }
function blanketTex() { const P = new PX(48, 30), R = ramp(['#1c2236', '#2a3350', '#3c4870', '#56658e'], .45); P.fill((x, y) => R(.5 + .2 * Math.sin(x * .5 + Math.sin(y * .3) * 2) + (h2(x, y, 4) - .5) * .2 + ((x + y) % 8 === 0 ? -.15 : 0), x, y)); return P.done(); }
// a March night: deep blue, the roofs across the street, a few lit windows, stars
function nightTex() { const P = new PX(24, 20); P.fill((x, y) => { const k = y / 20; let c = [14 + k * 12, 20 + k * 14, 48 + k * 18];
  const roof = 12 - Math.round(h2(x >> 2, 1, 5) * 4); if (y > roof) c = [12, 14, 24]; if (y > roof + 2 && h2(x >> 1, y >> 1, 7) > .82) c = [220, 180, 110]; if (h2(x, y, 9) > .94 && y < roof - 1) c = [210, 216, 232]; return c; }); return P.done(); }
// the laptop screen: a word processor (grey margins, the white page), n lines of text written; blank = the cursor only
function pageTex(n) { const P = new PX(34, 22); P.fill((x, y) => (x >= 8 && x < 26 && y >= 1) ? [244, 244, 240] : (y === 0 ? [60, 90, 150] : [96, 100, 110]));
  if (n === 0) { P.set(10, 3, [30, 30, 40]); P.set(10, 4, [30, 30, 40]); }
  for (let i = 0; i < n; i++) { const y = 3 + i * 2, len = i % 4 === 3 ? 8 : 14 - Math.floor(h2(i, 3, 2) * 3); for (let x = 10; x < 10 + len; x++) if (h2(x, y, 5) > .12) P.set(x, y, [70, 74, 90]); }
  return P.done(); }
// the slides: blank (a white page); results 1 (a title, a bar chart); results 2 (a title, a rising curve, three points)
function slideTex(kind) { const P = new PX(64, 40); P.fill((x, y) => (x === 0 || x === 63 || y === 0 || y === 39) ? [196, 198, 206] : [246, 246, 250]);
  if (kind === 'blank') return P.done();
  for (let y = 1; y < 8; y++) for (let x = 1; x < 63; x++) P.set(x, y, [30, 44, 78]);
  for (let x = 5; x < 34; x++) if (h2(x, 1, 3) > .2) { P.set(x, 3, [236, 226, 190]); P.set(x, 4, [236, 226, 190]); }
  for (let y = 12; y < 36; y++) P.set(6, y, [90, 96, 110]); for (let x = 6; x < 40; x++) P.set(x, 35, [90, 96, 110]);
  if (kind === 'res1') {
    [[9, 8, [60, 110, 180]], [16, 13, [60, 110, 180]], [23, 17, [60, 110, 180]], [30, 22, [216, 170, 70]]].forEach(([x0, h, c]) => { for (let y = 35 - h; y < 35; y++) for (let x = x0; x < x0 + 5; x++) P.set(x, y, c); });
  } else {
    for (let x = 7; x < 40; x++) { const y = Math.round(33 - (x - 7) * .55 - Math.sin(x * .4) * 1.5); P.set(x, y, [60, 110, 180]); P.set(x, y + 1, [60, 110, 180]); }
    P.set(38, 15, [216, 170, 70]); P.set(39, 15, [216, 170, 70]); P.set(38, 16, [216, 170, 70]); P.set(39, 16, [216, 170, 70]);
  }
  for (const y of [14, 21, 28]) { P.set(44, y, [30, 44, 78]); P.set(45, y, [30, 44, 78]); for (let x = 48; x < 60 - (y % 3); x++) if (h2(x, y, 2) > .15) P.set(x, y, [70, 74, 90]); }
  return P.done(); }
const rbox = (w, h, d, m) => { const g = new THREE.BoxGeometry(w, h, d); g.translate(0, h / 2, 0); const me = new THREE.Mesh(g, m); me.castShadow = me.receiveShadow = true; return me; };
const std = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: .85, ...o });
const at = (o, x, y, z) => { o.position.set(x, y, z); return o; };
const cyl = (r0, r1, h, m, n = 16) => new THREE.Mesh(new THREE.CylinderGeometry(r0, r1, h, n).translate(0, h / 2, 0), m);

// March: his seat behind the desk, the desk, the laptop, his phone face down, the pile of pages, his mother at the door
const SZ = -1.58, TOPY = .5, ME = .05, DESK = [.35, 0, -1.3], LAP = [.42, TOPY, -1.3], PHD = [.16, TOPY, -1.14], PILE = [.78, TOPY, -1.24];
const MOM0 = [1.15, 0, -1.55], DOOR = [1.22, -2.02];
// June: the screen, him by it, the jury (an assessor, the president), his mother's chair in the front row
const SCR = [-.75, 1.33], HERO1 = [-.05, 0, -1.5], JX = [.55, 1.1], JT = [.83, 0, -1.3], MOMS = [-1.35, .02, -.85];

export function build() {
  const scene = new THREE.Scene(); scene.background = new THREE.Color('#141826');
  const found = box(3.6, 1.8, 2.6, mat(stoneTex())); found.position.set(0, -2.05, -1.1); scene.add(found);
  const slabM = std('#2a2622', { roughness: .9 }), trimM = new THREE.MeshBasicMaterial({ color: '#d8c28e' });
  for (const y of [-.25, 2.0, 4.25]) { const s = box(3.5, .25, 2.5, slabM); s.position.set(0, y, -1.1); scene.add(s); const tr = box(3.5, .025, .02, trimM); tr.position.set(0, y + .11, .16); scene.add(tr); }
  const nightT = texOf(nightTex()), pages = [0, 2, 4, 6, 8].map(n => texOf(pageTex(n))), slides = { blank: texOf(slideTex('blank')), res1: texOf(slideTex('res1')), res2: texOf(slideTex('res2')) };
  const floors = FY.map((y0, f) => {
    const g = new THREE.Group(); g.position.y = y0; scene.add(g);
    const room = new THREE.Group(), hall = new THREE.Group(); g.add(room); g.add(hall);
    // —— the shell of each set: walls, floor ——
    for (const [G, wM, fM] of [[room, mat(roomWallTex(5 + f)), mat(woodPlanks(48, 48, { pw: 4, len: 40, seed: 7 + f, cols: ['#1a120e', '#2c1e16', '#43301f', '#5a4128', '#6e5032'] }))], [hall, mat(classWallTex(5 + f)), mat(linoTex(3 + f))]]) {
      G.add(at(box(3.2, 2.0, .1, wM), 0, 0, -2.25)); for (const x of [-1.65, 1.65]) G.add(at(box(.1, 2.0, 2.4, wM), x, 0, -1.1));
      G.add(mesh(new THREE.BoxGeometry(3.2, .02, 2.25).translate(0, .01, -1.1), fM));
    }
    // —— his room: the bed, the shelf of books, the window, the desk, the lamp, the laptop, the door ——
    const woodM = mat(woodPlanks(48, 48, { pw: 48, len: 96, seed: 6 + f, nails: false, cols: ['#1e140e', '#33231a', '#4a3424', '#5e4430'] }));
    room.add(at(box(.8, .2, 1.5, woodM), -1.18, 0, -1.4)); room.add(at(box(.78, .12, 1.46, mat(blanketTex())), -1.18, .2, -1.4));
    room.add(at(box(.6, .09, .3, std('#b8b4c4', { roughness: 1 })), -1.18, .32, -1.98));
    room.add(at(rbox(.7, .025, .18, woodM), -1.18, 1.22, -2.11));
    for (let i = 0; i < 9; i++) { const w = .05 + h2(i, 1, 3) * .03, hb = .16 + h2(i, 2, 3) * .08; room.add(at(rbox(w, hb, .14, std(['#3a4a6a', '#6a3a2a', '#c4b48a', '#2e5040', '#5a4a6e'][i % 5], { roughness: .8 })), -1.48 + i * .075, 1.245, -2.1)); }
    room.add(at(new THREE.Mesh(new THREE.PlaneGeometry(.62, .46), new THREE.MeshBasicMaterial({ map: nightT })), -.42, 1.38, -2.19));
    const frM = std('#2a2018', { roughness: .9 });
    for (const [bw, bh, dx, dy] of [[.68, .05, 0, .23], [.68, .05, 0, -.23], [.05, .5, -.33, 0], [.05, .5, .33, 0], [.03, .46, 0, 0]]) room.add(at(new THREE.Mesh(new THREE.BoxGeometry(bw, bh, .03), frM), -.42 + dx, 1.38 + dy, -2.17));
    const moonL = new THREE.PointLight('#8aa0e0', .7, 3, 1.5); room.add(at(moonL, -.42, 1.3, -1.7));
    // the desk (a top, a front panel) and his chair behind it
    room.add(at(rbox(1.2, .03, .42, woodM), DESK[0], TOPY - .03, DESK[2])); room.add(at(rbox(1.2, .2, .012, woodM), DESK[0], TOPY - .22, DESK[2] + .212));
    for (const [x, z] of [[-.22, -1.48], [.92, -1.48], [-.22, -1.12], [.92, -1.12]]) room.add(at(rbox(.04, TOPY - .03, .04, std('#2a2018')), x, 0, z));
    { const c = new THREE.Group(); room.add(at(c, ME, 0, -1.74)); const m = std('#3a3e4e'); c.add(at(rbox(.26, .03, .26, m), 0, .3, 0)); c.add(at(rbox(.26, .38, .03, m), 0, .33, -.13)); }
    room.add(at(rbox(.04, .03, .04, std('#202028')), .86, TOPY, -1.4)); room.add(at(rbox(.012, .22, .012, std('#202028')), .86, TOPY, -1.4));
    room.add(at(new THREE.Mesh(new THREE.ConeGeometry(.06, .07, 12, 1, true), std('#c8a050', { side: THREE.DoubleSide })), .86, TOPY + .24, -1.4));
    const lampG = glow('#ffc070', .26, 1.0); room.add(at(lampG, .86, TOPY + .2, -1.38));
    const lampL = new THREE.PointLight('#ffcf90', 1.4, 2.2, 1.5); room.add(at(lampL, .8, TOPY + .4, -1.1));
    // the laptop: the base, the lid turned towards him and us (its screen: the document, or dark when it sleeps)
    const lapM = std('#2a2c34', { roughness: .5, metalness: .3 });
    room.add(at(rbox(.32, .015, .22, lapM), ...LAP));
    const lid = new THREE.Group(); room.add(at(lid, LAP[0] + .02, LAP[1] + .015, LAP[2] - .1)); lid.rotation.y = -.55; lid.rotation.x = -.2;
    lid.add(at(rbox(.32, .21, .01, lapM), 0, 0, -.006));
    const scrM = new THREE.MeshBasicMaterial({ map: pages[0] }); const scr = new THREE.Mesh(new THREE.PlaneGeometry(.3, .19), scrM); lid.add(at(scr, 0, .105, .001));
    const scrL = new THREE.PointLight('#cfe0ff', .9, 1.4, 2); room.add(at(scrL, LAP[0] - .2, TOPY + .3, -1.2));
    const facedown = at(rbox(.08, .012, .15, std('#16161c', { roughness: .4 })), ...PHD); facedown.visible = false; room.add(facedown);
    // the pile of printed pages (downstairs it grows all spring)
    const pile = new THREE.Group(); room.add(at(pile, ...PILE)); pile.add(rbox(.17, .12, .23, std('#ece8dc', { roughness: .9 }))); pile.add(at(rbox(.172, .004, .232, std('#c8c2b0')), 0, .06, 0));
    // the door at the back right: the frame, the leaf (open while she stands in it), the warm hallway behind
    for (const [bw, bh, dx, dy] of [[.05, 1.32, -.33, 0], [.05, 1.32, .33, 0], [.71, .05, 0, 1.32]]) room.add(at(rbox(bw, bh, .05, std('#3a2a1e')), DOOR[0] + dx, dy, -2.18));
    const hallM = new THREE.MeshBasicMaterial({ color: '#c89a5a' }); const hallP = new THREE.Mesh(new THREE.PlaneGeometry(.6, 1.3), hallM); room.add(at(hallP, DOOR[0], .65, -2.195));
    const leaf = new THREE.Group(); room.add(at(leaf, DOOR[0] + .3, 0, -2.17)); leaf.add(at(rbox(.6, 1.3, .035, std('#5a4030', { roughness: .7 })), -.3, 0, 0)); leaf.add(at(rbox(.03, .03, .05, std('#c8b070', { metalness: .5 })), -.54, .62, .03));
    const hallL = new THREE.PointLight('#ffd0a0', .9, 2.0, 1.5); room.add(at(hallL, DOOR[0], 1.0, -1.85));
    // —— the defence room: the screen, the clock, the jury table, the chairs, the ceiling light ——
    hall.add(at(rbox(.92, .64, .03, std('#22242a')), SCR[0], SCR[1] - .32, -2.2));
    const slideM = new THREE.MeshBasicMaterial({ map: slides.blank }); hall.add(at(new THREE.Mesh(new THREE.PlaneGeometry(.86, .54), slideM), SCR[0], SCR[1], -2.18));
    const slideL = new THREE.PointLight('#e8eeff', .9, 2.2, 1.4); hall.add(at(slideL, SCR[0], SCR[1] - .1, -1.7));
    hall.add(at(new THREE.Mesh(new THREE.CylinderGeometry(.1, .1, .02, 20).rotateX(Math.PI / 2), std('#ece8dc', { roughness: .5 })), .75, 1.62, -2.19));
    const handM = std('#1a1a1a'); const hand1 = new THREE.Mesh(new THREE.BoxGeometry(.012, .07, .005).translate(0, .035, 0), handM), hand2 = new THREE.Mesh(new THREE.BoxGeometry(.01, .05, .005).translate(0, .025, 0), handM);
    hall.add(at(hand1, .75, 1.62, -2.175)); hall.add(at(hand2, .75, 1.62, -2.175));
    const tubeM = new THREE.MeshBasicMaterial({ color: '#eef4ff' }); hall.add(at(rbox(.012, .1, .012, std('#3a3a3a')), .2, 1.9, -1.2)); hall.add(at(rbox(.9, .03, .07, tubeM), .2, 1.88, -1.2));
    hall.add(at(glow('#dfe8ff', .5, .8), .2, 1.86, -1.2));
    const tubeL = new THREE.PointLight('#e8eeff', 1.6, 3.4, 1.3); hall.add(at(tubeL, .2, 1.7, -1.1));
    // the jury table: the top, the green cloth hanging in front, papers, water, three name plates; their chairs
    const clothM = std('#24402e', { roughness: .95 });
    hall.add(at(rbox(.9, .03, .42, clothM), JT[0], TOPY - .03, JT[2])); hall.add(at(rbox(.9, .46, .012, clothM), JT[0], TOPY - .47, JT[2] + .212));
    for (const x of JX) {
      const c = new THREE.Group(); hall.add(at(c, x, 0, -1.74)); const m = std('#3a3020'); c.add(at(rbox(.26, .03, .26, m), 0, .3, 0)); c.add(at(rbox(.26, .38, .03, m), 0, .33, -.13));
      hall.add(at(rbox(.16, .004, .2, std('#ece8dc')), x - .04, TOPY, -1.3)); hall.add(at(rbox(.14, .05, .02, std('#e4dccc')), x, TOPY, -1.12));
    }
    hall.add(at(cyl(.02, .02, .11, std('#c8dce8', { roughness: .1, transparent: true, opacity: .6 })), .84, TOPY, -1.4));
    { const c = new THREE.Group(); hall.add(at(c, MOMS[0], 0, MOMS[2] - .12)); const m = std('#4a4e5e'); c.add(at(rbox(.26, .03, .26, m), 0, .3, 0)); c.add(at(rbox(.03, .38, .26, m), -.13, .33, 0)); }
    // the light in front of the characters so the sprites are lit
    const lightF = new THREE.PointLight('#ffeedc', 2.5, 3.6, 1.3); g.add(at(lightF, 0, 1.4, -.45));
    const momL = new THREE.PointLight('#fff0e0', 1.0, 1.6, 1.5); hall.add(at(momL, -1.05, 1.2, -.35));   // his mother, in the front row
    // —— him, his mother, the jury ——
    const hero = makePerson({ top: 'red', bottom: 'grey', hair: 'hairDark', shoe: 'sneaker', buds: f === 0 }, {
      phone: { pose: 'phone' }, pblink: { pose: 'phone', blink: 1 }, sit: { pose: 'sit' }, ssmile: { pose: 'sit', smile: 1 }, sblink: { pose: 'sit', blink: 1 },
      stalk: { pose: 'sittalk', mouth: 1, smile: 1 }, w0: { pose: 'write', step: 0 }, w1: { pose: 'write', step: 1 },
      stand: { pose: 'stand' }, sbl: { pose: 'stand', blink: 1 }, talk: { pose: 'talk', mouth: 1 }, talk0: { pose: 'talk' }, um: { pose: 'stand', mouth: 1 },
      point: { pose: 'push' }, pointm: { pose: 'push', mouth: 1 }, smile: { pose: 'stand', smile: 1 },
    });
    const mom = makePerson({ top: 'teal', bottom: 'navy', hair: 'hairBrown', hairStyle: 'bun', glasses: 1, shoe: 'shoe' }, {
      stand: { pose: 'stand' }, ssmile: { pose: 'stand', smile: 1 }, talk: { pose: 'talk', mouth: 1, smile: 1 }, wave: { pose: 'wave', smile: 1 },
      sit: { pose: 'sit' }, sitsm: { pose: 'sit', smile: 1 }, sblink: { pose: 'sit', blink: 1 }, c0: { pose: 'clap', smile: 1 }, c1: { pose: 'clap', smile: 1, step: 1 }, ...WALK,
    });
    const juryF = { sit: { pose: 'sit' }, sblink: { pose: 'sit', blink: 1 }, ssmile: { pose: 'sit', smile: 1 }, look: { pose: 'look', nophone: 1 }, talk: { pose: 'sittalk', mouth: 1 }, talk0: { pose: 'sittalk' },
      w0: { pose: 'write', step: 0 }, w1: { pose: 'write', step: 1 }, c0: { pose: 'sitclap', smile: 1 }, c1: { pose: 'sitclap', smile: 1, step: 1 } };
    const jury = [
      makePerson({ top: 'purple', bottom: 'black', hair: 'hairGrey', hairStyle: 'bun', shoe: 'shoe' }, juryF),
      makePerson({ top: 'navy', bottom: 'black', hair: 'hairWhite', glasses: 1, suit: 1, shoe: 'shoe' }, juryF),
    ];
    for (const P of [hero, mom, ...jury]) { P.shadow.visible = false; g.add(P.root); }
    const phoneL = new THREE.PointLight('#8fc0ff', 1.0, 1.4, 2); g.add(phoneL);
    return { g, room, hall, scr, scrM, scrL, lampL, lampG, moonL, facedown, pile, leaf, hallP, hallL, slideM, slideL, tubeL, hand1, hand2, lightF, hero, mom, jury, phoneL };
  });
  scene.add(new THREE.HemisphereLight('#7a88b8', '#1c1814', 1.3));
  const fill = new THREE.PointLight('#c8d0ec', 3.0, 20, 1.2); fill.position.set(0, 2.3, 5); scene.add(fill);
  const _v = new THREE.Vector3(), alt = (t, r, k = 0) => Math.floor(t * r + k) % 2;
  const path = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)];
  // a walk through waypoints: [[x, z, t], ...]
  const route = (t, pts) => { for (let i = 0; i < pts.length - 1; i++) { const [x0, z0, t0] = pts[i], [x1, z1, t1] = pts[i + 1]; if (t >= t0 && t < t1) return { p: path([x0, 0, z0], [x1, 0, z1], seg(t, t0, t1)), flip: x1 < x0 }; } return null; };
  const seat = x => [x, .02, SZ];

  function update(t, shot, cam, post, renderer) {
    const u = eio(seg(t, 0, T.end)); cam.position.set(0, 2.17, lerp(13.2, 12.9, u)); cam.lookAt(0, 2.17, -1); cam.fov = 24.0; cam.updateProjectionMatrix();
    const ph = phaseAt(t);
    floors.forEach((F, f) => {
      const up = f === 0, H = F.hero, Mo = F.mom, defence = ph >= 1;
      let hp = seat(ME), hf = 'phone', hflip = false;
      let op = MOM0, of = 'ssmile', oflip = true, ov = true;
      const jf = ['sit', 'sit'], jflip = true;
      if (!defence) {
        // March: his mother at the door; upstairs he keeps scrolling, downstairs he locks his phone and writes
        if (t < 1.2) of = alt(t, 4) ? 'talk' : 'ssmile';
        if (up) {
          hf = t % 2.9 < .1 ? 'pblink' : 'phone';
          if (t >= T.rep + .5) of = 'stand';   // her smile goes
        } else {
          if (t < T.lock) hf = 'phone';
          else if (t < T.down + .25) hf = 'sit';
          else if (t >= T.rep && t < T.rep + 1.3) hf = alt(t, 4) ? 'stalk' : 'ssmile';
          else hf = alt(t, 3) ? 'w1' : 'w0';
          if (t >= T.rep + .3 && t < T.momGo) of = t < T.rep + 1.0 ? 'wave' : 'ssmile';
        }
        if (t >= T.momGo) {
          const w = route(t, [[MOM0[0], MOM0[2], T.momGo], [DOOR[0], DOOR[1], T.momOut - .1]]);
          if (w) { op = w.p; of = walkFrame(t); oflip = false; } else ov = false;
        }
      } else {
        // June, the defence
        hp = HERO1; op = MOMS; oflip = false;
        if (up) {
          hf = t % 2.7 < .1 ? 'sbl' : 'stand';
          if (t >= T.um && t < T.umEnd) hf = alt(t, 2.5) ? 'um' : 'stand';
          if (t >= T.slide2 && t < T.slide2 + .9) { hflip = true; hf = 'stand'; }   // he looks back at the blank slide
          // the jury stares, one after the other; the president notes something; the verdict
          [T.stare, T.stare + .45].forEach((a, i) => { if (t >= a && t < 12.1) jf[i] = 'look'; else jf[i] = (t + i * .7) % 2.6 < .1 ? 'sblink' : 'sit'; });
          if (t >= 12.1 && t < T.verdict - .2) jf[1] = alt(t, 3) ? 'w1' : 'w0';
          if (t >= T.verdict && t < T.verdict + 1.3) jf[1] = alt(t, 4) ? 'talk' : 'talk0';
          // his mother: smiling, then not, then she looks away
          of = t < T.sad ? 'sitsm' : (t % 2.4 < .1 ? 'sblink' : 'sit');
          if (t >= T.verdict + .5) oflip = true;
        } else {
          hf = alt(t, 4) ? 'talk' : 'talk0';
          if (t < T.um) hf = 'smile';
          if (t >= T.point && t < T.pointEnd) { hflip = true; hf = alt(t, 3) ? 'pointm' : 'point'; }
          if (t >= T.slide2 - .1 && t < T.slide2 + .9) { hflip = true; hf = 'point'; }
          if (t >= 12.6) hf = t % 2.5 < .1 ? 'sbl' : 'smile';
          // the jury takes notes, then the president: the verdict, and everybody applauds
          for (let i = 0; i < 2; i++) {
            if (t >= T.notes + i * .3 && t < 13.2) jf[i] = alt(t, 2.6, i * .5) ? 'w1' : 'w0';
            else jf[i] = t >= 13.2 ? 'ssmile' : ((t + i * .7) % 2.6 < .1 ? 'sblink' : 'sit');
            if (t >= T.clap && t < 16.4) jf[i] = alt(t, 5, i * .4) ? 'c1' : 'c0';
          }
          if (t >= T.verdict && t < T.clap) jf[1] = alt(t, 4) ? 'talk' : 'ssmile';
          of = 'sitsm';
          if (t >= T.clap) { op = [MOMS[0], 0, MOMS[2]]; of = t < 16.6 ? (alt(t, 5) ? 'c1' : 'c0') : 'ssmile'; }
        }
      }
      F.room.visible = !defence; F.hall.visible = defence;
      H.root.position.set(...hp); H.frame(hf); H.face(cam, hflip);
      Mo.root.visible = ov; Mo.root.position.set(...op); Mo.frame(of); Mo.face(cam, oflip);
      F.jury.forEach((J, i) => { J.root.visible = defence; J.root.position.set(...seat(JX[i])); J.frame(jf[i]); J.face(cam, jflip); });
      // March: the phone face down, the laptop (the page fills downstairs; upstairs it sleeps), the pile, the door
      F.facedown.visible = !up && !defence && t >= T.down;
      const asleep = up && t >= T.sleep, n = up ? 0 : Math.min(4, Math.floor(1 + 4 * seg(t, T.type, T.type + 4)) * (t >= T.type ? 1 : 0));
      F.scrM.map = pages[n]; F.scrM.color.set(asleep ? '#06070a' : '#ffffff');
      F.scrL.intensity = asleep ? 0 : .9;
      F.pile.visible = !up && t >= T.type + .4; F.pile.scale.y = Math.max(.02, ss(seg(t, T.type + .4, T.pages)));
      const open = t < T.momOut ? 1 : 1 - ss(seg(t, T.momOut, T.momOut + .25));
      F.leaf.rotation.y = .95 * open; F.hallP.visible = open > .05; F.hallL.intensity = .9 * open;
      // June: the slide (blank upstairs; results downstairs, the second slide after the click), the clock
      F.slideM.map = up ? slides.blank : (t >= T.slide2 ? slides.res2 : slides.res1);
      F.hand1.rotation.z = -.1 - t * .02; F.hand2.rotation.z = -2.2 - t * .002;
      F.lightF.color.set(defence ? '#fff4e8' : '#ffe8d0'); F.lightF.intensity = defence ? 2.4 : 2.0;
      const plit = ['phone', 'pblink'].includes(hf);
      F.phoneL.intensity = plit ? .8 : 0; if (plit) F.phoneL.position.copy(H.local(25, 18)).add(_v.set(0, .05, .25));
    });
    post.dof.focus = cam.position.distanceTo(_v.set(0, 2.1, -1.0)); post.dof.aper = 2; post.dof.maxCoc = 3;
    renderer.toneMappingExposure = 1.2; post.bloom.strength = .3; post.bloom.threshold = .88;
  }
  return { scene, update };
}
