# video-173 « The call » : traitement (montage UGC)

**Logline** : 1 h 47 : « future you » t'appelle pour t'expliquer le popcorn brain, et toi tu scrolles pendant qu'il parle.
**Univers** : Tout l'écran est un iPhone filmé en capture d'écran : appel vidéo, vignette, fil, notifications. La petite vignette « you » est un carlin ; à la fin, un panda roux.
**Série** : 172 à 175 = la même prise en quatre montages. Accroche, ordre des phrases, décor, sous-titres, mèmes, musique et carte de fin changent ; la voix et sa vitesse jamais.

Beats (secondes du montage, 31.0 s + 3 s de carte de fin)
- 0,0 hook « me deleting TikTok (5th time) » : supprimer, retélécharger, « Welcome back. We missed you. »
- 2,5 l'appel passe en plein écran, « you » = le carlin ; 5,7 réaction pop-corn derrière lui
- 7,0 tu ouvres le fil pendant l'appel : quatre mèmes, un swipe par mot
- 10,2 le fil s'arrête sur « real life : nothing pops up here »
- 12,5 notification « are you scrolling while I talk? », et tu swipes encore
- 14,2 DROP : retour de l'appel ; 15,4 fiche WeLockIn, Get
- 16,2 écran partagé, app en haut et lui en bas : minuteur, Hard lock-in, choix des apps
- 19,4 la caméra recule : iPhone et ordinateur verrouillés ensemble
- 22,8 tu rouvres TikTok : « Locked in. » ; 25,5 toutes les apps sont là
- 27,0 appel, badge App Store ; 31,0 carte de fin « call ended · feed closed »

**Musique** : Marvins Room (Instrumental), Drake ; l'entrée des basses (28,62 s du morceau) tombe sur « That's exactly why we designed this app ». Étouffée avant, pleine après, baissée sous la voix.
**Son** : effets synthétisés, calés sur les mots (`tools/ugc4/cues.py`, `tools/ugc_mix.py`) ; −14 LUFS, true peak ≤ −1 dBTP.
**Écrans de l'app** : redessinés nets d'après les vrais (Lock in, Select apps, écran « Locked in. », page bloquée) ; ce ne sont pas des captures.
**Image** : prise stabilisée, visage restauré à moitié (Real-ESRGAN), détourage Robust Video Matting. Pas de changement de visage ni de peau.
**Zone sûre** : texte utile dans x 60 à 950, y 200 à 1490.
**Faits** : aucun nouveau ; heures, minuteur et compteurs à l'écran sont des illustrations.
