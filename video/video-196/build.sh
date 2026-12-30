#!/bin/sh
# usage: sh build.sh frames | stills "<t …>" | check | sound | remix | draft | master | deliver <K>
set -e
HERE=$(cd "$(dirname "$0")" && pwd -P); STUDIO=$(cd "$HERE/../.." && pwd -P); . "$STUDIO/tools/env.sh"; S1="--size 1080x1920"; cd "$LIB"
sound() { mkdir -p "$HERE/out"; node core/render/events.mjs "$HERE" $S1; node -e "import('$HERE/timeline.js').then(m => require('fs').writeFileSync('$HERE/out/vo.json', JSON.stringify(m.VO)))"; "$LIB/.venv/bin/python" "$HERE/mix.py"; }
case "${1:-master}" in
  frames) sh "$HERE/passes/render.sh"; sh "$HERE/frames.sh" ;;
  stills) node core/render/still.mjs "$HERE" $2 $S1 ;;
  check)  node core/render/readcheck.mjs "$HERE" $S1 ;;
  sound)  sound ;;
  draft)  node core/render/video.mjs "$HERE" --size 540x960 --fps 30 --workers 3 --out "$HERE/out/draft.mp4" ;;
  remix)  sound; LEMO_COLOR=bt709 sh core/render/mux.sh "$HERE/out/video.mp4" "$HERE/out/mix.wav" "$HERE/out/master.mp4" 30 0 ;;
  master) sound; node core/render/video.mjs "$HERE" $S1 --fps 30 --workers 3 --out "$HERE/out/video.mp4"
          LEMO_COLOR=bt709 sh core/render/mux.sh "$HERE/out/video.mp4" "$HERE/out/mix.wav" "$HERE/out/master.mp4" 30 0 ;;
  deliver) N=$(basename "$HERE"); sh "$STUDIO/tools/compress.sh" "$HERE/out/master.mp4" "$HERE/output/${N}_v${2:?version}.mp4" ;;
esac
