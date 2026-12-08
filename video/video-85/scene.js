// "L'oral d'éloquence": the cut-away building, two floors, two sets. His room the night before (dark blue walls, a
// wooden floor, the bed under the window on the left, his chair, the contest flyer pinned to the wall, a floor lamp, a
// tall standing mirror on the right). The stage of the final the next day (a navy velvet curtain, wood-panelled sides,
// a low wooden stage with footlights, the lectern and its microphone in a warm spot, the jury table on the right with
// two members, and him on a chair in the audience, front left).
// Phase 0, the eve: upstairs he scrolls while she rehearses, then she turns to the mirror and rehearses alone;
// downstairs he locks his phone, listens, points at her text ("Respire ici.") and she goes again.
// Phase 1, the final: upstairs she freezes at the lectern, the jury stares, she turns away, he is still on his phone;
// downstairs she speaks, the jury takes notes, then applauds, he stands up and claps, she points at him.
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
// the stage: a navy velvet curtain in deep vertical folds, a darker hem
function curtainTex(s) { const P = new PX(48, 48), R = ramp(['#0a0d1a', '#121a32', '#1c284a', '#2a3a64'], .45);
  P.fill((x, y) => R(.48 + .3 * Math.sin(x * .85 + Math.sin(y * .05) * .4) + (h2(x, y, s) - .5) * .08 - (y >= 44 ? .25 : 0), x, y)); return P.done(); }
// the sides of the stage: dark wood panels with grooves
function panelTex(s) { const P = new PX(48, 48), R = ramp(['#160e0a', '#241810', '#342418', '#463222'], .45);
  P.fill((x, y) => R(.5 + ((x % 12) === 0 || (y % 24) === 0 ? -.35 : 0) + (fbm(x * .3, y * .05, s) - .5) * .3, x, y)); return P.done(); }
function blanketTex() { const P = new PX(48, 30), R = ramp(['#1c2236', '#2a3350', '#3c4870', '#56658e'], .45); P.fill((x, y) => R(.5 + .2 * Math.sin(x * .5 + Math.sin(y * .3) * 2) + (h2(x, y, 4) - .5) * .2 + ((x + y) % 8 === 0 ? -.15 : 0), x, y)); return P.done(); }
// the night outside: deep blue, the roofs across the street, a few lit windows, stars
function nightTex() { const P = new PX(24, 20); P.fill((x, y) => { const k = y / 20; let c = [14 + k * 12, 20 + k * 14, 48 + k * 18];
  const roof = 12 - Math.round(h2(x >> 2, 1, 5) * 4); if (y > roof) c = [12, 14, 24]; if (y > roof + 2 && h2(x >> 1, y >> 1, 7) > .82) c = [220, 180, 110]; if (h2(x, y, 9) > .94 && y < roof - 1) c = [210, 216, 232]; return c; }); return P.done(); }
// the mirror: pale silver-blue glass, darker at the bottom, two diagonal highlights
function mirrorTex() { const P = new PX(16, 40); P.fill((x, y) => { const k = y / 40, d = (x + y * .45) % 22; let c = [176 - k * 60, 188 - k * 60, 206 - k * 54];
  if (d > 4 && d < 6.5) c = c.map(v => Math.min(255, v + 46)); if (d > 8 && d < 9) c = c.map(v => Math.min(255, v + 24)); return c.map(Math.round); }); return P.done(); }
// the contest flyer pinned on his wall: cream paper, a navy band, a gold microphone, three lines of print (no words)
function flyerTex() { const P = new PX(18, 24); P.fill((x, y) => y < 6 ? [32, 44, 84] : [236, 228, 206]);
  for (let x = 3; x < 15; x++) if (h2(x, 2, 4) > .25) P.set(x, 3, [226, 206, 150]);
  for (let y = 8; y < 13; y++) for (let x = 7; x < 11; x++) if (!((y === 8 || y === 12) && (x === 7 || x === 10))) P.set(x, y, [196, 156, 70]);
  for (let y = 13; y < 16; y++) P.set(9, y, [150, 116, 52]); for (let x = 7; x < 12; x++) P.set(x, 16, [150, 116, 52]);
  for (const y of [19, 21]) for (let x = 3; x < (y === 21 ? 11 : 15); x++) if (h2(x, y, 6) > .15) P.set(x, y, [90, 92, 104]);
  return P.done(); }
