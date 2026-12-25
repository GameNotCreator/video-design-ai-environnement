# Les outils de l'usine

Tout se lance depuis la racine du dépôt. `sh tools/setup.sh` une fois par session, puis `. tools/env.sh` dans chaque commande de rendu.

## Au quotidien

| Outil | À quoi il sert |
|---|---|
| `setup.sh`, `env.sh` | installer (bibliothèque Lemo-Opuscar, ffmpeg 7+, yt-dlp, Remotion, serveur Pinterest), puis préparer le shell |
| `usine.py` | contrôler toutes les données et refaire `docs/registre.csv` ; à lancer avant chaque push (`docs/usine.md` §8) |
| `new-video.sh <claude\|codex> "<titre>"` | réserver le prochain numéro sur toutes les branches |
| `check_spacing.py --hours 8 --per-day 3 <json>` | vérifier l'écart entre les posts d'une marque avant de programmer (`docs/posting.md`) |
| `metricool_save.py` | ranger ce que Metricool vient de répondre dans la session : planning, chiffres de chaque post, abonnés (`docs/dashboard.md`) |
| `dashboard.py` | refaire les données du tableau de bord public ; lancé par `usine.py` |
| `compress.sh <master> <sortie> [crf]` | le MP4 à livrer ; ne recompresse pas un son déjà masterisé |
| `ad24/finish.py` | version pub Meta d'une vidéo existante : coupes, son sans musique commerciale, encodage (155 v6, 162 v2, 168 v3 ; images : `remotion/src/ad24`) |
| `stats.py`, `windsor_merge.py` | stats publiques ; fusion des relevés Windsor (`docs/stats/windsor.md`) |
| `mixkit.py` | bruitages synthétisés pour les `mix.py` des vidéos pixel |
| `autoclip.sh` | vidéo longue → clips 9:16 (`docs/autoclip.md`) |
| `mcp-pinterest.sh` | chercher des images d'inspiration (`docs/pinterest.md`) |

## Fabriquer une vidéo : quel kit

| Je veux… | Kit | Montages (`tools/remotion/src/`) | Vidéos faites avec | Lire |
|---|---|---|---|---|
| un épisode pixel | `videotpl/` | – (Lemo-Opuscar) | 31 à 97 | `videotpl/README.md`, skill `welockin-video` |
| redessiner un reel (format B) | `reeltpl/` | – (canvas 2D) | 98 à 150 ; `reeltpl` depuis la 128 | `reeltpl/mk.sh`, modèle video-133 |
| monter un clip face caméra, simple | – | `ugc/` | 153 à 159 v1 et v3 | `remotion/README.md` |
| le même clip, détouré dans un décor dessiné | `ugc2/` | `ugc2/` | 153 à 159 v2 | `remotion/README.md` |
| un clip brut, avec la vraie pièce derrière | `ugc3/` (`timeline.py`, `cut.sh`, `bake.py`, `cues.py`) | `ugc3/` | 160 à 166 | `remotion/README.md` |
| changer le visage ou la voix d'un clip **généré par IA**, le doubler dans une autre langue | `ugc3/` (`look.py`, `vc3.py`, `tts.py`, `lips.py`, `lag.py`) | `ugc/` (v3), `ugc2/` (v4, v5) | 153 à 159 v3 à v5 | `ugc3/README.md` |
| plusieurs montages d'une même prise | `ugc4/` · `pop176/` · `pop/` | `ugc4/` · `pop176/` · `pop/` | 172 à 175 · 176 à 179 · 180 à 182 | leur `README.md` ; pour `pop/`, l'en-tête de `build.sh` |
| couper deux clips l'un contre l'autre | `mix167/` | `mix167/` | 167 | `mix167/README.md` |
| faire se répondre plusieurs personnes | `mix3/` | `mix3/` | 169 à 171, 184, 185 | `mix3/README.md` |
| la même chose, un décor complet par vidéo | `mix4/` | `mix4/` | 186 à 188 | `mix4/README.md` |
| une cover ou une carte de hook | `remotion/render-cover.mjs` | `HookCard.tsx` | – | `remotion/README.md` |

Le son de tous les montages Remotion : `ugc_mix.py`, piloté par le `sound.json` de la vidéo. Rendu : `remotion/ugc-render.mjs`.
168, 183 et 195 ont leur propre code dans leur dossier. 189 à 194 sont des fichiers finis envoyés par le client, sans sources.

## Avant de réutiliser un kit

- **« free »** est écrit en dur dans `ugc/edits.tsx`, `ugc2/edits2*.tsx`, `ugc4/e172` à `e175` et `mix167/film.tsx` : le remplacer par « Free to download » (prix : `brand/welockin/facts.md`).
- **Un nouveau kit = un nouveau nom**, avec le numéro de sa première vidéo. `pop` et `pop176` sont deux kits différents nés le même soir.
- **Un nouveau son = un nouveau nom** dans `ugc_mix.py` (`grep "def s_"`) : `s_swipe` (186 à 188) et `s_swipe4` (172 à 175) sont deux sons différents.
- Une nouvelle composition s'ajoute dans `remotion/src/Root.tsx`, sans toucher aux autres ; contrôle : `cd tools/remotion && npx tsc --noEmit -p .`
- Images détourées et modèles : dans `.tools/` et `tools/remotion/public/work/`, ignorés par git ; `sh video/video-N/build.sh frames` les refait.
