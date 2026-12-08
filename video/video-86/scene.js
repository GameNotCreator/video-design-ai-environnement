// "Le chat de la coloc": the cut-away building, two identical floors, the living room of their flat. The sofa in the
// middle, a side table and a lamp on the left with the cat's basket in front, the window above the sofa, the front door
// at the back right (the warm hallway behind it), the cat's bowl on the rug, front right.
// Phase 0, the evening she leaves: Chloé by the door with her suitcase, Moka at her feet; upstairs he scrolls, downstairs
// he puts his phone face down on the side table. She leaves. Day 1: upstairs Moka sits at his feet and looks up at him;
// downstairs he kneels on the rug with a feather on a stick, Moka plays. Day 2: upstairs the bowl is empty, Moka sits by
// it and meows; downstairs he kneels by the bowl and fills it, Moka eats. Day 3: upstairs Moka walks off to sleep alone
// in its basket, its back to him; downstairs Moka sleeps on his lap. Her return: the door opens, she comes in with a cake
// box; upstairs she looks at the empty bowl; downstairs she puts the cake next to him.
import * as THREE from 'three';
import { PX, ramp, h2, fbm, texOf, glow, woodPlanks } from './px.js';
import { mat, mesh, box } from './kit.js';
import { makePerson, walkFrame, WALK } from './people.js';
import { makeCat } from './cat.js';
import { T, phaseAt } from './story.js';
import { seg, ss, eio, lerp } from '/core/lib.js';

const FY = [2.25, 0];   // floor heights: [upstairs, downstairs]
function stoneTex() { const P = new PX(64, 32), R = ramp(['#1a1816', '#2a2622', '#3a342e', '#4a433a'], .45); P.fill((x, y) => { const row = y >> 3, off = (row % 2) * 6, edge = (y % 8 === 0) || ((x + off) % 12 === 0); return R(edge ? .15 : .5 + (h2(x >> 2, y >> 2, 3) - .5) * .4, x, y); }); return P.done(); }
function wallpaperTex(s) { const P = new PX(64, 64), R = ramp(['#3a3a4a', '#464658', '#545468', '#626278'], .45); P.fill((x, y) => { const f = ((x + 8) % 16 < 2 && (y + (x >> 4) * 8) % 16 < 2); return f ? [150, 140, 120] : R(.55 + (fbm(x * .2, y * .2, s) - .5) * .15 + (h2(x, y, s) - .5) * .08, x, y); }); return P.done(); }
function rugTex() { const P = new PX(48, 28), R = ramp(['#4a3a30', '#6a5040', '#8a6a50', '#a88664'], .45); P.fill((x, y) => { const b = x < 2 || x > 45 || y < 2 || y > 25, d = (x + y) % 6 === 0 || (x - y + 60) % 6 === 0; return R(b ? .2 : d ? .75 : .5, x, y); }); return P.done(); }
function sofaTex() { const P = new PX(32, 16), R = ramp(['#24303a', '#33424e', '#445664', '#566a78'], .45); P.fill((x, y) => R(.5 + (h2(x, y, 5) - .5) * .25 - (x % 8 === 0 ? .2 : 0), x, y)); return P.done(); }
// the evening sky through the window: deep blue, the roofs across the street, a few lit windows
function duskTex() { const P = new PX(24, 18); P.fill((x, y) => { const k = y / 18; let c = [34 + k * 20, 44 + k * 22, 90 + k * 10];
  const roof = 11 - Math.round(h2(x >> 2, 1, 5) * 4); if (y > roof) c = [16, 18, 30]; if (y > roof + 2 && h2(x >> 1, y >> 1, 7) > .8) c = [220, 180, 110]; return c; }); return P.done(); }
const rbox = (w, h, d, m) => { const g = new THREE.BoxGeometry(w, h, d); g.translate(0, h / 2, 0); const me = new THREE.Mesh(g, m); me.castShadow = me.receiveShadow = true; return me; };
const std = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: .85, ...o });
const at = (o, x, y, z) => { o.position.set(x, y, z); return o; };

