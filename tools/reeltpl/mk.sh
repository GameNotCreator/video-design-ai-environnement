#!/bin/sh
# usage: sh tools/reeltpl/mk.sh N REEL_DIR — set up video/video-N for a format B film (after tools/new-video.sh):
# kit.js, index.html, build.sh, mix.py, fonts (Figtree, Crimson Pro), logo, App Store badge, the reel's audio and words.
set -e
STUDIO=$(cd "$(dirname "$0")/../.." && pwd -P); D=$STUDIO/video/video-$1; TPL=$STUDIO/tools/reeltpl; R=$2
mkdir -p "$D/assets" "$D/output" "$D/fonts"
cp "$TPL/kit.js" "$TPL/build.sh" "$TPL/mix.py" "$D/"; cp "$STUDIO/video/video-127/fonts/"* "$D/fonts/"
cp "$STUDIO/brand/welockin/app-store-badge.svg" "$STUDIO/video/video-127/assets/logo-mascot.png" "$D/assets/"
. "$STUDIO/tools/env.sh" >/dev/null 2>&1; ffmpeg -loglevel error -y -i "$R/ref.mp4" -vn -c:a copy "$D/assets/reel-audio.m4a"
[ -f "$R/asr.json" ] && cp "$R/asr.json" "$D/assets/words.json"
printf '<!doctype html>\n<html><head><meta charset="utf-8"><title>video-%s</title>\n<link rel="stylesheet" href="fonts/fonts.css">\n<style>html,body{margin:0;background:#000;overflow:hidden}canvas{display:block}</style>\n</head><body><canvas id="c"></canvas>\n<script type="module" src="main.js"></script></body></html>\n' "$1" > "$D/index.html"
echo "video-$1 ready: write main.js (import from ./kit.js, end with run({...})), script.md, TREATMENT.md, CREDITS"
