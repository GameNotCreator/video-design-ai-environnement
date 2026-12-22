#!/bin/sh
# usage: sh build.sh deliver <K>   (picture first: tools/mix4/README.md)
set -e
HERE=$(cd "$(dirname "$0")" && pwd -P); STUDIO=$(cd "$HERE/../.." && pwd -P); . "$STUDIO/tools/env.sh"; K=${2:?version}; F="$HERE/output/video-186_v$K.mp4"
"$LIB/.venv/bin/python" "$STUDIO/tools/ugc_mix.py" "$HERE" sound.json
( cd "$LIB"; sh core/render/mux.sh "$HERE/out/video.mp4" "$HERE/out/mix.wav" "$HERE/out/master.mp4" 30 0 )
sh "$STUDIO/tools/compress.sh" "$HERE/out/master.mp4" "$F"
D=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$F")
ffmpeg -y -loglevel error -i "$F" -vf "fps=24/$D,scale=270:-2,tile=8x3:padding=4:color=white" -frames:v 1 -update 1 -q:v 3 "$HERE/output/video-186_v${K}_sheet.jpg"
ffmpeg -y -loglevel error -ss 0.13 -i "$F" -frames:v 1 -update 1 -q:v 3 "$HERE/output/video-186_v${K}_poster.jpg"
