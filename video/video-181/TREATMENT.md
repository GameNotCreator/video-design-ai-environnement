# video-181 « Popcorn brain, montage mèmes » : traitement

Logline : chaque phrase a son animal ; à « that's why we designed this app », le mème à deux cases donne la réponse.

Format : montage d'un face caméra fourni par le client, donc pas de pixel art.

Beats (secondes du montage)
- 0,0 hook : « POV: you open a book after 4 hours of TikTok »
- 1,1 me, one page in (le chat qui bâille)
- 2,9 popcorn brain entre le mur et sa tête
- 5,4 my brain on reel no. 214 (le lémurien)
- 6,9 real life, 0,5× (le phoque)
- 9,7 bzzz? (le suricate), « just one more » swipe no. 413
- 12,3 my willpower at 11 pm (le panda roux)
- 14,6 Delete TikTok? For good this time. Promise.
- 15,8 downloads it again at 1 am
- 17,2 DROP : mème à deux cases
- 19,2 minuteur, hard lock-in, choix des apps
- 22,3 me: 5 more minutes? WeLockIn: no.
- 25,0 les apps restent, brain rot barré
- 27,8 badge App Store
- 30,6 carte de fin, 3,2 s

Son : HYFR (Instrumental), Drake : entrée des basses (41,16 s) sur le mème à deux cases (17,17 s) ; mix à 9 dB environ sous la voix ; effets synthétisés posés sur les mots (`tools/pop/cues.py`) ; −14 LUFS, true peak ≤ −1 dBTP.
Écrans de l'app : panneau « Lock in » et « Select apps » redessinés en net d'après les vraies captures (`hiw-2.webp`, `select-apps.webp`) ; page bloquée d'après la vidéo de démonstration du site.
Nombres à l'écran (reel 214, 1:43:12, 02 h 00) : illustrations, pas des statistiques.
Image : visage restauré à moitié (Real-ESRGAN), détourage Robust Video Matting, aucune retouche de peau ni d'étalonnage.
Zone sûre : texte utile dans x 50 à 960, y 210 à 1480.
Code : `tools/remotion/src/pop/s181.tsx`, `tools/pop/`.
