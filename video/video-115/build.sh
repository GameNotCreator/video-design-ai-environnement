#!/bin/sh
# video-115 « La balle qui revient » — sh build.sh stills | master | deliver <K>
# 2D canvas only (no WebGL): fast without a GPU. One version, in English, on the reference reel's own soundtrack.
set -e
HERE=$(cd "$(dirname "$0")" && pwd -P)
STUDIO=$(cd "$HERE/../.." && pwd -P); . "$STUDIO/tools/env.sh"
FPS=${FPS:-30}
cd "$LIB"
case "${1:-master}" in
  stills) node core/render/still.mjs "$HERE" 0.05 0.3 1.0 1.8 2.8 3.5 4.2 5.5 6.5 7.4 8.2 10.5 11.6 12.0 12.5 15.0 15.7 18.0 --size 1080x1920 --out "$HERE/stills" ;;
  master) node core/render/events.mjs "$HERE" --size 1080x1920 --out "$HERE/events.json"
          node core/render/readcheck.mjs "$HERE" --size 1080x1920
          node core/render/video.mjs "$HERE" --size 1080x1920 --fps "$FPS" --workers 3 --out "$HERE/out/video.mp4"
          "$LIB/.venv/bin/python" "$HERE/mix.py"
          sh core/render/mux.sh "$HERE/out/video.mp4" "$HERE/out/mix.wav" "$HERE/out/master.mp4" "$FPS" 0 ;;
  deliver) N=$(basename "$HERE"); sh "$STUDIO/tools/compress.sh" "$HERE/out/master.mp4" "$HERE/output/${N}_v${2:?version}.mp4" ;;
  *) echo "usage: sh build.sh stills | master | deliver <K>"; exit 2 ;;
esac
