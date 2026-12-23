# pop176 : une prise, quatre montages (video-176 à 179)

1. `frames.sh <take.mp4>` : images de la prise (intactes) et présentateur détouré → `tools/remotion/public/work/pop176/` (ignoré par git).
2. `timeline.py <take.mp4> words.json` : ordre des phrases de chaque montage (`CUT`), vitesse réelle → `src/pop176/tl.json`, `assets/voice.wav`.
3. Montages : `tools/remotion/src/pop176/e176.tsx` … `e179.tsx` ; pièces communes dans `kit.tsx` (présentateur, icônes, écrans de l'app, téléphones 3D, sous-titres, carte de fin).
4. `stills.sh <id> <out.jpg> t1,t2,…` : planche d'images réelles pour contrôler. `cues.py` : musique et effets (`sound.json`).
5. `sh video/video-N/build.sh master`, puis `deliver <K>`.

Nouveau montage de la même prise : une ligne dans `CUT`, un `eNNN.tsx`, une entrée dans `index.tsx` et `cues.py`.
Mèmes : photos CC0 du jeu PD12M (`find_memes.py` cherche dans les légendes, `memes.py` recadre).
