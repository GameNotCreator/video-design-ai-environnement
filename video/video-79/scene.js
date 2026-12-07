// "Le don du sang": the cut-away building, two identical floors: the campus hall where the blood drive is set up. Sage
// paint over a darker dado, speckled lino, a big window with the afternoon sky, the drive's banner (a drop and a cross),
// fluorescent tubes. At the left the waiting bench; in the middle the donation chair (pale blue vinyl, an arm board on
// its legs) in front of a folding screen, his stool beside it; at the right the nurse and his trolley.
// Phase 0: she stands in front of the bench with the flyer. Phase 1: the nurse calls the next donor. Phase 2: afterwards.
import * as THREE from 'three';
import { PX, ramp, h2, fbm, texOf, glow } from './px.js';
import { mat, mesh, box } from './kit.js';
import { makePerson, walkFrame, WALK } from './people.js';
import { T, phaseAt } from './story.js';
import { seg, eio, lerp } from '/core/lib.js';

const FY = [2.25, 0];   // floor heights: [upstairs, downstairs]
function stoneTex() { const P = new PX(64, 32), R = ramp(['#1a1816', '#2a2622', '#3a342e', '#4a433a'], .45); P.fill((x, y) => { const row = y >> 3, off = (row % 2) * 6, edge = (y % 8 === 0) || ((x + off) % 12 === 0); return R(edge ? .15 : .5 + (h2(x >> 2, y >> 2, 3) - .5) * .4, x, y); }); return P.done(); }
// 48x48 wall texture, 24 px per metre: row r is the height 2.0 - r / 24 on the wall. Sage paint, a trim, a darker dado
function hallWallTex(s) { const P = new PX(48, 48), paint = ramp(['#6e7c6a', '#7c8a76', '#8a9882', '#98a68e'], .45), dado = ramp(['#3e4a44', '#4a5850', '#56665c'], .45);
  P.fill((x, y) => y < 28 ? paint(.55 + (fbm(x * .18, y * .18, s) - .5) * .25 + (h2(x, y, s) - .5) * .06, x, y)
    : y < 30 ? [176, 168, 140] : y >= 46 ? [34, 36, 34] : dado(.5 + (fbm(x * .2, y * .2, s + 3) - .5) * .3 + (h2(x, y, s + 2) - .5) * .06, x, y)); return P.done(); }
// speckled lino in big squares
function linoTex() { const P = new PX(48, 48), A = ramp(['#6a665a', '#7a7668', '#888476', '#969282'], .45);
  P.fill((x, y) => (x % 24 === 0 || y % 24 === 0) ? [92, 88, 76] : A(.5 + (h2(x, y, 6) - .5) * .5 + (h2(x >> 3, y >> 3, 7) - .5) * .12, x, y)); return P.done(); }
// the drive's banner: cream cloth, a muted red drop, a navy cross, three lines of text (unreadable at this size)
function bannerTex() { const P = new PX(40, 18); P.fill((x, y) => { const v = h2(x, y, 2); return [232 - v * 10, 224 - v * 10, 206 - v * 10]; });
  P.poly([[8, 3], [11, 9], [11, 12], [8, 15], [5, 12], [5, 9]], [150, 52, 52]); P.rect(7, 9, 2, 3, [176, 92, 86]);
  P.rect(15, 6, 6, 2, [44, 55, 84]); P.rect(17, 4, 2, 6, [44, 55, 84]);
  P.rect(24, 4, 12, 2, [44, 55, 84]); P.rect(24, 8, 10, 1, [110, 104, 96]); P.rect(24, 11, 12, 1, [110, 104, 96]); P.rect(15, 13, 21, 1, [110, 104, 96]); return P.done(); }
// a daylight window: pale sky, a few clouds, the roofs of the campus across the way
function skyTex() { const P = new PX(24, 24); P.fill((x, y) => { const k = y / 24; let c = [150 + k * 40, 186 + k * 26, 222 + k * 12]; if (fbm(x * .2, y * .35, 4) > .58 && y < 14) c = [236, 238, 240]; if (y > 18 - Math.round(h2(x >> 2, 1, 3) * 3)) c = [96, 104, 120]; return c; }); return P.done(); }
// the flyer she holds: cream card, a muted red drop
function flyerTex() { const P = new PX(6, 8); P.fill(() => [236, 228, 210]); P.rect(2, 2, 2, 3, [150, 52, 52]); P.set(2, 1, [150, 52, 52]); P.rect(1, 6, 4, 1, [44, 55, 84]); return P.done(); }
const rbox = (w, h, d, m) => { const g = new THREE.BoxGeometry(w, h, d); g.translate(0, h / 2, 0); const me = new THREE.Mesh(g, m); me.castShadow = me.receiveShadow = true; return me; };
const std = c => new THREE.MeshStandardMaterial({ color: c, roughness: .9 });
const at = (o, x, y, z) => { o.position.set(x, y, z); return o; };

