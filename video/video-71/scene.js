// "La coloc en pleurs": the cut-away house, two identical floors: the kitchen of a shared flat on a Saturday night (on
// the back wall, left to right: the front door, her bedroom door, the window over the table, the counter with the kettle
// under the cupboards, the fridge, his bedroom door). Saturday 9 p.m.: she cries at the table over her marked paper.
// Upstairs he comes out of his room with his earbuds in and his phone, opens the fridge, takes a can and goes back; she
// asks "Got two minutes?" and he doesn't hear. Downstairs he sees her, locks his phone, switches the kettle on, sits
// with her and brings two mugs of tea. A month later: upstairs she comes out of her room with her last box and leaves by
// the front door without a word; downstairs she comes out with her resit paper, he baked a cake, she blows the candle.
import * as THREE from 'three';
import { PX, ramp, h2, fbm, texOf, glow } from './px.js';
import { mat, mesh, box } from './kit.js';
import { makePerson, walkFrame, WALK } from './people.js';
import { T } from './story.js';
import { seg, eio, lerp } from '/core/lib.js';

const FY = [2.25, 0];   // floor heights: [upstairs, downstairs]
function stoneTex() { const P = new PX(64, 32), R = ramp(['#1a1816', '#2a2622', '#3a342e', '#4a433a'], .45); P.fill((x, y) => { const row = y >> 3, off = (row % 2) * 6, edge = (y % 8 === 0) || ((x + off) % 12 === 0); return R(edge ? .15 : .5 + (h2(x >> 2, y >> 2, 3) - .5) * .4, x, y); }); return P.done(); }
function wallTex(s, upC, loC) { const P = new PX(64, 64), up = ramp(upC, .45), lo = ramp(loC, .45); P.fill((x, y) => y < 40 ? up(.55 + (fbm(x * .2, y * .2, s) - .5) * .2 + (h2(x, y, s) - .5) * .06, x, y) : y < 42 ? [60, 56, 52] : lo(.55 + (fbm(x * .2, y * .2, s + 3) - .5) * .2, x, y)); return P.done(); }
// the kitchen floor: cream and slate tiles
function floorTex(s) { const P = new PX(32, 32); P.fill((x, y) => { const c = ((x >> 3) + (y >> 3)) % 2, n = (h2(x, y, s) - .5) * 8; return c ? [176 + n, 168 + n, 150 + n] : [84 + n, 88 + n, 96 + n]; }); return P.done(); }
function doorTex(s) { const P = new PX(16, 32), R = ramp(['#2a1a10', '#3e2818', '#543822', '#6a482c'], .45); P.fill((x, y) => { const panel = (x > 2 && x < 13) && ((y > 3 && y < 14) || (y > 17 && y < 29)), edge = panel && (x === 3 || x === 12 || y === 4 || y === 13 || y === 18 || y === 28); return R(edge ? .2 : panel ? .65 : .45 + (h2(x, y, s) - .5) * .1, x, y); }); P.set(13, 16, [210, 180, 100]); P.set(13, 17, [210, 180, 100]); return P.done(); }
// the front door: plain, darker, a small round window
function frontTex() { const P = new PX(16, 32), R = ramp(['#1c2228', '#283038', '#343e48', '#424c56'], .45); P.fill((x, y) => { const d = Math.hypot(x - 7.5, y - 8); if (d < 3) return [120, 140, 170]; if (d < 4) return [30, 34, 40]; return R(.5 + (h2(x, y, 4) - .5) * .12, x, y); }); P.set(13, 17, [200, 190, 150]); P.set(13, 18, [200, 190, 150]); return P.done(); }
// the inside of the fridge: shelves of jars and cans in muted colours (never the hero's red)
const CANS = [[62, 132, 148], [110, 150, 90], [226, 190, 80], [200, 200, 190], [208, 140, 70], [120, 140, 190]];
function fridgeTex() { const P = new PX(16, 32); P.fill((x, y) => { if (y % 8 === 7) return [180, 190, 196]; if (y % 8 < 3) return [226, 240, 244]; const c = CANS[Math.floor(h2(x >> 1, y >> 3, 6) * CANS.length)]; return x % 3 ? c : c.map(v => v * .8); }); return P.done(); }
// the window at night: rooftops and a few lit windows
function nightTex() { const P = new PX(20, 22); P.fill((x, y) => { const bh = 8 + Math.floor(h2(x >> 2, 0, 5) * 8); if (y < 22 - bh) return [16 + y, 22 + y, 44 + y * 1.6]; return (x % 2 === 1 && y % 3 === 1 && h2(x, y, 8) > .55) ? [226, 196, 128] : [20, 22, 32]; }); return P.done(); }
const rbox = (w, h, d, m) => { const g = new THREE.BoxGeometry(w, h, d); g.translate(0, h / 2, 0); const me = new THREE.Mesh(g, m); me.castShadow = me.receiveShadow = true; return me; };
const std = c => new THREE.MeshStandardMaterial({ color: c, roughness: .9 });

