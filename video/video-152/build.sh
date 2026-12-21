#!/bin/sh
# Regenerate the single video locally with the dependencies listed in README.md.
set -eu
cd "$(dirname "$0")"
export PYTHONPATH="../../.tools/live:${PYTHONPATH:-}" OPENBLAS_NUM_THREADS=1
mkdir -p out/poses output stills
if [ ! -s out/voix/fr.json ] || [ ! -s out/voix/fr.wav ]; then
  ../../.tools/voix/venv/bin/python voice.py
fi
python mix.py fr
g++ -shared -fPIC -O3 -ffast-math -march=native stage.cpp -o out/stage.so
python sculpt.py
python rig.py
python animate.py
python play.py
sh check.sh
