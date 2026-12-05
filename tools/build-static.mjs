#!/usr/bin/env node
/* يبني الطبقة الثابتة للموقع من content.json:
   صفحة HTML لكل خبر، صفحات فهرس قابلة للزحف، sitemap.xml، وقائمة احتياطية في index.html.
   لا يلمس content.json ولا data.js، ولا يحتاج إنترنت. التشغيل: node tools/build-static.mjs */
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const BASE = 'https://barcatoday.github.io/barca-data/';
const ADS = 'ca-pub-9954386571014623';
const PER_PAGE = 24;
const FALLBACK_COUNT = 20;
const SITE = 'برشلونة اليوم';

const read = (p) => fs.readFileSync(path.join(ROOT, p), 'utf8');
const CHANGED = [];
const write = (p, s) => {
  const abs = path.join(ROOT, p);
  fs.mkdirSync(path.dirname(abs), { recursive: true });
  let prev = null;
  try { prev = fs.readFileSync(abs, 'utf8'); } catch (e) {}
  if (prev !== s) { fs.writeFileSync(abs, s); CHANGED.push(p); }
};
const esc = (s) => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const C = JSON.parse(read('content.json'));
const PH = C.photos || {};
const news = (C.news || []).filter((n) => n && n.id != null && n.title)
  .slice().sort((a, b) => (Date.parse(b.at) || 0) - (Date.parse(a.at) || 0));