const rbox = (w, h, d, m) => { const g = new THREE.BoxGeometry(w, h, d); g.translate(0, h / 2, 0); const me = new THREE.Mesh(g, m); me.castShadow = me.receiveShadow = true; return me; };
const std = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: .85, ...o });
const at = (o, x, y, z) => { o.position.set(x, y, z); return o; };
const cyl = (r0, r1, h, m, n = 16) => new THREE.Mesh(new THREE.CylinderGeometry(r0, r1, h, n).translate(0, h / 2, 0), m);
const chair = (m, side = false) => { const c = new THREE.Group(); c.add(at(rbox(.26, .03, .26, m), 0, .3, 0)); c.add(side ? at(rbox(.03, .38, .26, m), -.13, .33, 0) : at(rbox(.26, .38, .03, m), 0, .33, -.13));
  for (const [x, z] of [[-.11, -.11], [.11, -.11], [-.11, .11], [.11, .11]]) c.add(at(rbox(.025, .3, .025, m), x, 0, z)); return c; };

// the eve: his chair, her place in front of him, her place at the mirror, the mirror
const SZ = -1.58, ME = -.2, HER0 = [.62, 0, -1.5], HERM = [1.0, 0, -1.55], MIR = [1.38, -1.66];
// the final: the stage height, her at the lectern, the jury (an assessor, the president), the jury table, him in the audience
const STG = 0, LECT = [-.35, STG, -1.5], JX = [.62, 1.12], JT = [.87, 0, -1.3], AUD = [-1.15, .02, -.85], TOPY = .5;

