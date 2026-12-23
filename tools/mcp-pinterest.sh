#!/bin/sh
# Pinterest MCP server (github.com/terryso/mcp-pinterest, MIT; client request of 23/12/2026): search pins, download pictures.
#   sh tools/mcp-pinterest.sh            starts the server on stdio (what .mcp.json runs); installs itself on first use
#   sh tools/mcp-pinterest.sh --install  installs only, then prints the Chrome it will use
# Built from GitHub at COMMIT (v1.2.1; npm is one version behind) into .tools/mcp-pinterest (ignored by git). Four local changes, made at
# install: the Chrome path (upstream only looks at /usr/bin/google-chrome and returns an empty list without it), the language (upstream
# asks for zh-CN) and a newer axios (before 1.16.1 it cannot download through the HTTPS proxy of the cloud: error 405), and a second try at 736 px when Pinterest refuses the original size (403).
# Pictures land in .tools/pinterest/ (ignored by git). Rights and use: docs/pinterest.md.
set -e
COMMIT=f9a0b71
PATCH=2   # raise it when the local changes below change: every machine then rebuilds
AXIOS=1.23.0
ROOT=$(cd "$(dirname "$0")/.." && pwd -P); D="$ROOT/.tools/mcp-pinterest"
if [ "$(cat "$D/.version" 2>/dev/null)" != "$COMMIT $AXIOS $PATCH" ]; then
  echo "== mcp-pinterest: building $COMMIT from GitHub into $D" >&2
  rm -rf "$D"; git clone --quiet https://github.com/terryso/mcp-pinterest.git "$D"; cd "$D"; git checkout --quiet "$COMMIT"
  sed -i.bak -e "s#linux: '/usr/bin/google-chrome'#linux: process.env.PINTEREST_CHROME || '/usr/bin/google-chrome'#" -e "s#--lang=zh-CN,zh#--lang=en-US,en#" pinterest-scraper.js
  sed -i.bak -e "s#await axios.get(pinterestResult.image_url, requestConfig);#await axios.get(pinterestResult.image_url, requestConfig).catch((e) => { if (e.response?.status === 403 \&\& pinterestResult.image_url.includes('/originals/')) return axios.get(pinterestResult.image_url.replace('/originals/', '/736x/'), requestConfig); throw e; });#" src/pinterest-download.js
  grep -q PINTEREST_CHROME pinterest-scraper.js && grep -q "lang=en-US,en" pinterest-scraper.js && grep -q "/736x/" src/pinterest-download.js || { echo "mcp-pinterest: the local patch no longer applies" >&2; exit 1; }
  { npm ci --ignore-scripts --no-audit --no-fund --loglevel=error && npm install --ignore-scripts --no-audit --no-fund --loglevel=error "axios@$AXIOS" && npm run build && npm prune --omit=dev --ignore-scripts --no-audit --no-fund --loglevel=error; } >&2
  echo "$COMMIT $AXIOS $PATCH" > .version; cd "$ROOT"
fi
if [ -z "$PINTEREST_CHROME" ]; then
  for c in /usr/bin/google-chrome /opt/pw-browsers/chromium /usr/bin/chromium /usr/bin/chromium-browser; do [ -x "$c" ] && { PINTEREST_CHROME=$c; break; }; done
fi
export PINTEREST_CHROME MCP_PINTEREST_DOWNLOAD_DIR="${MCP_PINTEREST_DOWNLOAD_DIR:-$ROOT/.tools/pinterest}"
mkdir -p "$MCP_PINTEREST_DOWNLOAD_DIR"
[ "$1" = --install ] && { echo "mcp-pinterest $COMMIT ready, Chrome: ${PINTEREST_CHROME:-system}"; exit 0; }
exec node "$D/bin/cli.js" "$@"
