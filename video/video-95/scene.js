// "Le marché de Noël": the cut-away market square of his student town, two identical floors. House fronts at the back
// (their windows lit), a wooden stall on the left with its roof and its goods, a bench on the right, the street lamp in
// the corner, string lights across, the passage to the station at the back left. His mother (green coat) comes for one
// afternoon, her small suitcase beside her.
// Phase 0, the afternoon: upstairs he scrolls on the bench ("Deux minutes, maman."); she buys two hot chocolates alone
// and sits at the other end of the bench. Downstairs he locks his phone, they go to the stall: the hot chocolates, the
// scarf she buys him. Phase 1, 6 p.m. (more windows lit): upstairs she leaves alone by the passage with her suitcase while
// he scrolls; he looks up. Downstairs he carries her suitcase, the scarf around his neck; he winks.
import * as THREE from 'three';
import { PX, ramp, h2, fbm, glow, woodPlanks, texOf } from './px.js';
import { mat, mesh, box } from './kit.js';
import { makePerson, walkFrame, WALK } from './people.js';
import { T, phaseAt } from './story.js';
import { seg, eio, lerp } from '/core/lib.js';

const FY = [2.25, 0];   // floor heights: [upstairs, downstairs]
function stoneTex() { const P = new PX(64, 32), R = ramp(['#1a1816', '#2a2622', '#3a342e', '#4a433a'], .45); P.fill((x, y) => { const row = y >> 3, off = (row % 2) * 6, edge = (y % 8 === 0) || ((x + off) % 12 === 0); return R(edge ? .15 : .5 + (h2(x >> 2, y >> 2, 3) - .5) * .4, x, y); }); return P.done(); }
// the house fronts around the square: plaster in muted colours, dark timber lines, windows (more of them lit at 6 p.m.)
function wallpaperTex(s, night) { const P = new PX(64, 64), C = [[70, 78, 96], [96, 84, 64], [74, 86, 80], [92, 74, 74]];
  P.fill((x, y) => { const hI = x >> 4, c = C[(hI + s) % 4], lx = x % 16, ly = y % 16;
    if (lx === 0 || ly === 0) return [34, 26, 22];
    if (lx >= 5 && lx <= 10 && ly >= 4 && ly <= 11) { const lit = h2(hI, y >> 4, s) > (night ? .3 : .7); return lit ? [236, 190, 110] : [30, 34, 46]; }
    const k = .8 + (h2(x, y, s) - .5) * .12; return c.map(v => Math.round(v * k)); }); return P.done(); }
// cobblestones, dusted with snow
function cobbleTex() { const P = new PX(64, 48), R = ramp(['#2a2c34', '#3e4250', '#5a5e6c', '#9aa0ae'], .45); P.fill((x, y) => { const edge = (y % 6 === 0) || ((x + (y / 6 | 0) % 2 * 4) % 8 === 0); return R(edge ? .15 : .55 + (h2(x >> 1, y >> 1, 7) - .5) * .4, x, y); }); return P.done(); }
function sofaTex() { const P = new PX(32, 16), R = ramp(['#2a1a10', '#44301e', '#5e442c', '#76583a'], .45); P.fill((x, y) => R(y % 4 === 0 ? .2 : .55 + (h2(x, y, 5) - .5) * .25, x, y)); return P.done(); }
function bagTex() { const P = new PX(16, 24), R = ramp(['#141e2a', '#22324a', '#2e4260', '#3e5476'], .45); P.fill((x, y) => R((x === 3 || x === 12) ? .2 : .55 + (h2(x, y, 9) - .5) * .2, x, y)); return P.done(); }
// through the window: the city at night (8 p.m.), or the first blue before dawn (6 a.m.)
function windowTex(dawn) { const P = new PX(24, 20); P.fill((x, y) => { const k = y / 20; let c = dawn ? [40 + k * 60, 54 + k * 50, 96 + k * 40] : [18 + k * 14, 24 + k * 16, 54 + k * 18];
  const roof = 13 - Math.round(h2(x >> 2, 1, 5) * 4); if (y > roof) c = dawn ? [26, 28, 44] : [16, 18, 30];
  if (y > roof + 2 && h2(x >> 1, y >> 1, 7) > (dawn ? .9 : .8)) c = [220, 180, 110]; return c; }); return P.done(); }

