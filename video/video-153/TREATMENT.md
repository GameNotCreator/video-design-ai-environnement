# video-153 « Partiels de janvier » — traitement (montage UGC)

Logline : Une étudiante en plein mois de janvier : TikTok lui mange son temps, ses potes et elle s'enferment dehors ensemble.

Format : montage d'un clip face caméra (demande du client), pas un film pixel art. Silences coupés, recadrages au rythme de la
voix, slides et vrais écrans de l'appli, mèmes maison, sous-titres mot à mot, carte de fin avec le badge App Store.

Beats (secondes du film)
- 0 titre PARTIELS EN JANVIER, tête de mort sur « merde »
- 2,6 slide : le fil TikTok défile au-dessus d'elle
- 4,4 la mascotte passe la tête : « toi aussi, hein ? »
- 7,1 logo WeLockIn + drop musical
- 8,0 la vraie appli : on choisit la durée
- 10,3 mème « Moi à 22h : allez, juste un TikTok », puis tampon NON.
- 13,6 notifications des potes : « on t'a vue », « RETOURNE BOSSER »
- 17,8 badge App Store, puis carte de fin (18,9)

Son : voix du clip ; HYFR (instrumental), Drake ft. Lil Wayne, étouffée avant 7.12 s puis pleine, son drop calé sur ce moment (43.25 s du morceau) ;
effets synthétisés (sound.json, tools/ugc_mix.py) ; −14 LUFS, true peak ≤ −1 dBTP.
Vrais écrans : vidéo de démonstration et captures de welock.in. Les notifications des potes (Rose, Léa, Sam) sont des illustrations écrites pour le montage, pas des captures de l'appli.
Règles de zone sûre respectées : texte dans x 60 à 940, y 210 à 1480.

## v2 (22/12) : tout changer
- Ordre et rythme : phrases réordonnées (nouvelle accroche), voix et image à ×1.05, image en miroir, nouveaux cadres.
- Décor : collage sur cahier d'écolier, personnage découpé au contour blanc. Lumière : flash clair et froid.
- Sous-titres : collé sur une bande de papier, au feutre. Mèmes : téléphone-monstre qui mange les fiches, raton laveur « toi, à 2h du mat », choix entre réviser et « juste un TikTok ».
- Voix : timbre converti vers une voix synthétique (Chatterbox VC, référence Kokoro) ; le rythme ne change pas, donc les lèvres restent calées.
- Musique : Nightcrawler (instrumental), drop à 6.75 s ; nouveaux effets (sound_v2.json).

## v3 et v4 (22/12)
- v3 : brune aux cheveux noirs, peau mate, lunettes carrées, pull bleu ; voix : plus claire et plus aiguë que la v2.
- v4_es : rousse, taches de rousseur, yeux verts, pull vert ; voix : voix espagnole.
- Comment : segmentation de chaque image (cheveux, peau, vêtements) et 478 repères du visage, puis nouvelle teinte, nouvelle forme du visage et
  accessoires dessinés sur les repères (tools/ugc3/look.py). Versions traduites : lignes adaptées à l'oral, voix de synthèse multilingue, bouche
  redessinée sur la nouvelle voix (MuseTalk 1.5), montage v2 étiré phrase par phrase (dubs.json).
