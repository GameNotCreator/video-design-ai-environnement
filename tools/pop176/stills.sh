#!/bin/sh
# usage: sh tools/pop176/stills.sh <id> <out.jpg> t1,t2,…   contact sheet of real frames (COLS, W); rebuilds the bundle when the sources changed
set -e; R=$(cd "$(dirname "$0")/../.." && pwd -P); D=$(mktemp -d); cd "$R/tools/remotion"; UGC_COMP=pop node ugc-render.mjs stills "$1" "$D" "$3" >/dev/null
N=$(ls "$D" | wc -l); C=${COLS:-7}; L=$(( (N + C - 1) / C )); ffmpeg -y -v error -framerate 1 -pattern_type glob -i "$D/*.jpg" -vf "scale=${W:-300}:-1,tile=${C}x${L}:padding=6:color=white" -frames:v 1 -q:v 3 "$2"; rm -r "$D"
