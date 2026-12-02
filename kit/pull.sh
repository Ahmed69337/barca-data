#!/bin/sh
# Usage: sh pull.sh <outDir>   downloads the site shell + kit from GitHub Pages, then the LATEST content.json from GitHub Pages
set -e; B=https://ahmed69337.github.io/barca-data; G=https://ahmed69337.github.io/barca-data/content.json; O=${1:-./site}; mkdir -p "$O"
curl -fsS $B/kit/files.txt -o /tmp/barca-files.txt
while read f; do [ -z "$f" ] && continue; mkdir -p "$O/$(dirname "$f")"; curl -fsS "$B/$f" -o "$O/$f" || echo "skip $f"; done < /tmp/barca-files.txt
if curl -fsS "$G?t=$(date +%s)" -o /tmp/barca-remote.json && python3 -c "import json;d=json.load(open('/tmp/barca-remote.json'));assert d['news']"; then cp /tmp/barca-remote.json "$O/content.json"; echo "using content.json from GitHub Pages"; else echo "GitHub content not available, using the bundled seed"; fi
echo pulled into $O
