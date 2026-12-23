# re-render of the cleaned versions
S=/tmp/claude-0/s/316158959075/scratchpad; for k in $*; do n=${k%_*}; l=${k#*_}; v=v4_$l; [ $k = 155_fr ] && v=v5_fr
 cd /home/user/video-design-ai-environnement/tools/remotion; UGC_COMP=dub UGC_BUNDLE=$S/bundleV5 node ugc-render.mjs video $n-$l ../../video/video-$n/out/video_$v.mp4 3 2>&1 | grep -E "frames in|^Error" | head -3
 bash $S/v3/fin.sh $n $v; echo "FIN $k"; done
