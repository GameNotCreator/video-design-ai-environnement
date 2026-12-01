// "Le nouveau de la résidence": the cut-away house, two identical floors, the shared kitchen of a hall of residence on a
// Sunday evening. A round table and two chairs on the left (he scrolls there), the counter and the gas hob at the back
// right (a pot already on it), the fridge in the back corner, the new student's suitcase by the left wall. Upstairs he
// answers "No idea…" and the hob stays dark; downstairs he locks his phone and shows him: the blue flame, the pasta.
// A month later, the same table: upstairs the new guy plays patience alone; downstairs they play cards together.
import * as THREE from 'three';
import { PX, ramp, hex, h2, fbm, texOf, glow, woodPlanks } from './px.js';
import { mat, mesh, box } from './kit.js';
import { makePerson, walkFrame, WALK } from './people.js';
import { T, phaseAt } from './story.js';
import { seg, eio, lerp } from '/core/lib.js';

const FY = [2.25, 0];   // floor heights: [upstairs, downstairs]
function stoneTex() { const P = new PX(64, 32), R = ramp(['#1a1816', '#2a2622', '#3a342e', '#4a433a'], .45); P.fill((x, y) => { const row = y >> 3, off = (row % 2) * 6, edge = (y % 8 === 0) || ((x + off) % 12 === 0); return R(edge ? .15 : .5 + (h2(x >> 2, y >> 2, 3) - .5) * .4, x, y); }); return P.done(); }
function tileTex(s) { const P = new PX(64, 64), R = ramp(['#6a6052', '#7a7062', '#8a8072', '#9a9082'], .45); P.fill((x, y) => { const j = (x % 16 === 0) || (y % 16 === 0); return j ? [92, 84, 72] : R(.55 + (fbm(x * .2, y * .2, s) - .5) * .12 + (h2(x, y, s) - .5) * .06, x, y); }); return P.done(); }
function cardTex(face) { const P = new PX(6, 8); P.fill((x, y) => { const e = x === 0 || x === 5 || y === 0 || y === 7; if (!face) return e ? [200, 196, 186] : ((x + y) % 2 ? [52, 70, 130] : [70, 92, 160]); return e ? [200, 196, 186] : (x >= 2 && x <= 3 && y >= 3 && y <= 4 ? [40, 40, 52] : [244, 240, 230]); }); return P.done(); }

