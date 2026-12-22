# video-160 « Someone wants your spot » : traitement (montage UGC)

Logline : Quelqu'un veut exactement ta place ; la seule différence entre vous deux, c'est le nombre de pauses.

Format : montage d'un clip face caméra (demande du client), pas un film pixel art. Univers propre à cette vidéo : Couloir coupé en deux : toi à gauche (ambre), l'autre à droite (bleu glacé). Titres Anton énormes, chronos.

Beats (secondes du montage)
- 0,0 hook : SOMEONE WANTS / YOUR [tête] SPOT, texte derrière elle
- 3,0 écran coupé, elle contre elle-même : SAME EXAM, SAME GRADE, SAME FUTURE
- 6,3 mème : la tortue sur la piste, BREAK #1 à #14
- 8,5 mème : le chat dans le noir, 3:00:00 of deep work
- 11,1 mème : le portrait qui montre du doigt, « them on results day »
- 12,0 DROP : écran Select apps, puis le panneau Lock in, Hard lock-in s'active
- 14,0 iPhone verrouillé, BREAKS TODAY 14 → 0
- 15,6 trophée, badge App Store, puis carte de fin (19,3)

Son : voix du clip ; Cameras (Instrumental), Drake : drop à 27,52 s du morceau sur « I lock my distractions », étouffée avant le drop, pleine après ; effets synthétisés (`sound.json`, `tools/ugc_mix.py`) ; −14 LUFS, true peak ≤ −1 dBTP.
Écrans de l'appli : captures de welock.in (Select apps, panneau Lock in) et copies vectorielles nettes du minuteur, de l'écran verrouillé et de la barre de sons, d'après la vidéo de démonstration du site.
Image : silences coupés, vitesse ×1.05, 24 → 30 i/s par interpolation de mouvement, étalonnage par vidéo, texte glissé entre le décor et la tête (détourage MODNet).
Zone sûre : texte utile dans x 60 à 950, y 200 à 1480.
