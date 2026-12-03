#!/bin/sh
# Usage: sh publish-photo.sh <localImage.jpg> <githubTokenFile> <name.jpg>
# Uploads an image to github.com/Barcatoday/barca-data/photos/<name> (served at https://barcatoday.github.io/barca-data/photos/<name>, CORS open). No Netlify deploy.
# Then add the photo to content.json "photos" with src = that absolute URL (+ alt, pos, who, author, license, page = Commons file page) and run apply/publish as usual.
# Only Wikimedia Commons images with a free licence and a verified single subject.
set -e; F=$1; T=$2; N=$3; R=Barcatoday/barca-data
python3 - "$F" "$T" "$N" "$R" <<'PY'
import sys,json,base64,urllib.request
f,t,n,r=sys.argv[1:5]; tok=open(t).read().strip(); raw=open(f,'rb').read()
u='https://api.github.com/repos/%s/contents/photos/%s'%(r,n)
H={'Authorization':'Bearer '+tok,'Accept':'application/vnd.github+json','User-Agent':'barca-app'}
sha=None
try: sha=json.load(urllib.request.urlopen(urllib.request.Request(u,headers=H)))['sha']
except Exception: pass
b={'message':'add photo '+n,'content':base64.b64encode(raw).decode(),'branch':'main'}
if sha: b['sha']=sha
print('uploaded', json.load(urllib.request.urlopen(urllib.request.Request(u,data=json.dumps(b).encode(),headers=H,method='PUT')))['commit']['sha'][:7])
PY
echo "https://barcatoday.github.io/barca-data/photos/$N"
