---
name: copie-video-courte
description: >
  Refait une vidéo TikTok, un Reel Instagram ou un YouTube Short plan par plan, en dessin animé par le code (Lemo-Opuscar), en
  gardant sa voix d'origine en entier : téléchargement, visionnage image par image, découpage, séparation de la voix et des
  personnes, coupe d'un passage gênant, dessin des plans, comparaison avec l'original. À utiliser dès qu'on envoie un lien TikTok,
  Instagram ou YouTube Shorts avec « copie cette vidéo », « refais la même », « même structure pour mon produit », « garde la voix »,
  « récupère l'audio », « découpe ce reel », recreate this reel, remake with the same audio. Ne pas utiliser pour monter ses propres
  rushs, pour repartir d'un script sans vidéo modèle, pour créer une nouvelle voix, ni pour republier la vidéo d'un autre telle quelle.
---

# Refaire une vidéo courte en gardant sa voix

## Objectif

Une vidéo que l'on reconnaît comme « la même », plan pour plan et mot pour mot à l'oreille, mais **dont chaque image est à nous** :
mêmes durées, mêmes cadres, mêmes idées, nos personnages, nos couleurs, notre produit.

## Ce qu'il faut au départ

| Entrée | Si elle manque |
|---|---|
| Le lien ou le fichier | Indispensable |
| Le produit et l'endroit où il apparaît | Par défaut : sur la phrase d'action, puis la carte de fin |
| Droit d'utiliser la voix | Demander une fois ; sinon livrer en écrivant « droits non vérifiés » |
| Passages à enlever (concurrent, nom, promo) | Les repérer et les proposer |

