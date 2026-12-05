#!/usr/bin/env node
/* Writes the Arabic script for one weekly episode from the site's own data.
   Reads content.json, stats.json and matchstats.js. No network, no invented
   numbers: every sentence traces to a field. Run it for the week-ending date:
     node podcast/make-script.mjs --date 2026-12-05
   Output: podcast/ep-YYYY-MM-DD.txt (headings are for reading, not for the mic). */
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const arg = (n) => { const i = process.argv.indexOf('--' + n); return i > -1 ? process.argv[i + 1] : null; };
const TZ = 'Asia/Riyadh';
const iso = (d) => new Intl.DateTimeFormat('en-CA', { timeZone: TZ }).format(d);
const date = (arg('date') || iso(new Date())).slice(0, 10);
if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) { console.error('bad --date'); process.exit(2); }
const day = (n) => { const d = new Date(date + 'T09:00:00+03:00'); d.setUTCDate(d.getUTCDate() + n); return d; };

const arLbl = (d) => new Intl.DateTimeFormat('ar-EG', { timeZone: TZ, weekday: 'long', day: 'numeric', month: 'long', numberingSystem: 'latn', calendar: 'gregory' }).format(d).replace(/،/g, ' ').replace(/\s+/g, ' ').trim();
const t12 = (s) => { const m = /^(\d{1,2}):(\d{2})$/.exec(String(s || '').trim()); if (!m) return s; let h = +m[1]; const ap = h >= 12 ? 'م' : 'ص'; h = h % 12 || 12; return h + ':' + m[2] + ' ' + ap; };
const goals = (n) => { n = +n || 0; if (n === 0) return 'لا أهداف'; if (n === 1) return 'هدف واحد'; if (n === 2) return 'هدفين'; if (n <= 10) return n + ' أهداف'; return n + ' هدفًا'; };
const wins = (n) => { n = +n || 0; if (n === 0) return 'لا انتصارات'; if (n === 1) return 'فوز واحد'; if (n === 2) return 'فوزين'; if (n <= 10) return n + ' انتصارات'; return n + ' انتصارًا'; };
const news = (n) => { n = +n || 0; if (n === 0) return 'لا أخبار'; if (n === 1) return 'خبر واحد'; if (n === 2) return 'خبرين'; if (n <= 10) return n + ' أخبار'; return n + ' خبرًا'; };
const results = (n) => { n = +n || 0; if (n === 0) return 'لا نتائج'; if (n === 1) return 'نتيجة واحدة'; if (n === 2) return 'نتيجتين'; if (n <= 10) return n + ' نتائج'; return n + ' نتيجة'; };
const matches = (n) => { n = +n || 0; if (n === 1) return 'مباراة واحدة'; if (n === 2) return 'مباراتين'; if (n <= 10) return n + ' مباريات'; return n + ' مباراة'; };
const draws = (n) => { n = +n || 0; if (n === 0) return 'بدون تعادل'; if (n === 1) return 'تعادل واحد'; if (n === 2) return 'تعادلين'; if (n <= 10) return n + ' تعادلات'; return n + ' تعادلًا'; };
const losses = (n) => { n = +n || 0; if (n === 0) return 'بدون خسارة'; if (n === 1) return 'خسارة واحدة'; if (n === 2) return 'خسارتين'; if (n <= 10) return n + ' خسائر'; return n + ' خسارة'; };
const rank = (n) => { n = +n || 0; return n === 1 ? 'الأول' : String(n); };
const assists = (n) => { n = +n || 0; if (n === 1) return 'تمريرة حاسمة واحدة'; if (n === 2) return 'تمريرتين حاسمتين'; if (n <= 10) return n + ' تمريرات حاسمة'; return n + ' تمريرة حاسمة'; };

/* spoken news: one passage per item, written for the ear.
   No category label, no headline read aloud, no summary that repeats its headline. */
