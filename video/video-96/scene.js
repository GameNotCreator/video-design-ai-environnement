// "Les échecs de papi": the cut-away house, two identical floors, Papi's living room. The sofa on the right under the
// window, the floor lamp in the corner, a small table with two chairs on the left (the chessboard on it), the door at the
// back left. Papi (white hair, glasses, mustard cardigan) sets up the board every Sunday.
// Phase 0, Sunday 3 p.m.: upstairs his grandson scrolls on the sofa ("Après, papi."); Papi sits alone and plays against
// himself. Downstairs he locks his phone, they sit at the table and play, three games, the pieces set up again each time.
// Phase 1, one month later: upstairs the board is back in its box on the table, Papi sits alone, the grandson scrolls;
// downstairs the board is out, he checkmates Papi, who claps; he winks.
import * as THREE from 'three';
import { PX, ramp, h2, fbm, glow, woodPlanks, texOf } from './px.js';
import { mat, mesh, box } from './kit.js';
import { makePerson, walkFrame, WALK } from './people.js';
import { T, phaseAt } from './story.js';
import { seg, eio, lerp } from '/core/lib.js';

const FY = [2.25, 0];   // floor heights: [upstairs, downstairs]
function stoneTex() { const P = new PX(64, 32), R = ramp(['#1a1816', '#2a2622', '#3a342e', '#4a433a'], .45); P.fill((x, y) => { const row = y >> 3, off = (row % 2) * 6, edge = (y % 8 === 0) || ((x + off) % 12 === 0); return R(edge ? .15 : .5 + (h2(x >> 2, y >> 2, 3) - .5) * .4, x, y); }); return P.done(); }
// a warm green wallpaper (Papi's house)
function wallpaperTex(s) { const P = new PX(64, 64), R = ramp(['#2e3a2a', '#3a4a34', '#46583e', '#526648'], .45); P.fill((x, y) => { const f = (y % 16 === 0); return f ? [96, 112, 80] : R(.55 + (fbm(x * .2, y * .2, s) - .5) * .15 + (h2(x, y, s) - .5) * .08, x, y); }); return P.done(); }
function sofaTex() { const P = new PX(32, 16), R = ramp(['#1e2a3a', '#2a3a50', '#3a4c66', '#4a5e7a'], .45); P.fill((x, y) => R(.5 + (h2(x, y, 5) - .5) * .25 - (x % 8 === 0 ? .2 : 0), x, y)); return P.done(); }
function bagTex() { const P = new PX(16, 24), R = ramp(['#2a0e10', '#4a1a1c', '#5e2426', '#743234'], .45); P.fill((x, y) => R((x === 3 || x === 12) ? .2 : .55 + (h2(x, y, 9) - .5) * .2, x, y)); return P.done(); }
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
  const cardM = new THREE.MeshStandardMaterial({ color: '#efe6d2', roughness: .5 }), darkM = new THREE.MeshStandardMaterial({ color: '#2a1e18', roughness: .5 }), backM = new THREE.MeshStandardMaterial({ color: '#6a4024', roughness: .7 });
  const boardT = (() => { const P = new PX(16, 16); P.fill((x, y) => ((x >> 1) + (y >> 1)) % 2 ? [70, 46, 30] : [214, 192, 150]); return texOf(P.done()); })();
  const winNight = texOf(windowTex(false)), winDawn = texOf(windowTex(true));
  const CH = [-1.12, -.16], CZ = -1.6, TX = -.64, TZ = -1.55;   // the two chairs (x) on either side of the table, their depth
  const floors = FY.map((y0, f) => {
    const g = new THREE.Group(); g.position.y = y0; scene.add(g);
    const wood = mesh(new THREE.BoxGeometry(3.2, .02, 2.25).translate(0, .01, -1.1), mat(woodPlanks(96, 64, { pw: 6, len: 48, seed: 13 + f, cols: ['#1a120e', '#2c1e16', '#43301f', '#5a4128', '#6e5032'] }))); g.add(wood);
    const rug = box(1.3, .006, .7, new THREE.MeshStandardMaterial({ color: '#5a3030', roughness: 1 })); rug.position.set(.55, .02, -1.25); g.add(rug);
    const wM = mat(wallpaperTex(12 + f));
    const back = box(3.2, 2.0, .1, wM); back.position.set(0, 0, -2.25); g.add(back);
    for (const x of [-1.65, 1.65]) { const sw = box(.1, 2.0, 2.4, wM); sw.position.set(x, 0, -1.1); g.add(sw); }
    const frM = new THREE.MeshStandardMaterial({ color: '#2a2018', roughness: .9 });
    const winM = new THREE.MeshBasicMaterial({ map: winNight, color: '#d0d0d0' });
    const win = new THREE.Mesh(new THREE.PlaneGeometry(.6, .5), winM); win.position.set(.6, 1.42, -2.19); g.add(win);
    for (const [w, h, x, y] of [[.68, .05, .6, 1.67], [.68, .05, .6, 1.17], [.05, .55, .28, 1.42], [.05, .55, .92, 1.42], [.6, .03, .6, 1.42]]) { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, .05), frM); b.position.set(x, y, -2.18); g.add(b); }
    // a poster on the wall above the table (a plain mountain print, no brand)
    const post = new THREE.Mesh(new THREE.PlaneGeometry(.36, .26), new THREE.MeshBasicMaterial({ color: '#7a8aa0' })); post.position.set(-.62, 1.35, -2.19); g.add(post);
    const peak = new THREE.Mesh(new THREE.CircleGeometry(.1, 3), new THREE.MeshBasicMaterial({ color: '#e8e4dc' })); peak.position.set(-.62, 1.3, -2.185); peak.rotation.z = Math.PI / 2; g.add(peak);
    const woodM = mat(woodPlanks(48, 48, { pw: 48, len: 96, seed: 16 + f, nails: false, cols: ['#1e140e', '#33231a', '#4a3424', '#5e4430'] }));
    // the door at the back left (closed)
    const doorF = box(.46, 1.1, .05, frM); doorF.position.set(-1.35, 0, -2.18); g.add(doorF);
    const doorIn = new THREE.Mesh(new THREE.PlaneGeometry(.38, 1.02), new THREE.MeshBasicMaterial({ color: '#d8c49a' })); doorIn.position.set(-1.35, .51, -2.15); g.add(doorIn);
    const door = new THREE.Mesh(new THREE.PlaneGeometry(.38, 1.02), new THREE.MeshStandardMaterial({ color: '#5a3e2a', roughness: .8 })); door.position.set(-1.35, .51, -2.14); g.add(door);
    const knob = new THREE.Mesh(new THREE.SphereGeometry(.018, 6, 4), new THREE.MeshStandardMaterial({ color: '#d8b04a', metalness: .6, roughness: .3 })); knob.position.set(-1.21, .5, -2.12); g.add(knob);
    // the two chairs behind the table
    CH.forEach(x => { const c = new THREE.Group(); c.position.set(x, 0, CZ); g.add(c);
      for (const [lx, lz] of [[-.13, -.13], [.13, -.13], [-.13, .13], [.13, .13]]) { const l = box(.03, .42, .03, woodM); l.position.set(lx, 0, lz); c.add(l); }
      const seat = box(.32, .04, .32, woodM); seat.position.set(0, .42, 0); c.add(seat);
      const bk = box(.32, .5, .04, woodM); bk.position.set(0, .46, -.14); c.add(bk); });
    // the table: top and four legs; the cards on it
    const top = box(.56, .04, .4, woodM); top.position.set(TX, .48, TZ); g.add(top);
    for (const [lx, lz] of [[-.24, -.16], [.24, -.16], [-.24, .16], [.24, .16]]) { const l = box(.035, .48, .035, woodM); l.position.set(TX + lx, 0, TZ + lz); g.add(l); }
    // the chessboard (tilted to the camera, as the style needs), its pieces, and its wooden box (closed, one month later)
    const board = new THREE.Mesh(new THREE.PlaneGeometry(.34, .3), new THREE.MeshBasicMaterial({ map: boardT, color: '#d8d8d8' })); board.rotation.x = -.55; board.position.set(TX, .56, TZ + .02); g.add(board);
    const deck = box(.34, .07, .2, backM); deck.position.set(TX, .5, TZ); g.add(deck);
    const cards = []; for (let i = 0; i < 9; i++) { const c = mesh(new THREE.CylinderGeometry(.014, .02, .06, 6).translate(0, .03, 0), i % 2 ? darkM : cardM); const hd = mesh(new THREE.SphereGeometry(.016, 6, 4).translate(0, .07, 0), i % 2 ? darkM : cardM); c.add(hd); c.visible = false; g.add(c); cards.push(c); }
    // (unused here: no suitcase)
    const bag = new THREE.Group(); g.add(bag);
    const shell = box(.26, .38, .14, bagM); bag.add(shell);
    const handle = box(.12, .16, .02, new THREE.MeshStandardMaterial({ color: '#202024' })); handle.position.set(0, .38, 0); bag.add(handle);
    // the sofa on the right, the floor lamp in the corner
    const base = box(1.2, .38, .55, sofaM); base.position.set(.62, 0, -1.65); g.add(base);
    const cush = box(1.14, .06, .5, sofaM); cush.position.set(.62, .38, -1.62); g.add(cush);
    const sb = box(1.2, .5, .14, sofaM); sb.position.set(.62, .38, -1.9); g.add(sb);
    for (const x of [.02, 1.22]) { const a = box(.12, .22, .55, sofaM); a.position.set(x, .38, -1.65); g.add(a); }
    const facedown = box(.08, .015, .15, new THREE.MeshStandardMaterial({ color: '#16161c', roughness: .4 })); facedown.position.set(1.12, .45, -1.55); facedown.visible = false; g.add(facedown);
    const lampB = box(.04, 1.3, .04, new THREE.MeshStandardMaterial({ color: '#202028' })); lampB.position.set(1.45, 0, -1.9); g.add(lampB);
    const lampG = glow('#ffc070', .32, 1.0); lampG.position.set(1.45, 1.38, -1.9); g.add(lampG);
    // a pendant over the table (warm), lights in front of the characters so the sprites are lit
    const pend = glow('#ffd690', .22, 1.0); pend.position.set(TX, 1.5, TZ - .1); g.add(pend);
    const tableL = new THREE.PointLight('#ffd8a8', 1.6, 2.4, 1.4); tableL.position.set(TX, 1.1, -1.0); g.add(tableL);
    const lampL = new THREE.PointLight('#ffe2c0', 2.2, 3.4, 1.3); lampL.position.set(-.1, 1.4, -.45); g.add(lampL);
    const sofaL = new THREE.PointLight('#ffe8cc', 1.4, 2.6, 1.4); sofaL.position.set(.8, 1.2, -.6); g.add(sofaL);
    const hallL = new THREE.PointLight('#ffe0b0', 0, 1.8, 1.6); hallL.position.set(-1.35, 1.0, -1.7); g.add(hallL);
    // —— him, Papi ——
    const hero = makePerson({ top: 'red', bottom: 'grey', hair: 'hairDark', shoe: 'sneaker' }, {
      phone: { pose: 'phone' }, blink: { pose: 'phone', blink: 1 }, ptalk: { pose: 'phone', mouth: 1 },
      sit: { pose: 'sit', smile: 1 }, sitN: { pose: 'sit' }, sitW: { pose: 'sit', wink: 1, smile: 1 },
      stalk: { pose: 'sittalk', mouth: 1, smile: 1 }, spoint: { pose: 'sitpoint', smile: 1 }, sclap: { pose: 'sitclap', smile: 1 },
      stand: { pose: 'stand', smile: 1 }, standW: { pose: 'stand', wink: 1, smile: 1 }, hold: { pose: 'push', smile: 1 }, holdW: { pose: 'push', wink: 1, smile: 1 }, ...WALK,
    });
    const nico = makePerson({ skin: 'skinOld', top: 'mustard', bottom: 'grey', hair: 'hairWhite', glasses: 1, shoe: 'shoe' }, {
      stand: { pose: 'stand' }, standS: { pose: 'stand', smile: 1 }, talk: { pose: 'talk', mouth: 1, smile: 1 }, talk0: { pose: 'talk', smile: 1 },
      sad: { pose: 'stand', blink: 1 }, sit: { pose: 'sit' }, sitS: { pose: 'sit', smile: 1 }, stalk: { pose: 'sittalk', mouth: 1, smile: 1 }, sclap: { pose: 'sitclap', smile: 1 },
      wave: { pose: 'wave', smile: 1 }, waveT: { pose: 'wave', mouth: 1, smile: 1 }, clap: { pose: 'clap', smile: 1 }, ...WALK,
    });
    for (const P of [hero, nico]) { P.shadow.visible = false; g.add(P.root); }
    const phoneL = new THREE.PointLight('#8fc0ff', 1.0, 1.4, 2); g.add(phoneL);
    return { g, winM, door, hallL, cards, deck, board, bag, facedown, hero, nico, phoneL };
  });
  scene.add(new THREE.HemisphereLight('#7080b0', '#1c1418', 1.3));
  const fill = new THREE.PointLight('#c0c8e8', 3.0, 20, 1.2); fill.position.set(0, 2.3, 5); scene.add(fill);
  const _v = new THREE.Vector3(), alt = (t, r, k = 0) => Math.floor(t * r + k) % 2;
  // where everyone is: him on the sofa, then on the right chair; Papi in front of him, then on the left chair
  const HS = [.95, 0, -1.55], HC = [CH[1], .02, CZ + .1], NC = [CH[0], .02, CZ + .1];
  const N0 = [.22, 0, -1.15], BYBAG = [-1.2, 0, -1.25], DOOR = [-1.35, 0, -2.0], HD = [-.42, 0, -1.2];
  const path = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)];
  // the cards: dealt hands (two fans of 3 in front of each chair, the pile between) or the solitaire row
  // the pieces on the board [x, z]: the start (two rows), the middle game, an exchange, the checkmate
  const HAND = [[-.12, .1], [-.12, -.08], [-.04, .1], [-.04, -.08], [.04, .1], [.04, -.08], [.12, .1], [.12, -.08], [0, .1]];
  const MID = [[-.1, .05], [-.06, -.04], [-.02, .08], [0, 0], [.06, .06], [.04, -.06], [.12, .1], [.1, -.02], [-.12, .1]];
  const SOLO = [[-.08, .02], [-.12, -.06], [.02, .08], [.02, -.02], [.1, .04], [-.02, -.08], [.14, .1], [.08, -.06], [-.14, .1]];
  const MATE = [[.06, .02], [.1, -.08], [-.04, .06], [.12, -.04], [.02, .1], [-.06, -.06], [.14, .08], [.08, -.08], [-.1, .1]];

  function update(t, shot, cam, post, renderer) {
    const u = eio(seg(t, 0, T.end)); cam.position.set(0, 2.17, lerp(13.2, 12.9, u)); cam.lookAt(0, 2.17, -1); cam.fov = 24.0; cam.updateProjectionMatrix();
    const ph = phaseAt(t), verdict = t >= T.verdict;
    floors.forEach((F, f) => {
      const up = f === 0, H = F.hero, N = F.nico;
      F.winM.map = ph ? winDawn : winNight;
      F.facedown.visible = false; N.root.visible = true; F.deck.visible = false; F.board.visible = true;
      let hp = HS, hf = t % 2.9 < .1 ? 'blink' : 'phone', hflip = false, np = N0, nf = 'talk0', nflip = false;
      let nCards = 9, layout = HAND, bagAt = null;
      // the door: open while Nico leaves (upstairs, at 6 a.m.)
      const dOpen = false; F.door.visible = !dOpen; F.hallL.intensity = dOpen ? 1.2 : 0;
      if (ph === 0) {
        if (t < T.capOut) nf = alt(t, 3) ? 'talk' : 'talk0';
        if (up) {
          if (t >= T.rep && t < T.rep + 1.2 && alt(t, 3)) hf = 'ptalk';
          if (t >= T.capOut && t < T.turn) nf = 'standS';
          if (t >= T.turn) {   // Papi goes to the table alone, sits, plays against himself
            const k = seg(t, T.turn, T.again2); np = k < 1 ? path(N0, [CH[0], 0, -1.25], eio(k)) : NC; nflip = k < 1; nf = k < 1 ? walkFrame(t) : 'sit';
            if (t >= T.again2) layout = alt(t, 1.5) ? SOLO : HAND;
            if (t >= T.again3) nf = 'sit';
          }
        } else {
          if (t >= T.lock) { hf = 'sitN'; F.facedown.visible = true; }
          if (t >= T.down) hf = 'sit';
          if (t >= T.go) {   // to the table; they sit; the cards dealt, three games
            const k = seg(t, T.go, T.sitDown); hp = k < 1 ? path(HS, [CH[1], 0, -1.25], eio(k)) : HC; hf = k < 1 ? walkFrame(t) : 'sit'; hflip = k < 1;
            np = k < 1 ? path(N0, [CH[0], 0, -1.25], eio(k)) : NC; nf = k < 1 ? walkFrame(t + .2) : 'sitS'; nflip = k < 1;
            if (t >= T.deal) {
              const d = t >= T.again3 ? T.again3 : t >= T.again2 ? T.again2 : T.deal; layout = (t - d) < .5 ? HAND : alt(t, 1.2) ? SOLO : MID;
              hf = alt(t, 2.2) ? 'sit' : 'spoint'; nf = alt(t, 2.2, 1) ? 'stalk' : 'sitS';
              if (t >= T.rep && t < T.repEnd && alt(t, 4)) hf = 'stalk';
              if ((t >= T.again2 && t < T.again2 + .7) || (t >= T.again3 && t < T.again3 + .7)) { nf = alt(t, 4) ? 'sclap' : 'stalk'; }
            }
          }
        }
      } else {
        // one month later: Papi at the table
        np = NC; nf = 'sitS'; nflip = false; bagAt = null;
        if (t >= T.um && t < T.um + 1.6) nf = alt(t, 3) ? 'stalk' : 'sitS';
        if (up) {
          // the board back in its box; the grandson still scrolls on the sofa
          nf = t >= T.um && t < T.um + 1.6 ? nf : (t % 2.6 < .12 ? 'sad' : 'sit'); if (nf === 'sad') nf = 'sit';
          if (verdict && t < T.verdict + 1.8) nf = alt(t, 3) ? 'stalk' : 'sit';
          F.deck.visible = true; F.board.visible = false; nCards = 0;
        } else {
          // the board out; he checkmates Papi, who claps; the wink
          hp = HC; hf = 'sit'; F.deck.visible = false; nCards = 9; layout = MATE;
          if (t >= T.um && t < T.um + 1.6) hf = alt(t, 3, 1) ? 'spoint' : 'sit';
          if (verdict && t < T.verdict + 2.2) nf = alt(t, 3) ? 'stalk' : 'sitS';
          if (t >= T.spin) nf = alt(t, 4) ? 'sclap' : 'sitS';
          if (t >= T.wink && t < T.wink + .7) hf = 'sitW';
        }
      }
      H.root.position.set(...hp); H.frame(hf); H.face(cam, hflip);
      N.root.position.set(...np); N.frame(nf); N.face(cam, nflip);
      F.cards.forEach((c, i) => { c.visible = i < nCards && F.board.visible; if (c.visible) c.position.set(TX + layout[i][0], .52 + (layout[i][1] + .12) * .5, TZ + layout[i][1]); });
      F.bag.visible = !!bagAt; if (bagAt) F.bag.position.set(...bagAt);
      const lit = ['phone', 'blink', 'ptalk'].includes(hf);
      F.phoneL.intensity = lit ? 1.0 : 0; if (lit) F.phoneL.position.copy(H.local(25, 18)).add(_v.set(.2, .05, .2));
    });
    post.dof.focus = cam.position.distanceTo(_v.set(0, 2.1, -1.0)); post.dof.aper = 2; post.dof.maxCoc = 3;
    renderer.toneMappingExposure = 1.25; post.bloom.strength = .3; post.bloom.threshold = .88;
  }
  return { scene, update };
}
