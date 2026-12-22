#!/bin/sh
# ugc3 step 2: cut picture of every edit at 30 fps, motion-interpolated from the 24 fps clip (4 jobs in parallel).
# usage: UGC3_WORK=… sh tools/ugc3/cut.sh      in: raw/<clip>.mp4, timeline.json   out: UGC3_WORK/cut/<id>.mp4 (720x1280)
set -e
R=$(cd "$(dirname "$0")/../.." && pwd -P); W=$UGC3_WORK; mkdir -p "$W/cut/s"
python3 - "$R/tools/remotion/src/ugc3/timeline.json" <<'P' | xargs -P 4 -L 1 sh -c 'f="$UGC3_WORK/cut/s/$0_$1.mp4"; [ -s "$f" ] || { ffmpeg -y -v error -threads 1 -ss "$3" -t "$4" -i "$UGC3_WORK/raw/$2.mp4" -an -vf "setpts=(PTS-STARTPTS)/$5,minterpolate=fps=30:mi_mode=mci:mc_mode=aobmc:me_mode=bidir:vsbmc=1:scd=none,tpad=stop_mode=clone:stop_duration=0.3" -frames:v "$6" -c:v libx264 -crf 9 -preset veryfast -threads 1 "$f.part.mp4" && mv "$f.part.mp4" "$f"; }'
import json,sys
for n,d in json.load(open(sys.argv[1])).items():
    for i,(name,t0,t1,a,b) in enumerate(d['segs']): print(n,f'{i:02d}',d['clip'],a,round(b-a+.12,3),d['sp'],round((t1-t0)*30))
P
for n in 160 161 162 163 164 165 166; do ls "$W/cut/s/${n}"_*.mp4 | sed "s/.*/file '&'/" > "$W/cut/$n.txt"; ffmpeg -y -v error -f concat -safe 0 -i "$W/cut/$n.txt" -c:v libx264 -crf 9 -preset veryfast -r 30 "$W/cut/$n.mp4"; echo "$n $(ffprobe -v error -count_packets -show_entries stream=nb_read_packets -of csv=p=0 "$W/cut/$n.mp4")"; done