Outils : `ffmpeg` 6 ou plus, `yt-dlp`, `node`, `python3` avec `numpy`, `faster-whisper`, `"audio-separator[cpu]"`, `sherpa-onnx`
(si plusieurs personnes parlent), et la bibliothèque Lemo-Opuscar (https://github.com/lemomo-ai/lemo-opuscar) dans `$LIB`.

## Déroulé

`D` = dossier de travail, `S` = dossier `scripts/` de ce skill.

1. **Télécharger** : `sh $S/telecharger.sh <lien ou fichier> D`. Refusé ? Demander le fichier, ne pas contourner.
2. **Transcrire** : `transcrire.py D/ref.mp4 D/mots.json --langue en`. Corriger noms et mots « à réécouter ».
3. **Regarder** : `analyser.py D`, ouvrir **toutes** les planches, puis chaque geste flou avec `analyser.py D --images 3.2-4.4`.
   Remplir les colonnes de `decoupage.md` : cadre, action, texte à l'écran, son. Méthode : [references/regarder.md](references/regarder.md).
4. **Séparer** : `separer_voix.py D/ref.wav D --personnes auto --mots D/mots.json` (donner le nombre s'il est connu).
5. **Couper seulement si nécessaire** : `couper_voix.py D/voix.wav D/mots.json film --plans D/plans.json`, avec
   `--enlever "mots exacts"` pour un concurrent, un nom, un appel à l'action. Sans `--enlever`, la voix reste entière.
6. **Dessiner** : copier `assets/modele/` dans `film/`, écrire `decoupage.js` (un plan par ligne), copier `personnes.json` et
   `ref.mp4` dans `film/`. Guide : [references/redessiner.md](references/redessiner.md).
7. **Vérifier par étapes** : `build.sh stills` (planche), puis `brouillon`, puis `master`. `comparer.py` tourne à chaque rendu.
8. **Livrer**, avec les crédits et le risque de droits en clair.

```bash
export LIB=/chemin/lemo-opuscar SKILL=/chemin/copie-video-courte   # sans GPU : export LEMO_ANGLE=swiftshader
sh film/build.sh stills && sh film/build.sh brouillon && sh film/build.sh master
```

## Règles de décision

- **Voix isolée ou son complet ?** Musique d'origine sans droits, ou passage à couper : `voix_projet.wav` + une musique à nous.
  Voix déjà seule : garder `ref.wav`, la séparation abîmerait un peu le timbre.
- **Coller à l'original jusqu'où ?** Durée des plans, cadre, ordre, moment des textes : au dixième de seconde. Dessin,
  typographie, couleurs, mots écrits : à nous.
- **Plan impossible à redessiner** (foule, sport) ? Garder l'idée avec un objet ou un mot plein écran, même durée.
- **Où mettre le produit ?** Quand la voix dit d'agir. Si elle n'en parle jamais : seulement sur la carte de fin, après la voix.
- **Le modèle est un dessin en relief ou en pixels ?** Garder `decoupage.js` et la voix, choisir un autre style de la bibliothèque.
- **Le client veut les vraies images, coupées et recadrées ?** Ce n'est pas ce skill : c'est du montage, et il faut leur licence.

## Contraintes

- **La voix n'est jamais réécrite, accélérée ni imitée.** On peut enlever un passage, pas en fabriquer un.
- **Personne réelle** : ni visage, ni nom, ni signe reconnaissable. Des personnages génériques. Regarder surtout la **première et la
  dernière image** : c'est là que se cachent un nom ou un compte.
- **Pas de fausse recommandation** : la voix d'une vraie personne ne doit jamais sembler vendre notre produit. Séparer nettement sa
  phrase et notre carte de fin ; retirer une coupe qui change le sens.
- **Droits** : lien, auteur et date vont dans `credits.md`. Le dire simplement : le son peut être retiré ou réclamé par son auteur.
  Jamais dans une publicité payante sans accord écrit.
- `ref.mp4` et `ref.wav` sont des documents de travail : ni publiés, ni dans un dépôt public.
- Pas de contournement (cookies d'un autre compte, proxy, contenu privé). Une vidéo publique à la fois.

## Pannes fréquentes

| Symptôme | Remède |
|---|---|
| YouTube demande de prouver qu'on n'est pas un robot | Normal depuis un serveur : le client lance `yt-dlp` chez lui et envoie le fichier |
| Tout le reel compte pour un seul plan | Baisser `--seuil` à 0.15 ; sinon se fier aux « moments » (↳) coupés aux phrases |
| Trop de plans | Titres animés pris pour des coupes : fusionner à la main, `--seuil 0.4` |
| Une personne compte pour trois | `--personnes 1` ou `2` au lieu de `auto` |
| Les deux bouches bougent ensemble | `personnes.json` absent de `film/`, ou lettres A et B inversées dans `decoupage.js` |
| `voix absente ou couverte` | Musique trop forte (`gain_db` plus bas) ou effet posé sur un mot |
| Le titre arrive trop tôt | `sur` doit reprendre les mots dits **dans ce plan** |

## Contrôle qualité

- [ ] `comparer.py` : **PASS**, voix retrouvée partout sauf les passages enlevés exprès, décalage de moins de 60 ms.
- [ ] `controle_video.py` : **PASS**.
- [ ] Comparaison regardée : même idée à chaque plan ; sinon refaire les plans notés 7/10 ou moins.
- [ ] Aucun nom, visage, logo ou compte de l'original ; ni concurrent, à l'image comme au son.
- [ ] Sans le son, on raconte la même histoire que l'original en une phrase.

## Ce qu'on livre

`film/out/film.mp4`, `comparaison.jpg` (pour le client seulement), `decoupage.md`, `credits.md`, et un message court : ce qui est
identique, ce qui a été enlevé de la voix (mot à mot), les droits non vérifiés. Une modification = seulement ce qui est demandé.

## Ressources

- [references/regarder.md](references/regarder.md) : remplir le découpage, lire une transition, choisir quoi couper. **Étapes 3 à 5.**
- [references/redessiner.md](references/redessiner.md) : le modèle, les scènes, les personnages, le son. **Étapes 6 et 7.**
- `assets/modele/` : film prêt à remplir. `scripts/mixer.py --effets` : effets sonores intégrés.
