#!/bin/sh
# One-command bootstrap for this studio (Claude Code and Codex alike). Idempotent: run it at the start of any session.
#   sh tools/setup.sh            library + core/voice/music packages + ffmpeg 7+ shim, then writes tools/.env.local.sh
# Afterwards, in every shell that runs a render tool:   . tools/env.sh
set -e
ROOT=$(cd "$(dirname "$0")/.." && pwd -P)
export LEMO_OPUSCAR_HOME="$ROOT/.lemo-opuscar"
SKILL="$ROOT/.claude/skills/lemo-opuscar/scripts/setup.sh"

# ffmpeg 7+ (lemo's mux.sh refuses 6.x). Use the system one when recent enough, else the static build shipped on PyPI by imageio-ffmpeg.
mkdir -p "$ROOT/.tools/bin"
ffv=$(ffmpeg -version 2>/dev/null | sed -n '1s/^ffmpeg version n\{0,1\}\([0-9][0-9]*\)\..*/\1/p')
if [ -n "$ffv" ] && [ "$ffv" -ge 7 ]; then
  echo "== ffmpeg $ffv.x from the system is fine"
  rm -f "$ROOT/.tools/bin/ffmpeg" "$ROOT/.tools/bin/ffprobe"
else
  echo "== ffmpeg ${ffv:-missing}.x is too old: installing imageio-ffmpeg (PyPI) into .tools/py"
  [ -d "$ROOT/.tools/py/imageio_ffmpeg" ] || python3 -m pip install --quiet --disable-pip-version-check --target "$ROOT/.tools/py" imageio-ffmpeg
  bin=$(ls -d "$ROOT"/.tools/py/imageio_ffmpeg/binaries/ffmpeg-* | head -1)
  chmod +x "$bin"; ln -sfn "$bin" "$ROOT/.tools/bin/ffmpeg"
  command -v ffprobe >/dev/null && ln -sfn "$(command -v ffprobe)" "$ROOT/.tools/bin/ffprobe"
  "$ROOT/.tools/bin/ffmpeg" -version | head -1
fi

export PATH="$ROOT/.tools/bin:$PATH"

echo "== lemo-opuscar library ($LEMO_OPUSCAR_HOME)"
sh "$SKILL" | tail -3
echo "== packages (core, voice, music)"
sh "$SKILL" deps voice music 2>&1 | grep -vE '^\s*#|%' | tail -4

# yt-dlp (reels for format B, YouTube audio for assets/music/): the official build from GitHub releases (client, 19/12),
# checked against the release's SHA2-256SUMS, refreshed when older than 7 days; .tools/bin is on PATH via tools/env.sh.
# YouTube needs a JavaScript runtime: Node, set in the portable config next to the binary. PyPI copy only as a fallback.
YTD="$ROOT/.tools/bin/yt-dlp"
case "$(uname -s)-$(uname -m)" in
  Linux-x86_64) YTA=yt-dlp_linux ;; Linux-aarch64|Linux-arm64) YTA=yt-dlp_linux_aarch64 ;; Darwin-*) YTA=yt-dlp_macos ;; *) YTA=yt-dlp ;;
esac
if [ ! -x "$YTD" ] || [ -n "$(find "$YTD" -mtime +7 2>/dev/null)" ]; then
  REL=https://github.com/yt-dlp/yt-dlp/releases/latest/download
  sha() { if command -v sha256sum >/dev/null; then sha256sum "$1"; else shasum -a 256 "$1"; fi | cut -d' ' -f1; }
  if curl -fsSL --retry 3 -o "$YTD.part" "$REL/$YTA" && want=$(curl -fsSL --retry 3 "$REL/SHA2-256SUMS" | awk -v f="$YTA" '$2 == f {print $1}') \
     && [ -n "$want" ] && [ "$(sha "$YTD.part")" = "$want" ]; then
    chmod +x "$YTD.part"; mv "$YTD.part" "$YTD"; echo "== yt-dlp $("$YTD" --version) (GitHub release $YTA)"
  else
    rm -f "$YTD.part"; echo "! yt-dlp: GitHub download or checksum failed$([ -x "$YTD" ] && echo ", keeping the installed one")"
  fi
fi
[ -f "$ROOT/.tools/bin/yt-dlp.conf" ] || printf '%s\n' '# portable config of the GitHub build (tools/setup.sh)' '--js-runtimes node' > "$ROOT/.tools/bin/yt-dlp.conf"
[ -x "$YTD" ] || PYTHONPATH="$ROOT/.tools/py" python3 -c 'import yt_dlp' 2>/dev/null || python3 -m pip install --quiet --disable-pip-version-check --target "$ROOT/.tools/py" yt-dlp || echo "! yt-dlp could not be installed"

# AutoClip (github.com/zhouxiaoka/autoclip, client 19/12) installs itself on first use: sh tools/autoclip.sh (docs/autoclip.md)

# Pinterest MCP server (client 23/12, docs/pinterest.md): built once here so that .mcp.json starts at once in the next session
sh "$ROOT/tools/mcp-pinterest.sh" --install 2>&1 | tail -1 || echo "! mcp-pinterest could not be built"

# Instagram agent skills (ig-*) read ~/.claude/instagram/voice.md: point it at the brand's voice file
mkdir -p "$HOME/.claude/instagram"
[ -L "$HOME/.claude/instagram/voice.md" ] || [ ! -e "$HOME/.claude/instagram/voice.md" ] && ln -sfn "$ROOT/brand/welockin/ig-voice.md" "$HOME/.claude/instagram/voice.md"

# Remotion + remocn workspace (tools/remotion/): node packages, only when it exists and is not installed yet
if [ -f "$ROOT/tools/remotion/package.json" ] && [ ! -d "$ROOT/tools/remotion/node_modules/remotion" ]; then
  echo "== Remotion workspace (tools/remotion): npm install"
  (cd "$ROOT/tools/remotion" && npm install --no-audit --no-fund --loglevel=error) || echo "! npm install failed in tools/remotion"
fi

# Machine-specific settings, sourced by tools/env.sh
{
  echo "# written by tools/setup.sh on $(date -u +%Y-%m-%dT%H:%MZ); machine-specific, not committed"
  # No real GPU (cloud VMs, CI): WebGL must run on SwiftShader, or the HD-2D renders come out blank.
  if [ "$(uname)" = Linux ] && ! ls /dev/dri/renderD* >/dev/null 2>&1; then echo "export LEMO_ANGLE=\${LEMO_ANGLE:-swiftshader}"; fi
} > "$ROOT/tools/.env.local.sh"

STUDIO=$ROOT; . "$ROOT/tools/env.sh"
echo "== ready: LIB=$LIB"
echo "   ffmpeg: $(ffmpeg -version | head -1 | cut -c1-60)"
[ -n "$LEMO_ANGLE" ] && echo "   WebGL: LEMO_ANGLE=$LEMO_ANGLE (no GPU found)"
exit 0
