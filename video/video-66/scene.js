// "Le Nuclear lock": the cut-away house, two identical floors, his bedroom at 1 a.m. the night before an exam: the bed on
// the left (he sits up in it with his phone), the night table beside it, the window and the moon, the desk on the right
// with the revision notes and the desk lamp. Upstairs nothing is locked: he scrolls on to 2 a.m., 3 a.m. Downstairs he
// locks his phone for six hours, then tries to cheat: a tap (refused), a restart (the screen goes dark, still locked),
// deleting the app (still locked); he laughs, puts the phone face down on the night table, turns the light off, sleeps.
import * as THREE from 'three';
import { PX, ramp, h2, fbm, texOf, glow, woodPlanks } from './px.js';
import { mat, mesh, box } from './kit.js';
import { makePerson } from './people.js';
import { T } from './story.js';
import { seg, ss, eio, lerp } from '/core/lib.js';

const FY = [2.25, 0];   // floor heights: [upstairs, downstairs]
function stoneTex() { const P = new PX(64, 32), R = ramp(['#1a1816', '#2a2622', '#3a342e', '#4a433a'], .45); P.fill((x, y) => { const row = y >> 3, off = (row % 2) * 6, edge = (y % 8 === 0) || ((x + off) % 12 === 0); return R(edge ? .15 : .5 + (h2(x >> 2, y >> 2, 3) - .5) * .4, x, y); }); return P.done(); }
function wallTex(s) { const P = new PX(64, 64), R = ramp(['#2a3040', '#363e52', '#444c62', '#545c72'], .45); P.fill((x, y) => R(.55 + (fbm(x * .2, y * .2, s) - .5) * .22 + (h2(x, y, s) - .5) * .06, x, y)); return P.done(); }
function blanketTex() { const P = new PX(48, 30), R = ramp(['#3a2a24', '#5a4034', '#7a5a44', '#9a7a58'], .45); P.fill((x, y) => R(.5 + .2 * Math.sin(x * .5 + Math.sin(y * .3) * 2) + (h2(x, y, 4) - .5) * .2 + ((x + y) % 8 === 0 ? -.15 : 0), x, y)); return P.done(); }
function noteTex(s) { const P = new PX(16, 16); P.fill((x, y) => { const line = y > 2 && y % 3 === 0 && x > 1 && x < 13 - (h2(y, s, 2) * 5 | 0); return line ? [70, 80, 120] : [226 - (h2(x, y, s) * 10 | 0), 218, 196]; }); return P.done(); }
function clockTex() { const P = new PX(20, 8); P.fill((x, y) => { const seg7 = (y === 1 || y === 6) && x > 1 && x < 18 && x % 5 !== 0 || (x % 5 === 1 || x % 5 === 4) && y > 1 && y < 6 && x > 0 && x < 19 && x !== 10; return seg7 ? [90, 220, 230] : [12, 14, 18]; }); return P.done(); }

