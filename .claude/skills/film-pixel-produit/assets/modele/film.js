// Le film : une fonction pure du temps. Même t = même image. Pas de timer, pas de transition CSS, pas de hasard non fixé.
import * as THREE from 'three';
import { track, clamp, lerp, seg, ss, eio, hash } from '/core/lib.js';
import { DUR, PRODUIT, PALETTE as P, TEXTES, T, EV } from './contenu.js';
import { planches, uni, sprite, POSES, COULEURS, lueur, nuance } from './pixels.js';
const W = innerWidth, H = innerHeight, K = W / 1080, Q = new URLSearchParams(location.search), SS = +(Q.get('ss') || 1);
const rd = new THREE.WebGLRenderer({ canvas: document.getElementById('gl'), antialias: true, preserveDrawingBuffer: true });
rd.setPixelRatio(SS); rd.setSize(W, H, false); rd.shadowMap.enabled = true; rd.shadowMap.type = THREE.PCFSoftShadowMap; rd.toneMapping = THREE.ACESFilmicToneMapping;
const sc = new THREE.Scene(); sc.fog = new THREE.Fog(P.encre, 9, 24); sc.background = new THREE.Color(P.encre);
const cam = new THREE.PerspectiveCamera(30, W / H, .1, 60);
const M = (map, o = {}) => new THREE.MeshStandardMaterial({ map, roughness: .95, ...o });
const boite = (w, h, d, m, x, y, z) => { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); b.position.set(x, y, z); b.castShadow = b.receiveShadow = true; sc.add(b); return b; };
const rep = (t, x, y) => { t = t.clone(); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(x, y); t.needsUpdate = true; return t; };

