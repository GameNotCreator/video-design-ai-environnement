#!/bin/sh
# Build the ChatGPT / Codex upload of this skill: docs/chatgpt/welockin-video-skill.zip
#   sh .claude/skills/welockin-video/scripts/package.sh [model episode, default video-67]
# The zip holds the skill plus fresh copies of what it reads in the repository, so it also works without the repo:
#   brand/ (facts.md, BRAND.md, ig-voice.md), examples/<episode>/ (script, treatment, story.js, scene.js, extra.js,
#   mix.py, description), rules/ (AGENTS.md, docs/strategie.md, the "Règles" of docs/performance-notes.md).
set -e
SKILL=$(cd "$(dirname "$0")/.." && pwd -P); STUDIO=$(cd "$SKILL/../../.." && pwd -P)
EP=${1:-video-67}; E="$STUDIO/video/$EP"; [ -d "$E" ] || { echo "no $E"; exit 2; }
TMP=$(mktemp -d); W="$TMP/welockin-video"; mkdir -p "$W"
cp -r "$SKILL/SKILL.md" "$SKILL/references" "$SKILL/scripts" "$W/"
mkdir -p "$W/brand" "$W/examples/$EP" "$W/rules"
cp "$STUDIO/brand/welockin/facts.md" "$STUDIO/brand/welockin/BRAND.md" "$STUDIO/brand/welockin/ig-voice.md" "$W/brand/"
for f in script.md TREATMENT.md CREDITS story.js scene.js extra.js mix.py; do [ -f "$E/$f" ] && cp "$E/$f" "$W/examples/$EP/"; done
cp "$E"/output/*_tiktok.md "$W/examples/$EP/" 2>/dev/null || true
cp "$STUDIO/AGENTS.md" "$W/rules/AGENTS.md"; for d in usine strategie meta-ads posting; do cp "$STUDIO/docs/$d.md" "$W/rules/$d.md"; done
awk '/^## Règles/{on=1} /^## Ce qu.il faudrait/{on=0} on' "$STUDIO/docs/performance-notes.md" > "$W/rules/regles-performance.md"
cat > "$W/README.md" <<EOF
# welockin-video (skill)

Built $(date -u +%Y-%m-%d) from the studio repository. Start with SKILL.md.
Without the repository, the files it points to are here: brand/ (facts, brand kit, voice), examples/$EP/ (a complete
episode: script, treatment, story.js, scene.js, extra.js, mix.py, description), rules/ (usine.md: the map and the
rules of the day, AGENTS.md, the client's requests, posting, Meta ads, the performance rules). Rendering needs the repository: see references/sans-le-depot.md.
EOF
mkdir -p "$STUDIO/docs/chatgpt"; OUT="$STUDIO/docs/chatgpt/welockin-video-skill.zip"; rm -f "$OUT"
(cd "$TMP" && python3 -c "import shutil; shutil.make_archive('$TMP/pkg', 'zip', '$TMP', 'welockin-video')") && mv "$TMP/pkg.zip" "$OUT"
rm -rf "$TMP"; echo "$OUT"
