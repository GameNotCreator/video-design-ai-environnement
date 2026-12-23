# Insta, TikTok et la date

Le fichier à lire est [video-152_v1.mp4](output/video-152_v1.mp4). Sa piste de sous-titres française est facultative. Le même texte est disponible en [SRT](output/subtitles_fr.srt).

## Reproduction locale

Depuis ce dossier, utiliser `sh build.sh`. Ce calcul n’appelle pas Descript. Il nécessite Python 3.12, NumPy, SciPy, FFmpeg avec libx264, g++, les dépendances de la voix et les modèles ci-dessous. Les commandes d’installation de la voix sont détaillées au début de voice.py. Pour le visage, depuis la racine du studio, lancer les commandes suivantes une fois dans l'environnement de travail.

```sh
mkdir -p .tools/live
cd .tools/live
python -m pip install --target . --no-deps opencv-python-headless==5.1.0.95 onnxruntime ai-edge-litert
python -m pip download --no-deps mediapipe==0.10.21
unzip -jo mediapipe*.whl 'mediapipe/modules/face_landmark/face_landmark.tflite'
for unit in motion_extractor feature_extractor generator eye_retargeter lip_retargeter
do
    curl -fLsS "https://github.com/facefusion/facefusion-assets/releases/download/models-3.0.0/live_portrait_${unit}.onnx" -o "${unit}.onnx"
done
```

Le modèle de visage utilise les repères du portrait fourni dans assets. Un autre portrait demande un nouveau calibrage de la tête, des épaules et des coordonnées de prise de vue. Le minutage des expressions est propre à ce texte.
