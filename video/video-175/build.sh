#!/bin/sh
# usage: sh build.sh frames | master | deliver <K>        frames: shared by video-172 to 175, once (about 25 min on 4 cores)
set -e
HERE=$(cd "$(dirname "$0")" && pwd -P); N=$(basename "$HERE"); ID=${N#video-}
STUDIO=$(cd "$HERE/../.." && pwd -P); . "$STUDIO/tools/env.sh"; PY="$STUDIO/.tools/ve/bin/python"
case "${1:-master}" in
  frames) sh "$STUDIO/tools/ugc4/prep.sh" ;;
  master) python3 "$STUDIO/tools/ugc4/cues.py" "$ID"
    (cd "$STUDIO/tools/remotion" && { [ -d node_modules ] || npm ci; } && UGC_COMP=ugc4 node ugc-render.mjs video "$ID" "$HERE/out/video.mp4" 4)
    "$LIB/.venv/bin/python" "$STUDIO/tools/ugc_mix.py" "$HERE"
    cd "$LIB" && sh core/render/mux.sh "$HERE/out/video.mp4" "$HERE/out/mix.wav" "$HERE/out/master.mp4" 30 0 ;;
  deliver) sh "$STUDIO/tools/compress.sh" "$HERE/out/master.mp4" "$HERE/output/${N}_v${2:?version}.mp4" 19 ;;
esac
