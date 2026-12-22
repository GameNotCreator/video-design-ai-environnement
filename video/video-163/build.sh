#!/bin/sh
# usage: sh build.sh frames | draft | master | deliver <K>
set -e
HERE=$(cd "$(dirname "$0")" && pwd -P); N=$(basename "$HERE"); ID=${N#video-}
STUDIO=$(cd "$HERE/../.." && pwd -P); . "$STUDIO/tools/env.sh"
export UGC3_WORK="${UGC3_WORK:-$HERE/out/work}" UGC_COMP=ugc3
case "${1:-master}" in
  frames) mkdir -p "$UGC3_WORK/cut"; cp "$HERE/assets/footage.mp4" "$UGC3_WORK/cut/$ID.mp4"   # graded frames and cut-outs (once)
    "$LIB/.venv/bin/python" "$STUDIO/tools/ugc3/bake.py" "$ID" 4 ;;
  master) python3 "$STUDIO/tools/ugc3/cues.py" "$ID"
    (cd "$STUDIO/tools/remotion" && { [ -d node_modules ] || npm ci; } && node ugc-render.mjs video "$ID" "$HERE/out/video.mp4" 4)
    "$LIB/.venv/bin/python" "$STUDIO/tools/ugc_mix.py" "$HERE"
    cd "$LIB" && sh core/render/mux.sh "$HERE/out/video.mp4" "$HERE/out/mix.wav" "$HERE/out/master.mp4" 30 0 ;;
  deliver) sh "$STUDIO/tools/compress.sh" "$HERE/out/master.mp4" "$HERE/output/${N}_v${2:?version}.mp4" 20 ;;
esac
