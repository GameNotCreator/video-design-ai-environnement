#!/bin/sh
# usage: sh tools/pop176/frames.sh <take.mp4>   frames of the take, cut-outs of the speaker, meme crops (about 15 min without a GPU)
# needs opencv and onnxruntime in the library's Python, and .tools/rvm_resnet50.onnx (Robust Video Matting, downloaded here)
set -e; R=$(cd "$(dirname "$0")/../.." && pwd -P); . "$R/tools/env.sh"; PY="$LIB/.venv/bin/python"; A="$R/.tools/pop176-alpha"; M="$R/.tools/rvm_resnet50.onnx"; mkdir -p "$A"
[ -s "$M" ] || curl -sSL -o "$M" https://github.com/PeterL1n/RobustVideoMatting/releases/download/v1.0.0/rvm_resnet50_fp32.onnx
"$PY" "$R/tools/pop176/matte.py" "$M" "$1" "$A" 0 688 & "$PY" "$R/tools/pop176/matte.py" "$M" "$1" "$A" 689 1366 & wait
"$PY" "$R/tools/pop176/bake.py" "$1" "$A" 4
