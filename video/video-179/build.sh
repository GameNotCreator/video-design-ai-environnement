#!/bin/sh
# usage: sh build.sh frames | draft | master | deliver <K>
set -e
HERE=$(cd "$(dirname "$0")" && pwd -P); N=$(basename "$HERE"); ID=${N#video-}
STUDIO=$(cd "$HERE/../.." && pwd -P); . "$STUDIO/tools/env.sh"; PY="$LIB/.venv/bin/python"; TAKE="$STUDIO/video/video-176/assets/take.mp4"
case "${1:-master}" in
  frames) sh "$STUDIO/tools/pop176/frames.sh" "$TAKE" ;;   # frames of the take and cut-outs, once for the four edits
  draft|master) mkdir -p "$HERE/out"; "$PY" "$STUDIO/tools/pop176/timeline.py" "$TAKE" "$STUDIO/tools/pop176/words.json"; python3 "$STUDIO/tools/pop176/cues.py"
    (cd "$STUDIO/tools/remotion" && { [ -d node_modules ] || npm ci; } && UGC_COMP=pop node ugc-render.mjs video "$ID" "$HERE/out/video.mp4" 4)
    "$PY" "$STUDIO/tools/ugc_mix.py" "$HERE"
    cd "$LIB" && sh core/render/mux.sh "$HERE/out/video.mp4" "$HERE/out/mix.wav" "$HERE/out/master.mp4" 30 0 ;;
  deliver) sh "$STUDIO/tools/compress.sh" "$HERE/out/master.mp4" "$HERE/output/${N}_v${2:?version}.mp4" 20 ;;
esac
