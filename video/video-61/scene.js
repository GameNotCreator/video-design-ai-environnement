// "La rando avec papa": the cut-away house, two identical floors. First his bedroom: Saturday night downstairs he locks
// his phone and goes to sleep, upstairs he scrolls on the edge of his bed. Sunday 7 a.m. (daylight) his father comes in
// with his backpack; downstairs he gets up and they leave together; upstairs he stays on his bed and his father leaves
// alone. Then both floors are the summit (sky, far peaks, rocks, a cairn): upstairs his father alone photographs the
// view; downstairs they take a selfie together.
import * as THREE from 'three';
import { PX, ramp, hex, h2, fbm, texOf, glow, woodPlanks } from './px.js';
import { mat, mesh, box } from './kit.js';
import { makePerson, walkFrame, WALK } from './people.js';
import { T, phaseAt } from './story.js';
import { seg, eio, lerp } from '/core/lib.js';

const FY = [2.25, 0];   // floor heights: [upstairs, downstairs]
function wallTex(cols, s) { const P = new PX(64, 64), R = ramp(cols, .45); P.fill((x, y) => R(.5 + (fbm(x * .2, y * .2, s) - .5) * .25 + (h2(x, y, s) - .5) * .1, x, y)); return P.done(); }
function blanketTex() { const P = new PX(48, 30), R = ramp(['#1c2236', '#2a3350', '#3c4870', '#56658e'], .45); P.fill((x, y) => R(.5 + .2 * Math.sin(x * .5 + Math.sin(y * .3) * 2) + (h2(x, y, 4) - .5) * .2 + ((x + y) % 8 === 0 ? -.15 : 0), x, y)); return P.done(); }
function stoneTex(s = 3) { const P = new PX(64, 32), R = ramp(['#1a1816', '#2a2622', '#3a342e', '#4a433a'], .45); P.fill((x, y) => { const row = y >> 3, off = (row % 2) * 6, edge = (y % 8 === 0) || ((x + off) % 12 === 0); return R(edge ? .15 : .5 + (h2(x >> 2, y >> 2, s) - .5) * .4, x, y); }); return P.done(); }
function rockTex(s) { const P = new PX(64, 48), R = ramp(['#4a4640', '#625c54', '#7a746a', '#948c80'], .45); P.fill((x, y) => { const snow = fbm(x * .12, y * .12, s) > .62; return snow ? [226, 232, 240] : R(.5 + (fbm(x * .2, y * .2, s) - .5) * .5 + (h2(x, y, s) - .5) * .1, x, y); }); return P.done(); }
// the view from the summit: sky, a few clouds, far snowy peaks, a valley
function viewTex() {
  const P = new PX(96, 60);
  P.fill((x, y) => {
    const ridge = 34 + 9 * Math.abs(Math.sin(x * .09)) + 4 * Math.sin(x * .23 + 1), far = 40 + 6 * Math.abs(Math.sin(x * .05 + 2));
    if (y > ridge + 12) return [70 + y, 110 + y, 80];                                     // the green valley
    if (y > ridge) return y < ridge + 3 ? [236, 240, 246] : [120, 130, 150];               // peaks: snow caps, rock
    if (y > far) return [150, 166, 196];                                                   // farther range
    const cloud = fbm(x * .08, y * .2, 11) > .64 && y < 24;
    return cloud ? [246, 248, 252] : [96 + y * 2, 150 + y * 1.4, 220 + y * .4];
  });
  return P.done();
}