// ---- le décor : une pièce ouverte, vue de haut comme une maquette
const bois = planches(P.sol), meuble = planches(nuance(P.sol, -.18), 32, 32, 8);
boite(8, .3, 7, M(rep(bois, 3, 3)), 0, -.15, 0);
boite(8, 4.4, .25, M(rep(uni(P.mur, 48, 48, .14), 3, 2)), 0, 2.2, -3.4); boite(.25, 4.4, 7, M(rep(uni(P.mur, 48, 48, .14), 3, 2)), -4, 2.2, 0);
boite(3.4, .06, 2.3, M(rep(uni(nuance(P.froid, -.35), 24, 24, .25), 2, 2)), .1, .04, 1.0);                         // tapis
boite(2.9, .16, 1.25, M(meuble), .5, 1.12, -1.2); [-.8, 1.8].forEach(x => boite(.16, 1.1, 1.05, M(meuble), x, .55, -1.2)); // bureau
boite(1.2, 2.5, .5, M(meuble), -2.9, 1.25, -2.9); for (let i = 0; i < 12; i++) boite(.13, .42 + hash(i) * .16, .3, M(uni(['#8b6f4e', '#5a6d8c', '#7a5560', '#5f7a62'][i % 4], 8, 16, .2)), -3.35 + (i % 6) * .17, .75 + Math.floor(i / 6) * .85, -2.72);
const vitre = new THREE.Mesh(new THREE.PlaneGeometry(1.7, 1.7), new THREE.MeshBasicMaterial({ color: '#2b3f66' })); vitre.position.set(1.7, 2.65, -3.26); sc.add(vitre);
[[1.7, 2.65, 1.8, .08], [1.7, 2.65, .08, 1.8], [1.7, 3.52, 1.9, .1], [1.7, 1.78, 1.9, .1]].forEach(([x, y, w, h]) => boite(w, h, .08, M(meuble), x, y, -3.24));
// la pile de travail : l'état que le spectateur suit
const feuille = uni(P.papier, 24, 32, .06), pile = []; for (let i = 0; i < 14; i++) { const f = boite(.62, .07, .8, M(feuille), 1.3 + (hash(i * 3) - .5) * .09, 1.24 + i * .075, -1.2 + (hash(i * 5) - .5) * .08); f.rotation.y = (hash(i * 7) - .5) * .3; pile.push(f); }
// la lampe, le téléphone
boite(.4, .06, .4, M(uni('#2a2630', 8, 8)), -.5, 1.23, -1.4); boite(.06, .8, .06, M(uni('#2a2630', 8, 8)), -.5, 1.6, -1.4);
const abat = boite(.55, .32, .55, new THREE.MeshStandardMaterial({ color: nuance(P.chaud, .1), emissive: P.chaud, emissiveIntensity: 0 }), -.5, 2.05, -1.4); abat.castShadow = false;
const tel = boite(.2, .34, .04, new THREE.MeshStandardMaterial({ color: '#1b1d28', emissive: P.froid, emissiveIntensity: 0 }), .02, .62, -.12); tel.castShadow = false;
// ---- lumières : une pratique qui raconte, une ambiance, et une lumière DEVANT le héros (un sprite éclairé de dos est noir)
const hemi = new THREE.HemisphereLight(P.froid, '#3a2c2a', .9), lune = new THREE.DirectionalLight('#9db6e6', .9); lune.position.set(4, 7, 4); lune.castShadow = true; lune.shadow.mapSize.set(1024, 1024); Object.assign(lune.shadow.camera, { left: -6, right: 6, top: 6, bottom: -6 });
const lampe = new THREE.PointLight(P.chaud, 0, 12, 1.7); lampe.position.set(-.5, 2.15, -.9); lampe.castShadow = true; lampe.shadow.mapSize.set(1024, 1024); lampe.shadow.radius = 5; lampe.shadow.bias = -.004;
const ecran = new THREE.PointLight(P.froid, 0, 5, 1.8); ecran.position.set(.1, .95, .75); const devant = new THREE.PointLight('#fff0dc', 0, 8, 1.6); devant.position.set(.4, 2.6, 3.6); sc.add(hemi, lune, lampe, ecran, devant);
const halo = (c, s) => { const h = new THREE.Sprite(new THREE.SpriteMaterial({ map: lueur, color: c, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false })); h.scale.setScalar(s); sc.add(h); return h; };
const hLampe = halo(P.chaud, 3.4), hTel = halo(P.froid, 1.5); hLampe.position.set(-.5, 2.05, -1.1); hTel.position.set(.02, .62, -.05);
// ---- le héros : un sprite plat qui reçoit la lumière et projette une ombre
const S = Object.fromEntries(Object.entries(POSES).map(([k, g]) => [k, sprite(g, COULEURS(P))])), M_PX = 1.75 / 24;
const hero = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshStandardMaterial({ transparent: true, alphaTest: .5, side: THREE.DoubleSide, roughness: 1 })); hero.castShadow = true; hero.receiveShadow = true; sc.add(hero);
hero.customDepthMaterial = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, alphaTest: .5 });
// ---- caméra : [t, [x,y,z, cible x,y,z, champ]] ; peu de clés, courbe monotone, toujours en plongée
const vue = track([[0, [1.3, 5.0, 8.0, .3, .72, -.3, 31]], [T.excuse, [1.1, 5.2, 8.6, .35, .68, -.3, 31]], [T.decision + .4, [.6, 4.8, 8.0, .35, .72, -.3, 30]], [T.bascule + 1.2, [-.6, 6.0, 9.8, .3, .7, -.4, 31]], [T.victoire + 1, [.4, 4.6, 7.6, .4, .8, -.3, 30]], [DUR, [.4, 4.8, 8.0, .4, .8, -.3, 30]]]);

// ---- interface : textes en HTML par-dessus, positions en 1080x1920, zone sûre x 60-940, y 210-1480
const ui = document.getElementById('ui'), cree = (cls, parent = ui) => { const e = document.createElement('div'); e.className = cls; parent.append(e); return e; };
const txt = TEXTES.map(([a, b, type, texte, qui], i) => { const e = cree('t ' + type); if (qui) { const n = cree('nom', e); n.textContent = qui; } const c = cree('corps', e); c.textContent = texte; return { a, b, type, texte, e, c, id: 't' + i }; });
const fin = cree('carte'); fin.innerHTML = `<img src="${PRODUIT.logo}" alt=""><b></b><p></p><span></span>`; fin.children[1].textContent = PRODUIT.nom; fin.children[2].textContent = PRODUIT.promesse; fin.children[3].textContent = PRODUIT.cta;
fin.children[0].onerror = e => { e.target.style.visibility = 'hidden'; };
document.documentElement.style.setProperty('--k', K);
for (const [k, v] of Object.entries(P)) document.documentElement.style.setProperty('--' + k, v);

