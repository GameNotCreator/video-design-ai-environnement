#!/usr/bin/env python3
"""Final gate for a WeLockIn video folder: nothing ships unless this ends on PASS.

    . tools/env.sh && python3 .claude/skills/welockin-video/scripts/preflight.py video/video-N [K]

Checks (K = latest version in output/ when omitted):
  files      CLAIM, script.md, TREATMENT.md, CREDITS, story.js, scene.js, mix.py, build.sh, poster, sheet
  video      output/video-N_vK.mp4 (FR) and _en.mp4 (EN): 1080x1920, 18-30 s, < 30 MB, audio, -14 LUFS +-1.5,
             true peak <= -1 dBTP
  story.js   DUR, the written hook (CAPTION) <= 8 words, the end question, French and English texts
  caption    video-N_vK_tiktok.md: FR and EN captions, 3-5 hashtags each, welock.in, <= 2200 chars,
             no em dash, no "AI" words
  words      nothing forbidden on screen or in a caption (library or reference-game names, competitors)
FAIL = must fix before shipping; WARN = look at it and say why it is fine.
"""
import json
import os
import re
import shutil
import subprocess
import sys

FORBIDDEN = r"lemo ?lab|opus 5\.5|hd-2d|octopath|square enix|\bopal\b|brainrot"
SLOP = ["leverage", "streamline", "unlock", "game-changer", "game changer", "level up", "booster", "optimiser",
        "follow for more", "dans un monde où", "delve", "elevate", "seamless", "révolutionn"]
results = []


def say(level, what, detail=""):
    results.append(level)
    print(f"  {level:<4}  {what}" + (f"  ({detail})" if detail else ""))


def tool(name):
    here = os.path.dirname(os.path.abspath(__file__))
    for p in [shutil.which(name), os.path.join(here, "../../../../.tools/bin", name)]:
        if p and os.path.exists(p):
            return p
    sys.exit(f"{name} not found: run `. tools/env.sh` first")


def probe(path):
    out = subprocess.run([tool("ffprobe"), "-v", "error", "-show_entries", "stream=codec_type,width,height:format=duration",
                          "-of", "json", path], capture_output=True, text=True, check=True).stdout
    return json.loads(out)


def loudness(path):
    err = subprocess.run([tool("ffmpeg"), "-hide_banner", "-nostats", "-i", path, "-af", "ebur128=peak=true", "-f", "null", "-"],
                         capture_output=True, text=True).stderr
    tail = err[err.rfind("Summary:"):]
    i = re.search(r"I:\s+(-?[\d.]+) LUFS", tail)
    p = re.search(r"Peak:\s+(-?[\d.]+|-inf) dBFS", tail)
    return (float(i.group(1)) if i else None), (float(p.group(1)) if p and p.group(1) != "-inf" else None)


def check_video(path, label):
    if not os.path.exists(path):
        say("FAIL", f"{label}: {os.path.basename(path)} missing")
        return
    info = probe(path)
    v = next((s for s in info["streams"] if s["codec_type"] == "video"), None)
    a = any(s["codec_type"] == "audio" for s in info["streams"])
    dur = float(info["format"]["duration"])
    mb = os.path.getsize(path) / 1e6
    size_ok = v and v.get("width") == 1080 and v.get("height") == 1920
    say("PASS" if size_ok else "FAIL", f"{label}: {v.get('width')}x{v.get('height')}" if v else f"{label}: no video stream")
    say("PASS" if 18 <= dur <= 30 else "FAIL", f"{label}: {dur:.1f} s", "want 18-30 s, ideally 23-25")
    say("PASS" if mb < 30 else "FAIL", f"{label}: {mb:.1f} MB", "want < 30 MB")
    if not a:
        say("FAIL", f"{label}: no audio stream")
        return
    lufs, peak = loudness(path)
    if lufs is None:
        say("WARN", f"{label}: loudness not measured")
    else:
        say("PASS" if abs(lufs + 14) <= 1.5 else "FAIL", f"{label}: {lufs:.1f} LUFS", "want -14 +-1.5")
    if peak is not None:
        say("PASS" if peak <= -1.0 else "FAIL", f"{label}: true peak {peak:.1f} dBTP", "want <= -1")


def section(md, title):
    m = re.search(rf"^## {re.escape(title)}[^\n]*\n(.*?)(?=^## |\Z)", md, re.S | re.M)
    return m.group(1) if m else None


