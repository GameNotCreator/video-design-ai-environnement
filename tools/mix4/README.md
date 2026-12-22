# Montages « un monde par vidéo » (video-186, 187, 188)

Même matière que les relais (`tools/mix3`) : les clips face caméra du 22/12, plusieurs personnes qui finissent la même phrase. En plus : un décor complet par vidéo, des personnes détourées image par image, les écrans de l'app, des slides, des mèmes et des effets sonores.

1. Images et visages : étapes 1 et 2 de `tools/mix3/README.md`.
2. Coupes : `CUT` de `tools/mix3/tl.py` (186, 187, 188) → `src/mix3/tl.json`, `voice.wav`, sous-titres.
3. Détourage : `cut.py <rvm.onnx> <esr.onnx>` → `public/work/cut/<clip>/` (ignoré par git, environ 1 s par image). Modèles à télécharger : `rvm_resnet50_fp32.onnx` (github.com/PeterL1n/RobustVideoMatting, version v1.0.0) et `realesr-general-x4v3.pth` (github.com/xinntao/Real-ESRGAN, version v0.2.5.0, à convertir en ONNX).
4. Décors : `sets.py [wall paper stamps noise stadium]` → `public/mix4/` (dans git).
5. Films : `src/mix4/crime.tsx` (186), `league.tsx` (187), `store.tsx` (188) ; pièces communes dans `kit4.tsx` : téléphone en volume, personne détourée, logo, badge.
6. Son : `sound.py` écrit `video/video-N/sound.json` ; chaque effet est posé sur le mot ou l'événement qui le déclenche, et baisse sous la voix (`fx_duck` dans `tools/ugc_mix.py`). `STEMS=1` écrit aussi la voix et le fond séparés, pour mesurer si la voix reste devant.
7. Rendu, dans `tools/remotion/` : `UGC_COMP=mix node ugc-render.mjs video 186 ../../video/video-186/out/video.mp4 2`, puis `sh video/video-186/build.sh deliver 1`. Pour corriger un seul passage : `UGC_RANGE=406-474`, puis remplacer ces images dans `video.mp4`.

À vérifier avant de rendre : le bord de l'image d'origine ne doit pas couper une épaule, la ligne de sous-titre ne doit pas couvrir la bouche, et rien d'écrit ne doit passer derrière les cheveux.
