#!/bin/sh
# Usage: sh publish.sh <siteDir> <githubTokenFile>
# Publishes content.json, data.js and breaking.json to
# github.com/Barcatoday/barca-data in one commit (served by GitHub Pages, no Netlify deploy). kit/sync-data.py copies the
# volatile lists into data.js first, so the file the page paints and the payload
# it adopts never disagree. Never prints the token.
set -e; D=$1; T=$2; R=Barcatoday/barca-data
python3 "$D/kit/sync-data.py" "$D"
python3 "$D/kit/breaking.py" "$D"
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
blobs = []
for f in ('content.json', 'data.js', 'breaking.json'):
    raw = open(d + '/' + f, 'rb').read()
    if f.endswith('.json'):
        json.loads(raw)
    elif not raw.startswith(b'window.BARCA='):
        raise SystemExit('data.js looks wrong, not publishing')
    b = call('/git/blobs', {'content': base64.b64encode(raw).decode(), 'encoding': 'base64'}, 'POST')
    blobs.append({'path': f, 'mode': '100644', 'type': 'blob', 'sha': b['sha']})
head = call('/git/ref/heads/main')['object']['sha']
tree = call('/git/trees/' + head)['sha']
new_tree = call('/git/trees', {'base_tree': tree, 'tree': blobs}, 'POST')
commit = call('/git/commits', {'message': 'update content', 'tree': new_tree['sha'], 'parents': [head]}, 'POST')
call('/git/refs/heads/main', {'sha': commit['sha']}, 'PATCH')
print('published', commit['sha'][:7], '+'.join(f for f in ('content.json', 'data.js', 'breaking.json')))
PY
