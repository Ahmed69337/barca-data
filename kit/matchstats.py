#!/usr/bin/env python3
"""Regenerate matchstats.js from ESPN for the last results in data.js.

Writes window.MATCHSTATS={updated,source:"ESPN",matches:{"<our id>":{...}}}.
An entry is written only when the ESPN event agrees with our result row on
date (Cairo), both teams and score. Unknown stats are omitted, never 0.
"""
import json, os, re, sys, unicodedata, urllib.request
from datetime import datetime, timedelta, timezone

ROOT = sys.argv[1] if len(sys.argv) > 1 else '.'
CAIRO = timezone(timedelta(hours=2))
UA = {'User-Agent': 'Mozilla/5.0 barcatoday'}

# Arabic (data.js) -> ESPN display name
AR2EN = {
    'برشلونة': 'Barcelona',
    'ديبورتيفو لا كورونيا': 'Deportivo',
    'صباح': 'Sabah FK',
    'فياريال': 'Villarreal',
    'أتلتيكو مدريد': 'Atlético Madrid',
    'أستون فيلا': 'Aston Villa',
    'ألافيس': 'Alavés',
    'ريال مدريد': 'Real Madrid',
    'باريس سان جيرمان': 'Paris Saint-Germain',
    'ريال سوسيداد': 'Real Sociedad',
    'مالقة': 'Málaga',
    'إشبيلية': 'Sevilla',
    'فالنسيا': 'Valencia',
    'خيتافي': 'Getafe',
    'سيلتا فيغو': 'Celta Vigo',
    'مانشستر سيتي': 'Manchester City',
    'أتلتيك بلباو': 'Athletic Club',
    'ريال بيتيس': 'Real Betis',
    'إسبانيول': 'Espanyol',
    'جيرونا': 'Girona',
    'أوساسونا': 'Osasuna',
    'مايوركا': 'Mallorca',
}
MONTHS = {'يناير': 1, 'فبراير': 2, 'مارس': 3, 'أبريل': 4, 'مايو': 5, 'يونيو': 6,
          'يوليو': 7, 'أغسطس': 8, 'سبتمبر': 9, 'أكتوبر': 10, 'نوفمبر': 11, 'ديسمبر': 12}


def norm(s):
    s = unicodedata.normalize('NFKD', s or '')
    s = ''.join(c for c in s if not unicodedata.combining(c))
    s = s.replace('أ', 'ا').replace('إ', 'ا').replace('آ', 'ا').replace('ى', 'ي').replace('ة', 'ه')
    return re.sub(r'\s+', ' ', s).strip().lower()


def fetch(url):
    with urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=25) as r:
        return json.loads(r.read().decode('utf-8'))


def our_results():
    """Results as the site shows them: content.json wins when it has more rows,
    because app.js adopts it over data.js."""
    out = []
    s = open(ROOT + '/data.js', encoding='utf-8').read()
    i = s.find('"results":[') + len('"results":')
    out, _ = json.JSONDecoder().raw_decode(s[i:])
    try:
        c = json.load(open(ROOT + '/content.json', encoding='utf-8'))
        if len(c.get('results') or []) >= len(out):
            out = c['results']
    except Exception:
        pass
    return out


def our_date(txt):
    """'الأحد 29 نوفمبر' -> (11, 29). Year comes from the ESPN event."""
    m = re.search(r'(\d{1,2})\s+(\S+)', txt or '')
    if not m or m.group(2) not in MONTHS:
        return None
    return MONTHS[m.group(2)], int(m.group(1))


def score_pair(c):
    comps = c.get('competitors') or []
    h = [x for x in comps if x.get('homeAway') == 'home'] or [comps[0]]
    a = [x for x in comps if x.get('homeAway') == 'away'] or [comps[1]]
    def val(x):
        sc = x.get('score')
        if isinstance(sc, dict):
            v = sc.get('displayValue', sc.get('value'))
        else:
            v = sc
        try:
            return int(float(v))
        except (TypeError, ValueError):
            return None
    return h[0], a[0], val(h[0]), val(a[0])


def league_slug(ev):
    ref = json.dumps(ev)
    m = re.search(r'/leagues/([a-z0-9.]+)/events/', ref)
    return m.group(1) if m else 'esp.1'


