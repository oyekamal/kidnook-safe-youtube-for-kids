# Kidnook, web app

A parental-control whitelist for YouTube that runs in a browser. A parent pastes the YouTube videos, Shorts, playlists and channels they approve. The child sees only those, in a layout that feels like YouTube, played in YouTube's own embedded player. Everything is stored in the browser: no account, no server, no analytics, no ads.

> Not affiliated with or endorsed by YouTube or Google. Kidnook uses its own name, logo and icons.

![Home](docs/screens/home-1440x900.png)

## Run it

```bash
cd web
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check, then build to dist/
npm run preview    # serve the built app
npm test           # unit tests (Vitest)
```

Needs Node 20 or newer. The PIN uses `crypto.subtle`, which browsers only offer on `https://` or `http://localhost`. Serve the built `dist/` over HTTPS if you host it.

## First run

1. Make a 4-digit PIN (stored as a salted SHA-256 hash in `localStorage`).
2. Add up to 4 children (name, colour, age band).
3. Paste a link, or press **Try with sample videos** (18 real videos and Shorts from children's channels; it also switches Shorts on).

The grown-ups area sits behind a gate: hold the lock for 3 seconds, then enter the PIN. The child side has a "Grown-ups" button for it. When the daily limit is reached, the child sees "Time for a break" and a grown-up can add 5 minutes behind the gate.

## What it does

| Area | Notes |
|---|---|
| Parent gate | Hold 3 s, then PIN. 5 wrong tries lock the keypad for 30 s. |
| Add content | Parses `watch?v=`, `youtu.be/`, `/shorts/`, `/embed/`, `/live/`, `playlist?list=`, `/@handle`, `/channel/UC…`, `/c/…`, `/user/…`. Shows a preview card, you pick the children. |
| Library | List, remove, mark each video Long or Short, change which children see it. |
| Per child | Daily limit (default 60 min, counts only seconds the player reports as PLAYING), Shorts on/off (default off), Shorts per visit (default 10), play next approved video (default off, 5-second countdown). |
| Child side | Profile picker, home grid with channel chips and a Shorts shelf, watch page with the official player and "More from your shelf", Shorts reel (one 9:16 player at a time, buttons, arrow keys, wheel and swipe outside the player, ends on "That's all"), channel page, search of the approved shelf only. |
| Player rules | Embed is `youtube-nocookie.com` through the IFrame API, `playsinline`, `rel=0`, `modestbranding`. Nothing is drawn over the player. When a video ends, the player is removed and our "All done" panel takes its place. |

## Getting video data, and the honest limits

- **Single videos and Shorts need no key.** Thumbnails come from `i.ytimg.com`. Title and channel come from YouTube's official oEmbed endpoint, which answers browser requests (CORS allows it; checked from a real browser on 2026-12-06). If oEmbed ever fails, the parent types the title.
- **Channels and playlists need a YouTube Data API v3 key.** Create one in the [Google Cloud console](https://developers.google.com/youtube/v3/getting-started) (enable "YouTube Data API v3"), then paste it in **Grown-ups, Settings**. It is stored in this browser only (`localStorage`), never in the repo, and is sent only to `googleapis.com`. With a key the app resolves `@handle`, reads the uploads playlist, reads durations, and marks videos of 180 seconds or less as Shorts (the parent can flip any video).
- **Length limits.** A channel or playlist adds its newest 150 items. Videos that are private, live, or block embedding are skipped.
- **Freshness.** Channel and playlist lists are refreshed at most once a day when the app opens (with a key). Cached YouTube metadata older than 30 days is deleted and the video is hidden until it refreshes. Single-video titles are re-fetched from oEmbed after 20 days.
- **Without a key** the app says so plainly and links to Google's instructions. No scraping, no RSS, no proxies.
- **Some videos will not play.** Owners can block embedding; YouTube may also restrict a video by country or age. The child sees "This one can't play here".
- **Not a lock.** This is a web page. A child with browser skills can open other tabs, clear storage, or visit youtube.com. It helps a parent choose what is shown; it does not stop a determined child. Run it in a kiosk or guided-access browser profile for stronger control.
- **Time counts per browser.** Limits are kept in this browser's storage. A second device, a private window or cleared storage starts again.
- **Age band** (Little 3 to 5, Big 6 to 12) currently only makes the home grid tiles larger for Little.
- **English only** for now. The layout uses logical CSS properties (`margin-inline`, `inset-inline`) so right-to-left Urdu can be added.

## Code map

```
src/lib/        urlParser, pin, shortsClassifier, timeLimit (all unit-tested), youtube (oEmbed + Data API),
                freshness (30-day rule), sync (refresh), store (localStorage state), demo (verified sample ids)
src/ui/         YouTubePlayer (IFrame API), Gate, Logo, Avatar, Icons
src/child/      the YouTube-like child side
src/parent/     setup wizard, library, add link, children, settings
src/styles.css  design tokens as CSS variables, then components
```

Sample videos in `src/lib/demo.ts` were each checked with the oEmbed endpoint (HTTP 200) before being kept.

## Screens

`docs/screens/` holds screenshots taken from the production build at 1440x900 and 390x844.