const stripLabels = (t) => String(t || '').replace(/^((تقرير|مباريات|انتقالات|إصابات|إشاعة|شائعة|تحليل|عاجل|رسمي|مباراة)\s*[:：]\s*)+/, '').trim();
const normAr = (t) => String(t || '').replace(/[\u064B-\u0652\u0670]/g, '').replace(/[إأآا]/g, 'ا').replace(/[ةه]/g, 'ه').replace(/[ىي]/g, 'ي').replace(/[^\u0621-\u064Aa-zA-Z0-9 ]/g, '').replace(/\s+/g, ' ').trim();
const passage = (n) => {
  let s = String(n.summary || '').replace(/\s+/g, ' ').trim();
  if (s.length < 40) return '';
  const t = normAr(n.title), y = normAr(s);
  if (t.length > 20 && (y.indexOf(t) > -1 || t.indexOf(y.slice(0, 30)) > -1)) return '';
  const rumour = /إشاعة|شائعة|تقارير/.test(String(n.category || '') + ' ' + String(n.title || '').slice(0, 40));
  s = stripLabels(s).replace(/^\(?إشاعة\)?\s*[:：-]?\s*/, '');
  let out = '';
  for (const part of s.split(/(?<=\.)\s+/)) {
    if (!part) continue;
    if (out && (out + ' ' + part).length > 190) break;
    out = out ? out + ' ' + part : part;
    if (out.length > 110) break;
  }
  out = out.trim();
  if (!out) return '';
  if (!/[.!؟]$/.test(out)) out += '.';
  return (rumour ? 'بحسب تقرير، ' : '') + out;
};
const cut = (s, n) => { s = String(s || '').replace(/\s+/g, ' ').trim(); if (s.length <= n) return s;
  if (s.length <= n + 140) return s;
  const after = s.indexOf('. ', n);
  if (after > -1 && after < n + 140) return s.slice(0, after + 1).trim();
  const head = s.slice(0, n), end = head.lastIndexOf('. ');
  if (end > 40) return head.slice(0, end + 1).trim();
  const i = s.lastIndexOf(' ', n);
  return (i > 40 ? s.slice(0, i) : head).replace(/[،,؛;:]\s*$/, '').trim() + '.'; };
const first = (s) => { s = String(s || '').replace(/\s+/g, ' ').trim(); const i = s.indexOf('. '); return i > 40 ? s.slice(0, i + 1) : s; };

