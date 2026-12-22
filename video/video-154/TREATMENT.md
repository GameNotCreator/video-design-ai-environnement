# video-154 « Mon temps d'écran » — traitement (montage UGC)

Logline : Elle dit qu'elle n'a pas le temps, elle regarde son temps d'écran, elle a largement le temps.

Format : montage d'un clip face caméra (demande du client), pas un film pixel art. Silences coupés, recadrages au rythme de la
voix, slides et vrais écrans de l'appli, mèmes maison, sous-titres mot à mot, carte de fin avec le badge App Store.

Beats (secondes du film)
- 0 citation « J'ai pas le temps de réviser », yeux au ciel
- 3,5 slide : les barres du temps d'écran montent
- 5,2 camembert « Mon temps libre » : presque tout TikTok
- 8,1 logo WeLockIn + drop musical
- 9,0 trois slides numérotées avec les vrais écrans : les applis, le temps, impossible de débloquer
- 16,4 « Toutes les 5 minutes » : trois tentatives, trois cadenas
- 18,9 mème du chat « Mon cerveau qui lâche l'affaire »
- 22,3 question « Combien d'heures sur ton tel par jour ? », puis carte de fin (24,7)

Son : voix du clip ; Do Not Disturb (instrumental), Drake, étouffée avant 8.06 s puis pleine, son drop calé sur ce moment (11.35 s du morceau) ;
effets synthétisés (sound.json, tools/ugc_mix.py) ; −14 LUFS, true peak ≤ −1 dBTP.
Vrais écrans : vidéo de démonstration et captures de welock.in. Les barres du temps d'écran, le camembert et les heures de « Toutes les 5 minutes » sont des illustrations.
Règles de zone sûre respectées : texte dans x 60 à 940, y 210 à 1480.

## v2 (22/12) : tout changer
- Ordre et rythme : phrases réordonnées (nouvelle accroche), voix et image à ×1.06, image en miroir, nouveaux cadres.
- Décor : devant un mur de vidéos géant, puis de grands écrans de l'appli. Lumière : lumière du jour froide venant d'un écran à droite.
- Sous-titres : pastille noire, mots qui s'allument. Mèmes : le plus petit violon du monde.
- Voix : timbre converti vers une voix synthétique (Chatterbox VC, référence Kokoro) ; le rythme ne change pas, donc les lèvres restent calées.
- Musique : I'll Do It (instrumental), drop à 9.4 s ; nouveaux effets (sound_v2.json).

## v3 et v4 (22/12)
- v3 : châtain clair doré, yeux bleus, visage plus fin, pull bleu ciel ; voix : plus grave.
- v4_es : cheveux noirs, peau brune, lunettes rondes dorées, pull moutarde ; voix : voix espagnole.
- Comment : segmentation de chaque image (cheveux, peau, vêtements) et 478 repères du visage, puis nouvelle teinte, nouvelle forme du visage et
  accessoires dessinés sur les repères (tools/ugc3/look.py). Versions traduites : lignes adaptées à l'oral, voix de synthèse multilingue, bouche
  redessinée sur la nouvelle voix (MuseTalk 1.5), montage v2 étiré phrase par phrase (dubs.json).