export function build() {
  const scene = new THREE.Scene(); scene.background = new THREE.Color('#070912');
  for (let i = 0; i < 40; i++) { const s = glow('#dfe8ff', .05 + h2(i, 3, 1) * .05, 1.2); s.position.set(-6 + h2(i, 1, 1) * 12, -1 + h2(i, 2, 1) * 8, -6); scene.add(s); }
  const stone = mat(stoneTex()); const found = box(3.6, 1.8, 2.6, stone); found.position.set(0, -2.05, -1.1); scene.add(found);
  const slabM = new THREE.MeshStandardMaterial({ color: '#241c18', roughness: .9 }), trimM = new THREE.MeshBasicMaterial({ color: '#d8c28e' });
  for (const y of [-.25, 2.0, 4.25]) { const s = box(3.5, .25, 2.5, slabM); s.position.set(0, y, -1.1); scene.add(s); const tr = box(3.5, .025, .02, trimM); tr.position.set(0, y + .11, .16); scene.add(tr); }
  const blanketM = mat(blanketTex()), clockM = new THREE.MeshBasicMaterial({ map: texOf(clockTex()) });
  const floors = FY.map((y0, f) => {
    const g = new THREE.Group(); g.position.y = y0; scene.add(g);
    const wood = mesh(new THREE.BoxGeometry(3.2, .02, 2.25).translate(0, .01, -1.1), mat(woodPlanks(96, 64, { pw: 6, len: 48, seed: 23 + f, cols: ['#1a120e', '#2c1e16', '#43301f', '#5a4128', '#6e5032'] }))); g.add(wood);
    const wM = mat(wallTex(7 + f));
    const back = box(3.2, 2.0, .1, wM); back.position.set(0, 0, -2.25); g.add(back);
    for (const x of [-1.65, 1.65]) { const sw = box(.1, 2.0, 2.4, wM); sw.position.set(x, 0, -1.1); g.add(sw); }
    const woodM = mat(woodPlanks(48, 48, { pw: 48, len: 96, seed: 6 + f, nails: false, cols: ['#1e140e', '#33231a', '#4a3424', '#5e4430'] }));
    const frM = new THREE.MeshStandardMaterial({ color: '#2a2018', roughness: .9 });
    // the window and the moon
    const win = new THREE.Mesh(new THREE.PlaneGeometry(.6, .5), new THREE.MeshBasicMaterial({ color: '#0e1634' })); win.position.set(.5, 1.3, -2.19); g.add(win);
    for (const [w, h, x, y] of [[.68, .05, .5, 1.57], [.68, .05, .5, 1.03], [.05, .56, .18, 1.3], [.05, .56, .82, 1.3], [.03, .5, .5, 1.3]]) { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, .05), frM); b.position.set(x, y, -2.18); g.add(b); }
    const moon = glow('#c8d8ff', .22, 1.0); moon.position.set(.65, 1.45, -2.17); g.add(moon);
    // the bed along the back wall (pillow on the left), the sleeping shape under the blanket (downstairs, later)
    const bf = box(1.5, .3, .85, woodM); bf.position.set(-.82, 0, -1.78); g.add(bf);
    const mt = box(1.46, .14, .82, blanketM); mt.position.set(-.82, .3, -1.78); g.add(mt);
    const hb = box(.06, .7, .85, woodM); hb.position.set(-1.57, 0, -1.78); g.add(hb);
    const pil = box(.28, .1, .5, new THREE.MeshStandardMaterial({ color: '#c8c4d4', roughness: 1 })); pil.position.set(-1.38, .44, -1.8); g.add(pil);
    const lump = new THREE.Group(); const duvetM = blanketM.clone(); duvetM.color = new THREE.Color('#a8b8e8');
    const body = new THREE.Mesh(new THREE.CapsuleGeometry(.17, .85, 4, 8).rotateZ(Math.PI / 2), duvetM); body.position.set(-.68, .58, -1.74); body.scale.y = .8; lump.add(body);
    const hair = new THREE.Mesh(new THREE.SphereGeometry(.12, 10, 8), new THREE.MeshStandardMaterial({ color: '#1f1619', roughness: .9 })); hair.position.set(-1.28, .62, -1.78); lump.add(hair);
    const cheek = new THREE.Mesh(new THREE.SphereGeometry(.07, 8, 6), new THREE.MeshStandardMaterial({ color: '#c98c6e', roughness: .9 })); cheek.position.set(-1.2, .6, -1.66); lump.add(cheek);
    lump.visible = false; g.add(lump);
    // the night table: the alarm clock, the phone face down (downstairs, once he puts it there), its faint lock light
    const nt = box(.32, .42, .3, woodM); nt.position.set(.15, 0, -1.95); g.add(nt);
    const clk = box(.14, .07, .06, new THREE.MeshStandardMaterial({ color: '#1a1a20', roughness: .5 })); clk.position.set(.09, .42, -1.95); g.add(clk);
    const face = new THREE.Mesh(new THREE.PlaneGeometry(.12, .05), clockM); face.position.set(.09, .455, -1.918); g.add(face);
    const facedown = box(.08, .015, .15, new THREE.MeshStandardMaterial({ color: '#16161c', roughness: .4 })); facedown.position.set(.24, .425, -1.9); facedown.visible = false; g.add(facedown);
    const lockGlow = glow('#8fc0ff', .12, .6); lockGlow.position.set(.24, .44, -1.86); lockGlow.visible = false; g.add(lockGlow);
    // the desk: the notes for tomorrow's exam, a stack of books, the desk lamp; the chair
    const desk = box(.95, .05, .55, woodM); desk.position.set(1.08, .72, -1.7); g.add(desk);
    for (const [x, z] of [[.66, -1.93], [1.5, -1.93], [.66, -1.47], [1.5, -1.47]]) { const l = box(.05, .72, .05, woodM); l.position.set(x, 0, z); g.add(l); }
    const notes = [0, 1, 2].map(i => { const p = new THREE.Mesh(new THREE.PlaneGeometry(.2, .2), new THREE.MeshStandardMaterial({ map: texOf(noteTex(i + 4 * f)), roughness: .95 })); p.rotation.x = -Math.PI / 2 + .25; p.rotation.z = (h2(i, 3, 1) - .5) * .5; p.position.set(.85 + i * .2, .775, -1.62); g.add(p); return p; });
    for (let i = 0; i < 3; i++) { const b = box(.26, .05, .18, new THREE.MeshStandardMaterial({ color: ['#3e5a7a', '#5a7a4a', '#7a6a3a'][i], roughness: .8 })); b.position.set(1.32, .745 + i * .05, -1.82); g.add(b); }
    const lampB = box(.05, .34, .05, new THREE.MeshStandardMaterial({ color: '#202028' })); lampB.position.set(1.42, .745, -1.88); g.add(lampB);
    const deskG = glow('#ffc070', .28, 1.0); deskG.position.set(1.36, 1.1, -1.82); g.add(deskG);
    const chair = box(.38, .05, .38, woodM); chair.position.set(1.0, .42, -1.2); g.add(chair);
    for (const [x, z] of [[.84, -1.36], [1.16, -1.36], [.84, -1.04], [1.16, -1.04]]) { const l = box(.04, .42, .04, woodM); l.position.set(x, 0, z); g.add(l); }
    // lights in front of him (the bedside light and the desk lamp), the moon from the window
    const bedL = new THREE.PointLight('#ffd8a8', 2.0, 3.0, 1.3); bedL.position.set(-.3, 1.35, -.6); g.add(bedL);
    const deskL = new THREE.PointLight('#ffd0a0', 1.4, 2.6, 1.3); deskL.position.set(1.0, 1.4, -1.0); g.add(deskL);
    const moonL = new THREE.PointLight('#a8c0ff', .6, 3.4, 1.2); moonL.position.set(.0, 1.5, -.5); g.add(moonL);
    // —— him ——
    const hero = makePerson({ top: 'red', bottom: 'grey', hair: 'hairDark', shoe: 'sneaker' }, {
      phone: { pose: 'phone' }, blink: { pose: 'phone', blink: 1 }, ptalk: { pose: 'phone', mouth: 1 }, tired: { pose: 'phone', blink: 1, bob: 1 },
      pstill: { pose: 'phone', still: 1 }, pblink: { pose: 'phone', still: 1, blink: 1 }, pstillT: { pose: 'phone', still: 1, mouth: 1 }, ptap: { pose: 'phone', still: 1, bob: 1 },
      poff: { pose: 'phone', still: 1, off: 1 }, poffB: { pose: 'phone', still: 1, off: 1, bob: 1 },
      laugh: { pose: 'sitlaugh', still: 1 }, laugh2: { pose: 'sitlaugh', still: 1, bob: 1 }, put: { pose: 'sitpoint', smile: 1 }, sit: { pose: 'sit', smile: 1 },
    });
    hero.shadow.visible = false; g.add(hero.root);
    const phoneL = new THREE.PointLight('#8fc0ff', 1.0, 1.4, 2); g.add(phoneL);
    return { g, lump, facedown, lockGlow, deskG, bedL, deskL, moonL, moon, hero, phoneL };
  });
  scene.add(new THREE.HemisphereLight('#6070a8', '#1c1418', 1.1));
  const fill = new THREE.PointLight('#c0c8e8', 2.6, 20, 1.2); fill.position.set(0, 2.3, 5); scene.add(fill);
  const _v = new THREE.Vector3(), alt = (t, r, k = 0) => Math.floor(t * r + k) % 2;
  const BED = [-.45, 0, -1.45];

  function update(t, shot, cam, post, renderer) {
    const u = eio(seg(t, 0, T.end)); cam.position.set(0, 2.17, lerp(13.2, 12.9, u)); cam.lookAt(0, 2.17, -1); cam.fov = 24.0; cam.updateProjectionMatrix();
    const verdict = t >= T.verdict;
    floors.forEach((F, f) => {
      const up = f === 0, H = F.hero;
      let hf = t % 2.9 < .1 ? 'blink' : 'phone', hflip = false, hvis = true;
      let lamp = 1;
      F.lump.visible = false; F.facedown.visible = false; F.lockGlow.visible = false;
      if (up) {
        // nothing locked: he scrolls on; tired from 2 a.m.; the lamp dims on the verdict
        const talk = LINE_UP.some(([a, b]) => t >= a && t < b) && alt(t, 3);
        if (t >= T.two) hf = t % 1.7 < .25 ? 'tired' : 'phone';
        if (talk) hf = 'ptalk';
        if (verdict) lamp = lerp(1, .45, seg(t, T.verdict, T.verdict + .8));
      } else {
        if (t >= T.lock && t < T.ask) hf = t % 2.9 < .1 ? 'pblink' : 'pstill';
        else if (t >= T.ask && t < T.restart) hf = Math.abs(t - T.tap) < .2 ? 'ptap' : (alt(t, 3) ? 'pstillT' : 'pstill');
        else if (t >= T.restart && t < T.boot) hf = alt(t, 2) ? 'poff' : 'poffB';
        else if (t >= T.boot && t < T.laugh) hf = Math.abs(t - T.deny) < .2 || Math.abs(t - T.trash) < .15 ? 'ptap' : 'pstill';
        else if (t >= T.laugh && t < T.down) hf = alt(t, 3) ? 'laugh' : 'laugh2';
        else if (t >= T.down && t < T.sleep) hf = t < T.phoneDown + .1 ? 'put' : 'sit';
        else if (t >= T.sleep) { hvis = false; F.lump.visible = true; }
        if (t >= T.phoneDown) { F.facedown.visible = true; F.lockGlow.visible = true; F.lockGlow.material.opacity = .5 + .2 * Math.sin(t * 2); }
        lamp = 1 - ss(seg(t, T.lampOff, T.lampOff + .15));
      }
      F.bedL.intensity = .35 + 1.65 * lamp; F.deskL.intensity = .2 + 1.2 * lamp; F.deskG.material.opacity = .1 + .9 * lamp;
      F.moonL.intensity = up ? .6 : lerp(.6, 1.5, 1 - lamp);
      H.root.visible = hvis; H.root.position.set(...BED); H.frame(hf); H.face(cam, hflip);
      const lit = ['phone', 'blink', 'ptalk', 'tired', 'pstill', 'pblink', 'pstillT', 'ptap'].includes(hf) && hvis;
      F.phoneL.intensity = lit ? (lamp < .6 ? 1.4 : 1.0) : 0; if (lit) F.phoneL.position.copy(H.local(25, 18)).add(_v.set(.2, .05, .2));
    });
    post.dof.focus = cam.position.distanceTo(_v.set(0, 2.1, -1.0)); post.dof.aper = 2; post.dof.maxCoc = 3;
    renderer.toneMappingExposure = 1.25; post.bloom.strength = .3; post.bloom.threshold = .88;
  }
  const LINE_UP = [[3.25, 6.25], [8.8, 11.4], [11.5, 14.0], [14.2, 16.9]];
  return { scene, update };
}
