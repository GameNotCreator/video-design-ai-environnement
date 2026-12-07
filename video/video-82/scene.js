// "Tous les écrans": the cut-away building, two identical floors: his student room the night before the exam. Cool
// painted walls, a parquet floor, the bed along the left wall under the window (the town at night, the roofs), the door
// at the back, his desk at the right against the wall: a notebook, a keyboard, the monitor turned three quarters towards
// him (its screen is drawn every frame, screen.js), a desk lamp, a cork board with his course sheets. Phase 0: Yanis
// leaves ("Demain 8 h."). Phase 1: midnight. Phase 2: 8 a.m., the morning light, the rooms empty (he is at the exam).
import * as THREE from 'three';
import { PX, ramp, h2, fbm, texOf, glow, woodPlanks } from './px.js';
import { mat, mesh, box } from './kit.js';
import { makePerson, walkFrame, WALK } from './people.js';
import { T, EN, phaseAt } from './story.js';
import { drawScreen } from './screen.js';
import { seg, ss, eio, lerp } from '/core/lib.js';

const FY = [2.25, 0];   // floor heights: [upstairs, downstairs]
function stoneTex() { const P = new PX(64, 32), R = ramp(['#1a1816', '#2a2622', '#3a342e', '#4a433a'], .45); P.fill((x, y) => { const row = y >> 3, off = (row % 2) * 6, edge = (y % 8 === 0) || ((x + off) % 12 === 0); return R(edge ? .15 : .5 + (h2(x >> 2, y >> 2, 3) - .5) * .4, x, y); }); return P.done(); }
// 48x48 wall texture: cool painted plaster over a dark skirting board
function wallTex(s) { const P = new PX(48, 48), R = ramp(['#262c3a', '#303848', '#3b4558', '#485368'], .45);
  P.fill((x, y) => y >= 45 ? [30, 30, 38] : R(.55 + (fbm(x * .15, y * .15, s) - .5) * .25 + (h2(x, y, s) - .5) * .06, x, y)); return P.done(); }
// the town at night: deep blue, the roofs, a few lit windows, stars
function nightTex() { const P = new PX(24, 20); P.fill((x, y) => { const k = y / 20; let c = [16 + k * 12, 22 + k * 16, 50 + k * 22];
  const roof = 12 - Math.round(h2(x >> 2, 1, 5) * 4); if (y > roof) c = [12, 14, 26]; if (y > roof + 2 && h2(x >> 1, y >> 1, 8) > .82) c = [214, 176, 104];
  if (h2(x, y, 9) > .95 && y < roof - 1) c = [210, 216, 232]; return c; }); return P.done(); }
// the same view at 8 a.m.: a pale winter sky, peach at the bottom, the roofs
function dawnTex() { const P = new PX(24, 20); P.fill((x, y) => { const k = y / 20; let c = [150 + k * 90, 176 + k * 40, 214 - k * 50];
  const roof = 12 - Math.round(h2(x >> 2, 1, 5) * 4); if (y > roof) c = [74, 78, 100]; return c.map(Math.round); }); return P.done(); }
function doorTex(s) { const P = new PX(16, 32), R = ramp(['#2a1a10', '#3e2818', '#543822', '#6a482c'], .45); P.fill((x, y) => { const panel = (x > 2 && x < 13) && ((y > 3 && y < 14) || (y > 17 && y < 29)), edge = panel && (x === 3 || x === 12 || y === 4 || y === 13 || y === 18 || y === 28); return R(edge ? .2 : panel ? .65 : .45 + (h2(x, y, s) - .5) * .1, x, y); }); P.set(2, 16, [210, 180, 100]); P.set(2, 17, [210, 180, 100]); return P.done(); }
// his blanket: slate blue with a cream stripe
function blanketTex(s) { const P = new PX(32, 16), R = ramp(['#1c2a3c', '#26384e', '#324866', '#40587a'], .45); P.fill((x, y) => (x % 16 === 3 || x % 16 === 4) ? [196, 188, 168] : R(.5 + (h2(x, y, s) - .5) * .25, x, y)); return P.done(); }
function corkTex() { const P = new PX(24, 16), R = ramp(['#5a4028', '#7a5a38', '#987448', '#b08a58'], .45); P.fill((x, y) => R(.5 + (h2(x, y, 4) - .5) * .5, x, y)); return P.done(); }
const rbox = (w, h, d, m) => { const g = new THREE.BoxGeometry(w, h, d); g.translate(0, h / 2, 0); const me = new THREE.Mesh(g, m); me.castShadow = me.receiveShadow = true; return me; };
const std = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: .85, ...o });
const at = (o, x, y, z) => { o.position.set(x, y, z); return o; };

