#!/bin/sh
# AutoClip (github.com/zhouxiaoka/autoclip, client 19/12) as a studio tool: long video → 9:16 clips, in its "zero API key"
# mode: AutoClip downloads/transcribes locally (ingest), the agent reads the transcript and writes the plan, AutoClip renders
# it (render). No model key is needed or stored here. Procedure and rules: docs/autoclip.md.
#   sh tools/autoclip.sh <command> …     e.g.  sh tools/autoclip.sh ingest /abs/path/video.mp4 --name video-151
#   sh tools/autoclip.sh render <project_id> --plan plan.json --platform tiktok --no-subtitles
# First run installs it from GitHub into .tools/autoclip (shallow clone, its own Python ≥ 3.11 venv, faster-whisper): ~2 min.
# Projects and renders live in .tools/autoclip-data (ignored by git): copy what a video keeps into video/video-N/.
set -e
STUDIO=$(cd "$(dirname "$0")/.." && pwd -P); . "$STUDIO/tools/env.sh" >/dev/null
AC=${AUTOCLIP_HOME:-$STUDIO/.tools/autoclip}
if [ ! -x "$AC/.venv/bin/autoclip" ]; then
  echo "== AutoClip: installing from GitHub into $AC" >&2
  [ -d "$AC/.git" ] || GIT_LFS_SKIP_SMUDGE=1 git clone --quiet --depth 1 https://github.com/zhouxiaoka/autoclip "$AC"
  if command -v uv >/dev/null 2>&1; then
    uv venv -q --python 3.11 "$AC/.venv"; pipi() { uv pip install -q --python "$AC/.venv/bin/python" "$@"; }
  else
    PY=$(command -v python3.11 || command -v python3.12 || command -v python3.13 || command -v python3)   # needs ≥ 3.11
    "$PY" -m venv "$AC/.venv"; pipi() { "$AC/.venv/bin/python" -m pip install -q --disable-pip-version-check "$@"; }
  fi
  pipi -r "$AC/requirements.txt"; pipi --no-deps "$AC"; pipi faster-whisper   # faster-whisper: local transcription
  "$AC/.venv/bin/autoclip" --version >&2
fi
export AUTOCLIP_DATA_DIR=${AUTOCLIP_DATA_DIR:-$STUDIO/.tools/autoclip-data}
exec "$AC/.venv/bin/autoclip" "$@"
