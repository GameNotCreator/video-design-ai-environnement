#!/bin/sh
# video-117 « Finals week » — sh build.sh stills | master | deliver <K>
# 2D canvas only (no WebGL): fast without a GPU. One version, in English, on the reference reel's own soundtrack.
set -e
HERE=$(cd "$(dirname "$0")" && pwd -P)
STUDIO=$(cd "$HERE/../.." && pwd -P); . "$STUDIO/tools/env.sh"
FPS=${FPS:-30}
cd "$LIB"
case "${1:-master}" in
  stills) node core/render/still.mjs "$HERE" 1.22 3.20 4.88 6.73 8.52 9.92 10.78 11.52 12.30 13.97 16.72 19.07 20.83 22.45 23.93 25.07 25.78 26.43 27.43 28.58 30.62 32.63 33.58 34.43 35.08 35.70 36.93 38.95 40.78 41.77 42.85 44.02 44.68 45.33 45.98 46.65 48.12 49.70 50.63 51.47 52.42 53.48 54.72 55.72 56.63 57.92 59.27 60.62 61.63 62.38 63.02 63.83 65.30 66.72 67.60 68.30 69.53 71.37 72.87 74.13 75.68 77.45 78.78 79.77 80.83 81.80 82.87 82.9 85.5 --size 1080x1920 --out "$HERE/stills" ;;
  master) node core/render/events.mjs "$HERE" --size 1080x1920 --out "$HERE/events.json"
          node core/render/readcheck.mjs "$HERE" --size 1080x1920
          node core/render/video.mjs "$HERE" --size 1080x1920 --fps "$FPS" --workers 3 --out "$HERE/out/video.mp4"
          "$LIB/.venv/bin/python" "$HERE/mix.py"
          sh core/render/mux.sh "$HERE/out/video.mp4" "$HERE/out/mix.wav" "$HERE/out/master.mp4" "$FPS" 0 ;;
  deliver) N=$(basename "$HERE"); sh "$STUDIO/tools/compress.sh" "$HERE/out/master.mp4" "$HERE/output/${N}_v${2:?version}.mp4" ;;
  *) echo "usage: sh build.sh stills | master | deliver <K>"; exit 2 ;;
esac
