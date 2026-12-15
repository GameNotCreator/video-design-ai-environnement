#!/bin/sh
# video-122 « Break the pattern » — sh build.sh stills | master | deliver <K>
# 2D canvas only (no WebGL): fast without a GPU. One version, in English, on the reference reel's own soundtrack.
set -e
HERE=$(cd "$(dirname "$0")" && pwd -P)
STUDIO=$(cd "$HERE/../.." && pwd -P); . "$STUDIO/tools/env.sh"
FPS=${FPS:-30}
cd "$LIB"
case "${1:-master}" in
  stills) node core/render/still.mjs "$HERE" 0.25 0.7 1.5 3.1 3.5 4.5 5.9 7.0 8.5 9.1 9.7 10.0 11.4 11.9 12.5 13.4 14.8 15.8 16.3 18.5 --size 1080x1920 --out "$HERE/stills" ;;
  master) node core/render/events.mjs "$HERE" --size 1080x1920 --out "$HERE/events.json"
          node core/render/readcheck.mjs "$HERE" --size 1080x1920
          node core/render/video.mjs "$HERE" --size 1080x1920 --fps "$FPS" --workers 3 --out "$HERE/out/video.mp4"
          "$LIB/.venv/bin/python" "$HERE/mix.py"
          sh core/render/mux.sh "$HERE/out/video.mp4" "$HERE/out/mix.wav" "$HERE/out/master.mp4" "$FPS" 0 ;;
  deliver) N=$(basename "$HERE"); sh "$STUDIO/tools/compress.sh" "$HERE/out/master.mp4" "$HERE/output/${N}_v${2:?version}.mp4" ;;
  *) echo "usage: sh build.sh stills | master | deliver <K>"; exit 2 ;;
esac
