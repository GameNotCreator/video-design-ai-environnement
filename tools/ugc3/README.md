# Nouveaux personnages, nouvelles voix, autres langues (22/12)

Pour les clips face caméra **générés par IA** seulement (jamais une vraie personne). Aucun GPU : environ 1 s par image et par étape.

| Étape | Script | Outil et licence |
|---|---|---|
| Masques (cheveux, peau, vêtements) et 478 repères du visage | `prepg.py` | MediaPipe (Apache 2.0) |
| Apparence : teint, cheveux, yeux, vêtement, forme du visage, lunettes, barbe, taches de rousseur | `looks.py` (réglages par vidéo), `look.py`, `mklook.py` | écrit ici |
| Voix plus aiguë ou plus grave, même rythme | `refs3.py`, `vc3.py` | Chatterbox VC (MIT), références Kokoro décalées en hauteur |
| Traduction parlée | `tr.py` (textes), `tts.py`, `pick.py` (contrôle par reconnaissance vocale, reprise si un mot est faux) | Chatterbox Multilingual (MIT) |
| Montage v2 étiré phrase par phrase, sous-titres, sons | `mkdub.py` → `dubs.json`, `sound_v4_<langue>.json` | faster-whisper |
| Lèvres redessinées sur la nouvelle voix | `lips.py` | MuseTalk 1.5 (code MIT ; voir CREDITS pour les poids) |
| Lèvres en face de la voix (contrôle obligatoire, vidéo par vidéo) | `lag.py` (mesure : `mcurve.py`, `ridge.py`), `relip.py` (recale) | naturel = lèvres 33 ms avant la voix (clips d'origine) ; le 22/12, la 155 était juste, la 156 et la 157 avaient 130 à 165 ms d'avance |
| Lumière des décors v2 | `bake3.py`, `track3.py` | tools/ugc2 |
| Morceaux parasites du détourage (main flottante, bout de mur) | `clean.py`, lancé à la fin de `bake3.py` | écrit ici |
| Textes à l'écran | `i18n.py` → `src/ugc2/edits2.fr.tsx`, `edits2.es.tsx` | |

Les scripts lisent un dossier de travail (variable `S` en tête de fichier : à adapter). Rendu : v3 = `UGC_FOOTAGE=v3 node ugc-render.mjs video N …` ;
versions traduites = `UGC_COMP=dub node ugc-render.mjs video N-fr …`.

File d'attente : `runA.sh` (lèvres, une vidéo à la fois : 7 Go de mémoire) et `runC.sh` (contrôle des lèvres, apparence, lumière, rendu, son).
