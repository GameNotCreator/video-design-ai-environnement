#!/bin/sh
# The shots drawn again from video-26's own scene code, into ../out/src/*.mp4 (used by frames.sh).
set -e
HERE=$(cd "$(dirname "$0")" && pwd -P); STUDIO=$(cd "$HERE/../../.." && pwd -P); . "$STUDIO/tools/env.sh"; mkdir -p "$HERE/../out/src"; cd "$LIB"
R() { node core/render/video.mjs "$HERE" --size "$2" --fps 30 --workers "$3" --q "$4" --out "$HERE/../out/src/$1.mp4" 2>&1 | grep -vE "GL Driver|software rendering"; }
R wire 540x960 1 'pass=wire&a=10.9&rate=.35&d=3' &
R flat 540x960 1 'pass=flat&a=11.3&rate=.35&d=2' &
wait
R lit 1080x1920 3 'pass=clean&a=11.7&rate=.35&d=1.9'
R intro 1080x1920 3 'pass=clean&a=0&rate=1&d=3.5'
