#!/usr/bin/env python3
"""Copy the volatile lists from content.json into data.js.

data.js is what the page paints before it adopts content.json a moment later.
If the two drift, the first frame shows an old result or an old fixture (the
featured الأقرب card once pointed at a match already played). This keeps the
lists that drive those cards in step. news, photos and the derived pages stay
out: duplicating 120+ news items into a blocking script would add about a
megabyte to every first load, and content.json already carries them.
"""
import json, sys

ROOT = sys.argv[1] if len(sys.argv) > 1 else '.'
KEYS = ['CHECKED', 'sources', 'newsCategories', 'results', 'fixtures',
        'copaNote', 'januaryNote', 'analysis', 'updatedAt']


def main():
    c = json.load(open(ROOT + '/content.json', encoding='utf-8'))
    s = open(ROOT + '/data.js', encoding='utf-8').read()
    i, j = s.find('{'), s.rfind('}')
    d = json.loads(s[i:j + 1])
    changed = []
    for k in KEYS:
        if k in c and d.get(k) != c[k]:
            d[k] = c[k]
            changed.append(k)
    if not changed:
        print('data.js already in step')
        return
    out = 'window.BARCA=' + json.dumps(d, ensure_ascii=False, separators=(',', ':')) + ';\n'
    open(ROOT + '/data.js', 'w', encoding='utf-8').write(out)
    print('data.js synced: ' + ','.join(changed))


main()
