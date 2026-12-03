#!/bin/sh
# video-75 — one command per step:  sh build.sh stills | draft | master | deliver <K>
# Without a GPU (cloud VM, SwiftShader) the master renders at 30 fps without supersampling (?ss=1): ~4 s per frame.
# With a GPU: FPS=60 SS=2 sh build.sh master
set -e
HERE=$(cd "$(dirname "$0")" && pwd -P)
STUDIO=$(cd "$HERE/../.." && pwd -P); . "$STUDIO/tools/env.sh"
FPS=${FPS:-30}; SS=${SS:-1}
cd "$LIB"
case "${1:-master}" in
  stills) node core/render/still.mjs "$HERE" ${STILLS:-0.0 1.5 2.4 4.0 5.0 6.8 7.45 7.9 9.2 11.8 12.9 14.6} --size 1080x1920 --q ss=$SS --out "$HERE/stills" ;;
  draft)  node core/render/video.mjs "$HERE" --size 540x960 --fps 30 --q ss=1 --out "$HERE/out/draft.mp4" ;;
  master) node core/render/events.mjs "$HERE" --size 1080x1920
          node core/render/readcheck.mjs "$HERE" --size 1080x1920
          node core/render/video.mjs "$HERE" --size 1080x1920 --fps "$FPS" --workers 3 --q ss=$SS --out "$HERE/out/video.mp4"
          "$LIB/.venv/bin/python" "$HERE/mix.py"
          sh core/render/mux.sh "$HERE/out/video.mp4" "$HERE/out/mix.wav" "$HERE/out/master.mp4" "$FPS" 0 ;;
  deliver) N=$(basename "$HERE"); sh "$STUDIO/tools/compress.sh" "$HERE/out/master.mp4" "$HERE/output/${N}_v${2:?version}.mp4" ;;
  *) echo "usage: sh build.sh stills | draft | master | deliver <K>"; exit 2 ;;
esac
