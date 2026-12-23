# video-156 « My study plan » — traitement (montage UGC)

Logline : Un planning jamais suivi, jusqu'à ce que les blocs se lancent tout seuls.

Format : montage d'un clip face caméra (demande du client), pas un film pixel art. Silences coupés, recadrages au rythme de la
voix, slides et vrais écrans de l'appli, mèmes maison, sous-titres mot à mot, carte de fin avec le badge App Store.

Beats (secondes du film)
- 0 titre FINALS IN 2 WEEKS
- 2,0 slide « My study plan » : les blocs tombent, tampon NEVER DONE
- 4,9 « 5 minutes of TikTok, then I'll start »
- 7,2 LIES. plein écran, noir et blanc
- 7,9 la page Focus week du site
- 9,5 WeLockIn + drop musical ; 10,4 notification « Study block starts now »
- 11,3 slide « 14:00. It locks itself. », la vraie appli
- 13,2 mème « Me: 2 more minutes? The lock: »
- 14,9 badge App Store, puis carte de fin (16,5)

Son : voix du clip ; Cameras / Good Ones Go (instrumental), Drake, étouffée avant 9.5 s puis pleine, son drop calé sur ce moment (27.62 s du morceau) ;
effets synthétisés (sound.json, tools/ugc_mix.py) ; −14 LUFS, true peak ≤ −1 dBTP.
Vrais écrans : vidéo de démonstration et captures de welock.in. Le planning et la notification sont des illustrations ; la semaine vient de la page Focus week de welock.in.
Règles de zone sûre respectées : texte dans x 60 à 940, y 210 à 1480.

## v2 (22/12) : tout changer
- Ordre et rythme : phrases réordonnées (nouvelle accroche), voix et image à ×1.05, image en miroir, nouveaux cadres.
- Décor : mur ensoleillé et calendrier géant. Lumière : soleil de fin de journée à travers un store.
- Sous-titres : grande italique soulignée en rouge. Mèmes : alarmes de 8:00 à 11:40, raton laveur « LIES », « the plan » contre « me, day 2 ».
- Voix : timbre converti vers une voix synthétique (Chatterbox VC, référence Kokoro) ; le rythme ne change pas, donc les lèvres restent calées.
- Musique : Can You Hear The Music, drop à 8.72 s ; nouveaux effets (sound_v2.json).

## v3 et v4 (22/12)
- v3 : cheveux noirs, peau brune, lunettes rondes, pull vert ; voix : plus aiguë.
- v4_fr : rousse, taches de rousseur, yeux verts, pull bleu marine ; voix : nouvelle voix de femme.
- Comment : segmentation de chaque image (cheveux, peau, vêtements) et 478 repères du visage, puis nouvelle teinte, nouvelle forme du visage et
  accessoires dessinés sur les repères (tools/ugc3/look.py). Versions traduites : lignes adaptées à l'oral, voix de synthèse multilingue, bouche
  redessinée sur la nouvelle voix (MuseTalk 1.5), montage v2 étiré phrase par phrase (dubs.json).
