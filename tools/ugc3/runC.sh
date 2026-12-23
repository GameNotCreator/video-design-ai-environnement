# runC.sh <lips log> <keys…>: lips checked, then look, light, picture, sound. "=key" = lips already checked
S=/tmp/claude-0/s/316158959075/scratchpad; . /home/user/video-design-ai-environnement/tools/env.sh; A=$1; shift
for k in $*; do c=1; case $k in =*) k=${k#=}; c=0;; esac; n=${k%_*}; l=${k#*_}; v=v4_$l; [ $k = 155_fr ] && v=v5_fr; cd $S/v3
 [ $c = 1 ] && { while ! grep -q "^done $n $l" $A 2>/dev/null; do sleep 3; done; .mp/bin/python lag.py $k 2>/dev/null; }
 .mp/bin/python mklook.py $n $l 2>/dev/null; OMP_NUM_THREADS=2 $LIB/.venv/bin/python -W ignore bake3.py $k 2>&1 | grep -E "^15|Error"
 cd /home/user/video-design-ai-environnement/tools/remotion; UGC_COMP=dub UGC_BUNDLE=$S/bundleV5 node ugc-render.mjs video $n-$l ../../video/video-$n/out/video_$v.mp4 4 2>&1 | grep -E "frames in|^Error" | head -3
 bash $S/v3/fin.sh $n $v; echo "FIN $k"; done; echo ALLC