// his chair (x), the seat depth; the desk and what is on it; the bed; the door; Yanis
const C = { me: .6 }, SZ = -1.58, DESK = [.95, 0, -1.3], TOPY = .55, MON = [1.25, TOPY, -1.42], LAMP = [1.52, TOPY, -1.5];
const NB = [.84, TOPY, -1.25], KB = [1.16, TOPY, -1.22], PHD = [.42, TOPY, -1.22];
const BED = [-.86, 0, -1.8], BEDF = [-.08, .54, -1.8], PHB = [-.72, .33, -1.62], DOOR = [.1, 0, -2.0], YAN0 = [-.45, 0, -1.05];
const SW = 320, SH = 200;   // the screen canvas (px)
// what each screen shows: upstairs the video site from 3.4 (still on at midnight, his notes only at 10.2); downstairs the
// lock (with the phone, then when he clicks out of habit), his notes, the tick, then off
function screenAt(up, t) {
  const ph = phaseAt(t);
  if (up) {
    if (ph === 2) return ['grid', 1];
    if (t < T.click) return ['notes', 1]; if (t < T.play) return ['grid', 1];
    if (t < T.notesUp) return ['video', 1]; return ['notes', 1];
  }
  if (ph === 2) return ['off', 1];
  if (t >= T.lock && t < T.lock + .7) return ['lock', 1];
  if (t >= T.click && t < T.back) return ['lock', 1];
  if (t >= T.lampOff) return ['off', 1];
  if (t >= T.tick) return ['done', ss(seg(t, T.tick, T.tick + .4))];
  return ['notes', 1];
}
const SCR_COL = { notes: '#dfe6ff', done: '#dfe6ff', grid: '#8ea6e0', video: '#a08cff', lock: '#7080d0', off: '#000000' };