export function build() {
  const scene = new THREE.Scene(); scene.background = new THREE.Color('#070912');
  for (let i = 0; i < 40; i++) { const s = glow('#dfe8ff', .05 + h2(i, 3, 1) * .05, 1.2); s.position.set(-6 + h2(i, 1, 1) * 12, -1 + h2(i, 2, 1) * 8, -6); scene.add(s); }
  const stone = mat(stoneTex()); const found = box(3.6, 1.8, 2.6, stone); found.position.set(0, -2.05, -1.1); scene.add(found);
  const slabM = new THREE.MeshStandardMaterial({ color: '#241c18', roughness: .9 }), trimM = new THREE.MeshBasicMaterial({ color: '#d8c28e' });
  for (const y of [-.25, 2.0, 4.25]) { const s = box(3.5, .25, 2.5, slabM); s.position.set(0, y, -1.1); scene.add(s); const tr = box(3.5, .025, .02, trimM); tr.position.set(0, y + .11, .16); scene.add(tr); }
  const sofaM = mat(sofaTex()), bagM = mat(bagTex());
  const cardM = new THREE.MeshBasicMaterial({ color: '#f2ece0' }), backM = new THREE.MeshBasicMaterial({ color: '#a02a2a' });
  const wallDay = [0, 1].map(f => mat(wallpaperTex(12 + f, false))), wallNight = [0, 1].map(f => mat(wallpaperTex(12 + f, true)));
  const CH = [-1.12, -.16], CZ = -1.6, TX = -.64, TZ = -1.55;   // the two chairs (x) on either side of the table, their depth
  const floors = FY.map((y0, f) => {
    const g = new THREE.Group(); g.position.y = y0; scene.add(g);
    const wood = mesh(new THREE.BoxGeometry(3.2, .02, 2.25).translate(0, .01, -1.1), mat(cobbleTex())); g.add(wood);
    const walls = [];
    const back = box(3.2, 2.0, .1, wallDay[f]); back.position.set(0, 0, -2.25); g.add(back); walls.push(back);
    for (const x of [-1.65, 1.65]) { const sw = box(.1, 2.0, 2.4, wallDay[f]); sw.position.set(x, 0, -1.1); g.add(sw); walls.push(sw); }
    const frM = new THREE.MeshStandardMaterial({ color: '#2a2018', roughness: .9 });
    const winM = null;
    // the string lights across the square (warm bulbs, drooping)
    for (let i = 0; i < 13; i++) { const x = -1.5 + i * .25, b = glow(i % 2 ? '#ffd080' : '#fff0c0', .09, 1.0); b.position.set(x, 1.86 - .1 * Math.sin(Math.PI * (i % 6.5) / 6.5), -1.9); g.add(b); }
    const woodM = mat(woodPlanks(48, 48, { pw: 48, len: 96, seed: 16 + f, nails: false, cols: ['#1e140e', '#33231a', '#4a3424', '#5e4430'] }));
    // the passage to the station at the back left (a door in the house fronts; open when she leaves)
    const doorF = box(.46, 1.1, .05, frM); doorF.position.set(-1.35, 0, -2.18); g.add(doorF);
    const doorIn = new THREE.Mesh(new THREE.PlaneGeometry(.38, 1.02), new THREE.MeshBasicMaterial({ color: '#d8c49a' })); doorIn.position.set(-1.35, .51, -2.15); g.add(doorIn);
    const door = new THREE.Mesh(new THREE.PlaneGeometry(.38, 1.02), new THREE.MeshStandardMaterial({ color: '#5a3e2a', roughness: .8 })); door.position.set(-1.35, .51, -2.14); g.add(door);
    const knob = new THREE.Mesh(new THREE.SphereGeometry(.018, 6, 4), new THREE.MeshStandardMaterial({ color: '#d8b04a', metalness: .6, roughness: .3 })); knob.position.set(-1.21, .5, -2.12); g.add(knob);
    // the wooden stall: the counter, two posts, the roof, its goods (baubles, candles, scarves folded), its sign
    const stallM = mat(woodPlanks(48, 48, { pw: 6, len: 96, seed: 40 + f, nails: false, cols: ['#2a1a10', '#44301e', '#5e442c', '#76583a'] }));
    const counter = box(.86, .82, .34, stallM); counter.position.set(TX, 0, TZ); g.add(counter);
    for (const x of [-.4, .4]) { const p = box(.05, 1.45, .05, stallM); p.position.set(TX + x, 0, TZ - .12); g.add(p); }
    const roof = box(1.0, .06, .5, new THREE.MeshStandardMaterial({ color: '#2e3a30', roughness: .8 })); roof.position.set(TX, 1.42, TZ - .05); roof.rotation.x = .25; g.add(roof);
    const snow = box(1.0, .025, .5, new THREE.MeshBasicMaterial({ color: '#dfe4ee' })); snow.position.set(TX, 1.48, TZ - .06); snow.rotation.x = .25; g.add(snow);
    const sign = box(.5, .14, .02, new THREE.MeshStandardMaterial({ color: '#7a5a34', roughness: .9 })); sign.position.set(TX, 1.22, TZ + .02); g.add(sign);
    for (const [x, c, w, h] of [[-.3, '#d8b04a', .08, .08], [-.18, '#2e6a4a', .09, .1], [-.06, '#e8e2d4', .07, .12], [.06, '#d8b04a', .08, .08], [.18, '#c4a040', .12, .06], [.3, '#3a5a8a', .1, .07]]) { const b = box(w, h, w, new THREE.MeshStandardMaterial({ color: c, roughness: .5 })); b.position.set(TX + x, .82, TZ + .04); g.add(b); }
    const stallL = new THREE.PointLight('#ffd8a8', .7, 1.4, 1.6); stallL.position.set(TX - .1, 1.3, TZ + .15); g.add(stallL);
    // the two hot chocolates (cups with a sleeve), on the counter, in their hands, or on the bench
    const cupM = new THREE.MeshStandardMaterial({ color: '#efe6d4', roughness: .6 }), sleeveM = new THREE.MeshStandardMaterial({ color: '#8a5a32', roughness: .8 });
    const cups = [0, 1].map(() => { const c = new THREE.Group(); const b = mesh(new THREE.CylinderGeometry(.035, .028, .1, 8).translate(0, .05, 0), cupM); c.add(b); const sl = mesh(new THREE.CylinderGeometry(.037, .033, .04, 8).translate(0, .05, 0), sleeveM); c.add(sl); c.visible = false; g.add(c); return c; });
    const cards = [], deck = { visible: false };
    // the suitcase by the left wall (Nico pulls it at 6 a.m.)
    const bag = new THREE.Group(); g.add(bag);
    const shell = box(.26, .38, .14, bagM); bag.add(shell);
    const handle = box(.12, .16, .02, new THREE.MeshStandardMaterial({ color: '#202024' })); handle.position.set(0, .38, 0); bag.add(handle);
    // the bench on the right (wooden slats on iron legs), the street lamp in the corner
    const ironM = new THREE.MeshStandardMaterial({ color: '#1a1c22', roughness: .6 });
    for (const x of [.1, 1.14]) { const l = box(.05, .4, .36, ironM); l.position.set(x, 0, -1.65); g.add(l); }
    const seatB = box(1.2, .05, .4, sofaM); seatB.position.set(.62, .38, -1.65); g.add(seatB);
    const backB = box(1.2, .28, .04, sofaM); backB.position.set(.62, .5, -1.86); g.add(backB);
    const facedown = box(.08, .015, .15, new THREE.MeshStandardMaterial({ color: '#16161c', roughness: .4 })); facedown.position.set(1.12, .44, -1.55); facedown.visible = false; g.add(facedown);
    const lampB = box(.045, 1.6, .045, ironM); lampB.position.set(1.45, 0, -1.9); g.add(lampB);
    const lampG = glow('#ffc070', .34, 1.0); lampG.position.set(1.45, 1.66, -1.9); g.add(lampG);
    const pend = glow('#ffd690', .01, 1.0); pend.visible = false;
    const tableL = new THREE.PointLight('#ffd8a8', .9, 2.4, 1.4); tableL.position.set(TX, 1.5, -.6); g.add(tableL);
    const lampL = new THREE.PointLight('#ffe2c0', 2.2, 3.4, 1.3); lampL.position.set(-.1, 1.4, -.45); g.add(lampL);
    const sofaL = new THREE.PointLight('#ffe8cc', 1.4, 2.6, 1.4); sofaL.position.set(.8, 1.2, -.6); g.add(sofaL);
    const hallL = new THREE.PointLight('#ffe0b0', 0, 1.8, 1.6); hallL.position.set(-1.35, 1.0, -1.7); g.add(hallL);
    // —— him, Nico ——
    const hero = makePerson({ top: 'red', bottom: 'grey', hair: 'hairDark', shoe: 'sneaker' }, {
      phone: { pose: 'phone' }, blink: { pose: 'phone', blink: 1 }, ptalk: { pose: 'phone', mouth: 1 },
      sit: { pose: 'sit', smile: 1 }, sitN: { pose: 'sit' }, stalk0: { pose: 'sittalk', mouth: 1 }, stalkT: { pose: 'talk', mouth: 1, smile: 1 },
      stalk: { pose: 'sittalk', mouth: 1, smile: 1 }, spoint: { pose: 'sitpoint', smile: 1 }, sclap: { pose: 'sitclap', smile: 1 },
      stand: { pose: 'stand', smile: 1 }, talkS: { pose: 'talk', mouth: 1, smile: 1, scarf: 1 }, standF: { pose: 'stand', smile: 1, scarf: 1 }, cheer: { pose: 'clap', smile: 1, scarf: 1 },
      hold: { pose: 'push', smile: 1, scarf: 1 }, holdW: { pose: 'push', wink: 1, smile: 1, scarf: 1 }, ...WALK,
    });
    const nico = makePerson({ top: 'green', bottom: 'jean', hair: 'hairBrown', hairStyle: 'bun', shoe: 'sneaker' }, {
      stand: { pose: 'stand' }, standS: { pose: 'stand', smile: 1 }, talk: { pose: 'talk', mouth: 1, smile: 1 }, talk0: { pose: 'talk', smile: 1 },
      sad: { pose: 'stand', blink: 1 }, sit: { pose: 'sit' }, sitS: { pose: 'sit', smile: 1 }, stalk: { pose: 'sittalk', mouth: 1, smile: 1 }, sclap: { pose: 'sitclap', smile: 1 },
      wave: { pose: 'wave', smile: 1 }, waveT: { pose: 'wave', mouth: 1, smile: 1 }, clap: { pose: 'clap', smile: 1 }, ...WALK,
    });
    for (const P of [hero, nico]) { P.shadow.visible = false; g.add(P.root); }
    const phoneL = new THREE.PointLight('#8fc0ff', 1.0, 1.4, 2); g.add(phoneL);
    return { g, walls, door, hallL, cards, deck, cups, bag, facedown, hero, nico, phoneL };
  });
  scene.add(new THREE.HemisphereLight('#7080b0', '#1c1418', 1.3));
  const fill = new THREE.PointLight('#c0c8e8', 3.0, 20, 1.2); fill.position.set(0, 2.3, 5); scene.add(fill);
  const _v = new THREE.Vector3(), alt = (t, r, k = 0) => Math.floor(t * r + k) % 2;
  // where everyone is: him on the bench, then at the stall (right); her in front of him, at the stall (left), on the bench
  const HS = [.95, 0, -1.55], HC = [TX + .42, 0, -1.2], NC = [TX - .4, 0, -1.2], NB = [.3, 0, -1.55];
  const N0 = [.22, 0, -1.15], BYBAG = [-1.2, 0, -1.25], DOOR = [-1.35, 0, -2.0], HD = [-.42, 0, -1.2];
  const path = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)];
  // the cards: dealt hands (two fans of 3 in front of each chair, the pile between) or the solitaire row
  const HAND = [[-.2, .1], [-.15, .11], [-.1, .1], [.1, .1], [.15, .11], [.2, .1], [-.04, .02], [0, .03], [.04, .02]];
  const SOLO = [[-.2, .02], [-.1, .02], [0, .02], [.1, .02], [.2, .02], [-.15, .12], [-.05, .12], [.05, .12], [.15, .12]];

  const cupAt = (C, p) => { C.visible = !!p; if (p) C.position.set(...p); };
  function update(t, shot, cam, post, renderer) {
    const u = eio(seg(t, 0, T.end)); cam.position.set(0, 2.17, lerp(13.2, 12.9, u)); cam.lookAt(0, 2.17, -1); cam.fov = 24.0; cam.updateProjectionMatrix();
    const ph = phaseAt(t), verdict = t >= T.verdict;
    floors.forEach((F, f) => {
      const up = f === 0, H = F.hero, N = F.nico;
      F.walls.forEach(w => { w.material = ph ? wallNight[f] : wallDay[f]; });
      F.facedown.visible = false; N.root.visible = true;
      let hp = HS, hf = t % 2.9 < .1 ? 'blink' : 'phone', hflip = false, np = N0, nf = 'talk0', nflip = false;
      let bagAt = [N0[0] - .3, 0, N0[2] - .05], c0 = null, c1 = null;
      const dOpen = up && ph === 1 && t >= T.leave + .2 && t < T.leave + 1.3; F.door.visible = !dOpen; F.hallL.intensity = dOpen ? 1.2 : 0;
      if (ph === 0) {
        if (t < T.capOut) nf = alt(t, 3) ? 'talk' : 'talk0';
        if (up) {
          if (t >= T.rep && t < T.rep + 1.2 && alt(t, 3)) hf = 'ptalk';
          if (t >= T.capOut && t < T.turn) nf = 'standS';
          if (t >= T.turn) {   // she goes to the stall alone, buys two hot chocolates, sits at the other end of the bench
            const k = seg(t, T.turn, T.again2 - .1); np = k < 1 ? path(N0, NC, eio(k)) : NC; nflip = k < 1; nf = k < 1 ? walkFrame(t) : 'standS';
            if (t >= T.again2) { c0 = [TX - .1, .82, TZ + .1]; c1 = [TX + .02, .82, TZ + .1]; }
            if (t >= T.again3) { const k2 = seg(t, T.again3, T.again3 + .8); np = k2 < 1 ? path(NC, NB, eio(k2)) : [NB[0], .02, NB[2]]; nflip = false; nf = k2 < 1 ? walkFrame(t) : 'sit'; c0 = [np[0] - .1, k2 < 1 ? .55 : .5, np[2] + .1]; c1 = [np[0] + .17, k2 < 1 ? .55 : .41, -1.6]; }
          }
        } else {
          if (t >= T.lock) { hf = 'sitN'; F.facedown.visible = true; }
          if (t >= T.down) hf = 'sit';
          if (t >= T.go) {   // to the stall together: the hot chocolates, the scarf she buys him, their laughter
            const k = seg(t, T.go, T.sitDown); hp = k < 1 ? path(HS, HC, eio(k)) : HC; hf = k < 1 ? walkFrame(t) : 'stand'; hflip = true;
            np = k < 1 ? path(N0, NC, eio(k)) : NC; nf = k < 1 ? walkFrame(t + .2) : 'standS'; nflip = false;
            if (t >= T.deal) { c0 = [hp[0] - .13, .62, hp[2] + .06]; c1 = [np[0] + .13, .62, np[2] + .06]; nf = alt(t, 2.2, 1) ? 'talk' : 'standS'; }
            if (t >= T.rep && t < T.repEnd && alt(t, 4)) hf = t >= T.again2 ? 'talkS' : 'stalkT';
            if (t >= T.again2) { if (hf === 'stand') hf = 'standF'; }
            if ((t >= T.again2 && t < T.again2 + .7) || (t >= T.again3 && t < T.again3 + .7)) { nf = alt(t, 4) ? 'clap' : 'talk'; }
          }
          bagAt = [N0[0] - .3, 0, N0[2] - .05]; if (t >= T.go) bagAt = [1.3, 0, -1.45];
        }
      } else {
        // 6 p.m.: her train; she stands by her suitcase
        np = BYBAG; nf = 'standS'; nflip = false; bagAt = [-1.3, 0, -1.25];
        if (t >= T.um && t < T.um + 1.6) nf = alt(t, 3) ? 'talk' : 'talk0';
        if (up) {
          // he scrolls on the bench, the two cold cups beside him; she leaves alone by the passage; he looks up
          hf = t < T.wake ? (t % 2.9 < .1 ? 'blink' : 'phone') : (verdict && t < T.verdict + 1.6 && alt(t, 3) ? 'stalk0' : 'sitN');
          c0 = [.5, .41, -1.6]; c1 = [.62, .41, -1.6];
          if (t >= T.leave) {
            const k = seg(t, T.leave, T.leave + .9); np = path(BYBAG, DOOR, eio(k)); nf = k < 1 ? walkFrame(t) : 'stand'; nflip = true;
            bagAt = [np[0] + .14, 0, np[2] + .04];
            if (t >= T.leave + 1.0) N.root.visible = false;
          }
          if (t >= T.leave + 1.0) bagAt = null;
        } else {
          // he carries her suitcase, the scarf around his neck; she waves; the wink
          hp = HD; hf = 'hold'; hflip = true; bagAt = [HD[0] - .24, 0, HD[2] + .02];
          if (verdict && t < T.verdict + 2.2) nf = alt(t, 3) ? 'waveT' : 'wave';
          if (t >= T.spin) nf = alt(t, 4) ? 'clap' : 'standS';
          if (t >= T.wink && t < T.wink + .7) hf = 'holdW';
        }
      }
      H.root.position.set(...hp); H.frame(hf); H.face(cam, hflip);
      N.root.position.set(...np); N.frame(nf); N.face(cam, nflip);
      cupAt(F.cups[0], c0); cupAt(F.cups[1], c1);
      F.bag.visible = !!bagAt; if (bagAt) F.bag.position.set(...bagAt);
      const lit = ['phone', 'blink', 'ptalk'].includes(hf);
      F.phoneL.intensity = lit ? 1.0 : 0; if (lit) F.phoneL.position.copy(H.local(25, 18)).add(_v.set(.2, .05, .2));
    });
    post.dof.focus = cam.position.distanceTo(_v.set(0, 2.1, -1.0)); post.dof.aper = 2; post.dof.maxCoc = 3;
    renderer.toneMappingExposure = 1.25; post.bloom.strength = .3; post.bloom.threshold = .88;
  }
  return { scene, update };
}
