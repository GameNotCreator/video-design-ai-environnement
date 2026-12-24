# Studio vidéo WeLockIn : instructions pour les agents (Claude Code et Codex)

Ce dépôt est **l'usine à contenu de WeLockIn** (https://welock.in) : des agents y fabriquent des vidéos verticales par le code et par le montage, les
publient sur 4 marques après l'accord du client, mesurent, et préparent les pubs Meta.

**Commence par `docs/usine.md`** : la carte du studio, les règles et les comptes **du jour**, l'état de chaque donnée. Ce fichier-ci dit
**comment** on travaille ; il ne répète pas les heures, les comptes ni la cadence, qui changent.

Ordre de priorité quand deux règles se contredisent :
1. ce que le client écrit dans la conversation ;
2. `docs/usine.md` §3 et §4 (règles et comptes en vigueur) ;
3. ce fichier (`AGENTS.md`) ;
4. `docs/strategie.md` (les demandes du client, datées), et `docs/meta-ads.md` pour les pubs ;
5. pour une vidéo pixel : `STYLE.md` du style hd-2d (le look, fixe), les guides Lemo-Opuscar (`DIRECTOR.md`, `TECHNIQUE.md`), le playbook
   motion design (`docs/playbook-motion-design-fr.md`, intégré en §6) ;
6. les skills.

---

## 1. Les règles du client (permanentes)

| Règle | Détail |
|---|---|
| **Un dossier par vidéo** | Chaque demande de nouvelle vidéo crée `video/video-N/` (N = numéro suivant libre, §3). |
| **Accord avant publication** | Chaque vidéo exige un accord par version (`docs/validation.md`). Pour les carrousels, suivre `docs/usine.md` §3 selon la marque et le mode de diffusion. |
| **Style** | **Ce que le client envoie décide.** Un reel : sa structure redessinée (format B). Un clip face caméra : un montage UGC. Sans modèle : 2.5D Pixel Art (`hd-2d`), https://lemomo-ai.github.io/lemo-opuscar/styles/hd-2d/. Les formats, leurs outils et leurs vidéos modèles : `docs/usine.md` §5. |
| **Produit** | WeLockIn, bloqueur d'apps cross-platform fait par des étudiants pour des étudiants. iOS, Windows, macOS. Mode *hard lock-in* : impossible à désactiver avant la fin du timer. **Gratuit à installer, offres payantes dans l'appli** : écrire « Free to download » / « Gratuit à télécharger », jamais « free » seul (23/12). Faits autorisés : `brand/welockin/facts.md`. |
| **Langue** | Chaque marque a sa langue (`docs/usine.md` §3) : **anglais par défaut**, français seulement là où cette page le permet, **jamais de français sur YouTube**. Voix, sous-titres, textes à l'écran et description suivent la langue de la version. On parle au client en français. |
| **Format** | **TikTok** : vertical 9:16, 1080×1920. |
| **Livrables à chaque output** | 1) la vidéo **MP4 compressée** ; 2) la **description TikTok** qui va avec. |
| **Script reçu = vidéo à générer** | Quand le client envoie un script, on produit la vidéo de bout en bout, sans aller-retour. |
| **Pubs payantes** | Rien n'est créé, activé ni augmenté sans un oui écrit sur le montant (§10, `docs/meta-ads.md` §1). |
| **Rythme** | Pas trop rapide (demande du client, 22/12 : « tes vidéos sont trop speed ») : voix à vitesse réelle, jamais accélérées ; pauses naturelles gardées entre les phrases (0,3 à 0,5 s) ; transitions d'environ 0,4 s ; un texte ou un panneau reste à l'écran le temps d'être lu. Quand on mélange deux clips, garder les personnages d'origine (peau, voix, pas de lunettes ajoutées) sauf demande contraire. |
| **Modifications** | Quand le client demande des changements, on les **applique sans discuter**, on re-rend, et on renvoie un **nouvel output + nouvelle description** (version suivante, même dossier). |
| **Assets** | Le client enverra des assets : ils vont dans `assets/` (partagés) ou `video/video-N/assets/` (propres à une vidéo), avec une ligne dans le README correspondant. **Le dépôt est public** : aucun fichier où l'on lit un nom, un contact, un compte ou un montant. |

Conséquence sur les guides : **pas de tour de questions, pas d'attente de validation pendant la production** (l'accord du client vient après, sur la vidéo finie). Le "brief" de Lemo-Opuscar
(AGENTS.md de la bibliothèque, Workflow §1) et les étapes "attendre mon OK" du playbook sont déjà répondus par ce
fichier. Les beats, stills et contact sheets se font quand même, mais comme **contrôles internes**. On ne revient vers
le client que pour quelque chose que lui seul peut fournir (un fait manquant, un asset), et même là on livre d'abord
avec un défaut raisonnable si c'est possible.

