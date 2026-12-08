// "La lettre au Père Noël": the cut-away house, two identical floors, the family living room in December. The tree on
// the left (gold, blue and white baubles, a string of lights), a wooden stool beside it, the sofa on the right under the
// window, a floor lamp in the corner. His little sister Lou, six, holds out her letter and a pencil.
// Phase 0, the evening: upstairs he scrolls on the sofa ("Attends, deux secondes…"); she waits, then sits at the other
// end of the sofa and writes alone. Downstairs he locks his phone, she sits beside him and they write it together.
// Phase 1, Christmas morning (daylight, presents under the tree): upstairs she still holds her letter, never sent, and
// ends up alone on the stool while he scrolls. Downstairs an envelope hangs on the tree: she takes it, opens it, reads
// the answer (a gold star at the top), runs to him with it; he winks.
import * as THREE from 'three';
import { PX, ramp, h2, fbm, glow, woodPlanks, texOf } from './px.js';
import { mat, mesh, box } from './kit.js';
import { makePerson, walkFrame, WALK } from './people.js';
import { T, phaseAt } from './story.js';
import { seg, eio, eo, lerp } from '/core/lib.js';

const FY = [2.25, 0];   // floor heights: [upstairs, downstairs]
const KID = .65;        // Lou is drawn smaller (body) and scaled down (sprite)
function stoneTex() { const P = new PX(64, 32), R = ramp(['#1a1816', '#2a2622', '#3a342e', '#4a433a'], .45); P.fill((x, y) => { const row = y >> 3, off = (row % 2) * 6, edge = (y % 8 === 0) || ((x + off) % 12 === 0); return R(edge ? .15 : .5 + (h2(x >> 2, y >> 2, 3) - .5) * .4, x, y); }); return P.done(); }
function wallpaperTex(s) { const P = new PX(64, 64), R = ramp(['#3e4a44', '#4a5850', '#58665c', '#667468'], .45); P.fill((x, y) => { const f = (x % 16 === 0); return f ? [96, 112, 100] : R(.55 + (fbm(x * .2, y * .2, s) - .5) * .15 + (h2(x, y, s) - .5) * .08, x, y); }); return P.done(); }
function sofaTex() { const P = new PX(32, 16), R = ramp(['#4a3a2e', '#5e4a3a', '#745c48', '#8a6e56'], .45); P.fill((x, y) => R(.5 + (h2(x, y, 5) - .5) * .25 - (x % 8 === 0 ? .2 : 0), x, y)); return P.done(); }
function needleTex(s) { const P = new PX(32, 32), R = ramp(['#0e2216', '#183a24', '#245232', '#346c42', '#4a8656'], .45); P.fill((x, y) => R(.45 + (h2(x, y, s) - .5) * .35 + ((y + (x >> 1)) % 4 === 0 ? .18 : 0) - (y % 8 === 7 ? .15 : 0), x, y)); return P.done(); }
// through the window: the night sky and snowy roofs (evening), or the pale winter morning
function windowTex(day) { const P = new PX(24, 20); P.fill((x, y) => { const k = y / 20; let c = day ? [150 + k * 40, 190 + k * 30, 232] : [18 + k * 14, 24 + k * 16, 54 + k * 18];
  const roof = 13 - Math.round(h2(x >> 2, 1, 5) * 4); if (y > roof) c = day ? [120, 128, 150] : [16, 18, 30]; if (y === roof + 1 || y === roof + 2) c = day ? [244, 248, 255] : [206, 214, 232];
  if (!day && y > roof + 3 && h2(x >> 1, y >> 1, 7) > .8) c = [220, 180, 110]; return c; }); return P.done(); }
// her letter: cream paper, pencil lines in a child's big hand
function letterTex() { const P = new PX(12, 16); P.fill((x, y) => (x === 0 || x === 11 || y === 0 || y === 15) ? [206, 198, 180] : [244, 240, 230]);
  for (let r = 0; r < 6; r++) { const y = 3 + r * 2, len = 5 + Math.floor(h2(r, 3, 2) * 5); for (let x = 2; x < 2 + len && x < 10; x++) if (h2(x, r, 9) > .18) P.set(x, y, [92, 92, 104]); }
  return P.done(); }
