# video-195 — traitement (montage d'une vidéo du client)

Logline : examens en janvier, plus d'écran que d'étude ; il planifie sa semaine avec WeLockIn et ne peut plus en sortir.
Source unique de vérité : `edit.json` (images de la source gardées, plans, sous-titres), rendu par `overlays.mjs`, `film.py` puis `titles.py`.

| image (30 i/s) | plan | texte |
|---|---|---|
| 0 | face caméra, plafond étiré de 110 px pour loger le titre au-dessus de la tête | gros titre (un par version, `titles` dans edit.json) ; My finals are in January |
| 43 | carte Screen Time sur son image floutée et assombrie, léger zoom avant | but my screen time is higher / than my study time |
| 111 · 162 · 200 · 246 | face caméra : large, serré ×1,18, large, serré | With Christmas… / I knew I had to lock in / so I scheduled… / with WeLockIn |
| 273 · 343 · 378 | téléphone : il ouvre Instagram, bloqué ; serré sur « Blocked by WeLockIn » ; son pouce sur l'écran bloqué | It automatically blocks / my distracting apps / when it's time to study / and once I'm locked in |
| 414 · 443 | le timer, large puis serré sur l'anneau | there's no way out / until the timer ends |
| 478 · 563 | face caméra : large, serré | Honestly… / so much easier / so go check it out |
| 589–658 | carte de fin : logo, « Download now », badge App Store (le badge finit sa phrase) | |

Sous-titres : Figtree 600, 60 px, blanc sur bande sombre, toujours au même endroit (centre y = 1300), coupe sèche.
Titre : Figtree 800, blanc, 2 lignes centrées à y = 318, aussi gros que 880 px le permettent (87 à 106 px). Son : la voix seule, −14 LUFS, true peak ≤ −1 dBTP.

Quatre titres, un angle chacun (score `hookscore.py`) : a l'aveu, ses mots (34, mais lisible en un coup d'œil et illustré par
la carte) ; b l'interpellation (78) ; c le « comment » (52) ; d la curiosité, prouvée par la démo Instagram (81).
Une seule variable change entre les quatre : c'est un vrai test de hook.

Série v2 (mêmes images) : a « Tag … » (18 Reels sur 33 au-dessus de 1 000 vues, contre 1 sur 21 pour « Sois honnête … ») ;
b question sur la vie du spectateur ; c et d plus courts et plus provocants. `python titles.py 2` les rend depuis out/video.mp4.
