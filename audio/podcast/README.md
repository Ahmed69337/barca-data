# Podcast audio files

One MP3 per episode, named for the Saturday the week ends on:

    audio/podcast/ep-YYYY-MM-DD.mp3

Each file must be committed together with its entry in `podcast.json` at the repo
root. The entry needs the real byte size and the real duration of the final
stitched file:

    {"id":"ep-2026-12-05","date":"2026-12-05","title":"…","summary":"…",
     "file":"audio/podcast/ep-2026-12-05.mp3","bytes":9876543,"secs":412,
     "script":"podcast/ep-2026-12-05.txt"}

After adding the mp3 and the entry, rebuild the feed so podcast apps see it:

    node podcast/make-feed.mjs .

The feed lists an episode only when the file exists with the exact size in the
manifest, so a wrong `bytes` keeps an episode out of the feed rather than
breaking every podcast app.

The episode script is generated from the site's own data:

    node podcast/make-script.mjs --date 2026-12-05
