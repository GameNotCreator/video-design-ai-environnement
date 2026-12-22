#!/bin/sh
# usage: sh build.sh prep | pictures | master | deliver <K>
#   prep: timeline, cut-out and restored frames   pictures: illustrations (once)   master: picture + sound   deliver: compressed MP4
set -e
HERE=$(cd "$(dirname "$0")" && pwd -P); STUDIO=$(cd "$HERE/../.." && pwd -P); . "$STUDIO/tools/env.sh"; cd "$HERE"
W="$HERE/out/work"; PY="$STUDIO/.tools/ve183/bin/python"; mkdir -p "$W" out/fr
[ -x "$PY" ] || { python3 -m venv "$STUDIO/.tools/ve183"; "$PY" -m pip -q install numpy scipy soundfile opencv-python-headless onnx onnxruntime openvino pillow; }
case "${1:-master}" in
  prep) G=https://github.com; "$PY" tools/edl.py
    [ -f "$W/rvm.onnx" ] || curl -sSLf -o "$W/rvm.onnx" $G/PeterL1n/RobustVideoMatting/releases/download/v1.0.0/rvm_resnet50_fp32.onnx
    [ -f "$W/esr.pth" ] || curl -sSLf -o "$W/esr.pth" $G/xinntao/Real-ESRGAN/releases/download/v0.2.5.0/realesr-general-x4v3.pth
    WORK="$W" "$PY" tools/mkonnx.py; "$PY" tools/frames.py "$W/rvm.onnx" "$W/esr.onnx" ;;
  pictures) echo "tools/pictures.py <RealVisXL_V5.0_Lightning> <out dir> (torch, diffusers), then tools/assets.py <out dir> and tools/hands.py <P16 png> out/work/esr.onnx" ;;
  master) (cd "$LIB" && node core/render/video.mjs "$HERE" --size 1080x1920 --fps 30 --workers 4 --out "$HERE/out/video.mp4")
    "$PY" mix.py; sh "$LIB/core/render/mux.sh" out/video.mp4 out/mix.wav out/master.mp4 30 0 ;;
  deliver) sh "$STUDIO/tools/compress.sh" out/master.mp4 "output/video-183_v${2:?version}.mp4" ;;
esac
