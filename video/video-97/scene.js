// "Le dernier match de papa": the cut-away amateur football ground, two identical floors. The fence and the trees at the
// back, a goal on the left with its net, a wooden bench (the stand) on the right, the floodlight pole in the corner, the
// gate at the back left. His father (green goalkeeper's jersey) plays his last match after 25 years.
// Phase 0, the match: upstairs he scrolls on the bench ("Ouais, ouais…") while his father makes three saves. Downstairs he
// locks his phone, stands in the front row with his scarf and cheers each save.
// Phase 1, full time (dusk, the floodlights on): upstairs his father sits alone at the other end of the bench, his gloves
// beside him; downstairs his father hands him his gloves; he winks.
import * as THREE from 'three';
import { PX, ramp, h2, fbm, glow, woodPlanks, texOf } from './px.js';
import { mat, mesh, box } from './kit.js';
import { makePerson, walkFrame, WALK } from './people.js';
import { T, phaseAt } from './story.js';
import { seg, eio, lerp } from '/core/lib.js';

const FY = [2.25, 0];   // floor heights: [upstairs, downstairs]
function stoneTex() { const P = new PX(64, 32), R = ramp(['#1a1816', '#2a2622', '#3a342e', '#4a433a'], .45); P.fill((x, y) => { const row = y >> 3, off = (row % 2) * 6, edge = (y % 8 === 0) || ((x + off) % 12 === 0); return R(edge ? .15 : .5 + (h2(x >> 2, y >> 2, 3) - .5) * .4, x, y); }); return P.done(); }
// the back of the ground: the sky (grey afternoon, or dusk), the tree line, the wooden fence
function wallpaperTex(s, night) { const P = new PX(64, 64), Rt = ramp(['#0e1a12', '#18281c', '#223a26', '#2e4a30'], .45), Rf = ramp(['#2a2016', '#3c2e1e', '#4e3c28', '#604a32'], .45);
  P.fill((x, y) => { const k = y / 22;
    if (y < 22 + Math.round((fbm(x * .15, 1, s) - .5) * 10)) return night ? [96 - k * 40, 70 - k * 20, 90 + k * 10] : [150 - k * 30, 162 - k * 26, 178 - k * 20];
    if (y < 36) return Rt(.5 + (fbm(x * .3, y * .3, s) - .5) * .5, x, y);
    return Rf(x % 6 === 0 ? .15 : .55 + (h2(x, y, s) - .5) * .2, x, y); }); return P.done(); }
