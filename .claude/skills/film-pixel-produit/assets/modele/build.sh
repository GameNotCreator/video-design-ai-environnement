#!/bin/sh
# usage : sh build.sh stills | brouillon | master [ips]      (LIB = dossier de la bibliothèque Lemo-Opuscar, SKILL = dossier de ce skill)
# Sans GPU : export LEMO_ANGLE=swiftshader. Lancer `master` en arrière-plan : compter 0,5 à 1 s par image et par processus.
set -e
ICI=$(cd "$(dirname "$0")" && pwd -P); : "${LIB:?exporte LIB=/chemin/lemo-opuscar}" "${SKILL:?exporte SKILL=/chemin/film-pixel-produit}"
mkdir -p "$ICI/out"; python3 "$SKILL/scripts/verifier_script.py" "$ICI/contenu.js" $([ -f "$ICI/faits.md" ] && echo --faits "$ICI/faits.md")
cd "$LIB"
case "${1:-stills}" in
  stills) t=$(node --input-type=module -e "import('file://$ICI/contenu.js').then(m=>console.log(m.BEATS.map(b=>(b[0]+.3).toFixed(1)).join(' ')))")
          rm -rf "$ICI/out/stills"; node core/render/still.mjs "$ICI" $t --size 1080x1920 --q render=1 --out "$ICI/out/stills" 2>&1 | grep -v '^\[' || true
          for x in $t; do cat "$ICI/out/stills/t_$(node -p "+'$x'").jpg"; done | ffmpeg -v error -y -f image2pipe -c:v mjpeg -i - -vf "scale=360:-1,tile=4x$(( ($(echo $t | wc -w) + 3) / 4 ))" -frames:v 1 "$ICI/out/planche.jpg"
          echo "→ $ICI/out/planche.jpg" ;;
  brouillon) node core/render/video.mjs "$ICI" --size 540x960 --fps 15 --workers 3 --q render=1 --out "$ICI/out/image.mp4" ;;
  master) node core/render/readcheck.mjs "$ICI" --size 1080x1920 --q render=1 || echo "! readcheck : allonger les textes signalés"
          node core/render/video.mjs "$ICI" --size 1080x1920 --fps "${2:-30}" --workers 3 --q render=1 --out "$ICI/out/image.mp4" ;;
esac
[ "$1" = stills ] || { node core/render/events.mjs "$ICI" --size 1080x1920 --q render=1 >/dev/null; python3 "$SKILL/scripts/mixer.py" "$ICI/son.json" "$ICI/out/mix.wav"
  ffmpeg -v error -y -i "$ICI/out/image.mp4" -i "$ICI/out/mix.wav" -map 0:v -map 1:a -vf scale=out_range=tv:out_color_matrix=bt709,format=yuv420p -color_range tv -colorspace bt709 -color_primaries bt709 -color_trc bt709 -c:v libx264 -profile:v high -crf 20 -maxrate 9M -bufsize 18M -pix_fmt yuv420p -c:a aac -b:a 192k -shortest -movflags +faststart "$ICI/out/film.mp4"; echo "→ $ICI/out/film.mp4"; }
[ "$1" != master ] || python3 "$SKILL/scripts/controle_video.py" "$ICI/out/film.mp4"
