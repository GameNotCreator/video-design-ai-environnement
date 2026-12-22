# Mixer plusieurs clips face caméra (video-169, 170, 171)

1. Images : pour chaque clip N utilisé, `ffmpeg -i video/video-N/assets/footage.mp4` → `tools/remotion/public/work/src/N/f%04d.jpg` (1080x1920) et `s%04d.jpg` (432x768), numérotés à partir de 0.
2. `faces.py tools/remotion/public/work/src tools/remotion/src/mix3/faces.json` : position et taille des visages (OpenCV < 5), pour que tout le monde ait la même taille à l'image.
3. `tl.py` : liste de coupes (`CUT`) → `src/mix3/tl.json`, `voice.wav`, `sound.json`, sous-titres. Une coupe = nom, clip, début, fin.
4. `UGC_COMP=mix node ugc-render.mjs video 169 <out.mp4>` dans `tools/remotion/`, puis `sh video/video-169/build.sh deliver 1`.

Personnes qui écoutent : `REST` dans `films.tsx`, un court moment bouche au repos joué en aller-retour au ralenti.