def check_caption(path):
    if not os.path.exists(path):
        say("FAIL", f"{os.path.basename(path)} missing")
        return
    md = open(path, encoding="utf-8").read()
    for title, lang in [("Caption (FR", "FR"), ("Caption (EN", "EN")]:
        body = section(md, title)
        if body is None:
            say("FAIL" if lang == "FR" else "WARN", f"caption {lang}: section « ## {title}… » missing")
            continue
        text = re.sub(r"^Characters:.*$", "", body, flags=re.M).strip()
        tags = re.findall(r"(?<!\w)#\w+", text)
        say("PASS" if 3 <= len(tags) <= 5 else "FAIL", f"caption {lang}: {len(tags)} hashtags", "want 3-5")
        say("PASS" if "welock.in" in text else "FAIL", f"caption {lang}: welock.in mentioned")
        say("PASS" if len(text) <= 2200 else "FAIL", f"caption {lang}: {len(text)} characters", "max 2200")
        say("PASS" if "—" not in text else "FAIL", f"caption {lang}: no em dash")
        hits = [w for w in SLOP if w in text.lower()]
        say("PASS" if not hits else "FAIL", f"caption {lang}: no AI words", ", ".join(hits))
        if re.search(r"\bandroid\b", text, re.I):
            say("FAIL", f"caption {lang}: Android mentioned (not available: facts.md)")
    say("PASS" if "Haut ou bas ? Un seul mot." in md else "WARN", "first comment « Haut ou bas ? Un seul mot. » noted")


def check_story(path):
    if not os.path.exists(path):
        say("FAIL", "story.js missing")
        return
    js = open(path, encoding="utf-8").read()
    m = re.search(r"export const DUR\s*=\s*([\d.]+)", js)
    dur = float(m.group(1)) if m else None
    say("PASS" if dur and 20 <= dur <= 26 else "WARN", f"story.js: DUR = {dur}", "series: 23-25 s")
    cap = re.search(r"CAPTION\s*=\s*EN\s*\?\s*'((?:[^'\\]|\\.)*)'\s*:\s*'((?:[^'\\]|\\.)*)'", js)
    if cap:
        for lang, txt in [("EN", cap.group(1)), ("FR", cap.group(2))]:
            txt = txt.replace("\\'", "'")
            n = len([w for w in txt.split() if re.search(r"\w", w)])
            say("PASS" if n <= 8 else "WARN", f"story.js: hook {lang} « {txt} » = {n} words", "want <= 8, read in <= 3 s")
    else:
        say("WARN", "story.js: CAPTION with FR and EN not found")
    say("PASS" if re.search(r"Haut ou bas", js) and re.search(r"Top or bottom", js) else "WARN",
        "story.js: « Haut ou bas ? » / « Top or bottom? » at the end")
    say("PASS" if "lang') === 'en'" in js or 'lang") === "en"' in js else "FAIL", "story.js: English version through ?lang=en")


def main():
    if len(sys.argv) < 2:
        sys.exit(__doc__)
    d = os.path.abspath(sys.argv[1].rstrip("/"))
    n = os.path.basename(d)
    out = os.path.join(d, "output")
    ks = sorted({int(m.group(1)) for f in os.listdir(out) if (m := re.match(rf"{n}_v(\d+)\.mp4$", f))}) if os.path.isdir(out) else []
    k = int(sys.argv[2]) if len(sys.argv) > 2 else (ks[-1] if ks else 1)
    print(f"preflight {n} v{k}")

    for f in ["CLAIM", "script.md", "TREATMENT.md", "CREDITS", "story.js", "scene.js", "mix.py", "build.sh"]:
        say("PASS" if os.path.exists(os.path.join(d, f)) else "FAIL", f"file {f}")
    for f, lvl in [(f"{n}_v{k}_poster.jpg", "FAIL"), (f"{n}_v{k}_sheet.jpg", "WARN")]:
        say("PASS" if os.path.exists(os.path.join(out, f)) else lvl, f"output/{f}")

    check_video(os.path.join(out, f"{n}_v{k}.mp4"), "FR")
    check_video(os.path.join(out, f"{n}_v{k}_en.mp4"), "EN")
    check_story(os.path.join(d, "story.js"))
    check_caption(os.path.join(out, f"{n}_v{k}_tiktok.md"))

    bad = []
    for f in ["story.js", "extra.js", f"output/{n}_v{k}_tiktok.md"]:
        p = os.path.join(d, f)
        if os.path.exists(p):
            for i, line in enumerate(open(p, encoding="utf-8"), 1):
                if not line.lstrip().startswith("//") and re.search(FORBIDDEN, line, re.I):
                    bad.append(f"{f}:{i}")
    say("PASS" if not bad else "FAIL", "no forbidden word on screen or in captions", ", ".join(bad))

    fails, warns = results.count("FAIL"), results.count("WARN")
    print(f"\n{'PASS' if not fails else 'FAIL'}: {fails} fail, {warns} warn, {results.count('PASS')} pass")
    return 1 if fails else 0


if __name__ == "__main__":
    sys.exit(main())
