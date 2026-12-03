// Usage: node apply.mjs <siteDir> <patch.json>
// Fixtures use {cairo:'22:30', mecca:'23:30'} (Mecca = Asia/Riyadh, UTC+3; Cairo is UTC+2 in winter). 'checked' is ignored (auto).
// patch (new): addNews items may carry "body":[3-6 paragraphs in own Egyptian-Arabic words, rephrased from the source, no copied sentences]; "setBody":{"<newsId>":[paras]} fills older items.
// patch: { "addNews":[{category,title,summary,source,href,photo,date,featured?}], "set":{fixtures:[...],results:[...],copaNote:"",...}, "checked":"..." }
import fs from 'node:fs'; import path from 'node:path';
const site = path.resolve(process.argv[2]); const patch = JSON.parse(fs.readFileSync(process.argv[3], 'utf8'));
const cp = path.join(site, 'content.json'); const c = JSON.parse(fs.readFileSync(cp, 'utf8'));

// ---- photo rotation: neighbouring news items must not share a photo ----
const TOPICS = [[/أتلتيكو|اتلتيكو|atl[eé]tico|metropolitano|ميتروبوليتانو/i, ['metropolitano']],[/يامال|جمال|yamal|lamine/i, ['yamal','yamal2','yamal3','yamalwilliams','yamal4']],[/رافينيا|raphinha/i, ['raphinha','raphinha2']],[/بيدري|pedri/i, ['pedri','pedri2','pedri3','pedri4','pedri5']],[/جافي|gavi/i, ['gavi']],[/دي يونغ|دي يونج|de jong|frenkie|فرينكي/i, ['dejong','dejong2']],[/ليفاندوفسكي|lewandowski/i, ['lewandowski']],[/تير شتيغن|تير شتيجن|ter stegen/i, ['terstegen']],[/فيرمين|ferm[ií]n/i, ['fermin','fermin2']],[/أولمو|اولمو|olmo/i, ['olmo']],[/كوبارسي|cubars/i, ['cubarsi','cubarsi3']],[/كوندي|كوندييه|kound/i, ['kounde']],[/إريك غارسيا|اريك جارسيا|eric garc/i, ['ericgarcia']],[/ألفاريز|الفاريز|[aá]lvarez/i, ['alvarez']],[/راشفورد|rashford/i, ['rashford']],[/نيمار|neymar/i, ['neymar','neymar3','neymar4']],[/بيلينغهام|بيلنجهام|bellingham/i, ['bellingham','bellingham2']],[/رودري|rodri(?!g)/i, ['rodri']],[/سيميوني|simeone/i, ['simeone']],[/لابورتا|laporta/i, ['laporta']],[/فليك|flick/i, ['flick','flick2','flick3','flick4']],[/ليساندرو|lisandro/i, ['lisandro']],[/كريستنسن|كريستينسن|christensen/i, ['christensen']],[/فيران|ferran/i, ['ferranspain','ferranfrance']],[/نيكو ويليامز|nico williams/i, ['nico']],[/كامب نو|camp nou/i, ['campnou']],[/ميسي|messi/i, ['messi']],[/تشافي|xavi/i, ['xavi']],[/إنيستا|iniesta/i, ['iniesta']],[/كرويف|cruyff/i, ['cruyff']],[/بويول|puyol/i, ['puyol']],[/رونالدينيو|ronaldinho/i, ['ronaldinho']],[/غريزمان|جريزمان|griezmann/i, ['griezmann']]];
// RULE: the photo must show the person the story is about. Earliest name in the TITLE wins; then the summary; no match (or a player we have no licensed photo of, e.g. Balde) => neutral stadium photo. Never a wrong-player photo.
const NEUTRAL = ['campnou','campnou2','campnou3','campnou4','campnou5','campnou6','campnou7','campnou8','campnou9','campnou10'];
const CAP = 2; // soft cap: no photo more than twice site-wide while a correct alternative exists; never trade correctness for the cap
function pickPhoto(c, n, recent, use = {}) {
  const have = (k) => c.photos[k]; const bad = new Set(recent); const u = (k) => use[k] || 0;
  const rank = (text) => { const hits = []; for (const [re, ks] of TOPICS) { const m = re.exec(text || ''); if (m) hits.push([m.index, ks]); } const sec = (h) => ['flick','laporta','simeone','campnou','metropolitano'].includes(h[1][0]) ? 1 : 0; return hits.sort((a, b) => sec(a) - sec(b) || a[0] - b[0]).flatMap((h) => h[1]); };
  const cands = [...new Set([...rank(n.title), ...rank(n.summary)])].filter(have);
  const pool = cands.length ? cands : NEUTRAL.filter(have);
  if (!pool.length) return 'campnou';
  const score = (k) => (u(k) >= CAP ? 100 : 0) + (bad.has(k) ? 10 : 0) + u(k);
  return [...pool].sort((a, b) => score(a) - score(b))[0];
}
function rephoto(c) { const out = []; const use = {}; for (const n of c.news) { n.photo = pickPhoto(c, { ...n, photo: '' }, out.slice(-4), use); use[n.photo] = (use[n.photo] || 0) + 1; out.push(n.photo); } }
if (patch.setBody) { for (const [id, paras] of Object.entries(patch.setBody)) { const it = c.news.find((x) => String(x.id) === String(id)); if (it && Array.isArray(paras) && paras.length) it.body = paras.map(String); } }
if (patch.addNews?.length) {
  let id = Math.max(0, ...c.news.map((n) => n.id)) + 1;
  const add = patch.addNews.map((n) => { if (n.photo && !c.photos[n.photo]) throw new Error('unknown photo ' + n.photo); if (!n.href || !n.source || !n.title || !n.summary) throw new Error('news item missing field'); return { id: id++, category: n.category || 'الفريق', title: n.title, date: n.date || '', summary: n.summary, source: n.source, href: n.href, photo: n.photo, ...(Array.isArray(n.body) && n.body.length ? { body: n.body.map(String) } : {}), ...(n.featured ? { featured: true } : {}) }; });
  if (add.some((n) => n.featured)) c.news.forEach((n) => delete n.featured);
  c.news = [...add, ...c.news].slice(0, 120);
  { const out = c.news.slice(add.length, add.length + 4).map((x) => x.photo).reverse(); const hist = [...out]; add.forEach((n, idx) => {}); const seq = []; for (let i = add.length - 1; i >= 0; i--) { const nn = c.news[i]; nn.photo = pickPhoto(c, nn, [...hist, ...seq].slice(-4), (() => { const u = {}; c.news.forEach((x, ix) => { if (ix !== i && x.photo) u[x.photo] = (u[x.photo] || 0) + 1; }); return u; })()); seq.push(nn.photo); } }
  if (!c.news.some((n) => n.featured)) c.news[0].featured = true;
}
for (const [k, v] of Object.entries(patch.set || {})) c[k] = v;
if (patch.rephoto) rephoto(c);
// 'checked' is ignored now: the app shows updatedAt in Mecca time (Asia/Riyadh). CHECKED is only a fallback text.
c.CHECKED = new Intl.DateTimeFormat('ar-EG', { timeZone: 'Asia/Riyadh', weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', hour: 'numeric', minute: '2-digit', hour12: true, numberingSystem: 'latn', calendar: 'gregory' }).format(new Date()).replace('،', ' ') + ' بتوقيت مكة';
const sh = (t) => { const [h, mi] = String(t).split(':').map(Number); const x = (h * 60 + mi + 120) % 1440; return String(Math.floor(x / 60)).padStart(2, '0') + ':' + String(x % 60).padStart(2, '0'); };
for (const f of c.fixtures || []) { if (!f.mecca && f.spain) f.mecca = sh(f.spain); else if (!f.mecca && f.cairo) f.mecca = sh(String(f.cairo).split(':').map(Number).map((v,i)=>i?v:v-1).join(':')); delete f.spain; }
c.updatedAt = new Date().toISOString();
fs.writeFileSync(cp, JSON.stringify(c, null, 1));
fs.writeFileSync(path.join(site, 'data.js'), 'window.BARCA=' + JSON.stringify(c) + ';');
const sw = path.join(site, 'sw.js'); fs.writeFileSync(sw, fs.readFileSync(sw, 'utf8').replace(/const V='barca-[^']*'/, "const V='barca-" + Date.now().toString(36) + "'"));
console.log('applied; news now', c.news.length, 'photos', Object.keys(c.photos).join(','));
