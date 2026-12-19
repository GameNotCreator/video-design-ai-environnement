#!/bin/sh
# video-150 v2: the reel's own footage cut to the kept segments, then the canvas render from the end of them on
# (out/tail.mp4, frame 768 = 25.6 s) → out/video.mp4, picture only (mix.py lays the reel's soundtrack with the same cuts).
# KEEP = reel frames [a, b) at 30 fps: the same list as KEEP in main.js.
# HIDE: the reel's first 2 frames are its cover card, which names the man and his company: never shown. Frame 2 is held in
# their place (0.07 s), so the picture keeps its length and stays in sync with the voice.
# Colour: the reel is yuv420p tv/bt709; video.mjs writes yuvj420p pc/bt470bg, which mux.sh expects. The reel is converted
# to that, the same way as assets/last.jpg (the held last frame), so the cut from the reel to the held frame doesn't show.
set -e
HERE=$(cd "$(dirname "$0")" && pwd -P)
STUDIO=$(cd "$HERE/../.." && pwd -P); . "$STUDIO/tools/env.sh" >/dev/null
KEEP="0:132 222:354 424:480 548:818 1004:1136 1315:1361"; HIDE=2
CONV="scale=in_range=tv:in_color_matrix=bt709:out_range=pc:out_color_matrix=bt601,format=yuvj420p,setsar=1"
FG=""; L=""; i=0; n=0
for k in $KEEP; do
  a=${k%:*}; b=${k#*:}; PAD=""
  if [ "$a" -eq 0 ]; then a=$HIDE; PAD=",tpad=start=$HIDE:start_mode=clone"; n=$((n + HIDE)); fi
  FG="$FG[0:v]trim=start_frame=$a:end_frame=$b,setpts=PTS-STARTPTS$PAD,$CONV[s$i];"; L="$L[s$i]"; n=$((n + b - a)); i=$((i + 1))
done
FG="$FG${L}concat=n=$i:v=1:a=0[real];[1:v]trim=start_frame=$n,setpts=PTS-STARTPTS,format=yuvj420p,setsar=1[tail];[real][tail]concat=n=2:v=1:a=0[v]"
ffmpeg -y -v error -i "$HERE/assets/reel.mp4" -i "$HERE/out/tail.mp4" -filter_complex "$FG" -map "[v]" -r 30 \
  -c:v libx264 -preset medium -crf 14 -pix_fmt yuvj420p -color_range pc -colorspace bt470bg "$HERE/out/video.mp4"
echo "assemble: $n reel frames (the first $HIDE: frame $HIDE held) + tail → out/video.mp4"
