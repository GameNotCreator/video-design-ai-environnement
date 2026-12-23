#!/bin/sh
# Shared build of video-180, 181 and 182 (three edits of one take).   sh tools/pop/build.sh frames | master <id> | deliver <id> <K>
#   frames: models (GitHub), cut-out, restored frames -> $POP_WORK/fr, linked as tools/remotion/public/work/pop (about 25 min on 4 cores, once)
set -e
STUDIO=$(cd "$(dirname "$0")/../.." && pwd -P); . "$STUDIO/tools/env.sh"; TAKE="$STUDIO/video/video-168/assets/take.mp4"
export WORK="${POP_WORK:-$STUDIO/.tools/pop-work}" UGC_COMP=pop; PY="$STUDIO/.tools/ve/bin/python"; ID=$2; V="$STUDIO/video/video-$ID"
case "$1" in
  frames) mkdir -p "$WORK" "$STUDIO/tools/remotion/public/work"; G=https://github.com
    [ -x "$PY" ] || { python3 -m venv "$STUDIO/.tools/ve"; "$PY" -m pip -q install onnx onnxruntime numpy opencv-python-headless; }
    [ -f "$WORK/rvm.onnx" ] || curl -sSLf -o "$WORK/rvm.onnx" $G/PeterL1n/RobustVideoMatting/releases/download/v1.0.0/rvm_resnet50_fp32.onnx
    [ -f "$WORK/esr.pth" ] || curl -sSLf -o "$WORK/esr.pth" $G/xinntao/Real-ESRGAN/releases/download/v0.2.5.0/realesr-general-x4v3.pth
    sed "s#^sd=U(#z=zipfile.ZipFile(S+'esr.pth');sd=U(#" "$STUDIO/video/video-168/tools/mkonnx.py" > "$WORK/mkonnx.py"; "$PY" "$WORK/mkonnx.py"
    "$PY" "$STUDIO/tools/pop/matte.py" "$WORK/rvm.onnx" "$TAKE" "$WORK/alpha.mkv"
    TH=2 "$PY" "$STUDIO/tools/pop/bake.py" "$WORK" "$TAKE" 0 640 & TH=2 "$PY" "$STUDIO/tools/pop/bake.py" "$WORK" "$TAKE" 640 1300; wait
    ln -sfn "$WORK/fr" "$STUDIO/tools/remotion/public/work/pop" ;;
  master) mkdir -p "$V/out" "$V/assets"; T=$(mktemp -d); "$LIB/.venv/bin/python" "$STUDIO/tools/pop/tl.py" "$TAKE" "$T"
    cp "$T/timeline.json" "$STUDIO/tools/remotion/src/pop/timeline.json"; cp "$T/$ID.wav" "$V/assets/voice.wav"; python3 "$STUDIO/tools/pop/cues.py" "$T/timeline.json" "$ID"
    [ -f "$V/out/video.mp4" ] && [ -n "$KEEP_PICTURE" ] || (cd "$STUDIO/tools/remotion" && { [ -d node_modules ] || npm ci; } && node ugc-render.mjs video "$ID" "$V/out/video.mp4" "${JOBS:-4}")
    "$LIB/.venv/bin/python" "$STUDIO/tools/ugc_mix.py" "$V"; cd "$LIB" && sh core/render/mux.sh "$V/out/video.mp4" "$V/out/mix.wav" "$V/out/master.mp4" 30 0 ;;
  deliver) sh "$STUDIO/tools/compress.sh" "$V/out/master.mp4" "$V/output/video-${ID}_v${3:?version}.mp4" 19 ;;
esac
