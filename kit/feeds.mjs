// Usage: node feeds.mjs [siteDir] [hours]  -> prints JSON candidates (Barca-related, not yet in content.json). Context only: never copy text.
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const here = path.dirname(fileURLToPath(import.meta.url)); const site = path.resolve(process.argv[2] || path.join(here, '..')); const hours = +(process.argv[3] || 48);
const feeds = JSON.parse(fs.readFileSync(path.join(here, 'feeds.json'), 'utf8'));
let have = new Set(); try { const c = JSON.parse(fs.readFileSync(path.join(site, 'content.json'), 'utf8')); have = new Set((c.news || []).map((n) => n.href)); } catch {}
const KW = /برشلونة|برشلونه|برشا|بارسا|فليك|ليفاندوفسكي|رافينيا|يامال|بيدري|غافي|تير شتيغن|دي يونغ|Barcelona|Barça|Barca\b|Flick|Lewandowski|Raphinha|Lamine|Yamal|Pedri|Gavi|ter Stegen|De Jong|Camp Nou|Blaugrana/i;
const dec = (s) => s.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1').replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#0?39;|&apos;/g, "'").replace(/&#(\d+);/g, (_, n) => String.fromCharCode(+n)).replace(/\s+/g, ' ').trim();
const tag = (b, t) => { const m = b.match(new RegExp('<' + t + '(?:\\s[^>]*)?>([\\s\\S]*?)</' + t + '>', 'i')); return m ? dec(m[1]) : ''; };
async function one(f) {
  try {
    const r = await fetch(f.url, { headers: { 'User-Agent': 'BarcaTodayApp/1.0 (fan site)' }, signal: AbortSignal.timeout(15000), redirect: 'follow' });
    if (!r.ok) return { err: f.name + ' ' + r.status, items: [] };
    const x = await r.text(); const out = [];
    for (const m of x.matchAll(/<(item|entry)[\s>][\s\S]*?<\/\1>/gi)) {
      const b = m[0]; const title = tag(b, 'title');
      let link = tag(b, 'link'); if (!link) { const h = b.match(/<link[^>]*href=["']([^"']+)["']/i); link = h ? h[1] : ''; }
      const d = tag(b, 'pubDate') || tag(b, 'published') || tag(b, 'updated') || tag(b, 'dc:date');
      const snippet = (tag(b, 'description') || tag(b, 'summary') || tag(b, 'content:encoded')).slice(0, 220);
      out.push({ source: f.name, title, link, date: (d && !isNaN(new Date(d))) ? new Date(d).toISOString() : '', snippet });
    }
    return { items: out };
  } catch (e) { return { err: f.name + ' ' + (e.message || e), items: [] }; }
}
const res = await Promise.all(feeds.map(one)); const errs = res.map((r) => r.err).filter(Boolean);
const cut = Date.now() - hours * 3600e3; const seen = new Set(); const cands = [];
for (const it of res.flatMap((r) => r.items)) {
  if (!it.link || have.has(it.link) || seen.has(it.link)) continue;
  if (!KW.test(it.title + ' ' + it.snippet)) continue;
  if (it.date && +new Date(it.date) < cut) continue;
  seen.add(it.link); cands.push(it);
}
cands.sort((a, b) => (b.date || '').localeCompare(a.date || ''));
console.log(JSON.stringify({ checked_feeds: feeds.length, feed_errors: errs, count: cands.length, candidates: cands.slice(0, 200) }, null, 1));
