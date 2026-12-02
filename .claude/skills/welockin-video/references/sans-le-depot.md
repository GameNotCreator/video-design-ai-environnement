# Sans le dépôt (ChatGPT sans terminal, ou sans accès au code)

Dans le zip : `brand/facts.md` (les seuls faits permis), `examples/video-67/` (l'épisode modèle : lis `story.js`,
`TREATMENT.md` et la description avant d'écrire), `rules/` (les règles du client et des stats).

Le rendu demande le dépôt (`gamenotcreator/video-design-ai-environnement`), la bibliothèque Lemo-Opuscar, Node,
Chromium et ffmpeg. Sans eux, on ne rend pas : on prépare tout ce qui fait la qualité, pour que le rendu soit mécanique.

## Ce que tu livres

1. **Le choix de l'idée** en une ligne : quelle règle ou quelle stat l'a guidé (`references/niveau-qualite.md`).
   Si le client n'a pas donné de stats, dis-le ; n'invente aucun chiffre.
2. **`script.md`** : le script FR et sa version EN, au format de `video/video-67/script.md` (lieu, heure, ce que fait
   chaque étage, les répliques, « Même X. / Deux Y. », « Haut ou bas ? », la carte).
3. **`TREATMENT.md`** : logline, pourquoi, 3 structures et le choix, beats horodatés (≤ 8 lignes, timeline type de
   `references/anatomie-episode.md`), musique (le moment fort où doit tomber le drop), son, personnages, sous-titres.
4. **`story.js`** complet (FR + EN), au contrat de `references/anatomie-episode.md` : c'est la partie qui fixe le
   rythme, et elle se colle telle quelle dans le dossier vidéo.
5. **Le plan de `scene.js`** : le décor de chaque étage, les personnages (look, poses par beat), les lumières (une
   devant les personnages), ce qui cache quoi à éviter. Le code lui-même s'écrit dans le dépôt, avec les modèles.
6. **La description** `video-N_v1_tiktok.md` (FR + EN, `references/publication.md`).
7. **La grille de revue** remplie à l'avance : pour chaque beat, ce qui doit se lire sur le still.

## Ce que tu dis au client

« Le paquet est prêt (script, traitement, timeline, description). Le rendu se lance dans le dépôt :
`sh tools/new-video.sh <agent> "<titre>"`, puis `sh tools/videotpl/mk.sh N`, coller `story.js`, écrire `scene.js` /
`extra.js` / `mix.py`, puis `sh tools/videotpl/render.sh N`. » Ne promets jamais un MP4 que tu n'as pas rendu, ni une
date de publication que tu n'as pas programmée.
