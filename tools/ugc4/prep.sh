#!/bin/sh
# Everything the four edits share: models, cut-out, 1080x1920 frames, desk mask, chalkboard, gilded frames, popcorn.
# Source: video/video-172/assets/take.mp4 (client's clip, 720x1280). Output: tools/remotion/public/work/ugc4 (not in git).
set -e
R=$(cd "$(dirname "$0")/../.." && pwd -P); . "$R/tools/env.sh"; T="$R/tools/ugc4"; P="$R/tools/remotion/public"; W="$P/work/ugc4"; mkdir -p "$W/take" "$W/pop"; export WORK="$W"
[ -x "$R/.tools/ve/bin/python" ] || { python3.13 -m venv "$R/.tools/ve"; "$R/.tools/ve/bin/pip" -q install onnx onnxruntime numpy pillow opencv-python-headless scipy pymunk; }
PY="$R/.tools/ve/bin/python"; SRC="$R/video/video-172/assets/take.mp4"; G=https://github.com
[ -f "$W/rvm.onnx" ] || curl -sSLf -o "$W/rvm.onnx" $G/PeterL1n/RobustVideoMatting/releases/download/v1.0.0/rvm_resnet50_fp32.onnx
[ -f "$W/esr.pth" ] || curl -sSLf -o "$W/esr.pth" $G/xinntao/Real-ESRGAN/releases/download/v0.2.5.0/realesr-general-x4v3.pth
[ -f "$W/esr.onnx" ] || "$PY" "$T/mkonnx.py"
[ -f "$W/alpha.mkv" ] || "$PY" "$T/matte.py" "$W/rvm.onnx" "$SRC" "$W/alpha.mkv"
"$PY" "$T/plate.py" "$SRC" "$W/plate.png"
for i in 0 1 2 3; do "$PY" "$T/frames.py" "$SRC" "$W/alpha.mkv" "$W/esr.onnx" "$W/plate.png" "$W/take" $i/4 & done; wait
for i in 0 1 2 3; do "$PY" "$T/popcorn.py" "$P/ugc4/pop" "$W/pop" $i/4 & done; wait
# committed in public/ugc4, rebuilt only if missing: desk.png (desk.py), board.webp and chalk.png (board.py), g_*.webp and plaster.png (gilt.py)
