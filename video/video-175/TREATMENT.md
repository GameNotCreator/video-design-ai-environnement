# video-175 « The museum » : traitement (montage UGC)

**Logline** : Le musée du doomscrolling : chaque symptôme est un tableau ancien, lui est le portrait vivant.
**Univers** : Un seul travelling le long d'une galerie, cordon de velours au premier plan. Vrais tableaux du domaine public dans de vrais cadres dorés ; on passe d'une aile sombre à une aile claire au moment où il nomme l'app.
**Série** : 172 à 175 = la même prise en quatre montages. Accroche, ordre des phrases, décor, sous-titres, mèmes, musique et carte de fin changent ; la voix et sa vitesse jamais.

Beats (secondes du montage, 29.4 s + 3 s de carte de fin)
- 0,0 hook : « my attention span, a museum », une mer vide encadrée pour « real life »
- 2,2 « me, 2 minutes offline » ; 5,1 « me, at 2 a.m. », un téléphone à la place de la chandelle
- 6,8 lui, en portrait vivant ; 10,1 crâne de vanité, le pop-corn sort du cadre
- 11,2 « me, in class » : école de chats ; 13,5 « page 1, third attempt »
- 15,9 « willpower, 11 p.m. » : Samson (me) contre le lion (the algorithm)
- 19,1 DROP : passage de porte, l'aile claire ; 20,7 le logo encadré
- 21,1 « just one video… » puis « Untitled (Locked in) », le téléphone accroché au mur
- 23,8 les apps, chacune dans son cadre, cadenas sur les réseaux ; 25,4 « my brain, 2 hours later » : le singe savant
- 26,6 lui, badge App Store ; 29,4 carte de fin au musée

**Musique** : Cameras (Instrumental), Drake ; l'entrée des basses (27,52 s du morceau) tombe sur « That's exactly why we designed this app ». Étouffée avant, pleine après, baissée sous la voix.
**Son** : effets synthétisés, calés sur les mots (`tools/ugc4/cues.py`, `tools/ugc_mix.py`) ; −14 LUFS, true peak ≤ −1 dBTP.
**Écrans de l'app** : redessinés nets d'après les vrais (Lock in, Select apps, écran « Locked in. », page bloquée) ; ce ne sont pas des captures.
**Image** : prise stabilisée, visage restauré à moitié (Real-ESRGAN), détourage Robust Video Matting. Pas de changement de visage ni de peau.
**Zone sûre** : texte utile dans x 60 à 950, y 200 à 1490.
**Faits** : aucun nouveau ; heures, minuteur et compteurs à l'écran sont des illustrations.