const C = JSON.parse(fs.readFileSync(path.join(root, 'content.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(root, 'stats.json'), 'utf8'));
const window = [];
for (let i = 0; i >= -6; i--) window.push(iso(day(i)));
const wset = new Set(window);
const labels = new Set(window.map((d) => arLbl(new Date(d + 'T09:00:00+03:00'))));

const weekNews = (C.news || []).filter((n) => { const t = Date.parse(n.at); return !isNaN(t) && wset.has(iso(new Date(t))); })
  .sort((a, b) => (Date.parse(b.at) || 0) - (Date.parse(a.at) || 0));
const droppedResults = [];
const weekRes = [];
{
  const seenRounds = new Set();
  for (const r of (C.results || [])) {
    if (!labels.has(String(r.date || '').trim())) continue;
    if (!r.score || !String(r.score).match(/\d/)) { droppedResults.push((r.id || '?') + ': no score'); continue; }
    if (/مقدمة|معاينة/.test(String(r.comp || ''))) { droppedResults.push((r.id || '?') + ': preview row, not a played match (' + r.comp + ')'); continue; }
    const round = (String(r.comp || '').match(/الجولة\s*(\d+)/) || [])[1];
    if (round) {
      if (seenRounds.has(round)) { droppedResults.push((r.id || '?') + ': duplicate round ' + round); continue; }
      seenRounds.add(round);
    }
    weekRes.push(r);
  }
}
const next = (C.fixtures || [])[0] || null;
const bar = (S.standings || []).find((r) => String(r.id) === '83' || /barcelona/i.test(r.name || '')) || null;
const top = (S.squad || []).filter((p) => p && p.s && +p.s.totalGoals > 0).sort((a, b) => +b.s.totalGoals - +a.s.totalGoals)[0] || null;

const L = [];
const H = (t) => { if (L.length) L.push(''); L.push('## ' + t); };

H('افتتاحية');
L.push('أهلاً بكم في بودكاست برشلونة اليوم، حلقة ' + arLbl(new Date(date + 'T09:00:00+03:00')) + '.');
L.push('نستعرض فيها نتائج الأسبوع وأهم الأخبار وأرقام الفريق والمباراة القادمة.');

H('نتائج الأسبوع');
if (weekRes.length) {
  weekRes.slice(0, 3).forEach((r) => {
    L.push('في ' + r.comp + '، ' + r.home + ' ضد ' + r.away + '، انتهت ' + String(r.score || '').replace(/\s*-\s*/g, ' مقابل ') + '، ب' + r.outcome + ' لبرشلونة.');
    const sc = (r.detail && r.detail.scorers) || [];
    if (sc.length) L.push(cut(sc[0], 150));
    if (sc.length > 1) L.push(cut(sc[1], 130));
  });
} else {
  L.push('لا توجد مباراة رسمية لبرشلونة في آخر سبعة أيام.');
}

H('أخبار الأسبوع');
const newsPassages = weekNews.map((n) => passage(n)).filter(Boolean).slice(0, 7);
if (newsPassages.length) {
  newsPassages.forEach((p) => L.push(p));
} else {
  L.push('لم يُنشر خبر جديد على الموقع في آخر سبعة أيام.');
}

H('أرقام الأسبوع');
if (bar) {
  L.push('برشلونة في المركز ' + rank(bar.rank) + ' في ترتيب الليجا بـ' + bar.pts + ' نقطة من ' + matches(bar.p) + ': ' + wins(bar.w) + '، ' + draws(bar.d) + '، و' + losses(bar.l) + '.');
  L.push('سجّل الفريق ' + goals(bar.gf) + ' واستقبل ' + goals(bar.ga) + '.');
}
if (top) {
  L.push('هداف الفريق في الدوري حتى الآن: ' + (top.ar || top.name) + ' بـ' + goals(top.s.totalGoals) + '.');
}

H('أرقام اللاعبين');
{
  const sq = (S.squad || []).filter((p) => p && p.s);
  const byAssist = sq.slice().sort((a, b) => (+b.s.goalAssists || 0) - (+a.s.goalAssists || 0))[0];
  const byApps = sq.slice().sort((a, b) => (+b.s.appearances || 0) - (+a.s.appearances || 0))[0];
  const byMins = sq.slice().sort((a, b) => (+b.s.minutes || 0) - (+a.s.minutes || 0))[0];
  if (byAssist && +byAssist.s.goalAssists > 0) L.push('الأكثر صناعة للأهداف في الدوري: ' + (byAssist.ar || byAssist.name) + ' بـ' + assists(byAssist.s.goalAssists) + '.');
  if (byApps) L.push('الأكثر مشاركة: ' + (byApps.ar || byApps.name) + ' بـ' + byApps.s.appearances + ' مباراة.');
  if (byMins) L.push('الأكثر دقائق لعبًا: ' + (byMins.ar || byMins.name) + ' بـ' + byMins.s.minutes + ' دقيقة.');
}

H('المباراة القادمة');
if (next) {
  L.push('المباراة القادمة: ' + next.home + ' ضد ' + next.away + '، ' + next.comp + '، ' + next.date + '، الساعة ' + t12(next.mecca) + ' بتوقيت مكة، على ' + next.venue + '.');
} else {
  L.push('لا مباراة قادمة معلنة في الجدول.');
}

H('خاتمة');
L.push('انتهت الحلقة. الأرقام من ترتيب الليجا على ESPN ومن بيانات الموقع، والنتائج من صفحة نتائج النادي.');
L.push('الحلقة القادمة بعد نهاية الجولة. شكرًا لاستماعكم.');

const spoken = L.filter((l) => l && !l.startsWith('## '));
const words = spoken.join(' ').split(/\s+/).filter(Boolean).length;
if (words > 800) { console.error('script is ' + words + ' words, over the 800 limit; tighten the sections'); process.exit(1); }

const out = path.join(root, 'podcast', 'ep-' + date + '.txt');
fs.writeFileSync(out, L.join('\n') + '\n');
console.log(out + ' — ' + spoken.length + ' sentences, ' + words + ' words, about ' + Math.round(words / 130) + ' min');
console.log('week: ' + window[window.length - 1] + ' to ' + date + ' | results ' + weekRes.length + ', news ' + weekNews.length + ', spoken news ' + newsPassages.length);
droppedResults.forEach((d) => console.log('  dropped result ' + d));
