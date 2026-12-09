# Kidnook: product and build plan

**Status: nothing is built yet.** There is no app code in this repository. This file is the plan that the owner and outside contributors read before any code is written. Every test result, user number and approval mentioned here is a future step, not something that has happened.

| | |
|---|---|
| Product | Kidnook |
| Play title | `Kidnook: Safe Kids Videos` |
| Repo | `oyekamal/kidnook-safe-youtube-for-kids` |
| Package id | `com.oyekamal.kidnook` [to confirm with Taleemabad] |
| Licence | MIT |
| Platform | Android first (phones and 7 to 10 inch tablets) |
| Stack | Kotlin, Jetpack Compose, android-youtube-player (official IFrame player), Room, WorkManager |
| Languages | English and Urdu (right to left) from v1.0 |
| Ages | about 3 to 12, in two bands: Little (3 to 5) and Big (6 to 12) |
| Plan date | 2026-11-30, revised after an independent review the same day |

Evidence lives in `docs/research/`: `competitors-deep.md` (CD), `policy-and-tech.md` (PT), `kids-ui-research.md` (UI), `naming-seo.md`. Screens, tokens and components live in `docs/DESIGN.md`; this plan uses its drawn values and does not repeat its tables. Where the two disagree on behaviour or scope, this plan wins (DESIGN.md §11 says the same).

Policy quotes in this plan were re-read on 2026-11-30 from https://developers.google.com/youtube/terms/developer-policies and https://developers.google.com/youtube/terms/required-minimum-functionality (RMF). The fetch tool limits each quote to a short run of words; longer clauses are quoted in parts and the rest is described, never invented.

---

> ### Decisions the owner must make
>
> **Owner decision 1: may a profile include videos that YouTube does not mark "made for kids"?**
>
> | | Option A: Made-for-Kids only, no switch (recommended for v1.0) | Option B: Made-for-Kids by default, parent may switch it off per profile |
> |---|---|---|
> | What happens | Only videos whose `status.madeForKids` is true can play. Others appear in the parent's report as "Not marked made for kids". | As A, but a parent can allow other videos for a profile after reading a short warning. |
> | Gain | Matches III.E.4.j (tracking off for every video we embed) and keeps our child-directed client simple. Lowest COPPA and Play Families risk. | Keeps useful learning channels for older children (science, maths, Urdu content) that their creators did not mark made for kids. |
> | Cost | Some good channels will not work. How many is unknown: spike M1-5 measures the share on 20 candidate learning and Urdu channels. | For those videos YouTube's player may track and serve non-child ads inside a child-directed app; needs counsel's view (COPPA third-party collection) and a different Data safety answer. |
> | Reversible? | Yes: B can be added in v1.1 with a migration. | Hard to take back once parents rely on it. |
>
> Recommendation: **Option A for v1.0**, revisit with counsel and the M1-5 numbers before v1.1. Owner: [name] · Decided: [date]
>
> **Owner decision 2: send YouTube the written policy question in §5.6** (early pause, player removal on pause, gating player links behind the parent gate, the Shorts reel). Until a written answer arrives, v1.0 keeps player links untouched (§5.4 option a) and captures reel swipes only outside the player (§5.7). Owner: [name] · Sent: [date]
>
> **Decided by the owner on 2026-11-30 (built in below, not open):**
> - **A. Shorts reel in v1.0.** Parents can add Shorts; the child watches them in a vertical swipe reel that feels like YouTube Shorts, but every Short is parent-approved, the reel always ends, and Shorts have their own limits (§4.7, §5.7).
> - **B. Lots of animation.** A Motion feature group (§4.8), with the parent side kept quiet and nothing animated over the player.

---

## 1. Summary

Kidnook is a free, open-source Android app from Taleemabad. A parent pastes YouTube channel, playlist or video links, or shares them from the YouTube app. The child then sees only that approved library, as a few finite pages of big picture tiles, with Nook the green parrot as a guide, and, if the parent turns it on, a Shorts reel: the swipe-to-next reel children like, with the parent choosing every Short and setting the limits. There are no recommendations, no autoplay into unchosen videos, no comments and no endless scroll: the shelf has a last page and the reel has a last Short. Every long video ends on an "All done" screen with three choices: Again, Shelf, Rest. For a source set to "Play in order", a "Next episode" button also appears, and the child must press it. The app is animated and playful (Nook moves, tiles and pages move), but nothing moves over the player and nothing rewards watching more. Videos play through YouTube's official embedded player and the YouTube Data API, so the app stays inside YouTube's rules: no downloads, no ad blocking, no background play, nothing drawn over the player, and the player's own links left as they are. Screen pinning makes leaving the app harder; it does not make it impossible, and we say plainly what it cannot stop. There are no accounts, no ads and no analytics of our own. The parent area sits behind a PIN.

**Status line:** plan only. No code, no build, no Play listing, no API project, no tests have been run.

---

## 2. Who it is for and what it fixes

### 2.1 Users

| User | Situation | What they need |
|---|---|---|
| Parent (main user and admin) | Pakistani family first, global second. One shared Android phone or a cheap tablet. Often patchy data. Reads English or Urdu. | Add good channels fast, trust that nothing else appears, set a daily limit per child, not pay. |
| Child, Little (3 to 5) | Cannot read. Small hands. Holds the device in landscape. | Big pictures, one clear choice, a clear end. |
| Child, Big (6 to 12) | Reads some or well, wants choice, tests limits. | More items per page, seeking in a video. The most likely to try to leave the app. |
| Contributor | Android developer anywhere. | A clear plan, a small dependency list, tests that prove the policy rules without live YouTube. |

The two bands match `docs/DESIGN.md` §3. A Middle band (6 to 8) was dropped: DESIGN.md draws two layouts, and nothing in the research needs a third for v1.0.

### 2.2 Problems and the evidence

"CD" = `competitors-deep.md`, "PT" = `policy-and-tech.md`, "UI" = `kids-ui-research.md`.

| # | Problem | Evidence | Our answer |
|---|---|---|---|
| 1 | Free tiers are tiny; the core is paywalled | WhitelistVideo free = 2 channels, Kivvie 5 channels and 3 changes a month, Tubely 10 videos, TinyTuber 20 videos; Streamu and WatchSafe have no free tier (CD §5.1) | Free, no limits, MIT |
| 2 | Per-child pricing | WhitelistVideo $6.99 to $14.99 per child (CD §1.1) | Free for all profiles |
| 3 | Approved channel shows only a few videos, or new uploads never arrive | Streamu "300+ videos but only 5 would be up"; YouApprove "new videos dont appear" (CD §5.4) | Full uploads-list sync, daily refresh, a report that explains every video that will not play (L2 to L4) |
| 4 | Time limits do not hold | Safe Vision's top complaint: "the time limits don't work properly"; timer runs while video is frozen (CD §1.14) | Limit counts real playing seconds, survives force-quit and date changes (T1) |
| 5 | Children bypass the lock | WhitelistVideo: "just switching to the YouTube app ... bypasses it" (CD §5.6) | Screen pinning on every start of kid mode, and an honest list of what we cannot stop (§6.9) |
| 6 | Weak or no PIN recovery | degipe/YouTubeWhitelist: forget the PIN, clear data, lose everything (CD §2) | Recovery code, phone-lock fallback, backup file (S3, P9) |
| 7 | Login and pairing friction | Streamu "you have to log in every time and put a code in" (CD §5.3) | No account |
| 8 | Adding channels is hard in YouTube Kids Approved mode | "Trying to search for and add the quality channels is impossible" (CD §1.15) | Paste a link or share from the YouTube app |
| 9 | Autoplay and surprise next videos | PBS Kids reviews: "another one plays automatically" (CD §1.17); Hiniker 2018 (UI §2.5) | No autoplay; designed end screen |
| 10 | Nobody documents what happens when a video ends | CD §3, CD §6.4 | §5 |
| 11 | No Urdu, no Pakistan content | Only YouTube Kids has Urdu (CD §3) | Urdu UI and RTL from v1.0; Urdu packs in v1.1 |
| 12 | Most whitelist apps are iOS first | CD §5.9 | Android first |
| 13 | Overclaiming | "100% safe", "can't be bypassed" (CD §6.11) | Stated residual risks |
| 14 | Child-data risk from cloud accounts | CD §5.13 | Nothing of ours leaves the device |
| 15 | Manipulative design in kids' apps | Radesky 2022: about 45% of apps used lures, 46% hid exits (UI §2.5) | Finite pages, visible exits, no streaks, no guilt |
| 16 | Children want Shorts, but YouTube's Shorts feed has no parent choice and never ends | Owner decision A; Tubely is the only competitor with an approved-only swipe feed (CD §1.13) | A reel of parent-approved Shorts with its own daily limit, a per-session count and a "That's all" end (§4.7) |

---

## 3. Principles

What we will never do, and why.

1. **Never download, cache or store YouTube video or audio.** III.E.1 and III.I.7. Offline play is only ever for Taleemabad-owned content (later).
2. **Never block, hide or change YouTube's ads.** III.I.5: must not "modify, interfere with, replace, or block advertisements placed or served by YouTube". We say in the listing that YouTube may show ads in its player.
3. **Never draw over the player, inject code into it, or change it.** RMF: "must not display overlays, frames, or other visual elements in front of any part of a YouTube embedded player"; III.I.6: must not "modify, build upon, or block any portion or functionality of a YouTube player". We remove the player instead.
4. **Never remove, hide or disable the player's links.** III.I.4 forbids anything that would "modify, interfere with, replace, or otherwise disable any functionality, data, or content" and gives the example "remove, obscure, alter, or disable any links that appear in YouTube players or in API Data". We rely on the operating system's screen pinning instead (§5.4).
5. **Never play in the background or audio-only.** III.I.9.
6. **Never sign in to YouTube or write to it.** III.J.2.
7. **Never collect child data ourselves.** No account, no name required, no analytics, no crash upload, no advertising ID. YouTube's player does receive data when it plays; we disclose that and do not add to it (§7.3).
8. **Never recommend.** Only what a parent approved, in a stable order. No search box for children.
9. **Never start the next video on its own.** On the shelf the child presses Next episode; in the reel the child swipes. No autoplay setting exists, even for parents.
10. **Never use lures, streaks, guilt or fake urgency.** Nook waves goodbye; he never begs (UI §2.6). Animation is for feedback and delight, never a reward for watching more.
11. **Never claim "100% safe" or "can't escape".** We list what we cannot stop.
12. **Never ship unvetted default content.** Packs are opt-in and vetted by named people (v1.1).
13. **Never copy GPL code.** degipe/YouTubeWhitelist (GPL-3.0) is read for ideas only.
14. **Never put "YouTube", "YT" or "Tube" in the app name or icon.** YouTube Branding Guidelines.
15. **Never use another way to get YouTube data than the YouTube API Services.** III.I.14: must not "use any technology other than YouTube API Services to access or retrieve API Data". This is why RSS and scraping are not in the plan (§4.11).
16. **Never an endless reel.** The Shorts reel ends after the last approved Short or the parent's per-session count, on a "That's all" card. It does not wrap to the start unless the parent allows replay, and it never fills up with Shorts the parent did not pick.

---

## 4. Features

### 4.0 How to read this section

Ids: C child side, P parent side, L content and library, S safety, T time, A languages and accessibility, R Shorts reel, MO motion, O open source and release. Each v1.0 feature gives **Sees**, **Seen in** (competitor, from CD, or "none found"), **Build** (classes, modules from §6.1, APIs, quota cost, data), **Edge cases** and **Test**. Features not in v1.0 are in §4.10 with the reason.

Quota: `channels.list`, `playlists.list`, `playlistItems.list` and `videos.list` cost 1 unit per call (`videos.list` quota cost confirmed on its reference page: "a quota cost of 1 unit"). `search.list` has its own bucket of 100 calls a day for the whole API project (PT §A4). One `videos.list` call takes up to 50 IDs.

### 4.0.1 v1.0 scope at a glance

| Id | Feature | Id | Feature |
|---|---|---|---|
| C1 | Profile picker (up to 4 profiles) | L1 | Link parser |
| C2 | Shelf home (finite pages) | L2 | Resolve and full sync (Data API only) |
| C3 | Source shelf with "That's all" tile | L3 | "Why can't this play" report |
| C4 | Player with controls beside it | L4 | Daily refresh and the 30-day rule |
| C5 | All done screen | L5 | Long or Short classifier |
| C6 | Paused screen (player removed) | L6 | Pick videos and pick Shorts |
| C7 | Resume where you left off | L7 | Hide one video |
| C8 | Next episode button | L8 | Made-for-Kids only (Owner decision 1) |
| C9 | Nook states (empty, offline, error) | L9 | Live streams excluded |
| P1 | First run and privacy acceptance | L10 | Sort order |
| P2 | Parent gate | S1 | Approved-video guard |
| P3 | Add by paste | S2 | Screen pinning for kid mode |
| P4 | Add by share | S3 | PIN storage and recovery |
| P5 | Library manager | S4 | Background pause |
| P6 | Profiles manager | S5 | Profile switch needs a grown-up |
| — | (P7 preview moved to v1.1) | S6 | Phone settings guide |
| P8 | Diagnostics log the parent can share | T1 | Daily limit on playing time |
| P9 | Export and import by file | T2 | Finish-this-video grace |
| A1 | English and Urdu, RTL | T3 | +5 minutes from the parent |
| A2 | Per-app language | T4 | Idle to Rest |
| A3 | Little and Big layouts | O1 | Repo and contributor docs |
| A4 | TalkBack, font scale, reduce motion, captions | O2 | API key and quota handling |
| A5 | Old WebView fallback | O3 | Policy checklist wired to tests |
| | | O4 | Google Play release |

| Id | Shorts reel (owner decision A) | Id | Motion (owner decision B) |
|---|---|---|---|
| R1 | Shorts on or off per profile; long, Shorts or both | MO1 | Nook moving states |
| R2 | Reel entry tile on the shelf | MO2 | Tile entrance and press feedback |
| R3 | Vertical reel with swipe and big buttons | MO3 | Page-turn between shelf pages |
| R4 | One player at a time, end guard per Short | MO4 | Reel swipe transition |
| R5 | Finite reel and "That's all" card | MO5 | Celebrations (finishing, resting) |
| R6 | Shorts daily limit and per-session count | MO6 | Loading states |
| R7 | Breathe break every N Shorts | MO7 | Quiet parent side |
| R8 | Order: parent's order or shuffled | MO8 | Remove-animations, Less motion setting, 60 fps budget |
| R9 | Shorts usage in the parent area | | |