STAT_KEYS = [('possessionPct', 'possession', 'pct'), ('totalShots', 'shots', 'int'),
             ('shotsOnTarget', 'onTarget', 'int'), ('wonCorners', 'corners', 'int'),
             ('foulsCommitted', 'fouls', 'int'), ('offsides', 'offsides', 'int'),
             ('yellowCards', 'yellow', 'int'), ('redCards', 'red', 'int'),
             ('saves', 'saves', 'int'), ('totalPasses', 'passes', 'int'),
             ('passPct', 'passPct', 'pct')]


def side_stats(team_obj):
    out = {}
    for s in team_obj.get('statistics') or []:
        name = s.get('name')
        for espn_name, key, kind in STAT_KEYS:
            if name != espn_name:
                continue
            raw = s.get('displayValue')
            try:
                v = float(raw)
            except (TypeError, ValueError):
                continue
            if kind == 'pct':
                if v <= 1.0:
                    v = v * 100.0
                out[key] = int(round(v))
            else:
                out[key] = int(round(v))
    return out


def main():
    results = our_results()
    sched = fetch('https://site.web.api.espn.com/apis/site/v2/sports/soccer/all/teams/83/schedule')
    events = []
    for ev in sched.get('events') or []:
        c = (ev.get('competitions') or [{}])[0]
        if ((c.get('status') or {}).get('type') or {}).get('state') != 'post':
            continue
        h, a, hs, as_ = score_pair(c)
        if hs is None or as_ is None:
            continue
        when = datetime.fromisoformat(ev['date'].replace('Z', '+00:00')).astimezone(CAIRO)
        events.append({'id': ev['id'], 'slug': league_slug(ev), 'd': when.date(),
                        'home': (h.get('team') or {}).get('displayName', ''),
                        'away': (a.get('team') or {}).get('displayName', ''),
                        'hs': hs, 'as': as_})

    matches = {}
    for r in results:
        md = our_date(r.get('date'))
        if not md:
            continue
        want_h, want_a = AR2EN.get(r['home']), AR2EN.get(r['away'])
        sc = re.match(r'\s*(\d+)\s*-\s*(\d+)', r.get('score') or '')
        if not want_h or not want_a or not sc:
            continue
        rs_h, rs_a = int(sc.group(1)), int(sc.group(2))
        hits = [e for e in events
                if (e['d'].month, e['d'].day) == md
                and norm(e['home']) == norm(want_h) and norm(e['away']) == norm(want_a)
                and e['hs'] == rs_h and e['as'] == rs_a]
        if len(hits) != 1:
            continue
        e = hits[0]
        try:
            summ = fetch('https://site.web.api.espn.com/apis/site/v2/sports/soccer/%s/summary?event=%s'
                         % (e['slug'], e['id']))
        except Exception:
            continue
        teams = (summ.get('boxscore') or {}).get('teams') or []
        if len(teams) < 2:
            continue
        by_side = {}
        for t in teams:
            by_side[t.get('homeAway')] = t
        if 'home' not in by_side or 'away' not in by_side:
            continue
        hs, as_ = side_stats(by_side['home']), side_stats(by_side['away'])
        if not hs and not as_:
            continue
        matches[str(r['id'])] = {
            'espnId': e['id'],
            'date': e['d'].isoformat(),
            'home': r['home'], 'away': r['away'],
            'score': r['score'].replace(' ', ''),
            'stats': {'home': hs, 'away': as_},
        }

    path = ROOT + '/matchstats.js'
    old = open(path, encoding='utf-8').read() if os.path.exists(path) else ''
    try:
        prev = json.loads(old[old.find('{'):old.rfind('}') + 1]).get('matches') or {}
    except Exception:
        prev = None
    # No change in the numbers means no write, so no empty commit every five
    # minutes. updated then means the last time the data actually changed.
    if prev == matches:
        print('unchanged (%d matches)' % len(matches))
        return
    now = datetime.now(timezone.utc).replace(microsecond=0).isoformat().replace('+00:00', 'Z')
    body = ('window.MATCHSTATS={"updated":"%s","source":"ESPN","matches":%s};\n'
            % (now, json.dumps(matches, ensure_ascii=False, separators=(',', ':'), sort_keys=True)))
    open(path, 'w', encoding='utf-8').write(body)
    print('wrote %d matches: %s' % (len(matches), ','.join(sorted(matches, key=int))))


main()
