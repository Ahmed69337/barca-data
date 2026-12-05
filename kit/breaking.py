#!/usr/bin/env python3
"""Write breaking.json for the عاجل bar.

Only stories that belong in a breaking bar go in: results, injuries, and
official squad or signing news from the last 8 hours. Rumours, reports,
previews and live blogs stay out, and a quiet night means fewer items, never
padding. Shape: {"updated":ISO,"items":[{id,title,source,at}]}, newest first,
at most 3.
"""
import datetime
import json
import re
import sys

ROOT = sys.argv[1] if len(sys.argv) > 1 else '.'
c = json.load(open(ROOT + '/content.json', encoding='utf-8'))
now = datetime.datetime.now(datetime.timezone.utc)
cut = now - datetime.timedelta(hours=8)
OFFICIAL = re.compile(r'رسمي|قائمة|تشكيل|تجديد|يوقّع|يوقع|إصابة|يغيب|يعود|غاب|شارة')
SKIP = re.compile(r'مباشر|معاينة|تقرير|إشاعة|تذاكر|سعر')
MATCH = re.compile(r'تشكيل|يفوز|فاز|يتعادل|تعادل|يخسر|خسر|يهزم|هزم|يسقط|أسقط|يكتسح|اكتسح|يسحق|سحق|ينتصر|انتصر|يكسب|كسب|نتيجة|أهداف')

out = []
for n in c.get('news', []):
    at = n.get('at') or ''
    try:
        t = datetime.datetime.fromisoformat(at.replace('Z', '+00:00'))
    except ValueError:
        continue
    if t < cut:
        continue
    cat = (n.get('category') or '').strip()
    title = (n.get('title') or '').strip()
    if not title or SKIP.search(title) or 'إشاعة' in cat:
        continue
    if not (cat == 'الإصابات' or (cat == 'مباريات' and MATCH.search(title))
            or (cat == 'الفريق' and OFFICIAL.search(title))):
        continue
    out.append({'id': n.get('id'), 'title': title, 'source': n.get('source') or '',
                'at': t.astimezone(datetime.timezone.utc).strftime('%Y-%m-%dT%H:%M:%SZ')})

out.sort(key=lambda x: x['at'], reverse=True)
doc = {'updated': now.strftime('%Y-%m-%dT%H:%M:%SZ'), 'items': out[:3]}
open(ROOT + '/breaking.json', 'w', encoding='utf-8').write(
    json.dumps(doc, ensure_ascii=False, indent=1) + '\n')
print('breaking.json: %d item(s)' % len(doc['items']))
