# video-172 « Buried in popcorn » : traitement (montage UGC)

**Logline** : « 5 more minutes » prend forme : son cerveau éclate en pop-corn, la pièce se remplit, le téléphone verrouillé avale tout.
**Univers** : Sa vraie pièce, vrai pop-corn (photo détourée) avec simulation physique devant et derrière lui ; lettres de boîte à pop-corn rouges et crème.
**Série** : 172 à 175 = la même prise en quatre montages. Accroche, ordre des phrases, décor, sous-titres, mèmes, musique et carte de fin changent ; la voix et sa vitesse jamais.

Beats (secondes du montage, 24.3 s + 3 s de carte de fin)
- 0,0 hook « “5 more minutes” does this to you », les premiers grains sautent de sa tête
- 3,2 POPCORN BRAIN en lettres géantes, explosion
- 5,8 mème : panda roux, « my brain: ANOTHER ONE »
- 7,4 « real life » : couleurs éteintes, ralenti ; 8,8 mème : le carlin à la fenêtre
- 10,0 le téléphone sort du pop-corn, chaque swipe en fait sauter
- 11,7 avalanche : « you, trying to study », enseveli
- 14,0 DROP : tout le pop-corn est aspiré dans le téléphone, le cadenas se ferme, logo
- 16,0 gros plan téléphone : le fil, puis « Locked in. » ; 18,7 toutes les apps sont là, les réseaux ont un cadenas
- 20,3 JUST BRAIN (rappel du titre) ; 21,5 badge App Store ; 24,3 carte de fin boîte à pop-corn

**Musique** : HYFR (Instrumental), Drake ; l'entrée des basses (41,16 s du morceau) tombe sur « That's exactly why we designed this app ». Étouffée avant, pleine après, baissée sous la voix.
**Son** : effets synthétisés, calés sur les mots (`tools/ugc4/cues.py`, `tools/ugc_mix.py`) ; −14 LUFS, true peak ≤ −1 dBTP.
**Écrans de l'app** : redessinés nets d'après les vrais (Lock in, Select apps, écran « Locked in. », page bloquée) ; ce ne sont pas des captures.
**Image** : prise stabilisée, visage restauré à moitié (Real-ESRGAN), détourage Robust Video Matting. Pas de changement de visage ni de peau.
**Zone sûre** : texte utile dans x 60 à 950, y 200 à 1490.
**Faits** : aucun nouveau ; heures, minuteur et compteurs à l'écran sont des illustrations.
