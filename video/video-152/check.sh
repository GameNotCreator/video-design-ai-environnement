#!/bin/sh
set -eu
cd "$(dirname "$0")"
v=output/video-152_v1.mp4
ffprobe -loglevel error -show_entries stream=codec_name,width,height,r_frame_rate,avg_frame_rate,nb_frames,duration,channels:format=duration,size -of json "$v" >out/meta.json
cat out/meta.json
ffmpeg -loglevel error -y -ss 9.68 -i "$v" -frames:v 1 -q:v 2 output/video-152_v1_poster.jpg
ffmpeg -loglevel error -y -threads 2 -i "$v" -filter_threads 1 -vf "select='eq(n,2)+eq(n,134)+eq(n,277)+eq(n,410)+eq(n,558)+eq(n,598)+eq(n,740)+eq(n,871)+eq(n,987)+eq(n,1150)+eq(n,1324)+eq(n,1433)',scale=252:448:flags=lanczos,tile=4x3:padding=2:margin=2" -frames:v 1 -q:v 2 output/video-152_v1_sheet.jpg
ffmpeg -nostats -hide_banner -i "$v" -vn -af ebur128=peak=true -f null - 2>out/audio-check.log
tail -12 out/audio-check.log
ffmpeg -loglevel error -threads 2 -i "$v" -filter_threads 1 -an -vf scale=90:160,format=gray -f rawvideo - >out/check.gray
python - <<'PY'
import json, numpy as np
j=json.load(open('out/meta.json'))
v,a,s=j['streams']
assert v['width']==1080 and v['height']==1920
assert v['avg_frame_rate']=='60/1' and v['nb_frames']=='1434'
assert abs(float(v['duration'])-float(a['duration']))<.025
assert s['codec_name']=='mov_text'
x=np.fromfile('out/check.gray',np.uint8).reshape(-1,160,90)
d=np.abs(np.diff(x.astype('i2'),axis=0)).mean(axis=(1,2))
print('decoded frames',len(x),'black frames',(x.mean(axis=(1,2))<15).sum(),'identical adjacent frames',(d==0).sum(),'largest changes',np.argsort(-d)[:15],sorted(d,reverse=True)[:5])
assert len(x)==1434 and x.mean(axis=(1,2)).min()>15
PY
