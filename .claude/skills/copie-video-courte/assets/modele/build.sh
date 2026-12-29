#!/bin/sh
# usage : sh build.sh stills | brouillon | master [ips]    (LIB = bibliothèque Lemo-Opuscar, SKILL = dossier de ce skill ; sans GPU : LEMO_ANGLE=swiftshader)
# À côté de ce fichier : mots_projet.json, voix_projet.wav, plans_projet.json, personnes.json (facultatif), son.json, ref.mp4 (jamais publié).
set -e
ICI=$(cd "$(dirname "$0")" && pwd -P); : "${LIB:?exporte LIB=/chemin/lemo-opuscar}" "${SKILL:?exporte SKILL=/chemin/copie-video-courte}"; mkdir -p "$ICI/out"; cd "$LIB"
case "${1:-stills}" in
  stills) t=$(node --input-type=module -e "import('file://$ICI/decoupage.js').then(m=>console.log([...m.PLANS.map(p=>((p.de+p.a)/2).toFixed(2)),(m.FIN.de+1).toFixed(2)].join(' ')))")
          rm -rf "$ICI/out/stills"; node core/render/still.mjs "$ICI" $t --size 1080x1920 --out "$ICI/out/stills" 2>&1 | grep -v '^\[' || true
          for x in $t; do cat "$ICI/out/stills/t_$x.jpg"; done | ffmpeg -v error -y -f image2pipe -c:v mjpeg -i - -vf "scale=270:-1,tile=6x$(( ($(echo $t | wc -w) + 5) / 6 ))" -frames:v 1 "$ICI/out/planche.jpg"; echo "→ $ICI/out/planche.jpg"; exit 0 ;;
  brouillon) node core/render/video.mjs "$ICI" --size 540x960 --fps 15 --workers 3 --out "$ICI/out/image.mp4" ;;
  master) node core/render/readcheck.mjs "$ICI" --size 1080x1920 || echo "! readcheck : allonger les textes signalés"
          node core/render/video.mjs "$ICI" --size 1080x1920 --fps "${2:-30}" --workers 3 --out "$ICI/out/image.mp4" ;;
esac
node core/render/events.mjs "$ICI" --size 1080x1920 >/dev/null; python3 "$SKILL/scripts/mixer.py" "$ICI/son.json" "$ICI/out/mix.wav"
ffmpeg -v error -y -i "$ICI/out/image.mp4" -i "$ICI/out/mix.wav" -map 0:v -map 1:a -vf scale=out_range=tv:out_color_matrix=bt709,format=yuv420p -color_range tv -colorspace bt709 -color_primaries bt709 -color_trc bt709 -c:v libx264 -profile:v high -crf 20 -maxrate 9M -bufsize 18M -pix_fmt yuv420p -c:a aac -b:a 192k -shortest -movflags +faststart "$ICI/out/film.mp4"; echo "→ $ICI/out/film.mp4"
[ "$1" != master ] || python3 "$SKILL/scripts/controle_video.py" "$ICI/out/film.mp4"
[ ! -f "$ICI/ref.mp4" ] || python3 "$SKILL/scripts/comparer.py" "$ICI/ref.mp4" "$ICI/out/film.mp4" "$ICI/voix_projet.wav" "$ICI/plans_projet.json" --sortie "$ICI/out/comparaison.jpg"
