# -*- coding: utf-8 -*-
import json,sys,os
sys.path.insert(0,os.path.dirname(__file__))
from news_en import NEWS
src,dst=sys.argv[1],sys.argv[2]
d=json.load(open(src,encoding='utf8'))
n=0
for it in d['news']:
    t=NEWS.get(it['id'])
    if t and it.get('title_en')!=t['title_en']:
        for k,v in t.items(): it.setdefault(k,v) if k in it and False else it.__setitem__(k,v)
        n+=1
def setlab(lst,labs):
    for s,l in zip(lst,labs): s['label_en']=l
for r in d['results']:
    if r['id']==9:
        dt=r['detail'];dt['summary_en']="Barcelona won 2-1 and are 8 points clear of Atlético. Yamal went off hurt with a right hamstring problem, and the assessment of his condition is still pending."
        dt['scorers_en']=["Raphinha scored a penalty in the 27th minute after Yamal won it.","Lamine Yamal scored the second goal early in the second half (50th minute) from an Olmo pass.","Jonathan David pulled one back for Atlético in the 88th minute."]
    if r['id']==1:
        dt=r['detail'];dt['summary_en']="A big win for Barcelona, by four goals, against Deportivo, and a 5-point lead at the top. Raphinha scored a hat-trick (his third in La Liga this season)."
        dt['scorers_en']=["Lamine Yamal opened the scoring after just 85 seconds, following a touch from Dani Olmo.","Aubameyang equalised for Deportivo about 7 minutes later after taking the ball from Pau Cubarsí.","Raphinha scored 3 goals, the last two near the end (the last one from a Yamal pass in stoppage time)."]
    if r['id']==2:
        dt=r['detail'];dt['summary_en']="A comfortable 4-goal win for Barcelona over Sabah in the Champions League league phase."
        dt['scorers_en']=["Anthony Gordon scored twice.","One goal each for Adeyemi and Gabriel Jesus (according to the club site)."]
d['copaNote_en']="Copa del Rey: the team starts on 15 and 16 December, and the opponent and time are not known yet (draw on 11 December)."
d['januaryNote_en']="January: Espanyol away on Sunday 3 January, and the match time is not set yet."
p=d['preview']
p['title_en']="Our view of Barcelona vs Celta Vigo: points matter more than performance"
p['intro_en']="Barcelona host Celta Vigo on Saturday 5 December at 10:00 PM Cairo time at Camp Nou in La Liga matchday 15. Barcelona lead with 42 points, and Celta are 15th with only 13 points after 14 matches, a gap of 29 points."
p['key_en']="Our read: on paper the match is easy, and the real danger is fatigue after 4 matches in 10 days and the Manchester City game 3 days later. Flick will probably rotate."
p['points_en']=["Celta have not yet won a single away match in La Liga: 6 matches, 4 draws and 2 defeats, scoring only 2 goals and conceding 6. Over their last 5 matches overall: 2 draws and 3 defeats.","Barcelona are unbeaten against Celta in the last 5 meetings: 4 wins and a draw, the latest a 1-0 win in April 2026.","Fitness is the question: Yamal and Koundé will have medical tests on Thursday 3 December after the Atlético match, and Flick said Yamal is tired, not injured. There is no official decision yet.","Predicted line-up according to previaxi: Joan García, Koundé, Cubarsí, Eric García, Gerard Martín, Rodri, Pedri, Yamal, Olmo, Gordon and Raphinha. This is a prediction, not a confirmation.","After this match Barcelona play Manchester City in the Champions League on Tuesday 8 December, so some players will very likely be rested."]
setlab(p['sources'],["previaxi: Barcelona vs Celta preview","Yahoo Sports (Barça Universal): Yamal and Koundé tests","Mundo Deportivo: Flick on Yamal"])
pl=d['players']
pl['title_en']="Barcelona's top scorers this season (all competitions)"
pl['asOf_en']="After the Atlético match, 2 December 2026 (numbers from the two sources + the goals of Wednesday 2 December)"
notes={'رافينيا':"19 of them in La Liga, and first in the La Liga scorers table",'لامين يامال':"12 in La Liga by our count after the goal on Wednesday 2 December, and 15 goals and 15 assists in all competitions according to ESPN",'فيرمين لوبيز':"8 in La Liga, suspended on Wednesday 2 December"}
for r in pl['rows']:
    if r['name'] in notes: r['note_en']=notes[r['name']]
pl['team_en']=["Barcelona have scored 71 goals in 19 official matches (69 from Mundo Deportivo's count before the match on Wednesday 2 December + the two Atlético goals).","Raphinha and Yamal have scored 35 goals, almost half of the team's goals.","Raphinha and Yamal alone have scored 32 goals, almost half of the team's goals.","In La Liga Barcelona won all 6 of their away matches, scoring 24 goals and conceding only 6."]
pl['note_en']="The numbers come from the two sources at the time of their publication, and may differ after the match on Wednesday 2 December because the sources count differently."
setlab(pl['sources'],["Barça Hoy: the season's scorers","ESPN: La Liga scorers"])
for x in d['predictions']:
    x['pick_en']="Our pick: a Barcelona win by two goals or more"
    x['why_en']="A match at Camp Nou after the Atlético showdown, and the team scores more than 3 goals per match on average. The only risk is fatigue and injuries in midfield."
for a in d['analysis']:
    if a['id']==2:
        a['title_en']="Why is Raphinha the difference in 2026/27?"
        a['intro_en']="Three hat-tricks this season, 18 La Liga goals, and the latest hat-trick all came in the second half at Riazor."
        a['points_en']=["His three goals came with the head, the right foot and the left. That variety is hard to defend against.","Yamal's crosses created two of the three. The winger and the striker work as a clear duo.","After the early first goal the team struggled for a few minutes after the equaliser, then took control of the ball in Deportivo's half."]
        a['key_en']="What makes the team dangerous is that the goals do not come from one source: Olmo with the head, Raphinha, and Yamal as the creator."
for l in d['lineups']:
    if l['home']=='برشلونة' and l['away']=='أتلتيكو مدريد':
        l['note_en']="Barcelona's line-up and subs according to Mundo Deportivo after the club announcement, and Atlético's line-up according to El Desmarque. Atlético's subs are not confirmed yet. The formation shape is inferred from the order of the names. Two changes from the Deportivo match: Rodri in place of De Jong and Koundé in place of Cancelo."
json.dump(d,open(dst,'w',encoding='utf8'),ensure_ascii=False)
print('news patched',n)
