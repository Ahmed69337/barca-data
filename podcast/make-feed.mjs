#!/usr/bin/env node
/* Builds podcast.xml from podcast.json.
   Lists an episode only when its mp3 is on disk with the exact byte size in the
   manifest and the week has ended. A broken enclosure breaks the feed in every
   podcast app, so anything unverified is skipped and reported. */
import fs from 'node:fs';
import path from 'node:path';

const root = process.argv[2] ? path.resolve(process.argv[2]) : process.cwd();
const man = JSON.parse(fs.readFileSync(path.join(root, 'podcast.json'), 'utf8'));
const show = man.show || {};
const base = String(show.link || 'https://barcatoday.github.io/barca-data/').replace(/\/+$/, '') + '/';
const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Riyadh' }).format(new Date());
const esc = (s) => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&apos;');
const abs = (f) => base + String(f).replace(/^\/+/, '');

const kept = [];
const skipped = [];
for (const ep of (man.episodes || [])) {
  const why = [];
  const date = String((ep && ep.date) || '').slice(0, 10);
  if (!ep || !ep.id) why.push('no id');
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) why.push('bad date');
  else if (date > today) why.push('future week');
  if (!ep || !ep.file) why.push('no file');
  if (!(Number(ep && ep.bytes) > 0)) why.push('no bytes');
  if (!(Number(ep && ep.secs) > 0)) why.push('no secs');
  if (ep && ep.file) {
    const p = path.join(root, ep.file);
    if (!fs.existsSync(p)) why.push('file missing on disk');
    else {
      const sz = fs.statSync(p).size;
      if (Number(ep.bytes) > 0 && sz !== Number(ep.bytes)) why.push('size ' + sz + ' != manifest ' + ep.bytes);
    }
  }
  if (why.length) { skipped.push((ep && ep.id) || '(no id)' + ': ' + why.join(', ')); continue; }
  kept.push(Object.assign({}, ep, { date }));
}
kept.sort((a, b) => b.date.localeCompare(a.date));

const dur = (s) => {
  s = Math.round(+s || 0);
  const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), x = s % 60;
  return h ? h + ':' + String(m).padStart(2, '0') + ':' + String(x).padStart(2, '0') : m + ':' + String(x).padStart(2, '0');
};
const pub = (d) => new Date(d + 'T06:00:00+03:00').toUTCString();

const items = kept.map((ep) => [
  '    <item>',
  '      <title>' + esc(ep.title) + '</title>',
  '      <description>' + esc(ep.summary || '') + '</description>',
  '      <pubDate>' + pub(ep.date) + '</pubDate>',
  '      <guid isPermaLink="false">' + esc(base + 'podcast/' + ep.id) + '</guid>',
  '      <enclosure url="' + esc(abs(ep.file)) + '" length="' + Number(ep.bytes) + '" type="audio/mpeg"/>',
  '      <itunes:duration>' + dur(ep.secs) + '</itunes:duration>',
  '      <itunes:episodeType>full</itunes:episodeType>',
  '    </item>'
].join('\n')).join('\n');

const xml = '<?xml version="1.0" encoding="UTF-8"?>\n' +
'<rss version="2.0" xmlns:itunes="http://www.itunes.com/dtds/podcast-1.0.dtd" xmlns:atom="http://www.w3.org/2005/Atom">\n' +
'  <channel>\n' +
'    <title>' + esc(show.title) + '</title>\n' +
'    <link>' + esc(base) + '</link>\n' +
'    <description>' + esc(show.description || '') + '</description>\n' +
'    <language>' + esc(show.language || 'ar') + '</language>\n' +
'    <itunes:author>' + esc(show.author || '') + '</itunes:author>\n' +
'    <itunes:summary>' + esc(show.description || '') + '</itunes:summary>\n' +
'    <itunes:image href="' + esc(show.image || '') + '"/>\n' +
'    <itunes:category text="' + esc(show.category || 'Sports') + '"/>\n' +
'    <itunes:explicit>' + (show.explicit ? 'true' : 'false') + '</itunes:explicit>\n' +
'    <atom:link href="' + esc(base + 'podcast.xml') + '" rel="self" type="application/rss+xml"/>\n' +
'    <lastBuildDate>' + new Date().toUTCString() + '</lastBuildDate>\n' +
(items ? items + '\n' : '') +
'  </channel>\n' +
'</rss>\n';

fs.writeFileSync(path.join(root, 'podcast.xml'), xml);
console.log('podcast.xml: ' + kept.length + ' episode(s) listed, ' + skipped.length + ' skipped');
skipped.forEach((s) => console.log('  skipped ' + s));