export function build() {
  const scene = new THREE.Scene(); scene.background = new THREE.Color('#141826');
  const found = box(3.6, 1.8, 2.6, mat(stoneTex())); found.position.set(0, -2.05, -1.1); scene.add(found);
  const slabM = std('#2a2622', { roughness: .9 }), trimM = new THREE.MeshBasicMaterial({ color: '#d8c28e' });
  for (const y of [-.25, 2.0, 4.25]) { const s = box(3.5, .25, 2.5, slabM); s.position.set(0, y, -1.1); scene.add(s); const tr = box(3.5, .025, .02, trimM); tr.position.set(0, y + .11, .16); scene.add(tr); }
  const nightT = texOf(nightTex()), dawnT = texOf(dawnTex()), corkM = mat(corkTex());
  const darkM = std('#1c1d24', { roughness: .5 }), deskM = std('#7a5a3c', { roughness: .75 }), woodM = std('#4a3424');
  const floors = FY.map((y0, f) => {
    const g = new THREE.Group(); g.position.y = y0; scene.add(g);
    const wM = mat(wallTex(5 + f));
    g.add(at(box(3.2, 2.0, .1, wM), 0, 0, -2.25)); for (const x of [-1.65, 1.65]) g.add(at(box(.1, 2.0, 2.4, wM), x, 0, -1.1));
    g.add(mesh(new THREE.BoxGeometry(3.2, .02, 2.25).translate(0, .01, -1.1), mat(woodPlanks(48, 48, { pw: 4, len: 40, seed: 7 + f, cols: ['#1a120e', '#2c1e16', '#43301f', '#5a4128', '#6e5032'] }))));
    // the window over the bed: the town at night, then the morning
    const winN = new THREE.Mesh(new THREE.PlaneGeometry(.6, .5), new THREE.MeshBasicMaterial({ map: nightT })), winD = new THREE.Mesh(new THREE.PlaneGeometry(.6, .5), new THREE.MeshBasicMaterial({ map: dawnT }));
    g.add(at(winN, -.86, 1.3, -2.19)); g.add(at(winD, -.86, 1.3, -2.19)); winD.visible = false;
    const frM = std('#e4dccc');
    for (const [bw, bh, dx, dy] of [[.66, .05, 0, .25], [.66, .05, 0, -.25], [.05, .54, -.31, 0], [.05, .54, .31, 0], [.03, .5, 0, 0]]) g.add(at(new THREE.Mesh(new THREE.BoxGeometry(bw, bh, .03), frM), -.86 + dx, 1.3 + dy, -2.17));
    const sunL = new THREE.PointLight('#ffe2b8', 0, 3.2, 1.2); g.add(at(sunL, -.86, 1.25, -1.6));
    // the door at the back (it opens onto the lit corridor)
    const DX = DOOR[0], dfr = std('#2a2018', { roughness: .9 });
    const door = new THREE.Mesh(new THREE.PlaneGeometry(.5, 1.05), std('#ffffff', { map: texOf(doorTex(3 + f)), roughness: .8 })); g.add(at(door, DX, .53, -2.185));
    const hall = new THREE.Mesh(new THREE.PlaneGeometry(.5, 1.05), new THREE.MeshBasicMaterial({ color: '#c89a60' })); g.add(at(hall, DX, .53, -2.19));
    for (const [w, h, dx, y] of [[.6, .05, 0, 1.08], [.05, 1.08, -.28, .54], [.05, 1.08, .28, .54]]) g.add(at(new THREE.Mesh(new THREE.BoxGeometry(w, h, .04), dfr), DX + dx, y, -2.18));
    const hallL = new THREE.PointLight('#ffd8a0', 0, 2.2, 1.4); g.add(at(hallL, DX - .1, 1.0, -1.7));
    // the cork board over the desk: his course sheets pinned on it
    g.add(at(rbox(.62, .38, .02, corkM), 1.0, 1.08, -2.19));
    for (const [x, y, w, h] of [[.82, 1.27, .16, .2], [1.02, 1.25, .14, .18], [1.2, 1.28, .14, .16]]) { const p = new THREE.Mesh(new THREE.PlaneGeometry(w, h), std('#e8e2d2')); g.add(at(p, x, y, -2.175)); }
    // the bed along the left wall: frame, headboard, sheet, the blanket folded at the foot, the pillow; the duvet over
    // him once he lies down
    const blanketM = mat(blanketTex(f));
    g.add(at(rbox(1.48, .22, .66, woodM), BED[0], 0, BED[2])); g.add(at(rbox(.05, .55, .66, woodM), BED[0] - .76, 0, BED[2]));
    g.add(at(rbox(1.44, .08, .62, std('#d8d6d0')), BED[0], .22, BED[2]));
    const flat = at(rbox(1.0, .04, .64, blanketM), BED[0] + .22, .3, BED[2]); g.add(flat);
    g.add(at(rbox(.3, .08, .42, std('#e8e6e0')), BED[0] - .55, .3, BED[2] - .04));
    const duvet = at(rbox(1.04, .44, .56, blanketM), BED[0] + .24, .3, BED[2] + .06); duvet.visible = false; g.add(duvet);
    // the desk against the right wall: top, front panel (hides his knees), legs; his chair behind it
    g.add(at(rbox(1.3, .035, .42, deskM), DESK[0], TOPY - .035, DESK[2]));
    g.add(at(rbox(1.3, .3, .012, deskM), DESK[0], TOPY - .33, DESK[2] + .205));
    for (const [x, z] of [[.33, -1.48], [1.57, -1.48]]) g.add(at(rbox(.04, TOPY - .035, .04, deskM), x, 0, z));
    { const c = new THREE.Group(); g.add(at(c, C.me, 0, -1.74)); c.add(at(rbox(.26, .03, .26, darkM), 0, .3, 0)); c.add(at(rbox(.26, .4, .03, darkM), 0, .33, -.13)); c.add(at(rbox(.03, .3, .03, darkM), 0, 0, 0)); }
    // the notebook (his notes on chapter 5), the keyboard, the mouse
    g.add(at(rbox(.26, .012, .17, std('#ece6d6')), ...NB)); g.add(at(rbox(.012, .013, .17, std('#5a6a8a')), NB[0] - .13, NB[1], NB[2]));
    g.add(at(rbox(.3, .018, .11, darkM), ...KB)); g.add(at(rbox(.05, .02, .07, darkM), KB[0] + .23, KB[1], KB[2] + .01));
    // the monitor: foot, neck, bezel; the screen is a canvas drawn every frame (screen.js); the light it throws on him
    const mon = new THREE.Group(); g.add(at(mon, ...MON)); mon.rotation.y = -.55;
    mon.add(rbox(.18, .012, .1, darkM)); mon.add(at(rbox(.03, .14, .03, darkM), 0, 0, -.01)); mon.add(at(rbox(.58, .37, .025, std('#121318', { roughness: .4 })), 0, .13, 0));
    const cv = document.createElement('canvas'); cv.width = SW; cv.height = SH; const cg = cv.getContext('2d');
    const scrT = new THREE.CanvasTexture(cv); scrT.colorSpace = THREE.SRGBColorSpace; scrT.minFilter = THREE.LinearFilter; scrT.generateMipmaps = false;
    const scrM = new THREE.MeshBasicMaterial({ map: scrT, toneMapped: false, color: '#d0d0d0' });
    mon.add(at(new THREE.Mesh(new THREE.PlaneGeometry(.54, .335), scrM), 0, .13 + .185, .0135));
    const scrL = new THREE.PointLight('#bcd0ff', 0, 2.2, 1.4); g.add(at(scrL, MON[0] - .35, TOPY + .4, MON[2] + .4));
    // the desk lamp at the end of the desk: foot, arm, shade, its glow and its warm light
    const lampG = new THREE.Group(); g.add(at(lampG, ...LAMP));
    lampG.add(rbox(.1, .015, .1, darkM)); const arm = rbox(.015, .32, .015, darkM); arm.rotation.z = .25; lampG.add(arm);
    const shade = new THREE.Mesh(new THREE.ConeGeometry(.07, .09, 12, 1, true), std('#2e4a3a', { side: THREE.DoubleSide })); shade.rotation.z = .6; lampG.add(at(shade, -.09, .32, 0));
    const lampGl = glow('#ffd08a', .26, .9); lampG.add(at(lampGl, -.12, .28, .03));
    const lampL = new THREE.PointLight('#ffdcb0', 1.3, 2.4, 1.3); g.add(at(lampL, LAMP[0] - .3, TOPY + .4, LAMP[2] + .25));
    const lightF = new THREE.PointLight('#ffeedc', 2.5, 3.6, 1.3); g.add(at(lightF, 0, 1.4, -.45));
    // his phone: upstairs he throws it onto the bed (it lights up there in the morning); downstairs face down on the desk
    const phone = new THREE.Group(); phone.add(rbox(.07, .012, .13, std('#16161c', { roughness: .4 })));
    const phS = new THREE.Mesh(new THREE.PlaneGeometry(.058, .11), new THREE.MeshBasicMaterial({ color: '#9cc8ff' })); phS.rotation.x = -Math.PI / 2; phone.add(at(phS, 0, .0135, 0)); g.add(phone); phone.visible = false;
    const phG = glow('#9cc8ff', .3, .9); phG.visible = false; g.add(at(phG, PHB[0], PHB[1] + .05, PHB[2]));
    // —— him, Yanis ——
    const hero = makePerson({ top: 'red', bottom: 'grey', hair: 'hairDark', shoe: 'sneaker', buds: f === 0 }, {
      phone: { pose: 'phone' }, pblink: { pose: 'phone', blink: 1 }, sit: { pose: 'sit' }, sblink: { pose: 'sit', blink: 1 }, ssmile: { pose: 'sit', smile: 1 },
      look: { pose: 'look' }, stalk: { pose: 'sittalk', mouth: 1, smile: 1 }, stalkN: { pose: 'sittalk', mouth: 1 }, spoint: { pose: 'sitpoint' },
      write0: { pose: 'write', step: 0 }, write1: { pose: 'write', step: 1 }, stand: { pose: 'stand', smile: 1 }, sleep: { pose: 'stand', blink: 1 }, ...WALK,
    });
    const yan = makePerson({ top: 'green', bottom: 'jean', hair: 'hairBrown', shoe: 'sneaker', glasses: 1 }, {
      talk: { pose: 'talk', smile: 1 }, talk2: { pose: 'talk', mouth: 1, smile: 1 }, wave: { pose: 'wave', smile: 1 }, stand: { pose: 'stand', smile: 1 }, ...WALK,
    });
    for (const P of [hero, yan]) { P.shadow.visible = false; g.add(P.root); }
    const phoneL = new THREE.PointLight('#8fc0ff', 1.0, 1.4, 2); g.add(phoneL);
    return { g, winN, winD, sunL, door, hall, hallL, duvet, flat, cg, scrT, scrL, lampGl, lampL, lightF, phone, phS, phG, hero, yan, phoneL };
  });
  scene.add(new THREE.HemisphereLight('#7a88b8', '#1c1814', 1.3));
  const fill = new THREE.PointLight('#c8d0ec', 3.0, 20, 1.2); fill.position.set(0, 2.3, 5); scene.add(fill);
  const _v = new THREE.Vector3(), alt = (t, r, k = 0) => Math.floor(t * r + k) % 2;
  const path = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)];
  // a walk through waypoints: [[x, z, t], ...]
  const route = (t, pts) => { for (let i = 0; i < pts.length - 1; i++) { const [x0, z0, t0] = pts[i], [x1, z1, t1] = pts[i + 1]; if (t >= t0 && t < t1) return { p: path([x0, 0, z0], [x1, 0, z1], seg(t, t0, t1)), flip: x1 < x0 }; } return null; };
  const writeF = t => alt(t, 5) ? 'write1' : 'write0';

  function update(t, shot, cam, post, renderer) {
    const u = eio(seg(t, 0, T.end)); cam.position.set(0, 2.17, lerp(13.2, 12.9, u)); cam.lookAt(0, 2.17, -1); cam.fov = 24.0; cam.updateProjectionMatrix();
    const ph = phaseAt(t), SEAT = [C.me, .02, SZ];
    floors.forEach((F, f) => {
      const up = f === 0, H = F.hero, Y = F.yan;
      let hp = SEAT, hf = t % 2.9 < .1 ? 'pblink' : 'phone', hflip = false, hv = true, lying = false;
      let yp = YAN0, yf = alt(t, 4) ? 'talk2' : 'talk', yflip = false, yv = ph === 0, door = false, lamp = 1, lf = 2.5, sun = 0;
      const sitF = () => (t % 2.6 < .1 ? 'sblink' : 'sit');
      if (ph === 0) {
        // Yanis, at the door of the room, his bag on his shoulder: he waves and leaves
        if (t >= T.wave && t < T.yGo) yf = 'wave';
        if (t >= T.yGo) { const w = route(t, [[YAN0[0], YAN0[2], T.yGo], [-.05, -1.42, T.yGo + .3], [DOOR[0], DOOR[2], T.door]]); if (w) { yp = w.p; yf = walkFrame(t); yflip = w.flip; } else { yp = DOOR; yf = 'stand'; yv = t < T.gone; } }
        door = t >= T.door && t < T.gone + .25;
        if (up) {
          // he throws his phone onto the bed (turned towards it), then his PC: the video site, a video
          if (t >= T.toss - .1 && t < T.tossEnd + .1) { hf = 'spoint'; hflip = true; }
          else if (t >= T.tossEnd + .1) hf = sitF();
          if (t >= T.click - .15 && t < T.click + .2) hf = 'spoint';
          else if (t >= T.play) hf = t >= T.rep && t < T.rep + 1.0 ? (alt(t, 4) ? 'stalk' : 'ssmile') : 'ssmile';
        } else {
          // one session locks his phone and his PC: he puts the phone face down, writes; out of habit he clicks on the
          // site: "Verrouillé"; back to his notes
          if (t >= T.lock - .1 && t < T.lock + .25) hf = 'spoint'; else if (t >= T.lock + .25) hf = t < 2.7 ? sitF() : writeF(t);
          if (t >= T.click - .15 && t < T.click + .2) hf = 'spoint';
          else if (t >= T.click + .2 && t < T.back - .1) hf = 'ssmile';
          else if (t >= T.back - .1 && t < T.back + .2) hf = 'spoint';
          else if (t >= T.back + .2) hf = writeF(t);
        }
      } else if (ph === 1) {
        if (up) {
          // midnight: still the video, in the dark; he sees the time ("Minuit ?!") and opens his notes, too late
          lamp = 0; lf = 1.5;
          const talk = alt(t, 4) ? 'stalkN' : 'look';
          hf = t < T.late ? 'ssmile' : t < T.notesUp - .15 ? talk : t < T.notesUp + .2 ? 'spoint' : t < T.late + 1.4 ? talk : sitF();
        } else {
          // midnight: chapter 5 done (the tick), he gets up, switches the lamp off and goes to bed
          lamp = t < T.lampOff ? 1 : 0; lf = t < T.lampOff ? 2.3 : 1.3;
          if (t < T.tick) hf = writeF(t);
          else if (t < T.stand) hf = 'ssmile';
          else if (t < T.toBed) { hp = [C.me, 0, -1.5]; hf = 'stand'; }
          else { const w = route(t, [[C.me, -1.5, T.toBed], [.05, -1.3, T.toBed + .5], [-.12, -1.45, T.lie]]); if (w) { hp = w.p; hf = walkFrame(t); hflip = w.flip; } else { hp = BEDF; hf = 'sleep'; lying = true; } }
        }
      } else {
        // 8 a.m.: the rooms are empty (the exam); the morning through the window
        hv = false; lamp = 0; lf = 2.6; sun = 1;
      }
      H.root.visible = hv; H.root.position.set(...hp); H.frame(hf); H.face(cam, hflip); H.mesh.rotation.z = lying ? Math.PI / 2 : 0;
      Y.root.visible = yv; Y.root.position.set(...yp); Y.frame(yf); Y.face(cam, yflip);
      F.duvet.visible = lying; F.flat.visible = !lying;
      F.door.visible = !door; F.hall.visible = door; F.hallL.intensity = door ? 1.2 : 0;
      F.winN.visible = ph < 2; F.winD.visible = ph === 2; F.sunL.intensity = 2.2 * sun;
      F.lampL.intensity = 1.3 * lamp; F.lampGl.visible = lamp > 0; F.lightF.intensity = lf;
      // the screen: drawn every frame; its light on him (cool, the colour of what it shows)
      const [mode, k] = screenAt(up, t);
      drawScreen(F.cg, SW, SH, mode, t, EN, k); F.scrT.needsUpdate = true;
      F.scrL.color.set(SCR_COL[mode]); F.scrL.intensity = mode === 'off' ? 0 : (up && ph === 1 ? 2.4 : 1.2) * (mode === 'video' ? .85 + .15 * Math.sin(t * 5) : 1);
      // the phone: upstairs in flight onto the bed, then on the bed (it lights up in the morning); downstairs face down
      F.phone.visible = false; F.phG.visible = false; F.phS.visible = false; F.phone.rotation.set(0, 0, 0);
      if (up && t >= T.toss && ph < 2) {
        const k2 = seg(t, T.toss, T.tossEnd);
        if (k2 < 1) { const a = H.local(27, 22), p = path([a.x, a.y, a.z], PHB, eio(k2)); F.phone.position.set(p[0], p[1] + .35 * Math.sin(Math.PI * k2), p[2]); F.phone.rotation.set(k2 * 7, 0, k2 * 4); }
        else F.phone.position.set(...PHB);
        F.phone.visible = true;
      }
      if (up && ph === 2) { F.phone.position.set(...PHB); F.phone.visible = true; const on = alt(t, 1.4) === 0; F.phS.visible = on; F.phG.visible = on; }
      if (!up && t >= T.lock + .1 && ph === 0) { F.phone.position.set(...PHD); F.phone.visible = true; }
      if (!up && ph === 1) { F.phone.position.set(...PHD); F.phone.visible = true; }
      const plit = ['phone', 'pblink', 'look'].includes(hf) && t < T.toss;
      F.phoneL.intensity = plit ? .8 : 0; if (plit) F.phoneL.position.copy(H.local(25, 18)).add(_v.set(0, .05, .25));
    });
    post.dof.focus = cam.position.distanceTo(_v.set(0, 2.1, -1.0)); post.dof.aper = 2; post.dof.maxCoc = 3;
    renderer.toneMappingExposure = 1.2; post.bloom.strength = .3; post.bloom.threshold = .88;
  }
  return { scene, update };
}
