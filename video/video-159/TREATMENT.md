# video-159 « Lock in together » — traitement (montage UGC)

Logline : Le groupe se retrouve à la biblio et scrolle ; même minuteur pour tous, et quand Leo veut partir, tout le monde est prévenu.

Format : montage d'un clip face caméra (demande du client), pas un film pixel art. Silences coupés, recadrages au rythme de la
voix, slides et vrais écrans de l'appli, mèmes maison, sous-titres mot à mot, carte de fin avec le badge App Store.

Beats (secondes du film)
- 0 le groupe s'écrit : « library at 6? »
- 2,7 slide « 18:05 at the library » : quatre téléphones qui scrollent
- 7,3 logo WeLockIn + drop musical
- 8,6 slide « Same timer. Everyone. »
- 12,6 LEO. plein écran, noir et blanc
- 13,4 notifications : « Leo is trying to quit », « LEO. SIT DOWN. »
- 15,3 deux heures passent, fête
- 18,4 badge App Store, puis carte de fin (21,2)

Son : voix du clip ; Teenage Fever (instrumental, reprod. Wocki Beats), Drake, étouffée avant 7.34 s puis pleine, son drop calé sur ce moment (20.3 s du morceau) ;
effets synthétisés (sound.json, tools/ugc_mix.py) ; −14 LUFS, true peak ≤ −1 dBTP.
Vrais écrans : vidéo de démonstration et captures de welock.in. La conversation et l'alerte « Leo is trying to quit » sont des illustrations, pas des captures de l'appli.
Règles de zone sûre respectées : texte dans x 60 à 940, y 210 à 1480.

## v2 (22/12) : tout changer
- Ordre et rythme : phrases réordonnées (nouvelle accroche), voix et image à ×1.05, image en miroir, nouveaux cadres.
- Décor : appel de groupe, quatre vignettes. Lumière : anneau lumineux avec reflets cyan et rose.
- Sous-titres : légende d'appel vidéo. Mèmes : avis de recherche « WANTED: LEO ».
- Voix : timbre converti vers une voix synthétique (Chatterbox VC, référence Kokoro) ; le rythme ne change pas, donc les lèvres restent calées.
- Musique : Stranger Things Main Theme, drop à 9.53 s ; nouveaux effets (sound_v2.json).

## v3 et v4 (22/12)
- v3 : cheveux châtains, lunettes dorées, teint plus clair, pull bleu ; voix : plus aiguë.
- v4_fr : cheveux noirs, peau plus foncée, pull terracotta ; voix : nouvelle voix de femme.
- v4_es : rousse, yeux verts, pull bleu-vert ; voix : voix espagnole.
- Comment : segmentation de chaque image (cheveux, peau, vêtements) et 478 repères du visage, puis nouvelle teinte, nouvelle forme du visage et
  accessoires dessinés sur les repères (tools/ugc3/look.py). Versions traduites : lignes adaptées à l'oral, voix de synthèse multilingue, bouche
  redessinée sur la nouvelle voix (MuseTalk 1.5), montage v2 étiré phrase par phrase (dubs.json).
