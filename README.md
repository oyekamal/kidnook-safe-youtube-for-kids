<p align="center"><img src="web/public/icon-512.png" width="96" alt="Kidnook logo"></p>

# Kidnook: Safe YouTube Videos for Kids, a Free YouTube Kids Alternative

[![Try it live, free in your browser](https://img.shields.io/badge/%E2%96%B6%20Try%20it%20live-free%20in%20your%20browser-5148E0?style=for-the-badge)](https://oyekamal.github.io/kidnook-safe-youtube-for-kids/)

**Kidnook is a free, open-source, parent-controlled YouTube app for kids. Parents whitelist the exact YouTube videos, Shorts and trusted channels their child may watch; the child sees only that approved shelf.** It looks like YouTube (home, watch page, swipeable Shorts reel) but has no recommendations, no endless scroll and no autoplay by default: the shelf has a last page and the reel has a last Short. Free and open source, no accounts, no analytics, and Kidnook adds no ads of its own (videos play in YouTube's official player, which may show YouTube's ads).

### ▶ Try it now: **https://oyekamal.github.io/kidnook-safe-youtube-for-kids/**

Open it in any browser, make a parent PIN, add a child, then press "Try with sample videos" or pick from the 64 trusted channels. Nothing to install.

**Good for:** parents who want safe YouTube for toddlers and young kids, a way to whitelist YouTube channels, a YouTube Kids "approved content only" alternative that is easier to fill, YouTube without Shorts or recommendations (or with only approved Shorts), and teachers or schools building a safe video list.

> Not affiliated with or endorsed by YouTube or Google.

<table>
<tr>
<td valign="top"><img src="web/docs/screens/home-390x844.png" width="190" alt="Child home: approved videos and Shorts"><br><sub>Child home</sub></td>
<td valign="top"><img src="web/docs/screens/shorts-reel-390x844.png" width="190" alt="Shorts reel that swipes like YouTube Shorts"><br><sub>Shorts reel (swipe up)</sub></td>
<td valign="top"><img src="web/docs/screens/add-videos-390x844.png" width="190" alt="Parent adds a link or picks a trusted channel"><br><sub>Parent: add a link or pick a channel</sub></td>
<td valign="top"><img src="web/docs/screens/review-sheet-390x844.png" width="190" alt="Review a channel's videos before adding"><br><sub>Review before adding</sub></td>
</tr>
</table>

These are screenshots of the real web app. More, at phone and desktop sizes: [web/docs/screens/](web/docs/screens/).

> **Picking this up?** Read [docs/HANDOFF.md](docs/HANDOFF.md) first: current state, what was checked, and the next steps.

## Status

**The web app is live and works end to end. The Android app comes next.** (The owner chose web first on 2026-12-06 so anyone can use it in a browser.)

| Works today (web) | Not yet |
|---|---|
| Parent area behind a 3-second hold plus a 4-digit PIN | Adding a whole channel or playlist beyond its vetted examples needs a YouTube Data API key; that path is written but not yet tested against the real API |
| Up to 4 child profiles with animal avatars | Android app (planned, see below) |
| Add any video or Short by pasting its link; title and channel come from YouTube's oEmbed, no key needed | Urdu interface (layout is ready for right-to-left; text not translated yet) |
| **64 trusted educational channels in 12 categories**, filter by age and language, review every video and Short before adding | Native Urdu review, legal review of [PRIVACY.md](PRIVACY.md) |
| YouTube-style home with channel and category chips, watch page, channel page, search of the approved shelf | Tests with real children and parents |
| Shorts reel that swipes like YouTube Shorts (vertical snap, one Short at a time) and ends on a "That's all" card | |
| Per-child daily time limit, "Time for a break" screen, +5 minutes behind the PIN | |
| "All done" screen after each video; autoplay of the next approved video only if the parent turns it on | |
| **Seven calm learning games**, with a sound-blending game: [docs/GAMES.md](docs/GAMES.md). No internet needed, no scores, no ads, a switch per child | |
| Light and dark theme; everything stored in this browser only | |

A web page cannot lock a child in the way an app can, so on the web a child can still leave the tab. The Android app will add screen pinning.

## Trusted channels

Parents can add any link, but most will start from the catalog: 64 channels in 12 categories (science and nature, maths, reading and phonics, English, Urdu, stories, art and making, music and movement, history and world, coding, feelings and life skills, yoga and calm). Each was chosen for a real teaching aim, age fit and calm pacing; fast-paced channels built to hook children were left out, with reasons. Every example video id was checked against YouTube. Criteria, sources and the rejected list: [docs/research/channel-catalog.md](docs/research/channel-catalog.md). Urdu coverage is thin; suggestions are welcome.

## Run it yourself

```bash
cd web
npm install
npm run dev      # local server
npm test         # unit tests (Vitest)
npm run build    # production build in web/dist
```

Every push to `main` that changes `web/` deploys to GitHub Pages ([workflow](.github/workflows/pages.yml)). How to add a YouTube Data API key and the honest limits: [web/README.md](web/README.md).

## Why it exists

Many parents want their child to watch a few good channels, not whatever the feed serves next. YouTube Kids has an "approved content only" mode, but parents say adding channels to it is hard, and searches like "youtube kids approved content not working" show it. The whitelist apps we found limit the free tier or charge (up to $14.99 per child per month), and none of them offers Urdu. We want a free, open option, in English and Urdu, that keeps its data on the parent's own device.

## How it works

1. A parent opens the grown-ups area (hold, then PIN) and pastes a YouTube video, Short, playlist or channel link, or picks a trusted channel and reviews its videos.
2. The parent chooses which children get it.
3. The child picks their avatar on "Who's watching?" and sees only their shelf.
4. A tap plays the video in YouTube's official embedded player. When it ends, an "All done" screen appears. Shorts play in a reel that stops after the session count.

## Android app (next)

Planned, not yet in code: Kotlin and Jetpack Compose, [android-youtube-player](https://github.com/PierfrancescoSoffritti/android-youtube-player) (MIT) around YouTube's official player, Room and DataStore for local storage, WorkManager for the daily refresh, and screen pinning (`startLockTask`) for kid mode. Details: [docs/PLAN.md](docs/PLAN.md) section 6 and the [roadmap](docs/PLAN.md#9-roadmap).

## What it will never do

- No ads of our own and no ad SDKs (YouTube's player may show its own ads). No analytics. No accounts. Our code sends no child data anywhere. (YouTube's player receives data when it plays a video; the privacy policy says so.)
- No hiding, blocking or disabling of YouTube's ads or of the links inside YouTube's player.
- No recommendations, comments or endless scroll, and no Shorts the parent did not pick. Autoplay of the next approved video is off by default; a parent can turn it on per child. In the reel the child swipes or presses Next, and the reel ends after the session count (default 10) with a "That's all" card.
- No downloading or extracting YouTube video (NewPipe or yt-dlp style), and no offline copies of YouTube video.
- No overlay in front of the player.
- No background or audio-only play.
- No claim that it is "100% safe" or that a child cannot leave the app. A parent chooses the channels. Our trusted list is a starting point, not a guarantee: a channel can still have videos a parent would not like, so the parent reviews before adding.

The reasons are in [CONTRIBUTING.md](CONTRIBUTING.md#policy-rules-and-why-they-exist).

## How it compares

Based on store listings and web pages read on 2026-11-30, **not on hands-on tests**. Listings are marketing and may be out of date. "?" means we did not find it. Full notes and sources: [docs/research/competitors-deep.md](docs/research/competitors-deep.md).

| App | Android | Free tier | Add by pasting a link | Urdu | Open source |
|---|---|---|---|---|---|
| Kidnook | Web now, Android planned | Free, no limits | Yes | Planned | Yes (MIT) |
| WhitelistVideo | Yes | 1 child, 2 channels | ? | No | No |
| Streamu | Yes | 14-day trial only | Yes (newer version) | No | No |
| Kivvie | Yes | 1 child, 5 channels | Yes (video link) | No | No |
| WatchSafe | Yes | None | ? | No | No |
| TinyTuber Kids | Yes | 1 child, 20 videos | Yes | ? | No |
| YouTube Kids, "approved content only" | Yes | Free | No (share from YouTube) | Yes | No |
| degipe/YouTubeWhitelist | Yes | Free | Yes | ? | Yes (GPL-3.0) |

Urdu interface text is not done yet.

## Project layout

```
README.md  CONTRIBUTING.md  CODE_OF_CONDUCT.md  SECURITY.md  PRIVACY.md  LICENSE
.github/                  issue forms, PR template, Pages deploy workflow
web/                      the web app (Vite, React, TypeScript)
  src/child/              child screens: home, watch, Shorts reel, channel
  src/parent/             parent screens: setup, gate, add videos, library, settings
  src/lib/                link parser, PIN hash, time limits, YouTube data, store
  src/data/catalog.json   the 64 trusted channels
  docs/screens/           screenshots of the real app
docs/
  PLAN.md                 product plan, including the Android plan
  HANDOFF.md              current state and next steps
  research/               research, including channel-catalog.md
```

## FAQ

**How do I let my child watch only approved YouTube videos?** Paste a video, Short or channel link in the parent area, or pick from the trusted channels. The child profile shows only what you approved.

**What is a safe YouTube alternative for kids that only shows videos I approve?** Kidnook. The child sees only the videos, channels and playlists a parent added: no recommendations, no feed, no account, and the child's search only searches the parent's picks.

**Can I set daily screen time limits on YouTube videos?** Yes. Each child has a daily limit (60 minutes by default); when it runs out an "all done" screen shows until tomorrow, unless a parent adds 5 minutes.

**Is it a YouTube Kids alternative?** Yes. YouTube Kids has an "approved content only" mode, but parents find it hard to fill. Kidnook is free, open source, works in the browser and keeps its data on your own device.

**How do I block YouTube Shorts for my kids?** Shorts are off by default. When a parent turns them on, only approved Shorts play, in a reel that ends after 10 per session (changeable). There is no Shorts feed.

**Does it cost anything or track my child?** No. Free, no accounts, no analytics, no ads added by Kidnook. See [PRIVACY.md](PRIVACY.md).

**Does it work in Urdu?** The channel catalog includes Urdu channels; the Urdu interface is planned. Help is welcome.

## Add your own: contribute channels, translations and code

This project is open for everyone. The easiest first contribution is a **trusted channel**: suggest a calm, educational, age-appropriate channel with a reason, following [docs/research/channel-catalog.md](docs/research/channel-catalog.md), or edit `web/src/data/catalog.json`. Also welcome: Urdu and other translations, design review, tests with real families, and bug reports. Start with [CONTRIBUTING.md](CONTRIBUTING.md) and open an issue or pull request.

If you find Kidnook useful, star the repo so other parents and teachers can find it.

## How to contribute

You can help today without writing code: check research claims, review the Urdu text, review the design, read the policies. See [CONTRIBUTING.md](CONTRIBUTING.md). Please read the [code of conduct](CODE_OF_CONDUCT.md). To report a way a child could escape the app or see unapproved content, follow [SECURITY.md](SECURITY.md).

## Roadmap

The roadmap is in [docs/PLAN.md](docs/PLAN.md#9-roadmap) (milestones M0 to v1.0, each with an exit test). [docs/ROADMAP.md](docs/ROADMAP.md) points there.

## Licence

[MIT](LICENSE).

## Credits

- Phonics sounds in the games: CSTR VCTK Corpus 0.92, CC BY 4.0 (`web/public/games/sounds/CREDITS.md`)
- Game pictures: Fluent Emoji, Microsoft, MIT. Prompt voice: Kokoro-82M, Apache 2.0

Kidnook grew out of Teemu Shelf, an open-source project started at [Taleemabad](https://taleemabad.com) (MIT). Nook is Kidnook's own mascot.

The research reads from the public documentation of Google and YouTube, and from the store listings of the apps named above. We link to them as sources only.

Kidnook is not affiliated with, endorsed by or sponsored by YouTube or Google. YouTube is a trademark of Google LLC.
