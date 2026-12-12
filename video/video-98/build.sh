#!/bin/sh
# video-98 « Qui frappe ? » — sh build.sh stills | master [fr|en] | deliver <K> [fr|en]
# 2D canvas only (no WebGL): fast without a GPU. The voice-over times everything, so each language has its own events and mix.
set -e
HERE=$(cd "$(dirname "$0")" && pwd -P)
STUDIO=$(cd "$HERE/../.." && pwd -P); . "$STUDIO/tools/env.sh"
L=${2:-fr}; [ "$1" = deliver ] && L=${3:-fr}; SUF=$([ "$L" = en ] && echo _en || true); Q=$([ "$L" = en ] && echo 'lang=en' || echo 'lang=fr')
FPS=${FPS:-30}
cd "$LIB"
case "${1:-master}" in
  stills) node core/render/still.mjs "$HERE" 0.3 2.0 4.3 6.4 7.6 10.0 12.4 14.6 16.5 18.6 20.0 21.6 23.6 25.0 26.4 28.6 --size 1080x1920 --q "$Q" --out "$HERE/stills" ;;
  master) node core/render/events.mjs "$HERE" --size 1080x1920 --q "$Q" --out "$HERE/events$SUF.json"
          node core/render/readcheck.mjs "$HERE" --size 1080x1920 --q "$Q"
          node core/render/video.mjs "$HERE" --size 1080x1920 --fps "$FPS" --workers 3 --q "$Q" --out "$HERE/out/video$SUF.mp4"
          "$LIB/.venv/bin/python" "$HERE/mix.py" "$L"
          sh core/render/mux.sh "$HERE/out/video$SUF.mp4" "$HERE/out/mix$SUF.wav" "$HERE/out/master$SUF.mp4" "$FPS" 0 ;;
  deliver) N=$(basename "$HERE"); sh "$STUDIO/tools/compress.sh" "$HERE/out/master$SUF.mp4" "$HERE/output/${N}_v${2:?version}$SUF.mp4" ;;
  *) echo "usage: sh build.sh stills | master [fr|en] | deliver <K> [fr|en]"; exit 2 ;;
esac
