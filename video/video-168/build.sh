#!/bin/sh
# usage: sh build.sh prep | visuals | master | deliver <K>
#   prep: models (GitHub), cut-out, frames    visuals: Blender pictures    master: picture + sound    deliver: compressed MP4
set -e
HERE=$(cd "$(dirname "$0")" && pwd -P); STUDIO=$(cd "$HERE/../.." && pwd -P); . "$STUDIO/tools/env.sh"
export WORK="$HERE/out/work"; PY="$STUDIO/.tools/ve/bin/python"; mkdir -p "$WORK/bl" "$HERE/out/fr"; cd "$HERE"
[ -x "$PY" ] || { python3.13 -m venv "$STUDIO/.tools/ve"; "$PY" -m pip -q install onnx onnxruntime numpy pillow opencv-python-headless soundfile scipy bpy nibabel; }
case "${1:-master}" in
  prep) G=https://github.com
    [ -f "$WORK/rvm.onnx" ] || curl -sSLf -o "$WORK/rvm.onnx" $G/PeterL1n/RobustVideoMatting/releases/download/v1.0.0/rvm_resnet50_fp32.onnx
    [ -f "$WORK/esr.pth" ] || curl -sSLf -o "$WORK/esr.pth" $G/xinntao/Real-ESRGAN/releases/download/v0.2.5.0/realesr-general-x4v3.pth
    "$PY" tools/mkonnx.py; "$PY" tools/restore.py assets/take.mp4 assets/take_v2.mp4 "$WORK/take.mkv"
    "$PY" tools/matte.py "$WORK/rvm.onnx" "$WORK/take.mkv" "$WORK/alpha.mkv"
    "$PY" tools/frames.py "$WORK/take.mkv" "$WORK/alpha.mkv" "$WORK/esr.onnx" out/fr ;;
  visuals) [ -d "$WORK/nl" ] || { mkdir -p "$WORK/nl"; "$PY" -m pip download -q nilearn --no-deps -d "$WORK/nl"; (cd "$WORK/nl" && unzip -oq ./*.whl 'nilearn/datasets/data/*'); }
    for s in popbrain notif fez "desk night" "desk day" "desk laptop" "desk eve"; do set -- $s; "$PY" tools/blender/$1.py $2; done
    "$PY" tools/assets.py "$WORK/bl" ;;
  master) (cd "$LIB" && node core/render/video.mjs "$HERE" --size 1080x1920 --fps 30 --workers 4 --out "$HERE/out/video.mp4")
    "$PY" mix.py assets/take_v2.mp4; sh "$LIB/core/render/mux.sh" out/video.mp4 out/mix.wav out/master.mp4 30 0 ;;
  deliver) sh "$STUDIO/tools/compress.sh" out/master.mp4 "output/video-168_v${2:?version}.mp4" 18 ;;
esac
