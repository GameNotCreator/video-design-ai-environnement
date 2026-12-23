---
name: welockin-video
description: >
  Make a WeLockIn drawn film to the studio's quality bar: an episode of the « Deux trajectoires » series (2.5D pixel art, a
  cut-away house with the same student on two floors: upstairs he scrolls, downstairs he locks his phone, ending on « Haut ou
  bas ? »), rendered in code, checked and delivered with its description, waiting for the client's yes before it is scheduled.
  Use when asked for a new WeLockIn episode or drawn video, when a script arrives without a clip or a reel, when such a video
  must be revised (v2, v3), or when asked how the studio makes its videos. For a talking-head clip or a reel to redraw, read
  docs/usine.md §5 and tools/README.md first. Works in the video-design-ai-environnement repository (Codex, Claude Code);
  without the repository it produces the full creative package and hands the render off.
---

# WeLockIn : faire une vidéo au niveau du studio

Ce skill résume comment les vidéos WeLockIn sont faites, de l'idée au post programmé. Il ne remplace pas `AGENTS.md`
du dépôt : en cas de doute, `docs/usine.md` (règles et comptes du jour) gagne, puis `AGENTS.md`, puis `docs/strategie.md`.
C'est le format des vidéos 34 à 97 ; depuis le 15/12 la production vient surtout des reels et des clips du client.
On parle au client **en français**.

## 0. Où tu es

- **Dans le dépôt** (`gamenotcreator/video-design-ai-environnement`, branche de ton agent) : suis le §3 à la lettre.
  Les commandes supposent la racine du dépôt comme dossier courant.
- **Sans le dépôt** (ChatGPT, skill importé en zip) : les fichiers du dépôt cités ici sont copiés dans le zip :
  `brand/` (`facts.md`, `BRAND.md`, `ig-voice.md`), `examples/video-67/` (un épisode complet), `rules/` (`usine.md`, `AGENTS.md`,
  `strategie.md`, `meta-ads.md`, les règles de performance). Fais le §1, le §2 et les étapes 1 à 5 du §3 par écrit (script,
  traitement, `story.js`, descriptions), puis dis au client que le rendu se lance dans le dépôt
  (`references/sans-le-depot.md`). N'invente jamais un MP4 ni des chiffres de stats.

## 1. Les règles du client (jamais négociables)

1. **Faits** : seulement ceux de `brand/welockin/facts.md` (Nuclear lock : rien ne l'arrête avant la fin du timer, même
   un redémarrage ou une désinstallation ; iOS, macOS, Windows ; Android « bientôt », jamais montré dispo). **Gratuit à installer,
   offres payantes dans l'appli** : « Free to download » / « Gratuit à télécharger », jamais « free » seul. Aucun
   chiffre, prix, classement, témoignage ou nom d'université inventé.
2. **Langues** : une version anglaise et une française ; laquelle va où : `docs/usine.md` §3 (anglais par défaut, jamais de français sur YouTube).
3. **Format** : 1080×1920, 9:16, 20–25 s, sous-titres et textes brûlés dans l'image, zone sûre x 60–940, y 210–1480.
4. **Style** : 2.5D pixel art (`hd-2d`), un seul accent saturé : le rouge fez `#C41919`, porté par le héros.
5. **Concurrents** (Opal, Brainrot) : jamais nommés, montrés ni comparés, ni à l'écran ni dans une légende.
6. **Publication** : seulement après le **oui du client**, sur **une seule marque**, au créneau libre de cette marque (`docs/usine.md` §3 et §4),
   jamais à moins de 3 h d'un autre post du compte. Jamais l'Instagram ni le Facebook officiels. Que des vidéos neuves.
7. **Le texte du client** n'est jamais réécrit : on dérive le texte à l'écran ; un problème se signale en une ligne.
8. **Pas d'aller-retour** : un script reçu = une vidéo livrée. Une demande de modif = appliquée telle quelle, version suivante.
9. Jamais les comptes perso ; jamais publier ou répondre à un commentaire sans accord.

## 2. Le niveau de qualité (ce qui fait la différence)

