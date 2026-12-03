// "La tablette de mamie": the cut-away house, two identical floors, grandma's living room: warm wallpaper, a green sofa
// under the window (snow outside), a framed family photo, a floor lamp, a side table. Sunday 11 a.m.: daylight, a plant
// in the corner. Christmas Eve: night in the window, the lamp on, a lit tree in the corner, and grandma alone.
// She holds her tablet (a small lit screen at her hands; the overlay card shows what is on it).
import * as THREE from 'three';
import { PX, ramp, h2, fbm, texOf, glow, woodPlanks } from './px.js';
import { mat, mesh, box } from './kit.js';
import { makePerson } from './people.js';
import { T, phaseAt, tabAt } from './story.js';
import { seg, eio, lerp, hash } from '/core/lib.js';

const FY = [2.25, 0];   // floor heights: [upstairs, downstairs]
function stoneTex() { const P = new PX(64, 32), R = ramp(['#1a1816', '#2a2622', '#3a342e', '#4a433a'], .45); P.fill((x, y) => { const row = y >> 3, off = (row % 2) * 6, edge = (y % 8 === 0) || ((x + off) % 12 === 0); return R(edge ? .15 : .5 + (h2(x >> 2, y >> 2, 3) - .5) * .4, x, y); }); return P.done(); }
// warm ochre wallpaper with thin vertical stripes and a small repeated motif
function wallpaperTex(s) { const P = new PX(64, 64), R = ramp(['#4a3c2a', '#5a4a34', '#6a583e', '#7a684a'], .45);
  P.fill((x, y) => { const st = (x % 16) < 1, dot = (x % 16 === 8) && (y % 12 === 6); return dot ? [150, 128, 88] : st ? [112, 96, 66] : R(.55 + (fbm(x * .2, y * .2, s) - .5) * .2 + (h2(x, y, s) - .5) * .1, x, y); }); return P.done(); }
function sofaTex() { const P = new PX(48, 24), R = ramp(['#1a2a20', '#2a4030', '#3a5640', '#4e6c52'], .45); P.fill((x, y) => R(.5 + (h2(x >> 1, y >> 1, 9) - .5) * .25 + ((x % 16 === 0) ? -.25 : 0), x, y)); return P.done(); }
function rugTex() { const P = new PX(48, 32), R = ramp(['#2a2238', '#3e3250', '#5a4a6a', '#8a7a6a'], .45); P.fill((x, y) => { const b = Math.min(x, y, 47 - x, 31 - y); return R(b < 2 ? .85 : b < 4 ? .3 : .5 + ((x + y) % 6 === 0 ? .2 : 0) + (h2(x, y, 5) - .5) * .1, x, y); }); return P.done(); }
// the framed photo: a pixel family of four on a warm background
function photoTex() { const P = new PX(20, 14); P.fill((x, y) => [176 + (h2(x, y, 2) - .5) * 10, 150, 110]);
  [[3, '#3e8494', '#5a3e2c'], [8, '#40507a', '#1f1619'], [12, '#c4a040', '#c2a058'], [16, '#c41919', '#1f1619']].forEach(([x, top, hair], i) => { const h = i === 2 ? 3 : 0; P.rect(x - 1, 5 + h, 3, 3, [232, 180, 147]); P.rect(x - 1, 4 + h, 3, 1, hair); P.rect(x - 2, 8 + h, 5, 6 - h, top); }); return P.done(); }
const std = c => new THREE.MeshStandardMaterial({ color: c, roughness: .9 });
const BULBS = ['#ffe2a0', '#a8d8ff', '#b8f0b0', '#ffd27a', '#ffffff'];
// the tablet screen's colour for each state (the overlay card shows the detail)
const SCREEN = { home: '#9cc0e8', photos: '#e0c890', settings: '#c8ccd4', black: '#06060a', off: '#0a0a10', contacts: '#e4ecf6', contact: '#d4ecdc',
  calling: '#bfe6c8', calling4: '#bfe6c8', mom: '#ffd8a8', grid: '#ffd4a4', fail: '#3a3a46' };