**What moved to make room for the reel.** The reel adds a milestone (M3b, §9). To keep v1.0 shippable, P7 (preview as child) moves to v1.1; the parent can look at the shelf through kid mode instead. If the reel spike (M1-6) shows more work than planned, the next candidates to move, in this order, are: R7 breathe break, R8 shuffle (keep the parent's order), C7 resume, L6 pick-individual-long-videos (keep pick-Shorts), and MO5 celebrations beyond Nook's poses. The reel itself, its limits and its finite end are not candidates: without them owner decision A would ship without the controls that justify it.

**Why several profiles stay in v1.0.** A one-profile app works for a single child, but most target families share one phone between two or more children of different ages. One profile would force one daily limit for all of them (the older child spends the younger one's time, which is exactly the "time limits don't hold" complaint) and one layout (a 4-year-old on the Big grid, or a 10-year-old on Little). The cost is small: the picker screen is already drawn in DESIGN.md, the data needs one join table, and S5 is one gate call. Decision: keep profiles, cap at 4.

### 4.1 Child side

#### C1. Profile picker
- **Sees:** with more than one profile, round avatar cards with a name; tap your face. With one profile the screen is skipped (DESIGN.md "Child: profile picker").
- **Seen in:** Streamu (4 profiles), TinyTuber (avatars), YouTube Kids.
- **Build:** `feature:child` `ProfilePickerScreen` + `ProfilePickerViewModel` reading `ProfileRepository.observeProfiles()`. Avatars are bundled art in `core:designsystem`. Picking a profile other than the last active one calls the parent gate when S5 is on (default).
- **Edge cases:** profile out of time shows its Rest state; a fifth profile cannot be created (P6).
- **Test:** UI tests with 1, 2 and 4 profiles using `FakeProfileRepository`; test that S5 opens the gate.

#### C2. Shelf home
- **Sees:** blue floor, white tiles, one tile per approved source (channel, playlist, or "My videos" for single videos). Picture first, name second. Finite pages with dots and arrows. No vertical scroll, no tabs, no search, nothing tappable in the bottom 48 dp. Tiles per page as drawn in DESIGN.md §3:

| Screen | Little | Big |
|---|---|---|
| 360x640 | 2x2 = 4 | 2x2 = 4 |
| 412x915 | 2x2 = 4 | 2x3 = 6 |
| 600x960 | 2x2 = 4 | 3x3 = 9 |
| 800x1280 | 2x2 = 4 | 3x3 = 9 |
| 1280x800 | 2x2 = 4, tiles sideways (picture left, name right) | 4x2 = 8 |

  Little is 2x2 on every screen and has no Nook figure on the shelf; a small Nook avatar sits in the header from 420 dp wide (DESIGN.md §3, "Child: shelf home, ages 3 to 5").
  Under 700 dp wide, arrows sit in the dots row; from 700 dp they sit at mid-height in side gutters (DESIGN.md §3). Both arrows are always drawn; the one that cannot be used is dimmed with a dashed outline, so the pair reads as paging and not as a second Back button.
- **Seen in:** PBS KIDS Video (tile grid), Khan Academy Kids (picture first); paging: CBeebies Playtime Island.
- **Build:** `ShelfHomeScreen` with Compose `HorizontalPager`; `ShelfGrid.forWindow(widthDp, heightDp, ageBand)` returns columns and rows from the table. `ShelfViewModel` exposes `StateFlow<ShelfUiState>` from `LibraryRepository.observeShelf(profileId)`. Thumbnails through Coil with the disk cache cleared on the 30-day schedule (L4).
- **Edge cases:** empty library (C9); one source (no dots or arrows); long names wrap to two lines, never truncated in Urdu; missing picture shows placeholder art; RTL mirrors the pager.
- **Test:** Roborazzi screenshots at the five sizes, LTR and RTL; a semantics test that no child screen except the reel has a vertical scroll range.

#### C3. Source shelf
- **Sees:** the same grid of video tiles (a 4:3 picture, a two-line title, and a length line with a clock icon under the title on screens 1000 dp tall or more only; never on the picture). No views, dates, likes or badges. The last page ends with a "That's all" tile that is one Home link (Nook, a house icon and the words). Above 7 pages the dots become "3 / 40".
- **Seen in:** PBS KIDS show page, YouTube Kids grid. End tile: none found.
- **Build:** `SourceShelfScreen`, `SourceShelfViewModel` over `LibraryRepository.observePlayableVideos(profileId, sourceId)`.
- **Edge cases:** channel with thousands of videos (L2 caps the first sync); a video that stopped playing since sync is hidden after its first play error (C4).
- **Test:** UI test that the last page always ends with the "That's all" tile; DAO test for the playable filter.

#### C4. Player
- **Sees:** the video in YouTube's player. Our controls sit in bands outside the player rectangle and never hide on a timer: Back to shelf and title above, Pause (and for Big, a seek bar with a plain 64 dp knob) below in portrait; Back at the left and Pause at the right in landscape (DESIGN.md "Child: player"). Little has no seek bar.
- **Seen in:** WatchSafe ("YouTube's official player"), degipe. Controls outside the player: none documented.
- **Build:** `core:player` `PlayerHost` composable hosts the library's `YouTubePlayerView` in `AndroidView`, behind our `PlayerBridge` interface (§6.4). Options through `IFramePlayerOptions.Builder` (method names read from the library source on 2026-11-30): `controls(0)`, `rel(0)`, `ivLoadPolicy(3)`, `ccLoadPolicy(0|1)` from the profile, `langPref(code)` for captions, `interfaceLanguage(code)` for the player's own text (`hl`), `fullscreen(0)`, `privacyEnhancedMode(true)` (youtube-nocookie.com). The builder already sets `origin` to `https://<packageName>` and loads the page with that base URL, which is how RMF's Referer rule ("must provide identification through the HTTP Referer request header") is met; error 153 means it failed. Start: `cueVideo(id, start)` after the view is laid out and visible, then `play()`. The library sets `mediaPlaybackRequiresUserGesture = false` on its WebView, so Chromium's gesture rule for media should not block a `play()` that follows the child's tap on the tile; spike M1-1 confirms it. Player box: the largest 16:9 rectangle that leaves room for the bands, never under 200x200 (RMF).
- **Edge cases:** IFrame errors 2, 5, 100, 101, 150, 153 → player released, Nook "This one won't play" with Shelf and Home, and the video marked `PLAY_ERROR` for the parent (L3); buffering shows our spinner in the band; a tap on the player itself goes to YouTube untouched (we never intercept touches on the player), and any pause it causes goes through C6.
- **Test:** player flows run against `FakePlayerBridge` in CI (§8.2); a layout test asserts that no composable bounds intersect the player bounds while `PlayerHost` is composed; real-player checks only on devices in M1 and M7.

#### C5. All done
- **Sees:** the player is gone; in its place our own thumbnail and title, a Pale Turquoise card, Nook waving, "All done", three equal round buttons: Again, Shelf, Rest. No countdown. After 60 s without a touch, the Rest screen.
- **Seen in:** none found. Direction from UI §8 and Hiniker 2018.
- **Build:** `AllDoneScreen`, shown when `PlaybackSession` reaches `Finished` (§6.5). Again: a new player, `cueVideo(id, 0)`, `play()` on the tap. Idle timer in the ViewModel (`delay(60_000)`, reset on input).
- **Edge cases:** time limit reached at the same moment (Rest wins); app sent to background here (nothing to pause).
- **Test:** ViewModel test with `FakePlayerBridge` that the release effect is emitted before the All done state; UI test of the three buttons.

#### C6. Paused screen
- **Sees:** when the video pauses (our button or a tap on the player), the player is removed and the video's standard thumbnail appears in the same place with a "Paused" tag, a big Resume and Back to shelf (DESIGN.md "Child: paused screen"). There is no paused-frame image: YouTube provides only the standard thumbnails.
- **Seen in:** none found.
- **Build:** one behaviour only in v1.0: on `PAUSED`, wait 300 ms (a quick pause and play is ignored), save the position, release the player, show the screen. Resume builds a new player with `cueVideo(id, saved)` and `play()`. Spike M1-2 checks that re-loading does not cause a worse problem (for example a new pre-roll ad each time); if it does, the owner decides whether to keep the paused player instead and accept the "More videos" panel risk.
- **Edge cases:** buffering is state 3, not 2, so it does not trigger this; quick taps.
- **Test:** `PlaybackSession` unit tests; ViewModel test with scripted bridge events.

#### C7. Resume where you left off
- **Build:** `playback_resume(profileId, videoId, positionSec, updatedAt)` written every 5 s while playing and on pause; cleared when the video finishes (§5.2); rows older than 30 days deleted. The tile shows a thin progress line.
- **Test:** DAO tests; session test.

#### C8. Next episode
- **Sees:** for a source marked "Play in order", the All done screen shows a wide Nuqta "Next episode" button above the three round ones (DESIGN.md). It never starts by itself.
- **Seen in:** none found as a button; PBS Kids autoplay is the opposite.
- **Build:** `Source.playInOrder`; the next playable item by `source_video.position`.
- **Edge cases:** last item (no button); next item unplayable (skip to the next playable one).
- **Test:** unit test of next-item selection with gaps.

#### C9. Nook states
- **Sees:** "Ask a grown-up to add videos" (empty), "We need the internet to watch" (offline), "This one won't play" (error), the Rest screen. Nook only reacts to a tap or a state change. v1.0 has text and one chime; recorded voice is v1.1.
- **Build:** pre-rendered Nook art from `web/public/mascot/` in `core:designsystem`.
- **Test:** screenshots per state, English and Urdu.

### 4.2 Parent side

#### P1. First run and privacy acceptance
- **Sees:** language, a plain one-screen explanation ("You choose the videos. YouTube plays them. YouTube receives data when a video plays and may show ads. Kidnook sends nothing to us."), the privacy policy with links to the Google Privacy Policy and the YouTube Terms of Service, Accept, then PIN (with recovery code), first child, first videos (DESIGN.md onboarding steps 1 to 3).
- **Build:** `feature:parent` onboarding screens; `SettingsRepository` stores `privacyAcceptedVersion`. III.A.2 requires the privacy policy to "be prominently displayed and easily accessible to users at all times", to say the client uses YouTube API Services and to link to Google's Privacy Policy. The About screen keeps the policy one tap away.
- **Edge cases:** policy changed (shown again to the parent at the next gate entry); setup left half done (resume at the same step).
- **Test:** UI test of the path; kid mode cannot open before acceptance.

#### P2. Parent gate
- **Sees:** a lock on child screens, drawn as a pill 64 dp tall with the word "Grown-ups" (Urdu "بڑوں کے لیے") beside the lock icon; on screens 380 dp wide and under the word is hidden and the icon keeps the 64 dp pill. Hold 3 s (a ring fills around the icon), then the PIN pad, or fingerprint if the parent turned it on (DESIGN.md gate screens).
- **Seen in:** degipe (PIN), Tubely (Face ID), YouTube Kids.
- **Build:** `feature:child` `LockButton` (hold detection with `awaitEachGesture` and a 3 s timer) asks `app` navigation to open `feature:parent` `GateScreen` (features never import each other), which checks the PIN with `PinHasher` and the stored hash (S3). Fingerprint via `androidx.biometric.BiometricPrompt` with `BIOMETRIC_STRONG`, opt-in. No maths quiz. TalkBack gets an "Open parent area" action that still needs the PIN.
- **Test:** unit tests for lockout timing; UI test that a tap does nothing.

#### P3. Add by paste
- **Sees:** Paste, a preview ("Channel found", picture, count), All videos or Pick videos, which children, Approve (DESIGN.md "Parent: add a link"). Then the L3 report.
- **Seen in:** FamilyTube (paste, share, import channel), Safe Stream, TinyTuber, Kivvie.
- **Build:** `AddLinkViewModel` → `LinkParser.parse()` (L1) → `LibraryRepository.preview(link)` → `LibraryRepository.add(...)`. Clipboard read only on the Paste tap.
- **Edge cases:** several links in one paste (offer each); already added (offer to add to another child); quota stop (O2 message, link kept in `pending_link` and retried after midnight Pacific); offline (kept and retried when online).
- **Test:** parser table tests; repository tests against MockWebServer fixtures.

#### P4. Add by share
- **Build:** `ShareReceiverActivity` for `ACTION_SEND` `text/plain`; first URL taken with `Patterns.WEB_URL`; always behind the gate, so a child cannot add videos by sharing.
- **Test:** instrumented test sending an `ACTION_SEND` intent.

#### P5. Library manager
- **Sees:** per child, a list of sources with picture, kind, counts ("298 can play, 9 can't"), last update, remove (with a confirm dialog), and the L3 report (DESIGN.md "Parent: library manager").
- **Build:** `LibraryViewModel` over `LibraryRepository`; removing a source deletes its rows and any `video` rows no longer used.
- **Test:** DAO cascade tests, UI tests.

#### P6. Profiles manager
- **Sees:** name (any word), picture, age band (Little or Big), daily limit, captions, and a "Shorts" section (R1, R6 to R8). Play in order is per source (P5). Up to 4 profiles.
- **Build:** `ProfileViewModel` over `ProfileRepository`.
- **Edge cases:** deleting the last profile is blocked; deleting a profile deletes its usage rows.
- **Test:** DAO and UI tests.

#### P8. Diagnostics log
- **Sees:** Settings → Help → "Share a problem report". The parent sees the text first, then picks where to send it (email, WhatsApp).
- **Build:** no crash SDK. `core:platform` `DiagnosticsLog` keeps a 512 KB rolling text file in app-private storage: app version, Android version, device model, WebView version, lock mode, the last 200 events (screen changes, player states, error codes, sync results with unit counts). No child names, no video titles; video IDs only in error lines. A `Thread.setDefaultUncaughtExceptionHandler` wrapper writes the stack trace before the process dies. Sharing uses `FileProvider` and `ACTION_SEND`; nothing is sent without the parent's action. Google Play's Android vitals also report crashes and ANRs collected by Google Play, not by our code; this is disclosed (§7.3).
- **Test:** unit test of rotation and redaction; instrumented test that a forced crash writes the file.

#### P9. Export and import by file
- **Sees:** Settings → "Move to another phone" → share a `.kidnook` file (WhatsApp, Drive, Bluetooth). On the new phone: open the file → gate → summary ("3 children, 14 sources. Replace or merge?").
- **Seen in:** degipe (JSON export).
- **Build:** `LibraryExporter` writes JSON (schema version, profiles, sources, picked and hidden IDs, settings; no titles or thumbnails because they are API data with a 30-day life and the receiver fetches them; no PIN, no usage). `LibraryImporter` validates the schema and a SHA-256 checksum. Opened via an intent filter for the file's MIME type and `ACTION_VIEW`, always behind the gate.
- **Backup stance:** this file is the only supported backup. `android:allowBackup="false"` and `dataExtractionRules` that exclude every domain for both `cloud-backup` and `device-transfer`, so Android neither uploads the data nor copies it in a phone-to-phone transfer [to confirm on an Android 12+ transfer in M5]. Reason: the "nothing of ours leaves the device" promise stays simple, and a restored PIN store could not be checked anyway.
- **Test:** round-trip tests at 10, 100 and 500 sources; corrupt file test.

### 4.3 Content and library

#### L1. Link parser
- **Build:** `core:domain` `LinkParser`, pure Kotlin.

| Input | Result | Lookup (units) |
|---|---|---|
| `youtube.com/watch?v=ID`, `m.`, `music.youtube.com/watch?v=`, `youtu.be/ID`, `/embed/ID`, `youtube-nocookie.com/embed/ID`, `/live/ID`, bare 11-character ID | Video | `videos.list` (1 per 50) |
| `/shorts/ID`, `youtube.com/shorts/ID?feature=share`, `m.youtube.com/shorts/ID` | Video with kind SHORT (goes to the reel of the chosen profiles) | same |
| `/@handle/shorts`, `/channel/UC…/shorts` | Channel, with "Shorts" preselected in the kinds choice (L5) | `channels.list` (1) |
| `watch?v=ID&list=PL…` | ask: this video or the whole playlist | — |
| `/playlist?list=PL…` (also `OL`, `UU`) | Playlist | `playlists.list` (1) |
| `list=RD…`, `LL`, `WL` | refused: personal or automatic list | — |
| `/channel/UC…` | Channel | `channels.list id=` (1) |
| `/@handle` (any suffix) | Channel | `channels.list forHandle=` (1) |
| `/user/name` | Channel | `channels.list forUsername=` (1) |
| `/c/name` | Channel | try `forHandle=@name` (1); if empty, ask the parent to share the channel from the YouTube app, which gives an `@handle` link. No `search.list`. |

  Tracking parameters (`si`, `feature`, `pp`) and `t=` are dropped.
- **Test:** at least 60 real URL forms in a table test; a fuzz test that it never throws.

#### L2. Resolve and full sync (Data API only)
- **Seen in:** Kivvie, Tubely (auto-sync). The fix for Streamu's "300+ videos but only 5".
- **Build:** `core:network` `YouTubeDataApi` (Retrofit) and `core:data` `SourceSyncer`:
  1. `channels.list part=snippet,contentDetails,status,statistics` (1). Store title, thumbnail, `status.madeForKids`, `statistics.videoCount`, and `contentDetails.relatedPlaylists.uploads` ("The ID of the playlist that contains the channel's uploaded videos", channels resource page).
  2. Choose the lists by the source's kinds (L5): for "long videos" the uploads playlist, or the undocumented long-form list `UULF…` if spike M1-3 passes; for "Shorts" the undocumented Shorts list `UUSH…` if M1-3 passes, otherwise the uploads playlist classified by L5. "Both" walks the uploads playlist once and classifies.
  3. `playlistItems.list part=contentDetails maxResults=50`, following `nextPageToken` (1 per page).
  4. `videos.list part=snippet,contentDetails,status,player maxHeight=1080` for each 50 new IDs (1 per call). Store `status.embeddable`, `status.madeForKids`, `status.privacyStatus`, `contentDetails.duration`, `contentDetails.regionRestriction`, `snippet.liveBroadcastContent`, title, thumbnail URL, and `player.embedWidth`/`player.embedHeight` (returned "only ... if the request specified a value for the maxHeight and/or maxWidth parameters and the video's aspect ratio is known", videos resource page).
  5. Compute `video.kind` (LONG or SHORT, L5) and `video.status` (PLAYABLE, NOT_EMBEDDABLE, PRIVATE, REMOVED, LIVE_OR_UPCOMING, REGION_BLOCKED, KIND_NOT_CHOSEN, NOT_MADE_FOR_KIDS, NEEDS_REFRESH, PLAY_ERROR).
  - First sync walks at most the newest 2,000 items of a channel (40 + 40 = 80 units); the parent sees "Showing the newest 2,000 of 14,212".
  - A 500-video channel costs 1 + 10 + 10 = 21 units.
- **Edge cases:** deleted or private playlist items (REMOVED); one video in several sources (one `video` row); 403 `quotaExceeded` (stop, keep the page token, resume after midnight Pacific); `madeForKids` absent (treated as not made for kids).
- **Test:** MockWebServer fixtures recorded from real responses (key stripped) for a small channel, a 2,000+ channel, a playlist with deleted items and a channel with Shorts.

#### L3. "Why can't this play" report
- **Sees:** "312 found. 240 long videos and 50 Shorts can play. 9: the owner does not allow apps. 6: Shorts, not chosen for this source. 4: private or removed. 2: live. 1: not in your country." Each line opens the list.
- **Seen in:** none found.
- **Build:** a `GROUP BY status` query. Region check uses `Locale.getDefault().country`. Play errors seen in C4 update the status, because `embeddable` does not guarantee playback (videos resource page: playback "may still be blocked").
- **Test:** count query test; screenshot.

#### L4. Daily refresh and the 30-day rule
- **Policy:** III.E.4.d lets a client "temporarily store limited amounts of Non-Authorized Data" but "not longer than 30 calendar days", then delete or refresh. API Data is "data, content ... and information provided to" API clients through the API services. Our library data is Non-Authorized Data (no user sign-in). III.E.4 has no exception for IDs.
- **Build:** `RefreshWorker` (`PeriodicWorkRequest`, 24 h, `NetworkType.CONNECTED`) and the same work run when the app opens with stale data:
  1. For each channel: first page of its list (1 unit); new IDs → `videos.list`.
  2. For each playlist: the whole playlist (playlists are usually short; 1 unit per 50).
  3. `videos.list` for every video whose `fetchedAt` is older than 20 days. A video missing from the response is marked REMOVED. This replaces a separate periodic re-walk.
  4. Delete every API-derived field older than 30 days (title, thumbnail URL, duration, flags, embed size) and mark the item NEEDS_REFRESH; clear thumbnail cache entries older than 30 days.
  5. Write a `sync_run` row; log to P8.
  - Skipped on days when the app has not been opened in the last 7 days (saves quota for families who stopped using it).
- **After 30 days offline:** watching needs the internet anyway, so the child loses nothing they could have played. The shelf shows the sources with placeholder art and the parent's own label if set (parent data, not API data); tiles of videos are hidden until refreshed. As soon as the phone is online, opening the app runs the refresh as expedited work and the shelf fills within about a minute; tapping a stale source triggers a refresh of that source first (2 to 3 units). Whether an ID the parent typed in (not one returned by the API) is API data is not answered by the text [to confirm, policy question to YouTube]; we keep all IDs and refresh them, which is safe either way.
- **Test:** WorkManager `TestListenableWorkerBuilder` with a fake clock and fake API; test that nothing older than 30 days survives.

#### L5. Long or Short classifier
- **Sees:** when adding a channel or playlist, "What to take from this channel: Long videos · Shorts · Both" (default: long videos; Shorts preselected when the link ended in `/shorts`). Long videos go to the shelf, Shorts to the reel. The report (L3) shows both counts.
- **Seen in:** Kivvie hides videos of 3 minutes or less; Tubely mixes Shorts into its swipe feed. A per-source choice: none found.
- **Build:** `core:domain` `VideoKindClassifier` returns LONG or SHORT, in this order of evidence:
  1. the parent pasted a `/shorts/ID` link → SHORT;
  2. the video came from the channel's `UUSH…` list → SHORT, or from its `UULF…` list → LONG (only if spike M1-3 shows both lists are complete on 5 channels; both are community-documented, not in Google's docs);
  3. otherwise the documented check from the same `videos.list` call (no extra quota): `player.embedHeight > player.embedWidth` (vertical) and duration of 180 s or less → SHORT; anything else → LONG [to confirm the 180 s Shorts limit in M1-3].
  - Unknown aspect ratio (the API omits the embed size when "the video's aspect ratio is" not known) → LONG, so it plays in the normal player.
- **Quota for a channel's Shorts:** with `UUSH`, a channel with 300 Shorts costs 1 (resolve) + 6 (list pages) + 6 (`videos.list`) = 13 units. Without `UUSH`, the whole uploads list must be walked and classified: a channel of 1,000 uploads costs 1 + 20 + 20 = 41 units even if the parent wants only its Shorts.
- **Edge cases:** a short vertical clip that is not a Short (it goes to the reel; the parent can move it to the shelf with "Show as a long video"); a long vertical video over 180 s (LONG, plays in the normal player, letterboxed).
- **Test:** table tests of the classifier; M1-3 results on 5 channels.

#### L6. Pick videos and pick Shorts
- **Build:** `Source.mode = PICKED`; `source_video.picked`. New uploads do not appear unless ticked. The same list has a "Shorts" tab, so a parent can tick single Shorts from a channel instead of taking all of them. Answers degipe's "whitelisting a channel exposes all its videos" (VidCove Strict Mode does this).

#### L7. Hide one video
- **Build:** `source_video.hidden`; also excluded from the S1 approved set.

#### L8. Made-for-Kids only
- **Build:** per Owner decision 1, Option A: only `status.madeForKids == true` videos are PLAYABLE. III.E.4.j: clients "must look up the Made For Kids status of each YouTube video that it embeds" and, for those videos, "must turn off tracking". We meet the lookup in L2. For "turn off tracking" we use privacy-enhanced mode and add no tracking of our own; whether more is required is [to confirm, policy question to YouTube].
- **Test:** filter unit test.

#### L9. Live streams excluded
- `snippet.liveBroadcastContent` `live` or `upcoming` → not shown. A stream has no end, so All done cannot work.

#### L10. Sort order
- Newest first (channels), playlist order (playlists), oldest first (series). Existing tiles never shuffle.

### 4.4 Safety

#### S1. Approved-video guard
- **Sees:** nothing; an unapproved video cannot keep playing.
- **Build:** `PlaybackSession` holds the approved IDs for the profile. The library reports the video ID only when we cue or load a video, or inside a playlist (`sendVideoId` in its `ayp_youtube_player.html`, read 2026-11-30); it does **not** report a switch made inside the iframe (for example a tap on an end or pause suggestion). So the guard has two parts:
  1. **v1.0, no library change:** the library sends the duration on every PLAYING event (`sendVideoData`). If a PLAYING event arrives after the first one with a duration that differs from the cued video's duration by more than 2 s, or a second UNSTARTED or CUED arrives that we did not cause, treat it as a switch: pause and release.
  2. **Preferred, small upstream change:** a pull request to android-youtube-player (MIT) that sends `player.getVideoUrl()` (documented in the IFrame API) on each PLAYING event, so we can compare the real ID. Until it is merged we may carry the patch in `core:player` as a documented MIT fork of the HTML file only.
- **Edge cases:** ads (spike M1-2 records what the bridge reports during an ad, so an ad is not mistaken for a switch).
- **Test:** `PlaybackSession` tests with scripted bridge events; device check in M1-2.

#### S2. Screen pinning for kid mode
- **Sees:** every time kid mode starts ("Back to child mode" in the parent area, or the app opening in kid mode after a restart), the app asks Android to pin it. The prompt reads "Pin Kidnook to help your child stay here" and says pinning can be undone by holding Back and Overview. If the parent declines, kid mode still opens, and the parent area shows a lasting warning: "Without pinning, links inside the YouTube player can open the YouTube app."
- **Seen in:** degipe (screen pinning).
- **Build:** `core:platform` `LockTaskController`: `Activity.startLockTask()`; for an app not allowlisted by a device policy controller this enters screen pinning (Android lock task docs). `ActivityManager.lockTaskModeState == LOCK_TASK_MODE_PINNED` tells us it worked. Exit: gate, then `stopLockTask()`. Back in child mode is handled with `OnBackPressedCallback`.
- **Limits:** Android: the person using the device "can exit the mode whenever they want". Whether the phone's "App pinning" setting must be on first, and whether pinning stops other apps (the YouTube app, a browser) from opening when a player link is tapped, are tested on three brands in M1-4.
- **Test:** M1-4 device script; unit test of the controller against a fake.

#### S3. PIN storage and recovery
- **Sees:** a 4 to 6 digit PIN. After 5 wrong tries: wait 30 s, doubling up to 1 hour. "Reset PIN" offers the 12-character recovery code shown at setup, the phone's own lock screen if the parent turned it on, or erase all app data by typing RESET (DESIGN.md "Parent: reset PIN").
- **Build:** `core:domain` `PinHasher` (PBKDF2WithHmacSHA256, 16-byte salt, iterations calibrated on first run to about 300 ms, floor 100,000 [to confirm the floor on a low-end phone in M4]); `core:data` stores hash, salt, iterations, the recovery-code hash and the lockout counters in a Preferences DataStore file in app-private storage. **No Keystore encryption of this file:** the protection is the slow salted hash; encrypting a hash adds little and would need a custom serializer. The file is excluded from backup and transfer (P9), so it is never restored to another phone. Lockout end time is kept in both wall-clock and `elapsedRealtime` form so changing the date does not clear it. Phone-lock fallback: `BiometricPrompt` with `DEVICE_CREDENTIAL`, opt-in and off by default, because many children know the phone PIN. RESET wipes the database and DataStore files, stops pinning and returns to first run, where a P9 file can be imported; a child who resets gains an empty app.
- **Edge cases:** if the PIN file is missing while a library exists (should not happen without a backup restore; covered anyway), the app asks for the recovery code or RESET and never opens the parent area without one.
- **Test:** unit tests of hashing, lockout and clock change.

#### S4. Background pause
- **Build:** the player is released in `onStop` (and the library's own lifecycle observer pauses on `ON_STOP`). No foreground service, no media session, no picture-in-picture. III.I.9.
- **Test:** instrumented test with `FakePlayerBridge`: background the activity, assert release; device check in M1-1.

#### S5. Profile switch needs a grown-up
- On by default; without it a child can switch to a sibling's profile for more time.

#### S6. Phone settings guide
- A parent page: turn on App pinning (steps per brand from M1-4), turn on "Ask for PIN before unpinning", and use Google Family Link to block the YouTube app and browser. Text and pictures; no SDK.

### 4.5 Time

#### T1. Daily limit on playing time
- **Sees:** minutes per day per profile (15 to 180 in steps of 5, or none; default 60). When used up, the Rest screen; only the gate leaves it (DESIGN.md "Child: Time for a rest").
- **Seen in:** degipe, TinyTuber, WatchSafe. Safe Vision is the warning.
- **Build:** `core:domain` `UsageMeter` counts time only between PLAYING and the next non-playing state, using `onCurrentSecond` ticks (the library sends them every 100 ms while playing) and `elapsedRealtime` deltas capped at 1 s per tick. `core:data` writes `daily_usage(profileId, dayKey, playedSeconds, extraSeconds)` every 5 s and on pause, so a force-quit loses at most 5 s. `dayKey` is the local date; it never moves backwards: if the wall clock jumps back, the stored later day stays [to confirm thresholds in M4].
- **Test:** unit tests with a fake clock: buffering adds nothing, force-quit, clock rollback, midnight.

#### T2. Finish-this-video grace
- If less than N minutes of the video remain when time runs out (default 5, parent sets 0 to 15), the video finishes, then Rest. Otherwise pause, release, Rest; the resume point is kept.

#### T3. +5 minutes from the parent
- On the Rest screen, gate, then +5, +15 or +30 for today (`daily_usage.extraSeconds`).

#### T4. Idle to Rest
- 60 s without a touch on All done, or 5 minutes on the shelf, goes to the Rest screen; a tap returns unless time is used up.

### 4.6 Languages and accessibility

#### A1. English and Urdu, RTL
- `supportsRtl`, start/end only, mirror grid, pager, chevrons and bars; do not mirror play and pause icons, Nook, numbers or clocks. Urdu fonts and sizes per DESIGN.md §4.2. `BidiFormatter.unicodeWrap` for Latin names. Strings in each module's `res/values` and `res/values-ur`. Urdu copy needs a native-speaker review before release.
- **Test:** screenshots in `ur` and with "Force RTL layout direction".

#### A2. Per-app language
- `locales_config.xml` and `AppCompatDelegate.setApplicationLocales()`; one app language for v1.0 (per-profile language is v1.1). The player follows it through `interfaceLanguage()`.

#### A3. Little and Big layouts
- Sizes from DESIGN.md §4.4: every child control at least 64 dp, the lock pill 64 dp tall, round choices 112 dp (96 under 420 dp wide), Pause 96 dp. Little: 4:3 pictures, 4 tiles a page (2x2 on every screen), no seek bar. Big: 4:3 pictures, 4 to 9 tiles, seek bar.

#### A4. Accessibility
- Content descriptions per DESIGN.md §6; parent screens work at 200% font scale; child screens do not clip at 130%; "Remove animations" respected; state never shown by colour alone; captions through `ccLoadPolicy(1)` and `langPref()`.
- **Test:** Accessibility Test Framework checks in UI tests; a TalkBack script in M6.

#### A5. Old WebView fallback
- **Sees:** if the Android System WebView is missing, disabled or older than the minimum, the child sees "Ask a grown-up"; the parent sees "Update Android System WebView" with a Play Store link. No other player is used, because only the official embed is allowed.
- **Build:** `core:platform` `WebViewCheck` with `WebViewCompat.getCurrentWebViewPackage()` at start and before each player. The minimum version is set from the oldest WebView that passes M1-1 [to confirm in M1-1].

### 4.7 Shorts reel (owner decision A)

**The trade-off, stated once.** Short-form swipe feeds are the format most often linked to compulsive use. A 2026 systematic review of 23 studies on short-video addiction in adolescents and young adults found attention and self-control the most affected areas (Bath Spa University research repository, researchspace.bathspa.ac.uk/17592); a 2026 review in *European Child & Adolescent Psychiatry* treats the platform design itself as the exposure and separates three features: personalised algorithmic curation, infinite scroll and rapidity (link.springer.com/article/10.1007/s00787-026-03083-7). Evidence for children under about 12 is thin and some of it is preprint, and none of it tested a parent-curated, finite reel. Hiniker 2018 (preschoolers "overwhelmingly tempted" by an automatic next video) and Radesky 2022 (lures, hard exits) point the same way (UI §2.5). Our reel removes two of the three named features (no algorithm: only parent-approved Shorts; no infinite scroll: a finite reel with a "That's all" end) and caps the third (rapidity) with a session count, a separate daily limit, an optional breathe break and a rest gap between sessions. That is what makes it different from YouTube Shorts, and it is why those controls cannot be cut from v1.0. It remains the riskiest feature in the app (R20).

#### R1. Shorts per profile
- **Sees:** in the profile, a "Shorts" section: Shorts off or on (default **off**; the parent turns it on per child), and the limits in R5 to R8.
- **Build:** `profile.shortsEnabled`. With it off, the reel tile is hidden and Shorts are never played for that profile, even if a source has Shorts.
- **Test:** UI test that the reel tile is absent when off.

#### R2. Reel entry
- **Sees:** a "Shorts" tile, always the first tile of shelf page 1, with Nook and a vertical-phone picture. During a rest gap (R5) it shows a sleeping moon and does not open. No counter, no "new" badge.
- **Build:** `ShelfViewModel` adds a `ShelfItem.Reel` when `shortsEnabled` and at least one playable Short exists.

#### R3. The reel screen
- **Sees:** one Short at a time, tall, in YouTube's player. Swipe up for the next, down for the previous, as in YouTube Shorts, but in v1.0 the swipe starts in the band below the player (or the side gutters on a tablet), not on the video itself (§5.7); big round Previous (left arrow, leading side) and Next (right arrow, trailing side, mirrored in RTL) buttons in the band below the player, with their words, the same arrows as the shelf pager; the swipe-up gesture stays on the bands; Back to shelf and the "Grown-ups" lock in the band above. Nothing is drawn on the player. The playback design and its policy reasoning are in §5.7.
- **Seen in:** Tubely ("TikTok-style swipe feed", approved videos only, CD §1.13). YouTube Shorts itself (no parent choice).
- **Build:** `feature:reel` `ReelScreen` (Compose `VerticalPager`), `ReelViewModel`, and the pure `ReelSession` in `core:domain` (§6.5). One `PlayerHost` exists at a time, on the settled page only (§5.7).
- **Test:** UI tests with `FakePlayerBridge`: swipe in a band moves one page; a drag that starts on the player does not move the pager; only one `PlayerHost` is ever composed.

#### R4. Start and end of each Short
- **Sees:** when a swipe or button press settles on a new Short, it starts playing (the child's swipe is the user action). When it ends, the player is removed and the Short's thumbnail shows with "Watch again" and a "Swipe for the next one" hint. It does not loop and does not move on by itself.
- **Build:** the existing end guard (§5.2) per Short. Looping (as YouTube Shorts does) is not in v1.0: it would need `seekTo(0)` at the guard and makes one Short play without end; a parent option "Loop each Short up to 3 times" is listed for v1.1 (§4.10).

#### R5. A finite reel
- **Sees:** the reel holds the profile's approved Shorts in R8 order, cut to the parent's per-session count (default 10; 3 to 30, or "all approved"). After the last one, a "That's all" card with Nook waving, Back to shelf and Rest. It never wraps to the first Short unless the parent turned on "Allow watching the reel again", and then the session count still applies. After a session ends, the reel tile rests for a gap the parent sets (default 30 minutes, 0 to 120).
- **Build:** `ReelSession` builds the list once when the reel opens (no new Shorts appear mid-session); `daily_usage.lastReelEndAt` drives the rest gap.
- **Test:** `ReelSession` tests: the end card after N, no wrap without replay, gap respected across app restarts.

#### R6. Shorts daily limit and session count
- **Sees:** "Shorts each day: 15 minutes" (default; 5 to 60, or no separate limit). Shorts time also counts toward the child's overall daily limit (T1). When Shorts time runs out mid-Short, the Short finishes if under the T2 grace, then "That's all for Shorts today" and the shelf stays open for long videos if overall time remains.
- **Build:** `UsageMeter` keeps `shortsSeconds` and `shortsCount` beside `playedSeconds` in `daily_usage`.
- **Test:** fake-clock tests for both limits together.

#### R7. Breathe break
- **Sees:** optional (default off; parent picks every 3, 5 or 10 Shorts): after that many Shorts, the player is removed and a 20-second "Breathe with Nook" screen plays: Nook breathes in and out (MO1), a slow ring grows and shrinks, and a thin countdown ring shrinks away so a pre-reader can see the time. There are no buttons until it ends. It cannot be skipped by the child; the gate skips it. Then two equal choices in calm colours, "Shelf" and "More" (neither green or primary), so the break does not push the child back into the reel.
- **Seen in:** TinyTuber (automatic stretch breaks).

#### R8. Order
- **Sees:** the parent chooses "My order" (the order of sources in the library, then each source's order) or "Shuffle". Shuffle reorders only approved Shorts, once per session, with a stored seed so swiping back shows the same Short. It is not a recommendation: nothing is ranked by what the child watched.

#### R9. Shorts usage for the parent
- **Sees:** in the profile screen, today's Shorts minutes and count, and the last 7 days as a plain list. Stored on the phone only (`daily_usage`), deleted after 8 days.

#### Made-for-Kids and Shorts
With Owner decision 1 Option A, a Short plays only if `status.madeForKids` is true. Channels marked made for kids mark all their uploads, Shorts included, so Shorts from those channels pass. Many popular children's Shorts come from creators who did not mark them, so Option A will probably exclude a larger share of Shorts than of long learning videos; we have no number. Spike M1-5 measures it on the same 20 channels plus 10 Shorts-heavy children's channels and reports the made-for-kids share separately for long videos and Shorts.

### 4.8 Motion (owner decision B)

**Calm design and motion.** The research says no pulsing lures, no sparkle at decision points and few moving things (UI §2.6, §11.6), and DESIGN.md §4.5 follows it. Owner decision B asks for lots of animation. We reconcile them this way: motion is for feedback, transitions and delight at natural moments; it never pulls the child back, never sits on a choice to tip it, and never rewards watching more (no animation grows with the number of videos watched, no reel streaks).

| Id | What the child sees | How |
|---|---|---|
| MO1 | Nook moves: waves hello when the shelf opens, points at the empty-shelf bubble, celebrates on All done, breathes in the R7 break, gets sleepy on Rest | Today the repo has only still poses (waving, pointing, presenting, standing with a book; no sleeping or celebrating pose). With stills: cross-fade between poses (`AnimatedContent`), and whole-figure transforms through `graphicsLayer` (a 2-3 dp bob, a small tilt, squash-and-stretch scale on a hop). Real animated states need rigged art: Lottie (`lottie-compose`, Apache-2.0, renders locally) is preferred; Rive (`rive-android`, MIT) if the brand team works in Rive. **Dependency: animated Nook assets** (greeting, pointing, celebrating, breathing, sleepy) from the brand team. Owner: [name] |
| MO2 | Tiles drop in with a short stagger when a page appears; a tile squashes slightly when pressed | `animateFloatAsState` for press scale (1.0 → 0.95, 100 ms); entrance with `Animatable` per tile, 30 ms stagger, 200 ms, max 9 tiles |
| MO3 | Shelf pages turn with a slight tilt and depth, not a flat slide | `HorizontalPager` with `graphicsLayer` driven by `pagerState.getOffsetDistanceInPages(page)` (scale 0.92 to 1, rotationY up to 8°); mirrored in RTL |
| MO4 | Reel swipe: the next Short's thumbnail slides up while the current one slides away, like Shorts | `VerticalPager` page offset; the player is released when the drag starts and only thumbnails move (§5.7), so nothing animates over a live player |
| MO5 | Small celebrations: Nook hops and a short burst of stars on All done; a gentle wave goodbye when the child picks Rest (the biggest moment is for stopping, not for watching) | A `Canvas` particle burst, at most 24 particles, 1 s, once; it and the hop finish before the choices fade in (300 ms, no movement), and nothing moves once the choices are visible; never on the reel's per-Short end, never scaled by count |
| MO6 | Loading: Nook "thinking" bob in the control band while the player loads; tiles fade in as pictures arrive | Infinite transition only while loading, stops on ready; no shimmer over pictures |
| MO7 | Parent side stays quiet | Standard Material motion only (screen transitions, ripples); no Nook animation, no particles |
| MO8 | Respect for motion settings and slow phones | System "Remove animations" (`Settings.Global.ANIMATOR_DURATION_SCALE` = 0) turns every animation into an instant change or a 100 ms fade; a parent setting "Less motion" does the same for the child side; `ActivityManager.isLowRamDevice()` turns off MO2 stagger and MO5 particles. **Budget:** 60 fps target on the shelf, paging and reel swipe; a Macrobenchmark `FrameTimingMetric` test on a low-end phone must show 90th-percentile frame time under 16.7 ms and 99th under 33 ms [targets, not measured] |

Rule for every item: no animated view is ever drawn inside the player's rectangle while the player exists, and the player itself is never animated (scaled, faded or rotated) while it plays.

### 4.9 Open source and release

#### O1. Repo and contributor docs
- MIT `LICENSE`, `README.md`, `CONTRIBUTING.md`, `CODE_OF_CONDUCT.md`, `SECURITY.md`, issue templates. Licences checked at build time with `app.cash.licensee`; an in-app licences screen from a generated list. Google's `oss-licenses-plugin` is not used because it brings in Play services.

#### O2. API key and quota handling
- See §6.7 and §6.8.

#### O3. Policy checklist wired to tests
- `docs/policy-checklist.md` maps each rule in §7 to a test or a manual check.

#### O4. Google Play release
- §7 and §8.6.

### 4.10 Moved out of v1.0

| Feature | Release | Why moved |
|---|---|---|
| QR and text-code export (Base45, CameraX) | v1.1 | File export covers moving phones; QR adds the camera permission and two libraries |
| Home-app (launcher) mode | v1.1 | Pinning covers the common case; launcher mode needs per-brand testing and a Families policy check |
| Device Owner kiosk (dedicated tablet) | later | Needs factory reset and adb; check Play's device-admin rules first |
| Bedtime window | v1.1 | The daily limit covers v1.0; DESIGN.md draws the field and can keep it hidden |
| Starter and Urdu packs | v1.1 | Need named vetting owners and a review process (`docs/packs/VETTING.md`) that do not exist yet |
| Recorded voice lines | v1.1 | Needs voice talent in English and Urdu; v1.0 uses text, pictures and one chime |
| Voice labels for channel names | v1.1 | Urdu text-to-speech availability varies by phone |
| Keep-paused-player option | only if M1-2 forces it | One pause behaviour in v1.0 (C6) |
| Periodic full re-walk | dropped | `videos.list` refresh finds removed videos (L4) |
| Middle age band (6 to 8) | dropped | Two layouts drawn in DESIGN.md |
| Per-profile language | v1.1 | One app language is enough for v1.0 |
| Night look | v1.1 | Drawn in DESIGN.md; not needed for release |
| Child "more like this" request list | v1.1 | Local only; nice to have |
| Activity summary and optional history | v1.1 | Daily totals already exist for T1 |
| Break reminder, limit on Again | v1.1 | Calm extras |
| New uploads wait for review | v1.1 | L6 covers strict parents |
| Preview as child (P7) | v1.1 | Made room for the reel; the parent can open kid mode to look |
| Loop each Short up to 3 times | v1.1, parent option | YouTube Shorts loops; v1.0 stops each Short on "Watch again" (R4) |
| Swiping on the player itself in the reel | only after a written answer from YouTube | May count as blocking player functionality (§5.7) |
| Animated Nook (Lottie or Rive) | when the brand team delivers rigged art | v1.0 animates the still poses (MO1) |
| Today's set (finite daily queue) | later | Another calm way to watch a short list |
| RSS refresh optimisation | later, only with a written policy answer | Unofficial feed; III.I.14 forbids "any technology other than YouTube API Services to access or retrieve API Data" |
| Remote management (encrypted sync, PT §E.2) | later | No backend in v1.0 |
| Taleemabad-owned offline lessons | later | Separate content and player |
| F-Droid, Android TV, iOS | later | |

### 4.11 Rejected, and why

| Idea | Who does it | Why rejected | Calm alternative |
|---|---|---|---|
| Offline YouTube downloads | Tubely, Glotzi | III.E.1; Play copyright policy (PT §A7) | Taleemabad-owned content later |
| Blocking YouTube ads | WhitelistVideo | III.I.5 | Say that YouTube may show ads; Made-for-Kids videos get no personalised ads (YouTube Help 9527654) |
| Blocking or disabling player links | degipe ("Watch on YouTube does nothing"), FamilyTube | III.I.4 | Screen pinning (§5.4) |
| Overlay or custom chrome on the player | none documented | RMF; III.I.6 | Controls beside the player; remove the player at end and pause |
| Background or audio-only play | — | III.I.9 | None |
| Piped, Invidious, NewPipe, youtube_explode, RSS or page scraping as a data source | dreygur, KidTube, degipe's research | III.I.14; API ToS | Data API only |
| Patching the YouTube Kids app | titaniumgui | Legal risk | None |
| An endless or algorithmic reel (YouTube Shorts as it is) | YouTube, Tubely's feed has no stated end | The two design features most linked to compulsive use: personalised curation and infinite scroll (§4.7) | The finite, parent-approved reel (R3 to R8) |
| Shorts that start the next one by themselves, or loop without end | YouTube Shorts | Principle 9; Hiniker 2018 | The child swipes; each Short ends on "Watch again" (R4) |
| Autoplay setting | PBS Kids | Principle 9 | Next episode button |
| Search or browsing for the child | YouTube Kids, Visor, degipe | Opens all of YouTube | Request list (v1.1) |
| Parent search in the app | WatchSafe, FamilyTube | `search.list` 100 calls a day for the whole project | Share from YouTube (P4) |
| Streaks, gems, earn-time | CapiBrowser, WYKY | Lures | Daily limit with a kind ending |
| Cloud AI safety score | TinyTuber, WhitelistVideo | Sends data off device; false alarms | Made-for-Kids only (L8), pick videos (L6), vetted packs later |
| Accounts and cloud sync | Streamu, Kivvie | Friction; child-data duties | File export (P9) |
| "100% safe" claims | Safe Vision | Untrue | Stated residual risks |
| Default channel list switched on | Safe Vision, Channel Lab | Parents must choose | Opt-in vetted packs (v1.1) |
| Comments, likes, YouTube playlists | YouTube | III.J.2 | None |
| "New!" badges, pulsing or still | CBeebies | Lures | No badge in v1.0 |

---

## 5. The end of a video, pauses and player links

### 5.1 The problem

When an embedded video ends, the player shows suggested videos; when paused it may show a "More videos" panel. Since 25 September 2018 `rel=0` cannot turn these off; it only limits them to the same channel (player parameters page, PT §A2). Creators can add end-screen elements in the last 5 to 20 seconds, though YouTube Help says "End screens aren't available for videos set as made for kids" (support.google.com/youtube/answer/6388789; the page does not mention embedded players). The player also carries links (the YouTube logo, the title, "Watch on YouTube", ad links).

What we may not do:
- cover the player: RMF, "must not display overlays, frames, or other visual elements in front of any part of a YouTube embedded player";
- change it: III.I.6, "modify, build upon, or block any portion or functionality of a YouTube player"; RMF, "must not make changes to the YouTube player that are not explicitly described by the API documentation";
- touch its links: III.I.4, "remove, obscure, alter, or disable any links that appear in YouTube players or in API Data".

What we may do: use documented parameters and documented IFrame API calls, and remove the player from our own layout.

### 5.2 End of a video

The player is disposable: one `YouTubePlayerView` plays one video once, then is released.

1. When the bridge reports the duration (`onVideoDuration`, sent on every PLAYING event), set `guardAt = duration − 1.0 s` (`END_GUARD_SECONDS`, tuned in M1-2; the videos resource page says the API duration may differ from playback by about 1 s).
2. On each `onCurrentSecond(t)` (every 100 ms while playing): if `t ≥ guardAt`, call `pause()`.
3. Remove `PlayerHost` from composition and call `release()`, which destroys the WebView (IFrame API: `destroy()` "removes the iframe").
4. Show All done in the same place: our thumbnail and card. While a player exists, nothing of ours is drawn inside its rectangle; controls sit only in the bands beside it.
5. Backstop: if `onStateChange(ENDED)` comes first (a missed tick, a seek), release at once and show All done. The end grid may be visible for the time between ENDED and release; M1-2 measures it.
6. Clear the resume point.

Pausing one second early is a judgement: it costs at most one second of content and means the end grid is not drawn in the normal case. IFrame docs warn that `stopVideo` "could put the player into any not-playing state", so we never rely on it. With Owner decision 1 Option A every playable video is made for kids, where YouTube says creator end screens are not available. Shorts in the reel use the same guard (§5.7).

### 5.3 Pause

On `PAUSED` (from our button or a tap on the player): wait 300 ms, save the position, release the player, show the Paused screen with the standard thumbnail. Resume builds a new player, `cueVideo(id, saved)`, then `play()`. We never intercept touches on the player. M1-2 records whether re-loading causes repeated pre-roll ads; if it does, see C6.

### 5.4 Links inside the player

**Facts.** The library sets a `WebChromeClient` but no `WebViewClient` on its WebView (read from `WebViewYouTubePlayer.kt` on 2026-11-30). With no `WebViewClient`, a top-level navigation leaves the WebView and Android picks an app to open the URL, usually the YouTube app or a browser [to confirm the exact behaviour for each link in M1-2]. A tap on a suggestion inside the end or pause panel normally loads that video inside the iframe; that is a sub-frame navigation, which a `WebViewClient` would not see anyway, and S1 handles it.

**Options.**

| | (a) Leave links as they are; rely on the operating system | (b) Send a link to the parent gate first | (c) Block links |
|---|---|---|---|
| How | No code touches links. Kid mode runs under screen pinning (S2); Android refuses to start another app while pinned [to confirm in M1-4]. Later, Device Owner lock task does the same with no exit. | A `WebViewClient` whose `shouldOverrideUrlLoading` returns true and opens the gate; after the PIN, the link opens in the YouTube app or browser. Needs access to the library's private WebView (fork). | `shouldOverrideUrlLoading` returns true and nothing happens. |
| Policy | Nothing of ours changes the player or its links. The OS limit applies to every app on the phone. | Honestly: the link still exists and works for an adult, but for a child it no longer does what it says. That can be read as "alter" or "disable" under III.I.4. Not to be built without written confirmation from YouTube (Owner decision 2). | Plainly "disable". Rejected. |
| Child experience | Pinned: a tap does nothing visible or shows Android's "App is pinned" message. Not pinned: the child leaves to the YouTube app. | The gate appears. | Nothing happens. |

**Default for v1.0: (a).** Kid mode asks for pinning on every start (S2). Option (b) is revisited only after a written answer from YouTube.

**Residual risk, stated plainly:** if the parent does not use pinning, or on a phone where pinning does not stop other apps opening, a child can tap a link in the player and reach the YouTube app or a browser. A child who learns the unpin gesture can also leave. We say this in onboarding, the listing, the README and the S6 guide.

### 5.5 Other moments

| Moment | Handling |
|---|---|
| A suggestion is tapped in the short window at end or pause | S1 guard: pause and release within about a second; "Back to your shelf" |
| A player link is tapped | §5.4 |
| An error | release; Nook error screen |
| Before play | `cueVideo` loads the thumbnail only; the IFrame API says the player does not request the video until `playVideo` or `seekTo` |
| App goes to background | release in `onStop` (S4) |
| Seek to the end (Big) | seek bar clamps to `guardAt − 0.5 s` |

### 5.6 Clauses relied on, and the written question for YouTube

| Clause | Source | How we rely on it |
|---|---|---|
| No overlays in front of the player | RMF | Nothing of ours inside the player rectangle; cards appear after release |
| No changes beyond the API documentation | RMF | Only documented parameters (`controls`, `rel`, `iv_load_policy`, `cc_load_policy`, `cc_lang_pref`, `hl`, `fs`, `origin`) and calls (`cueVideoById`, `playVideo`, `pauseVideo`, `seekTo`, `destroy`, `onStateChange`, `onError`, and `getVideoUrl` once the S1 upstream change exists) |
| III.I.4 links | Developer Policies | Links untouched (§5.4 a) |
| III.I.6 player functionality | Developer Policies | No JS or CSS injection; no touch interception |
| Playback only once visible | RMF | `cueVideo`, then `play()` after layout and the child's tap |
| At least 200x200 | RMF | Layout guarantees more |
| Referer | RMF; IFrame error 153 | Library sets `origin` and base URL to `https://<package>` |
| III.I.9 background | Developer Policies | Release in `onStop` |

**Question to send to YouTube API support (Owner decision 2):** "Our child-directed app (1) pauses the embedded player one second before the end and destroys it, then shows its own screen; (2) destroys the player when it is paused and recreates it on resume; (3) would like to send taps on player links to a parent PIN screen before opening them; (4) shows parent-approved Shorts in a vertical pager, one embedded player at a time, started when the child swipes to it, and would like to capture vertical swipes that start on the player (taps still reach the player); (5) offers this finite, parent-chosen Shorts reel alongside a library of long videos. Are (1) to (4) consistent with III.I.4, III.I.6 and the Required Minimum Functionality, and is (5) acceptable under III.I.1?" Until answered, (1), (2) and the reel with swipes outside the player ship because they use only documented calls and touch nothing on the player; (3) and the swipe-on-player part of (4) do not ship. The same text goes into the audit form (§6.8).

### 5.7 Shorts in the reel

**Policy constraints, re-read for the reel.**
- No overlays: nothing of ours in front of any part of the player (RMF). The reel's page indicator, buttons and Nook sit in bands.
- No change to the player (III.I.6, RMF): documented parameters and calls only.
- One player: RMF says a page "must not have more than one autoplaying YouTube player at a time". We go further: one player exists at all, on the settled page.
- Size: the viewport "must be at least 200px by 200px" (RMF).
- Visibility: an app "must not initiate an automatic playback until the player is visible", and playback should start only when more than half of the player is visible (RMF).
- III.I.1: clients must not "use YouTube API Services to create, offer, or act as a substitute for, or substantially similar service to" YouTube, which the policy explains as recreating YouTube's core experiences without significant independent value. A reel that feels like Shorts comes close to this line. Our independent value is the parent's choice of every Short, the limits and the finite end; we still ask in writing (question 5).

**Layout.** The player is the largest 9:16 rectangle that fits between a top band (Back, title, "Grown-ups" lock; 64 to 72 dp) and a bottom band (Previous and Next, 64 to 96 dp round buttons, plus the 48 dp safe area) after system insets. On a 412x915 phone that is about 340x605 dp; on a 360x640 phone about 230x410 dp, above the 200x200 minimum. A true full-height 9:16 player is therefore not possible with our controls outside it; the reel is tall, not full-screen. On landscape tablets the 9:16 player sits in the centre and the bands become wide side gutters, which are natural swipe areas.

**Where the swipe is captured.** The WebView takes every touch that lands on the player.

| Option | How | Policy | Feel | Decision |
|---|---|---|---|---|
| (i) Swipe zones and buttons outside the player | `VerticalPager` with its own drag on the bands and gutters only (`userScrollEnabled = false`, our `pointerInput` on the band areas calls `animateScrollToPage`); Next and Previous buttons | Touches nothing on the player | Close to Shorts on tablets (wide gutters); on phones the child swipes in the bottom band or taps Next | **v1.0** |
| (ii) Pager pages contain the player and rely on nested scrolling | Drag reaches the pager only if the WebView passes it up | Touches nothing | Like Shorts, if it works | Android's WebView does not take part in nested scrolling for a page that does not scroll, so drags on the player probably never reach the pager [to confirm in M1-6] |
| (iii) Intercept vertical drags over the player after the touch slop; taps still go through | A parent `pointerInput` in the `Initial` pass consumes vertical drags past the slop; the WebView receives a cancel | III.I.6 bans blocking "any portion or functionality of a YouTube player". With `controls=0` a vertical drag does nothing in the player [to confirm in M1-6], so nothing visible is blocked, but input over the player is intercepted. Grey area | Same as Shorts | Built behind a flag, **off**; turned on only after a written yes to question 4 |

**Starting the next Short.** The child's swipe or button press is a user action, and the new page is fully visible once it settles, so the next Short starts on settle: `cueVideo(id, 0)` then `play()`. This is not autoplay in the sense of principle 9: nothing starts without the child moving to it.

**One player at a time.** When a drag or button press starts, the current Short is paused and the player released, so the moving pages show only our thumbnails (MO4). On settle, the player is attached to the new page. To save time on slow phones, `ReelPlayerPool` keeps a single `YouTubePlayerView` and moves it between page containers (detach from one, attach to the next, `cueVideo` the new ID) instead of creating a new WebView per Short [M1-6 measures both]. A debug-build assertion fails if two player views are ever attached.

**When a Short ends.** YouTube's own app loops Shorts; the IFrame player shows its end screen instead. We use the end guard (§5.2) for every Short: pause one second before the end, release, show the Short's thumbnail with "Watch again" and the swipe hint. We do not use the `loop` parameter (it has "limited support in IFrame embeds" and needs a `playlist` parameter, PT §A2) and do not loop with `seekTo(0)` in v1.0. The S1 guard and pause rules (§5.3) apply unchanged.

**Unknowns for spike M1-6, with exit tests.**
1. A Short's ID plays in the embed with privacy-enhanced mode, and a vertical video fills a 9:16 player without bars. Exit: recordings of 10 Shorts on 2 phones.
2. Time from page settle to the first frame, creating a new player versus moving one view. Exit: median under 1.5 s on the low-end phone with the chosen method [target].
3. Whether a vertical drag that starts on the player reaches the pager without interception (option ii), and whether a vertical drag does anything in the player with `controls=0` (for question 4). Exit: yes or no, with a recording.
4. What the player shows at a Short's natural end, and that the guard prevents it on 20 Shorts. Exit: no end grid visible on any of the 20, or the measured window recorded.
5. `UUSH` and `UULF` completeness on 5 channels against the classifier (L5). Exit: counts match within the reasons the classifier lists.
6. Never two players: exit is a 30-minute swipe test with the debug assertion on and zero failures.

---

## 6. Architecture

The structure follows the Now in Android architecture guide: a data layer with Room as the single source of truth, repositories that expose `Flow`, ViewModels that expose one `UiState` per screen, unidirectional data flow, and fakes instead of mocks in tests.

### 6.1 Modules (11 for v1.0)

| Module | What it holds | Why it is a separate module |
|---|---|---|
| `app` | `MainActivity`, `ShareReceiverActivity`, navigation graph, Hilt graph, manifest | The only module that knows every other module |
| `feature:child` | Child shelf and long-video screens and their ViewModels | Child UI changes without touching parent code |
| `feature:reel` | `ReelScreen`, `ReelViewModel`, the reel's end card and breathe screen | The reel has its own gestures, pager and limits; keeping it apart lets it be switched off or moved without touching the shelf |
| `feature:parent` | Parent screens and ViewModels (onboarding, gate, library, add link, profiles, settings, export) | Separate room, separate rules (scrolling allowed, standard Material) |
| `core:domain` | Model types (`Profile`, `Source`, `Video`, `VideoKind`, `ParsedLink`), `LinkParser`, `VideoKindClassifier`, `PlaybackSession` and `ReelSession` (pure state machines), `UsageMeter`, `PinHasher`, quota arithmetic | Pure Kotlin, no Android: fast JVM tests, can move to Kotlin Multiplatform |
| `core:data` | Repository interfaces and implementations, Room database, DataStore, `SourceSyncer`, `RefreshWorker` | The single owner of persistence; features never see Room or the network |
| `core:network` | `YouTubeDataApi` (Retrofit), DTOs, `ApiKeyProvider` | The only module with Retrofit and the API key; tested with recorded fixtures |
| `core:player` | `PlayerBridge` interface, `AytpPlayerBridge` (the only code that imports android-youtube-player), `PlayerHost` composable, `ReelPlayerPool` (keeps the one player view and moves it between reel pages) | Keeps the third-party player behind one interface so everything else runs on a fake |
| `core:platform` | `LockTaskController`, `WebViewCheck`, `DiagnosticsLog`, file share helpers | Android system calls behind interfaces, so features use fakes in tests |
| `core:designsystem` | Theme and tokens from DESIGN.md, fonts, Nook art and its motion (`NookFigure`), shared components and motion specs (MO1 to MO8), the `LocalMotionLevel` that "Remove animations" and "Less motion" set | One place for the look |
| `core:testing` | Fakes for every interface above, test fixtures, test rules | Shared by all test source sets; never in the release build |

### 6.2 Dependency rules

```mermaid
graph TD
  app --> fchild[feature:child]
  app --> fparent[feature:parent]
  app --> freel[feature:reel]
  freel --> data
  freel --> player
  freel --> platform
  freel --> ds
  freel --> domain
  fchild --> data[core:data]
  fchild --> player[core:player]
  fchild --> platform[core:platform]
  fchild --> ds[core:designsystem]
  fchild --> domain[core:domain]
  fparent --> data
  fparent --> platform
  fparent --> ds
  fparent --> domain
  data --> network[core:network]
  data --> domain
  network --> domain
  player --> domain
  platform --> domain
  testing[core:testing] -.test only.-> data
  testing -.test only.-> player
  testing -.test only.-> platform
```

1. Features never depend on each other. Navigation between them is wired in `app`.
2. Features depend on `core:data` **interfaces** only; Hilt binds the implementations in `app`.
3. `core:domain` depends on nothing (not even Android).
4. Only `core:network` talks to the Data API; only `core:player` imports the player library; only `core:data` touches Room and DataStore.
5. A dependency check in `build-logic` fails the build if a module adds a project dependency not in this graph.

**Layering and data flow.**
- **Single source of truth:** Room. The network writes into Room; screens read only from Room. No screen shows a network response directly.
- **Repository contracts:** reads return `Flow<T>` of domain types (never DTOs or entities); writes and syncs are `suspend` functions that return a small sealed `SyncResult` (`Ok`, `QuotaStopped`, `Offline`, `Failed(reason)`). Repositories own threading (`Dispatchers.IO` injected).
- **ViewModels:** one per screen; expose `val uiState: StateFlow<XUiState>` built with `stateIn(viewModelScope, SharingStarted.WhileSubscribed(5_000), Loading)`; take user actions as plain functions (`onTileTap(id)`); one-off things (navigate, release the player) are fields in the state that the screen consumes and acknowledges, not separate event channels.
- **UiState:** a sealed interface per screen (`Loading`, `Ready(...)`, `Empty`, `Error(...)`); composables are stateless and take the state plus callbacks.
- **Tests:** fakes, not mocks. Every interface (`LibraryRepository`, `PlayerBridge`, `LockTaskController`, `Clock`) has a fake in `core:testing` with a few lines of test control (`emit`, `fail`). No Mockito.

```mermaid
flowchart LR
  A[YouTube Data API] -->|DTOs| B[core:network YouTubeDataApi]
  B --> C[core:data SourceSyncer]
  C -->|entities| D[(Room)]
  D -->|Flow of domain types| E[core:data LibraryRepository]
  E --> F[feature ViewModel]
  F -->|StateFlow UiState| G[Compose screen]
  G -->|user action| F
  F -->|suspend write or sync| E
  W[RefreshWorker] --> C
```

### 6.3 Data model (Room, `kidnook.db`)

Times are epoch milliseconds unless named `dayKey`.

| Table | Fields |
|---|---|
| `profile` | `id` PK, `name` (any word), `avatarKey`, `ageBand` (LITTLE, BIG), `dailyLimitMinutes` (null = none), `graceMinutes` (default 5), `captionsOn`, `shortsEnabled` (default false), `shortsDailyLimitMinutes` (default 15, null = none), `shortsPerSession` (default 10, null = all), `shortsRestGapMinutes` (default 30), `shortsBreakEvery` (null = off), `shortsOrder` (PARENT, SHUFFLE), `reelReplayAllowed` (default false), `sortIndex`, `createdAt` |
| `source` | `id` PK, `type` (CHANNEL, PLAYLIST, VIDEO_GROUP), `youtubeId`, `listId` (list actually walked), `originalUrl`, `mode` (ALL, PICKED), `kinds` (LONG, SHORT, BOTH), `autoAddNew`, `playInOrder`, `sortOrder` (NEWEST, OLDEST, PLAYLIST), `label` (parent's own name, optional), `apiTitle`, `apiThumbUrl`, `apiMadeForKids`, `apiVideoCount`, `apiFetchedAt`, `pendingPageToken`, `syncState` (OK, SYNCING, PAUSED_QUOTA, ERROR), `lastError`, `addedAt` |
| `profile_source` | `profileId`, `sourceId` (PK pair), `position`; cascade delete |
| `video` | `videoId` PK, `title`, `channelId`, `thumbUrl`, `durationSec`, `madeForKids`, `embeddable`, `privacyStatus`, `liveBroadcastContent`, `regionAllowed`, `regionBlocked`, `embedWidth`, `embedHeight`, `kind` (LONG, SHORT), `kindOverride` (parent's "Show as a long video"), `status` (see L2), `lastErrorCode`, `fetchedAt` |
| `source_video` | `sourceId`, `videoId` (PK pair), `position`, `publishedAt`, `picked`, `hidden`, `firstSeenAt` |
| `playback_resume` | `profileId`, `videoId` (PK pair), `positionSec`, `updatedAt` |
| `daily_usage` | `profileId`, `dayKey` (PK pair), `playedSeconds`, `extraSeconds`, `shortsSeconds`, `shortsCount`, `lastReelEndAt`, `updatedAt`; rows older than 8 days deleted |
| `sync_run` | `id`, `startedAt`, `finishedAt`, `unitsUsed`, `result`; kept 30 days |
| `quota_ledger` | `pacificDayKey` PK, `unitsUsed` |
| `pending_link` | `id`, `rawText`, `profileIds`, `createdAt` |

Fields prefixed `api` and the `video` metadata columns are API data under the 30-day rule (L4). `label`, `name` and IDs are parent data.

DataStore (Preferences, app-private, excluded from backup and transfer): `settings` (privacy version accepted, app language, lock mode, profile-switch gate, last active profile, parent's own API key, "Less motion", the current reel session's seed and position) and `security` (PIN hash, salt, iterations, recovery-code hash, failed attempts, lockout times, biometric and phone-lock options). Plain Preferences DataStore, no custom serializer; see S3 for why the PIN file is not encrypted.

### 6.4 The player bridge

```kotlin
interface PlayerBridge {
  val events: Flow<PlayerEvent>        // Ready, State(s), Second(t), Duration(d), VideoId(id), VideoUrl(url), Error(code)
  fun cue(videoId: String, startSeconds: Float)
  fun play(); fun pause(); fun seekTo(seconds: Float)
  fun release()
}
```

`AytpPlayerBridge` adapts the library's `YouTubePlayerListener` callbacks into `PlayerEvent`s. `FakePlayerBridge` in `core:testing` lets a test script events ("Ready, State(PLAYING), Duration(120), Second(0.1) … Second(119.1)") and records the calls the session made. This is how every playback test runs in CI without live YouTube.

### 6.5 Playback state machine

`PlaybackSession` (in `core:domain`, pure Kotlin, used by both `feature:child` and `feature:reel`) receives `PlayerEvent`s and user actions, and returns a new state plus effects (`Cue`, `Play`, `Pause`, `Release`, `SaveResume`, `AddPlayedTime`). `PlayerViewModel` and `ReelViewModel` run the effects against `PlayerBridge` and the repositories. The session never touches Android. It moved from `feature:child` to `core:domain` when the reel became a second feature that plays video, because features may not depend on each other.

`ReelSession` (also `core:domain`) wraps one `PlaybackSession` per Short and adds the reel rules: the list built once from approved Shorts in R8 order and cut to `shortsPerSession`; `Swipe(next|previous)` and button actions that emit `Release` at drag start and `Cue`, `Play` on settle; the breathe break every `shortsBreakEvery`; `ThatsAll` after the last item, with no wrap unless `reelReplayAllowed`; and the Shorts daily limit.

```mermaid
stateDiagram-v2
  [*] --> Loading: tile tapped (limit and approval checked)
  Loading --> Playing: State PLAYING and video approved
  Loading --> Failed: Error(code)
  Playing --> Buffering: State BUFFERING
  Buffering --> Playing: State PLAYING
  Playing --> PauseWait: State PAUSED
  PauseWait --> Playing: State PLAYING within 300 ms
  PauseWait --> Paused: 300 ms passed / Release
  Paused --> Loading: Resume tapped / new player, cue at saved time
  Playing --> EndGuard: Second(t) >= duration - 1 s / Pause
  EndGuard --> Finished: Release
  Playing --> Finished: State ENDED (backstop) / Release
  Playing --> Blocked: switch detected (S1) / Pause, Release
  Playing --> TimeUp: limit reached and grace not met / Pause, Release
  Playing --> Failed: Error(code) / Release
  Finished --> [*]: All done screen
  Blocked --> [*]: Back to your shelf
  TimeUp --> [*]: Rest screen
  Failed --> [*]: This one won't play
```

The reel around it:

```mermaid
stateDiagram-v2
  [*] --> Settled: reel opened (Shorts on, limits and rest gap checked, list built)
  Settled --> Playing: page settled / Cue, Play (one player)
  Playing --> Dragging: drag in a band or button pressed / Pause, Release
  Dragging --> Settled: new page settled
  Playing --> ShortEnded: end guard / Pause, Release
  ShortEnded --> Playing: Watch again / Cue, Play
  ShortEnded --> Dragging: swipe or Next
  Settled --> Breathe: count reached shortsBreakEvery
  Breathe --> Settled: 20 s passed
  Settled --> ThatsAll: past the last item or shortsPerSession reached
  Playing --> TimeUp: Shorts or overall limit / Pause, Release
  ThatsAll --> [*]: Back to shelf or Rest; rest gap starts
  TimeUp --> [*]: That's all for Shorts today, or Rest
```

### 6.6 Traced example: from "child taps a tile" to "All done"

1. `SourceShelfScreen` (`feature:child`) calls `onVideoTap(videoId)` on `SourceShelfViewModel`.
2. The ViewModel puts `navigateTo = PlayerRoute(profileId, sourceId, videoId)` in its `UiState`; the screen navigates and acknowledges.
3. `PlayerViewModel` (`feature:child`) starts: it reads `LibraryRepository.approvedVideoIds(profileId)`, `LibraryRepository.video(videoId)` and `UsageRepository.remainingToday(profileId)` (all `core:data`, from Room).
4. It creates `PlaybackSession(approvedIds, video, remaining, resumeAt)`; `UsageMeter` (`core:domain`) says time is left, so the session enters `Loading`.
5. `PlayerScreen` composes `PlayerHost` (`core:player`) beside the control bands. `PlayerHost` creates `YouTubePlayerView` with `IFramePlayerOptions` (C4) through `AytpPlayerBridge`.
6. `AytpPlayerBridge` emits `Ready`; the session returns `Cue(videoId, resumeAt)`, then `Play`; the ViewModel calls `bridge.cue(...)` and `bridge.play()`.
7. The library reports `State(PLAYING)` and `Duration(d)`; the session checks the video against the approved set, sets `guardAt = d − 1`, and enters `Playing`.
8. Every `Second(t)` event: the session returns `AddPlayedTime(Δ)`; every 5 s the ViewModel calls `UsageRepository.addPlayed(profileId, seconds)` and `LibraryRepository.saveResume(profileId, videoId, t)`.
9. At `t ≥ guardAt` the session returns `Pause` and enters `EndGuard`, then `Release`; the ViewModel calls `bridge.pause()`, sets `playerVisible = false` so `PlayerHost` leaves composition, and calls `bridge.release()`.
10. The session enters `Finished`; the ViewModel clears the resume point and emits `PlayerUiState.AllDone(video, hasNextEpisode)`.
11. `PlayerScreen` shows `AllDoneScreen` (`feature:child`, components from `core:designsystem`) in the space the player used.

### 6.7 API key handling

1. **Official build key:** a Google Cloud project owned by Taleemabad [owner: name], YouTube Data API v3 only, restricted to Android package `com.oyekamal.kidnook` and the SHA-1 of the Play App Signing certificate (PT §B3). Never in git: CI reads the GitHub Actions secret `YT_API_KEY` into `BuildConfig`. Calls send the `X-Android-Package` and `X-Android-Cert` headers that Android-restricted keys need when called over REST [to confirm against Google Cloud docs in M2]. The key can still be extracted from the APK (Google: bypassing the restriction "is straightforward", PT §A6); abuse costs quota, not money.
2. **Forks and builds without a key:** the app runs, plays nothing new, and the Add screen says "This build has no YouTube API key". No keyless fallback (RSS, oEmbed, scraping) because of III.I.14.
3. **Parent's own key (advanced setting):** used instead of the build key; stored in app-private DataStore.
4. **Per-install cap:** `QuotaLedger` caps each install at 300 units a Pacific day; a big first sync continues the next day and the parent is told.

### 6.8 Quota budget, audit and what users see when it runs out

**Per family** (8 channels of about 300 long videos; 2 Shorts-only channels of about 300 Shorts each; 3 playlists of 30; 20 single videos; 15 single Shorts):

| First setup | Units | Daily steady state | Units/day |
|---|---|---|---|
| Resolve 10 channels | 10 | First page of 10 channel lists | 10 |
| Walk 2,400 long-video items | 48 | Walk 3 playlists | 3 |
| Details for 2,400 videos | 48 | Details for 1 to 3 new videos or Shorts | 1 |
| Walk 2 `UUSH` Shorts lists (600 items) | 12 | Metadata refresh, every 20 days: (48 + 12 + 9 + 1) / 20 | 4 |
| Details for 600 Shorts | 12 | | |
| 3 playlists | 9 | | |
| 20 single videos and 15 single Shorts | 1 | | |
| **Total** | **140** | **Total** | **about 18** |

If `UUSH` fails the spike, a Shorts-only channel must be walked through its whole uploads list and classified (L5): for a channel of 1,000 uploads that is 41 units at setup instead of 13. Classification itself costs nothing extra, because the vertical check uses fields from the `videos.list` call we already make.

**At scale:** the default 10,000 units a day covers about 10,000 / 18 ≈ **550 active families**. 10,000 active families need about 180,000 units a day, plus about 14,000 for new installs if 1% set up each day: about **195,000 units a day**, nearly 20 times the default.

**Audit and extension, started early.** A quota extension needs an audit through the "YouTube API Services - Audit and Quota Extension Form" (support.google.com/youtube/contact/yt_api_form). The guide says the audit checks that "your project is in compliance with the YouTube API Services Terms of Service", gives no timeline ("will contact you as soon as possible"), and does not require an audit before launch, only for more quota. Plan: create the Cloud project in M0; file the form after M1 and before M2, with the spike results, the privacy policy draft, this plan's §5 and the §5.6 question; re-file with the closed-test build in M7.

**Early warning.** A Google Cloud Monitoring alert on the project's Data API quota usage, sent to the owner [owner: name], at 30% of the daily limit on any day and at 50% on any day. The first alert means "file or chase the extension now", long before adds fail. The per-install ledger also logs units to P8, so testers can report heavy use.

**When quota runs out:**

| What | Effect |
|---|---|
| Watching approved videos | Unaffected: the embedded player does not use Data API quota |
| Adding a link | "YouTube is busy today. We'll add it tomorrow." The link waits in `pending_link` and is retried after midnight Pacific |
| Daily refresh | Skipped; new uploads arrive a day late |
| Many days in a row | After 30 days without refresh, items become NEEDS_REFRESH (L4) and are hidden until quota returns |

### 6.9 Threat model: how a child might leave or see unapproved video

| # | Route | Kid mode not pinned | Pinned (v1.0 default) | Device Owner (later) | What we do |
|---|---|---|---|---|---|
| 1 | Home or Overview, open another app | open | blocked | blocked | Ask for pinning every time (S2) |
| 2 | Unpin gesture (hold Back and Overview) | n/a | **leaves the app** | not possible | Guide: "Ask for PIN before unpinning" (S6) |
| 3 | Tap a link in the player (logo, title, Watch on YouTube, ad) | **leaves to the YouTube app or browser** | blocked by Android [to confirm in M1-4] | blocked | Links untouched (§5.4); stated residual risk |
| 4 | Tap a suggestion at end or pause | guard S1 | guard | guard | §5.2, §5.3 |
| 5 | Notification shade, quick settings | open | blocked [to confirm per brand] | blocked | — |
| 6 | Restart the phone | leaves | pin lost | stays | Pinning asked again at next kid-mode start |
| 7 | Share a link into the app | gate | gate | gate | P4 |
| 8 | Guess the PIN | lockout | lockout | lockout | S3 |
| 9 | Watch the parent type the PIN | possible | possible | possible | 6-digit advice; fingerprint option |
| 10 | Switch to a sibling's profile | gate | gate | gate | S5 |
| 11 | Change the date or force-quit to reset time | no effect | no effect | no effect | T1 |
| 12 | Clear app data in Settings | wipes library; nothing gained | blocked | blocked | — |
| 13 | Uninstall | possible | blocked | blocked | Family Link guide |
| 14 | Voice assistant "open YouTube" | open | [to confirm in M1-4] | blocked | Family Link guide |
| 15 | Split screen | open | blocked | blocked | — |
| 16 | Watch Shorts past the parent's intent by swiping fast | session count, Shorts daily limit, rest gap | same | same | R5, R6; nothing loops or refills |
| 17 | A Short's player link (logo, title) in the reel | as row 3 | as row 3 | blocked | Same as long videos (§5.4) |

**What we cannot stop on a normal phone:** a child who unpins, uninstalls, uses another phone, or (without pinning) taps a player link. The app makes leaving harder; it does not make it impossible, and no text in the app, listing or README may say otherwise.

### 6.10 Errors and no network

| Situation | Child sees | Parent sees | App does |
|---|---|---|---|
| Offline, shelf open | shelf from Room | "Offline" | nothing |
| Offline, tap a video | "We need the internet to watch" | — | no player created |
| Network drops mid-video | our spinner in the band; time not counted | — | after 30 s buffering: release, same card, resume kept |
| Quota exhausted | nothing changes | §6.8 messages | stop API calls until midnight Pacific |
| Key invalid or restricted (403) | nothing changes | "Update the app" or "Check your own key" | stop API calls; P8 log |
| Error 100, 101, 150, 2, 5 | "This one won't play" | listed in L3 | `PLAY_ERROR` |
| Error 153 | same | "Player setup problem; please share a report" | a Referer bug in our build |
| WebView missing or old | "Ask a grown-up" | update link (A5) | no player |
| Stale over 30 days | placeholder art, parent label | "Needs internet to refresh" | refresh on next connection (L4) |

### 6.11 Other security points

- Exported components: `MainActivity` (launcher), `ShareReceiverActivity` (`ACTION_SEND` only), the export-file `ACTION_VIEW` filter. Everything else `exported=false`.
- `allowBackup=false` with `dataExtractionRules` excluding everything (P9).
- HTTPS only; `network_security_config.xml` with no user CAs in release builds.
- No `addJavascriptInterface` of ours; the library adds its own two bridges.
- R8 on release builds (the library ships consumer rules since 13.1.0).

---

## 7. Privacy and compliance checklist

A checklist for the team, not legal advice. Nothing here has been reviewed by a lawyer, Google Play or YouTube. A box is ticked only when a named person links the evidence.

### 7.1 YouTube API Services

| # | Item | Source | Where | Done |
|---|---|---|---|---|
| Y1 | Official embedded player and Data API only; no download, offline, audio split | III.E.1, III.I.7 | Principles 1 | [ ] |
| Y2 | No change to ads | III.I.5 | Principles 2 | [ ] |
| Y3 | No change to player links | III.I.4 | §5.4 | [ ] |
| Y4 | No overlays; no player changes beyond the API docs | RMF; III.I.6 | §5 | [ ] |
| Y5 | No nested iframe | III.I.21 ("situate the YouTube player in a nested or hierarchical iframe lineage") | The library loads one page with one player iframe into one WebView (`loadDataWithBaseURL`) | [ ] |
| Y6 | No background play | III.I.9 | S4 | [ ] |
| Y7 | Referer identification | RMF | C4 | [ ] |
| Y8 | Playback only once visible; no autoplay | RMF | C4 | [ ] |
| Y9 | Notify Google that the client is child-directed | III.J.1.b: "notify Google of the child directed nature of your Child-Directed API Client using the tools provided" | See below | [ ] |
| Y10 | No personalised ads or remarketing; no write actions | III.J.1.c, III.J.2 | No ads of ours; read-only | [ ] |
| Y11 | Look up Made for Kids for each embedded video; tracking off for those | III.E.4.j | L2, L8 | [ ] |
| Y12 | Delete or refresh stored data within 30 days | III.E.4.d | L4 | [ ] |
| Y13 | Keep stored data consistent with current data | III.E.4.e ("must use reasonable efforts to ensure that their stored API Data is consistent") | L4 | [ ] |
| Y14 | Delete user data within 7 days of a request | III.E.4.g | No data held by us; RESET and uninstall delete local data | [ ] |
| Y15 | Privacy policy: always accessible, says the client uses YouTube API Services, links to Google Privacy Policy, explains data, contact | III.A.2 | P1, §7.5 | [ ] |
| Y16 | Show YouTube as the source; do not obscure attribution | III.F.2 | About screen and listing: "Videos are played by YouTube" | [ ] |
| Y17 | No other technology to retrieve API data | III.I.14 | No RSS, oEmbed or scraping | [ ] |
| Y18 | Quota: do not get around limits; one API project | API ToS | §6.7, §6.8 | [ ] |
| Y19 | No "YouTube", "YT", "Tube" in name or icon | Branding Guidelines | Principles 14 | [ ] |
| Y20 | Not a substitute for YouTube | III.I.1: must not "use YouTube API Services to create, offer, or act as a substitute for, or substantially similar service to" YouTube | The Shorts reel comes closest; independent value is parent curation, limits and a finite end; written question 5 (§5.6) | [ ] |
| Y21 | One autoplaying player at a time; playback only when visible; at least 200x200 | RMF | Reel: one player exists at all; starts on settle; smallest box about 230x410 dp (§5.7) | [ ] |

**Y9, the notification mechanism.** III.J.1.b links "the tools provided" to support.google.com/policies/answer/9664901 ("Tools for designating websites and applications as child-directed"). Read on 2026-11-30, that page lists tools for websites (Search Console), Play apps (the Play Console "Target audience and content" page) and iOS apps, and links to the YouTube API terms, but it names **no tool for YouTube API clients**. The audit and quota form page does not say whether the form asks about it, and no player parameter for it exists in the player parameters page. So: (1) declare the children's audience in Play Console (which the linked page lists as the tool for Play apps); (2) state "child-directed" in the audit form's use-case text; (3) ask YouTube API support in writing which tool they mean [policy question to YouTube].

### 7.2 Google Play Families policy

| # | Item | Plan | Done |
|---|---|---|---|
| F1 | Target age groups: Play offers "Age 5 and under", "Ages 6-8", "Ages 9-12", "Ages 13-15", "Ages 16-17", "Ages 18 and over". We tick **5 and under, 6-8 and 9-12**, which matches the Little (3 to 5) and Big (6 to 12) bands. The app is then "designed primarily for children under 13" and must meet the Families requirements. Whether to also tick 18 and over for the parent area (which would make it a mixed audience) [to confirm in Play Console; recommended: no] | O4 | [ ] |
| F2 | Listing, screenshots and onboarding match those groups; for 5 and under the page asks for "a clear role for parents ... or clear information for parents", which P1 and the listing give | §8.6 | [ ] |
| F3 | No ads; ads declaration "No" | | [ ] |
| F4 | Only SDKs allowed in child-directed apps; dependency allowlist in CI | §6.1, §8.3 | [ ] |
| F5 | No advertising ID, no `AD_ID` permission | merged-manifest check | [ ] |
| F6 | No location, no phone number | merged-manifest check | [ ] |
| F7 | Privacy policy URL matching real behaviour | §7.5 | [ ] |
| F8 | Data safety form from a network capture | §7.3 | [ ] |
| F9 | Content rating questionnaire | O4 | [ ] |
| F10 | Not "merely a webview of a website" | The app is a library manager with its own UI around the official embed [to confirm in pre-launch review] | [ ] |
| F11 | Parent responsibility for added content stated | P1, listing | [ ] |
| F12 | Target API 36 | §6 | [ ] |
| F13 | Developer account and testing rule: the Play page says personal accounts created after 13 Nov 2023 need "a minimum of 12 testers who have been opted in continuously for at least 14 days"; it does not mention organisation accounts [to confirm in Play Console] | Owner of the Play account: [name]. If personal: tester list owner [name], 12 testers named before M7 | [ ] |
| F14 | Nothing in the reel or the motion design uses "shocking or emotionally manipulative tactics" (Families policy wording on ads and purchases, applied here as a design rule) | §4.7 limits; §4.8 calm rule | [ ] |

### 7.3 Data safety form (draft, corrected)

Play's guidance (support.google.com/googleplay/android-developer/answer/10787469, read 2026-11-30): "Collect" means "transmitting data from your app off a user's device"; it includes "user data transmitted off device from your app by libraries and/or SDKs" and "user data collected from a webview which has been opened from your app"; only "a webview in which users are navigating the open web" is exempt. Our player WebView is opened by our app and is not the open web, so what YouTube's player collects must be declared.

| Question | Draft answer | Note |
|---|---|---|
| Does the app collect user data? | **Yes** [to confirm] | Through the embedded YouTube player and Data API requests, not by our own code |
| Device or other IDs | Collected [to confirm from the capture whether cookies or identifiers are set in privacy-enhanced mode] | Play defines these as "Identifiers that relate to an individual device, browser or app" |
| App activity: app interactions (videos played) | Collected [to confirm] | Playback events go to YouTube |
| Approximate location | [to confirm] whether an IP address sent to YouTube must be declared as approximate location | |
| App info and performance: crash logs, diagnostics | Not collected by our code; Android vitals come from Google Play [to confirm wording] | P8 log is shared only by the parent's own action, to a person they choose |
| Purpose | App functionality (playing video) [to confirm whether "Advertising" must be added because YouTube may show contextual ads on made-for-kids videos] | |
| Shared with third parties | [to confirm] whether transfer to Google by the embedded player counts as "sharing" | |
| Encrypted in transit | Yes (HTTPS only) | |
| Deletion | No data held by us; RESET or uninstall deletes local data; Google's data is managed through Google [to confirm wording] | |

Method: run the release build through an on-device capture (for example PCAPdroid) for a full session (setup, add, sync, play, end, pause, limit, export). List every host and cookie. Expected: `www.googleapis.com`, `www.youtube-nocookie.com` and the hosts the embed loads (video, image and ad hosts) [list to confirm]. Any other host is a bug.

### 7.4 Children's privacy law in brief

- **COPPA (US):** applies to operators of child-directed apps that collect personal information from children under 13; this can include third parties collecting through the app [to confirm with counsel]. Owner decision 1 Option A keeps every played video in YouTube's made-for-kids regime. Amended rule details (PT §C) [to confirm with counsel].
- **GDPR Article 8 / UK Children's Code:** our code sends nothing to us; YouTube's processing is disclosed. The Children's Code nudge standard (UI §2.5, read second-hand) asks services to nudge toward breaks and wellbeing; the reel's breathe break, session count and rest gap are our answer for the one feature that pulls the other way. Shorts usage stays on the phone (R9).
- **Pakistan:** no comprehensive data protection law in force; the draft bill bars tracking and targeted ads aimed at children (PT §C) [to confirm status at release].
- **Never claim** "COPPA certified" or "GDPR compliant". Say what the app does.

### 7.5 Privacy policy hosting

The policy (`PRIVACY.md`, now a draft that still needs legal review) is published at a stable URL before the Play listing: GitHub Pages for this repository, or a page on taleemabad.com [owner: name, choose one]. The same text is bundled in the app (About screen), so it stays "easily accessible ... at all times" offline (III.A.2). The policy must be updated to match §7.3 before release.

---

## 8. Quality bar and testing

### 8.1 Definition of done for a feature

1. Unit tests for logic, UI tests for screens, all in CI, none calling live YouTube.
2. Screenshots at the five sizes, LTR and RTL, where the feature has UI.
3. Works in Urdu.
4. Passes the policy checks in §8.3.
5. The matching row in `docs/policy-checklist.md` is updated.

### 8.2 Test layers

| Layer | Runs where | What it covers |
|---|---|---|
| Unit (JVM) | CI | `LinkParser` (60+ URLs, including Shorts links), status rules, `VideoKindClassifier`, quota ledger, `ReelSession` (finite list, session count, no wrap without replay, breathe break, rest gap across restarts, shuffle seed stable when swiping back, Shorts and overall limits together), `UsageMeter` (buffering, force-quit, clock rollback, midnight), `PinHasher` and lockout, `PlaybackSession` (end guard, ENDED backstop, pause wait, switch detection, time up, errors), export and import round trip |
| Repository and sync | CI | `SourceSyncer` and `RefreshWorker` against MockWebServer with recorded fixtures; Room in memory; 30-day deletion with a fake clock |
| ViewModel | CI | Each ViewModel with fake repositories and `FakePlayerBridge`; assert `UiState` sequences with Turbine |
| UI (Compose, Robolectric) | CI | Every child and parent screen; no vertical scroll on child screens (the reel's pager is the one intended vertical gesture, and it moves only by bands and buttons); gate not passable by tap; no node intersects the player rectangle, in the player screen and on every reel page; never more than one `PlayerHost` composed; motion off when "Remove animations" or "Less motion" is set |
| End to end on emulator | CI (Gradle managed devices, API 26 and 36) | Full flows with Hilt test modules swapping in fakes: first run → add a link (fixture API) → child shelf → play (`FakePlayerBridge` scripted to the end) → All done → Rest at the limit; reel: open → swipe in the band to Short 10 → "That's all" → rest gap; Shorts daily limit; background pause; RTL run |
| Screenshot | CI (Roborazzi) | 360x640, 412x915, 600x960, 800x1280, 1280x800; LTR and RTL; font scale 1.0 and 1.3 (child), 2.0 (parent) |
| Real player | devices, M1 and M7 only | Embeds, Referer, end and pause windows, link behaviour under pinning, ads, WebView versions, Shorts in a 9:16 player, settle-to-first-frame time (M1-6) |
| Frame time | Macrobenchmark on a low-end phone, M6 and before release | `FrameTimingMetric` on shelf paging, reel swiping, All done celebration: 90th percentile under 16.7 ms, 99th under 33 ms [targets] |
| Accessibility | CI and manual | Accessibility Test Framework checks; TalkBack script |
| Device matrix | manual | Three phone brands common in Pakistan, one Android Go phone, a 7 inch and a 10 inch tablet [models to confirm, Taleemabad] |
| Children | supervised, with parent consent | Can a 4-year-old find a video and stop? Can a 10-year-old leave the app? [plan only] |

Live YouTube is never called in CI. The only code that talks to YouTube (`AytpPlayerBridge`, `YouTubeDataApi`) is thin and checked on devices and in a weekly non-blocking job that resolves a fixed list of public IDs with the CI key.

### 8.3 Policy checks

| Check | How |
|---|---|
| No overlay | UI test: while `PlayerHost` is composed, no other node intersects its bounds; All done and Paused compose only after it leaves |
| No background play | E2E: background the activity, assert `release()` was called |
| No autoplay | `PlaybackSession` and `ReelSession` tests: `Play` only follows a user action (tile tap, the Shorts tile tap, Again, Resume, Next episode, or a reel swipe or button press settling on a page); never after a Short ends or after "That's all" |
| Links untouched | Code review rule and a lint check: no `WebViewClient` or `shouldOverrideUrlLoading` in `core:player` |
| Allowed dependencies | `build-logic` compares the release runtime classpath with `allowed-dependencies.txt` |
| Allowed permissions | merged release manifest allows only `INTERNET`, `ACCESS_NETWORK_STATE`, `USE_BIOMETRIC` and what WorkManager adds (`WAKE_LOCK`, `RECEIVE_BOOT_COMPLETED`, `FOREGROUND_SERVICE` [to confirm the list for the WorkManager version used]); fails on `AD_ID`, location, phone, contacts, storage, camera |
| Hosts | capture before each release (§7.3) |
| 30-day rule | worker test with a fake clock |
| Name | lint: no "YouTube", "YT" or "Tube" in `app_name` in any locale |
| Licences | `app.cash.licensee` fails on GPL or unknown licences |

### 8.4 Low-end devices and tablets

Targets (not measured): download under 15 MB per device; cold start under 3 s on an Android Go phone; no dropped frames when paging on a 2 GB phone (Macrobenchmark). One WebView at a time, released at every end and pause. Thumbnails sized to the tile. Every child screen works in both orientations on tablets (apps targeting API 36 cannot lock orientation on large screens [to confirm in M0]).

### 8.5 Crash and diagnostics

No crash SDK. P8's local log and stack trace file, shared only by the parent. Play Console Android vitals for crash and ANR rates. A `SECURITY.md` route for bypass reports.

### 8.6 Google Play release checklist

1. Play developer account: organisation account for Taleemabad [owner: name]; if personal, the 12-tester rule (F13).
2. Play App Signing on; API key restricted to the Play signing SHA-1.
3. Listing: title `Kidnook: Safe Kids Videos`; "Not affiliated with or endorsed by YouTube or Google"; "YouTube plays the videos and may show its own ads"; "Use screen pinning; without it a child can leave the app through links in the YouTube player"; screenshots from the release build.
4. Target audience (F1), content rating, ads declaration, Data safety (§7.3), privacy policy URL (§7.5).
5. Pre-launch report reviewed.
6. Internal test → closed test (14 days if required) → production.
7. Release notes in English and Urdu; git tag.

---

## 9. Roadmap

Sizes: small (S), medium (M), large (L). No dates. Each milestone ends with a test a reviewer can run. The first step after M0 is the player test, M1-1, planned as about one week of work.

| Milestone | Size | Scope | Exit test |
|---|---|---|---|
| **M0 Repo and skeleton** | S | Gradle project with the 11 modules (§6.1) and the dependency rule check; CI (unit, Robolectric, lint, dependency and permission checks, licence check); empty screens; Google Cloud project created and key restricted; Play account owner named | CI green; a test branch that adds a forbidden dependency or a cross-feature dependency fails CI |
| **M1 Spikes** | M | M1-1 player in a WebView: Referer, privacy-enhanced mode, `play()` after a tile tap with no extra gesture, minimum WebView version, background release. M1-2 end and pause windows (how long suggestions are visible), what each player link does, bridge events during ads, switch detection (S1), re-load ads after pause. M1-3 `UULF` on 5 channels and the vertical-plus-duration rule. M1-4 pinning on 3 brands: setting needed first, does it stop the YouTube app opening from a player link, shade, assistant. M1-5 share of made-for-kids videos in 20 candidate learning and Urdu channels plus 10 Shorts-heavy children's channels, reported separately for long videos and Shorts. M1-6 the reel: the six unknowns and exit tests in §5.7 | Written reports in `docs/spikes/` with screen recordings; decisions recorded for `END_GUARD_SECONDS`, the S1 method, the Short classifier method, the minimum WebView and the reel's player method (new or moved view); numbers for Owner decision 1; the §5.7 exit tests met |
| **Audit filing** (between M1 and M2) | S | File the YouTube audit and quota extension form with M1 results, the privacy policy draft and the §5.6 question; send the §5.6 question to YouTube API support | Form submitted; reference number recorded in `docs/policy-checklist.md` |
| **M2 Library core** | M | `core:domain` parser, `core:network`, `core:data` (Room, DataStore, syncer, worker, quota ledger), P3, P4, P5, L1 to L10 | Fixture tests pass; adding 10 real sources on a device gives counts that match YouTube except for the reasons listed in L3; a fake-clock test proves 30-day deletion |
| **M3 Child shelf and player** | L | C1 to C9, `core:player`, `PlaybackSession`, S1, S4, A3, the reel tile placeholder | E2E with `FakePlayerBridge` passes; on 3 devices, 20 videos each end on All done with the end grid visible for no longer than the bound set in M1-2; overlap and background tests pass |
| **M3b Shorts reel** (added by owner decision A) | M | `feature:reel`, `ReelSession`, `ReelPlayerPool`, R1 to R9, L5 classifier in the add flow, reel E2E | E2E: open the reel, swipe in the band through 10 Shorts, reach "That's all", rest gap blocks re-entry, Shorts limit ends the reel; on 3 devices no end grid on 20 Shorts and never two players (debug assertion) in a 30-minute swipe test |
| **M4 Gate, profiles, time** | M | P1, P2, P6, S3, S5, T1 to T4, Shorts limits in the profile screen | Time tests pass; a tester cannot open the parent area without the PIN in 10 minutes; recovery code and RESET both work |
| **M5 Pinning, diagnostics, backup** | S | S2, S6, P8, P9, A5, backup rules | The M1-4 script passes on 3 brands; a forced crash produces a shareable report; export then import on a second phone restores the library; a phone-to-phone transfer does not copy app data |
| **M6 Urdu, accessibility, motion, design pass** | M | A1, A2, A4, MO1 to MO8 with the still poses (Lottie Nook only if the brand team has delivered rigged art), DESIGN.md tokens | Urdu screenshots approved by a native reader; accessibility checks pass; TalkBack script done; frame-time targets met on the low-end phone; with "Remove animations" on, no screen animates |
| **M7 Compliance and closed test** | M | Privacy policy published, Data safety from capture, checklist complete, closed test | Every row in §7 has evidence or "not applicable"; no unknown hosts in the capture; 14 days of closed test with no open P1 bug |
| **v1.0 on Google Play** | S | Production release | Live; listing matches §8.6 |
| **v1.1** | M | Items marked v1.1 in §4.10 | Each item's tests pass |
| **Later** | — | Items marked later in §4.10 | Separate plans |

---

## 10. Risks

| # | Risk | What would settle it | Owner |
|---|---|---|---|
| R1 | Suggestions stay visible at end or pause for longer than expected | M1-2 timings on 3 devices | [name] |
| R2 | YouTube reads the early pause or player removal as changing the player | Written answer to the §5.6 question | [name] |
| R3 | Pinning does not stop player links opening the YouTube app on some phones, so §5.4 (a) leaks; option (b) may count as "disabling" under III.I.4 | M1-4 results; written answer from YouTube | [name] |
| R4 | S1 switch detection misses a switch without the upstream library change | M1-2; upstream pull request accepted or MIT patch carried | [name] |
| R5 | Default quota covers only about 660 active families | Extension filed after M1; Cloud Monitoring alert at 30% | [name] |
| R6 | Build key extracted and abused | Usage alerts; key rotation; per-install cap | [name] |
| R7 | Made-for-Kids only (Option A) excludes too many good channels | M1-5 numbers; Owner decision 1 review before v1.1 | [owner] |
| R8 | COPPA exposure from the YouTube player in a child-directed app | Counsel's view | [name] |
| R9 | Data safety answers wrong | Capture; Play guidance; pre-launch review | [name] |
| R10 | Play rejects the app under Families (for example "webview of a website") | Pre-launch review; listing check | [name] |
| R11 | Organisation account not available; 12 testers for 14 days needed | Taleemabad confirms the account type | [name] |
| R12 | `UULF` fails and the vertical rule hides some non-Short videos | M1-3; "Show this one" action | [name] |
| R13 | Children leave the app anyway (unpin, uninstall, links without pinning) | Honest listing; S6 guide; Device Owner later | [name] |
| R14 | Parents approve unsuitable channels | Onboarding text; Made-for-Kids only; vetted packs in v1.1 | [name] |
| R15 | Urdu copy and translation have no owner | Name a translator | [name] |
| R16 | Brand decisions open (ink labels on green, icons in child buttons, Rest art) | Brand owner signs off DESIGN.md | [name] |
| R17 | "Nook" autocorrects to "Temu"; trademark not searched | Play search by hand; trademark search | [name] |
| R18 | Package id not confirmed (cannot change after first upload) | Taleemabad confirms before M0 ends | [name] |
| R19 | WebView too old on many target phones | M1-1 minimum; A5 fallback | [name] |
| R20 | The Shorts reel encourages compulsive watching, the pattern short-form research links to attention and self-control problems (§4.7) | Session count, separate Shorts limit, rest gap, breathe break and finite end all ship in v1.0 and cannot be cut; Shorts off by default; supervised sessions with children before release check whether children stop at "That's all"; review R9 usage numbers from closed-test families (shared by them, not collected) | [owner] |
| R21 | YouTube reads the reel as "substantially similar" to YouTube (III.I.1) or the swipe-on-player capture as blocking functionality (III.I.6) | Written answer to questions 4 and 5 (§5.6); fall back to buttons and gutter swipes only | [name] |
| R22 | The reel feels less like Shorts than the owner expects, because swipes on the player itself are off until YouTube answers | M1-6 recordings shown to the owner before M3b; if a "yes" arrives, switch the flag | [owner] |
| R23 | Made-for-Kids only leaves few Shorts | M1-5 Shorts numbers; Owner decision 1 review | [owner] |
| R24 | Creating or moving the player per Short is slow on low-end phones | M1-6 settle-to-first-frame time; `ReelPlayerPool` | [name] |
| R25 | `UUSH` fails, so Shorts-only channels cost more quota and rely on the vertical-plus-duration rule | M1-3 and M1-6; classifier override in the parent area | [name] |
| R26 | Animated Nook assets have no owner or arrive late | Ship v1.0 with animated stills (MO1); owner for rigged art: [name] | [name] |
| R27 | Lots of motion drops frames on low-end phones or pulls against the calm rules | Frame-time test in M6; low-RAM and "Less motion" fallbacks; no motion tied to watching more | [name] |

---

## 11. Open items, grouped by who settles them

**Block the first line of code (settle before M0 ends):**
1. Package id `com.oyekamal.kidnook` (Taleemabad).
2. Who owns the Google Cloud project and the API key (Taleemabad).
3. Who owns the Play developer account, and whether it is an organisation account (Taleemabad).
4. Owner decision 1 for the v1.0 data model (owner; the Option A default lets work start).

**M1 spikes:** `play()` after the tile tap with the library's `mediaPlaybackRequiresUserGesture = false`; minimum WebView version; how long end and pause suggestions are visible; what each player link does with no `WebViewClient`; bridge events during ads; switch detection without the upstream change; re-load ads after pause; `UULF`, `UUSH` and the 180 s Shorts limit; the six reel unknowns in §5.7 (Shorts in the embed, settle-to-first-frame time, drags over the player, a Short's natural end, never two players); whether App pinning must be enabled first and whether pinning stops player links, the notification shade and the assistant on each brand; made-for-kids share in candidate channels, for long videos and Shorts separately.

**Policy questions to YouTube (one written message, Owner decision 2):** early pause and player removal (§5.6); gating player links (§5.4 b); which tool III.J.1.b means for YouTube API clients (Y9); whether "turn off tracking" needs more than privacy-enhanced mode (L8); whether IDs a parent typed in are API data (L4); RSS as an optimisation (§4.10); the reel: one player started on swipe, swipe capture over the player, and III.I.1 (questions 4 and 5).

**Play Console:** age groups and whether to tick 18 and over (F1); organisation exemption from the 12-tester rule (F13); Data safety wording for WebView data, IP-derived location, sharing, advertising purpose and Android vitals (§7.3); "webview of a website" (F10).

**Taleemabad (including counsel):** COPPA view for the embedded player (§7.4); privacy policy legal review and hosting (§7.5); Pakistan bill status; Urdu translator and reviewer; brand decisions; animated Nook assets (greeting, pointing, celebrating, breathing, sleepy) and who makes them; trademark search; device models for testing; owners for every [name] above.

**Confirm in a later milestone:** `X-Android-Package` / `X-Android-Cert` headers (M2); PBKDF2 iteration floor and clock thresholds (M4); phone-to-phone transfer exclusion (M5); WorkManager's added permissions (M0); API 36 orientation rule on tablets (M0); expected host list (M7).

**Resolved on 2026-11-30 by reading the sources** (no longer open): player builder methods `interfaceLanguage()` (`hl`) and `langPref()` (`cc_lang_pref`); `onCurrentSecond` every 100 ms; `onVideoId` only on cue, load and playlists; the library sets no `WebViewClient`, sets `mediaPlaybackRequiresUserGesture = false`, and loads the page with `origin` `https://<package>` as base URL; one player iframe (no nesting); the III.J.1.b link and what that page contains; the audit form name and URL and that an audit is needed only for more quota; Play's six age groups; Play's WebView rule for Data safety; the documented aspect-ratio fields `player.embedWidth`/`embedHeight`; III.I.4, III.I.14 and III.E.4 wording.
