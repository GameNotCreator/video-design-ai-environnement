# video-157 « Only my best friend has the code » — traitement (montage UGC)

Logline : Il se promettait d'arrêter chaque soir ; il a donné le code à son meilleur ami.

Format : montage d'un clip face caméra (demande du client), pas un film pixel art. Silences coupés, recadrages au rythme de la
voix, slides et vrais écrans de l'appli, mèmes maison, sous-titres mot à mot, carte de fin avec le badge App Store.

Beats (secondes du film)
- 0 image assombrie, message à soi-même « tonight, no betting app. »
- 2,9 l'horloge passe de 23:00 à 23:10
- 5,2 slide : ce qu'il perd, argent et sommeil
- 9,1 l'image reprend ses couleurs
- 10,6 WeLockIn + drop musical, cadenas
- 11,3 slide : le calendrier jusqu'à l'examen, puis les messages à l'ami : « what's the code?? », « no. »
- 16,2 mauvais code, la carte secoue
- 19,6 badge App Store, puis carte de fin (21,5)

Son : voix du clip ; Marvins Room (instrumental), Drake, étouffée avant 10.62 s puis pleine, son drop calé sur ce moment (28.03 s du morceau) ;
effets synthétisés (sound.json, tools/ugc_mix.py) ; −14 LUFS, true peak ≤ −1 dBTP.
Vrais écrans : vidéo de démonstration et captures de welock.in. Le message, le calendrier et le code chez l'ami sont des illustrations. Sujet sensible (paris) : ton sobre, aucun mème, aucune marque de paris.
Règles de zone sûre respectées : texte dans x 60 à 940, y 210 à 1480.

## v2 (22/12) : tout changer
- Ordre et rythme : phrases réordonnées (nouvelle accroche), voix et image à ×1.03, image en miroir, nouveaux cadres.
- Décor : noir et blanc, textes tapés comme dans un terminal. Lumière : lumière dure sur un côté, la couleur revient quand l'appli est bloquée.
- Sous-titres : machine à écrire. Mèmes : aucun (sujet sensible) ; reçu « until: exam day, refund: none ».
- Voix : timbre converti vers une voix synthétique (Chatterbox VC, référence Kokoro) ; le rythme ne change pas, donc les lèvres restent calées.
- Musique : you lost - Scheming (instrumental slowed), drop à 12.12 s ; nouveaux effets (sound_v2.json).

## v3 et v4 (22/12)
- v3 : châtain, yeux clairs, lunettes rondes, pull bleu gris ; voix : plus aiguë.
- v4_fr : cheveux noirs, barbe, peau brune, pull beige ; voix : nouvelle voix d'homme.
- Comment : segmentation de chaque image (cheveux, peau, vêtements) et 478 repères du visage, puis nouvelle teinte, nouvelle forme du visage et
  accessoires dessinés sur les repères (tools/ugc3/look.py). Versions traduites : lignes adaptées à l'oral, voix de synthèse multilingue, bouche
  redessinée sur la nouvelle voix (MuseTalk 1.5), montage v2 étiré phrase par phrase (dubs.json).
