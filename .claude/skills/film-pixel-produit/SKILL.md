---
name: film-pixel-produit
description: >
  Écrit et fabrique un court film vertical animé en pixel art 2.5D (décor 3D miniature, personnages en pixels) qui montre un
  cas d'usage précis ou vend un produit : hook, script en beats, mise en scène, rendu par le code avec Lemo-Opuscar, sons,
  contrôle, MP4. À utiliser dès qu'on demande une vidéo pixel, une scène animée pixel art, un film façon jeu rétro ou RPG, une
  pub animée sans tournage, « fais-moi une vidéo qui montre quelqu'un qui… », ou qu'on donne un script à transformer en
  animation pixel, même sans nommer Lemo-Opuscar. Make a pixel-art / 2.5D animated product video or scene.
  Ne pas utiliser pour monter des rushs filmés, refaire une vidéo existante d'après un lien, publier ou programmer un post,
  une image pixel fixe seule, ou un vrai jeu jouable.
---

# Film pixel qui vend un produit

## Objectif

Livrer un film vertical de 18 à 30 s qu'on comprend **sans le son** et qu'on résume en une phrase : « quelqu'un avait tel
problème, il a fait tel geste, voilà ce qui a changé ». Le script fait le film ; le rendu ne sauve jamais une idée floue.

## Ce qu'il faut au départ

| Entrée | Si elle manque |
|---|---|
| Le produit et **un seul** cas d'usage | Le déduire du brief, le dire en une ligne, continuer |
| Les faits vérifiés (`faits.md`, un par ligne) | L'écrire avec ce que l'utilisateur a donné. Aucun chiffre, prix, avis ou classement inventé |
| Le script, s'il existe | L'écrire (étape 2). S'il est fourni, **ne pas le réécrire** : en tirer le texte à l'écran, signaler un vrai problème en une ligne |
| Logo et bouton officiels | Nom en toutes lettres sur la carte de fin. Un logo ne se redessine jamais, encore moins en pixels |
| Langue, voix | Langue du public ; sans voix (texte + sons) si rien n'est dit |

Un script reçu est une vidéo à livrer : avancer avec des choix raisonnables, montrer le film, corriger ensuite.

## Déroulé

1. **Installer.** Bibliothèque Lemo-Opuscar (dépôt public `github.com/lemomo-ai/lemo-opuscar`) : si le skill `lemo-opuscar`
   est là, lancer son `scripts/setup.sh`, puis `setup.sh deps` (et `deps voice` pour une voix Kokoro hors ligne). Noter le
   `LIB=` affiché. Lire `$LIB/styles/hd-2d/STYLE.md` et, pour un personnage qui joue, `$LIB/DIRECTOR.md`.
2. **Écrire le script** : lire [references/scripting.md](references/scripting.md). Produire dans `TRAITEMENT.md` :
   trois structures candidates et le choix, la phrase-résumé, 8 beats au plus, la table des sons.
3. **Partir du modèle** : copier `assets/modele/` dans le dossier du film. Tout ce qui change est dans `contenu.js` (durée,
   textes, beats, sons, palette) ; le décor, les poses et la caméra sont dans `film.js` et `pixels.js`.
   Le modèle est un point de départ technique : **changer le décor, le héros et l'action**, sinon tous les films se ressemblent.
4. **Vérifier le script avant de rendre** : `python3 scripts/verifier_script.py contenu.js --faits faits.md`. Corriger jusqu'à PASS.
5. **Regarder les images fixes** : `sh build.sh stills` donne une planche, une image par beat. Lire
   [references/mise-en-scene.md](references/mise-en-scene.md), noter chaque plan sur 10 (lisible, rythme, continuité, hook,
   marque), refaire tout ce qui est à 7 ou moins, ne pas toucher aux 9. Deux à quatre tours.
6. **Brouillon** (`sh build.sh brouillon`) pour juger le rythme, puis **master** (`sh build.sh master`) en arrière-plan.
7. **Contrôler et livrer** (voir plus bas).

```bash
export LIB=/chemin/lemo-opuscar SKILL=/chemin/film-pixel-produit   # sans GPU : export LEMO_ANGLE=swiftshader
sh build.sh stills && sh build.sh brouillon
```

