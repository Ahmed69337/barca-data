#!/bin/sh
# Usage: sh deploy.sh <siteDir> <tokenFile>   zips siteDir and deploys it to the Netlify site. Never prints the token.
set -e; D=$1; T=$2; S=1b532b6c-abb6-4d02-8052-3e4b49bc210f; printf "/manifest.webmanifest\n  Content-Type: application/manifest+json\n" > "$D/_headers"; rm -f /tmp/barca-site.zip; (cd "$D" && zip -qr /tmp/barca-site.zip .)
curl -fsS -m 90 -X POST -H "Authorization: Bearer $(tr -d '[:space:]' < "$T")" -H "Content-Type: application/zip" --data-binary @/tmp/barca-site.zip https://api.netlify.com/api/v1/sites/$S/deploys | sed 's/.*"state":"\([a-z]*\)".*/deploy state: \1/' | head -c 200; echo
