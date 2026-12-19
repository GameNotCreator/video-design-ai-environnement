# yt-dlp et AutoClip : outils du studio (19/12)

Demande du client (19/12) : « Installe yt-dlp et autoclip de github, utilise les comme outils ».

## yt-dlp

- **Source** : le build officiel des releases GitHub (github.com/yt-dlp/yt-dlp, 2026.12.12 au 19/12), installé par
  `sh tools/setup.sh` dans `.tools/bin/yt-dlp`, vérifié contre `SHA2-256SUMS`, rafraîchi quand il a plus de 7 jours.
  Sur le PATH après `. tools/env.sh`. La copie PyPI de `.tools/py` ne sert plus que de secours.
- **YouTube** demande un moteur JavaScript : la config portable `.tools/bin/yt-dlp.conf` active Node (`--js-runtimes node`).
- **Usages** :
  - Format B : télécharger le reel envoyé par le client, image et son :
    `yt-dlp -o "<dossier>/ref.%(ext)s" "https://www.instagram.com/reel/<id>/"`.
  - Musique : le skill `youtube-audio` (`yt2mp3.sh`) utilise ce yt-dlp.
- **Réseau du cloud** (19/12) : Instagram marche (reel DhCySZbzF82 téléchargé en entier, 1080×1920). YouTube est bloqué :
  la page et les vidéos passent par des hôtes Google que l'environnement n'autorise pas (www.google.com, serveurs vidéo
  googlevideo.com). Pour une vidéo YouTube : le client envoie le fichier, ou il autorise ces hôtes dans les réglages
  réseau de l'environnement.

## AutoClip

- **Source** : github.com/zhouxiaoka/autoclip (licence MIT, v1.7.9 au 19/12), l'alternative open source à OpusClip.
  Installé au premier usage par `sh tools/autoclip.sh …` dans `.tools/autoclip` (clone, venv Python 3.11, faster-whisper).
  Projets et rendus : `.tools/autoclip-data/projects/<project_id>/` (ignoré par git) ; ce qu'une vidéo garde est copié dans
  `video/video-N/`.
- **Mode utilisé : zéro clé API.** AutoClip ne fait aucun appel à un modèle d'IA ; c'est l'agent qui choisit les passages.
  Aucune clé n'est stockée.
  1. `sh tools/autoclip.sh ingest /chemin/absolu/video.mp4 --name video-N` : transcription locale (faster-whisper `base`,
     langue détectée), JSON avec `project_id`, `srt_path` et les phrases horodatées, `llm_calls: 0`. Liens acceptés :
     YouTube et Bilibili seulement (bloqués ici) : télécharger d'abord avec yt-dlp, puis donner le fichier.
  2. L'agent lit la transcription et écrit `plan.json` (ci-dessous).
  3. `sh tools/autoclip.sh render <project_id> --plan plan.json --platform tiktok --no-subtitles` : clips 1080×1920 à
     30 i/s dans `output/studio/` du projet, avec une cover et un ZIP. `--portrait-layout crop` recadre une source 16:9
     en suivant le visage ; `blur` garde toute l'image sur fond flou (écrans, diapos).
- **Le plan** :

  ```json
  {"platforms": ["tiktok"], "subtitles": false,
   "clips": [{"id": "deleted-tiktok", "title": "I deleted TikTok",
     "scenes": [{"start": 0.0667, "end": 4.4}, {"start": 7.4, "end": 11.8}],
     "hook": "", "cover_title": "", "caption": "", "tags": []}]}
  ```

  Un passage (`start`, `end` en secondes) ou plusieurs `scenes` mises bout à bout (30 au plus, 0,5 s minimum chacune) :
  c'est la coupe de la 150 v2. `hook` dessine un titre en haut au début : vide quand la source a déjà ses titres.
- **Où ça sert** :
  - Une vidéo longue (podcast, interview, cours, souvent 16:9) à transformer en TikTok : la transcription horodatée pour
    choisir les passages, le rendu pour couper et recadrer en 9:16.
  - « Garde la vidéo originale, coupe-la » (comme la 150 v2) : `ingest` pour les horodatages, `render` avec `scenes`.
  - Ensuite, toujours **notre fin** (téléphone qui se verrouille, 59:59, puis la carte de fin « Download now » avec le
    badge App Store) : on met le clip d'AutoClip devant notre rendu comme `video/video-150/assemble.sh`, puis `mix.py`,
    `mux.sh` (−14 LUFS) et `tools/compress.sh`.
- **Ce qu'on ne prend pas d'AutoClip** :
  - ses sous-titres par défaut : petits et trop bas (dans la zone que l'interface TikTok recouvre). `--no-subtitles`, et
    nos sous-titres (AGENTS.md §7) si la source n'en a pas ;
  - sa description, ses hashtags et sa cover : on suit AGENTS.md §8 ;
  - ses commandes avec modèle d'IA (`run`, `produce`), qui demandent une clé ;
  - sa publication (`publish`, Upload-Post) : on publie seulement par Metricool, après l'OK du client (`docs/validation.md`).
- **Règles qui restent** : une vidéo d'une autre personne reste du Format B (source et droits dans `CREDITS`, risque
  signalé au client) ; regarder les premières et dernières images de la source : un carton qui nomme la personne ne doit
  jamais passer (le reel 150 en avait un sur ses 2 premières images).
- **Test du 19/12** : reel 150 (45 s) → `ingest` en 14 s, `render` de 6 passages (25,5 s) en 20 s, 0 appel à un modèle.
- **MCP** : AutoClip a aussi un serveur MCP (`autoclip mcp`). Il n'est pas branché : il faudrait qu'il soit installé avant
  le démarrage de chaque session, et la ligne de commande suffit.