Réponses par défaut au brief Lemo : langue anglais ; voix Kokoro anglaise (TTS offline) sauf voix fournie ;
musique : **la piste la plus adaptée de la bibliothèque `assets/music/`** (§5 étape 6), sinon score synthétisé avec `core/audio/` ; pas de storyboard à valider ; matériel = `brand/` + `assets/`.

---

## 2. Installation (une commande, idempotente)

```sh
sh tools/setup.sh      # bibliothèque Lemo-Opuscar dans .lemo-opuscar/ + paquets core/voice/music + ffmpeg 7+ + yt-dlp (GitHub)
. tools/env.sh         # dans chaque shell qui lance un outil de rendu : LIB, PATH (ffmpeg 7+), LEMO_ANGLE
```

- La bibliothèque Lemo-Opuscar (styles, guides, outils `core/`) est clonée dans `.lemo-opuscar/` (ignoré par git) :
  `$LIB` partout dans ses guides = ce dossier. Les deux agents partagent la même copie (le script gère un verrou).
- ffmpeg : `mux.sh` exige ffmpeg 7+. Si le système a une version plus ancienne, `setup.sh` installe le binaire statique
  du paquet PyPI `imageio-ffmpeg` dans `.tools/` et `env.sh` le met en tête du `PATH`.
