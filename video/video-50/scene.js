// "La bibliothèque": the cut-away house, two identical floors. A week before the exam, an afternoon at the university
// library with his study partner, two carrels side by side. Upstairs he scrolls while she works and she leaves alone at 6;
// downstairs he locks his phone and they work, she explains, they finish together. Exam day: both floors become the same
// exam room, the same two desks: upstairs his paper stays blank; downstairs both papers fill up.
import * as THREE from 'three';
import { PX, ramp, hex, h2, fbm, texOf, glow, woodPlanks } from './px.js';
import { mat, mesh, box } from './kit.js';
import { makePerson, walkFrame, WALK } from './people.js';
import { T, phaseAt } from './story.js';
import { seg, eio, lerp } from '/core/lib.js';

const FY = [2.25, 0];   // floor heights: [upstairs, downstairs]
function wallTex(cols, s) { const P = new PX(64, 64), R = ramp(cols, .45); P.fill((x, y) => R(.5 + (fbm(x * .2, y * .2, s) - .5) * .25 + (h2(x, y, s) - .5) * .1, x, y)); return P.done(); }
function stoneTex() { const P = new PX(64, 32), R = ramp(['#1a1816', '#2a2622', '#3a342e', '#4a433a'], .45); P.fill((x, y) => { const row = y >> 3, off = (row % 2) * 6, edge = (y % 8 === 0) || ((x + off) % 12 === 0); return R(edge ? .15 : .5 + (h2(x >> 2, y >> 2, 3) - .5) * .4, x, y); }); return P.done(); }
function shelfTex(s) {   // a wall of library shelves: dark wood boards, book spines of mixed colours and heights
  const P = new PX(96, 64), C = [[122, 42, 42], [42, 74, 122], [58, 106, 58], [138, 106, 42], [74, 58, 106], [106, 42, 90], [150, 140, 110]];
  P.fill(() => [34, 24, 18]);
  for (let r = 0; r < 4; r++) { const y0 = r * 16; for (let x = 0; x < 96; x++) { P.set(x, y0, [70, 48, 30]); P.set(x, y0 + 1, [56, 38, 24]); }
    let x = 1; while (x < 94) { const w = 2 + Math.floor(h2(x, r, s) * 3), h = 9 + Math.floor(h2(r, x, s + 1) * 5), c = C[Math.floor(h2(x, r * 7, s + 2) * C.length)];
      for (let i = 0; i < w; i++) for (let y = y0 + 16 - h; y < y0 + 16; y++) P.set(x + i, y, c.map(v => Math.round(v * (i === 0 ? .7 : 1) * (.85 + .15 * h2(x, y, 3))))); x += w + (h2(x, 9, r) > .85 ? 2 : 0); } }
  return P.done();
}
function sheetTex(full) { const P = new PX(20, 26); P.fill((x, y) => (x < 1 || x > 18 || y < 1 || y > 24) ? [196, 190, 172] : [242, 238, 226]); for (let x = 4; x < 16; x++) P.set(x, 3, [40, 50, 90]); if (full) for (let k = 0; k < 7; k++) { const y = 7 + k * 2.5 | 0, len = 8 + Math.floor(h2(k, 3, 5) * 8); for (let x = 3; x < 3 + len; x++) if (h2(x, y, k) > .2) P.set(x, y, [40, 60, 140]); } return P.done(); }

