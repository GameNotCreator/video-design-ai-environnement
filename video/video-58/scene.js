// "Le concert": the cut-away house, two identical floors. First his bedroom (7:30 p.m.): his friend Max plays tonight in a
// bar and kept him a seat. Downstairs he locks his phone, stands up and leaves; from 8:30 the lower floor is the bar: a
// small stage on the right (Max on a stool with his guitar, a mic, a warm spot), a little round table in front with one
// stool and a "reserved" card, the counter and two regulars at the back. He sits there all evening. Upstairs he scrolls
// on his bed until 10 p.m.; then the upper floor is the bar too, the stool empty, Max looking at it.
import * as THREE from 'three';
import { PX, ramp, hex, h2, fbm, texOf, glow, woodPlanks } from './px.js';
import { mat, mesh, box } from './kit.js';
import { makePerson, walkFrame, WALK } from './people.js';
import { T, phaseAt } from './story.js';
import { seg, eio, lerp } from '/core/lib.js';

const FY = [2.25, 0];   // floor heights: [upstairs, downstairs]
function wallTex(cols, s) { const P = new PX(64, 64), R = ramp(cols, .45); P.fill((x, y) => R(.5 + (fbm(x * .2, y * .2, s) - .5) * .25 + (h2(x, y, s) - .5) * .1, x, y)); return P.done(); }
function blanketTex() { const P = new PX(48, 30), R = ramp(['#1c2236', '#2a3350', '#3c4870', '#56658e'], .45); P.fill((x, y) => R(.5 + .2 * Math.sin(x * .5 + Math.sin(y * .3) * 2) + (h2(x, y, 4) - .5) * .2 + ((x + y) % 8 === 0 ? -.15 : 0), x, y)); return P.done(); }
function stoneTex() { const P = new PX(64, 32), R = ramp(['#1a1816', '#2a2622', '#3a342e', '#4a433a'], .45); P.fill((x, y) => { const row = y >> 3, off = (row % 2) * 6, edge = (y % 8 === 0) || ((x + off) % 12 === 0); return R(edge ? .15 : .5 + (h2(x >> 2, y >> 2, 3) - .5) * .4, x, y); }); return P.done(); }
function brickTex(s) { const P = new PX(64, 64), R = ramp(['#241814', '#3a261e', '#4e3428', '#624236'], .45); P.fill((x, y) => { const row = y >> 2, off = (row % 2) * 4, mortar = (y % 4 === 3) || ((x + off) % 8 === 7); return mortar ? [30, 24, 22] : R(.5 + (h2((x + off) >> 3, row, s) - .5) * .5 + (h2(x, y, s) - .5) * .1, x, y); }); return P.done(); }

