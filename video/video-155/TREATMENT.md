# video-155 « An access problem » — traitement (montage UGC)

Logline : Cinq minutes deviennent deux heures : le problème n'est pas la discipline, c'est l'accès, alors il met ses applis en cage.

Format : montage d'un clip face caméra (demande du client), pas un film pixel art. Silences coupés, recadrages au rythme de la
voix, slides et vrais écrans de l'appli, mèmes maison, sous-titres mot à mot, carte de fin avec le badge App Store.

Beats (secondes du film)
- 0 compteur « just 5 minutes » qui s'emballe jusqu'à 2:00:00
- 3,2 noir et blanc, tête de mort
- 4,4 DISCIPLINE barré, puis ACCESS PROBLEM
- 7,9 WeLockIn + drop musical
- 8,9 slide : les applis de l'écran de sélection entrent dans une cage
- 11,6 le minuteur tourne jusqu'à zéro
- 13,7 la vraie appli : hard lock-in
- 18,6 badge App Store, puis carte de fin (19,9)

Son : voix du clip ; Trust Issues (instrumental), Drake, étouffée avant 7.9 s puis pleine, son drop calé sur ce moment (17.25 s du morceau) ;
effets synthétisés (sound.json, tools/ugc_mix.py) ; −14 LUFS, true peak ≤ −1 dBTP.
Vrais écrans : vidéo de démonstration et captures de welock.in. Le compteur, la cage et l'anneau du minuteur sont des illustrations ; les icônes viennent de l'écran de sélection du site.
Règles de zone sûre respectées : texte dans x 60 à 940, y 210 à 1480.

## v2 (22/12) : tout changer
- Ordre et rythme : phrases réordonnées (nouvelle accroche), voix et image à ×1.04, image en miroir, nouveaux cadres.
- Décor : couloir de nuit, grands mots derrière lui, puis identification des suspects. Lumière : nuit bleue éclairée par le téléphone, puis lampe chaude dès que WeLockIn arrive.
- Sous-titres : un seul mot géant à la fois. Mèmes : fenêtre d'erreur « discipline.exe », raton laveur « last one, I swear », applis en photo d'identité judiciaire.
- Voix : timbre converti vers une voix synthétique (Chatterbox VC, référence Kokoro) ; le rythme ne change pas, donc les lèvres restent calées.
- Musique : Acid Rain (slowed), drop à 7.12 s ; nouveaux effets (sound_v2.json).

## v3 et v4 (22/12)
- v3 : cheveux noirs, barbe, peau brune, sweat vert ; voix : plus grave.
- v4_fr : blond foncé, yeux bleus, lunettes carrées, sweat bordeaux ; voix : nouvelle voix d'homme.
- v4_es : brun, barbe courte, teint olive, sweat clair ; voix : voix espagnole.
- Comment : segmentation de chaque image (cheveux, peau, vêtements) et 478 repères du visage, puis nouvelle teinte, nouvelle forme du visage et
  accessoires dessinés sur les repères (tools/ugc3/look.py). Versions traduites : lignes adaptées à l'oral, voix de synthèse multilingue, bouche
  redessinée sur la nouvelle voix (MuseTalk 1.5), montage v2 étiré phrase par phrase (dubs.json).
