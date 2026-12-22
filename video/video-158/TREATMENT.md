# video-158 « Help your university win » — traitement (montage UGC)

Logline : EPFL est première du classement ; elle le prend personnellement et fait grimper son école heure par heure.

Format : montage d'un clip face caméra (demande du client), pas un film pixel art. Silences coupés, recadrages au rythme de la
voix, slides et vrais écrans de l'appli, mèmes maison, sous-titres mot à mot, carte de fin avec le badge App Store.

Beats (secondes du film)
- 0 titre « my school is NOT first. »
- 2,0 classement : EPFL n° 1, gros plan sur « First. »
- 5,0 « I took that personally » en noir et blanc, drop musical
- 6,3 slide : une session va jusqu'au bout
- 7,9 WeLockIn ; 8,6 slide « My session feeds my school », la vraie appli
- 10,8 +1h, +1h, +1h
- 12,7 la barre de Polytechnique Paris monte
- 17,1 les deux places s'échangent, trophée
- 18,9 badge App Store, puis carte de fin (22,2)

Son : voix du clip ; IMPXSTR - GALAXY!, INSOMNIA, étouffée avant 4.96 s puis pleine, son drop calé sur ce moment (5.42 s du morceau) ;
effets synthétisés (sound.json, tools/ugc_mix.py) ; −14 LUFS, true peak ≤ −1 dBTP.
Vrais écrans : vidéo de démonstration et captures de welock.in. Le classement affiché est une illustration : seules les deux écoles que la voix cite y figurent, sans chiffre ni logo ; à vérifier : EPFL est-elle vraiment première ?
Règles de zone sûre respectées : texte dans x 60 à 940, y 210 à 1480.

## v2 (22/12) : tout changer
- Ordre et rythme : phrases réordonnées (nouvelle accroche), voix et image à ×1.05, image en miroir, nouveaux cadres.
- Décor : plateau d'un soir de match, projecteurs et bandeau défilant. Lumière : projecteurs blancs à gauche, rouges à droite.
- Sous-titres : bandeau télé incliné. Mèmes : « PLAYER 2 HAS JOINED » (raton laveur), course avec flamme.
- Voix : timbre converti vers une voix synthétique (Chatterbox VC, référence Kokoro) ; le rythme ne change pas, donc les lèvres restent calées.
- Musique : HYFR (instrumental), second drop, drop à 9.2 s ; nouveaux effets (sound_v2.json).

## v3 et v4 (22/12)
- v3 : cheveux auburn, teint plus clair, taches de rousseur, sweat vert ; voix : plus grave.
- v4_fr : cheveux noirs, peau plus foncée, lunettes papillon, sweat lilas ; voix : nouvelle voix de femme.
- Comment : segmentation de chaque image (cheveux, peau, vêtements) et 478 repères du visage, puis nouvelle teinte, nouvelle forme du visage et
  accessoires dessinés sur les repères (tools/ugc3/look.py). Versions traduites : lignes adaptées à l'oral, voix de synthèse multilingue, bouche
  redessinée sur la nouvelle voix (MuseTalk 1.5), montage v2 étiré phrase par phrase (dubs.json).