export function build() {
  const scene = new THREE.Scene(); scene.background = new THREE.Color('#070912');
  for (let i = 0; i < 40; i++) { const s = glow('#dfe8ff', .05 + h2(i, 3, 1) * .05, 1.2); s.position.set(-6 + h2(i, 1, 1) * 12, -1 + h2(i, 2, 1) * 8, -6); scene.add(s); }
  const stone = mat(stoneTex()); const found = box(3.6, 1.8, 2.6, stone); found.position.set(0, -2.05, -1.1); scene.add(found);
  const slabM = new THREE.MeshStandardMaterial({ color: '#241c18', roughness: .9 }), trimM = new THREE.MeshBasicMaterial({ color: '#d8c28e' });
  for (const y of [-.25, 2.0, 4.25]) { const s = box(3.5, .25, 2.5, slabM); s.position.set(0, y, -1.1); scene.add(s); const tr = box(3.5, .025, .02, trimM); tr.position.set(0, y + .11, .16); scene.add(tr); }
  const view = new THREE.MeshBasicMaterial({ map: texOf(viewTex()) });
  const floors = FY.map((y0, f) => {
    const g = new THREE.Group(); g.position.y = y0; scene.add(g);
    const woodM = mat(woodPlanks(48, 48, { pw: 48, len: 96, seed: 6 + f, nails: false, cols: ['#1e140e', '#33231a', '#4a3424', '#5e4430'] }));
    const frM = new THREE.MeshStandardMaterial({ color: '#2a2018', roughness: .9 });
    // —— his bedroom ——
    const room = new THREE.Group(); g.add(room);
    const wood = mesh(new THREE.BoxGeometry(3.2, .02, 2.25).translate(0, .01, -1.1), mat(woodPlanks(96, 64, { pw: 6, len: 48, seed: 3 + f, cols: ['#1a120e', '#2c1e16', '#43301f', '#5a4128', '#6e5032'] }))); room.add(wood);
    const wM = mat(wallTex(['#1c2030', '#262c40', '#323a52', '#3e4862'], 2 + f));
    const back = box(3.2, 2.0, .1, wM); back.position.set(0, 0, -2.25); room.add(back);
    for (const x of [-1.65, 1.65]) { const sw = box(.1, 2.0, 2.4, wM); sw.position.set(x, 0, -1.1); room.add(sw); }
    const bf = box(.95, .3, 1.9, woodM); bf.position.set(-1.05, 0, -1.2); room.add(bf);
    const mt = box(.92, .14, 1.86, mat(blanketTex())); mt.position.set(-1.05, .3, -1.2); room.add(mt);
    const pil = box(.7, .1, .35, new THREE.MeshStandardMaterial({ color: '#b8b4c4', roughness: 1 })); pil.position.set(-1.05, .44, -1.95); room.add(pil);
    const lump = new THREE.Group(); lump.add(new THREE.Mesh(new THREE.CapsuleGeometry(.2, 1.0, 4, 8).rotateX(Math.PI / 2), mat(blanketTex()))); lump.children[0].position.set(0, .56, -1.0);
    const hair = new THREE.Mesh(new THREE.SphereGeometry(.12, 10, 8), new THREE.MeshStandardMaterial({ color: '#1f1619', roughness: .9 })); hair.position.set(0, .58, -1.85); lump.add(hair); lump.position.x = -1.05; lump.visible = false; room.add(lump);
    const win = new THREE.Mesh(new THREE.PlaneGeometry(.8, .6), new THREE.MeshBasicMaterial({ color: '#0a1028' })); win.position.set(-.1, 1.32, -2.19); room.add(win);
    for (const [w, h, x, y] of [[.88, .05, -.1, 1.63], [.88, .05, -.1, 1.02], [.05, .66, -.52, 1.32], [.05, .66, .32, 1.32], [.03, .6, -.1, 1.32]]) { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, .05), frM); b.position.set(x, y, -2.18); room.add(b); }
    const moon = glow('#c8d8ff', .25, 1.0); moon.position.set(.1, 1.5, -2.18); room.add(moon);
    // a photo of a mountain above the desk, the desk, the lamp, the hiking boots by the door
    const mp = new THREE.Mesh(new THREE.PlaneGeometry(.3, .2), view); mp.position.set(.95, 1.45, -2.19); room.add(mp);
    const desk = box(1.05, .05, .62, woodM); desk.position.set(1.05, .72, -1.05); room.add(desk);
    for (const [x, z] of [[.6, -1.3], [1.5, -1.3], [.6, -.8], [1.5, -.8]]) { const l = box(.05, .72, .05, woodM); l.position.set(x, 0, z); room.add(l); }
    const lampB = box(.06, .32, .06, new THREE.MeshStandardMaterial({ color: '#202028' })); lampB.position.set(1.42, .745, -1.25); room.add(lampB);
    const lampG = glow('#ffc070', .3, 1.0); lampG.position.set(1.36, 1.1, -1.2); room.add(lampG);
    const facedown = box(.08, .015, .15, new THREE.MeshStandardMaterial({ color: '#16161c', roughness: .4 })); facedown.position.set(.75, .745, -.95); facedown.visible = false; room.add(facedown);
    const boots = new THREE.Group(); for (const dx of [0, .1]) { const b = box(.08, .08, .16, new THREE.MeshStandardMaterial({ color: '#5a3a24', roughness: .8 })); b.position.set(dx, 0, 0); boots.add(b); } boots.position.set(.3, .02, -.5); room.add(boots);
    const lampL = new THREE.PointLight('#ffcf90', 2.2, 2.6, 1.5); lampL.position.set(1.2, 1.2, -.9); g.add(lampL);
    const moonL = new THREE.PointLight('#8aa0e0', .8, 3, 1.5); moonL.position.set(-.1, 1.3, -1.6); g.add(moonL);
    const dayL = new THREE.PointLight('#fff2dc', 0, 3.2, 1.3); dayL.position.set(-.1, 1.4, -.5); g.add(dayL);
    // —— the summit ——
    const top = new THREE.Group(); top.visible = false; g.add(top);
    const vb = new THREE.Mesh(new THREE.PlaneGeometry(3.3, 2.0), view); vb.position.set(0, 1.0, -2.22); top.add(vb);
    for (const x of [-1.62, 1.62]) { const sv = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 2.0), new THREE.MeshBasicMaterial({ color: '#a8c8ea' })); sv.position.set(x, 1.0, -1.1); sv.rotation.y = x < 0 ? Math.PI / 2 : -Math.PI / 2; top.add(sv); }
    const rockM = mat(rockTex(4 + f));
    const ground = box(3.2, .06, 2.25, rockM); ground.position.set(0, -.04, -1.1); top.add(ground);
    for (const [x, z, w, h] of [[-1.25, -1.9, .5, .3], [-.7, -2.0, .3, .18], [1.3, -1.85, .45, .26], [1.0, -.4, .3, .12], [-1.3, -.5, .35, .15]]) { const r = box(w, h, w * .8, rockM); r.position.set(x, 0, z); top.add(r); }
    const cairn = new THREE.Group(); [[.34, .14], [.26, .12], [.18, .1]].reduce((y, [w, h]) => { const c = box(w, h, w, rockM); c.position.y = y; cairn.add(c); return y + h; }, 0);
    const cross = box(.03, .4, .03, woodM); cross.position.y = .36; cairn.add(cross); const arm = box(.18, .03, .03, woodM); arm.position.y = .64; cairn.add(arm);
    cairn.position.set(1.05, 0, -1.55); top.add(cairn);
    const sunL = new THREE.PointLight('#fff4e0', 3.2, 4, 1.2); sunL.position.set(0, 1.6, -.4); g.add(sunL);
    const flash = new THREE.PointLight('#ffffff', 0, 2.0, 1.5); g.add(flash);
    // —— him, his father (with a backpack) ——
    const hero = makePerson({ top: 'red', bottom: 'grey', hair: 'hairDark', shoe: 'sneaker' }, {
      phone: { pose: 'phone' }, blink: { pose: 'phone', blink: 1 }, ptalk: { pose: 'phone', mouth: 1 }, laugh: { pose: 'sitlaugh' },
      sit: { pose: 'sit', smile: 1 }, stand: { pose: 'stand', smile: 1 }, talk: { pose: 'talk', mouth: 1, smile: 1 }, wave: { pose: 'wave', smile: 1 }, ...WALK,
    });
    const dad = makePerson({ top: 'navy', bottom: 'grey', hair: 'hairGrey', beard: 1, glasses: 1, shoe: 'shoe' }, {
      stand: { pose: 'stand', smile: 1 }, talk: { pose: 'talk', mouth: 1, smile: 1 }, sad: { pose: 'stand', blink: 1 }, photo: { pose: 'standphone', smile: 1 },
      photoSad: { pose: 'standphone' }, cheese: { pose: 'standphone', mouth: 1, smile: 1 }, ...WALK,
    });
    for (const P of [hero, dad]) { P.shadow.visible = false; g.add(P.root); }
    const packM = new THREE.MeshStandardMaterial({ color: '#4a5a3a', roughness: .8 });
    const packs = [box(.18, .26, .1, packM), box(.16, .24, .1, packM)]; for (const p of packs) { p.visible = false; g.add(p); }
    const phoneL = new THREE.PointLight('#8fc0ff', 1.0, 1.4, 2); g.add(phoneL);
    return { g, room, top, lump, win, moon, facedown, boots, lampL, lampG, moonL, dayL, sunL, flash, hero, dad, packs, phoneL };
  });
  scene.add(new THREE.HemisphereLight('#7080b0', '#1c1418', 1.3));
  const fill = new THREE.PointLight('#c0c8e8', 3.0, 20, 1.2); fill.position.set(0, 2.3, 5); scene.add(fill);
  const _v = new THREE.Vector3(), alt = (t, r, k = 0) => Math.floor(t * r + k) % 2;
  const pulse = (t, at) => t >= at && t < at + .35 ? 3 * (1 - (t - at) / .35) : 0;

  function update(t, shot, cam, post, renderer) {
    const u = eio(seg(t, 0, T.end)); cam.position.set(0, 2.17, lerp(13.2, 12.9, u)); cam.lookAt(0, 2.17, -1); cam.fov = 24.0; cam.updateProjectionMatrix();
    const ph = phaseAt(t), atTop = t >= T.summit, day = ph >= 1;
    floors.forEach((F, f) => {
      const up = f === 0, H = F.hero, D = F.dad;
      F.room.visible = !atTop; F.top.visible = atTop;
      F.win.material.color.set(day ? '#9cc4ea' : '#0a1028'); F.moon.visible = !day;
      F.lampL.intensity = atTop || day ? 0 : 2.2; F.lampG.visible = !day; F.moonL.intensity = day || atTop ? 0 : .8; F.dayL.intensity = day && !atTop ? 3.2 : 0; F.sunL.intensity = atTop ? 3.2 : 0;
      F.lump.visible = false; F.facedown.visible = false; F.boots.visible = !atTop;
      let hp = [-.7, .02, -.95], hf = t % 2.9 < .1 ? 'blink' : 'phone', hv = true, hflip = false;
      let dp = [1.2, 0, -.9], df = 'stand', dv = false, dflip = true, heroPack = false, dadPack = false;
      F.flash.intensity = 0;
      if (!atTop) {
        if (up) {
          if (ph >= 1) {   // his father at the door; "Go without me…"; he leaves alone
            dv = true; dadPack = true;
            const kin = seg(t, T.dadIn, T.dadIn + .6); dp = [lerp(1.9, 1.2, kin), 0, -.9]; df = kin < 1 ? walkFrame(t) : (t >= 3.3 && t < 5.9 && alt(t, 3) ? 'talk' : 'stand');
            if (t >= 6.0) df = 'sad';
            if (t >= 6.0 && t < 8.6 && alt(t, 3)) hf = 'ptalk';
            const ko = seg(t, T.dadOut, T.dadOut + .9); if (ko > 0) { dp = [lerp(1.2, 1.9, ko), 0, -.9]; df = walkFrame(t); dflip = false; dv = ko < 1; }
          }
        } else {
          if (ph === 0) {
            F.facedown.visible = t >= T.down;
            if (t >= T.down && t < T.bed) hf = 'sit';
            else if (t >= T.bed) { hv = false; F.lump.visible = true; }
          } else {   // Sunday morning: up, the backpack, they leave together
            dv = true; dadPack = true;
            const kin = seg(t, T.dadIn, T.dadIn + .6); dp = [lerp(1.9, 1.2, kin), 0, -.9]; df = kin < 1 ? walkFrame(t) : (t >= 3.3 && t < 5.9 && alt(t, 3) ? 'talk' : 'stand');
            if (t < T.up) { hv = false; F.lump.visible = true; }
            else { hp = [.4, 0, -.95]; hf = t < T.pack ? 'stand' : (alt(t, 2.5) ? 'talk' : 'stand'); heroPack = t >= T.pack; }
            const ko = seg(t, T.out, T.out + 1.0);
            if (ko > 0) { dp = [lerp(1.2, 1.95, ko), 0, -.9]; df = walkFrame(t); dflip = false; dv = ko < 1; hp = [lerp(.4, 1.95, ko), 0, -.95]; hf = walkFrame(t + .2); hv = ko < 1; }
          }
        }
      } else {
        // the summit
        dv = true; dadPack = true; dflip = false;
        const kin = seg(t, T.summit, T.summit + 1.0);
        if (up) {
          hv = false; dp = [lerp(-1.9, -.05, kin), 0, -1.2]; df = kin < 1 ? walkFrame(t) : 'sad';
          if (kin >= 1) { if (t >= T.photo - .6 && t < T.photo + 1.2) df = 'photoSad'; else if (t >= 9.2 && t < 12.0 && alt(t, 3)) df = 'stand'; }
          F.flash.intensity = pulse(t, T.photo); F.flash.position.set(dp[0] + .25, 1.0, dp[2] + .3);
        } else {
          heroPack = true;
          dp = [lerp(-1.9, -.38, kin), 0, -1.2]; hp = [lerp(-1.5, .3, kin), 0, -1.15];
          df = kin < 1 ? walkFrame(t) : 'stand'; hf = kin < 1 ? walkFrame(t + .2) : (alt(t, 2) ? 'wave' : 'talk');
          if (t >= T.selfie) { df = t >= 14.2 && t < 16.9 && alt(t, 3) ? 'cheese' : 'photo'; hf = 'stand'; hp = [.2, 0, -1.15]; }
          F.flash.intensity = pulse(t, T.verdict); F.flash.position.set(dp[0] + .25, 1.0, dp[2] + .3);
        }
      }
      H.root.visible = hv; H.root.position.set(...hp); H.frame(hf); H.face(cam, hflip);
      D.root.visible = dv; D.root.position.set(...dp); D.frame(df); D.face(cam, dflip);
      // backpacks: on their backs (behind the shoulder, opposite to where they face)
      F.packs[0].visible = dv && dadPack; F.packs[0].position.set(dp[0] + (dflip ? .21 : -.21), .72, dp[2] - .1);
      F.packs[1].visible = hv && heroPack; F.packs[1].position.set(hp[0] - .21, .7, hp[2] - .1);
      const lit = hv && ['phone', 'blink', 'ptalk', 'laugh'].includes(hf);
      F.phoneL.intensity = lit ? 1.0 : 0; if (lit) F.phoneL.position.copy(H.local(25, 18)).add(_v.set(.2, .05, .2));
    });
    post.dof.focus = cam.position.distanceTo(_v.set(0, 2.1, -1.0)); post.dof.aper = 2; post.dof.maxCoc = 3;
    renderer.toneMappingExposure = 1.25; post.bloom.strength = .3; post.bloom.threshold = .88;
  }
  return { scene, update };
}