export function build() {
  const scene = new THREE.Scene(); scene.background = new THREE.Color('#070912');
  for (let i = 0; i < 40; i++) { const s = glow('#dfe8ff', .05 + h2(i, 3, 1) * .05, 1.2); s.position.set(-6 + h2(i, 1, 1) * 12, -1 + h2(i, 2, 1) * 8, -6); scene.add(s); }
  const found = box(3.6, 1.8, 2.6, mat(stoneTex())); found.position.set(0, -2.05, -1.1); scene.add(found);
  const slabM = new THREE.MeshStandardMaterial({ color: '#241c18', roughness: .9 }), trimM = new THREE.MeshBasicMaterial({ color: '#d8c28e' });
  for (const y of [-.25, 2.0, 4.25]) { const s = box(3.5, .25, 2.5, slabM); s.position.set(0, y, -1.1); scene.add(s); const tr = box(3.5, .025, .02, trimM); tr.position.set(0, y + .11, .16); scene.add(tr); }
  const sofaT = texOf(sofaTex()), photoT = texOf(photoTex());
  const floors = FY.map((y0, f) => {
    const g = new THREE.Group(); g.position.y = y0; scene.add(g);
    const wood = mesh(new THREE.BoxGeometry(3.2, .02, 2.25).translate(0, .01, -1.1), mat(woodPlanks(96, 64, { pw: 6, len: 48, seed: 3 + f, cols: ['#1a120e', '#2c1e16', '#43301f', '#5a4128', '#6e5032'] }))); g.add(wood);
    const rug = new THREE.Mesh(new THREE.PlaneGeometry(1.6, .8), mat(rugTex())); rug.rotation.x = -Math.PI / 2; rug.position.set(-.1, .025, -.95); g.add(rug);
    const wM = mat(wallpaperTex(2 + f));
    const back = box(3.2, 2.0, .1, wM); back.position.set(0, 0, -2.25); g.add(back);
    for (const x of [-1.65, 1.65]) { const sw = box(.1, 2.0, 2.4, wM); sw.position.set(x, 0, -1.1); g.add(sw); }
    // the window above the sofa (daylight, then night) with snow falling outside
    const win = new THREE.Mesh(new THREE.PlaneGeometry(.78, .56), new THREE.MeshBasicMaterial({ color: '#6f93bd' })); win.position.set(-.15, 1.34, -2.19); g.add(win);
    const frM = new THREE.MeshStandardMaterial({ color: '#e8dcc4', roughness: .9 });
    for (const [w, h, x, y] of [[.86, .05, -.15, 1.63], [.86, .05, -.15, 1.05], [.05, .62, -.56, 1.34], [.05, .62, .26, 1.34], [.03, .56, -.15, 1.34], [.78, .03, -.15, 1.34]]) { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, .05), frM); b.position.set(x, y, -2.17); g.add(b); }
    const sill = box(.92, .04, .1, frM); sill.position.set(-.15, 1.0, -2.14); g.add(sill);
    const snow = []; for (let i = 0; i < 14; i++) { const s = glow('#ffffff', .03 + h2(i, 5, f) * .02, 1.0); g.add(s); snow.push(s); }
    // the framed family photo (right), a wall clock (left)
    const frD = std('#2a2018');
    const pf = box(.42, .32, .03, frD); pf.position.set(.98, 1.2, -2.19); g.add(pf);
    const pic = new THREE.Mesh(new THREE.PlaneGeometry(.36, .26), new THREE.MeshStandardMaterial({ map: photoT, roughness: .9 })); pic.position.set(.98, 1.36, -2.17); g.add(pic);
    const clock = new THREE.Mesh(new THREE.CircleGeometry(.11, 20), std('#efe6d2')); clock.position.set(-1.0, 1.45, -2.19); g.add(clock);
    const cr = new THREE.Mesh(new THREE.RingGeometry(.11, .13, 20), std('#3a2a1a')); cr.position.set(-1.0, 1.45, -2.185); g.add(cr);
    const hands = [.08, .055].map(l => { const m = new THREE.Mesh(new THREE.PlaneGeometry(.012, l).translate(0, l / 2, 0), new THREE.MeshBasicMaterial({ color: '#2a2018' })); m.position.set(-1.0, 1.45, -2.18); g.add(m); return m; });
    // the sofa (centre), facing the room
    const sM = new THREE.MeshStandardMaterial({ map: sofaT, roughness: .95 });
    const seat = box(1.35, .38, .62, sM); seat.position.set(-.15, 0, -1.4); g.add(seat);
    const sback = box(1.35, .5, .18, sM); sback.position.set(-.15, .38, -1.72); g.add(sback);
    for (const x of [-.82, .52]) { const arm = box(.14, .22, .62, sM); arm.position.set(x, .38, -1.4); g.add(arm); }
    const cush = box(.3, .24, .1, std('#c8a050')); cush.position.set(-.66, .4, -1.6); cush.rotation.z = .18; g.add(cush);
    const throwB = box(.36, .03, .5, std('#6a5a8a')); throwB.position.set(.32, .38, -1.42); g.add(throwB);
    // the side table (right) with a small lamp; the floor lamp (left)
    const woodM = mat(woodPlanks(48, 48, { pw: 48, len: 96, seed: 6 + f, nails: false, cols: ['#1e140e', '#33231a', '#4a3424', '#5e4430'] }));
    const st = box(.42, .04, .36, woodM); st.position.set(.86, .5, -1.45); g.add(st);
    for (const [x, z] of [[.68, -1.6], [1.04, -1.6], [.68, -1.3], [1.04, -1.3]]) { const l = box(.04, .5, .04, woodM); l.position.set(x, 0, z); g.add(l); }
    const tl = box(.08, .22, .08, std('#d8c8a0')); tl.position.set(.92, .54, -1.55); g.add(tl);
    const tlG = glow('#ffd09a', .3, 1.0); tlG.position.set(.92, .82, -1.5); g.add(tlG);
    const pole = box(.04, 1.4, .04, std('#2a2420')); pole.position.set(-1.42, 0, -1.3); g.add(pole);
    const shade = new THREE.Mesh(new THREE.CylinderGeometry(.12, .2, .22, 12, 1, true), new THREE.MeshStandardMaterial({ color: '#e8d4a8', roughness: .9, side: THREE.DoubleSide, emissive: '#ffcf8a', emissiveIntensity: 0 })); shade.position.set(-1.42, 1.48, -1.3); g.add(shade);
    const flG = glow('#ffcf8a', .6, 1.0); flG.position.set(-1.42, 1.42, -1.25); g.add(flG);
    // Sunday: a plant in the corner; Christmas Eve: the tree, its lights and star
    const plant = new THREE.Group(); g.add(plant); plant.position.set(-1.2, 0, -1.95);
    const pot = box(.2, .22, .2, std('#8a5a3a')); plant.add(pot);
    for (const [r, h, y] of [[.2, .4, .3], [.14, .32, .55]]) { const c = new THREE.Mesh(new THREE.ConeGeometry(r, h, 8), std('#2e5a34')); c.position.set(0, y + h / 2 - .1, 0); plant.add(c); }
    const tree = new THREE.Group(); g.add(tree); tree.position.set(-1.2, 0, -1.95);
    for (const [r, h, y] of [[.38, .5, .2], [.3, .45, .5], [.21, .4, .78], [.12, .3, 1.02]]) { const c = new THREE.Mesh(new THREE.ConeGeometry(r, h, 10), std('#1c3a2a')); c.position.set(0, y + h / 2, 0); tree.add(c); }
    const trunk = box(.06, .22, .06, std('#3a2818')); tree.add(trunk);
    const treeLights = [];
    for (let i = 0; i < 14; i++) { const k = i / 13, y = .3 + k * .95, r = .34 * (1 - k * .8), a = i * 2.2; const b = glow(BULBS[i % BULBS.length], .07, 1.2); b.position.set(Math.sin(a) * r, y, Math.abs(Math.cos(a)) * r * .6 + .04); tree.add(b); treeLights.push(b); }
    const star = glow('#ffe6a0', .18, 1.6); star.position.set(0, 1.36, .05); tree.add(star);
    // lights: a warm fill in front of the characters (on the faces), the lamps, the window's daylight
    const lightF = new THREE.PointLight('#fff0dc', 2.6, 3.6, 1.3); lightF.position.set(-.05, 1.4, -.4); g.add(lightF);
    const winL = new THREE.PointLight('#d8e8ff', 1.2, 3.0, 1.3); winL.position.set(-.15, 1.3, -1.7); g.add(winL);
    const lampL = new THREE.PointLight('#ffcf8a', 0, 2.6, 1.4); lampL.position.set(-1.3, 1.35, -1.0); g.add(lampL);
    const treeL = new THREE.PointLight('#ffe2b0', 0, 1.8, 1.5); treeL.position.set(-1.1, .8, -1.6); g.add(treeL);
    // her tablet: a dark bezel and its lit screen, held at her hands or set down against the sofa arm
    const tab = new THREE.Group(); g.add(tab);
    const bez = new THREE.Mesh(new THREE.BoxGeometry(.2, .14, .012), std('#16161c')); tab.add(bez);
    const scrM = new THREE.MeshBasicMaterial({ color: '#9cc0e8' }), scr = new THREE.Mesh(new THREE.PlaneGeometry(.18, .12), scrM); scr.position.z = .007; tab.add(scr);
    const tabL = new THREE.PointLight('#bcd8ff', 0, 1.3, 2); g.add(tabL);
    // —— him and his grandmother ——
    const hero = makePerson({ top: 'red', bottom: 'grey', hair: 'hairDark', shoe: 'sneaker', buds: f === 0 }, {
      phone: { pose: 'phone' }, pblink: { pose: 'phone', blink: 1 }, ptalk: { pose: 'phone', mouth: 1 }, sit: { pose: 'sit' }, ssmile: { pose: 'sit', smile: 1 },
      point: { pose: 'sitpoint', smile: 1 }, point2: { pose: 'sitpoint', mouth: 1, smile: 1 },
    });
    const gma = makePerson({ skin: 'skinOld', hair: 'hairWhite', hairStyle: 'bun', hairUp: 1, glasses: 1, top: 'purple', bottom: 'beige', shoe: 'shoe', hunch: 1 }, {
      sit: { pose: 'sit' }, sitS: { pose: 'sit', smile: 1 }, sad: { pose: 'sit', blink: 1, bob: 1 }, look: { pose: 'look', nophone: 1 }, lookb: { pose: 'look', nophone: 1, blink: 1 },
      ask: { pose: 'sittalk', mouth: 1 }, ask2: { pose: 'sittalk' }, hold: { pose: 'sitclap' }, holdb: { pose: 'sitclap', blink: 1 }, tap: { pose: 'sitclap', step: 1 },
      holdS: { pose: 'sitclap', smile: 1 }, tapS: { pose: 'sitclap', step: 1, smile: 1 }, laugh: { pose: 'sitclap', smile: 1, mouth: 1 }, talk: { pose: 'sitclap', mouth: 1 },
    });
    for (const P of [hero, gma]) { P.shadow.visible = false; g.add(P.root); }
    const phoneL = new THREE.PointLight('#8fc0ff', 1.0, 1.4, 2); g.add(phoneL);
    return { g, win, winL, snow, hands, plant, tree, treeLights, star, shade, flG, lampL, treeL, tlG, lightF, tab, scrM, tabL, hero, gma, phoneL };
  });
  scene.add(new THREE.HemisphereLight('#7080b0', '#1c1418', 1.3));
  const fill = new THREE.PointLight('#c0c8e8', 3.0, 20, 1.2); fill.position.set(0, 2.3, 5); scene.add(fill);
  const _v = new THREE.Vector3(), alt = (t, r, k = 0) => Math.floor(t * r + k) % 2;
  const HERO0 = [-.5, .02, -1.2], HERO1 = [-.36, .02, -1.2], GMA = [.2, .02, -1.2], REST = [.42, .5, -1.3];
  const tapping = (t, list) => list.some(a => t >= a - .18 && t < a + .12);

  function update(t, shot, cam, post, renderer) {
    const u = eio(seg(t, 0, T.end)); cam.position.set(0, 2.17, lerp(13.2, 12.9, u)); cam.lookAt(0, 2.17, -1); cam.fov = 24.0; cam.updateProjectionMatrix();
    const ph = phaseAt(t), noel = ph >= 1;
    floors.forEach((F, f) => {
      const up = f === 0, H = F.hero, G = F.gma, tb = tabAt(t, up);
      // the room: daylight on Sunday; night, the lamps and the tree on Christmas Eve
      F.win.material.color.set(noel ? '#141c40' : '#6f93bd'); F.winL.intensity = noel ? .25 : 1.2;
      F.plant.visible = !noel; F.tree.visible = noel;
      F.treeLights.forEach((b, i) => b.material.opacity = .75 + .25 * Math.sin(t * 2.4 + i * 1.7));
      F.lampL.intensity = noel ? 1.3 : 0; F.flG.visible = noel; F.tlG.visible = noel; F.treeL.intensity = noel ? .7 : 0; F.shade.material.emissiveIntensity = noel ? .6 : 0;
      F.lightF.intensity = noel ? 2.2 : 2.6;
      F.snow.forEach((s, i) => { const k = (t * (.1 + hash(i * 3.1 + f) * .06) + hash(i * 7.7 + f)) % 1; s.position.set(-.5 + hash(i * 1.3 + f) * .7 + Math.sin(t * .8 + i) * .02, 1.6 - k * .52, -2.18); s.material.opacity = noel ? .9 : .55; });
      const hr = noel ? 19.5 : 11, mn = noel ? 30 : 0;
      F.hands[0].rotation.z = -mn / 60 * Math.PI * 2; F.hands[1].rotation.z = -((hr % 12) + mn / 60) / 12 * Math.PI * 2;
      // him (Sunday only)
      let hp = HERO0, hf = t % 2.9 < .1 ? 'pblink' : 'phone';
      if (up) { if (t >= 4.5 && t < 7.2) hf = alt(t, 4) ? 'ptalk' : 'phone'; }
      else if (t >= T.lock) {
        const k = eio(seg(t, T.slide, T.slideEnd)); hp = [lerp(HERO0[0], HERO1[0], k), .02, -1.2];
        hf = t < T.point ? 'sit' : t < T.mom ? (alt(t, 3) ? 'point2' : 'point') : 'ssmile';
      }
      H.root.visible = !noel; H.root.position.set(...hp); H.frame(hf); H.face(cam, false);
      // her
      let gf = 'hold';
      if (t < 3.2) gf = alt(t, 4) ? 'ask' : 'ask2';
      else if (!noel) {
        if (up) gf = t >= T.down ? 'sad' : tapping(t, T.taps) ? 'tap' : t >= T.taps[2] ? (t % 1.3 < .12 ? 'holdb' : 'hold') : 'hold';
        else gf = tapping(t, T.taps) ? 'tap' : t >= T.mom ? (t >= 7.6 && alt(t, 3) ? 'laugh' : 'holdS') : 'hold';
      } else if (t < T.pick) gf = 'sit';
      else if (up) {
        if (t >= T.down2) gf = t >= T.verdict ? (t % 2.6 < .12 ? 'lookb' : 'look') : 'sad';
        else if (tapping(t, T.taps2)) gf = 'tap';
        else if (t >= 9.4 && t < 12.4) gf = alt(t, 3.5) ? 'talk' : 'hold';
      } else {
        if (tapping(t, T.taps2)) gf = 'tap';
        else if (t >= T.grid) gf = (t >= T.laugh && t < 13.0) || (t >= 13.9 && t < 16.97) ? (alt(t, 3.5) ? 'laugh' : 'holdS') : 'holdS';
      }
      G.root.position.set(...GMA); G.frame(gf); G.face(cam, true);
      // the tablet: at her hands while she holds it (in front of her, towards him), else against the sofa arm, dark
      const on = tb.held && !['off', 'black'].includes(tb.s);
      if (tb.held) {
        const ask = gf === 'ask' || gf === 'ask2';
        F.tab.position.copy(G.local(ask ? 27 : 25, ask ? 22 : 20)).add(_v.set(0, 0, .06)); F.tab.rotation.set(-.15, G.root.rotation.y, 0);
      } else { F.tab.position.set(...REST); F.tab.rotation.set(-.5, 0, .1); }
      F.scrM.color.set(SCREEN[tb.held ? tb.s : 'off']);
      const warm = tb.s === 'mom' || tb.s === 'grid';
      F.tabL.intensity = on ? (warm ? (t >= T.verdict ? .95 : .7) : .35) : 0; F.tabL.color.set(warm ? '#ffd8a8' : '#bcd8ff');
      if (on) F.tabL.position.copy(F.tab.position).add(_v.set(0, -.05, .3));
      const plit = H.root.visible && ['phone', 'pblink', 'ptalk'].includes(hf);
      F.phoneL.intensity = plit ? .7 : 0; if (plit) F.phoneL.position.copy(H.local(25, 18)).add(_v.set(.2, .05, .2));
    });
    post.dof.focus = cam.position.distanceTo(_v.set(0, 2.1, -1.0)); post.dof.aper = 2; post.dof.maxCoc = 3;
    renderer.toneMappingExposure = 1.25; post.bloom.strength = .3; post.bloom.threshold = .88;
  }
  return { scene, update };
}