export function build() {
  const scene = new THREE.Scene(); scene.background = new THREE.Color('#070912');
  for (let i = 0; i < 40; i++) { const s = glow('#dfe8ff', .05 + h2(i, 3, 1) * .05, 1.2); s.position.set(-6 + h2(i, 1, 1) * 12, -1 + h2(i, 2, 1) * 8, -6); scene.add(s); }
  const stone = mat(stoneTex()); const found = box(3.6, 1.8, 2.6, stone); found.position.set(0, -2.05, -1.1); scene.add(found);
  const slabM = new THREE.MeshStandardMaterial({ color: '#241c18', roughness: .9 }), trimM = new THREE.MeshBasicMaterial({ color: '#d8c28e' });
  for (const y of [-.25, 2.0, 4.25]) { const s = box(3.5, .25, 2.5, slabM); s.position.set(0, y, -1.1); scene.add(s); const tr = box(3.5, .025, .02, trimM); tr.position.set(0, y + .11, .16); scene.add(tr); }
  const blank = texOf(sheetTex(false)), full = texOf(sheetTex(true));
  const floors = FY.map((y0, f) => {
    const g = new THREE.Group(); g.position.y = y0; scene.add(g);
    const wood = mesh(new THREE.BoxGeometry(3.2, .02, 2.25).translate(0, .01, -1.1), mat(woodPlanks(96, 64, { pw: 6, len: 48, seed: 3 + f, cols: ['#1a120e', '#2c1e16', '#43301f', '#5a4128', '#6e5032'] }))); g.add(wood);
    const woodM = mat(woodPlanks(48, 48, { pw: 48, len: 96, seed: 6 + f, nails: false, cols: ['#2a1c12', '#3e2a1c', '#563c28', '#6e4e34'] }));
    // —— the library: shelves on the back wall, two carrels ——
    const lib = new THREE.Group(); g.add(lib);
    const lw = box(3.2, 2.0, .1, new THREE.MeshStandardMaterial({ map: texOf(shelfTex(4 + f)), roughness: .95 })); lw.position.set(0, 0, -2.25); lib.add(lw);
    const sM = mat(wallTex(['#3a2e24', '#4a3a2c', '#5a4836', '#6a5640'], 5 + f));
    for (const x of [-1.65, 1.65]) { const sw = box(.1, 2.0, 2.4, sM); sw.position.set(x, 0, -1.1); lib.add(sw); }
    // —— exam day: a plain room, a big clock, the proctor's corner ——
    const exam = new THREE.Group(); exam.visible = false; g.add(exam);
    const eM = mat(wallTex(['#5a5a56', '#6c6c66', '#7e7e76', '#909088'], 9 + f));
    const eb = box(3.2, 2.0, .1, eM); eb.position.set(0, 0, -2.25); exam.add(eb);
    for (const x of [-1.65, 1.65]) { const sw = box(.1, 2.0, 2.4, eM); sw.position.set(x, 0, -1.1); exam.add(sw); }
    const clockF = new THREE.Mesh(new THREE.CircleGeometry(.16, 24), new THREE.MeshStandardMaterial({ color: '#f0ece2', roughness: .8 })); clockF.position.set(-.2, 1.55, -2.18); exam.add(clockF);
    const hand = box(.014, .12, .01, new THREE.MeshBasicMaterial({ color: '#222' })); hand.position.set(-.2, 1.55, -2.17); exam.add(hand);
    const board = box(1.2, .55, .03, new THREE.MeshStandardMaterial({ color: '#1e2a24', roughness: .9 })); board.position.set(.8, 1.1, -2.19); exam.add(board);
    const chalkL = box(.7, .02, .01, new THREE.MeshBasicMaterial({ color: '#d8d6cc' })); chalkL.position.set(.7, 1.48, -2.17); exam.add(chalkL);
    // the two desks (both sets): his on the left, hers on the right, each with its chair
    const desks = [[-.42, -.95], [.72, .2]].map(([dx, cx], i) => {
      const d = box(.72, .05, .55, woodM); d.position.set(dx, .72, -1.05); g.add(d);
      for (const [x, z] of [[dx - .32, -1.28], [dx + .32, -1.28], [dx - .32, -.82], [dx + .32, -.82]]) { const l = box(.04, .72, .04, woodM); l.position.set(x, 0, z); g.add(l); }
      const c = box(.34, .05, .34, woodM); c.position.set(cx, .4, -1.0); g.add(c); const cl = box(.04, .4, .04, woodM); cl.position.set(cx, 0, -1.0); g.add(cl);
      const lampG = glow('#a8e8a0', .22, 1.0); lampG.position.set(dx + .22, 1.02, -1.2); g.add(lampG);
      const lampB = box(.04, .26, .04, new THREE.MeshStandardMaterial({ color: '#1e3a24' })); lampB.position.set(dx + .22, .745, -1.25); g.add(lampB);
      const book = new THREE.Group(); for (const [x, r] of [[-.075, .07], [.075, -.07]]) { const pg = box(.15, .01, .2, new THREE.MeshStandardMaterial({ color: '#ece6d6', roughness: .8 })); pg.position.x = x; pg.rotation.z = r; book.add(pg); }
      book.position.set(dx - .05, .755, -1.0); g.add(book);
      const paper = new THREE.Mesh(new THREE.PlaneGeometry(.2, .26), new THREE.MeshStandardMaterial({ map: f === 0 && i === 0 ? blank : full, roughness: .9 })); paper.rotation.x = -Math.PI / 2; paper.position.set(dx - .05, .752, -1.0); g.add(paper);
      return { lampG, book, paper };
    });
    const facedown = box(.08, .015, .15, new THREE.MeshStandardMaterial({ color: '#16161c', roughness: .4 })); facedown.position.set(-.7, .755, -1.2); facedown.visible = false; g.add(facedown);
    const bag = box(.3, .32, .16, new THREE.MeshStandardMaterial({ color: '#4a2a5a', roughness: .9 })); bag.position.set(.5, 0, -.72); g.add(bag);
    const roomL = new THREE.PointLight('#fff0dc', 2.6, 3.6, 1.3); roomL.position.set(-.1, 1.5, -.4); g.add(roomL);
    // —— him, his study partner, the proctor ——
    const hero = makePerson({ top: 'red', bottom: 'grey', hair: 'hairDark', shoe: 'sneaker' }, {
      phone: { pose: 'phone' }, blink: { pose: 'phone', blink: 1 }, laugh: { pose: 'sitlaugh' }, write: { pose: 'write' }, write2: { pose: 'write', blink: 1 },
      sit: { pose: 'sit' }, smile: { pose: 'sit', smile: 1 }, stuck: { pose: 'sit', blink: 1, bob: 1 }, psst: { pose: 'sittalk', mouth: 1 }, clap: { pose: 'sitclap', smile: 1 },
    });
    const buddy = makePerson({ top: 'teal', bottom: 'jean', hair: 'hairBrown', hairStyle: 'bun', glasses: 1, shoe: 'sneaker' }, {
      write: { pose: 'write' }, write2: { pose: 'write', blink: 1 }, look: { pose: 'look', nophone: 1 }, explain: { pose: 'sitpoint', mouth: 1, smile: 1 },
      sit: { pose: 'sit', smile: 1 }, talk: { pose: 'sittalk', mouth: 1 }, talks: { pose: 'sittalk', mouth: 1, smile: 1 }, clap: { pose: 'sitclap', smile: 1 },
      stand: { pose: 'stand' }, ...WALK,
    });
    const proctor = makePerson({ top: 'navy', bottom: 'navy', suit: 1, hair: 'hairGrey', glasses: 1, shoe: 'shoe' }, {
      stand: { pose: 'stand' }, blink: { pose: 'stand', blink: 1 }, smile: { pose: 'stand', smile: 1 },
    });
    for (const P of [hero, buddy, proctor]) { P.shadow.visible = false; g.add(P.root); }
    const phoneL = new THREE.PointLight('#8fc0ff', 1.0, 1.4, 2); g.add(phoneL);
    return { g, lib, exam, desks, facedown, bag, roomL, hand, hero, buddy, proctor, phoneL };
  });
  scene.add(new THREE.HemisphereLight('#7080b0', '#1c1418', 1.3));
  const fill = new THREE.PointLight('#c0c8e8', 3.0, 20, 1.2); fill.position.set(0, 2.3, 5); scene.add(fill);
  const _v = new THREE.Vector3(), alt = (t, r, k = 0) => Math.floor(t * r + k) % 2;

  function update(t, shot, cam, post, renderer) {
    const u = eio(seg(t, 0, T.end)); cam.position.set(0, 2.17, lerp(13.2, 12.9, u)); cam.lookAt(0, 2.17, -1); cam.fov = 24.0; cam.updateProjectionMatrix();
    const ph = phaseAt(t), exam = ph >= 4, verdict = ph >= 5;
    floors.forEach((F, f) => {
      const up = f === 0, H = F.hero, B = F.buddy, Pr = F.proctor;
      F.lib.visible = !exam; F.exam.visible = exam; Pr.root.visible = exam;
      F.desks.forEach(D => { D.lampG.visible = !exam; D.book.visible = !exam; D.paper.visible = exam; });
      F.facedown.visible = !exam && !up && t >= T.down;
      F.bag.visible = !exam && !(up && t >= T.leave);
      let hp = [-.95, .02, -.98], hf = t % 2.9 < .1 ? 'blink' : 'phone', bp = [.2, .02, -.98], bf = alt(t, 2.5) ? 'write2' : 'write', bv = true, bflip = false;
      if (!exam) {
        F.roomL.intensity = 3.2;
        if (up) {
          if (ph === 1) bf = alt(t, 1.2) ? 'look' : 'write', bflip = alt(t, 1.2) === 1;
          if (ph === 2) hf = 'laugh';
          if (ph === 3) {   // 6 p.m.: she packs up and leaves alone
            const k = seg(t, T.leave, T.leave + 1.0);
            if (k > 0) { bp = [lerp(.2, 1.7, k), 0, lerp(-.98, -.9, k)]; bf = walkFrame(t); bv = k < 1; }
            else bf = 'stand', bp = [.2, 0, -.98];
          }
        } else {
          if (t >= T.work) hf = alt(t, 2.5, 1) ? 'write2' : 'write'; else if (t >= T.down) hf = 'sit';
          if (ph === 2) { bf = alt(t, 2.5) ? 'explain' : 'sit'; bflip = true; hf = 'write'; }
          if (ph === 3) { hf = 'clap'; bf = 'clap'; bflip = true; }
        }
      } else {
        F.roomL.intensity = 2.8; F.hand.rotation.z = -(verdict ? 3.2 : 1.2);
        Pr.root.position.set(1.42, 0, -1.6); Pr.face(cam, true);
        if (up) {
          if (!verdict) { hf = t >= 8.2 && t < 11.0 && alt(t, 3) ? 'psst' : 'stuck'; bf = t >= 11.1 && t < 13.9 ? (alt(t, 3) ? 'talk' : 'look') : 'write'; bflip = t >= 11.1 && t < 13.9; Pr.frame('stand'); }
          else { hf = 'stuck'; bf = 'sit'; Pr.frame('blink'); }
        } else {
          if (!verdict) { hf = alt(t, 2.5, 1) ? 'write2' : 'write'; Pr.frame('stand'); }
          else { hf = 'clap'; bf = t >= 14.2 && t < 16.9 && alt(t, 3) ? 'talks' : 'clap'; bflip = true; Pr.frame('smile'); }
        }
      }
      B.root.visible = bv; B.root.position.set(...bp); B.frame(bf); B.face(cam, bflip);
      H.root.position.set(...hp); H.frame(hf); H.face(cam, false);
      const lit = ['phone', 'blink', 'laugh'].includes(hf);
      F.phoneL.intensity = lit ? 1.0 : 0; if (lit) F.phoneL.position.copy(H.local(25, 18)).add(_v.set(.2, .05, .2));
    });
    post.dof.focus = cam.position.distanceTo(_v.set(0, 2.1, -1.0)); post.dof.aper = 2; post.dof.maxCoc = 3;
    renderer.toneMappingExposure = 1.25; post.bloom.strength = .3; post.bloom.threshold = .88;
  }
  return { scene, update };
}
