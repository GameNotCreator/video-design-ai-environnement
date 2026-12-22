# video-180 « Popcorn brain, le diaporama » : traitement

Logline : il présente un diaporama plein écran ; chaque phrase est une slide, et l'app arrive à la moitié.

Format : montage d'un face caméra fourni par le client, donc pas de pixel art.

Beats (secondes du montage)
- 0,0 hook : « what doomscrolling does to your brain », le mot défile comme un fil
- 3,0 popcorn brain, le pop-corn part de sa tête
- 4,4 mur de reels, compteur jusqu'à 214
- 7,2 real life en 0,5× (tortue)
- 9,6 to do : study chapter 3 se fait enterrer
- 11,8 la page du livre se transforme en scroll scroll scroll
- 14,2 willpower s'écroule
- 17,5 DROP : l'icône WeLockIn
- 19,5 minuteur 02 h 00, hard lock-in, puis choix des apps
- 22,5 téléphone bloqué, puis ordinateur bloqué
- 25,9 just one? nope.
- 28,6 your apps : on, brain rot : off
- 31,4 badge App Store
- 34,3 carte de fin, 3,2 s

Son : Cameras / Good Ones Go (Instrumental), Drake : entrée des basses (27,52 s) sur l'arrivée de l'icône (17,53 s) ; mix à 9 dB environ sous la voix ; effets synthétisés posés sur les mots (`tools/pop/cues.py`) ; −14 LUFS, true peak ≤ −1 dBTP.
Écrans de l'app : panneau « Lock in » et « Select apps » redessinés en net d'après les vraies captures (`hiw-2.webp`, `select-apps.webp`) ; page bloquée d'après la vidéo de démonstration du site.
Nombres à l'écran (reel 214, 1:43:12, 02 h 00) : illustrations, pas des statistiques.
Image : visage restauré à moitié (Real-ESRGAN), détourage Robust Video Matting, aucune retouche de peau ni d'étalonnage.
Zone sûre : texte utile dans x 50 à 960, y 210 à 1480.
Code : `tools/remotion/src/pop/s180.tsx`, `tools/pop/`.
