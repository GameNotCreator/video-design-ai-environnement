# video-182 « Popcorn brain, le fil qui refuse » : traitement

Logline : ton propre écran : le fil défile, puis il refuse ; ensuite il répond à tes excuses, et l'app s'ouvre en plein écran.

Format : montage d'un face caméra fourni par le client, donc pas de pixel art.

Beats (secondes du montage)
- 0,0 hook : « this app won't let you doomscroll », trois swipes
- 1,2 le swipe se bloque deux fois
- 1,8 DROP : cadenas, No more scrolling, 1:59:59
- 2,5 réponse à « I'll just use willpower »
- 4,7 réponse à « deleting it for good », TikTok se réinstalle le mardi à 00:12
- 7,2 écran d'accueil, WeLockIn s'ouvre
- 9,3 minuteur, hard lock-in, choix des apps en plein écran
- 12,3 recul : téléphone bloqué, puis ordinateur bloqué
- 15,7 réponse à « so I lose my apps?? », les apps restent et se verrouillent
- 18,5 badge App Store
- 21,3 carte de fin, 3,2 s

Son : Trust Issues (Instrumental), Drake : entrée des basses (17,16 s) sur le cadenas (1,83 s) ; mix à 9 dB environ sous la voix ; effets synthétisés posés sur les mots (`tools/pop/cues.py`) ; −14 LUFS, true peak ≤ −1 dBTP.
Écrans de l'app : panneau « Lock in » et « Select apps » redessinés en net d'après les vraies captures (`hiw-2.webp`, `select-apps.webp`) ; page bloquée d'après la vidéo de démonstration du site.
Nombres à l'écran (reel 214, 1:43:12, 02 h 00) : illustrations, pas des statistiques.
Image : visage restauré à moitié (Real-ESRGAN), détourage Robust Video Matting, aucune retouche de peau ni d'étalonnage.
Zone sûre : texte utile dans x 50 à 960, y 210 à 1480.
Code : `tools/remotion/src/pop/s182.tsx`, `tools/pop/`.