export function build() {
  const scene = new THREE.Scene(); scene.background = new THREE.Color('#141826');
  const found = box(3.6, 1.8, 2.6, mat(stoneTex())); found.position.set(0, -2.05, -1.1); scene.add(found);
  const slabM = std('#2a2622', { roughness: .9 }), trimM = new THREE.MeshBasicMaterial({ color: '#d8c28e' });
  for (const y of [-.25, 2.0, 4.25]) { const s = box(3.5, .25, 2.5, slabM); s.position.set(0, y, -1.1); scene.add(s); const tr = box(3.5, .025, .02, trimM); tr.position.set(0, y + .11, .16); scene.add(tr); }
  const nightT = texOf(nightTex()), mirT = texOf(mirrorTex()), flyT = texOf(flyerTex());
  const floors = FY.map((y0, f) => {
    const g = new THREE.Group(); g.position.y = y0; scene.add(g);
    const room = new THREE.Group(), hall = new THREE.Group(); g.add(room); g.add(hall);
    // —— the shell of each set: back wall, side walls, floor ——
    const roomW = mat(roomWallTex(5 + f)), roomF = mat(woodPlanks(48, 48, { pw: 4, len: 40, seed: 7 + f, cols: ['#1a120e', '#2c1e16', '#43301f', '#5a4128', '#6e5032'] }));
    room.add(at(box(3.2, 2.0, .1, roomW), 0, 0, -2.25)); for (const x of [-1.65, 1.65]) room.add(at(box(.1, 2.0, 2.4, roomW), x, 0, -1.1));
    room.add(mesh(new THREE.BoxGeometry(3.2, .02, 2.25).translate(0, .01, -1.1), roomF));
    const curM = mat(curtainTex(3 + f)), panM = mat(panelTex(4 + f)), hallF = mat(woodPlanks(48, 48, { pw: 4, len: 48, seed: 3 + f, cols: ['#140e0a', '#22170f', '#332316', '#46301c'] }));
    hall.add(at(box(3.2, 2.0, .1, curM), 0, 0, -2.25)); for (const x of [-1.65, 1.65]) hall.add(at(box(.1, 2.0, 2.4, panM), x, 0, -1.1));
    hall.add(mesh(new THREE.BoxGeometry(3.2, .02, 2.25).translate(0, .01, -1.1), hallF));
    // —— his room: the bed under the window, his chair, the flyer, the floor lamp, the mirror ——
    room.add(at(box(.8, .2, 1.5, mat(woodPlanks(48, 48, { pw: 48, len: 96, seed: 6 + f, nails: false, cols: ['#1e140e', '#33231a', '#4a3424', '#5e4430'] }))), -1.18, 0, -1.4));
    room.add(at(box(.78, .12, 1.46, mat(blanketTex())), -1.18, .2, -1.4)); room.add(at(box(.6, .09, .3, std('#b8b4c4', { roughness: 1 })), -1.18, .32, -1.98));
    room.add(at(new THREE.Mesh(new THREE.PlaneGeometry(.62, .46), new THREE.MeshBasicMaterial({ map: nightT })), -1.1, 1.32, -2.19));
    const frM = std('#2a2018', { roughness: .9 });
    for (const [bw, bh, dx, dy] of [[.68, .05, 0, .23], [.68, .05, 0, -.23], [.05, .5, -.33, 0], [.05, .5, .33, 0], [.03, .46, 0, 0]]) room.add(at(new THREE.Mesh(new THREE.BoxGeometry(bw, bh, .03), frM), -1.1 + dx, 1.32 + dy, -2.17));
    const moonL = new THREE.PointLight('#8aa0e0', .7, 3, 1.5); room.add(at(moonL, -1.1, 1.25, -1.7));
    room.add(at(chair(std('#3a3e4e')), ME, 0, -1.74));
    room.add(at(new THREE.Mesh(new THREE.PlaneGeometry(.27, .36), new THREE.MeshBasicMaterial({ map: flyT, color: '#d8d0c0' })), -.6, 1.52, -2.19));
    room.add(at(cyl(.012, .012, .02, std('#c8b070', { metalness: .5 })), -.6, 1.68, -2.18));
    // the floor lamp in the back corner, between her and the mirror
    room.add(at(cyl(.08, .08, .02, std('#202028')), .2, 0, -2.0)); room.add(at(rbox(.02, 1.32, .02, std('#202028')), .2, 0, -2.0));
    room.add(at(new THREE.Mesh(new THREE.ConeGeometry(.12, .16, 14, 1, true), std('#c8a050', { side: THREE.DoubleSide })), .2, 1.4, -2.0));
    const lampG = glow('#ffc070', .34, 1.0); room.add(at(lampG, .2, 1.33, -1.97));
    const lampL = new THREE.PointLight('#ffcf90', 1.3, 2.4, 1.5); room.add(at(lampL, .3, 1.3, -1.6));
    // the tall standing mirror on the right, turned towards her
    const mir = new THREE.Group(); room.add(at(mir, MIR[0], 0, MIR[1])); mir.rotation.y = -.62;
    const mfM = std('#3a2a1e', { roughness: .7 });
    for (const [bw, bh, dx, dy] of [[.5, .04, 0, 1.24], [.5, .04, 0, .14], [.04, 1.14, -.23, .14], [.04, 1.14, .23, .14]]) mir.add(at(rbox(bw, bh, .04, mfM), dx, dy, 0));
    mir.add(at(new THREE.Mesh(new THREE.PlaneGeometry(.42, 1.06), new THREE.MeshBasicMaterial({ map: mirT })), 0, .71, .021));
    for (const dx of [-.2, .2]) mir.add(at(rbox(.04, .03, .3, mfM), dx, 0, 0));
    // —— the stage: the platform and its footlights, the lectern, the spot, the jury table, his chair in the audience ——
    const stgM = mat(woodPlanks(48, 48, { pw: 4, len: 48, seed: 11 + f, cols: ['#2a1a10', '#3e2816', '#5a3c20', '#74502c', '#8a6236'] }));
    hall.add(mesh(new THREE.BoxGeometry(2.55, .012, 1.15).translate(.33, .016, -1.67), stgM)); hall.add(at(rbox(2.55, .012, .015, std('#c8a860', { metalness: .4 })), .33, .01, -1.09));
    for (let i = 0; i < 6; i++) hall.add(at(glow('#ffd8a0', .09, .9), -.8 + i * .46, STG + .02, -1.07));
    const lecM = std('#4a3020', { roughness: .7 });
    hall.add(at(rbox(.46, .92, .26, lecM), LECT[0], STG, -1.24)); hall.add(at(rbox(.52, .03, .32, lecM), LECT[0], STG + .92, -1.26));
    hall.add(at(new THREE.Mesh(new THREE.CircleGeometry(.07, 20), std('#c8a860', { metalness: .5, roughness: .4 })), LECT[0], STG + .62, -1.105));
    const neck = rbox(.012, .24, .012, std('#1a1a1e', { metalness: .6 })); neck.rotation.x = -.5; hall.add(at(neck, LECT[0] + .1, STG + .94, -1.22));
    hall.add(at(new THREE.Mesh(new THREE.SphereGeometry(.028, 10, 8), std('#16161a', { roughness: .5 })), LECT[0] + .1, STG + 1.15, -1.33));
    const spotG = new THREE.Mesh(new THREE.CircleGeometry(.48, 28).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: '#ffd9a0', transparent: true, opacity: .16, depthWrite: false, blending: THREE.AdditiveBlending }));
    hall.add(at(spotG, LECT[0], STG + .012, -1.5));
    const spotL = new THREE.PointLight('#ffe2b8', 1.8, 2.6, 1.4); hall.add(at(spotL, LECT[0] + .1, 1.75, -1.05));
    const clothM = std('#1e3a3a', { roughness: .95 });
    hall.add(at(rbox(.9, .03, .42, clothM), JT[0], STG + TOPY - .03, JT[2])); hall.add(at(rbox(.9, .46, .012, clothM), JT[0], STG + TOPY - .47, JT[2] + .212));
    for (const x of JX) { hall.add(at(chair(std('#3a3020')), x, STG, -1.74)); hall.add(at(rbox(.16, .004, .2, std('#ece8dc')), x - .04, STG + TOPY, -1.3)); hall.add(at(rbox(.14, .05, .02, std('#e4dccc')), x, STG + TOPY, -1.12)); }
    hall.add(at(cyl(.02, .02, .11, std('#c8dce8', { roughness: .1, transparent: true, opacity: .6 })), .84, STG + TOPY, -1.4));
    hall.add(at(chair(std('#4a4e5e'), true), AUD[0], 0, AUD[2] - .12));
    const audL = new THREE.PointLight('#fff0e0', 1.0, 1.6, 1.5); hall.add(at(audL, -.95, 1.2, -.35));   // him, in the audience
    // the light in front of the characters so the sprites are lit
    const lightF = new THREE.PointLight('#ffeedc', 2.5, 3.6, 1.3); g.add(at(lightF, 0, 1.4, -.45));
    // —— him, her, the jury ——
    const hero = makePerson({ top: 'red', bottom: 'grey', hair: 'hairDark', shoe: 'sneaker', buds: f === 0 }, {
      phone: { pose: 'phone' }, pblink: { pose: 'phone', blink: 1 }, sit: { pose: 'sit' }, ssmile: { pose: 'sit', smile: 1 }, sblink: { pose: 'sit', blink: 1 },
      sp: { pose: 'sitpoint', mouth: 1 }, sp0: { pose: 'sitpoint' }, stand: { pose: 'stand' }, smile: { pose: 'stand', smile: 1 },
      c0: { pose: 'clap', smile: 1 }, c1: { pose: 'clap', smile: 1, step: 1 }, wave: { pose: 'wave', smile: 1 },
    });
    const her = makePerson({ top: 'mustard', bottom: 'navy', hair: 'hairBrown', hairStyle: 'long', shoe: 'shoe' }, {
      stand: { pose: 'stand' }, sbl: { pose: 'stand', blink: 1 }, ssmile: { pose: 'stand', smile: 1 }, talk: { pose: 'talk', mouth: 1 }, talk0: { pose: 'talk' },
      um: { pose: 'stand', mouth: 1 }, push: { pose: 'push', mouth: 1 }, push0: { pose: 'push', smile: 1 }, ...WALK,
    });
    const juryF = { sit: { pose: 'sit' }, sblink: { pose: 'sit', blink: 1 }, ssmile: { pose: 'sit', smile: 1 }, look: { pose: 'look', nophone: 1 }, talk: { pose: 'sittalk', mouth: 1 }, talk0: { pose: 'sittalk' },
      w0: { pose: 'write', step: 0 }, w1: { pose: 'write', step: 1 }, c0: { pose: 'sitclap', smile: 1 }, c1: { pose: 'sitclap', smile: 1, step: 1 } };
    const jury = [
      makePerson({ top: 'purple', bottom: 'black', hair: 'hairGrey', hairStyle: 'bun', shoe: 'shoe' }, juryF),
      makePerson({ top: 'navy', bottom: 'black', hair: 'hairWhite', glasses: 1, suit: 1, shoe: 'shoe' }, juryF),
    ];
    for (const P of [hero, her, ...jury]) { P.shadow.visible = false; g.add(P.root); }
    const phoneL = new THREE.PointLight('#8fc0ff', 1.0, 1.4, 2); g.add(phoneL);
    return { g, room, hall, lampL, lampG, moonL, spotL, spotG, audL, lightF, hero, her, jury, phoneL };
  });
  scene.add(new THREE.HemisphereLight('#7a88b8', '#1c1814', 1.3));
  const fill = new THREE.PointLight('#c8d0ec', 3.0, 20, 1.2); fill.position.set(0, 2.3, 5); scene.add(fill);
  const _v = new THREE.Vector3(), alt = (t, r, k = 0) => Math.floor(t * r + k) % 2;
  const seat = (x, y = 0) => [x, .02 + y, SZ];

  function update(t, shot, cam, post, renderer) {
    const u = eio(seg(t, 0, T.end)); cam.position.set(0, 2.17, lerp(13.2, 12.9, u)); cam.lookAt(0, 2.17, -1); cam.fov = 24.0; cam.updateProjectionMatrix();
    const ph = phaseAt(t);
    floors.forEach((F, f) => {
      const up = f === 0, H = F.hero, S = F.her, final = ph >= 1;
      let hp = seat(ME), hf = 'phone', hflip = false;
      let sp = HER0, sf = 'stand', sflip = true;
      const jf = ['sit', 'sit'], jflip = true;
      const talking = (k = 0) => alt(t, 4, k) ? 'talk' : 'talk0';
      if (!final) {
        // the eve: she asks him at frame 0, then rehearses her speech in front of him
        if (t < 1.2) sf = alt(t, 4) ? 'talk' : 'ssmile';
        else if (t >= T.go) sf = talking();
        if (up) {
          hf = t % 2.9 < .1 ? 'pblink' : 'phone';
          // his "Ouais, c'était bien…" without looking up: she stops, then turns to the mirror and rehearses alone
          if (t >= T.rep && t < T.turn) sf = t % 2.2 < .1 ? 'sbl' : 'stand';
          if (t >= T.turn) {
            const k = seg(t, T.turn, T.turn + .5); sflip = false;
            if (k < 1) { sp = [lerp(HER0[0], HERM[0], k), 0, lerp(HER0[2], HERM[2], k)]; sf = walkFrame(t); } else { sp = HERM; sf = talking(); }
          }
        } else {
          if (t < T.lock) hf = 'phone';
          else hf = t % 2.6 < .1 ? 'sblink' : (t >= T.go + .4 ? 'ssmile' : 'sit');
          // "Respire ici.": he points at her text, she listens and breathes, then goes again (twice)
          if (t >= T.rep && t < T.rep + 1.1) hf = alt(t, 3) ? 'sp' : 'sp0';
          if (t >= T.rep && t < T.again2) sf = t >= T.breath && t < T.breath + .45 ? 'ssmile' : (t % 2.2 < .1 ? 'sbl' : 'stand');
          if (t >= T.again3 - .2 && t < T.again3) sf = 'ssmile';
        }
      } else {
        // the final: her at the lectern, the jury on stage, him in the audience
        hp = AUD; sp = LECT; sflip = false;
        if (up) {
          hf = t % 2.9 < .1 ? 'pblink' : 'phone';   // still on his phone
          sf = t % 2.7 < .1 ? 'sbl' : 'stand';
          if (t >= T.um && t < T.umEnd) sf = alt(t, 2.5) ? 'um' : 'stand';
          if (t >= T.beat2 && t < T.beat2 + .9) sflip = true;   // she looks away, lost
          [T.stare, T.stare + .45].forEach((a, i) => { jf[i] = t >= a && t < 12.4 ? 'look' : ((t + i * .7) % 2.6 < .1 ? 'sblink' : 'sit'); });
          if (t >= 11.3 && t < T.verdict - .2) jf[1] = alt(t, 3) ? 'w1' : 'w0';
          if (t >= T.verdict && t < T.verdict + 1.3) jf[1] = talking();
          if (t >= T.sad) sflip = true;   // the verdict: she turns away
        } else {
          hf = t % 2.6 < .1 ? 'sblink' : 'ssmile';
          sflip = true;   // she speaks to the audience (and to him)
          sf = t < T.um ? 'ssmile' : talking();
          if (t >= T.beat2 && t < T.beat2 + .95) sf = alt(t, 3) ? 'push' : 'talk0';   // a gesture to the room
          if (t >= T.verdict) sf = t % 2.4 < .1 ? 'sbl' : 'ssmile';
          if (t >= T.point) { sflip = true; sf = 'push0'; }   // she points at him in the audience
          for (let i = 0; i < 2; i++) {
            jf[i] = t >= T.notes + i * .3 && t < 12.6 ? (alt(t, 2.6, i * .5) ? 'w1' : 'w0') : (t >= 12.6 ? 'ssmile' : 'sit');
            if (t >= T.clap && t < 15.9) jf[i] = alt(t, 5, i * .4) ? 'c1' : 'c0';
          }
          if (t >= T.verdict && t < T.clap) jf[1] = alt(t, 4) ? 'talk' : 'ssmile';
          if (t >= T.clap) { hp = [AUD[0], 0, AUD[2]]; hf = t < T.point - .1 ? (alt(t, 5) ? 'c1' : 'c0') : (t >= T.point + .5 ? 'wave' : 'smile'); }
        }
      }
      F.room.visible = !final; F.hall.visible = final;
      H.root.position.set(...hp); H.frame(hf); H.face(cam, hflip);
      S.root.position.set(...sp); S.frame(sf); S.face(cam, sflip);
      F.jury.forEach((J, i) => { J.root.visible = final; J.root.position.set(...seat(JX[i], STG)); J.frame(jf[i]); J.face(cam, jflip); });
      // the stage light warms up when she starts; downstairs it brightens a little at the verdict
      F.spotL.intensity = final ? (1.6 + (!up ? .5 * ss(seg(t, T.verdict, T.verdict + .6)) : -.4 * ss(seg(t, T.verdict, T.verdict + .8)))) : 0;
      F.spotG.material.opacity = final ? (up ? .14 - .06 * ss(seg(t, T.verdict, T.verdict + .8)) : .16 + .06 * ss(seg(t, T.verdict, T.verdict + .6))) : 0;
      F.lightF.color.set(final ? '#fff4e8' : '#ffe8d0'); F.lightF.intensity = final ? 2.2 : 2.0;
      const plit = ['phone', 'pblink'].includes(hf);
      F.phoneL.intensity = plit ? .8 : 0; if (plit) F.phoneL.position.copy(H.local(25, 18)).add(_v.set(0, .05, .25));
    });
    post.dof.focus = cam.position.distanceTo(_v.set(0, 2.1, -1.0)); post.dof.aper = 2; post.dof.maxCoc = 3;
    renderer.toneMappingExposure = 1.2; post.bloom.strength = .3; post.bloom.threshold = .88;
  }
  return { scene, update };
}
