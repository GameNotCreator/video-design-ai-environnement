# video-174 « The lecture » : traitement (montage UGC)

**Logline** : Son mur devient un tableau noir : le popcorn brain expliqué à la craie, puis l'app en diapos sur l'écran de projection.
**Univers** : Le décor est remplacé par un tableau (il reste assis à son bureau, ombre portée comprise). Dessins à la craie tracés pendant qu'il parle, photos scotchées, écran de projection qui descend.
**Série** : 172 à 175 = la même prise en quatre montages. Accroche, ordre des phrases, décor, sous-titres, mèmes, musique et carte de fin changent ; la voix et sa vitesse jamais.

Beats (secondes du montage, 41.8 s + 3 s de carte de fin)
- 0,0 hook au tableau : « doomscrolling = ??? », puis « popcorn brain » (3,2)
- 4,4 graphique : scrolling contre real life
- 10,0 photo scotchée « me, tuesday » ; 12,9 la boucle bored, phone, swipe
- 14,6 mème : l'école de chiens, « me “focusing” » ; 16,9 page 1, tentatives au bâton
- 19,3 bonhomme qui pousse TikTok en côte ; « not work » : le téléphone lui roule dessus
- 22,5 boucle delete / download
- 25,0 DROP : lumière basse, l'écran descend ; diapos : logo, 1 Set a timer, 2 Pick your apps, 3 Every device, 4 It won't let you, Your apps stay. Locked.
- 37,7 l'écran remonte : « brain, fixed », avec le fez
- 39,1 « homework: » badge App Store, « due: right now » ; 41,8 carte de fin à la craie

**Musique** : Do Not Disturb (Instrumental), Drake ; l'entrée des basses (45,16 s du morceau) tombe sur « That's exactly why we designed this app ». Étouffée avant, pleine après, baissée sous la voix.
**Son** : effets synthétisés, calés sur les mots (`tools/ugc4/cues.py`, `tools/ugc_mix.py`) ; −14 LUFS, true peak ≤ −1 dBTP.
**Écrans de l'app** : redessinés nets d'après les vrais (Lock in, Select apps, écran « Locked in. », page bloquée) ; ce ne sont pas des captures.
**Image** : prise stabilisée, visage restauré à moitié (Real-ESRGAN), détourage Robust Video Matting. Pas de changement de visage ni de peau.
**Zone sûre** : texte utile dans x 60 à 950, y 200 à 1490.
**Faits** : aucun nouveau ; heures, minuteur et compteurs à l'écran sont des illustrations.