const fmtDate = (at) => {
  const t = Date.parse(at);
  if (isNaN(t)) return '';
  return new Intl.DateTimeFormat('ar-EG', { timeZone: 'Asia/Riyadh', weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', hour: 'numeric', minute: '2-digit', hour12: true, numberingSystem: 'latn', calendar: 'gregory' })
    .format(new Date(t)).replace(/،/g, ' ').replace(/\s+/g, ' ').trim();
};
const isoDay = (at) => { const t = Date.parse(at); return isNaN(t) ? '' : new Date(t).toISOString().slice(0, 10); };
const photoOf = (n) => { const p = n.photo && PH[n.photo]; return p && p.src ? p : null; };
const bodyParas = (n) => (Array.isArray(n.body) ? n.body : String(n.body || '').split(/\n+/)).map((x) => String(x).trim()).filter(Boolean);
const cut = (s, n) => { s = String(s || '').replace(/\s+/g, ' ').trim(); return s.length <= n ? s : s.slice(0, s.lastIndexOf(' ', n) > 40 ? s.lastIndexOf(' ', n) : n) + '…'; };

const CSS = `
:root{--ink:#12161f;--mut:#5b6472;--line:#e4e1da;--paper:#fbfaf8;--garnet:#A50044;--blue:#004D98}
*{box-sizing:border-box}
body{margin:0;background:var(--paper);color:var(--ink);font:16px/1.9 "Segoe UI",Tahoma,system-ui,sans-serif}
a{color:var(--garnet);text-decoration:none}
a:hover{text-decoration:underline}
.sh{border-bottom:1px solid var(--line);background:#fff}
.sh .w{max-width:820px;margin:0 auto;padding:12px 18px;display:flex;gap:14px;align-items:center;justify-content:space-between;flex-wrap:wrap}
.sh b{font-size:19px}
.sh nav a{font-size:13.5px;color:var(--mut);margin-inline-start:12px}
main{max-width:820px;margin:0 auto;padding:22px 18px 40px}
h1{font-size:27px;line-height:1.5;margin:10px 0 12px}
.meta{color:var(--mut);font-size:13px;margin:0 0 16px}
.meta span+span::before{content:" · ";color:#b9b3a8}
figure{margin:0 0 18px}
figure img{width:100%;height:auto;border-radius:10px;display:block}
figcaption{font-size:11.5px;color:var(--mut);margin-top:6px}
.lede{font-size:17.5px;font-weight:600;line-height:1.85;margin:0 0 14px}
article p{margin:0 0 14px}
.src{border-top:1px solid var(--line);margin-top:22px;padding-top:14px;font-size:13.5px;color:var(--mut)}
.app{display:inline-block;margin-top:14px;background:linear-gradient(135deg,var(--blue),var(--garnet));color:#fff;padding:10px 20px;border-radius:999px;font-size:14px;font-weight:600}
.app:hover{text-decoration:none;opacity:.92}
aside{margin-top:34px;border-top:1px solid var(--line);padding-top:16px}
aside h2{font-size:15px;margin:0 0 10px}
aside ul{list-style:none;padding:0;margin:0}
aside li{padding:9px 0;border-bottom:1px solid var(--line);font-size:14.5px}
aside li:last-child{border:0}
footer{border-top:1px solid var(--line);background:#fff;color:var(--mut);font-size:12.5px}
footer .w{max-width:820px;margin:0 auto;padding:16px 18px}
.grid{list-style:none;padding:0;margin:0}
.grid li{padding:14px 0;border-bottom:1px solid var(--line)}
.grid b{display:block;font-size:16.5px;line-height:1.6}
.grid small{color:var(--mut);font-size:12.5px}
.pg{display:flex;gap:10px;margin-top:20px;flex-wrap:wrap;font-size:14px}
`;

const head = (o) => `<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(o.title)}</title>
<meta name="description" content="${esc(o.desc)}">
<link rel="canonical" href="${esc(o.canonical)}">
<meta property="og:type" content="${o.type || 'article'}">
<meta property="og:site_name" content="${esc(SITE)}">
<meta property="og:title" content="${esc(o.title)}">
<meta property="og:description" content="${esc(o.desc)}">
<meta property="og:url" content="${esc(o.canonical)}">
${o.image ? `<meta property="og:image" content="${esc(o.image)}">\n` : ''}<meta name="twitter:card" content="summary_large_image">
<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADS}" crossorigin="anonymous"></script>
${o.jsonld ? `<script type="application/ld+json">${JSON.stringify(o.jsonld)}</script>\n` : ''}<link rel="stylesheet" href="${o.css}">
</head>
<body>
<header class="sh"><div class="w"><b>${esc(SITE)}</b><nav><a href="${o.home}">الرئيسية</a><a href="${o.newsHome}">كل الأخبار</a><a href="${o.appHome}">التطبيق</a></nav></div></header>
<main>
`;
const foot = (o) => `</main>
<footer><div class="w">${esc(SITE)} — تطبيق مشجعين غير رسمي وغير تابع للنادي. الأخبار من مصادرها المذكورة مع رابط كل خبر، والصور من ويكيميديا كومنز بترخيصها المذكور أسفل كل صورة.</div></footer>
</body>
</html>
`;

function articlePage(n, latest) {
  const p = photoOf(n);
  const canon = BASE + 'article/' + n.id + '.html';
  const paras = bodyParas(n).length ? bodyParas(n) : (n.summary ? [String(n.summary)] : []);
  const ld = {
    '@context': 'https://schema.org', '@type': 'NewsArticle',
    headline: n.title, datePublished: n.at, dateModified: n.at, inLanguage: 'ar',
    mainEntityOfPage: canon, articleSection: n.category || '',
    publisher: { '@type': 'Organization', name: SITE },
    isBasedOn: n.href || undefined
  };
  if (p) ld.image = [BASE + p.src];
  const meta = [fmtDate(n.at), n.category, n.source && `<a href="${esc(n.href || '#')}" target="_blank" rel="noopener">${esc(n.source)}</a>`].filter(Boolean);
  const html = head({ title: n.title + ' | ' + SITE, desc: cut(n.summary || paras[0] || n.title, 155), canonical: canon, image: p ? BASE + p.src : '', css: '../static.css', home: '../index.html', newsHome: 'index.html', appHome: '../#/news', jsonld: ld })
    + `<article>\n<h1>${esc(n.title)}</h1>\n<p class="meta"><span>${esc(meta[0] || '')}</span>${meta[1] ? `<span>${esc(meta[1])}</span>` : ''}${meta[2] ? `<span>${meta[2]}</span>` : ''}</p>\n`
    + (p ? `<figure><img src="../${esc(p.src)}" alt="${esc(p.alt || n.title)}" loading="eager">${p.author ? `<figcaption>صورة: ${esc(p.who || '')}، ${esc(p.author)}${p.license ? ' · ' + esc(p.license) : ''}${p.page ? ` · <a href="${esc(p.page)}" target="_blank" rel="noopener">ويكيميديا</a>` : ''}</figcaption>` : ''}</figure>\n` : '')
    + paras.map((x) => `<p>${esc(x)}</p>`).join('\n') + '\n'
    + ((n.context && n.context.length) ? `<aside class="key"><b>سياق وأرقام</b><ul>${n.context.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></aside>\n` : '')
    + `<p class="src">المصدر: <bdi>${esc(n.source || '')}</bdi> · الصياغة لنا${n.href ? ` — <a href="${esc(n.href)}" target="_blank" rel="noopener">الخبر الأصلي لدى المصدر ↗</a>` : ''}</p>\n`
    + `<a class="app" href="../#/article/${esc(n.id)}">افتح في التطبيق</a>\n</article>\n`
    + `<aside><h2>أحدث الأخبار</h2><ul>` + latest.map((x) => `<li><a href="${esc(x.id)}.html">${esc(x.title)}</a></li>`).join('') + `</ul></aside>\n`
    + foot({});
  return html;
}

function hubPage(items, pageNo, pages) {
  const isFirst = pageNo === 1;
  const canon = BASE + 'article/' + (isFirst ? '' : 'page-' + pageNo + '.html');
  const list = items.map((n) => `<li><a href="${esc(n.id)}.html"><b>${esc(n.title)}</b></a><small>${esc(fmtDate(n.at))}${n.source ? ' · ' + esc(n.source) : ''}</small></li>`).join('');
  const pager = [];
  for (let i = 1; i <= pages; i++) {
    if (i === pageNo) continue;
    pager.push(`<a href="${i === 1 ? 'index.html' : 'page-' + i + '.html'}">صفحة ${i}</a>`);
  }
  return head({ title: (isFirst ? 'كل أخبار برشلونة' : 'أخبار برشلونة — صفحة ' + pageNo) + ' | ' + SITE, desc: 'أحدث أخبار برشلونة بالعربي، كل خبر بمصدره ورابطه الأصلي.', canonical: canon, type: 'website', css: '../static.css', home: '../index.html', newsHome: 'index.html', appHome: '../#/news' })
    + `<h1>${isFirst ? 'كل أخبار برشلونة' : 'أخبار برشلونة — صفحة ' + pageNo}</h1>\n<p class="meta"><span>${items.length} خبر في هذه الصفحة</span></p>\n<ul class="grid">${list}</ul>\n`
    + (pages > 1 ? `<div class="pg">${pager.join(' ')}</div>\n` : '')
    + foot({});
}

const latestFive = news.slice(0, 5);
let written = 0;
for (const n of news) { write('article/' + n.id + '.html', articlePage(n, latestFive)); written++; }

const pages = Math.max(1, Math.ceil(news.length / PER_PAGE));
for (let p = 1; p <= pages; p++) {
  const items = news.slice((p - 1) * PER_PAGE, p * PER_PAGE);
  write('article/' + (p === 1 ? 'index.html' : 'page-' + p + '.html'), hubPage(items, p, pages));
}

// prune pages for ids that no longer exist
let pruned = 0;
for (const f of fs.readdirSync(path.join(ROOT, 'article'))) {
  const m = /^(\d+)\.html$/.exec(f);
  if (m && !news.some((n) => String(n.id) === m[1])) { fs.unlinkSync(path.join(ROOT, 'article', f)); pruned++; }
}

// sitemap
const ALT = '<xhtml:link rel="alternate" hreflang="ar" href="' + BASE + '"/><xhtml:link rel="alternate" hreflang="en" href="' + BASE + '?lang=en"/><xhtml:link rel="alternate" hreflang="x-default" href="' + BASE + '"/>';
const urls = [{ loc: BASE, lastmod: isoDay(news[0] && news[0].at), freq: 'hourly', pr: '1.0', alt: true },
  { loc: BASE + '?lang=en', lastmod: isoDay(news[0] && news[0].at), freq: 'hourly', pr: '0.8', alt: true }];
for (let p = 1; p <= pages; p++) urls.push({ loc: BASE + 'article/' + (p === 1 ? '' : 'page-' + p + '.html'), lastmod: isoDay(news[(p - 1) * PER_PAGE] && news[(p - 1) * PER_PAGE].at), freq: 'hourly', pr: p === 1 ? '0.9' : '0.4' });
for (const n of news) urls.push({ loc: BASE + 'article/' + n.id + '.html', lastmod: isoDay(n.at), freq: 'weekly', pr: '0.8' });
write('sitemap.xml', '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n'
  + urls.map((u) => `<url><loc>${esc(u.loc)}</loc>${u.lastmod ? `<lastmod>${u.lastmod}</lastmod>` : ''}<changefreq>${u.freq}</changefreq><priority>${u.pr}</priority>${u.alt ? ALT : ''}</url>`).join('\n')
  + '\n</urlset>\n');

// crawlable headlines inside the SPA root: progressive enhancement, replaced by the app's own render
const idxPath = path.join(ROOT, 'index.html');
let idx = fs.readFileSync(idxPath, 'utf8');
const START = '<!-- seo-fallback:start -->';
const END = '<!-- seo-fallback:end -->';
const block = START + '\n<section id="seo-fallback" style="max-width:820px;margin:0 auto;padding:18px">\n<h1 style="font-size:22px;margin:0 0 12px">أحدث أخبار برشلونة</h1>\n<ul style="list-style:none;padding:0;margin:0">\n'
  + news.slice(0, FALLBACK_COUNT).map((n) => `<li style="padding:9px 0;border-bottom:1px solid #e4e1da"><a href="article/${esc(n.id)}.html" style="color:#A50044;text-decoration:none;font-weight:600">${esc(n.title)}</a><br><small style="color:#5b6472">${esc(fmtDate(n.at))}${n.source ? ' · ' + esc(n.source) : ''}</small></li>`).join('\n')
  + `\n</ul>\n<p style="font-size:14px;margin-top:14px"><a href="article/index.html" style="color:#A50044">كل الأخبار</a></p>\n</section>\n` + END;
if (idx.includes(START)) idx = idx.replace(new RegExp(START + '[\\s\\S]*?' + END), block);
else idx = idx.replace('<div id="app">', '<div id="app">\n' + block);

// no-JS visitors must be able to reach those headlines: the fixed splash only
// clears today because app.js hides it, so give it a pure-CSS exit as well.
const S0 = '<!-- seo-splash:start -->';
const S1 = '<!-- seo-splash:end -->';
const splashCss = S0 + '<style>@keyframes seo-splash-out{to{opacity:0;visibility:hidden}}#splash{animation:seo-splash-out .4s ease 2.2s forwards}</style>' + S1;
if (idx.includes(S0)) idx = idx.replace(new RegExp(S0 + '[\\s\\S]*?' + S1), splashCss);
else idx = idx.replace('</head>', splashCss + '\n</head>');
// Search Console verification: the property is verified off this exact meta
// tag in the head. Every regeneration must keep it, so re-add it if a future
// template or edit drops it, and stop the build if the head itself is gone.
const VERIFY_TAG = '<meta name="google-site-verification" content="UMtQUTqZ96gi3mfJOHq_kZeMY70cRA_VPE6xCemc074" />';
if (!idx.includes('google-site-verification')) {
  if (!idx.includes('<meta charset="utf-8">')) {
    throw new Error('index.html lost its <meta charset="utf-8">; refusing to publish without the Search Console verification tag');
  }
  idx = idx.replace('<meta charset="utf-8">', '<meta charset="utf-8">\n' + VERIFY_TAG);
  console.log('build-static: WARNING re-added the Search Console verification tag to index.html');
}
if (fs.readFileSync(idxPath, 'utf8') !== idx) { fs.writeFileSync(idxPath, idx); CHANGED.push('index.html'); }

// ads.js: publisher id only, ads stay off
let ads = read('ads.js');
ads = ads.replace(/^window\.ADS=\{.*\};$/m, "window.ADS={enabled:false,client:'" + ADS + "',slots:{news:'',article:''}};");
write('ads.js', ads);

write('static.css', CSS.trim() + '\n');
if (process.argv.includes('--changed')) console.log(CHANGED.join('\n'));
console.log('static: ' + written + ' article page(s), ' + pages + ' hub page(s), sitemap ' + urls.length + ' url(s), pruned ' + pruned);
