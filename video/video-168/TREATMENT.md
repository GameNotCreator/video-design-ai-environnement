# video-168 : traitement

**Logline** : il explique le « popcorn brain » ; chaque phrase a son image derrière sa tête, puis l'app prend l'écran.
**Style** : pas de pixel art ici, le client demande le montage de la pub de référence.
**Repris de la référence** : cartes doubles derrière la tête (864×483, coins arrondis), coupe franche à chaque phrase, question de hook
au-dessus de la première carte, sous-titres blancs en minuscules par groupes de 2 à 4 mots, inserts verticaux sur la prise floutée avec
arrivée en filé vertical et flash, petite carte à droite, fiche App Store derrière la tête au nom de l'app et à la fin.
**Pas repris** : aucune image, aucun nom, aucune mascotte de la référence. Le cerveau est un rendu Blender à nous ; il porte le fez.

| t (s) | Image |
|---|---|
| 0,0 | définition « popcorn brain » + cerveau qui éclate en popcorn |
| 4,3 | cerveau branché au téléphone + fil qui défile dans la main |
| 7,6 / 10,2 | parc et désert ; route et arbres dans le brouillard |
| 13,1 / 15,0 / 17,2 | téléphones la nuit ; salles vides ; livres |
| 19,7 / 22,9 / 24,4 | grimpeurs ; « Delete TikTok? » ; TikTok se réinstalle |
| 26,6 | fiche App Store WeLockIn |
| 27,6 / 30,6 / 34,0 / 36,8 | inserts : minuteur et choix des apps ; bloqué sur téléphone puis ordinateur ; fil coupé net la nuit ; toutes les apps là, les sociales verrouillées |
| 38,3 / 39,6 | cerveau au fez ; fiche App Store et badge officiel |

**Écrans** : redessinés d'après les vraies captures (`select-apps`, `lockin-settings`, `devices-cutout`) ; ce ne sont pas des captures.
**Cadre** : prise recadrée ×1,2 pour que la tête morde sur la carte comme dans la référence ; visage restauré (Real-ESRGAN, à moitié).
**Musique** : nappe originale synthétisée (`mix.py`), 19 dB sous la voix, mineure puis majeure quand l'app est nommée. Pas de piste
commerciale : la vidéo est une pub.

**v2** : les temps du tableau sont ceux de la v1 ; à partir de 25,4 s tout glisse progressivement jusqu'à +0,57 s (`timeline.js` fait foi).
