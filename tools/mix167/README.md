# mix167 : fusionner deux clips face caméra (video-167)

Chemins de travail en dur (scratch de la session), à adapter. Ordre :
1. `tl.py` : choisit les phrases des deux clips (H = podcast, S = étudiante), coupe la voix, écrit `tl.json` (carte des images, mots) ;
2. `up.py` : agrandit le clip 480x848 en 1080x1920 (Real-ESRGAN general-x4v3, BSD-3) ;
3. `listen.py` : trouve les images où il se tait, yeux ouverts (plan d'écoute) ;
4. `prep.py` : images dans l'ordre du film (`f`), son détourage (`p`), plan d'écoute (`l`) ;
5. montage : `tools/remotion/src/mix167/film.tsx`, rendu `UGC_COMP=mix node ugc-render.mjs video 167 …`, puis `sh video/video-167/build.sh deliver 1`.
