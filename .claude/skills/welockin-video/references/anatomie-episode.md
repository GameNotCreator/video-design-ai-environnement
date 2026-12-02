# Anatomie d'un épisode « Deux trajectoires »

Modèle complet à lire avant d'écrire : `video/video-67` (« Le match du samedi »), puis deux autres épisodes récents
(`video/video-60` à `video/video-66`). On **apprend leurs techniques**, on ne recopie jamais leur histoire.

## Le format

- Une **maison coupée** : deux étages identiques l'un au-dessus de l'autre (`FY = [2.25, 0]`), le même décor, le même
  étudiant (le héros, haut rouge `#C41919`, seule couleur saturée du film).
- **En haut** il reste sur son téléphone (lumière bleue froide du téléphone) ; **en bas** il verrouille son téléphone
  (carte « Verrouillé · h:mm:ss » qui apparaît ~0,8 s) et vit la scène (lumière chaude).
- Les deux étages jouent **en même temps** ; ils divergent sur un seul choix, et la différence finit par **se voir**.
- Fin : texte sur noir « Même X. / Deux Y. », puis « Haut ou bas ? » (`TXT1`, `TXT2`), puis la carte de fin.
- 23–25 s. Pas de voix off : boîtes de dialogue tapées + bruitages + une musique de la bibliothèque.

## Timeline type (secondes, à ajuster à l'histoire)

| t | Ce qui se passe |
|---|---|
| 0,0 | les deux étages, le héros sur son téléphone, quelqu'un ou quelque chose qui attend ; `CAPTION` (le hook écrit) en haut |
| 0,8 | en bas : la carte « Verrouillé » (son de cadenas) ; ~2 s le téléphone part (sac, tiroir) |
| 3,0 | saut de temps 1 (`COUNTER` : l'heure en haut de l'image) ; première réplique (`LINES`) ; `capOut` ≈ 3,2 |
| 3–8 | en bas il agit, en haut il répond « J'arrive… » sans bouger ; un état visible change toutes les ~2 s |
| ~8,6 | saut de temps 2 : le moment de vérité (coup de sifflet, le prof, le train) |
| ~12,5 | **le moment fort** (le but, la photo, l'étoile) : le drop de la musique tombe ici |
| ~14 | le verdict : en haut il lève les yeux (trop tard) ; en bas on le voit heureux, entouré |
| 17,2 | `TXT1` sur noir ; 18,2 `TXT2` « Haut ou bas ? » ; 21,0 carte de fin jusqu'à `DUR` (~24,2) |

## Les fichiers (créés par `sh tools/videotpl/mk.sh N`, sauf ceux qu'on écrit)

Copiés par le gabarit, on n'y touche pas : `index.html`, `main.js` (le contrat de page : `window.render(t)`, `DUR`,
`READY`, `EV`, `TEXTS`), `ui.js` (hook, boîtes de dialogue, compteur, textes de fin, carte), `people.js`
(personnages pixel), `px.js`, `kit.js`, `fx.js`, `post_ts.js` (bibliothèque Lemo-Opuscar), `fonts/`, `assets/`
(le vrai logo).

### `story.js` : la source unique de vérité

```js
export const DUR = 24.2;
export const EN = new URLSearchParams(globalThis.location?.search || '').get('lang') === 'en';
export const JUMPS = [3.0, 8.6, 14.0];                    // les sauts de temps
export const T = { capOut: 3.2, lock: .8, ..., verdict: 14.0, end: 17.0,
  txt: 17.2, txt2: 18.2, txtOut: 21.0, card: 21.0, logo: 21.05, line: 21.15, plat: 21.35 };   // obligatoires
export const SHOTS = [{ id: 'room', a: 0, b: T.txt - .2 }, { id: 'black', a: T.txt - .2, b: T.card }, { id: 'card', a: T.card, b: DUR }];
export const shotAt = t => SHOTS.find(s => t >= s.a && t < s.b) || SHOTS[SHOTS.length - 1];
export const SERIES = '', CAPTION = EN ? 'Kickoff in 10 minutes.' : 'Match dans 10 minutes.';
export const LINES = [ { id: 'c1', who: 'COACH', text: EN ? 'We\'re waiting for you!' : 'On t\'attend !', a: 3.25, b: 6.32, y: 900 }, ... ];
export const COUNTER = EN ? [[JUMPS[0], 'Saturday 8:50 AM'], ...] : [[JUMPS[0], 'Samedi, 8:50'], ...];
export const CNT = { end: T.end, y0: 300, y1: 300, size: 76 };
export const EVENTS = [{ t: T.lock, type: 'lock' }, { t: T.goal, type: 'goal' }, { t: T.verdict, type: 'verdict' }];
export const TXT1 = EN ? 'Same match.\nTwo Saturdays.' : 'Même match.\nDeux samedis.', TXT2 = EN ? 'Top or bottom?' : 'Haut ou bas ?';
export const LINE = EN ? 'Block your distractions.' : 'Bloque tes distractions.', PLAT = 'iOS · Windows · macOS';
export const MUSIC = { file: '<id YouTube de la piste>' };
```

