#!/bin/sh
# usage: sh build.sh master [source.mp4] | deliver <K> | ad
# The client's raw file is not in the repo (public repo; the raw file shows contact names in the app switcher):
# assets/clean.mp4 is the finished cut and voice without any text; master without a source rebuilds the text on it.
set -e
HERE=$(cd "$(dirname "$0")" && pwd -P)
STUDIO=$(cd "$HERE/../.." && pwd -P); . "$STUDIO/tools/env.sh" >/dev/null
N=$(basename "$HERE"); mkdir -p "$HERE/out" "$HERE/output"
case "${1:-master}" in
  master)  node "$HERE/overlays.mjs"
           "$LIB/.venv/bin/python" "$HERE/film.py" "${2:-$HERE/assets/clean.mp4}"
           LEMO_COLOR=bt709 sh "$LIB/core/render/mux.sh" "$HERE/out/video.mp4" "$HERE/out/voice.wav" "$HERE/out/master.mp4" 30 0 ;;
  deliver) "$LIB/.venv/bin/python" "$HERE/titles.py" "${2:?version}" ;;   # one MP4 per hook title: v1a, v1b, v1c, v1d
  ad)      node "$HERE/overlays_ad.mjs" && python3 "$HERE/ad.py" ;;   # v3, Meta ads: needs pip install opencv-python-headless numpy
esac