// the answer: cream paper, a gold star at the top, blue ink lines
function replyTex() { const P = new PX(12, 16); P.fill((x, y) => (x === 0 || x === 11 || y === 0 || y === 15) ? [200, 184, 140] : [246, 236, 206]);
  for (const [x, y] of [[6, 1], [5, 2], [6, 2], [7, 2], [3, 3], [4, 3], [5, 3], [6, 3], [7, 3], [8, 3], [9, 3], [5, 4], [6, 4], [7, 4], [4, 5], [5, 5], [7, 5], [8, 5]]) P.set(x - 0, y + 0, [216, 172, 60]);
  for (let r = 0; r < 4; r++) { const y = 8 + r * 2, len = 6 + Math.floor(h2(r, 5, 4) * 3); for (let x = 2; x < 2 + len && x < 10; x++) P.set(x, y, [58, 70, 124]); }
  return P.done(); }
// the envelope on the tree: cream, the flap's V, a gold seal
function envTex() { const P = new PX(14, 10); P.fill((x, y) => (x === 0 || x === 13 || y === 0 || y === 9) ? [176, 158, 120] : [238, 228, 202]);
  for (let x = 1; x < 13; x++) { const y = Math.round(1 + (6.5 - Math.abs(x - 6.5)) * .7); P.set(x, y, [176, 158, 120]); }
  P.rect(6, 4, 2, 2, [214, 170, 58]); return P.done(); }
const paperM = canvas => new THREE.MeshBasicMaterial({ map: texOf(canvas), color: '#ddd6c8', transparent: true, side: THREE.DoubleSide });