window.render = t => {
  t = clamp(t, 0, DUR); const on = ss(seg(t, T.bascule, T.bascule + .5)), nuit = 1 - on;
  // héros : poses échangées d'un coup, respiration à 2 images
  const nom = t < T.decision ? 'affale' : t < T.victoire ? (Math.floor(t * 8) % 23 === 0 ? 'debout2' : 'debout') : 'bras', s = S[nom], resp = Math.floor(t * 1.6) % 2 * M_PX;
  if (hero.material.map !== s.tex) { hero.material.map = s.tex; hero.customDepthMaterial.map = s.tex; hero.material.needsUpdate = hero.customDepthMaterial.needsUpdate = true; }
  const saut = nom === 'bras' ? Math.abs(Math.sin((t - T.victoire) * 5)) * .18 * (1 - seg(t, T.victoire + 1.2, T.victoire + 1.8)) : 0;
  hero.scale.set(s.w * M_PX, s.h * M_PX + (saut ? 0 : resp * .5), 1); hero.position.set(.25, s.h * M_PX / 2 + saut, -.25);
  // la pile : monte pendant l'excuse, descend pendant le travail
  const n = t < T.excuse + .5 ? 5 : t < T.pile ? 8 : t < T.travail ? 14 : Math.max(0, 14 - Math.floor((t - T.travail) / .35) * 2.4); pile.forEach((f, i) => { f.visible = i < n; });
  // lumières : un seul niveau pilote la matière, la source et le halo
  const v = 1 + .05 * Math.sin(t * 9.1) + .03 * Math.sin(t * 23.7); lampe.intensity = 46 * on * v; abat.material.emissiveIntensity = 1.8 * on * v; hLampe.material.opacity = .5 * on * v;
  const e = (t < T.decision ? 1 : 0) * (1 + .12 * Math.sin(t * 5.3)); ecran.intensity = 3.2 * e; tel.material.emissiveIntensity = 2 * e; hTel.material.opacity = .5 * e; tel.visible = t < T.decision;
  hemi.intensity = lerp(1.5, 1.5, on); lune.intensity = lerp(1.5, .7, on); devant.intensity = lerp(11, 20, on); sc.fog.color.set(P.encre);
  const c = vue(t); cam.position.set(c[0], c[1], c[2]); cam.fov = c[6]; cam.updateProjectionMatrix(); cam.lookAt(c[3], c[4], c[5]); hero.rotation.y = Math.atan2(cam.position.x - hero.position.x, cam.position.z - hero.position.z) * .6;
  rd.render(sc, cam);
  for (const x of txt) { const o = Math.min(x.type === 'hook' && x.a === 0 ? 1 : seg(t, x.a, x.a + .2), 1 - seg(t, x.b - .25, x.b)); x.e.style.opacity = o; x.e.style.visibility = o > 0 ? 'visible' : 'hidden'; if (x.type === 'dialogue') x.c.textContent = x.texte.slice(0, Math.ceil(x.texte.length * clamp((t - x.a) / Math.min(1.6, (x.b - x.a) * .5)))) || '\u00a0'; }
  const f = eio(seg(t, T.fin, T.fin + .4)); fin.style.opacity = f; fin.style.visibility = f > 0 ? 'visible' : 'hidden';
};
window.DUR = DUR; window.EV = EV;
window.TEXTS = t => [...txt.filter(x => t >= x.a && t < x.b).map(x => ({ id: x.id, text: x.texte, r: x.e.getBoundingClientRect() })), ...(t >= T.fin ? [{ id: 'fin', text: [PRODUIT.nom, PRODUIT.promesse, PRODUIT.cta].join(' '), r: fin.getBoundingClientRect() }] : [])].map(({ id, text, r }) => ({ id, text, x0: r.left, y0: r.top, x1: r.right, y1: r.bottom }));
// READY vaut true (pas une promesse) quand polices, images et matières sont prêtes
window.READY = false;
Promise.all([document.fonts.ready, ...['700 90px Cinzel', 'italic 60px "EB Garamond"'].map(f => document.fonts.load(f)), fin.children[0].decode().catch(() => { })]).then(() => { render(0); render(T.bascule + .5); render(0); window.READY = true; });
// aperçu à la main : espace = lecture, flèches = image par image
if (!Q.has('render')) { let t = 0, joue = false, avant = 0; addEventListener('keydown', e => { if (e.key === ' ') { joue = !joue; avant = performance.now(); requestAnimationFrame(boucle); } if (e.key === 'ArrowRight') render(t += 1 / 30); if (e.key === 'ArrowLeft') render(t = Math.max(0, t - 1 / 30)); }); const boucle = n => { if (!joue) return; t = (t + (n - avant) / 1000) % DUR; avant = n; render(t); requestAnimationFrame(boucle); }; }
