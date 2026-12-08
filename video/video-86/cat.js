// video-57: a procedural pixel cat (silver tabby, 3/4 side view facing right), after people.js makeDog. One atlas, frames
// = poses: sit (upright, tail round its paws), stand, walk (step 0..3), play (front low, a paw up), lie (curled up asleep).
// Options: string (a piece of string hanging from its mouth), sad (ears back, eyes half shut), look (head up at someone).
import * as THREE from 'three';
import { PX, texOf, billboard, blob } from './px.js';
import { R, SPX } from './people.js';

const CW = 30, CH = 22;
const FUR = R(['#55555f', '#85858f', '#b0b0ba', '#d6d6de', '#f2f2f6']), DARK = R(['#1a1a20', '#2c2c34', '#40404a']);
const fur = (v, x, y) => FUR(v - ((x + y * 0) % 3 === 0 ? .18 : 0), x, y);   // tabby stripes
function drawCat(P, f) {
  const pose = f.pose || 'sit', lie = pose === 'lie', sit = pose === 'sit', play = pose === 'play';
  if (lie) {   // curled up: one round body, the head resting on the front paws, the tail wrapped round
    P.ellipse(14, 17, 9, 4.2, (x, y, dx, dy) => fur(.62 - dy * .25, x, y));
    for (let k = 0; k < 9; k++) P.set(7 + k, 20, FUR(.45, 0, 0));
    const hx = 21, hy = 15; P.ellipse(hx, hy, 3.6, 3.2, (x, y, dx, dy) => FUR(.75 - dy * .2, x, y));
    for (const ex of [hx - 2, hx + 1]) { P.set(ex, hy - 3, FUR(.55, 0, 0)); P.set(ex, hy - 4, FUR(.45, 0, 0)); }
    P.set(hx, hy, DARK(.2, 0, 0)); P.set(hx + 1, hy, DARK(.2, 0, 0)); P.set(hx + 3, hy + 1, [214, 140, 150]);
    return;
  }
  // legs
  if (sit) {
    P.ellipse(11, 17, 5.5, 4, (x, y, dx, dy) => fur(.5 - dy * .2, x, y));                                   // haunches
    for (const lx of [16, 18]) for (let y = 13; y < 21; y++) P.set(lx, y, FUR(lx === 16 ? .45 : .6, 0, 0));
    for (let k = 0; k < 7; k++) P.set(6 + k, 20 - (k < 2 ? 1 : 0), FUR(.4, 0, 0));                          // tail round the paws
  } else {
    const st = pose === 'walk' ? (f.step ?? 0) : -1, off = st < 0 ? [0, 0, 0, 0] : [[1, -1, -1, 1], [0, 0, 0, 0], [-1, 1, 1, -1], [0, 0, 0, 0]][st];
    const top = play ? [11, 11, 15, 15] : [13, 13, 13, 13];
    [[8, off[0]], [10, off[1]], [17, off[2]], [19, off[3]]].forEach(([lx, o], i) => {
      if (play && i === 3) { for (let k = 0; k < 4; k++) P.set(20 + k, 13 - k, FUR(.55, 0, 0)); return; }   // the paw up
      for (let y = top[i]; y < 21; y++) P.set(lx + o, y, FUR(i % 2 ? .4 : .55, 0, 0));
    });
    // tail: up and curved (stand / walk), straight up and twitching (play)
    for (let k = 0; k < 8; k++) P.set(Math.round(6 - k * .35 + (k > 5 ? 1 : 0)), Math.round(11 - k * (play ? 1.1 : .9)), FUR(.5, 0, 0));
  }
  // body
  if (sit) P.ellipse(14, 12, 4.2, 5.5, (x, y, dx, dy) => fur(.62 - dy * .2, x, y));
  else P.ellipse(13.5, play ? 11 : 11.5, 7.5, 3.2, (x, y, dx, dy) => fur(.62 - dy * .25, x, y));
  // head
  const hx = sit ? 18 : play ? 22 : 21, hy = sit ? (f.look ? 4.5 : 5.5) : play ? 11 : 7;
  P.ellipse(hx, hy, 3.8, 3.4, (x, y, dx, dy) => FUR(.78 - dy * .2, x, y));
  const eb = f.sad ? 1 : 0;   // ears: up and pointed, or flattened back when sad
  for (const ex of [hx - 2, hx + 1]) { P.set(ex, hy - 3 + eb, FUR(.6, 0, 0)); P.set(ex, hy - 4 + eb, FUR(.5, 0, 0)); if (!eb) P.set(ex + (ex < hx ? 0 : 1), hy - 5, FUR(.4, 0, 0)); }
  if (f.sad) { P.set(hx, hy, DARK(.2, 0, 0)); P.set(hx + 1, hy, DARK(.2, 0, 0)); }
  else { P.set(hx, hy - 1, [120, 170, 90]); P.set(hx, hy, DARK(.1, 0, 0)); P.set(hx + 2, hy - 1, [120, 170, 90]); P.set(hx + 2, hy, DARK(.1, 0, 0)); }
  P.set(hx + 3, hy + 1, [214, 140, 150]);                                                                    // nose
  P.set(hx + 4, hy + 1, [230, 230, 236]); P.set(hx + 5, hy + 2, [230, 230, 236]);                           // whiskers
  if (f.string) for (let k = 0; k < 7; k++) P.set(hx + 3 + (k % 2), hy + 2 + k, [214, 196, 150]);           // the string
}
export function makeCat(frames0) {
  const names = Object.keys(frames0), n = names.length, P = new PX(CW * n, CH);
  names.forEach((k, i) => { const p1 = new PX(CW, CH); drawCat(p1, frames0[k]); p1.outline(.3); for (let y = 0; y < CH; y++) for (let x = 0; x < CW; x++) { const c = p1.get(x, y); if (c) P.set(i * CW + x, y, c); } });
  const tex = texOf(P.done()); tex.repeat.set(1 / n, 1);
  const mesh = billboard(tex, CW * SPX, CH * SPX, {}); const root = new THREE.Group(); root.add(mesh);
  const sh = blob(.3, .4); sh.position.y = .015; root.add(sh);
  let cur = 0, flipped = false; const uv = () => { tex.repeat.x = (flipped ? -1 : 1) / n; tex.offset.x = (cur + (flipped ? 1 : 0)) / n; };
  return {
    root, mesh, shadow: sh,
    frame(name) { const i = names.indexOf(name); if (i < 0) throw new Error('cat frame ' + name); cur = i; uv(); },
    face(cam, flip = false) { root.updateMatrixWorld(); const w = new THREE.Vector3().setFromMatrixPosition(root.matrixWorld); root.rotation.y = Math.atan2(cam.position.x - w.x, cam.position.z - w.z); flipped = flip; uv(); },
  };
}
