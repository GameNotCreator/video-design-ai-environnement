// Behind the scenes of video-26 "The mirror", from its own scene code: the same shot, same camera, same film time,
// as a blueprint (?pass=wire: the room only), before the lamps are on (?pass=flat: room and characters, one grey light),
// or finished without the film's texts (?pass=clean).
import * as THREE from 'three';
import { build } from './scene.js';
import { setScrollTime } from './people.js';
const Q = new URLSearchParams(location.search), PASS = Q.get('pass') || 'wire', A = +(Q.get('a') ?? 10.4), RATE = +(Q.get('rate') ?? 1), D = +(Q.get('d') ?? 4);   // film time = A + t * RATE, for D seconds
const W = innerWidth, H = innerHeight;
const r = new THREE.WebGLRenderer({ antialias: false, preserveDrawingBuffer: true }); r.setPixelRatio(1); r.setSize(W, H); document.body.appendChild(r.domElement);
const cam = new THREE.PerspectiveCamera(40, W / H, .05, 400), room = build(), scene = room.scene;
const post = { dof: {}, bloom: {} };
room.update(A, {}, cam, post, r);
const people = new Set(), lights = [], solids = [], glows = [];
scene.children.forEach(o => { if (o.isLight) lights.push(o); else if (o.isGroup) people.add(o); else if (o.isMesh && o.geometry.type.startsWith('Box')) solids.push(o); else if (o.isMesh && o.geometry.type.startsWith('Plane')) solids.push(o); else glows.push(o); });
console.log('people', people.size, 'lights', lights.length, 'solids', solids.length, 'other', glows.map(g => g.type).join());
if (PASS === 'wire') {
  const S = new THREE.Scene(); S.background = new THREE.Color('#1f3fd6');
  const lm = new THREE.LineBasicMaterial({ color: '#ffffff' }), lf = new THREE.LineBasicMaterial({ color: '#6f88f2' });
  scene.updateMatrixWorld(true);
  const fillM = new THREE.MeshBasicMaterial({ color: '#1f3fd6', polygonOffset: true, polygonOffsetFactor: 2, polygonOffsetUnits: 2 });
  solids.forEach(o => { if (o.material.transparent) return; const m = new THREE.Mesh(o.geometry, fillM); m.applyMatrix4(o.matrixWorld); S.add(m); const e = new THREE.LineSegments(new THREE.EdgesGeometry(o.geometry), lm); e.applyMatrix4(o.matrixWorld); S.add(e); });
  const p = []; for (let i = -12; i <= 12; i++) { p.push(i * .25, .012, -1.05, i * .25, .012, 2.3); } for (let z = -4; z <= 9; z++) p.push(-3, .012, z * .25, 3, .012, z * .25);
  for (let i = -12; i <= 12; i++) { const x = i * .25; if (Math.abs(x) > .5) p.push(x, 0, -1.09, x, 3, -1.09); } for (let y = 1; y < 12; y++) { p.push(-3, y * .25, -1.09, -.51, y * .25, -1.09, .51, y * .25, -1.09, 3, y * .25, -1.09); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); S.add(new THREE.LineSegments(g, lf));
  window.render = t => { room.update(A + t * RATE, {}, cam, post, r); r.toneMapping = THREE.NoToneMapping; r.render(S, cam); };
} else if (PASS === 'clean') {
  r.toneMapping = THREE.ACESFilmicToneMapping; r.toneMappingExposure = 1.15; r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFSoftShadowMap;
  const { makePost } = await import('./post_ts.js'), P = makePost(r, scene, cam, W, H, { ssaa: +(Q.get('ss') ?? 1) }), U = P.vig.uniforms;
  P.bloom.radius = .75; U.warm.value = .08; U.contrast.value = .22; U.sat.value = 1.05; U.fade.value = 1; U.amt.value = .62; P.dof.tiltAmt = 0;
  window.render = t => { const f = A + t * RATE; setScrollTime(f); room.update(f, {}, cam, P, r); P.composer.render(); };
} else {
  lights.forEach(l => { l.visible = false; }); glows.forEach(g => { g.visible = false; });
  scene.add(new THREE.HemisphereLight('#ffffff', '#b8b8c4', 2.4)); scene.background = new THREE.Color('#2a2c34');
  r.toneMapping = THREE.NoToneMapping;
  window.render = t => { setScrollTime(A + t * RATE); room.update(A + t * RATE, {}, cam, post, r); r.render(scene, cam); };
}
window.DUR = D; window.render(0); window.READY = true;