export function build() {
  const scene = new THREE.Scene(); scene.background = new THREE.Color('#070912');
  for (let i = 0; i < 40; i++) { const s = glow('#dfe8ff', .05 + h2(i, 3, 1) * .05, 1.2); s.position.set(-6 + h2(i, 1, 1) * 12, -1 + h2(i, 2, 1) * 8, -6); scene.add(s); }
  const stone = mat(stoneTex()); const found = box(3.6, 1.8, 2.6, stone); found.position.set(0, -2.05, -1.1); scene.add(found);
  const slabM = new THREE.MeshStandardMaterial({ color: '#241c18', roughness: .9 }), trimM = new THREE.MeshBasicMaterial({ color: '#d8c28e' });
  for (const y of [-.25, 2.0, 4.25]) { const s = box(3.5, .25, 2.5, slabM); s.position.set(0, y, -1.1); scene.add(s); const tr = box(3.5, .025, .02, trimM); tr.position.set(0, y + .11, .16); scene.add(tr); }
  const faceM = mat(cardTex(1)), backM = mat(cardTex(0));
  const floors = FY.map((y0, f) => {
    const g = new THREE.Group(); g.position.y = y0; scene.add(g);
    const wood = mesh(new THREE.BoxGeometry(3.2, .02, 2.25).translate(0, .01, -1.1), mat(woodPlanks(96, 64, { pw: 6, len: 48, seed: 3 + f, cols: ['#1a120e', '#2c1e16', '#43301f', '#5a4128', '#6e5032'] }))); g.add(wood);
    const wM = mat(tileTex(2 + f));
    const back = box(3.2, 2.0, .1, wM); back.position.set(0, 0, -2.25); g.add(back);
    for (const x of [-1.65, 1.65]) { const sw = box(.1, 2.0, 2.4, wM); sw.position.set(x, 0, -1.1); g.add(sw); }
    const frM = new THREE.MeshStandardMaterial({ color: '#2a2018', roughness: .9 });
    const win = new THREE.Mesh(new THREE.PlaneGeometry(.55, .45), new THREE.MeshBasicMaterial({ color: '#1a2450' })); win.position.set(-.45, 1.45, -2.19); g.add(win);
    for (const [w, h, x, y] of [[.63, .05, -.45, 1.69], [.63, .05, -.45, 1.21], [.05, .5, -.74, 1.45], [.05, .5, -.16, 1.45]]) { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, .05), frM); b.position.set(x, y, -2.18); g.add(b); }
    const woodM = mat(woodPlanks(48, 48, { pw: 48, len: 96, seed: 6 + f, nails: false, cols: ['#1e140e', '#33231a', '#4a3424', '#5e4430'] }));
    // the counter, the gas hob, the pot; the wall cupboards; the fridge
    const counter = box(.9, .85, .38, new THREE.MeshStandardMaterial({ color: '#c8c2b4', roughness: .6 })); counter.position.set(1.12, 0, -2.0); g.add(counter);
    const hob = box(.34, .02, .26, new THREE.MeshStandardMaterial({ color: '#1c1c22', roughness: .5 })); hob.position.set(.9, .85, -1.98); g.add(hob);
    const pot = new THREE.Mesh(new THREE.CylinderGeometry(.1, .1, .12, 14), new THREE.MeshStandardMaterial({ color: '#8a9098', roughness: .4, metalness: .5 })); pot.position.set(.9, .95, -1.95); g.add(pot);
    const flame = glow('#5aa0ff', .24, 2.0); flame.position.set(.9, .88, -1.84); flame.visible = false; g.add(flame);
    const flameL = new THREE.PointLight('#80b8ff', 0, 1.8, 1.6); flameL.position.set(.8, 1.0, -1.5); g.add(flameL);
    const steam = glow('#ffffff', .1, .45); steam.position.set(.9, 1.12, -1.92); steam.visible = false; g.add(steam);
    for (const x of [.92, 1.37]) { const c = box(.44, .45, .3, new THREE.MeshStandardMaterial({ color: '#8a7a62', roughness: .8 })); c.position.set(x, 1.35, -2.05); g.add(c); }
    const fridge = box(.45, 1.5, .4, new THREE.MeshStandardMaterial({ color: '#d4d2ca', roughness: .5 })); fridge.position.set(-1.35, 0, -1.95); g.add(fridge);
    // the suitcase (he has just arrived)
    const suit = new THREE.Group(); const sb = box(.32, .46, .18, new THREE.MeshStandardMaterial({ color: '#2e5a62', roughness: .6 })); suit.add(sb);
    const sh = box(.14, .06, .03, new THREE.MeshStandardMaterial({ color: '#16161c' })); sh.position.y = .46; suit.add(sh); suit.position.set(-1.38, 0, -1.25); g.add(suit);
    // the round table, two chairs
    const top = new THREE.Mesh(new THREE.CylinderGeometry(.28, .28, .03, 16), woodM); top.position.set(-.45, .7, -1.2); g.add(top);
    const tl = box(.04, .7, .04, woodM); tl.position.set(-.45, 0, -1.2); g.add(tl);
    for (const x of [-.93, .03]) { const ch = box(.32, .04, .32, woodM); ch.position.set(x, .42, -1.2); g.add(ch); const cl = box(.03, .42, .03, woodM); cl.position.set(x, 0, -1.2); g.add(cl); }
    const facedown = box(.08, .015, .15, new THREE.MeshStandardMaterial({ color: '#16161c', roughness: .4 })); facedown.position.set(-.6, .72, -1.15); facedown.visible = false; g.add(facedown);
    // the cards: leaning a little toward the camera so they read from both floors
    const cards = [];
    for (let i = 0; i < 9; i++) { const c = new THREE.Mesh(new THREE.PlaneGeometry(.1, .135), faceM); c.rotation.x = -.55; c.visible = false; g.add(c); cards.push(c); }
    const deck = new THREE.Mesh(new THREE.PlaneGeometry(.1, .135), backM); deck.rotation.x = -.55; deck.visible = false; g.add(deck);
    // the ceiling lamp over the table; lights in front of the characters so the sprites are lit
    const lampG = glow('#ffd08a', .3, 1.0); lampG.position.set(-.45, 1.85, -1.2); g.add(lampG);
    const lampL = new THREE.PointLight('#ffe2c0', 2.5, 3.4, 1.3); lampL.position.set(-.1, 1.45, -.45); g.add(lampL);
    const kitL = new THREE.PointLight('#fff0d8', .9, 2.4, 1.4); kitL.position.set(.9, 1.7, -.9); g.add(kitL);
    // —— him, the new guy ——
    const hero = makePerson({ top: 'red', bottom: 'grey', hair: 'hairDark', shoe: 'sneaker' }, {
      phone: { pose: 'phone' }, blink: { pose: 'phone', blink: 1 }, ptalk: { pose: 'phone', mouth: 1 },
      sit: { pose: 'sit', smile: 1 }, talk: { pose: 'sittalk', mouth: 1, smile: 1 }, point: { pose: 'sitpoint', smile: 1 },
      stand: { pose: 'stand', smile: 1 }, show: { pose: 'push', smile: 1 }, showt: { pose: 'push', mouth: 1, smile: 1 }, clap: { pose: 'clap', smile: 1 }, clap2: { pose: 'clap', step: 1, smile: 1 }, ...WALK,
    });
    const mate = makePerson({ skin: 'skinD', hair: 'hairDark', top: 'green', bottom: 'beige', shoe: 'sneaker' }, {
      stand: { pose: 'stand' }, standS: { pose: 'stand', smile: 1 }, talk: { pose: 'talk', mouth: 1 }, talkS: { pose: 'talk', mouth: 1, smile: 1 },
      knob: { pose: 'push' }, knob2: { pose: 'push', bob: 1 }, sad: { pose: 'stand', blink: 1, bob: 1 }, clap: { pose: 'clap', smile: 1 }, clap2: { pose: 'clap', step: 1, smile: 1 },
      sit: { pose: 'sit' }, sitS: { pose: 'sit', smile: 1 }, sittalk: { pose: 'sittalk', mouth: 1 }, sittalkS: { pose: 'sittalk', mouth: 1, smile: 1 },
      play: { pose: 'sitpoint' }, playS: { pose: 'sitpoint', smile: 1 }, playT: { pose: 'sitpoint', mouth: 1, smile: 1 }, lone: { pose: 'sit', blink: 1, bob: 1 }, ...WALK,
    });
    for (const P of [hero, mate]) { P.shadow.visible = false; g.add(P.root); }
    const phoneL = new THREE.PointLight('#8fc0ff', 1.0, 1.4, 2); g.add(phoneL);
    return { g, flame, flameL, steam, suit, facedown, cards, deck, lampG, lampL, hero, mate, phoneL };
  });
  scene.add(new THREE.HemisphereLight('#7080b0', '#1c1418', 1.3));
  const fill = new THREE.PointLight('#c0c8e8', 3.0, 20, 1.2); fill.position.set(0, 2.3, 5); scene.add(fill);
  const _v = new THREE.Vector3(), alt = (t, r, k = 0) => Math.floor(t * r + k) % 2;
  const CH_L = [-.93, 0, -1.15], CH_R = [.03, 0, -1.15], HOB_P = [.55, 0, -1.62], BYHOB = [-.08, 0, -1.4];
  const path = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)];
  const SOL = [[-.42, -1.06], [-.3, -1.06], [-.18, -1.08], [-.36, -1.2], [-.24, -1.2]];   // his patience, on his side of the table
  const PLAYS = [9.3, 10.4, 11.5, 12.6, 13.6, 14.3, 15.4, 16.3];                            // downstairs: a card on the pile, turn by turn

  function update(t, shot, cam, post, renderer) {
    const u = eio(seg(t, 0, T.end)); cam.position.set(0, 2.17, lerp(13.2, 12.9, u)); cam.lookAt(0, 2.17, -1); cam.fov = 24.0; cam.updateProjectionMatrix();
    const month = t >= T.month, verdict = t >= T.verdict;
    floors.forEach((F, f) => {
      const up = f === 0, H = F.hero, M = F.mate;
      F.facedown.visible = false; F.flame.visible = false; F.flameL.intensity = 0; F.steam.visible = false; F.deck.visible = false;
      F.cards.forEach(c => { c.visible = false; });
      F.suit.visible = !month;
      F.lampL.intensity = up && verdict ? lerp(2.5, 1.5, seg(t, T.verdict, T.verdict + .8)) : 2.5;
      F.lampG.material.opacity = up && verdict ? lerp(1, .5, seg(t, T.verdict, T.verdict + .8)) : 1;
      let hp = CH_L, hf = t % 2.9 < .1 ? 'blink' : 'phone', hflip = false, mp = HOB_P, mf = alt(t, 1.5) ? 'knob' : 'knob2', mflip = false;
      if (!month) {
        if (t >= T.ask && t < 6.25) { mflip = true; mf = alt(t, 3) ? 'talk' : 'stand'; }
        if (up) {
          if (t >= 6.3 && t < 8.5 && alt(t, 3)) hf = 'ptalk';
          if (t >= 6.25) mf = t < T.quit ? (alt(t, 2) ? 'knob' : 'knob2') : 'sad';   // he tries again, the hob stays dark; he gives up
        } else {
          if (t >= T.lock) F.facedown.visible = true;
          if (t >= T.lock && t < T.go) hf = 'sit';
          else if (t >= T.go) {   // he gets up and goes to him
            const k = seg(t, T.go, T.go + .8); hp = k < 1 ? path(CH_L, BYHOB, k) : BYHOB; hf = k < 1 ? walkFrame(t) : 'stand';
            if (t >= 6.25 && t < T.knob) hf = 'showt';
            else if (t >= T.knob && t < T.pasta) hf = 'show';
            else if (t >= T.pasta) hf = alt(t, 2.5) ? 'stand' : 'clap';
          }
          if (t >= 6.25) mf = t < T.flame ? 'knob' : (t < T.pasta ? 'standS' : (alt(t, 2.5, 1) ? 'standS' : 'talkS'));
          if (t >= T.flame) { F.flame.visible = true; F.flameL.intensity = .9 * seg(t, T.flame, T.flame + .2); }
          if (t >= T.pasta) F.steam.visible = true;
        }
      } else {
        // a month later: the same table, the cards
        hp = CH_L; mp = CH_R; mflip = true;
        if (up) {
          mf = verdict ? 'lone' : (t >= 8.8 && t < 11.4 && alt(t, 3) ? 'sittalk' : (alt(t, .9) ? 'play' : 'sit'));
          if (t >= 11.5 && t < 14.0 && alt(t, 3)) hf = 'ptalk';
          const n = verdict ? 5 : Math.min(5, 2 + Math.floor((t - T.month) / 1.6));
          SOL.forEach(([x, z], i) => { const c = F.cards[i]; c.visible = i < n; c.position.set(x, .76, z); });
          F.deck.visible = true; F.deck.position.set(-.62, .77, -1.25);
        } else {
          const n = PLAYS.filter(p => t >= p).length, last = PLAYS[n - 1] ?? 0, mine = n % 2 === 0;   // whose turn just played
          const fresh = t - last < .5;
          hf = verdict ? (alt(t, 2.5) ? 'talk' : 'sit') : (fresh && !mine ? 'point' : (alt(t, .7) ? 'sit' : 'talk'));
          mf = t >= 14.2 && t < 16.9 ? (alt(t, 3) ? 'playT' : 'playS') : (fresh && mine ? 'playS' : (alt(t, .7, 1) ? 'sitS' : 'sittalkS'));
          F.deck.visible = true; F.deck.position.set(-.62, .77, -1.3);
          for (let i = 0; i < Math.min(n, 6); i++) { const c = F.cards[i]; c.visible = true; c.position.set(-.42 + (i % 3) * .03, .77 + i * .002, -1.1 + (i % 2) * .01); }
        }
      }
      H.root.position.set(...hp); H.frame(hf); H.face(cam, hflip);
      M.root.position.set(...mp); M.frame(mf); M.face(cam, mflip);
      const lit = ['phone', 'blink', 'ptalk'].includes(hf);
      F.phoneL.intensity = lit ? 1.0 : 0; if (lit) F.phoneL.position.copy(H.local(25, 18)).add(_v.set(.2, .05, .2));
    });
    post.dof.focus = cam.position.distanceTo(_v.set(0, 2.1, -1.0)); post.dof.aper = 2; post.dof.maxCoc = 3;
    renderer.toneMappingExposure = 1.25; post.bloom.strength = .3; post.bloom.threshold = .88;
  }
  return { scene, update };
}