// the bench seats (x), the chair, his stool, where she stands at frame 0, where the nurse stands, the way out (right)
const BENCH = { me: -1.05, her: -.45 }, SZ = -1.55, CHAIR = [.7, .1, -1.52], STOOL = [.1, .02, -1.55], ASK = [-.12, 0, -1.2], NURSE = [1.2, 0, -1.5], OUT = 1.95, WALKZ = -1.62;

export function build() {
  const scene = new THREE.Scene(); scene.background = new THREE.Color('#1c2638');
  const found = box(3.6, 1.8, 2.6, mat(stoneTex())); found.position.set(0, -2.05, -1.1); scene.add(found);
  const slabM = new THREE.MeshStandardMaterial({ color: '#2a2622', roughness: .9 }), trimM = new THREE.MeshBasicMaterial({ color: '#d8c28e' });
  for (const y of [-.25, 2.0, 4.25]) { const s = box(3.5, .25, 2.5, slabM); s.position.set(0, y, -1.1); scene.add(s); const tr = box(3.5, .025, .02, trimM); tr.position.set(0, y + .11, .16); scene.add(tr); }
  const bannerT = texOf(bannerTex()), skyT = texOf(skyTex()), flyerT = texOf(flyerTex());
  const floors = FY.map((y0, f) => {
    const g = new THREE.Group(); g.position.y = y0; scene.add(g);
    const wM = mat(hallWallTex(2 + f));
    g.add(at(box(3.2, 2.0, .1, wM), 0, 0, -2.25)); for (const x of [-1.65, 1.65]) g.add(at(box(.1, 2.0, 2.4, wM), x, 0, -1.1));
    g.add(mesh(new THREE.BoxGeometry(3.2, .02, 2.25).translate(0, .01, -1.1), mat(linoTex())));
    // the window behind the bench: the afternoon sky, a white frame, its light on the floor
    const sky = new THREE.Mesh(new THREE.PlaneGeometry(.9, .62), new THREE.MeshBasicMaterial({ map: skyT })); g.add(at(sky, -.85, 1.3, -2.19));
    const frM = std('#e8e4da');
    for (const [bw, bh, dx, dy] of [[.96, .05, 0, .31], [.96, .05, 0, -.31], [.05, .66, -.45, 0], [.05, .66, .45, 0], [.03, .62, 0, 0]]) g.add(at(new THREE.Mesh(new THREE.BoxGeometry(bw, bh, .03), frM), -.85 + dx, 1.3 + dy, -2.17));
    const sunL = new THREE.PointLight('#fff2d8', 1.1, 3.2, 1.2); g.add(at(sunL, -.85, 1.35, -1.7));
    // the banner of the drive, over the folding screen
    g.add(at(new THREE.Mesh(new THREE.PlaneGeometry(.9, .4), new THREE.MeshStandardMaterial({ map: bannerT, roughness: .95 })), .62, 1.62, -2.18));
    // the folding screen: three pale blue panels on a white frame
    const scrM = std('#a8bccc'), scrF = std('#dcdcd8');
    for (const [dx, ry] of [[-.36, .25], [0, 0], [.36, -.25]]) { const p = new THREE.Group(); g.add(at(p, .72 + dx, 0, -2.0 + Math.abs(dx) * .25)); p.rotation.y = ry; p.add(at(rbox(.34, 1.1, .03, scrM), 0, .1, 0)); p.add(at(rbox(.36, .03, .04, scrF), 0, 1.2, 0)); for (const sx of [-.17, .17]) p.add(at(rbox(.02, 1.2, .02, scrF), sx, 0, 0)); }
    // the waiting bench: slats on dark legs, against the wall
    const wood = std('#8a6440'), metal = std('#2e3034');
    g.add(at(rbox(1.24, .05, .36, wood), -.75, .3, -1.6)); g.add(at(rbox(1.24, .3, .04, wood), -.75, .38, -1.8));
    for (const x of [-1.3, -.2]) { g.add(at(rbox(.04, .3, .3, metal), x, 0, -1.62)); }
    // the donation chair: pedestal, vinyl seat, a reclined back, armrests, the leg rest, the arm board on its left
    const vin = new THREE.MeshStandardMaterial({ color: '#7e98b0', roughness: .55 }), chrome = new THREE.MeshStandardMaterial({ color: '#b8bcc4', roughness: .35, metalness: .6 });
    const ch = new THREE.Group(); g.add(at(ch, CHAIR[0], 0, CHAIR[2]));
    ch.add(at(new THREE.Mesh(new THREE.CylinderGeometry(.06, .14, .22, 12).translate(0, .11, 0), chrome), 0, 0, 0));
    ch.add(at(rbox(.62, .1, .5, vin), 0, .2, 0));
    const back = rbox(.6, .78, .12, vin); back.rotation.x = -.22; ch.add(at(back, 0, .26, -.28));
    ch.add(at(rbox(.6, .06, .12, vin), 0, .98, -.47));   // the headrest
    for (const x of [-.34, .34]) ch.add(at(rbox(.08, .1, .44, vin), x, .38, -.02));
    const leg = rbox(.5, .08, .36, vin); leg.rotation.x = .25; ch.add(at(leg, 0, .18, .32));
    // his stool
    const stool = new THREE.Group(); g.add(at(stool, STOOL[0], 0, STOOL[2] - .06));
    stool.add(at(new THREE.Mesh(new THREE.CylinderGeometry(.02, .1, .28, 10).translate(0, .14, 0), chrome), 0, 0, 0)); stool.add(at(new THREE.Mesh(new THREE.CylinderGeometry(.14, .14, .04, 14), std('#3a3e46')), 0, .3, 0));
    // the nurse's trolley: two shelves, a tray, a box of cotton, the bandages
    const tr = new THREE.Group(); g.add(at(tr, 1.4, 0, -1.95));
    for (const y of [.25, .62]) tr.add(at(rbox(.42, .03, .3, std('#d8dcdc')), 0, y, 0));
    for (const [x, z] of [[-.19, -.13], [.19, -.13], [-.19, .13], [.19, .13]]) tr.add(at(rbox(.02, .62, .02, chrome), x, 0, z));
    tr.add(at(rbox(.18, .1, .12, std('#e8e8ee')), -.08, .65, 0)); tr.add(at(rbox(.12, .05, .1, std('#5a7a9a')), .12, .65, .02)); tr.add(at(rbox(.3, .08, .2, std('#c8c0ae')), 0, .28, 0));
    // the fluorescent tubes on the ceiling
    for (const x of [-.8, .6]) { g.add(at(rbox(.7, .03, .08, new THREE.MeshBasicMaterial({ color: '#f4f6f0' })), x, 1.93, -1.3)); const tg = glow('#f4f8ff', .45, .6); g.add(at(tg, x, 1.9, -1.3)); }
    const ceilL = new THREE.PointLight('#f2f4ee', 1.3, 3.2, 1.3); g.add(at(ceilL, 0, 1.8, -1.3));
    const lightF = new THREE.PointLight('#fff0dc', 2.5, 3.6, 1.3); g.add(at(lightF, 0, 1.4, -.45));
    // afterwards (downstairs): two juice cartons and a pack of biscuits on the bench between them
    const snack = new THREE.Group(); g.add(at(snack, -.75, .35, -1.55));
    snack.add(at(rbox(.06, .12, .05, std('#d88a30')), -.08, 0, 0)); snack.add(at(rbox(.06, .12, .05, std('#d88a30')), .02, 0, .03));
    snack.add(at(rbox(.12, .03, .08, std('#c49a5a')), .14, 0, 0)); for (let i = 0; i < 3; i++) snack.add(at(new THREE.Mesh(new THREE.CylinderGeometry(.025, .025, .01, 10), std('#a8743a')), .1 + i * .035, .035, .0));
    // the flyer, in her hand
    const flyer = new THREE.Mesh(new THREE.PlaneGeometry(.12, .16), new THREE.MeshStandardMaterial({ map: flyerT, roughness: .9, side: THREE.DoubleSide })); g.add(flyer);
    // —— him, his friend, the nurse ——
    const hero = makePerson({ top: 'red', bottom: 'grey', hair: 'hairDark', shoe: 'sneaker', buds: f === 0 }, {
      phone: { pose: 'phone' }, pblink: { pose: 'phone', blink: 1 }, look: { pose: 'look' }, sit: { pose: 'sit' }, ssmile: { pose: 'sit', smile: 1 },
      stand: { pose: 'stand' }, smile: { pose: 'stand', smile: 1 }, offer: { pose: 'push', smile: 1 }, talk: { pose: 'talk', mouth: 1, smile: 1 },
      bsmile: { pose: 'sit', smile: 1, band: 1 }, bblink: { pose: 'sit', smile: 1, blink: 1, band: 1 }, ...WALK,
    });
    const lea = makePerson({ top: 'purple', bottom: 'jean', hair: 'hairBrown', hairStyle: 'long', shoe: 'sneaker' }, {
      offer: { pose: 'push', smile: 1 }, offer2: { pose: 'push', smile: 1, mouth: 1 }, stand: { pose: 'stand' }, blink: { pose: 'stand', blink: 1 }, smile: { pose: 'stand', smile: 1 },
      sit: { pose: 'sit' }, ssmile: { pose: 'sit', smile: 1 }, shut: { pose: 'sit', blink: 1 },
      bsmile: { pose: 'sit', smile: 1, band: 1 }, blaugh: { pose: 'sittalk', mouth: 1, smile: 1, band: 1 }, selfie: { pose: 'film', smile: 1, band: 1 }, ...WALK,
    });
    const nurse = makePerson({ top: 'teal', bottom: 'teal', hair: 'hairDark', glasses: 1, shoe: 'sneaker' }, {
      stand: { pose: 'stand' }, blink: { pose: 'stand', blink: 1 }, smile: { pose: 'stand', smile: 1 }, talk: { pose: 'talk', mouth: 1 }, talk2: { pose: 'talk' }, work: { pose: 'push' }, ...WALK,
    });
    for (const P of [hero, lea, nurse]) { P.shadow.visible = false; g.add(P.root); }
    const phoneL = new THREE.PointLight('#8fc0ff', 1.0, 1.4, 2); g.add(phoneL);
    return { g, sunL, ceilL, lightF, snack, flyer, hero, lea, nurse, phoneL };
  });
  scene.add(new THREE.HemisphereLight('#8090b8', '#1c1814', 1.35));
  const fill = new THREE.PointLight('#c8d0ec', 3.0, 20, 1.2); fill.position.set(0, 2.3, 5); scene.add(fill);
  const _v = new THREE.Vector3(), alt = (t, r, k = 0) => Math.floor(t * r + k) % 2;
  const path = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)];
  // a walk through waypoints: [[x, z, t], ...]
  const route = (t, pts) => { for (let i = 0; i < pts.length - 1; i++) { const [x0, z0, t0] = pts[i], [x1, z1, t1] = pts[i + 1]; if (t >= t0 && t < t1) return { p: path([x0, 0, z0], [x1, 0, z1], seg(t, t0, t1)), f: walkFrame(t), flip: x1 < x0 }; } return null; };

  function update(t, shot, cam, post, renderer) {
    const u = eio(seg(t, 0, T.end)); cam.position.set(0, 2.17, lerp(13.2, 12.9, u)); cam.lookAt(0, 2.17, -1); cam.fov = 24.0; cam.updateProjectionMatrix();
    const ph = phaseAt(t);
    floors.forEach((F, f) => {
      const up = f === 0, H = F.hero, L = F.lea, N = F.nurse;
      const alone = up && ph >= 1; F.ceilL.intensity = alone ? 1.0 : 1.3; F.lightF.intensity = alone ? 2.2 : 2.5;
      let hp = [BENCH.me, .02, SZ], hf = t % 2.9 < .1 ? 'pblink' : 'phone', hflip = false;
      let lp = ASK, lf = 'stand', lflip = true, lv = true, flyerOn = false;
      let np = NURSE, nf = t % 3.1 < .12 ? 'blink' : 'stand', nflip = true, nv = ph < 2;
      if (ph === 0) {
        // she holds out the flyer; upstairs he answers without looking up and she leaves; downstairs he stands up
        const offering = t < (up ? T.rep + .5 : T.offer);
        if (offering) { lf = t < 1.4 && alt(t, 4) ? 'offer2' : 'offer'; flyerOn = true; }
        else lf = up ? (t % 1.4 < .1 ? 'blink' : 'stand') : 'smile';
        if (up) {
          if (t >= T.leave) { const w = route(t, [[ASK[0], ASK[2], T.leave], [.2, -1.0, 6.75], [OUT, -1.0, T.gone]]); if (w) { lp = w.p; lf = w.f; lflip = false; } else lv = false; }
        } else {
          if (t >= T.lock && t < T.stand) hf = 'sit';
          else if (t >= T.stand) { hp = [BENCH.me, 0, SZ + .08]; hf = t < T.hold ? 'smile' : t < T.sitDown ? (t < 5.4 && alt(t, 4) ? 'talk' : 'offer') : 'ssmile'; if (t >= T.sitDown) hp = [BENCH.me, .02, SZ]; }
          if (t >= T.hold + .9 && t < T.sitDown) lf = 'smile';
          if (t >= T.sitDown) { const w = route(t, [[ASK[0], ASK[2], T.sitDown], [BENCH.her, SZ, T.sitDown + .3]]); if (w) { lp = w.p; lf = w.f; lflip = false; } else { lp = [BENCH.her, .02, SZ]; lf = 'ssmile'; lflip = true; } }
        }
      } else if (ph === 1) {
        // the nurse calls the next donor; upstairs nobody gets up; downstairs she goes to the chair, he sits by her
        nf = t >= T.call && t < 9.0 ? (alt(t, 4) ? 'talk' : 'talk2') : nf;
        if (up) { lv = false; nflip = !(t >= 9.4 && t < 10.6); }
        else {
          lp = [BENCH.her, .02, SZ]; lf = 'ssmile'; lflip = true; hf = 'ssmile';
          if (t >= T.getUp) { const w = route(t, [[BENCH.her, SZ, T.walk], [CHAIR[0] - .05, WALKZ + .1, T.inChair - .1]]); if (w) { lp = w.p; lf = w.f; lflip = false; } else if (t < T.walk) { lp = [BENCH.her, 0, SZ]; lf = 'smile'; } else { lp = CHAIR; lflip = true; lf = t >= 10.6 && t < 12.8 ? 'shut' : 'ssmile'; } }
          if (t >= T.follow) { const w = route(t, [[BENCH.me, SZ, T.follow + .1], [STOOL[0], WALKZ, T.onStool - .1]]); if (w) { hp = w.p; hf = w.f; } else if (t < T.follow + .1) { hp = [BENCH.me, 0, SZ]; hf = 'stand'; } else { hp = STOOL; hf = t >= 10.6 && t < 12.8 ? 'sit' : 'ssmile'; } }
          if (t >= 10.2) nf = t < 12.8 ? 'work' : 'smile';
          if (t < T.inChair) nflip = true;
        }
      } else {
        // afterwards: upstairs her text, he reads it; downstairs a bandage each, juice, biscuits, the photo
        if (up) { lv = false; hf = t >= T.reply + .3 ? 'look' : (t % 2.9 < .1 ? 'pblink' : 'phone'); }
        else { hf = t % 2.7 < .1 ? 'bblink' : 'bsmile'; lp = [BENCH.her, .02, SZ]; lflip = true; lf = t < T.reply + .35 ? 'selfie' : t < 16.0 ? 'blaugh' : 'bsmile'; }
      }
      H.root.position.set(...hp); H.frame(hf); H.face(cam, hflip);
      L.root.visible = lv; L.root.position.set(...lp); L.frame(lf); L.face(cam, lflip);
      N.root.visible = nv; N.root.position.set(...np); N.frame(nf); N.face(cam, nflip);
      F.snack.visible = !up && ph === 2;
      F.flyer.visible = flyerOn && lv; if (F.flyer.visible) { F.flyer.position.copy(L.local(30, 21)).add(_v.set(0, 0, .07)); F.flyer.rotation.set(0, 0, .15); }
      const plit = ['phone', 'pblink', 'look'].includes(hf);
      F.phoneL.intensity = plit ? (alone ? 1.4 : 1.0) : 0; if (plit) F.phoneL.position.copy(H.local(25, 18)).add(_v.set(.2, .05, .2));
    });
    post.dof.focus = cam.position.distanceTo(_v.set(0, 2.1, -1.0)); post.dof.aper = 2; post.dof.maxCoc = 3;
    renderer.toneMappingExposure = 1.2; post.bloom.strength = .3; post.bloom.threshold = .88;
  }
  return { scene, update };
}