- Sans GPU (VM cloud), `env.sh` exporte `LEMO_ANGLE=swiftshader` : sinon les rendus WebGL du style sortent noirs.
- Pinterest (images d'inspiration) : `tools/mcp-pinterest.sh`, déclaré dans `.mcp.json` ; usages et droits : `docs/pinterest.md`.
- La reconnaissance vocale (`asr_check.py`, faster-whisper) télécharge son modèle depuis Hugging Face au premier usage.

### Skills installés

| Skill | Où | Usage ici |
|---|---|---|
| `lemo-opuscar` | `.claude/skills/lemo-opuscar/` (lanceur) → bibliothèque dans `.lemo-opuscar/` | réalisation et production du film |
| `tiktok-marketing` (8 sous-skills `tt-*`) | `.claude/skills/tiktok-marketing/` | hook (`tt-hook-scripter`), audit du script parlé (`tt-humanizer --mode audit`), description (`tt-caption-writer`) |
| `youtube-audio` | `.claude/skills/youtube-audio/` | lien YouTube → MP3 (yt-dlp + ffmpeg) dans `assets/music/`, mesure BPM/drops, choix de la musique de chaque TikTok |
| `yt-dlp` (build GitHub, 19/12) | `.tools/bin/yt-dlp`, installé par `tools/setup.sh`, sur le PATH après `. tools/env.sh` | télécharger les reels du Format B (Instagram marche depuis le cloud) et la musique (YouTube est bloqué par le réseau du cloud) : `docs/autoclip.md` |
| AutoClip (github.com/zhouxiaoka/autoclip, 19/12) | `sh tools/autoclip.sh` (s'installe au premier usage dans `.tools/autoclip`) ; skill `autoclip` | vidéo longue ou reel → clips 9:16, sans clé API : `ingest` (transcription locale) → plan écrit par l'agent → `render` (coupes, recadrage sur le visage) ; puis notre fin. Procédure et limites : `docs/autoclip.md` |
| `social-media-skills` (plugin claude.ai, Claude Code) | plugin « Social Media Skills » | idées et scripts : `tiktok-script`, `reels-script`, `youtube-shorts`, `short-form-video-script`, `hook-writer`, `viral-reverse-engineering` ; croissance : `tiktok-growth`, `instagram-growth`, `facebook-strategy` ; mesure : `analytics-and-reporting`, `experimentation-and-ab-testing`, `thumbnail-design` |
| `marketing` (plugin claude.ai, Claude Code) | plugin « Marketing » d'Anthropic | `campaign-plan`, `performance-report`, `competitive-brief`, `brand-review` |
| Windsor.ai (deux connecteurs claude.ai) | `mcp__Windsor_ai_for_Social_Media__*`, `mcp__Windsor_ai__*` | stats privées TikTok et YouTube (rétention seconde par seconde, pays, sources de trafic) : `docs/stats/windsor.md` ; **Meta Ads** (`facebook`) : `docs/meta-ads.md`. 30 derniers jours seulement |
| Metricool (connecteur claude.ai) | outils `mcp__Metricool_Social_Media_Management__*` | **programmer et mesurer les 4 marques** : `docs/posting.md`, `docs/stats/metricool.md` |
| Instagram agent skill (13 `ig-*`, 02/12) | `.claude/skills/ig-*/` | hook et beats (`ig-reel` : `beats.py`, `hookscore.py`), texte humain (`ig-human` : `detect.py`), légende (`ig-caption` : `caption.py`), post-mortem (`ig-audit`), tendances (`ig-viral`) ; voix : `brand/welockin/ig-voice.md` |
| marketingskills (24 skills, 02/12) | `.claude/skills/<nom>/` (`social`, `copywriting`, `marketing-psychology`…) | stratégie, concurrents (jamais nommés à l'écran), tests ; contexte : `.agents/product-marketing.md` |
| Remotion (14 `remotion-*`) + remocn (5 `remocn*`, 02/12) | `.claude/skills/` ; espace `tools/remotion/` | covers et cartes de hook (`tools/remotion/render-cover.mjs`) ; les films restent en Lemo-Opuscar. Licence Remotion gratuite jusqu'à 3 personnes |
| `welockin-video` (02/12, écrit par Claude) | `.claude/skills/welockin-video/` ; zip pour ChatGPT : `docs/chatgpt/welockin-video-skill.zip` | la méthode du studio en un skill : règles, niveau de qualité chiffré, pipeline commande par commande, pièges connus ; contrôle final `scripts/preflight.py video/video-N` (doit finir sur PASS) |

| Meta Ads et pubs (23/12) : `facebook-ads`, `tiktok-ads`, `meta-ads-optimizer`, `meta-ads-account-audit`, `meta-ads-creative-engine`, `meta-ads-tracking-setup`, `ad-spend-allocator`, `paid-media-reporter`, `seo-content-writer` | `.claude/skills/<nom>/` | lire `docs/meta-ads.md` d'abord ; son §11 dit lequel ouvrir pour quoi |
| `marketing-engineering` (23/12) : 54 procédures chiffrées | `.claude/skills/marketing-engineering/skills/<nom>/SKILL.md` | juger un export de pub toujours de la même façon (usure, test A/B, UTM, audit de page) |
| Pinterest (serveur MCP, 23/12) | `.mcp.json`, `tools/mcp-pinterest.sh` | chercher des images d'inspiration : `docs/pinterest.md` |

Ces skills/plugins complètent `tiktok-marketing` sans le remplacer ; s'ils contredisent ce fichier, ce fichier gagne.
Les skills du 02/12 : où chacun sert, sources et licences dans `docs/skills.md`.
Ils ne sont pas visibles par Codex (plugins et connecteurs claude.ai).

Codex trouve les mêmes skills via les liens symboliques de `.agents/skills/`. Sous-skills TikTok :
`.claude/skills/tiktok-marketing/skills/<tt-nom>/SKILL.md` (leurs chemins `../../references/` sont relatifs à ce dossier).

---

## 3. Numérotation et coordination Claude / Codex

- Réserver un numéro : `sh tools/new-video.sh <claude|codex> "<titre court>"`. Le script regarde le dossier local **et
  toutes les branches d'origin**, prend le plus grand `video-N` + 1, crée `video/video-N/` avec un fichier `CLAIM`
  (agent, titre, date, branche).
- **Committer et pousser le `CLAIM` tout de suite** (`git add video/video-N/CLAIM && git commit -m "video-N: claim" && git push`),
  avant de commencer à produire : c'est ce qui empêche l'autre agent de prendre le même numéro.
- On ne touche **jamais** au dossier vidéo d'un autre agent (voir son `CLAIM`). Une modification demandée sur une vidéo
  de l'autre agent se fait dans une nouvelle version **dans son dossier** seulement si le client le demande explicitement.
- Les fichiers partagés (`AGENTS.md`, `brand/`, `assets/`, `tools/`) : modifications petites et ciblées, pour limiter les
  conflits entre branches.
- Un nouvel outil prend un **nom nouveau**, avec le numéro de sa première vidéo (`tools/pop176`) : deux sessions avaient créé deux kits `pop`.
- Partir de **`main`** à jour (demande du client, 24/12) et y **fusionner à la fin de la session** : une règle ou un statut resté sur une branche n'existe pas
  pour les autres. Fusionner sans rien perdre : `docs/usine.md` §10.
- Ne jamais tuer un processus qu'on n'a pas lancé (l'autre agent peut être en train de rendre).

---

## 4. Le dossier d'une vidéo

`video/video-N/` est le **project folder** au sens de Lemo-Opuscar (partout où ses guides disent `films/<name>/`).

```
video/video-N/
├── CLAIM                    agent, titre, date, branche
├── script.md                le script reçu, verbatim, + journal des versions (v1, v2… et ce que le client a demandé)
├── TREATMENT.md             traitement Lemo (DIRECTOR.md §4) + beats horodatés (playbook)
├── CREDITS                  tous les assets tiers et leur licence (TECHNIQUE.md §11)
├── build.sh                 une commande : draft | master | deliver (§5)
├── index.html, *.js         la page : window.render(t), DUR, READY, EV, TEXTS
├── timeline.js              sections, tempo, beats, hits : la source unique de vérité
├── lines.json, mix.py       voix (Kokoro) et mix (score + foley + voix)
├── fonts/, assets/          polices auto-hébergées (OFL), assets propres à cette vidéo
├── out/                     (ignoré par git) frames, wav, rendus intermédiaires, master
├── stills/                  (ignoré par git) stills et contact sheets de travail
└── output/                  LIVRABLES, commités
    ├── video-N_vK.mp4           MP4 compressé TikTok (vK = version, v1 au premier rendu)
    ├── video-N_vK_tiktok.md     description TikTok de cette version
    ├── video-N_vK_poster.jpg    poster / cover suggérée
    ├── video-N_vK_sheet.jpg     contact sheet finale (1 frame par beat)
    └── subtitles_en.srt         sous-titres (brûlés dans l'image, donc pas nommés comme la vidéo)
```

Les versions précédentes restent dans `output/` (on ne les écrase pas). Suffixes : `_en`, `_fr`, `_es` pour une langue ; `v1a`, `v1b` pour le même
montage avec un autre titre. Toutes les vidéos, une ligne par version : `docs/registre.csv` (généré par `python3 tools/usine.py`).

---

## 5. Le pipeline d'une vidéo (script → MP4 + description)

Ce pipeline est celui des **vidéos pixel et format B**. Pour un **clip face caméra**, les étapes 1, 2, 3, 3b, 7 et 9 à 12 restent, le milieu
change (§5b).

Lire d'abord, à chaque vidéo : `$LIB/AGENTS.md` (Style and story, Workflow), `$LIB/DIRECTOR.md`, `$LIB/TECHNIQUE.md`,
`$LIB/styles/hd-2d/STYLE.md`, `brand/welockin/BRAND.md`, `brand/welockin/facts.md`.

1. **Réserver** le numéro (§3), enregistrer le script verbatim dans `script.md`.
2. **Vérité produit** : tout fait énoncé est dans `facts.md`. Rien d'inventé (chiffres, features, Android, classements).
3. **Hook et texte à l'écran** (`tt-hook-scripter`) : la promesse tombe dans les **1–3 premières secondes**, voix ET texte
   à l'écran (beaucoup regardent sans le son). Le texte du script est celui du client : on ne le réécrit pas ; on dérive le
   texte à l'écran et on passe `tt-humanizer --mode audit` sur les lignes parlées. Si l'audit trouve un vrai problème, on
   livre quand même le script tel quel et on le signale en une ligne au client.
   Contrôles chiffrés (`docs/skills.md`) : `python3 .claude/skills/ig-reel/beats.py script.txt --target 24` (le hook tient
   en **≤ 3 s**, ≤ 8 mots) ; `hookscore.py` sur le hook anglais (viser ≥ 50) ; `ig-human/detect.py` sur la description.
3b. **Ce qui marche (boucle d'amélioration, à chaque nouvelle vidéo ou proposition de scripts)** :
   1. Rafraîchir les stats :
      - **Windsor.ai** (connecteur claude.ai) : rétention seconde par seconde, temps moyen, % vus en entier, pays et
        sources de trafic de chaque vidéo TikTok et YouTube de la marque Welockin. Procédure, appels
        et fusion (`tools/windsor_merge.py`) : `docs/stats/windsor.md`. Essai limité aux 30 derniers jours.
      - **Metricool**, les 4 marques : `docs/stats/metricool.md`.
      - Toujours en plus : `. tools/env.sh && python3 tools/stats.py` → `docs/stats/<date>/youtube.csv` et `tiktok.csv` (stats publiques de
        YouTube `@welockin-students` et TikTok `@welockin.study`). Si le réseau bloque, prendre la dernière date de `docs/stats/`.
   2. Ajouter dans `docs/stats/videos.csv` les vidéos publiées depuis (dossier ↔ id YouTube ↔ id TikTok ↔ concept).
   3. Mettre à jour `docs/performance-notes.md` : tableau, ce qui monte, ce qui descend, et ce que ça change aux règles
      (comparer des vidéos publiées le même jour ; une vidéo de moins de 48 h n'est pas encore jugée).
   4. Appliquer ses **règles de script** (section « Règles » du fichier) au choix des concepts et au traitement, et dire
      au client en une ligne laquelle a guidé le choix.
4. **Traitement** (`TREATMENT.md`, DIRECTOR.md §4) : 3 structures candidates et le choix ; logline ; benchmark ; shot list ;
   **beats horodatés (8 lignes max)** ; cue map ; table son ; design des sous-titres. Puis seulement, lire `DEMO.md` et la
   démo (`. tools/env.sh && sh .claude/skills/lemo-opuscar/scripts/setup.sh demo hd-2d` : sans `env.sh` la bibliothèque serait clonée dans `~/lemo-opuscar`) pour en apprendre les techniques, jamais l'histoire.
5. **Look** : rendre avec le vrai code les **4 stills** du playbook (hook, milieu, climax, outro) en contact sheet 2×2,
   vérifier contre `STYLE.md`, la charte et les zones sûres TikTok (§7). Avec personnage : model sheet du héros.
6. **Production** (TECHNIQUE.md) : voix → `asr_check.py` jusqu'à exit 0 → musique + foley → animation → mix.
   **Musique** : pour chaque nouveau TikTok, choisir dans `assets/music/README.md` la piste la plus adaptée à l'arc,
   au tempo et au moment fort du film (skill `youtube-audio`, "Choose the track") ; la couper *dans* le morceau sur les
   temps forts, son drop sur le moment fort ; noter le choix dans `TREATMENT.md` et `CREDITS`, et "Utilisée dans" au
   catalogue (varier d'une vidéo à l'autre). Piste absente ou réseau YouTube bloqué : score synthétisé, et le dire en une ligne.
7. **Revue** (playbook étape D + DIRECTOR.md §11) : contact sheet **une frame par beat et 0,3 s après** ; note chaque plan
   /10 sur lisibilité, rythme, continuité, branding, hook ; corriger tout ce qui est **≤ 7**, ne pas toucher aux 9+ ;
   2 à 4 rounds max. `readcheck.mjs` doit passer. Test "une phrase" sans le son (§6).
8. **Draft** 540×960 à 30 fps pour vérifier le rythme, puis **master** 1080×1920 à **60 fps** (le style anime la caméra et
   la lumière à chaque frame de sortie) ; `mux.sh` : −14 LUFS, true peak ≤ −1 dBTP, grain 0 (style pixel).
   **Sans GPU** (VM cloud, SwiftShader : ~15 s/frame en supersampling ×2, ~4 s en ×1) : master à **30 fps** avec
   `--q ss=1`, 3 workers (≈ 25 min pour 18 s). TikTok accepte très bien le 30 fps.
9. **Compression TikTok** : `sh tools/compress.sh out/master.mp4 output/video-N_vK.mp4` (H.264 High, yuv420p BT.709,
   AAC 192k, +faststart). Vérifier : durée, 1080×1920, taille raisonnable (viser < 30 Mo pour 60 s).
10. **Description TikTok** (`tt-caption-writer`) → `output/video-N_vK_tiktok.md` (format §8). Vérifier avec
    `python3 .claude/skills/ig-caption/caption.py caption.txt --keywords "..."` (première ligne avant « … plus »,
    hashtags sous le pli). Cover : `tools/remotion/render-cover.mjs` (hook sur une image propre du film).
11. **Contrôles finaux** (DIRECTOR.md §11) : pas de frames noires/NaN, loudness, sous-titres en sync et hors du sujet,
    `grep -rniE "lemo ?lab|opus 5\.5|hd-2d|octopath|square enix" video/video-N --exclude-dir=out --exclude=TREATMENT.md`
    ne trouve rien à l'écran ; regarder les dernières secondes du film.
12. **Livrer** : une ligne « pas accepté » par version dans `docs/validation.md`, `python3 tools/usine.py` (PASS), commit + push (`output/`, sources, `TREATMENT.md`, `CREDITS`, `build.sh`) ; envoyer au client le MP4 et
    la description (Claude Code : `SendUserFile` ; et coller la description dans le message). Dire où est le dossier,
    que `CREDITS` liste les assets tiers.

`build.sh` (une commande, sans chemins `../..`) :

```sh
#!/bin/sh
# usage: sh build.sh draft | master | deliver <K>
set -e
HERE=$(cd "$(dirname "$0")" && pwd -P)
STUDIO=$(cd "$HERE/../.." && pwd -P); . "$STUDIO/tools/env.sh"
cd "$LIB"
case "${1:-master}" in
  draft)  node core/render/video.mjs "$HERE" --size 540x960 --fps 30 --out "$HERE/out/draft.mp4" ;;
  master) node core/render/events.mjs "$HERE" --size 1080x1920
          node core/render/video.mjs "$HERE" --size 1080x1920 --fps 60 --out "$HERE/out/video.mp4"
          "$LIB/.venv/bin/python" "$HERE/mix.py"
          sh core/render/mux.sh "$HERE/out/video.mp4" "$HERE/out/mix.wav" "$HERE/out/master.mp4" 60 0 ;;
  deliver) N=$(basename "$HERE"); sh "$STUDIO/tools/compress.sh" "$HERE/out/master.mp4" "$HERE/output/${N}_v${2:?version}.mp4" ;;
esac
```

### 5b. Monter un clip face caméra (UGC)

1. **Garder la personne telle qu'elle est** : peau, voix, vitesse réelle. Changer un visage ou une voix : seulement sur un clip généré par IA, et seulement
   si le client le demande (`tools/ugc3/README.md`).
2. Couper les silences sans accélérer ; pauses de 0,3 à 0,5 s, transitions d'environ 0,4 s. Horodater chaque mot (faster-whisper), corriger à la main,
   puis **réécouter la voix coupée** par une seconde transcription : les clips IA avalent des mots.
3. Un montage = une définition dans `tools/remotion/src/` ; quel kit copier : `tools/README.md`.
4. Un titre de hook dès la première image, des sous-titres hors de la bouche, l'appli à l'écran quand on en parle, la carte de fin (§7).
5. **Vie privée** : relire chaque plan du clip. Un nom de contact, une notification, un sélecteur d'apps = coupé ou masqué, et la source brute reste
   hors du dépôt (exemple : video-195).
6. Son : `sound.json` + `tools/ugc_mix.py`, −14 LUFS. Musique commerciale : dire au client que la plateforme peut la couper.
7. Étiquette « contenu IA » si un visage ou une voix est généré.

### Modifications (v2, v3…)

Le client demande un changement → on l'applique tel quel, sans débat, dans le même dossier ; on ajoute une entrée au
journal de `script.md` ("vK : ce qui a été demandé / ce qui a changé") ; on re-rend ce qui est touché (stills des beats
concernés, puis master) ; on livre `output/video-N_vK.mp4` + `output/video-N_vK_tiktok.md` (description mise à jour si le
contenu a changé, sinon reprise de la précédente). Un round de modifs = changer **seulement** ce qui est demandé
(DIRECTOR.md §11).

---

## 6. Le playbook motion design (intégré)

Source complète : `docs/playbook-motion-design-fr.md` (Notion "Playbook Opus 5.5 : Motion design de A à Z").
**Le prompt, c'est 10 %. Le harness, c'est 90 %.** Ce qu'on en garde ici (la route A, "HTML nu + seek(t) + Playwright +
FFmpeg", est exactement ce que fait Lemo-Opuscar : sa fonction s'appelle `window.render(t)`) :

**Contrat de rendu**
- Chaque film est une **fonction pure du temps** : `render(t)` peint la frame t. Même entrée = mêmes frames.
- Interdit dans le rendu : transitions/animations CSS, `requestAnimationFrame` comme horloge, `Date.now()`,
  `Math.random()` non seedé (utiliser `mulberry`/`hash` de `/core/lib.js`), `setTimeout`, état accumulé entre frames.
- Polices auto-hébergées dans le dossier du film, attendre `document.fonts.ready` avant `READY`.
- Pour la preview à la main : touches Espace (pause) et flèches (frame par frame) bienvenues dans `index.html`.

**Process** (sans les pauses de validation, cf. §1) : beats horodatés (8 lignes max) → 4 stills (hook, milieu, climax,
outro) → code + preview → contact sheet (1 frame par beat + 0,3 s après) → notes /10, corriger ≤ 7 → draft 540p 30 fps →
master 60 fps → recadrage : ici le master **est** le 9:16 (texte important dans la zone sûre, §7).

**Son** (sinon "ça reste un GIF cher") : chaque SFX sur le pic réel de son événement (pilotés par `window.EV`) ; grille de
beats mesurée ; le drop visuel = le drop audio ; master −14 LUFS, true peak −1 dBTP ; pas de whoosh de stock posé "à peu près".

**Branding : les 12 règles anti "look IA"**, adaptées au style 2.5D Pixel Art :
1. Un accent, un seul : le **rouge fez `#C41919`**, porté par le héros (c'est aussi la règle du style : la seule couleur
   saturée qu'aucun décor n'utilise).
2. Les vrais mots du client (son script).
3. De vrais chiffres, sourcés (`facts.md`), ou aucun chiffre.
4. Le **vrai logo** (`brand/welockin/logo-mascot.png`) sur la carte de fin, jamais redessiné. Le personnage-mascotte peut
   devenir un sprite pixel, le logo non.
5. Un style nommé, pas "premium moderne" : c'est `hd-2d`, son `STYLE.md` fait foi.
6. Des états, pas une vibe : chaque beat change quelque chose de visible (une lumière s'allume, un écran s'éteint, un cadenas se ferme).
7. **Une seule chose bouge à la fois** au premier plan (la caméra et la lumière glissent toujours, c'est le style).
8. Mouvements doux : courbes monotones, pas d'overshoot (springs damping ≥ 0,72 pour l'UI), jamais de rebond cartoon.
9. Pas de particules, chrome ou arc-en-ciel *décoratifs* : les particules du style (poussière, pluie, braises) ne sont
   permises que si elles ont une source et une raison dans le décor.
10. Typo assez grosse pour un téléphone (§7).
11. Zone sûre 9:16 dès le storyboard (§7).
12. L'agent se note et se corrige (étape 7 du pipeline).

**Test humain** : montrer la vidéo **sans le son**. Si on la résume en une phrase ("il a verrouillé son téléphone et
tout s'est éteint sauf sa lampe"), c'est bon. Sinon, trop de choses bougent.

**Diagnostic quand c'est moche** : saccade à l'export → timers ou transitions CSS, repasser en `render(t)` pur ;
ça fait cheap, ça rebondit → easing bounce ; une feature inventée → relire `facts.md` ; rendu WebGL noir → `LEMO_ANGLE=swiftshader` ;
même film que tout le monde → pas de traitement ni d'états, refaire §5 étape 4.

La charte par défaut du playbook (fond `#0B0B0B`, accent `#E85D04`, Geist/Inter, "pas de particules") **ne s'applique
pas** : elle est remplacée par la charte WeLockIn (`brand/welockin/BRAND.md`) et le style `hd-2d`.

---

## 7. Règles TikTok (format vertical)

- **1080×1920**, 9:16. Toutes les pages se mettent en page depuis `innerWidth × innerHeight` ; `--size 1080x1920` à
  **tous** les outils de rendu (`still`, `video`, `events`, `readcheck`).
- **Zone sûre** (l'UI TikTok recouvre le reste) : texte et sujet clé dans x ∈ [60, 940], y ∈ [210, 1480].
  Rien d'important dans les 430 px du bas (légende, son, pseudo) ni dans les 140 px de droite (boutons).
- **Hook dans les 1–3 premières secondes** (règle TikTok et DIRECTOR.md §3) : pas d'ouverture lente sur un plan large
  muet ni de logo en premier. En hd-2d : ouvrir *in the middle of the room* (boîte de dialogue qui tape déjà) ou sur une
  image forte, puis élargir.
- **Durée** : la plus courte qui porte l'idée (le taux de complétion est le signal n°1). Défaut 20–40 s ; jamais de
  remplissage. (Le défaut 30–60 s de DIRECTOR.md est remplacé par celui-ci.)
- **Sous-titres brûlés** dans l'image, toujours (lecture sans le son). Style hd-2d : serif italique (EB Garamond ou
  Cormorant) sur bande sombre douce, **≥ 58 px** en 1080 de large, une ligne par clip voix (2 lignes max), dans la zone sûre
  (bas du texte au-dessus de y = 1480). Le texte de hook à l'écran : Cinzel ou la serif, ≥ 72 px.
- **Cadrage vertical du style** : le héros fait 1/12–1/8 de la hauteur dans les plans larges (règle du style), mais les
  moments clés le montrent à ≥ 1/4 de la hauteur (DIRECTOR.md §8) : plongée basse et proche, *dive low and close*.
- **Fin = call to action** : écran sombre, l'icône de l'app (le vrai logo `logo-mascot.png` sur son carré crème aux coins
  arrondis, ~320 px, centre à y ≈ 690), une ombre douce et une lueur rouge très légère dessous, puis **« Télécharge
  maintenant »** (EN : « Download now ») et le **badge officiel « Download on the App Store »** d'Apple
  (`brand/welockin/app-store-badge.svg`, jamais redessiné) ; demande du client du 08/12 au soir (« le but c'est un call
  to action, faut le bouton Apple »), qui remplace l'écran sans texte du 08/12 ; le modèle `tools/videotpl/ui.js` le fait,
  tenue ≥ 2 s. Pas de "follow for more".
- **Export propre** : pas de filigrane, pas de crédit LemoLab, jamais "HD-2D" ni un jeu de référence nommé à l'écran.

---

## 8. La description TikTok (`output/video-N_vK_tiktok.md`)

Écrite avec `tt-caption-writer` (règles de voix : `.claude/skills/tiktok-marketing/references/voice-rules.md`), en anglais :

```markdown
# video-N vK — TikTok

## Caption
<première ligne = une raison de lire ou de commenter ; court ; pas la phrase du hook répétée mot pour mot>
<1–3 lignes max ; welock.in mentionné une fois>

#hashtag1 #hashtag2 #hashtag3 #hashtag4

Characters: <nombre> / 2200

## Settings
- Viewer: PUBLIC_TO_EVERYONE
- Comments: on · Duet: off · Stitch: off
- Content disclosure: "Your brand" on (commercialContent + brandOrganic: on promeut notre propre produit)
- Cover: <timestamp conseillé> (output/video-N_vK_poster.jpg) — à régler à la main sur chaque plateforme : sinon YouTube prend souvent la carte de fin (logo)
- Sound: original audio

## On-screen hook (0–3 s)
<texte du hook à l'écran> / <ligne parlée>
```

- 3 à 5 hashtags, portée mixte (un large type `#studytok`, un ou deux de niche `#focus` `#productivity`, un spécifique).
- Pas de vocabulaire "IA" (`leverage`, `streamline`, `unlock`…), tirets cadratins quasi absents, noms propres en capitales.
- **Pas de « free » ni « gratuit » seul** : « Free to download », « Gratuit à télécharger » (`brand/welockin/facts.md`).
- **Publier** : après le oui du client, sur une seule marque, au créneau libre de cette marque, à 3 h ou plus de tout autre post du compte. Marques,
  comptes, créneaux et cadence du jour : `docs/usine.md` §3 et §4. Procédure Metricool : `docs/posting.md`. Journal : `docs/posting-log.md`.
  **Jamais** de vidéo sur l'Instagram ou le Facebook officiels, jamais les comptes perso, jamais la même vidéo sur deux marques.

---

## 9. Git

Pour chaque carrousel, suivre `tools/carousel-studio/README.md`. Ajouter les trois images et la légende au registre du tableau de bord sur **main**. Prévoir un seul diaporama par marque et par jour à 18 h précises (`Europe/Zurich`), sans rattrapage. Welockin exige un accord par identifiant et version. Seuls les nouveaux carrousels Welockin2, Welockin3 et Welockin4 marqués `"distribution": "automatic"` peuvent partir sur Instagram et TikTok sans validation individuelle. Un refus exclut toujours la version. Les autres photos restent soumises à accord.

- Committer : sources de la vidéo, `TREATMENT.md`, `CREDITS`, `build.sh`, `script.md`, `output/` (MP4 compressé,
  description, poster, contact sheet, srt). Ne pas committer `out/`, `stills/`, la bibliothèque `.lemo-opuscar/`, `.tools/`.
- Messages de commit : `video-N: <ce qui a changé>`.
- Ne jamais committer de secrets (`.env`, clés Publora/Apify, jetons Meta), de montants de pub ni d'images Pinterest : **le dépôt est public**.
- Avant chaque push qui touche `docs/`, `video/` ou les skills : `python3 tools/usine.py` doit finir sur PASS. Il refait aussi le **tableau de bord public** du
  client (`docs/dashboard.md`) : après une lecture de Metricool, lancer d'abord `python3 tools/metricool_save.py`.
- Fusionner avec un vrai commit de fusion, jamais en écrasant l'historique : les posts programmés pointent vers des commits précis.

---

## 10. Meta Ads (Facebook et Instagram payants)

Page complète, à lire avant toute question de pub : **`docs/meta-ads.md`** (deux documents du client, « des informations capitales », traduits pour
WeLockIn). Ce qu'aucun agent ne doit oublier :

1. **L'argent** : tout se crée en pause ; compte, budget, dates et créations demandent un oui écrit. Une hausse aussi.
2. **La création fait le ciblage** : public large, création très précise. On change de public en changeant la pub.
3. **Du volume neuf chaque semaine** : une gagnante → des variantes du texte, puis des titres, puis de l'image. Images fixes pour le volume, UGC pour
   la preuve.
4. **Ne pas ressembler à une pub** ; partir de ce qui a déjà marché en organique (`docs/performance-notes.md`).
5. **Un problème, une solution, un message**, lisibles sans le son en 3 secondes.
6. **La page tient la promesse** : le titre gagnant de la pub devient le titre de la page.
7. **Recibler avec une autre raison** : l'objection, la preuve, un autre usage. Pas la même pub en boucle.
8. **Viser le client payant** et son coût maximal, pas un joli pourcentage. Clic et installation ne sont que des étapes.
9. **Laisser apprendre** : environ 50 résultats par semaine et par ensemble, 7 jours sans y toucher ; ensuite +20 % au plus tous les 3 jours.
10. **Les droits d'abord** : son, image, faits, santé, IA. Presque aucune vidéo du catalogue n'est utilisable en pub telle quelle, à cause du son.

Les points 2 à 5 servent aussi à l'**organique**. À l'étape 3b : partir de la meilleure vidéo du moment, la décliner pour un groupe précis (médecine,
droit, prépa, finals…) et garder le format qui a marché.
