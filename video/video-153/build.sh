#!/bin/sh
# usage: sh build.sh master | deliver <K>
set -e
HERE=$(cd "$(dirname "$0")" && pwd -P); N=$(basename "$HERE"); ID=${N#video-}
STUDIO=$(cd "$HERE/../.." && pwd -P); . "$STUDIO/tools/env.sh"
case "${1:-master}" in
  master)
    mkdir -p "$HERE/out" "$STUDIO/tools/remotion/public/work/ugc"
    cp "$HERE/assets/footage.mp4" "$STUDIO/tools/remotion/public/work/ugc/$ID.mp4"
    (cd "$STUDIO/tools/remotion" && { [ -d node_modules ] || npm ci; } && node ugc-render.mjs video "$ID" "$HERE/out/video.mp4" 4)
    "$LIB/.venv/bin/python" "$STUDIO/tools/ugc_mix.py" "$HERE"
    cd "$LIB" && sh core/render/mux.sh "$HERE/out/video.mp4" "$HERE/out/mix.wav" "$HERE/out/master.mp4" 30 0 ;;
  deliver) sh "$STUDIO/tools/compress.sh" "$HERE/out/master.mp4" "$HERE/output/${N}_v${2:?version}.mp4" ;;
esac
