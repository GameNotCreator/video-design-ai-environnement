#!/bin/sh
# video-125 « Start at 11:15 » — sh build.sh stills | master | deliver <K>
# 2D canvas only (no WebGL): fast without a GPU. One version, in English, on the reference reel's own soundtrack.
set -e
HERE=$(cd "$(dirname "$0")" && pwd -P)
STUDIO=$(cd "$HERE/../.." && pwd -P); . "$STUDIO/tools/env.sh"
FPS=${FPS:-30}
cd "$LIB"
case "${1:-master}" in
  stills) node core/render/still.mjs "$HERE" 1.14 3.04 4.50 5.52 6.71 8.52 10.75 13.02 14.35 15.20 16.39 17.77 19.02 20.12 21.90 23.84 24.96 27.28 29.56 30.55 31.46 32.88 34.77 36.16 37.11 38.98 40.69 41.34 42.03 43.08 44.37 45.30 46.52 47.83 49.12 51.36 53.53 53.6 55.5 --size 1080x1920 --out "$HERE/stills" ;;
  master) node core/render/events.mjs "$HERE" --size 1080x1920 --out "$HERE/events.json"
          node core/render/readcheck.mjs "$HERE" --size 1080x1920
          node core/render/video.mjs "$HERE" --size 1080x1920 --fps "$FPS" --workers 3 --out "$HERE/out/video.mp4"
          "$LIB/.venv/bin/python" "$HERE/mix.py"
          sh core/render/mux.sh "$HERE/out/video.mp4" "$HERE/out/mix.wav" "$HERE/out/master.mp4" "$FPS" 0 ;;
  deliver) N=$(basename "$HERE"); sh "$STUDIO/tools/compress.sh" "$HERE/out/master.mp4" "$HERE/output/${N}_v${2:?version}.mp4" ;;
  *) echo "usage: sh build.sh stills | master | deliver <K>"; exit 2 ;;
esac