## Règles de décision

- **Quel plan pour ouvrir ?** Celui qui montre l'enjeu ET l'objet du problème dans la même image, hook déjà écrit. Jamais un
  plan d'ambiance, un logo ou un fondu : la première image décide de tout.
- **Montrer ou dire ?** Si un beat ne change rien à l'image, il n'existe pas. « Il se sent mieux » n'est pas un beat ;
  « la lampe s'allume et la pile descend » en est un.
- **Le produit apparaît quand ?** Au moment de la bascule, par un geste et sa conséquence dans le décor, pas par une liste de fonctions.
- **Voix ou pas ?** Voix si le script porte une histoire racontée. Sinon texte et sons : plus rapide, et la plupart regardent sans son.
- **Trop long ?** Couper un beat, ne jamais accélérer la voix ni raccourcir un texte sous son temps de lecture.
- **Le client demande un changement ?** Faire une version suivante avec seulement ce qui est demandé ; garder l'ancienne.

## Contraintes

- `render(t)` est une **fonction pure du temps** : pas de transition CSS, de `setTimeout`, de `Date.now()` ni de
  `Math.random()`. Sinon la vidéo saute, car les images sont rendues dans le désordre par plusieurs processus.
- `window.READY` vaut `true` (pas une promesse) une fois polices et images chargées, sinon l'outil attend 180 s puis échoue.
- Zone sûre en 1080×1920 : tout ce qui compte dans x 60–940, y 210–1480. Pour servir aussi de pub Reels et Stories : y 330–1248.
- Aucun nom de jeu, d'éditeur ou de style protégé à l'écran, ni personnage reconnaissable. Aucune personne réelle.
- Musique : un morceau dont on a les droits, ou aucun. Le noter dans `CREDITS` avec les polices.

## Pannes fréquentes

| Symptôme | Cause et remède |
|---|---|
| Image noire en 3D | Pas de GPU : `LEMO_ANGLE=swiftshader` |
| Héros en silhouette noire | Un sprite éclairé de dos est noir : garder une lumière **devant** lui |
| La boîte de dialogue cache le héros | Descendre la cible de la caméra pour remonter la scène ; le héros vit au-dessus de y = 1100 |
| Le film paraît mou | Plus de 3 s entre deux états visibles : avancer la bascule |
| Tout bouge, on ne suit rien | Une seule action au premier plan à la fois ; caméra et lumière glissent, le reste attend |
| Ça fait bon marché | Rebonds élastiques, particules décoratives, deux couleurs saturées : enlever |
| Le rendu final dure trop | Tester sur le brouillon ; un seul rendu à la fois, 3 processus ; 30 images/s suffisent |

## Contrôle qualité

Avant de livrer, dans cet ordre :
1. `controle_video.py out/film.mp4 --duree 15-35` finit sur **PASS** (taille, volume, noirs, image figée).
2. Regarder la planche finale et les trois dernières secondes, pas seulement les chiffres.
3. Test sans le son : écrire la phrase-résumé en ne regardant que les images. Si elle ne correspond pas à celle de l'étape 2, corriger.
4. Chaque nombre, promesse et nom à l'écran est dans `faits.md`.

Ce qui n'a pas pu être vérifié (voix non écoutée, droit d'un son) est dit à l'utilisateur, pas passé sous silence.

## Ce qu'on livre

```
<film>/  contenu.js film.js pixels.js index.html build.sh son.json faits.md TRAITEMENT.md CREDITS
         out/film.mp4  out/planche.jpg
```
Et dans le message : la phrase-résumé, la durée, ce qui a été vérifié, ce qui reste incertain. Pas de publication : c'est un autre travail.

## Ressources

- [references/scripting.md](references/scripting.md) : structures, hook, beats, exemples à suivre et à éviter. **Avant d'écrire.**
- [references/mise-en-scene.md](references/mise-en-scene.md) : lumière, caméra, sprites, texte, son. **Avant de noter les images.**
- `scripts/verifier_script.py`, `scripts/mixer.py` (`--effets` liste les sons intégrés), `scripts/controle_video.py`.
- `assets/modele/` : film complet de 19 s qui se rend tel quel une fois `PRODUIT` rempli.
