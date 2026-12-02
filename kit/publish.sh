#!/bin/sh
# Usage: sh publish.sh <siteDir> <githubTokenFile>   pushes <siteDir>/content.json to github.com/Ahmed69337/barca-data (served by GitHub Pages). No Netlify deploy. Never prints the token.
set -e; D=$1; T=$2; R=Ahmed69337/barca-data
python3 - "$D/content.json" "$T" "$R" <<'PY'
import sys,json,base64,urllib.request
f,t,r=sys.argv[1:4]; tok=open(t).read().strip(); raw=open(f,'rb').read(); json.loads(raw)
u='https://api.github.com/repos/%s/contents/content.json'%r
H={'Authorization':'Bearer '+tok,'Accept':'application/vnd.github+json','User-Agent':'barca-app'}
sha=None
try: sha=json.load(urllib.request.urlopen(urllib.request.Request(u,headers=H)))['sha']
except Exception: pass
b={'message':'update content','content':base64.b64encode(raw).decode(),'branch':'main'}
if sha: b['sha']=sha
req=urllib.request.Request(u,data=json.dumps(b).encode(),headers=H,method='PUT')
print('published', json.load(urllib.request.urlopen(req))['commit']['sha'][:7])
PY
