#!/usr/bin/env python3
"""One film per hook title (edit.json "titles"): out/video.mp4 + out/ov/title_X.png + the mastered voice → output/video-195_v<title key>.mp4
   python titles.py <K> [letters]     Same encoder settings as tools/compress.sh (crf 19); picture encoded once from out/video.mp4."""
import json, os, subprocess, sys
H = os.path.dirname(os.path.abspath(__file__)); E = json.load(open(f"{H}/edit.json")); K = sys.argv[1]; a, b = E["title"]
for k in [K + c for c in sys.argv[2]] if len(sys.argv) > 2 else [k for k in E["titles"] if k.startswith(K)]:
    out = f"{H}/output/{os.path.basename(H)}_v{k}.mp4"
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", f"{H}/out/video.mp4", "-i", f"{H}/out/ov/title_{k}.png", "-i", f"{H}/out/master.mp4", "-filter_complex",
        f"[0:v]scale=in_range=tv:in_color_matrix=bt709:out_range=pc,format=gbrp[v0];[1:v]format=gbrap[t];[v0][t]overlay=format=gbrp:enable='between(n,{a},{b - 1})',scale=in_range=pc:out_range=tv:out_color_matrix=bt709,format=yuv420p[v]",
        "-map", "[v]", "-map", "2:a", "-c:v", "libx264", "-preset", "slow", "-crf", "19", "-maxrate", "8M", "-bufsize", "16M", "-profile:v", "high", "-level:v", "4.2",
        "-color_range", "tv", "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709", "-c:a", "copy", "-movflags", "+faststart", out], check=True)
    print(os.path.basename(out), f"{os.path.getsize(out) / 1e6:.1f} MB", flush=True)