export function build() {
  const scene = new THREE.Scene(); scene.background = new THREE.Color('#070912');
  for (let i = 0; i < 40; i++) { const s = glow('#dfe8ff', .05 + h2(i, 3, 1) * .05, 1.2); s.position.set(-6 + h2(i, 1, 1) * 12, -1 + h2(i, 2, 1) * 8, -6); scene.add(s); }
  const stone = mat(stoneTex()); const found = box(3.6, 1.8, 2.6, stone); found.position.set(0, -2.05, -1.1); scene.add(found);
  const slabM = new THREE.MeshStandardMaterial({ color: '#241c18', roughness: .9 }), trimM = new THREE.MeshBasicMaterial({ color: '#d8c28e' });
  for (const y of [-.25, 2.0, 4.25]) { const s = box(3.5, .25, 2.5, slabM); s.position.set(0, y, -1.1); scene.add(s); const tr = box(3.5, .025, .02, trimM); tr.position.set(0, y + .11, .16); scene.add(tr); }
  const sofaM = mat(sofaTex()), needleM = mat(needleTex(4));
  const winDay = texOf(windowTex(true)), winNight = texOf(windowTex(false));
  const TREE = [-.9, -1.7];
  const LAYERS = [[.48, .45, .42], [.38, .42, .72], [.28, .36, .97], [.17, .28, 1.17]];   // radius, height, centre y
  const onTree = (y, ang, out = 1.0) => {   // a point on the front surface of the tree at height y, angle from the front
    let r = 0; for (const [R, h, c] of LAYERS) { const k = (c + h / 2 - y) / h; if (k >= 0 && k <= 1) r = Math.max(r, R * k); }
    return [TREE[0] + Math.sin(ang) * r * out, y, TREE[1] + Math.cos(ang) * r * out];
  };
  const ENV = onTree(.62, .45, 1.3);
  const floors = FY.map((y0, f) => {
    const g = new THREE.Group(); g.position.y = y0; scene.add(g);
    const wood = mesh(new THREE.BoxGeometry(3.2, .02, 2.25).translate(0, .01, -1.1), mat(woodPlanks(96, 64, { pw: 6, len: 48, seed: 3 + f, cols: ['#1a120e', '#2c1e16', '#43301f', '#5a4128', '#6e5032'] }))); g.add(wood);
    const wM = mat(wallpaperTex(2 + f));
    const back = box(3.2, 2.0, .1, wM); back.position.set(0, 0, -2.25); g.add(back);
    for (const x of [-1.65, 1.65]) { const sw = box(.1, 2.0, 2.4, wM); sw.position.set(x, 0, -1.1); g.add(sw); }
    const frM = new THREE.MeshStandardMaterial({ color: '#2a2018', roughness: .9 });
    // the window above the sofa: night in the evening, the snowy morning after
    const winM = new THREE.MeshBasicMaterial({ map: winNight, color: '#c8c8c8' });
    const win = new THREE.Mesh(new THREE.PlaneGeometry(.6, .5), winM); win.position.set(.6, 1.42, -2.19); g.add(win);
    for (const [w, h, x, y] of [[.68, .05, .6, 1.67], [.68, .05, .6, 1.17], [.05, .55, .28, 1.42], [.05, .55, .92, 1.42], [.6, .03, .6, 1.42]]) { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, .05), frM); b.position.set(x, y, -2.18); g.add(b); }
    const woodM = mat(woodPlanks(48, 48, { pw: 48, len: 96, seed: 6 + f, nails: false, cols: ['#1e140e', '#33231a', '#4a3424', '#5e4430'] }));
    // the tree: a wicker pot, a short trunk, four tiers of needles, a gold star on top
    const pot = new THREE.Mesh(new THREE.CylinderGeometry(.15, .12, .2, 10).translate(0, .1, 0), new THREE.MeshStandardMaterial({ color: '#8a6a44', roughness: .9 })); pot.position.set(TREE[0], 0, TREE[1]); g.add(pot);
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(.04, .05, .12, 8).translate(0, .26, 0), woodM); trunk.position.set(TREE[0], 0, TREE[1]); g.add(trunk);
    for (const [R, h, c] of LAYERS) { const k = new THREE.Mesh(new THREE.ConeGeometry(R, h, 10), needleM); k.position.set(TREE[0], c, TREE[1]); g.add(k); }
    const topStar = glow('#ffe08a', .2, .9); topStar.position.set(TREE[0], 1.36, TREE[1] + .03); g.add(topStar);
    // baubles: gold, blue, white, silver (no red: red is his)
    const BC = ['#d8b04a', '#4a78c8', '#e8e8f0', '#a8b0c0'];
    [[.32, -.5], [.36, .35], [.48, -.15], [.58, .6], [.62, -.65], [.74, .1], [.84, -.4], [.94, .4], [1.04, -.1]].forEach(([y, a], i) => {
      const b = new THREE.Mesh(new THREE.SphereGeometry(.032, 8, 6), new THREE.MeshStandardMaterial({ color: BC[i % 4], roughness: .3, metalness: .5 }));
      b.position.set(...onTree(y, a, 1.02)); g.add(b);
    });
    // the string of lights (lit in the evening and on the morning)
    const LC = ['#ffe2a0', '#ffd060', '#a8ccff', '#ffe2a0'];
    const lights = [];
    for (let i = 0; i < 18; i++) { const y = .28 + i * .055, a = -1.1 + ((i * 1.37) % 2.2); const s = glow(LC[i % 4], .07, 1.6); s.position.set(...onTree(y, a, 1.06)); g.add(s); lights.push(s); }
    const treeL = new THREE.PointLight('#ffcc80', 1.6, 3.0, 1.4); treeL.position.set(TREE[0] + .45, 1.0, TREE[1] + .8); g.add(treeL);
    // presents under the tree on Christmas morning: gold, blue, white, green wrapping, cream ribbons
    const gifts = new THREE.Group(); g.add(gifts);
    [[-1.28, -1.5, .22, .18, '#c8a040'], [-.58, -1.42, .2, .14, '#3c64b0'], [-.92, -1.3, .26, .12, '#e4e4ec'], [-1.12, -1.25, .14, .2, '#2e6a44'], [-.7, -1.22, .14, .1, '#c8a040']].forEach(([x, z, w, h, c]) => {
      const b = box(w, h, w * .8, new THREE.MeshStandardMaterial({ color: c, roughness: .6 })); b.position.set(x, 0, z); gifts.add(b);
      const rib = box(.025, h + .005, w * .8 + .005, new THREE.MeshStandardMaterial({ color: '#efe2b8', roughness: .5 })); rib.position.set(x, 0, z); gifts.add(rib);
    });
    // the stool by the tree; the sofa on the right, the floor lamp in the corner
    const stool = box(.26, .45, .26, woodM); stool.position.set(-.55, 0, -1.3); g.add(stool);
    const base = box(1.2, .38, .55, sofaM); base.position.set(.62, 0, -1.65); g.add(base);
    const cush = box(1.14, .06, .5, sofaM); cush.position.set(.62, .38, -1.62); g.add(cush);
    const bk = box(1.2, .5, .14, sofaM); bk.position.set(.62, .38, -1.9); g.add(bk);
    for (const x of [.02, 1.22]) { const a = box(.12, .22, .55, sofaM); a.position.set(x, .38, -1.65); g.add(a); }
    const facedown = box(.08, .015, .15, new THREE.MeshStandardMaterial({ color: '#16161c', roughness: .4 })); facedown.position.set(1.12, .45, -1.55); facedown.visible = false; g.add(facedown);
    const lampB = box(.04, 1.3, .04, new THREE.MeshStandardMaterial({ color: '#202028' })); lampB.position.set(1.45, 0, -1.9); g.add(lampB);
    const lampG = glow('#ffc070', .32, 1.0); lampG.position.set(1.45, 1.38, -1.9); g.add(lampG);
    // lights in front of the characters so the sprites are lit
    const lampL = new THREE.PointLight('#ffe2c0', 2.4, 3.4, 1.3); lampL.position.set(-.1, 1.4, -.45); g.add(lampL);
    const sofaL = new THREE.PointLight('#ffe8cc', 1.4, 2.6, 1.4); sofaL.position.set(.8, 1.2, -.6); g.add(sofaL);
    const dayL = new THREE.PointLight('#dce8ff', 0, 3.0, 1.4); dayL.position.set(.6, 1.4, -1.3); g.add(dayL);
    // the letter (hers), the answer (downstairs), the envelope on the tree (downstairs)
    const letter = new THREE.Mesh(new THREE.PlaneGeometry(.15, .2), paperM(letterTex())); g.add(letter);
    const reply = new THREE.Mesh(new THREE.PlaneGeometry(.15, .2), paperM(replyTex())); reply.visible = false; g.add(reply);
    const replyG = glow('#ffe08a', .16, 1.2); replyG.visible = false; g.add(replyG);
    const env = new THREE.Mesh(new THREE.PlaneGeometry(.19, .136), paperM(envTex())); env.visible = false; g.add(env);
    // —— him, his little sister ——
    const hero = makePerson({ top: 'red', bottom: 'grey', hair: 'hairDark', shoe: 'sneaker' }, {
      phone: { pose: 'phone' }, blink: { pose: 'phone', blink: 1 }, ptalk: { pose: 'phone', mouth: 1 },
      sit: { pose: 'sit', smile: 1 }, sitN: { pose: 'sit' }, talk: { pose: 'sittalk', mouth: 1, smile: 1 }, talk0: { pose: 'sittalk', smile: 1 },
      point: { pose: 'sitpoint', smile: 1 }, wink: { pose: 'sit', wink: 1, smile: 1 }, sclap: { pose: 'sitclap', smile: 1 }, sclap2: { pose: 'sitclap', step: 1, smile: 1 },
    });
    const sis = makePerson({ top: 'teal', bottom: 'jean', hair: 'hairBlond', hairStyle: 'long', small: 6, shoe: 'sneaker' }, {
      hold: { pose: 'push', smile: 1 }, holdt: { pose: 'push', mouth: 1 }, hold0: { pose: 'push' }, holdS: { pose: 'push', blink: 1 },
      reach: { pose: 'wave' }, reacht: { pose: 'wave', mouth: 1 }, reachs: { pose: 'wave', smile: 1 }, reach2: { pose: 'wave', bob: -1, smile: 1 },
      stand: { pose: 'stand' }, standS: { pose: 'stand', smile: 1 }, sad: { pose: 'sit', blink: 1 }, sit: { pose: 'sit' }, sitt: { pose: 'sit', mouth: 1 },
      write0: { pose: 'write', step: 0 }, write1: { pose: 'write', step: 1 }, writeS: { pose: 'write', step: 0, smile: 1 },
      clap: { pose: 'clap', smile: 1 }, clap2: { pose: 'clap', step: 1, bob: -1, smile: 1 }, ...WALK,
    });
    sis.root.scale.setScalar(KID);
    for (const P of [hero, sis]) { P.shadow.visible = false; g.add(P.root); }
    const phoneL = new THREE.PointLight('#8fc0ff', 1.0, 1.4, 2); g.add(phoneL);
    return { g, winM, lights, treeL, gifts, facedown, lampG, lampL, sofaL, dayL, letter, reply, replyG, env, hero, sis, phoneL };
  });
  scene.add(new THREE.HemisphereLight('#7080b0', '#1c1418', 1.3));
  const fill = new THREE.PointLight('#c0c8e8', 3.0, 20, 1.2); fill.position.set(0, 2.3, 5); scene.add(fill);
  const _v = new THREE.Vector3(), alt = (t, r, k = 0) => Math.floor(t * r + k) % 2;
  // where everyone is: him on the sofa (right end); her in front of him, beside him, at the other end, by the tree, on the stool
  const HS = [.95, 0, -1.55];
  const SIS0 = [.22, 0, -1.15], BESIDE = [.45, .14, -1.5], ALONE = [.24, .14, -1.5], TREEF = [-.3, 0, -1.2], STOOL = [-.55, .15, -1.14], TOHIM = [.5, 0, -1.2];
  const path = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)];
  const kidAt = (B, px, py) => { const v = B.local(px, py); return v.sub(B.root.position).multiplyScalar(KID).add(B.root.position); };
  // a sheet in her hand: held up facing us, or lying on her lap (tilted back)
  const place = (o, p, cam, lap = 0, s = 1) => { o.position.copy(p); o.quaternion.copy(cam.quaternion); if (lap) o.rotateX(-lap); o.scale.setScalar(s); };

  function update(t, shot, cam, post, renderer) {
    const u = eio(seg(t, 0, T.end)); cam.position.set(0, 2.17, lerp(13.2, 12.9, u)); cam.lookAt(0, 2.17, -1); cam.fov = 24.0; cam.updateProjectionMatrix();
    const ph = phaseAt(t), verdict = t >= T.verdict;
    floors.forEach((F, f) => {
      const up = f === 0, H = F.hero, S = F.sis;
      F.winM.map = ph ? winDay : winNight; F.winM.color.set(ph ? '#e8e8e8' : '#c8c8c8');
      F.dayL.intensity = ph ? 1.2 : 0; F.lampG.material.opacity = ph ? .45 : 1; F.lampL.intensity = ph ? 2.0 : 2.4;
      F.lights.forEach((s, i) => { s.material.opacity = (ph ? .6 : 1) * (.75 + .25 * Math.sin(t * 2.2 + i * 1.7)); });
      F.treeL.intensity = ph ? .9 : 1.6;
      F.gifts.visible = ph === 1;
      F.facedown.visible = false; F.reply.visible = false; F.replyG.visible = false; F.env.visible = false; F.letter.visible = true;
      let hp = HS, hf = t % 2.9 < .1 ? 'blink' : 'phone', hflip = false, sp = SIS0, sf = 'hold', sflip = false;
      let sheet = 'hand', lap = 0;   // where her letter is: 'hand' (held out), 'write' (on her lap, pencil), 'lap', 'none'
      if (ph === 0) {
        if (t < T.capOut) sf = alt(t, 3) ? 'holdt' : 'hold0';
        if (up) {
          if (t >= T.rep && t < T.rep + 1.4 && alt(t, 3)) hf = 'ptalk';
          if (t >= T.capOut && t < T.turn) sf = 'hold0';
          if (t >= T.turn) {   // she gives up waiting, sits at the other end of the sofa and writes alone
            const k = eio(seg(t, T.turn, T.turn + .3)); sp = path(SIS0, ALONE, k); sflip = k >= 1;   // her back to him
            sf = k < 1 ? 'stand' : (t >= T.again2 ? (alt(t, 2.5) ? 'write1' : 'write0') : 'sit'); sheet = k < 1 ? 'hand' : 'write';
          }
        } else {
          if (t >= T.lock) { hf = 'sitN'; F.facedown.visible = true; }
          if (t >= T.down) hf = 'sit';
          if (t >= T.sit) {   // she sits beside him; he turns to her and spells it with her
            hflip = true;
            const k = eio(seg(t, T.sit, T.sit + .3)); sp = path(SIS0, BESIDE, k); sf = k < 1 ? 'stand' : 'sit'; sheet = k < 1 ? 'hand' : 'write';
            if (t >= T.write) { sf = alt(t, 2.5) ? 'write1' : 'write0'; hf = alt(t, 1.6) ? 'point' : 'talk0'; }
            if (t >= T.rep && t < T.repEnd) hf = alt(t, 4) ? 'talk' : 'point';
            if ((t >= T.again2 && t < T.again2 + .35) || (t >= T.again3 && t < T.again3 + .35)) sf = 'writeS';
          }
        }
      } else {
        if (up) {
          // Christmas morning: she still holds her letter; no answer; she ends up alone on the stool
          if (t >= T.rep && t < T.repEnd) hf = 'phone';
          sp = TREEF; sflip = true; sf = t >= T.um && t < T.um + 1.4 ? (alt(t, 3) ? 'holdt' : 'hold0') : 'hold0';
          if (verdict) {
            const k = eio(seg(t, T.verdict, T.verdict + .35)); sp = path(TREEF, STOOL, k); sflip = false;
            sf = k < 1 ? 'stand' : (t < T.verdict + 1.6 && alt(t, 3) ? 'sitt' : 'sad'); sheet = k < 1 ? 'hand' : 'lap';
          }
        } else {
          // an envelope on the tree: she takes it, opens it, reads it, runs to him
          hflip = true; hf = 'sit'; sheet = 'none';
          sp = TREEF; sflip = true; sf = 'standS';
          if (t < T.take) { F.env.visible = true; F.env.position.set(...ENV); F.env.quaternion.copy(cam.quaternion); F.env.scale.setScalar(1); if (t >= T.um) sf = alt(t, 3) ? 'reacht' : 'reach'; }
          else if (t < T.open) { sf = 'hold'; S.root.position.set(...sp); S.face(cam, sflip); const h = kidAt(S, 30, 27); F.env.visible = true; place(F.env, h.add(_v.set(-.02, .03, .05)), cam, 0, lerp(1, .9, seg(t, T.take, T.take + .3))); }
          else {
            const run = t >= T.run, k = eio(seg(t, T.run, T.run + .7));
            sflip = !run && t < T.open + .15;
            sf = t < T.read ? 'hold0' : (t < T.verdict ? 'hold' : (t < T.run ? 'reach2' : 'hold'));
            if (run) { sp = path(TREEF, TOHIM, k); sf = k < 1 ? walkFrame(t) : 'hold'; }
            if (t >= T.spin) sf = alt(t, 4) ? 'clap2' : 'clap';
            sheet = 'reply';
          }
          if (t >= T.read && t < T.verdict) hf = 'sit';
          if (t >= T.verdict) hf = 'sit';
          if (t >= T.wink && t < T.wink + .7) hf = 'wink';
          if (t >= T.spin) hf = alt(t, 4) ? 'sclap2' : 'sclap';
        }
      }
      H.root.position.set(...hp); H.frame(hf); H.face(cam, hflip);
      S.root.position.set(...sp); S.frame(sf); S.face(cam, sflip);
      // her letter / the answer
      const walk = sf.startsWith('w') && !sf.startsWith('write');
      if (sheet === 'none') F.letter.visible = false;
      else if (sheet === 'reply') {
        F.letter.visible = false; F.reply.visible = !(sf.startsWith('clap'));
        const hi = sf.startsWith('reach'), h = hi ? kidAt(S, 23, 14) : kidAt(S, 30, 27);
        const unfold = eo(seg(t, T.open, T.open + .3));
        place(F.reply, h.add(_v.set(sflip ? -.03 : .03, hi ? .1 : .07, .05)), cam, 0, 1);
        F.reply.scale.set(1, lerp(.45, 1, unfold), 1);
        const pop = seg(t, T.read, T.read + .25) * (1 - seg(t, T.read + .6, T.read + 1.4));
        if (pop > 0) { F.replyG.visible = true; F.replyG.position.copy(F.reply.position).add(_v.set(0, .07, .02)); F.replyG.material.opacity = pop; }
      } else if (sheet === 'write') { const h = kidAt(S, 29, 31); place(F.letter, h.add(_v.set(sflip ? -.02 : .02, -.02, .06)), cam, 1.0); }
      else if (sheet === 'lap') { const h = kidAt(S, 24, 33); place(F.letter, h.add(_v.set(.02, 0, .06)), cam, 1.0); }
      else if (walk || sf === 'stand' || sf === 'standS') { const h = kidAt(S, 22, 34); place(F.letter, h.add(_v.set(0, -.04, .05)), cam, 0, .9); }
      else { const h = kidAt(S, 30, 27); place(F.letter, h.add(_v.set(sflip ? -.03 : .03, .07, .05)), cam); }
      const lit = ['phone', 'blink', 'ptalk'].includes(hf);
      F.phoneL.intensity = lit ? 1.0 : 0; if (lit) F.phoneL.position.copy(H.local(25, 18)).add(_v.set(.2, .05, .2));
    });
    post.dof.focus = cam.position.distanceTo(_v.set(0, 2.1, -1.0)); post.dof.aper = 2; post.dof.maxCoc = 3;
    renderer.toneMappingExposure = 1.25; post.bloom.strength = .3; post.bloom.threshold = .88;
  }
  return { scene, update };
}
