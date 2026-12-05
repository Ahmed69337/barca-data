#!/usr/bin/env node
/* Rivals news for rivals.json.
   scan  : node kit/rivals.mjs scan [siteDir] [hours]   -> JSON candidates (context only)
   build : node kit/rivals.mjs build [siteDir]          -> writes rivals.json from kit/rivals-drafts.json
   An item without a source and an href is dropped, never written. Text only:
   photo and photo_credit are stripped until we have a licensed image. */
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const mode = process.argv[2] || 'scan';
const site = path.resolve(process.argv[3] || path.join(here, '..'));
const hours = +(process.argv[4] || 24);
const TEAMS = [
  { id: 'real', name: 'ريال مدريد', short: 'ريال' },
  { id: 'atletico', name: 'أتلتيكو مدريد', short: 'أتلتيكو' },
];
const RX = {
  real: /real madrid|madridista|\bmadrid\b|bellingham|vinicius|vinícius|mbapp|ancelotti|mourinho|camavinga|valverde|rodrygo|tchouameni|courtois|carvajal|militao|militão|huijsen|trent|guler|güler/i,
  atletico: /atleti|atlético|atletico|simeone|griezmann|julian alvarez|julián álvarez|oblak|koke|llorente|sorloth|barrios|le normand|gallagher/i,
};
const dec = (s) => s.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1').replace(/<[^>]+>/g, ' ')
  .replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
  .replace(/&quot;/g, '"').replace(/&#0?39;|&apos;/g, "'").replace(/&#(\d+);/g, (_, n) => String.fromCharCode(+n))
  .replace(/\s+/g, ' ').trim();
const tag = (b, t) => { const m = b.match(new RegExp('<' + t + '(?:\\s[^>]*)?>([\\s\\S]*?)</' + t + '>', 'i')); return m ? dec(m[1]) : ''; };
const idFor = (team, href) => team + '-' + crypto.createHash('sha1').update(href).digest('hex').slice(0, 8);

function teamOf(link, title) {
  const m = /\/(real-madrid|atletico(?:-madrid)?)\//i.exec(link || '');
  if (m) return m[1].toLowerCase().startsWith('real') ? 'real' : 'atletico';
  // No team in the URL: the headline itself has to name exactly one of them,
  // otherwise the item is somebody else's story about a rival.
  const r = RX.real.test(title), a = RX.atletico.test(title);
  if (r && !a) return 'real';
  if (a && !r) return 'atletico';
  return null;
}

async function scan() {
  const feeds = JSON.parse(fs.readFileSync(path.join(here, 'rivals-feeds.json'), 'utf8'));
  let have = new Set();
  try {
    const j = JSON.parse(fs.readFileSync(path.join(site, 'rivals.json'), 'utf8'));
    have = new Set((j.items || []).map((i) => i.href));
  } catch {}
  // Hrefs already judged: duplicates of a story we carry, opinion pieces,
  // or somebody else's story. Kept here so the scan stops resurfacing them.
  try {
    for (const h of JSON.parse(fs.readFileSync(path.join(here, 'rivals-skip.json'), 'utf8'))) have.add(h);
  } catch {}
  const cut = Date.now() - hours * 3600e3;
  const out = [], errs = [];
  for (const f of feeds) {
    try {
      const r = await fetch(f.url, { headers: { 'User-Agent': 'Mozilla/5.0 (compatible; BarcaTodayApp/1.0; +https://barcatoday.github.io/barca-data/)' }, signal: AbortSignal.timeout(15000) });
      if (!r.ok) { errs.push(f.name + ' ' + r.status); continue; }
      const x = await r.text();
      for (const m of x.matchAll(/<(item|entry)[\s>][\s\S]*?<\/\1>/gi)) {
        const b = m[0];
        const title = tag(b, 'title');
        let link = tag(b, 'link');
        if (!link) { const h = b.match(/<link[^>]*href=["']([^"']+)["']/i); link = h ? h[1] : ''; }
        const d = tag(b, 'pubDate') || tag(b, 'published') || tag(b, 'updated') || tag(b, 'dc:date');
        const at = d && !isNaN(new Date(d)) ? new Date(d).toISOString() : '';
        const snippet = (tag(b, 'description') || tag(b, 'summary') || tag(b, 'content:encoded')).slice(0, 260);
        if (!link || !title) continue;
        if (at && +new Date(at) < cut) continue;
        if (have.has(link)) continue;
        const team = teamOf(link, title);
        if (!team) continue;
        out.push({ team, source: f.name, title, href: link, at, snippet });
      }
    } catch (e) { errs.push(f.name + ' ' + (e.message || e)); }
  }
  const seen = new Set();
  const uniq = out.filter((i) => (seen.has(i.href) ? false : (seen.add(i.href), true)))
    .sort((a, b) => (b.at || '').localeCompare(a.at || ''));
  console.log(JSON.stringify({ mode: 'scan', errors: errs, count: uniq.length, candidates: uniq }, null, 1));
}

function build() {
  const draftPath = path.join(here, 'rivals-drafts.json');
  const drafts = fs.existsSync(draftPath) ? JSON.parse(fs.readFileSync(draftPath, 'utf8')) : [];
  let prev = [];
  try { prev = JSON.parse(fs.readFileSync(path.join(site, 'rivals.json'), 'utf8')).items || []; } catch {}
  const byHref = new Map();
  const push = (it) => {
    if (!it || !it.href || !it.source || !it.title || !it.summary || !it.at) return false;
    if (!TEAMS.some((t) => t.id === it.team)) return false;
    if (isNaN(new Date(it.at))) return false;
    const clean = { id: it.id || idFor(it.team, it.href), team: it.team, title: String(it.title).trim(),
      summary: String(it.summary).trim(), at: new Date(it.at).toISOString(), source: String(it.source).trim(),
      href: String(it.href).trim() };
    if (it.comp) clean.comp = String(it.comp).trim();
    byHref.set(clean.href, clean);
    return true;
  };
  const dropped = [];
  // Existing items first, then the drafts, so a corrected draft wins over the
  // copy already in rivals.json instead of being overwritten by it.
  for (const it of prev) push(it);
  for (const it of drafts) { if (!push(it)) dropped.push(it && (it.href || it.title || '(no title)')); }
  const items = [];
  for (const t of TEAMS) {
    const mine = [...byHref.values()].filter((i) => i.team === t.id)
      .sort((a, b) => b.at.localeCompare(a.at)).slice(0, 12);
    items.push(...mine);
  }
  items.sort((a, b) => b.at.localeCompare(a.at));
  const out = { updated: new Date().toISOString().replace(/\.\d{3}Z$/, 'Z'), teams: TEAMS, items };
  fs.writeFileSync(path.join(site, 'rivals.json'), JSON.stringify(out, null, 1) + '\n');
  const counts = TEAMS.map((t) => t.id + ' ' + items.filter((i) => i.team === t.id).length).join(', ');
  console.log('rivals.json: ' + items.length + ' items (' + counts + ')' + (dropped.length ? '; dropped ' + dropped.length : ''));
}

if (mode === 'build') build(); else await scan();
