#!/bin/sh
# usage: sh build_v2.sh master | deliver <K>     (v2 edit: relit cut-out, new voice, new sets)
set -e
HERE=$(cd "$(dirname "$0")" && pwd -P); N=$(basename "$HERE"); ID=${N#video-}
STUDIO=$(cd "$HERE/../.." && pwd -P); . "$STUDIO/tools/env.sh"
case "${1:-master}" in
  master)
    "$LIB/.venv/bin/python" "$STUDIO/tools/ugc2/bake.py" "$ID"
    (cd "$STUDIO/tools/remotion" && { [ -d node_modules ] || npm ci; } && UGC_COMP=ugc2 node ugc-render.mjs video "$ID" "$HERE/out/video_v2.mp4" 4)
    "$LIB/.venv/bin/python" "$STUDIO/tools/ugc_mix.py" "$HERE" sound_v2.json
    cd "$LIB" && sh core/render/mux.sh "$HERE/out/video_v2.mp4" "$HERE/out/mix_v2.wav" "$HERE/out/master_v2.mp4" 30 0 ;;
  deliver) sh "$STUDIO/tools/compress.sh" "$HERE/out/master_v2.mp4" "$HERE/output/${N}_v${2:?version}.mp4" ;;
esac