Une vidéo n'est livrée que si **tout** ceci est vrai (`references/niveau-qualite.md` donne le détail et les mesures) :

1. **Frame 0 = l'enjeu** : les deux étages, le héros et son téléphone lisibles en une demi-seconde, le hook écrit
   (`CAPTION`) déjà là. Pas de plan d'ambiance, pas de logo d'abord.
2. **Hook ≤ 3 s, ≤ 8 mots** à l'écran. Les gens partent à 3–5 s (TikTok : 3,4–5,5 s regardées sur 24 s, le 02/12).
3. **Un nouvel état visible avant 5 s**, puis un changement au moins toutes les 2 s jusqu'à la révélation
   (cadenas qui se ferme, quelqu'un qui arrive, la lumière qui change, l'heure qui saute).
4. **La révélation se voit, elle ne se lit pas** : en bas il marque, il dort, il est sur la photo ; en haut la chaise
   vide, le banc, le train parti. Le texte ne porte jamais l'idée seul.
5. **Un être vivant qui attend** (le coach, le père, le chien, la petite sœur) bat les concepts « objet ».
6. **Une seule chose bouge à la fois au premier plan** ; caméra et lumière glissent toujours (c'est le style).
7. **Le son tombe sur l'image** : chaque bruitage sur le pic réel de son événement (`EVENTS`), le drop de la musique sur
   le moment fort, −14 LUFS, true peak ≤ −1 dBTP.
8. **Lisible sur un téléphone** : boîtes de dialogue en serif italique ≥ 58 px, hook ≥ 72 px, `readcheck` OK dans les
   **deux** langues.
9. **Fin** : « Même X. Deux Y. » puis « Haut ou bas ? » sur noir, puis l'écran de fin (client, 08/12) : fond sombre,
   l'icône de l'app (vrai logo sur carré crème arrondi), « Télécharge maintenant » / « Download now » et le badge App Store officiel, tenue 2,5–3,2 s.
10. **Revue honnête** : chaque plan noté /10 (lisibilité, rythme, continuité, branding, hook), tout ce qui est ≤ 7
    corrigé, 2 à 4 rounds. Le test « une phrase sans le son » passe.

## 3. Le pipeline, commande par commande (dans le dépôt)

1. **Préparer** : `git fetch` et se mettre sur sa branche à jour ; `sh tools/setup.sh` ; puis `. tools/env.sh` dans
   **chaque** commande qui rend (l'état du shell ne persiste pas). Lire `AGENTS.md`, `docs/strategie.md`,
   `docs/backlog.md`, la section « Règles » de `docs/performance-notes.md`, `brand/welockin/facts.md`.
2. **Choisir l'idée** : la ligne « à faire » de `docs/backlog.md` que les stats désignent (meilleure vidéo du moment,
   ce qu'elle a de différent), sujet à son heure (un match du samedi publié le samedi matin). Pas de remake.
3. **Créneaux d'abord** : lire le planning Metricool (publiés et à venir), le sauver en JSON, lancer
   `python3 tools/check_spacing.py --hours 8 --per-day 3 <fichier>`, une marque par fichier ; repérer le premier créneau libre.
4. **Réserver** : `sh tools/new-video.sh <agent> "<titre>"`, puis `git add video/video-N/CLAIM && git commit -m
   "video-N: claim" && git push` **tout de suite** (sinon l'autre agent prend le même numéro). Puis
   `sh tools/videotpl/mk.sh N`.
5. **Écrire** (`references/anatomie-episode.md`, modèles : `video/video-34` à `video/video-67`) :
   - `script.md` (script verbatim FR + EN, origine, journal des versions) et `TREATMENT.md` (logline, pourquoi,
     3 structures et le choix, beats horodatés ≤ 8 lignes, musique, son, personnages, sous-titres) ;
   - `story.js` : la timeline, source unique de vérité (`DUR`, `T`, `SHOTS`, `CAPTION`, `LINES`, `COUNTER`, `EVENTS`,
     `TXT1`, `TXT2`, textes FR/EN par `EN ? … : …`) ;
   - `scene.js` (le décor et les personnages, fonction pure de `t`), `extra.js` (carte « Verrouillé », UI 2D),
     `mix.py` (musique de `assets/music/` coupée pour que son drop tombe sur le moment fort + bruitages `tools/mixkit.py`).
6. **Contrôles avant rendu** :
   - `python3 .claude/skills/ig-reel/beats.py <lignes.txt> --target 24` : hook ≤ 3 s ;
   - `python3 .claude/skills/ig-reel/hookscore.py --hook "<hook EN>"` : viser ≥ 50 (lexique anglais) ;
   - `sh video/video-N/build.sh stills` puis regarder **chaque** still (zone sûre, rien de caché, le héros lisible) ;
   - tester `mix.py` tout de suite (`. tools/env.sh && "$LIB/.venv/bin/python" video/video-N/mix.py`).
7. **Rendre** (sans GPU : 30 fps, ~10 min pour 24 s) : `sh tools/videotpl/render.sh N` **en arrière-plan**
   (`events`, `readcheck`, frames, mix, mux, compression), puis `sh tools/videotpl/render_en.sh N`. Un rendu à la fois
   (verrou), ne jamais tuer un rendu qu'on n'a pas lancé, ne pas attendre avec `sleep`.
8. **Revue** : planche contact (une frame par beat et 0,3 s après), notes /10, corriger ≤ 7, re-rendre
   (`references/niveau-qualite.md` §Revue).
9. **Livrables** dans `video/video-N/output/` : `video-N_v1.mp4` (FR), `video-N_v1_en.mp4` (EN),
   `video-N_v1_tiktok.md` (légendes FR + EN, format `references/publication.md`), `video-N_v1_poster.jpg`,
   `video-N_v1_sheet.jpg`, cover facultative (`tools/remotion/render-cover.mjs`), `CREDITS` à jour.
10. **Contrôle final** : `python3 .claude/skills/welockin-video/scripts/preflight.py video/video-N` doit finir sur
    `PASS` (taille, durée, loudness, légendes, mots interdits). Regarder les dernières secondes du film.
11. **Livrer** : une ligne « pas accepté » par version dans `docs/validation.md`, `python3 tools/usine.py` (PASS), commit (`video-N: …`) + push.
    Envoyer au client le MP4 et la description, en français, en quelques lignes : ce qui est fait, l'impact de la dernière vidéo, la question
    « oui ou non, et sur quelle marque ? ».
12. **Après son oui, et seulement alors** : programmer (`docs/posting.md`) avec une URL brute GitHub épinglée sur le commit et vérifiée en 200,
    relancer `check_spacing.py`, noter dans `docs/posting-log.md` et dans le registre, dire où et quand ça sort.

## 4. Pièges connus (ils ont tous coûté un rendu)

`references/pieges.md` : personnages éclairés par une lumière **devant** eux (sinon sprite noir), WebGL noir sans
`LEMO_ANGLE=swiftshader` (`tools/env.sh`), cinq personnages qui remplissent l'étage et cachent l'action (échelle 0,82),
un personnage qui cache le téléphone du héros, la carte « Verrouillé » sur le héros, `mix.py` qui casse après 10 min de
rendu, la version EN qui déborde d'une boîte (readcheck EN), une piste déjà utilisée la veille, un post programmé à
moins de 3 h d'un carrousel de l'autre agent.

## 5. Fichiers de ce skill

| Fichier | Quand le lire |
|---|---|
| `references/anatomie-episode.md` | avant d'écrire `story.js`, `scene.js`, `extra.js`, `mix.py` |
| `references/niveau-qualite.md` | avant la revue et avant de livrer |
| `references/publication.md` | pour la description et la programmation |
| `references/pieges.md` | avant le premier rendu |
| `references/sans-le-depot.md` | si tu n'as pas de terminal ni le dépôt |
| `scripts/preflight.py` | contrôle final d'un dossier vidéo |
| `scripts/package.sh` | refaire le zip pour ChatGPT (`docs/chatgpt/welockin-video-skill.zip`) après un changement |
