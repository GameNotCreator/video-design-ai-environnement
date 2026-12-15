#!/bin/sh
# video-126 « The end of scrolling » — sh build.sh stills | master | deliver <K>
# 2D canvas only (no WebGL): fast without a GPU. One version, in English: Kokoro voice (prep.py → data.json) over library track 7.
set -e
HERE=$(cd "$(dirname "$0")" && pwd -P)
STUDIO=$(cd "$HERE/../.." && pwd -P); . "$STUDIO/tools/env.sh"
FPS=${FPS:-30}
cd "$LIB"
case "${1:-master}" in
  stills) node core/render/still.mjs "$HERE" 0.5 2.6 5.0 8.0 11.0 14.0 16.5 18.6 22.0 27.0 30.3 32.0 34.2 35.5 39.2 40.8 43.0 46.0 50.0 52.7 55.5 --size 1080x1920 --out "$HERE/stills" ;;
  prep)   "$LIB/.venv/bin/python" "$HERE/prep.py" ;;
  master) "$LIB/.venv/bin/python" "$HERE/prep.py"
          node core/render/events.mjs "$HERE" --size 1080x1920 --out "$HERE/events.json"
          node core/render/readcheck.mjs "$HERE" --size 1080x1920
          node core/render/video.mjs "$HERE" --size 1080x1920 --fps "$FPS" --workers 3 --out "$HERE/out/video.mp4"
          "$LIB/.venv/bin/python" "$HERE/mix.py"
          sh core/render/mux.sh "$HERE/out/video.mp4" "$HERE/out/mix.wav" "$HERE/out/master.mp4" "$FPS" 0 ;;
  deliver) N=$(basename "$HERE"); sh "$STUDIO/tools/compress.sh" "$HERE/out/master.mp4" "$HERE/output/${N}_v${2:?version}.mp4" ;;
  *) echo "usage: sh build.sh stills | master | deliver <K>"; exit 2 ;;
esac
