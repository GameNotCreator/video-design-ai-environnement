#!/bin/sh
# Source pictures for the page: JPEG sequences at 30 fps from the studio's own pixel films and from passes/ (out/src).
set -e
HERE=$(cd "$(dirname "$0")" && pwd -P); STUDIO=$(cd "$HERE/../.." && pwd -P); . "$STUDIO/tools/env.sh"; F=$HERE/out/frames; mkdir -p "$F"
x() { mkdir -p "$F/$1"; rm -f "$F/$1"/*.jpg; ffmpeg -v error -y -ss "$3" -t "$4" -i "$2" -vf "fps=30,scale=$5" -q:v 3 -start_number 0 "$F/$1/%04d.jpg"; }
o() { echo "$STUDIO/video/video-$1/output/video-$1_v$2.mp4"; }
[ "$1" = passes ] || { x mirror "$(o 26 1)" 3.2 12.5 1080:-2 &
x evo "$(o 7 1)" 4.2 7.5 540:-2 & x statue "$(o 15 1)" 5.8 7.5 540:-2 & x guard "$(o 10 1)" 7.6 7.5 540:-2 & wait
x train "$(o 24 1)" 9.2 7.5 540:-2 & x dog "$(o 20 1)" 5.6 7.5 540:-2 & x island "$(o 28 1)" 4.0 7.5 540:-2 & wait
x zoo "$(o 30 1)" 4.0 7.5 540:-2 & x comet "$(o 16 1)" 6.0 7.5 540:-2 & wait; }
for p in wire flat lit intro; do [ -f "$HERE/out/src/$p.mp4" ] && x $p "$HERE/out/src/$p.mp4" 0 10 iw:ih; done
for d in "$F"/*/; do echo "$(basename $d) $(ls $d | wc -l)"; done; du -sh "$F"