export function build() {
  const scene = new THREE.Scene(); scene.background = new THREE.Color('#070912');
  for (let i = 0; i < 40; i++) { const s = glow('#dfe8ff', .05 + h2(i, 3, 1) * .05, 1.2); s.position.set(-6 + h2(i, 1, 1) * 12, -1 + h2(i, 2, 1) * 8, -6); scene.add(s); }
  const found = box(3.6, 1.8, 2.6, mat(stoneTex())); found.position.set(0, -2.05, -1.1); scene.add(found);
  const slabM = new THREE.MeshStandardMaterial({ color: '#241c18', roughness: .9 }), trimM = new THREE.MeshBasicMaterial({ color: '#d8c28e' });
  for (const y of [-.25, 2.0, 4.25]) { const s = box(3.5, .25, 2.5, slabM); s.position.set(0, y, -1.1); scene.add(s); const tr = box(3.5, .025, .02, trimM); tr.position.set(0, y + .11, .16); scene.add(tr); }
  const frameM = new THREE.MeshStandardMaterial({ color: '#2a2018', roughness: .9 }), dark = new THREE.MeshBasicMaterial({ color: '#0c0a0c' });
  const mugM = [std('#6a7a8a'), std('#b8a888')], canM = std('#3e8494'), paperM = new THREE.MeshStandardMaterial({ color: '#f2ecdc', roughness: .8 }), boxM = std('#c8a26a');
  const floors = FY.map((y0, f) => {
    const g = new THREE.Group(); g.position.y = y0; scene.add(g);
    const fl = mesh(new THREE.BoxGeometry(3.2, .02, 2.25).translate(0, .01, -1.1), mat(floorTex(3 + f))); g.add(fl);
    const wM = mat(wallTex(2 + f, ['#4e5848', '#5a6454', '#667060', '#727c6c'], ['#4a3a2c', '#56463a', '#625246', '#6e5e50']));
    const back = box(3.2, 2.0, .1, wM); back.position.set(0, 0, -2.25); g.add(back); for (const x of [-1.65, 1.65]) { const sw = box(.1, 2.0, 2.4, wM); sw.position.set(x, 0, -1.1); g.add(sw); }
    // three doors on the back wall: the front door, hers, his (each hides a dark doorway when open)
    const door = (x, tex) => { const d = new THREE.Mesh(new THREE.PlaneGeometry(.44, 1.02), new THREE.MeshStandardMaterial({ map: texOf(tex), roughness: .8 })); d.position.set(x, .52, -2.185); g.add(d);
      for (const [w, h, dx, y] of [[.54, .05, 0, 1.05], [.05, 1.05, -.25, .52], [.05, 1.05, .25, .52]]) { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, .04), frameM); b.position.set(x + dx, y, -2.18); g.add(b); }
      const dw = new THREE.Mesh(new THREE.PlaneGeometry(.44, 1.02), dark); dw.position.set(x, .52, -2.19); g.add(dw); return d; };
    const frontD = door(-1.3, frontTex()), herD = door(-.74, doorTex(1 + f)), hisD = door(1.36, doorTex(5 + f));
    const mat0 = rbox(.4, .01, .2, std('#5a4a3a')); mat0.position.set(-1.3, .02, -2.05); g.add(mat0);   // the doormat
    const hook = rbox(.2, .03, .04, frameM); hook.position.set(-1.62, 1.25, -2.16); g.add(hook);
    // the window over the table
    const win = new THREE.Mesh(new THREE.PlaneGeometry(.5, .56), new THREE.MeshBasicMaterial({ map: texOf(nightTex()) })); win.position.set(-.18, 1.33, -2.19); g.add(win);
    for (const [w, h, dx, dy] of [[.56, .04, 0, .29], [.56, .04, 0, -.29], [.04, .58, -.26, 0], [.04, .58, .26, 0], [.04, .56, 0, 0]]) { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, .03), std('#e8e0d0')); b.position.set(-.18 + dx, 1.33 + dy, -2.17); g.add(b); }
    // the table, two chairs, a pendant lamp
    const table = rbox(1.04, .4, .38, std('#7a5638')); table.position.set(-.3, 0, -1.3); g.add(table);
    const chairs = [-.68, .08].map(x => { const c = new THREE.Group(); c.position.set(x, 0, -1.75); g.add(c); const m = std('#5a3c28');
      const seat = rbox(.28, .03, .28, m); seat.position.y = .3; c.add(seat); const backr = rbox(.28, .46, .03, std('#9a7048')); backr.position.set(0, .33, -.14); c.add(backr); const rail = rbox(.3, .04, .04, std('#b08458')); rail.position.set(0, .78, -.14); c.add(rail);
      for (const [lx, lz] of [[-.12, -.12], [.12, -.12], [-.12, .12], [.12, .12]]) { const l = rbox(.025, .3, .025, m); l.position.set(lx, 0, lz); c.add(l); } return c; });
    const cord = rbox(.01, .3, .01, std('#1a1a1a')); cord.position.set(-.3, 1.7, -1.3); g.add(cord);
    const shade = new THREE.Mesh(new THREE.ConeGeometry(.13, .1, 14, 1, true), new THREE.MeshStandardMaterial({ color: '#c8a868', roughness: .7, side: THREE.DoubleSide })); shade.position.set(-.3, 1.66, -1.3); g.add(shade);
    const bulb = glow('#ffe2b0', .3, 1.2); bulb.position.set(-.3, 1.6, -1.26); g.add(bulb);
    // the counter under the cupboards, the kettle
    const counter = rbox(.6, .55, .36, std('#6a5440')); counter.position.set(.45, 0, -1.98); g.add(counter);
    const ctop = rbox(.64, .03, .4, std('#c8c0b0')); ctop.position.set(.45, .55, -1.98); g.add(ctop);
    const cup = rbox(.6, .34, .24, std('#7a6450')); cup.position.set(.45, 1.22, -2.07); g.add(cup);
    const strip = glow('#ffe8c0', .28, .5); strip.position.set(.45, 1.12, -1.95); strip.scale.set(.55, .1, 1); g.add(strip);
    const kettle = new THREE.Group(); kettle.position.set(.33, .58, -1.92); g.add(kettle);
    const kb = new THREE.Mesh(new THREE.CylinderGeometry(.045, .055, .1, 12), std('#7a8c96')); kb.position.y = .05; kettle.add(kb);
    const kh = rbox(.015, .05, .015, std('#2a2a2e')); kh.position.set(-.045, .07, 0); kettle.add(kh); const kt = rbox(.06, .012, .015, std('#2a2a2e')); kt.position.set(-.02, .12, 0); kettle.add(kt);
    const ks = rbox(.03, .015, .015, std('#7a8c96')); ks.position.set(.06, .07, 0); ks.rotation.z = .5; kettle.add(ks);
    const kLed = glow('#ffa040', .05, 1.6); kLed.position.set(.33, .6, -1.86); g.add(kLed);
    const kSteam = [0, 1, 2].map(() => { const s = glow('#e8e8f0', .08, .9); g.add(s); return s; });
    // the fridge: the door swings open on its left hinge, the inside lights up
    const fridge = rbox(.42, 1.25, .34, std('#b8bcc0')); fridge.position.set(.95, 0, -2.02); g.add(fridge);
    const inside = new THREE.Mesh(new THREE.PlaneGeometry(.36, 1.1), new THREE.MeshBasicMaterial({ map: texOf(fridgeTex()), color: '#e8f4f6' })); inside.position.set(.95, .62, -1.845); g.add(inside);
    const fdoor = new THREE.Group(); fdoor.position.set(.74, 0, -1.84); g.add(fdoor);
    const fd = rbox(.42, 1.23, .03, std('#c8ccd0')); fd.position.set(.21, .01, 0); fdoor.add(fd);
    const fh = rbox(.02, .3, .03, std('#6a6e74')); fh.position.set(.38, .55, .03); fdoor.add(fh);
    const fridgeG = glow('#cdeef6', .6, .9); fridgeG.position.set(.95, .7, -1.7); g.add(fridgeG);
    const fridgeL = new THREE.PointLight('#d0eef8', 0, 1.8, 1.5); fridgeL.position.set(.95, .8, -1.5); g.add(fridgeL);
    // props: her failed paper, the two mugs and their steam, his can, the cake and its candle, the moving box, the resit paper
    const paper = rbox(.16, .004, .12, paperM); paper.position.set(-.56, .402, -1.22); paper.rotation.y = .2; g.add(paper);
    const tissues = new THREE.Group(); g.add(tissues); const tb = rbox(.12, .06, .08, std('#8ab0c0')); tb.position.set(-.78, .4, -1.3); tissues.add(tb);
    const tw = new THREE.MeshStandardMaterial({ color: '#f4f2ee', roughness: .9 }); const tp = rbox(.03, .03, .02, tw); tp.position.set(-.78, .46, -1.3); tissues.add(tp);
    for (const [x, z] of [[-.66, -1.17], [-.42, -1.2], [-.5, -1.12]]) { const c = new THREE.Mesh(new THREE.IcosahedronGeometry(.022, 0), tw); c.position.set(x, .42, z); tissues.add(c); }
    const mugs = [-.56, -.02].map((x, i) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(.03, .027, .07, 10).translate(0, .035, 0), mugM[i]); m.position.set(x, .4, -1.24); g.add(m); return m; });
    const mugSteam = [0, 1, 2, 3].map(() => { const s = glow('#e8e8f0', .06, .8); g.add(s); return s; });
    const can = new THREE.Mesh(new THREE.CylinderGeometry(.022, .022, .07, 8), canM); g.add(can);
    const cake = new THREE.Group(); cake.position.set(-.3, .4, -1.3); g.add(cake);
    const cb = new THREE.Mesh(new THREE.CylinderGeometry(.11, .11, .09, 20), new THREE.MeshStandardMaterial({ color: '#6a3a24', roughness: .8 })); cb.position.y = .045; cake.add(cb);
    const ci = new THREE.Mesh(new THREE.CylinderGeometry(.115, .115, .02, 20), new THREE.MeshStandardMaterial({ color: '#f4ecdc', roughness: .6 })); ci.position.y = .095; cake.add(ci);
    const candle = new THREE.Mesh(new THREE.CylinderGeometry(.008, .008, .06, 8).translate(0, .03, 0), std('#d8c8a0')); candle.position.y = .105; cake.add(candle);
    const flame = glow('#ffc060', .09, 1.5); flame.position.set(-.3, .58, -1.3); g.add(flame);
    const candleL = new THREE.PointLight('#ffb060', 0, 1.6, 1.6); candleL.position.set(-.3, .75, -1.15); g.add(candleL);
    const smoke = [0, 1].map(() => { const s = glow('#9a9aa0', .07, .6); g.add(s); return s; });
    const mbox = new THREE.Group(); g.add(mbox); const mb = rbox(.34, .26, .2, boxM); mbox.add(mb); const tape = rbox(.35, .01, .05, std('#e8d8b0')); tape.position.y = .26; mbox.add(tape);
    const sheet = new THREE.Mesh(new THREE.PlaneGeometry(.14, .18), paperM); g.add(sheet);
    // the lights: the pendant over the table, a soft fill from the front, the moon at the window
    const lampL = new THREE.PointLight('#ffdcae', 2.6, 3.0, 1.3); lampL.position.set(-.3, 1.45, -1.15); g.add(lampL);
    const lightF = new THREE.PointLight('#ffe8cc', 1.8, 3.6, 1.3); lightF.position.set(.2, 1.35, -.45); g.add(lightF);
    const moonL = new THREE.PointLight('#a8b8e0', .8, 2.4, 1.3); moonL.position.set(-.18, 1.3, -1.8); g.add(moonL);
    // —— him and her ——
    const SIT = { sit: { pose: 'sit' }, ssmile: { pose: 'sit', smile: 1 }, stalk: { pose: 'sittalk', mouth: 1, smile: 1 }, stalk2: { pose: 'sittalk', smile: 1 }, slaugh: { pose: 'sitclap', smile: 1 }, slaugh2: { pose: 'sitclap', smile: 1, bob: -1 } };
    const WP = { p0: { pose: 'walkphone', step: 0 }, p1: { pose: 'walkphone', step: 1, bob: -1 }, p2: { pose: 'walkphone', step: 2 }, p3: { pose: 'walkphone', step: 3, bob: -1 } };
    const CARRY = { c0: { pose: 'push', step: 0 }, c1: { pose: 'push', step: 1, bob: -1 }, c2: { pose: 'push', step: 2 }, c3: { pose: 'push', step: 3, bob: -1 }, hold: { pose: 'push' }, holds: { pose: 'push', smile: 1 } };
    const hero = makePerson({ top: 'red', bottom: 'grey', hair: 'hairDark', shoe: 'sneaker', buds: f === 0 }, {
      phone: { pose: 'phone' }, pblink: { pose: 'phone', blink: 1 }, ptalk: { pose: 'phone', mouth: 1 },
      sphone: { pose: 'standphone' }, sphone2: { pose: 'standphone', blink: 1 }, stand: { pose: 'stand' }, smile: { pose: 'stand', smile: 1 },
      clap: { pose: 'clap', smile: 1 }, clap2: { pose: 'clap', smile: 1, step: 1 }, ...WP, ...CARRY, ...SIT, ...WALK,
    });
    const her = makePerson({ top: 'purple', bottom: 'jean', hair: 'hairBrown', hairStyle: 'long', shoe: 'sneaker' }, {
      cry: { pose: 'sit', blink: 1, bob: 1 }, cry2: { pose: 'sit', blink: 1, bob: 2 }, sad: { pose: 'sit', blink: 1 },
      stand: { pose: 'stand' }, smile: { pose: 'stand', smile: 1 }, wave: { pose: 'wave', smile: 1 }, wave2: { pose: 'wave', smile: 1, mouth: 1 },
      ...CARRY, ...SIT, ...WALK,
    });
    for (const P of [hero, her]) { P.shadow.visible = false; g.add(P.root); }
    const phoneL = new THREE.PointLight('#8fc0ff', 1.0, 1.4, 2); g.add(phoneL);
    return { g, frontD, herD, hisD, tissues, kLed, kSteam, fdoor, fridgeG, fridgeL, inside, paper, mugs, mugSteam, can, cake, flame, candleL, smoke, mbox, sheet, hero, her, phoneL };
  });
  scene.add(new THREE.HemisphereLight('#7080b0', '#1c1418', 1.3));
  const fill = new THREE.PointLight('#c0c8e8', 3.0, 20, 1.2); fill.position.set(0, 2.3, 5); scene.add(fill);
  const _v = new THREE.Vector3(), alt = (t, r, k = 0) => Math.floor(t * r + k) % 2;
  const path = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)];
  const DOORF = [-1.3, 0, -1.95], DOORS = [-.74, 0, -1.95], DOORH = [1.36, 0, -1.95];
  const SEATL = [-.68, .02, -1.55], SEATR = [.08, .02, -1.55], STANDR = [.12, 0, -1.48];
  const FRIDGE_P = [1.0, 0, -1.5], KSTOP = [.42, 0, -1.5], HSTAND = [-1.05, 0, -1.45];
  const wpFrame = t => 'p' + (Math.floor(t * 7) % 4), cFrame = t => 'c' + (Math.floor(t * 7) % 4);
  const walk = (t, a, b, k0, k1, fr = walkFrame) => t >= k0 && t < k1 ? { p: path(a, b, eio(seg(t, k0, k1)) * .15 + seg(t, k0, k1) * .85), f: fr(t), flip: b[0] < a[0] } : null;
  const sob = t => alt(t, 2.2) ? 'cry' : 'cry2';

  function update(t, shot, cam, post, renderer) {
    const u = eio(seg(t, 0, T.end)); cam.position.set(0, 2.17, lerp(13.2, 12.9, u)); cam.lookAt(0, 2.17, -1); cam.fov = 24.0; cam.updateProjectionMatrix();
    const ph = t < T.month ? 0 : 1;
    floors.forEach((F, f) => {
      const up = f === 0, H = F.hero, G = F.her;
      let hp = SEATR, hf = 'sit', hflip = true, hv = true, gp = SEATL, gf = sob(t), gflip = false, gv = true;
      let frontOpen = false, herOpen = false, hisOpen = false, fridgeK = 0, kettleOn = false, steamK = 0, mugsOn = false, mugsCarry = false, canAt = null, boxAt = null, sheetAt = null;
      if (ph === 0) {
        if (up) {
          // he comes out with his earbuds and his phone, the fridge, a can, back to his room; she asks, he doesn't hear
          hisOpen = t < .9 || (t >= 5.8 && t < 6.6);
          const wIn = walk(t, DOORH, FRIDGE_P, .05, 1.3, wpFrame), wOut = walk(t, FRIDGE_P, DOORH, T.exit, 6.3, wpFrame);
          if (wIn) { hp = wIn.p; hf = wIn.f; hflip = true; }
          else if (wOut) { hp = wOut.p; hf = wOut.f; hflip = false; }
          else if (t >= 6.3) hv = false;
          else { hp = FRIDGE_P; hflip = false; hf = t >= 2.35 && t < 2.75 ? 'hold' : (t % 2.4 < .1 ? 'sphone2' : 'sphone'); }
          fridgeK = eio(seg(t, T.fridge, T.fridge + .25)) * (1 - eio(seg(t, T.close, T.close + .25)));
          if (t >= T.can && t < 2.75) canAt = [H, 31, 23]; else if (t >= 2.75 && t < 6.3) canAt = [H, 12, 31];
          if (t < 4.0 || t >= 6.95) gf = sob(t); else if (t < 4.2) gf = 'sad'; else gf = alt(t, 3) ? 'stalk' : 'stalk2';
        } else {
          // he comes out, sees her, locks his phone, switches the kettle on, sits with her, brings two mugs of tea
          hisOpen = t < .9;
          const w1 = walk(t, DOORH, KSTOP, .05, .8, wpFrame), w2 = walk(t, KSTOP, SEATR, 1.75, 2.45), w3 = walk(t, SEATR, KSTOP, 5.5, 6.0), w4 = walk(t, KSTOP, SEATR, 6.6, 7.1, cFrame);
          const w = w1 || w2 || w3 || w4;
          if (w) { hp = w.p; hf = w.f; hflip = w.flip; mugsCarry = !!w4; }
          else if (t < 1.75) { hp = KSTOP; hflip = false; hf = t < T.lock + .1 ? 'sphone' : t >= 1.25 && t < 1.7 ? 'hold' : 'stand'; }
          else if (t >= 6.0 && t < 6.6) { hp = KSTOP; hflip = false; hf = 'hold'; }
          else { hp = SEATR; hflip = true; hf = t >= 7.6 ? 'ssmile' : 'sit'; }
          kettleOn = t >= 1.5 && t < T.pour; steamK = t >= T.boil && t < T.pour + .3 ? 1 : 0; mugsOn = t >= T.mugs;
          if (t < 3.4) gf = sob(t); else if (t < 4.2) gf = 'sad'; else if (t < 5.5) gf = alt(t, 3) ? 'stalk' : 'stalk2'; else if (t < 7.6) gf = 'sit'; else gf = 'ssmile';
        }
      } else {
        if (up) {
          // a month later: she comes out with her last box; "You're leaving?" from behind his phone; she leaves without a word
          hp = SEATR; hflip = false; hf = t >= 9.2 && t < 11.8 ? (alt(t, 4) ? 'ptalk' : 'phone') : (t % 2.6 < .1 ? 'pblink' : 'phone');
          herOpen = true; frontOpen = t >= 13.3 && t < 13.95;
          const wIn = walk(t, DOORS, HSTAND, T.month, 9.25, cFrame), wOut = walk(t, HSTAND, DOORF, 12.9, 13.65, cFrame);
          if (wIn) { gp = wIn.p; gf = wIn.f; gflip = true; boxAt = G; }
          else if (wOut) { gp = wOut.p; gf = wOut.f; gflip = true; boxAt = G; }
          else if (t < 12.9) { gp = HSTAND; gf = 'hold'; gflip = t >= 12.0; boxAt = G; }
          else gv = false;
          canAt = [null, .2, .4, -1.2];
        } else {
          // a month later: her resit paper, the cake he baked, the candle
          herOpen = t < 9.4;
          const wIn = walk(t, DOORS, HSTAND, T.month, 9.25, cFrame), wSit = walk(t, HSTAND, SEATL, 11.0, 11.5);
          if (wIn) { gp = wIn.p; gf = wIn.f; gflip = true; sheetAt = G; }
          else if (wSit) { gp = wSit.p; gf = wSit.f; gflip = false; }
          else if (t < 11.0) { gp = HSTAND; gflip = false; if (t >= T.cheer && t < 10.9) gf = alt(t, 4) ? 'wave' : 'wave2'; else { gf = 'holds'; sheetAt = G; } }
          else {
            gp = SEATL; gflip = false;
            if (t >= 12.0 && t < T.blow) gf = 'stalk';
            else if (t >= T.cheer2 && t < 15.0) gf = alt(t, 5) ? 'slaugh' : 'slaugh2';
            else if (t >= T.verdict && t < 16.97) gf = alt(t, 3) ? 'stalk' : 'stalk2';
            else gf = 'ssmile';
          }
          if (t < 9.7 || t >= 11.6) { hp = SEATR; hflip = true; hf = t >= T.cheer2 && t < 15.0 ? (alt(t, 5, 1) ? 'slaugh' : 'slaugh2') : t >= 12.4 ? 'ssmile' : 'sit'; }
          else { hp = STANDR; hflip = true; hf = t >= T.cheer && t < 10.9 ? (alt(t, 5) ? 'clap' : 'clap2') : 'smile'; }
          mugsOn = true;
        }
      }
      H.root.visible = hv; H.root.position.set(...hp); H.frame(hf); H.face(cam, hflip);
      G.root.visible = gv; G.root.position.set(...gp); G.frame(gf); G.face(cam, gflip);
      F.frontD.visible = !frontOpen; F.herD.visible = !herOpen; F.hisD.visible = !hisOpen;
      F.fdoor.rotation.y = -1.7 * fridgeK; F.fridgeG.visible = fridgeK > .05; F.fridgeG.material.opacity = fridgeK; F.fridgeL.intensity = fridgeK * 1.6;
      F.kLed.visible = kettleOn;
      F.kSteam.forEach((s, i) => { const k = (t * .7 + i / 3) % 1; s.visible = steamK > 0; s.position.set(.39 + Math.sin(k * 6 + i) * .02, .7 + k * .3, -1.9); s.material.opacity = (1 - k) * .55; });
      F.paper.visible = F.tissues.visible = ph === 0;
      const showMugs = !up && (mugsOn || mugsCarry);
      F.mugs.forEach((m, i) => { m.visible = showMugs; if (mugsCarry) { m.position.copy(H.local(30, 23)).add(_v.set(i ? .04 : -.04, -.05, .06)); } else m.position.set([-.56, -.02][i], .4, -1.24); });
      F.mugSteam.forEach((s, i) => { const k = (t * .55 + i / 4) % 1, m = i % 2; s.visible = !up && mugsOn && t < 12.0; s.position.set([-.56, -.02][m] + Math.sin(k * 5 + i) * .015, .48 + k * .22, -1.24); s.material.opacity = (1 - k) * .45; });
      F.can.visible = !!canAt;
      if (canAt) { if (canAt[0]) F.can.position.copy(canAt[0].local(canAt[1], canAt[2])).add(_v.set(0, 0, .07)); else F.can.position.set(canAt[1], canAt[2], canAt[3]); }
      const cakeOn = !up && ph === 1, lit = cakeOn && t < T.blow;
      F.cake.visible = cakeOn; F.flame.visible = lit; F.flame.scale.setScalar(.09 * (.9 + .1 * Math.sin(t * 17))); F.candleL.intensity = lit ? 1.0 * (.92 + .08 * Math.sin(t * 13)) : 0;
      F.smoke.forEach((s, i) => { const k = seg(t, T.blow + i * .2, T.blow + .9 + i * .2); s.visible = cakeOn && k > 0 && k < 1; s.position.set(-.3 + Math.sin(k * 4 + i) * .02, .6 + k * .3, -1.3); s.material.opacity = (1 - k) * .5; });
      F.mbox.visible = !!boxAt; if (boxAt) F.mbox.position.copy(boxAt.local(30, 27)).add(_v.set(0, -.14, .09));
      F.sheet.visible = !!sheetAt; if (sheetAt) { F.sheet.position.copy(sheetAt.local(30, 22)).add(_v.set(0, 0, .07)); F.sheet.rotation.y = sheetAt.root.rotation.y; }
      const plit = hv && ['phone', 'pblink', 'ptalk', 'sphone', 'sphone2', 'p0', 'p1', 'p2', 'p3'].includes(hf);
      F.phoneL.intensity = plit ? 1.0 : 0; if (plit) F.phoneL.position.copy(H.local(25, 18)).add(_v.set(.2, .05, .2));
    });
    post.dof.focus = cam.position.distanceTo(_v.set(0, 2.1, -1.0)); post.dof.aper = 2; post.dof.maxCoc = 3;
    renderer.toneMappingExposure = 1.25; post.bloom.strength = .3; post.bloom.threshold = .88;
  }
  return { scene, update };
}