// him on the sofa, kneeling with the feather, kneeling by the bowl; Moka; Chloé; the bowl, the basket, the door
const SOFA = [-.2, 0, -1.5], KNEEL = [-.05, .02, -.95], KNEEL2 = [.2, .02, -.95], LAP = [-.06, .36, -1.36];
const CAT0 = [.6, 0, -1.05], CATLEG = [.25, 0, -1.12], CATPLAY = [.45, 0, -.95], CATBOWL = [.85, 0, -.95], BASKET = [-1.05, .1, -.95];
const HER0 = [.92, 0, -1.55], DOOR = [1.22, -2.02], BOWLP = [.55, -.9], GIFT = [.36, .44, -1.55];

export function build() {
  const scene = new THREE.Scene(); scene.background = new THREE.Color('#070912');
  for (let i = 0; i < 40; i++) { const s = glow('#dfe8ff', .05 + h2(i, 3, 1) * .05, 1.2); s.position.set(-6 + h2(i, 1, 1) * 12, -1 + h2(i, 2, 1) * 8, -6); scene.add(s); }
  const found = box(3.6, 1.8, 2.6, mat(stoneTex())); found.position.set(0, -2.05, -1.1); scene.add(found);
  const slabM = std('#241c18', { roughness: .9 }), trimM = new THREE.MeshBasicMaterial({ color: '#d8c28e' });
  for (const y of [-.25, 2.0, 4.25]) { const s = box(3.5, .25, 2.5, slabM); s.position.set(0, y, -1.1); scene.add(s); const tr = box(3.5, .025, .02, trimM); tr.position.set(0, y + .11, .16); scene.add(tr); }
  const rugT = texOf(rugTex()), sofaM = mat(sofaTex()), duskT = texOf(duskTex());
  const floors = FY.map((y0, f) => {
    const g = new THREE.Group(); g.position.y = y0; scene.add(g);
    g.add(mesh(new THREE.BoxGeometry(3.2, .02, 2.25).translate(0, .01, -1.1), mat(woodPlanks(96, 64, { pw: 6, len: 48, seed: 3 + f, cols: ['#1a120e', '#2c1e16', '#43301f', '#5a4128', '#6e5032'] }))));
    const wM = mat(wallpaperTex(2 + f));
    g.add(at(box(3.2, 2.0, .1, wM), 0, 0, -2.25)); for (const x of [-1.65, 1.65]) g.add(at(box(.1, 2.0, 2.4, wM), x, 0, -1.1));
    // the window above the sofa
    g.add(at(new THREE.Mesh(new THREE.PlaneGeometry(.7, .5), new THREE.MeshBasicMaterial({ map: duskT })), -.2, 1.42, -2.19));
    const frM = std('#2a2018', { roughness: .9 });
    for (const [w, h, x, y] of [[.78, .05, -.2, 1.68], [.78, .05, -.2, 1.16], [.05, .55, -.57, 1.42], [.05, .55, .17, 1.42], [.03, .5, -.2, 1.42]]) g.add(at(new THREE.Mesh(new THREE.BoxGeometry(w, h, .05), frM), x, y, -2.18));
    const rug = new THREE.Mesh(new THREE.PlaneGeometry(1.7, .9), std('#ffffff', { map: rugT, roughness: 1 })); rug.rotation.x = -Math.PI / 2; g.add(at(rug, .1, .025, -.95));
    // the sofa
    g.add(at(box(1.3, .38, .55, sofaM), -.1, 0, -1.55)); g.add(at(box(1.24, .06, .5, sofaM), -.1, .38, -1.52)); g.add(at(box(1.3, .5, .14, sofaM), -.1, .38, -1.8));
    for (const x of [-.71, .51]) g.add(at(box(.12, .22, .55, sofaM), x, .38, -1.55));
    // the side table, the lamp, his phone face down
    const woodM = mat(woodPlanks(48, 48, { pw: 48, len: 96, seed: 6 + f, nails: false, cols: ['#1e140e', '#33231a', '#4a3424', '#5e4430'] }));
    g.add(at(box(.32, .46, .32, woodM), -1.05, 0, -1.55)); g.add(at(box(.05, .3, .05, std('#202028')), -1.1, .46, -1.6));
    g.add(at(new THREE.Mesh(new THREE.CylinderGeometry(.08, .13, .14, 12), std('#d8c8a0', { roughness: .8, emissive: '#5a4020' })), -1.1, .82, -1.6));
    g.add(at(glow('#ffc070', .34, 1.0), -1.1, .8, -1.55));
    const facedown = at(box(.08, .015, .15, std('#16161c', { roughness: .4 })), -.98, .465, -1.48); facedown.visible = false; g.add(facedown);
    // the cat's basket, front left
    g.add(at(new THREE.Mesh(new THREE.CylinderGeometry(.24, .2, .1, 16), std('#8a6a40', { roughness: .9 })), BASKET[0], .05, BASKET[2]));
    g.add(at(new THREE.Mesh(new THREE.CylinderGeometry(.2, .2, .02, 16), std('#b8a8c0', { roughness: 1 })), BASKET[0], .1, BASKET[2]));
    // the bowl on the rug and the kibble in it
    g.add(at(new THREE.Mesh(new THREE.CylinderGeometry(.09, .07, .05, 16), std('#c8d0d8', { roughness: .4, metalness: .3 })), BOWLP[0], .05, BOWLP[1]));
    const kib = at(new THREE.Mesh(new THREE.CylinderGeometry(.075, .075, .02, 16), std('#7a4a24', { roughness: 1 })), BOWLP[0], .07, BOWLP[1]); g.add(kib);
    // the front door at the back right: the frame, the leaf, the warm hallway behind
    for (const [bw, bh, dx, dy] of [[.05, 1.32, -.33, 0], [.05, 1.32, .33, 0], [.71, .05, 0, 1.32]]) g.add(at(rbox(bw, bh, .05, std('#3a2a1e')), DOOR[0] + dx, dy, -2.18));
    const hallP = new THREE.Mesh(new THREE.PlaneGeometry(.6, 1.3), new THREE.MeshBasicMaterial({ color: '#c89a5a' })); g.add(at(hallP, DOOR[0], .65, -2.195));
    const leaf = new THREE.Group(); g.add(at(leaf, DOOR[0] + .3, 0, -2.17)); leaf.add(at(rbox(.6, 1.3, .035, std('#5a4030', { roughness: .7 })), -.3, 0, 0)); leaf.add(at(rbox(.03, .03, .05, std('#c8b070', { metalness: .5 })), -.54, .62, .03));
    const hallL = new THREE.PointLight('#ffd0a0', .9, 2.0, 1.5); g.add(at(hallL, DOOR[0], 1.0, -1.85));
    // her suitcase, the feather on a stick, the cake box
    const suit = new THREE.Group(); suit.add(rbox(.24, .34, .13, std('#2e5e44', { roughness: .6 }))); suit.add(at(rbox(.1, .03, .02, std('#1a1a1e')), 0, .34, 0)); g.add(suit);
    const stick = new THREE.Mesh(new THREE.BoxGeometry(1, .012, .012), std('#c8b070')); g.add(stick);
    const feather = new THREE.Group(); feather.add(new THREE.Mesh(new THREE.BoxGeometry(.035, .09, .01), std('#3e8494', { roughness: .9 }))); feather.add(at(new THREE.Mesh(new THREE.BoxGeometry(.02, .035, .012), std('#ece8dc')), 0, -.055, 0)); g.add(feather);
    const bag = new THREE.Group(); bag.add(rbox(.075, .11, .045, std('#b08850', { roughness: .85 }))); bag.add(at(rbox(.077, .03, .047, std('#e8dcc0', { roughness: .8 })), 0, .04, 0)); g.add(bag);
    const drops = []; for (let i = 0; i < 4; i++) { const d = new THREE.Mesh(new THREE.BoxGeometry(.014, .014, .014), std('#7a4a26')); g.add(d); drops.push(d); }
    const cake = new THREE.Group(); cake.add(rbox(.17, .1, .15, std('#f0e4d8', { roughness: .7 }))); cake.add(at(rbox(.175, .012, .02, std('#c8a860')), 0, .045, 0)); cake.add(at(rbox(.02, .012, .155, std('#c8a860')), 0, .1, 0)); g.add(cake);
    // the light in front of the characters so the sprites are lit
    const lightF = new THREE.PointLight('#ffd8a0', 2.6, 3.4, 1.3); g.add(at(lightF, -.3, 1.35, -.55));
    const sideL = new THREE.PointLight('#ffeedc', 1.0, 1.8, 1.5); g.add(at(sideL, .9, 1.2, -.6));   // her, and the bowl
    // —— him, Chloé, Moka ——
    const hero = makePerson({ top: 'red', bottom: 'grey', hair: 'hairDark', shoe: 'sneaker', buds: f === 0 }, {
      phone: { pose: 'phone' }, blink: { pose: 'phone', blink: 1 }, sit: { pose: 'sit' }, ssmile: { pose: 'sit', smile: 1 }, sblink: { pose: 'sit', blink: 1 },
      stalk: { pose: 'sittalk', mouth: 1, smile: 1 }, pet: { pose: 'sit', smile: 1, blink: 1 },
      kneel: { pose: 'kneel', smile: 1, nocandle: 1 }, kneel2: { pose: 'kneel', smile: 1, mouth: 1, nocandle: 1 }, kopen: { pose: 'kneel', open: 1, smile: 1 },
    });
    const her = makePerson({ top: 'teal', bottom: 'jean', hair: 'hairBlond', hairStyle: 'long', shoe: 'sneaker' }, {
      stand: { pose: 'stand' }, sbl: { pose: 'stand', blink: 1 }, ssmile: { pose: 'stand', smile: 1 }, talk: { pose: 'talk', mouth: 1, smile: 1 }, talk0: { pose: 'talk', smile: 1 },
      ask: { pose: 'talk', mouth: 1 }, wave: { pose: 'wave', smile: 1 }, ...WALK,
    });
    const cat = makeCat({
      sit: { pose: 'sit', look: 1 }, sit0: { pose: 'sit' }, sad: { pose: 'sit', sad: 1 }, stand: { pose: 'stand' },
      play: { pose: 'play' }, lie: { pose: 'lie' }, w0: { pose: 'walk', step: 0 }, w1: { pose: 'walk', step: 1 }, w2: { pose: 'walk', step: 2 }, w3: { pose: 'walk', step: 3 },
    });
    for (const P of [hero, her, cat]) { P.shadow.visible = false; g.add(P.root); }
    const phoneL = new THREE.PointLight('#8fc0ff', 1.0, 1.4, 2); g.add(phoneL);
    return { g, facedown, kib, leaf, hallP, hallL, suit, stick, feather, bag, drops, cake, hero, her, cat, phoneL };
  });
  scene.add(new THREE.HemisphereLight('#7080b0', '#1c1418', 1.3));
  const fill = new THREE.PointLight('#c0c8e8', 3.0, 20, 1.2); fill.position.set(0, 2.3, 5); scene.add(fill);
  const _v = new THREE.Vector3(), alt = (t, r, k = 0) => Math.floor(t * r + k) % 2, cwalk = t => 'w' + (Math.floor(t * 8) % 4);
  const path = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)];

  function update(t, shot, cam, post, renderer) {
    const u = eio(seg(t, 0, T.end)); cam.position.set(0, 2.17, lerp(13.2, 12.9, u)); cam.lookAt(0, 2.17, -1); cam.fov = 24.0; cam.updateProjectionMatrix();
    const ph = phaseAt(t);
    floors.forEach((F, f) => {
      const up = f === 0, H = F.hero, S = F.her, C = F.cat;
      let hp = SOFA, hf = t % 2.9 < .1 ? 'blink' : 'phone', hflip = false;
      let sp = HER0, sf = 'ssmile', sflip = true, sv = true;
      let cp = CAT0, cf = 'sit', cflip = true, cs = .85;
      let full = true, feather = false, cakeAt = null, suitAt = null;
      if (ph === 0) {
        // the evening she leaves: her question, his answer, she waves and goes
        if (t < 1.2) sf = alt(t, 4) ? 'ask' : 'ssmile';
        else sf = t % 2.3 < .1 ? 'sbl' : 'ssmile';
        if (up) { if (t >= T.rep + .7) sf = 'stand'; }
        else {
          hf = t < T.lock ? 'phone' : t < T.rep ? (t % 2.6 < .1 ? 'sblink' : 'ssmile') : t < T.rep + 1.0 ? (alt(t, 4) ? 'stalk' : 'ssmile') : 'ssmile';
          if (t >= T.wave && t < T.leave) sf = 'wave';
        }
        if (t >= T.leave) { const k = seg(t, T.leave, T.gone); sp = path(HER0, [DOOR[0], 0, DOOR[1]], k); sf = walkFrame(t); sflip = false; sv = k < 1; }
        suitAt = [sp[0] + (sflip ? .26 : -.26), 0, sp[2] + .04];
        if (t >= T.leave) cflip = false;   // the cat watches her go
      } else if (ph <= 3) {
        sv = false;
        if (up) {
          if (ph === 1) { cp = CATLEG; cf = t % 2.2 < .12 ? 'sit0' : 'sit'; }   // it waits at his feet, looking up
          if (ph === 2) { full = false; cp = CATBOWL; cf = t >= T.meow && t < T.meowEnd && alt(t, 2.5) ? 'sad' : 'sit'; }
          if (ph === 3) {
            full = false; const k = seg(t, T.away, T.away + .9);
            if (t < T.away) { cp = CATBOWL; cf = 'sad'; }
            else if (k < 1) { cp = path(CATBOWL, [BASKET[0], 0, BASKET[2]], k); cf = cwalk(t); cflip = true; }
            else { cp = BASKET; cf = 'lie'; cflip = true; }
          }
        } else {
          if (ph === 1) {   // the feather on a stick, Moka chasing it
            hp = KNEEL; hf = alt(t, 2.5) ? 'kneel2' : 'kneel'; cp = CATPLAY; cf = alt(t, 3) ? 'play' : 'stand'; feather = true;
          }
          if (ph === 2) {   // the bowl: empty, he fills it, Moka eats
            hp = KNEEL2; hf = t < T.fill + .6 ? 'kneel' : (alt(t, 2.5) ? 'kopen' : 'kneel2'); full = t >= T.fill + .3; cp = CATBOWL; cf = t < T.fill + .3 ? 'sit' : 'stand';
          }
          if (ph === 3) { cp = LAP; cf = 'lie'; cflip = false; cs = .7; hf = alt(t, 1.5) ? 'pet' : 'ssmile'; }
        }
      } else {
        // her return: the door opens, she comes in with the cake
        full = !up; sp = t < T.inside ? path([DOOR[0], 0, DOOR[1]], HER0, seg(t, T.ret, T.inside)) : HER0;
        sf = t < T.inside ? walkFrame(t) : (t >= T.say && t < T.say + 1.6 ? (alt(t, 4) ? (up ? 'ask' : 'talk') : (up ? 'stand' : 'talk0')) : (up ? 'stand' : 'ssmile'));
        sflip = true; sv = t >= T.ret - .05;
        suitAt = [sp[0] + .26, 0, sp[2] + .04];
        if (up) { cp = BASKET; cf = 'lie'; cflip = true; }
        else { cp = LAP; cf = 'lie'; cflip = false; cs = .7; hf = t >= T.give + .3 ? (t < T.give + 1.4 && alt(t, 4) ? 'stalk' : 'ssmile') : (alt(t, 1.5) ? 'pet' : 'ssmile'); }
        // the cake: in her hands; downstairs she puts it next to him
        const hand = [sp[0] - .2, .62, sp[2] + .08];
        cakeAt = !up && t >= T.give ? path(hand, GIFT, ss(seg(t, T.give, T.give + .45))) : hand;
      }
      H.root.position.set(...hp); H.frame(hf); H.face(cam, hflip);
      S.root.visible = sv; S.root.position.set(...sp); S.frame(sf); S.face(cam, sflip);
      C.root.position.set(...cp); C.root.scale.setScalar(cs); C.frame(cf); C.face(cam, cflip);
      F.facedown.visible = !up && t >= T.down;
      F.kib.visible = full;
      F.suit.visible = !!suitAt && sv; if (suitAt) F.suit.position.set(...suitAt);
      F.cake.visible = !!cakeAt && (sv || t >= T.give); if (cakeAt) F.cake.position.set(...cakeAt);
      // the feather on its stick, bobbing in front of Moka
      F.stick.visible = F.feather.visible = feather;
      if (feather) {
        const hnd = H.local(29, 23), hx = hnd.x, hy = hnd.y;
        const b = Math.abs(Math.sin((t - T.next) * 5.2)), fx = .3 + .04 * Math.sin((t - T.next) * 2.6), fy = .16 + .16 * b;
        F.feather.position.set(fx, fy, -.9); F.feather.rotation.z = .4 * Math.sin((t - T.next) * 5.2);
        F.stick.position.set((hx + fx) / 2, (hy + fy + .05) / 2, -.91); F.stick.scale.x = Math.hypot(fx - hx, fy + .05 - hy); F.stick.rotation.z = Math.atan2(fy + .05 - hy, fx - hx);
      }
      // the kibble bag in his hand, tipped over the bowl, a few pieces falling
      const pour = !up && ph === 2 && t < T.fill + .6;
      F.bag.visible = pour;
      if (pour) { const hb = H.local(30, 21); F.bag.position.set(hb.x, hb.y, -.92); F.bag.rotation.z = -1.1 * ss(seg(t, T.fill - .25, T.fill)); }
      F.drops.forEach((d, i) => {
        const k = seg(t, T.fill + i * .08, T.fill + i * .08 + .3); d.visible = pour && k > 0 && k < 1;
        if (d.visible) { const hb = H.local(31, 22); d.position.set(lerp(hb.x + .03, BOWLP[0] + (i - 1.5) * .015, k), lerp(hb.y - .04, .06, k * k), BOWLP[1]); }
      });
      // the door: open while she goes out and while she comes back in
      const op = Math.max(t >= T.leave - .2 && t < T.shut + .2 ? 1 - ss(seg(t, T.shut - .15, T.shut + .15)) : 0, t >= T.open && t < T.closed + .2 ? Math.min(ss(seg(t, T.open, T.open + .2)), 1 - ss(seg(t, T.closed - .2, T.closed))) : 0);
      F.leaf.rotation.y = .95 * op; F.hallP.visible = op > .05; F.hallL.intensity = .9 * op;
      const lit = ['phone', 'blink'].includes(hf);
      F.phoneL.intensity = lit ? 1.0 : 0; if (lit) F.phoneL.position.copy(H.local(25, 18)).add(_v.set(.2, .05, .2));
    });
    post.dof.focus = cam.position.distanceTo(_v.set(0, 2.1, -1.0)); post.dof.aper = 2; post.dof.maxCoc = 3;
    renderer.toneMappingExposure = 1.25; post.bloom.strength = .3; post.bloom.threshold = .88;
  }
  return { scene, update };
}