export function build() {
  const scene = new THREE.Scene(); scene.background = new THREE.Color('#070912');
  for (let i = 0; i < 40; i++) { const s = glow('#dfe8ff', .05 + h2(i, 3, 1) * .05, 1.2); s.position.set(-6 + h2(i, 1, 1) * 12, -1 + h2(i, 2, 1) * 8, -6); scene.add(s); }
  const stone = mat(stoneTex()); const found = box(3.6, 1.8, 2.6, stone); found.position.set(0, -2.05, -1.1); scene.add(found);
  const slabM = new THREE.MeshStandardMaterial({ color: '#241c18', roughness: .9 }), trimM = new THREE.MeshBasicMaterial({ color: '#d8c28e' });
  for (const y of [-.25, 2.0, 4.25]) { const s = box(3.5, .25, 2.5, slabM); s.position.set(0, y, -1.1); scene.add(s); const tr = box(3.5, .025, .02, trimM); tr.position.set(0, y + .11, .16); scene.add(tr); }
  const floors = FY.map((y0, f) => {
    const g = new THREE.Group(); g.position.y = y0; scene.add(g);
    const wood = mesh(new THREE.BoxGeometry(3.2, .02, 2.25).translate(0, .01, -1.1), mat(woodPlanks(96, 64, { pw: 6, len: 48, seed: 3 + f, cols: ['#1a120e', '#2c1e16', '#43301f', '#5a4128', '#6e5032'] }))); g.add(wood);
    const woodM = mat(woodPlanks(48, 48, { pw: 48, len: 96, seed: 6 + f, nails: false, cols: ['#1e140e', '#33231a', '#4a3424', '#5e4430'] }));
    // —— his bedroom ——
    const room = new THREE.Group(); g.add(room);
    const wM = mat(wallTex(['#1c2030', '#262c40', '#323a52', '#3e4862'], 2 + f));
    const back = box(3.2, 2.0, .1, wM); back.position.set(0, 0, -2.25); room.add(back);
    for (const x of [-1.65, 1.65]) { const sw = box(.1, 2.0, 2.4, wM); sw.position.set(x, 0, -1.1); room.add(sw); }
    const bf = box(.95, .3, 1.9, woodM); bf.position.set(-1.05, 0, -1.2); room.add(bf);
    const mt = box(.92, .14, 1.86, mat(blanketTex())); mt.position.set(-1.05, .3, -1.2); room.add(mt);
    const pil = box(.7, .1, .35, new THREE.MeshStandardMaterial({ color: '#b8b4c4', roughness: 1 })); pil.position.set(-1.05, .44, -1.95); room.add(pil);
    const win = new THREE.Mesh(new THREE.PlaneGeometry(.8, .6), new THREE.MeshBasicMaterial({ color: '#0a1028' })); win.position.set(-.1, 1.32, -2.19); room.add(win);
    const frM = new THREE.MeshStandardMaterial({ color: '#2a2018', roughness: .9 });
    for (const [w, h, x, y] of [[.88, .05, -.1, 1.63], [.88, .05, -.1, 1.02], [.05, .66, -.52, 1.32], [.05, .66, .32, 1.32], [.03, .6, -.1, 1.32]]) { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, .05), frM); b.position.set(x, y, -2.18); room.add(b); }
    const moon = glow('#c8d8ff', .25, 1.0); moon.position.set(.1, 1.5, -2.18); room.add(moon);
    const desk = box(1.05, .05, .62, woodM); desk.position.set(1.05, .72, -1.05); room.add(desk);
    for (const [x, z] of [[.6, -1.3], [1.5, -1.3], [.6, -.8], [1.5, -.8]]) { const l = box(.05, .72, .05, woodM); l.position.set(x, 0, z); room.add(l); }
    const chair = box(.4, .05, .4, woodM); chair.position.set(.22, .42, -1.02); room.add(chair);
    for (const [x, z] of [[.05, -1.19], [.39, -1.19], [.05, -.85], [.39, -.85]]) { const l = box(.04, .42, .04, woodM); l.position.set(x, 0, z); room.add(l); }
    const lampB = box(.06, .32, .06, new THREE.MeshStandardMaterial({ color: '#202028' })); lampB.position.set(1.42, .745, -1.25); room.add(lampB);
    const lampG = glow('#ffc070', .3, 1.0); lampG.position.set(1.36, 1.1, -1.2); room.add(lampG);
    // the gig poster above the desk (no lettering: a guitar on a warm background)
    const gp = new PX(12, 16); gp.fill((x, y) => (x === 0 || x === 11 || y === 0 || y === 15) ? [230, 220, 196] : (Math.abs(x - 6) < 2 && y > 3 && y < 12) || (Math.abs(x - 6) < 3.2 && y > 8 && y < 13) ? [60, 40, 30] : [214, 160, 80]);
    const poster = new THREE.Mesh(new THREE.PlaneGeometry(.24, .32), new THREE.MeshStandardMaterial({ map: texOf(gp.done()), roughness: .9 })); poster.position.set(.95, 1.45, -2.19); room.add(poster);
    const facedown = box(.08, .015, .15, new THREE.MeshStandardMaterial({ color: '#16161c', roughness: .4 })); facedown.position.set(.9, .745, -.95); facedown.visible = false; room.add(facedown);
    const lampL = new THREE.PointLight('#ffcf90', 2.2, 2.6, 1.5); lampL.position.set(1.2, 1.2, -.9); g.add(lampL);
    const moonL = new THREE.PointLight('#8aa0e0', .8, 3, 1.5); moonL.position.set(-.1, 1.3, -1.6); g.add(moonL);
    // —— the bar ——
    const bar = new THREE.Group(); bar.visible = false; g.add(bar);
    const bM = mat(brickTex(5 + f));
    const bb = box(3.2, 2.0, .1, bM); bb.position.set(0, 0, -2.25); bar.add(bb);
    for (const x of [-1.65, 1.65]) { const sw = box(.1, 2.0, 2.4, bM); sw.position.set(x, 0, -1.1); bar.add(sw); }
    const darkM = new THREE.MeshStandardMaterial({ color: '#1a1412', roughness: .8 }); const seatM = new THREE.MeshStandardMaterial({ color: '#9a7448', roughness: .7 });
    const stage = box(1.25, .2, .85, woodM); stage.position.set(.85, 0, -1.65); bar.add(stage);
    const sStool = box(.28, .04, .28, darkM); sStool.position.set(.9, .62, -1.55); bar.add(sStool);
    const sLeg = box(.03, .42, .03, darkM); sLeg.position.set(.9, .2, -1.55); bar.add(sLeg);
    const micS = box(.02, .95, .02, darkM); micS.position.set(.5, .2, -1.35); bar.add(micS);
    const mic = new THREE.Mesh(new THREE.SphereGeometry(.03, 8, 6), new THREE.MeshStandardMaterial({ color: '#6a6a72', roughness: .4, metalness: .5 })); mic.position.set(.53, 1.17, -1.33); bar.add(mic);
    const spk = box(.26, .42, .22, darkM); spk.position.set(1.4, .2, -1.95); bar.add(spk);
    const spot = glow('#ffd8a0', .4, 1.0); spot.position.set(.85, 1.9, -1.5); bar.add(spot);
    const counter = box(1.0, .85, .35, woodM); counter.position.set(-1.05, 0, -2.0); bar.add(counter);
    for (let k = 0; k < 6; k++) { const bt = new THREE.Mesh(new THREE.BoxGeometry(.05, .16, .05), new THREE.MeshBasicMaterial({ color: ['#c89a40', '#5a8a5a', '#b07a3a', '#7a9aa8', '#c8a860', '#6a7a4a'][k] })); bt.position.set(-1.45 + k * .16, 1.38, -2.18); bar.add(bt); }
    const shelf = box(1.0, .03, .1, darkM); shelf.position.set(-1.05, 1.28, -2.17); bar.add(shelf);
    const tableTop = new THREE.Mesh(new THREE.CylinderGeometry(.22, .22, .03, 16), seatM); tableTop.position.set(-.3, .7, -1.0); bar.add(tableTop);
    const tLeg = box(.04, .7, .04, darkM); tLeg.position.set(-.3, 0, -1.0); bar.add(tLeg);
    const stool = box(.32, .05, .32, seatM); stool.position.set(-.75, .42, -1.0); bar.add(stool);
    const stLeg = box(.04, .42, .04, seatM); stLeg.position.set(-.75, 0, -1.0); bar.add(stLeg);
    const card = box(.12, .07, .015, new THREE.MeshStandardMaterial({ color: '#f2ecdc', roughness: .8 })); card.position.set(-.3, .715, -1.05); bar.add(card);
    const drink = new THREE.Mesh(new THREE.CylinderGeometry(.03, .025, .1, 10), new THREE.MeshStandardMaterial({ color: '#d8a040', roughness: .3, transparent: true, opacity: .85 })); drink.position.set(-.38, .765, -.95); bar.add(drink);
    const stageL = new THREE.PointLight('#ffd8a0', 3.0, 2.8, 1.3); stageL.position.set(.6, 1.35, -.75); g.add(stageL);
    const barL = new THREE.PointLight('#ffb070', 1.6, 2.6, 1.4); barL.position.set(-.7, 1.2, -.45); g.add(barL);
    // —— him, Max, two regulars ——
    const hero = makePerson({ top: 'red', bottom: 'grey', hair: 'hairDark', shoe: 'sneaker' }, {
      phone: { pose: 'phone' }, blink: { pose: 'phone', blink: 1 }, laugh: { pose: 'sitlaugh' }, tired: { pose: 'phone', blink: 1, bob: 1 },
      sit: { pose: 'sit', smile: 1 }, listen: { pose: 'sit', smile: 1, blink: 1 }, sclap: { pose: 'sitclap', smile: 1 },
      stand: { pose: 'stand', smile: 1 }, clap: { pose: 'clap', smile: 1 }, ...WALK,
    });
    const max = makePerson({ top: 'mustard', bottom: 'jean', hair: 'hairBlond', beard: 1, shoe: 'shoe' }, {
      g0: { pose: 'guitar', step: 0 }, g1: { pose: 'guitar', step: 1 }, sing: { pose: 'guitar', up: 1, mouth: 1, smile: 1, step: 0 }, sing2: { pose: 'guitar', up: 1, smile: 1, step: 1 },
      look: { pose: 'guitar', up: 1, smile: 1 }, talk: { pose: 'guitar', up: 1, mouth: 1 }, sad: { pose: 'guitar', up: 1, blink: 1 },
    });
    const reg1 = makePerson({ top: 'navy', bottom: 'black', hair: 'hairBrown', shoe: 'shoe' }, { s: { pose: 'stand' }, t: { pose: 'talk', mouth: 1 } });
    const reg2 = makePerson({ top: 'teal', bottom: 'jean', hair: 'hairDark', hairStyle: 'long', shoe: 'sneaker' }, { s: { pose: 'stand', smile: 1 }, t: { pose: 'talk', mouth: 1, smile: 1 } });
    for (const P of [hero, max, reg1, reg2]) { P.shadow.visible = false; g.add(P.root); }
    reg1.root.position.set(-1.38, 0, -1.9); reg2.root.position.set(-1.38, 0, -1.9);
    const phoneL = new THREE.PointLight('#8fc0ff', 1.0, 1.4, 2); g.add(phoneL);
    return { g, room, bar, facedown, drink, lampL, moonL, stageL, barL, hero, max, reg1, reg2, phoneL };
  });
  scene.add(new THREE.HemisphereLight('#7080b0', '#1c1418', 1.3));
  const fill = new THREE.PointLight('#c0c8e8', 3.0, 20, 1.2); fill.position.set(0, 2.3, 5); scene.add(fill);
  const _v = new THREE.Vector3(), alt = (t, r, k = 0) => Math.floor(t * r + k) % 2;

  function update(t, shot, cam, post, renderer) {
    const u = eio(seg(t, 0, T.end)); cam.position.set(0, 2.17, lerp(13.2, 12.9, u)); cam.lookAt(0, 2.17, -1); cam.fov = 24.0; cam.updateProjectionMatrix();
    const ph = phaseAt(t);
    floors.forEach((F, f) => {
      const up = f === 0, H = F.hero, M = F.max;
      const atBar = up ? t >= T.last : t >= T.bar;
      F.room.visible = !atBar; F.bar.visible = atBar;
      F.lampL.intensity = atBar ? 0 : 2.2; F.moonL.intensity = atBar ? 0 : .8; F.stageL.intensity = atBar ? 3.0 : 0; F.barL.intensity = atBar ? (up ? 2.6 : 1.6) : 0;
      for (const P of [M, F.reg1]) P.root.visible = atBar; F.reg2.root.visible = false;
      let hp = [.22, .02, -1.0], hf = t % 2.9 < .1 ? 'blink' : 'phone', hv = true, hflip = false;
      if (atBar) {
        F.reg1.frame(alt(t, 1.2) ? 't' : 's'); F.reg1.face(cam, false); F.reg2.frame(alt(t, 1.2, 1) ? 't' : 's'); F.reg2.face(cam, true);
        M.root.position.set(.9, .22, -1.5);
        let mf = alt(t, 4) ? 'g0' : 'g1';
        if (up) {   // the last song, his seat empty
          hv = false; F.drink.visible = false;
          if (t >= 8.2 && t < 11.0) mf = alt(t, 3) ? 'talk' : 'look';
          else if (t >= 11.1 && t < 13.9) mf = alt(t, 3) ? 'talk' : 'sad';
          else if (ph >= 5) mf = 'sad';
        } else {
          F.drink.visible = true; hp = [-.75, .02, -1.0];
          if (ph === 1) { hf = 'sit'; mf = alt(t, 2) ? 'look' : 'g0'; }
          else if (ph === 2) { hf = alt(t, 2.5) ? 'sclap' : 'sit'; }
          else if (ph === 3) { hf = 'listen'; mf = alt(t, 3) ? 'sing' : 'sing2'; }
          else if (ph === 4) { hf = alt(t, 2) ? 'sit' : 'listen'; mf = alt(t, 3) ? 'sing' : 'sing2'; }
          else { hp = [-.75, 0, -.95]; hf = alt(t, 3) ? 'clap' : 'stand'; mf = t >= 14.2 && t < 16.9 && alt(t, 3) ? 'talk' : 'look'; }
        }
        M.frame(mf); M.face(cam, true);
      } else if (up) {
        F.facedown.visible = false;
        if (ph >= 1) hp = [-.7, .02, -.95];
        if (ph === 2) hf = 'laugh'; else if (ph === 3) hf = 'tired';
      } else {   // downstairs, before the bar: lock, put it down, leave
        F.facedown.visible = t >= T.down;
        if (t >= T.down && t < T.out) hf = 'sit';
        else if (t >= T.out) { const k = seg(t, T.out, T.out + .8); hp = [lerp(.22, 1.8, k), 0, -.85]; hf = walkFrame(t); hv = k < 1; }
      }
      H.root.visible = hv; H.root.position.set(...hp); H.frame(hf); H.face(cam, hflip);
      const lit = hv && ['phone', 'blink', 'laugh', 'tired'].includes(hf);
      F.phoneL.intensity = lit ? 1.0 : 0; if (lit) F.phoneL.position.copy(H.local(25, 18)).add(_v.set(.2, .05, .2));
    });
    post.dof.focus = cam.position.distanceTo(_v.set(0, 2.1, -1.0)); post.dof.aper = 2; post.dof.maxCoc = 3;
    renderer.toneMappingExposure = 1.25; post.bloom.strength = .3; post.bloom.threshold = .88;
  }
  return { scene, update };
}