- Chaque texte existe en FR et en EN (`EN ? … : …`) : la version anglaise sort du même code avec `?lang=en`.
- `LINES` : boîtes de dialogue (`who` = nom en capitales, `a`/`b` = apparition/disparition, `y` = hauteur de la
  boîte, souvent 900 entre les deux étages). Une réplique courte, orale, qui tient sur une ligne en FR **et** en EN.
- `EVENTS` : chaque événement sonore au temps exact de son image (lus par `mix.py` via `events.json`).

### `scene.js` : le décor, fonction pure du temps

```js
export function build() {
  const scene = new THREE.Scene();
  const floors = FY.map((y0, f) => { /* un groupe par étage : sol, murs, décor, personnages, lumières */ });
  function update(t, shot, cam, post, renderer) {
    /* caméra : poussée lente monotone (eio), jamais de rebond */
    floors.forEach((F, f) => { const up = f === 0; /* positions et poses de chacun selon t et l'étage */ });
    /* mise au point, bloom, exposition */
  }
  return { scene, update };
}
```

- Personnages : `makePerson(look, frames)` de `people.js` (poses : phone, standphone, sit, sittalk, look, write,
  stand, walk, wave, talk, push, film, kneel, guitar, clap, sitclap, sitpoint, kick… ; `WALK` pour la marche) ;
  un chien : `makeDog`. `P.frame(nom)` choisit le dessin, `P.face(cam, flip)` l'oriente.
- **Une lumière ponctuelle devant les personnages** de chaque étage (sinon les sprites sont noirs), la lumière du
  téléphone en haut (`PointLight` bleue, allumée quand il le regarde).
- Rien d'aléatoire non seedé (`hash`, `mulberry` de `/core/lib.js`), pas de `Date.now()`, pas d'état accumulé entre
  deux frames : `update(t)` doit donner la même image pour le même `t`.
- Personnages à l'échelle 0,82 quand ils sont 4–5 sur un étage ; vérifier qu'aucun ne cache le héros, son téléphone
  ou l'objet de la révélation.

### `extra.js` : l'UI 2D en plus

`extra(g, t, H, layer)` dessine sur le calque 2D (`'over'`) : la carte « Verrouillé » + cadenas + minuteur qui
descend, au coin de l'étage du bas, **jamais sur le héros** ; `extraTexts(t)` déclare ces textes pour `readcheck`.

### `mix.py` : le son

```python
from mixkit import *                       # tools/mixkit.py
DUR, EV = events(HERE); e = lambda ty: next(x['t'] for x in EV if x['type'] == ty)
mus = track('<id>')                         # une piste de assets/music/ (catalogue assets/music/README.md)
place(mix, mus, DROP_DANS_LA_PISTE - e('goal'), 0, DUR, .45, .05, 1.6)   # le drop tombe sur le moment fort
# puis un bruitage par événement : cadenas, zip, pas, sifflet, applaudissements, montée sur le verdict, carillon par réplique
finish(mix, HERE)
```

- Choisir une piste **pas utilisée dans les 3 derniers épisodes** ; noter le choix dans `TREATMENT.md`, `CREDITS` et
  la colonne « Utilisée dans » du catalogue.
- Tester `mix.py` dès qu'il est écrit, pas après 10 minutes de rendu.

### `TREATMENT.md`, `script.md`, `CREDITS`

Même plan que `video/video-67` : logline ; pourquoi (quelle stat ou quelle règle a guidé le choix) ; 3 structures et
le choix ; beats (≤ 8 lignes) ; musique ; son ; personnages ; sous-titres ; revue (ce qui a été corrigé à chaque
round) ; contrôle final (durée, LUFS, readcheck FR/EN, frames noires attendues). `script.md` garde le script verbatim
FR + EN et le journal des versions. `CREDITS` liste la musique, le code de la bibliothèque (MIT), les polices (OFL).