// the pitch: mown stripes, a white line
function cobbleTex() { const P = new PX(64, 48), R = ramp(['#1a3a1c', '#24502a', '#2e6434', '#3a7640'], .45); P.fill((x, y) => { if (y === 40) return [210, 214, 200]; return R(((x >> 3) % 2 ? .45 : .62) + (h2(x, y, 7) - .5) * .12, x, y); }); return P.done(); }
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
    const GX = -.75;
    const walls = [];
    const back = box(3.2, 2.0, .1, wallDay[f]); back.position.set(0, 0, -2.25); g.add(back); walls.push(back);
    for (const x of [-1.65, 1.65]) { const sw = box(.1, 2.0, 2.4, wallDay[f]); sw.position.set(x, 0, -1.1); g.add(sw); walls.push(sw); }
    const frM = new THREE.MeshStandardMaterial({ color: '#2a2018', roughness: .9 });
    const winM = null;
    // the floodlights in the two back corners (on at full time)
    const flood = [-1.45, 1.45].map(x => { const b = glow('#f4f8ff', .3, 1.0); b.position.set(x, 1.9, -2.1); g.add(b); return b; });
    const woodM = mat(woodPlanks(48, 48, { pw: 48, len: 96, seed: 16 + f, nails: false, cols: ['#1e140e', '#33231a', '#4a3424', '#5e4430'] }));
    // the gate in the fence at the back left (closed)
    const doorF = box(.46, 1.1, .05, frM); doorF.position.set(-1.35, 0, -2.18); g.add(doorF);
    const doorIn = new THREE.Mesh(new THREE.PlaneGeometry(.38, 1.02), new THREE.MeshBasicMaterial({ color: '#d8c49a' })); doorIn.position.set(-1.35, .51, -2.15); g.add(doorIn);
    const door = new THREE.Mesh(new THREE.PlaneGeometry(.38, 1.02), new THREE.MeshStandardMaterial({ color: '#5a3e2a', roughness: .8 })); door.position.set(-1.35, .51, -2.14); g.add(door);
    const knob = new THREE.Mesh(new THREE.SphereGeometry(.018, 6, 4), new THREE.MeshStandardMaterial({ color: '#d8b04a', metalness: .6, roughness: .3 })); knob.position.set(-1.21, .5, -2.12); g.add(knob);
    // the goal on the left: two white posts, the crossbar, the net behind (a grid)
    const postM = new THREE.MeshStandardMaterial({ color: '#f0f0ec', roughness: .5 });
    for (const x of [-.42, .42]) { const p = box(.045, .86, .045, postM); p.position.set(GX + x, 0, -1.85); g.add(p); }
    const bar = box(.89, .045, .045, postM); bar.position.set(GX, .84, -1.85); g.add(bar);
    const netT = (() => { const P = new PX(32, 16); P.fill((x, y) => (x % 3 === 0 || y % 3 === 0) ? [200, 204, 210] : [22, 40, 26]); return texOf(P.done()); })();
    const net = new THREE.Mesh(new THREE.PlaneGeometry(.86, .84), new THREE.MeshBasicMaterial({ map: netT, color: '#9a9a9a' })); net.position.set(GX, .42, -2.05); g.add(net);
    const stallL = new THREE.PointLight('#e8f0ff', .15, 1.6, 1.6); stallL.position.set(GX, 1.3, -1.2); g.add(stallL);
    // the ball (white with dark patches), his gloves (two padded boxes)
    const ball = new THREE.Group(); g.add(ball);
    ball.add(mesh(new THREE.SphereGeometry(.05, 10, 8), new THREE.MeshStandardMaterial({ color: '#f4f4f0', roughness: .5 })));
    for (const [x, y] of [[.03, .02], [-.025, .03], [0, -.035]]) { const p = mesh(new THREE.SphereGeometry(.016, 6, 4), new THREE.MeshBasicMaterial({ color: '#1a1a1e' })); p.position.set(x, y, .04); ball.add(p); }
    const gloveM = new THREE.MeshStandardMaterial({ color: '#d8e0e8', roughness: .6 }), cuffM = new THREE.MeshStandardMaterial({ color: '#2e6a4a', roughness: .6 });
    const cups = [0, 1].map(() => { const c = new THREE.Group(); c.add(box(.08, .1, .04, gloveM)); const cf = box(.08, .03, .045, cuffM); c.add(cf); c.visible = false; g.add(c); return c; });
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
    const tableL = new THREE.PointLight('#ffd8a8', .45, 2.4, 1.4); tableL.position.set(TX, 1.5, -.6); g.add(tableL);
    const lampL = new THREE.PointLight('#ffe2c0', 2.2, 3.4, 1.3); lampL.position.set(-.1, 1.4, -.45); g.add(lampL);
    const sofaL = new THREE.PointLight('#ffe8cc', 1.4, 2.6, 1.4); sofaL.position.set(.8, 1.2, -.6); g.add(sofaL);
    const hallL = new THREE.PointLight('#ffe0b0', 0, 1.8, 1.6); hallL.position.set(-1.35, 1.0, -1.7); g.add(hallL);
    // —— him, Nico ——
    const hero = makePerson({ top: 'red', bottom: 'grey', hair: 'hairDark', shoe: 'sneaker' }, {
      phone: { pose: 'phone' }, blink: { pose: 'phone', blink: 1 }, ptalk: { pose: 'phone', mouth: 1 },
      sit: { pose: 'sit', smile: 1 }, sitN: { pose: 'sit' }, stalk0: { pose: 'sittalk', mouth: 1 }, stalkT: { pose: 'talk', mouth: 1, smile: 1 },
      stalk: { pose: 'sittalk', mouth: 1, smile: 1 }, spoint: { pose: 'sitpoint', smile: 1 }, sclap: { pose: 'sitclap', smile: 1 },
      stand: { pose: 'stand', smile: 1 }, talkS: { pose: 'talk', mouth: 1, smile: 1, scarf: 1 }, standF: { pose: 'stand', smile: 1, scarf: 1 }, cheer: { pose: 'clap', smile: 1, scarf: 1 }, waveF: { pose: 'wave', mouth: 1, smile: 1, scarf: 1 },
      hold: { pose: 'push', smile: 1, scarf: 1 }, holdW: { pose: 'push', wink: 1, smile: 1, scarf: 1 }, ...WALK,
    });
    const nico = makePerson({ top: 'green', bottom: 'grey', hair: 'hairDark', beard: 1, shoe: 'sneaker' }, {
      stand: { pose: 'stand' }, standS: { pose: 'stand', smile: 1 }, talk: { pose: 'talk', mouth: 1, smile: 1 }, talk0: { pose: 'talk', smile: 1 },
      sad: { pose: 'stand', blink: 1 }, sit: { pose: 'sit' }, sitS: { pose: 'sit', smile: 1 }, stalk: { pose: 'sittalk', mouth: 1, smile: 1 }, sclap: { pose: 'sitclap', smile: 1 },
      wave: { pose: 'wave', smile: 1 }, waveT: { pose: 'wave', mouth: 1, smile: 1 }, clap: { pose: 'clap', smile: 1 }, push: { pose: 'push', smile: 1 }, ...WALK,
    });
    for (const P of [hero, nico]) { P.shadow.visible = false; g.add(P.root); }
    const phoneL = new THREE.PointLight('#8fc0ff', 1.0, 1.4, 2); g.add(phoneL);
    return { g, walls, door, hallL, cards, deck, cups, ball, flood, bag, facedown, hero, nico, phoneL };
  });
  scene.add(new THREE.HemisphereLight('#7080b0', '#1c1418', 1.3));
  const fill = new THREE.PointLight('#c0c8e8', 3.0, 20, 1.2); fill.position.set(0, 2.3, 5); scene.add(fill);
  const _v = new THREE.Vector3(), alt = (t, r, k = 0) => Math.floor(t * r + k) % 2;
  // where everyone is: him on the bench, then in the front row; his father in front of him, in the goal, on the bench
  const HS = [.95, 0, -1.55], HF = [.05, 0, -1.15], GK = [-.75, 0, -1.45], NB = [.3, .02, -1.55], ND = [-.55, 0, -1.2], GX = -.75;
  const SAVES = [T.deal, T.again2, T.again3];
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
      let bagAt = null, c0 = null, c1 = null, ballAt = null;
      F.flood.forEach(fl => { fl.visible = ph === 1; });
      const dOpen = false; F.door.visible = true; F.hallL.intensity = 0;
      if (ph === 0) {
        if (t < T.capOut) nf = alt(t, 3) ? 'talk' : 'talk0';
        // his father goes into the goal (both floors) and makes three saves: the ball shot from the pitch into his hands
        if (t >= T.go) {
          const k = seg(t, T.go, T.sitDown + .3); np = k < 1 ? path(N0, GK, eio(k)) : GK; nflip = k < 1; nf = k < 1 ? walkFrame(t + .2) : 'standS';
          for (const sv of SAVES) {
            if (t >= sv - .45 && t < sv) { const kb = eio(seg(t, sv - .45, sv)); ballAt = [lerp(.4, GK[0] + .22, kb), lerp(.06, .85, kb) + Math.sin(Math.PI * kb) * .2, lerp(-.4, GK[2] + .06, kb)]; nf = 'push'; }
            if (t >= sv && t < sv + .5) { ballAt = [GK[0] + .22, .85, GK[2] + .06]; nf = 'push'; }
          }
        }
        if (up) {
          if (t >= T.rep && t < T.rep + 1.2 && alt(t, 3)) hf = 'ptalk';
        } else {
          if (t >= T.lock) { hf = 'sitN'; F.facedown.visible = true; }
          if (t >= T.down) hf = 'sit';
          if (t >= T.go) {   // to the front row, his scarf on; he cheers each save
            const k = seg(t, T.go, T.sitDown); hp = k < 1 ? path(HS, HF, eio(k)) : HF; hf = k < 1 ? walkFrame(t) : 'standF'; hflip = true;
            for (const sv of SAVES) if (t >= sv && t < sv + .8) hf = alt(t, 4) ? 'cheer' : 'standF';
            if (t >= T.rep && t < T.repEnd && alt(t, 3) && hf === 'standF') hf = 'talkS';
          }
        }
      } else {
        // full time: the floodlights on
        if (up) {
          // his father alone at the other end of the bench, his gloves beside him; the son still on his phone
          np = NB; nf = t % 2.6 < .12 ? 'sit' : 'sitS'; nf = 'sit'; nflip = false;
          if (t >= T.um && t < T.um + 1.8) nf = alt(t, 3) ? 'stalk' : 'sit';
          if (verdict && t < T.verdict + 1.8) nf = alt(t, 3) ? 'stalk' : 'sit';
          hf = t < T.wake ? (t % 2.9 < .1 ? 'blink' : 'phone') : 'sitN';
          c0 = [.58, .47, -1.5]; c1 = [.68, .47, -1.5];
        } else {
          // his father hands him his gloves; the wink; the claps
          np = ND; nf = 'standS'; hp = HF; hf = 'standF'; hflip = true;
          if (t >= T.um && t < T.um + 1.8) nf = alt(t, 3) ? 'talk' : 'talk0';
          if (verdict && t < T.verdict + 2.2) nf = alt(t, 3) ? 'talk' : 'talk0';
          const give = t >= T.verdict + .6;
          if (!give) { c0 = [ND[0] + .2, .78, ND[2] + .06]; c1 = [ND[0] + .29, .78, ND[2] + .06]; if (verdict) nf = 'push'; }
          else { c0 = [HF[0] - .2, .78, HF[2] + .06]; c1 = [HF[0] - .29, .78, HF[2] + .06]; hf = 'hold'; }
          if (t >= T.spin) nf = alt(t, 4) ? 'clap' : 'standS';
          if (t >= T.wink && t < T.wink + .7) hf = 'holdW';
        }
      }
      F.ball.visible = !!ballAt; if (ballAt) F.ball.position.set(...ballAt);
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
