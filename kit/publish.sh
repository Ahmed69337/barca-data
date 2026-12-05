#!/bin/sh
# Usage: sh publish.sh <siteDir> <githubTokenFile>
# Publishes content.json, data.js, breaking.json and the static article pages
# to github.com/Barcatoday/barca-data in one commit (served by GitHub Pages, no
# Netlify deploy). kit/sync-data.py copies the volatile lists into data.js
# first, kit/breaking.py writes the عاجل items, tools/build-static.mjs rewrites
# the crawlable article pages, hubs and sitemap. Never prints the token.
set -e; D=$1; T=$2; R=Barcatoday/barca-data
python3 "$D/kit/sync-data.py" "$D"
python3 "$D/kit/breaking.py" "$D"
ls "$D"/article/*.html > /tmp/static-before.txt 2>/dev/null || : > /tmp/static-before.txt
node "$D/tools/build-static.mjs" --changed > /tmp/static-changed.raw
grep -E '\.(html|xml)$' /tmp/static-changed.raw > /tmp/static-changed.txt || : > /tmp/static-changed.txt
ls "$D"/article/*.html > /tmp/static-after.txt 2>/dev/null || : > /tmp/static-after.txt
comm -23 /tmp/static-before.txt /tmp/static-after.txt | sed "s#^$D/##" > /tmp/static-deleted.txt
python3 - "$D" "$T" "$R" <<'PY'
import sys, json, base64, urllib.request
d, t, r = sys.argv[1:4]
tok = open(t).read().strip()
H = {'Authorization': 'Bearer ' + tok, 'Accept': 'application/vnd.github+json',
     'User-Agent': 'barca-app', 'Content-Type': 'application/json'}
API = 'https://api.github.com/repos/' + r
def call(path, body=None, method='GET'):
    req = urllib.request.Request(API + path, data=(json.dumps(body).encode() if body is not None else None),
                                 headers=H, method=method)
    return json.load(urllib.request.urlopen(req))
def lines(p):
    try:
        return [x.strip() for x in open(p) if x.strip()]
    except FileNotFoundError:
        return []
base = ['content.json', 'data.js', 'breaking.json']
paths = base + [p for p in lines('/tmp/static-changed.txt') if p not in base]
blobs = []
for f in paths:
    raw = open(d + '/' + f, 'rb').read()
    if f.endswith('.json'):
        json.loads(raw)
    elif f == 'data.js':
        if not raw.startswith(b'window.BARCA='):
            raise SystemExit('data.js looks wrong, not publishing')
    b = call('/git/blobs', {'content': base64.b64encode(raw).decode(), 'encoding': 'base64'}, 'POST')
    blobs.append({'path': f, 'mode': '100644', 'type': 'blob', 'sha': b['sha']})
for f in lines('/tmp/static-deleted.txt'):
    blobs.append({'path': f, 'mode': '100644', 'type': 'blob', 'sha': None})
head = call('/git/ref/heads/main')['object']['sha']
tree = call('/git/trees/' + head)['sha']
new_tree = call('/git/trees', {'base_tree': tree, 'tree': blobs}, 'POST')
commit = call('/git/commits', {'message': 'update content', 'tree': new_tree['sha'], 'parents': [head]}, 'POST')
call('/git/refs/heads/main', {'sha': commit['sha']}, 'PATCH')
print('published', commit['sha'][:7], '+'.join(base), 'and', len(blobs) - len(base), 'static file(s)')
PY
