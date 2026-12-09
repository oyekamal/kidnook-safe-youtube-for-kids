# Kids-safe video app: policy and tech research

Date: 2026-11-30. Project: open-source Android app by Taleemabad. A parent pastes YouTube channel, playlist or video links. The child sees only that approved library in a simple player (no recommendations, Shorts, autoplay, comments or endless scroll). Must be on Google Play as a children's app. Code is public on GitHub.

How to read this file: quotes are from official pages fetched on 2026-11-30. The fetch tool summarises pages, so quotes are as returned; re-read the linked clause before relying on it in a legal or Play-review argument. "Could not confirm" means no primary source was found. Items marked (memory) come from general knowledge and were not verified against a fetched page. This is research, not legal advice.

---

## A. YouTube rules

### A1. What the rules say (YouTube Developer Policies)
Source: https://developers.google.com/youtube/terms/developer-policies (section numbers as listed there)

| Topic | Rule | What it means for us |
|---|---|---|
| Ads | III.I.5: "modify, interfere with, replace, or block advertisements placed or served by YouTube." (prohibited) | No ad blocking. Whatever ads YouTube serves in the embed stay. Made for Kids videos get no personalised ads, so in practice few ads (see A2). |
| Player | III.I.6: "modify, build upon, or block any portion or functionality of a YouTube player" (prohibited) | Do not inject JS/CSS into the player to hide parts. Use only documented player parameters and API calls. |
| Overlays | Required Minimum Functionality: "You must not display overlays, frames, or other visual elements in front of any part of a YouTube embedded player." https://developers.google.com/youtube/terms/required-minimum-functionality | We may NOT paint our own cover over the player to hide the end screen or pause screen. Fix it by destroying or replacing the player (not covering it). See A3. |
| Nested iframe | III.I.21: no "nested or hierarchical iframe lineage" | Load the player in a single iframe/WebView, not inside another iframe. |
| Background play | III.I.9: do not "create, include, or promote features that play content ... from a background player" | Must pause when the app is not visible. No audio-only mode, no screen-off play. |
| Download / offline | III.E.1.a: "download, import, backup, cache, or store copies of YouTube audiovisual content". III.E.1.b: "make content available for offline playback". III.I.7: "separate, isolate, or modify the audio or video components" | No offline mode. No audio extraction. This kills yt-dlp style features. |
| Caching metadata | III.E.4.c/d: stored API data may be kept "for no longer than 30 calendar days"; then refresh or delete | Titles, thumbnails, durations from the API must be refreshed at least every 30 days or deleted. Video IDs: could not confirm whether IDs themselves count; safest is to treat them the same and refresh. |
| Branding | III.F.2.a: "must make clear to the viewer that YouTube is the source of the relevant content"; III.F.2.c: display YouTube brand features and attribution on all device types | Show "Powered by YouTube" or the official attribution in the app and store listing. Use YouTube's brand guidelines (page not fetched; could not confirm exact asset rules). |
| Privacy policy | III.A.2: users must "agree to a privacy policy" before using features; it must be "prominently displayed and easily accessible", "reference and link to the Google Privacy Policy"; disclose third-party content/ads where applicable. API ToS section 7 also requires a published privacy policy. https://developers.google.com/youtube/terms/api-services-terms-of-service | Add a privacy policy page, link to https://policies.google.com/privacy, and make the parent accept it at first run (parent, not child). Also add that the app uses YouTube API Services and the parent agrees to the YouTube Terms of Service (common wording; exact required sentence could not confirm). |
| Child-directed clients | III.J.1: "If your API Client (or any part thereof) targets or directs itself to children" it is a Child-Directed API Client and must meet COPPA, GDPR and other laws; must "not use personalized ads (including remarketing)". III.J.2.a: must not take "write-based actions"; III.J.2.c: must not "enable, encourage or require" users to upload, comment, create playlists | No YouTube sign-in, no comments, no likes, no playlist writes. Read-only. This is already our design. |
| Made for Kids | III.E.4.j: client "must look up the Made For Kids status of each YouTube video that it embeds"; "For each video that is designated Made For Kids, API Clients must turn off tracking" | Call `videos.list` (status part, `madeForKids` field: memory) for each video before play. Disable tracking for those. How to "turn off tracking" in an embed is not spelled out; using youtube-nocookie.com and no analytics SDK is the sensible reading (could not confirm exact mechanics). |

Also: API ToS section 15: "will not ... exceed or circumvent use or quota restrictions"; section 16.3: no rights "to reproduce or distribute audiovisual content" outside the API services. Page: https://developers.google.com/youtube/terms/api-services-terms-of-service

Plain summary: an embed-only, read-only, no-ads-blocking, no-download, pause-in-background app is inside the rules. Hiding or covering parts of the player is the grey area.

### A2. What the IFrame player parameters do today
Source: https://developers.google.com/youtube/player_parameters

- `rel`: "After the change, you will not be able to disable related videos." and "if the `rel` parameter is set to `0`, related videos will come from the same channel as the video that was just played." (change dated 25 Sept 2018). So `rel=0` only limits suggestions to the same channel. It does not remove the end screen.
- `playlist`: "a comma-separated list of video IDs to play"; the video in the URL plays first. `loop` has "limited support in IFrame embeds".
- `controls=0`: "Player controls do not display in the player." Allowed (documented parameter). `fs=0` hides fullscreen button. `disablekb=1` ignores keyboard.
- `modestbranding`: "deprecated and has no effect" since 15 Aug 2023.
- `autoplay`: default 0. "If you enable Autoplay, playback will occur without any user interaction". Keep 0 (our no-autoplay promise; also Required Minimum Functionality says autoplay only after more than half of the player is visible).
- `origin`: should be set when using the JS API.
- youtube-nocookie.com ("privacy-enhanced mode"): not described on the parameters page. Not fetched from a primary source; could not confirm. Library README says privacy-enhanced mode "doesn't make an app GDPR-compliant by itself" (android-youtube-player README, https://github.com/PierfrancescoSoffritti/android-youtube-player).
- "Made for kids" on YouTube (https://support.google.com/youtube/answer/9527654): for such videos comments, cards/end screens (as YouTube features on the watch page), notification bell and save-to-playlist are unavailable, and "we don't serve personalized ads on kids content." The page does not say what this does inside third-party embeds. Could not confirm embed behaviour from a primary source.
- Embed errors: 101 and 150 mean "The owner of the requested video does not allow it to be played in embedded players." (https://developers.google.com/youtube/iframe_api_reference). Some videos (including some Made-for-Kids and music) will not play in our app. Handle by skipping and telling the parent at add time.
- Minimum player size 200x200 px; recommended 480x270 for 16:9.
- Error 153 / required Referer: recent embeds require a valid Referer identifying the app (memory; the Required Minimum Functionality page says embedded-player clients identify themselves via the Referer header with their registered app ID). Android WebView wrappers must set a base URL/Referer. Check this in a spike.

### A3. How to stop the end screen and pause screen leaking other videos
No official switch exists. What is allowed and what is not:

1. Allowed and useful: `rel=0`. Suggestions then come only from the same channel. Because the parent approved that channel, the leak is mostly inside the approved set. It is still not "approved video only": a channel's other videos (and the pause overlay "more videos") can show. Also a single approved video from a channel does not approve the whole channel.
2. Allowed: use the IFrame API `onStateChange`. When state is ENDED (0) or on near-end, immediately destroy the player and show our own "Next / Back to library" screen. The ended state is documented in https://developers.google.com/youtube/iframe_api_reference. Caveat: `stopVideo` "could put the player into any not-playing state" and `pauseVideo` does nothing in ended state, so destroy the player instead of pausing it.
3. Allowed: do not give the child a way to pause with the full player UI. Hide YouTube controls (`controls=0`) and drive play/pause/seek with our own buttons placed outside the player rectangle. The paused overlay can still show; on pause, destroy and replace the player with a still thumbnail plus our own "Resume" button (re-cue at the saved time). This uses documented API calls only.
4. Not allowed (my reading): a transparent or opaque view laid over the player, or JS/CSS injection into the iframe (Required Minimum Functionality overlay rule; III.I.6).
5. How the open-source competitor does it: YouTubeWhitelist (https://degipe.github.io/YouTubeWhitelist/USER_MANUAL.html) uses YouTube's standard embed, shows an Up Next list only from the current channel/playlist, blocks external navigation so "Watch on YouTube" does nothing, and skips unembeddable videos. Its manual does not describe an end-screen fix. WatchSafe (Play: https://play.google.com/store/apps/details?id=com.watchsafe.app) does not document it on the pages we could read.

Residual risk to state in the plan: for a few seconds at end/pause the child may see same-channel suggestions. We reduce it (items 2 and 3) but cannot prove zero.

### A4. Data API v3 quota and how to build the library
Sources: https://developers.google.com/youtube/v3/determine_quota_cost, https://developers.google.com/youtube/v3/guides/quota_and_compliance_audits, https://developers.google.com/youtube/v3/docs/channels/list

- Default: "10,000 units per day combined for all other endpoints", plus a separate 100 `search.list` calls per day bucket. Reset at midnight Pacific.
- Cost per call: `channels.list` 1, `playlistItems.list` 1, `playlists.list` 1, `videos.list` 1. `search.list` is listed as 1 unit but capped at 100 calls per day (older docs said 100 units; the page now says 1 with a 100/day bucket).
- Resolve `@handle`: `channels.list` with `forHandle=@name`, part `snippet,contentDetails`. Cost 1. The uploads playlist ID is `contentDetails.relatedPlaylists.uploads` (page shows only `part=contentDetails` and nested properties; exact path is memory).
- List uploads: `playlistItems.list` on the uploads playlist, 50 items per page, 1 unit per page. A channel with 1,000 videos is 20 units.
- Video details and Made-for-Kids status: `videos.list`, up to 50 IDs per call, 1 unit.
- Shorts: there is no official "exclude Shorts" filter. Community-documented trick: replace the leading `UC` in the channel ID with `UULF` to get a playlist of long-form videos only (`UUSH` = Shorts only, `UU` = everything). Not in official docs, so could not confirm from a primary source; sources disagree on live streams. Also filter by duration (>60 s is not a reliable Shorts test now; Shorts can be up to 3 minutes: memory). Plan: use `UULF`, fall back to `UU` plus parent toggle.
- Pasted URL parsing: `/watch?v=`, `youtu.be/`, `/playlist?list=`, `/channel/UC...` (no lookup needed), `/@handle` (`forHandle`), `/c/` and `/user/` (legacy; `forUsername` works only for old usernames; for `/c/` custom URLs there is no official lookup, could not confirm; `search.list` is the fallback and is capped at 100/day).
- Budget: adding 10 channels of 500 videos each costs about 110 units. The 10,000/day default is plenty for a personal app, but an open-source app with one shared key will hit it once it has many users. Raising quota needs a compliance audit (form linked above).

### A5. Keyless options and their limits
- RSS/Atom: `https://www.youtube.com/feeds/videos.xml?channel_id=UC...` and `...?playlist_id=...`. Needs the `UC` channel ID, not the handle. Returns about the latest 15 videos (sources say 15; one says 10; no official page found). No Shorts filter in the feed itself (could not confirm). Intermittent 404s reported by developers (https://discuss.ai.google.dev/t/youtube-rss-feed-endpoint-returns-404-errors/113379). Not an official, documented API, so no guarantees. Good for "latest uploads" refresh; not for full back catalogue.
- oEmbed: `https://www.youtube.com/oembed?url=...&format=json` returns title, author, thumbnail for a single video without a key (memory; official page not fetched). Good for validating a pasted video link and fetching its title.
- Handle to channel ID without a key: requires scraping the channel page HTML. That is a ToS grey area (API ToS limits access to "the means the Agreement describes", section 3.1; could not confirm a specific clause banning RSS or HTML reads). Avoid.
- Result: keyless can cover single videos (oEmbed) and the newest 15 per channel/playlist (RSS), but not handle resolution or full channel listing. A key is needed for the full feature.

### A6. Shipping an API key in an open-source app
Source for key restriction: https://docs.cloud.google.com/docs/authentication/api-keys. "You can restrict usage of an API key to specific Android apps" using "the package name and the 20-byte SHA-1 certificate fingerprint." But: "Bypassing this restriction is straightforward." and "you should also add API restrictions and monitor usage carefully."

Options:
1. User-supplied key (parent creates their own Google Cloud key): no shared quota, no abuse, fully open-source friendly. Bad for normal parents (hard setup). Fine as an advanced/fallback setting.
2. Per-build key restricted by package + SHA-1 of the Play signing key, key kept out of git (injected in CI, stored in Play-signed build). The key is still extractable from the APK; restriction stops other apps using it casually, not a determined person (Google says bypass is straightforward). Also restrict the key to YouTube Data API v3 only. Cost of abuse: quota exhaustion, not money (the API is free within quota). Forks must bring their own key (document in README).
3. Small backend proxy (Cloudflare Worker or similar) holding the key, with per-install rate limits and a cache. Keeps key private and cuts quota use through caching (cache must obey the 30-day rule). Adds a server, running cost, and a privacy surface (it would see parent IP and the channels they add; no child data). Not needed for v1.
4. Hybrid (recommended): ship option 2 plus RSS/oEmbed fallbacks for refresh, with option 1 as an override in settings. Move to option 3 only if quota is exhausted.

Compliance note: the API Services Terms need the API project to be registered and the app to follow the Terms; Google can audit. Open-sourcing the code does not change that.

### A7. NewPipe-style extraction and yt-dlp: legal status
- API Services ToS section 16.3: "no rights or licenses are granted to reproduce or distribute audiovisual content" outside the API services; Developer Policies III.E.1 and III.I.7 forbid downloading, offline copies and separating audio/video. Extraction apps (NewPipe) and downloaders (yt-dlp) fetch streams without the embedded player or the API, so they do not meet these rules. Whether the YouTube Terms of Service for plain users forbid it: that page was not fetched; I did not find a primary-source sentence, so "could not confirm" the exact clause. Practical position: treat it as not permitted.
- NewPipe project's own notice (mirrored on APKMirror): "PUTTING NEWPIPE, OR ANY FORK OF IT, INTO THE GOOGLE PLAY STORE VIOLATES THEIR TERMS AND CONDITIONS." NewPipe is not on Google Play (https://github.com/TeamNewPipe/NewPipe, GPL-3.0, 41k stars, release v0.29.3 on 2026-11-10).
- Google Play policy: copyright policy says "We don't allow apps that induce or encourage copyright infringement" and lists "Streaming apps that allow users to download a local copy of copyrighted content without authorization" as a violation (https://support.google.com/googleplay/android-developer/answer/9888072). The Play page we read does not name YouTube-terms violations specifically. Could not confirm a Play rule that says "apps must follow third-party platform terms", but the risk is real.
- yt-dlp: no primary source found on Play status. Same conclusion as above: downloading breaks III.E.1.
- Decision: do not use extraction or download. Embed only.

---

## B. Google Play rules

### B1. Families Policy (apps whose audience includes children)
Source: https://support.google.com/googleplay/android-developer/answer/9893335 and https://support.google.com/googleplay/android-developer/answer/9867159

- Target audience: developers must indicate it "prior to publishing". Google "may review the declared audience". If the app is not for children but the listing "suggest[s] otherwise", Play may reject it.
- Three categories: primarily children under 13; everyone including children (any age group that includes children); not for children.
- Ads: "Only use Google Play Families Self-Certified Ads SDKs" for children; no interest-based ads or remarketing. We will have no ads at all.
- SDKs: apps targeting only children "must not contain any APIs or SDKs that are not approved for use in primarily child-directed services." Keep dependencies minimal: no Firebase Analytics, no ad IDs.
- Data: disclose "the collection of any personal and sensitive information from children"; apps solely for children must not transmit the Android advertising ID (AAID) and "should not request AD_ID permission" on API 33+; "may not request location permission"; "Device phone number must not be requested".
- Privacy policy required that "accurately reflects data collection and handling practices". Data safety form must be answered accurately.
- Parental gate: this policy page does not mention a parental gate (could not confirm any Play requirement). It does require "adult action before allowing child users to exchange personal information" for social features (we have none).
- Login: no direct rule on logins. There is an example that an API whose terms forbid child-directed use is a violation. YouTube's API does allow child-directed clients under III.J, so we are OK if we follow III.J.
- Third-party content: "Apps must not merely provide a webview of a website" without permission, and apps linking to sites with policy-violating content are listed violations. Our player embeds only parent-chosen videos, but the content is third-party and unreviewed. See residual risk in B2.
- Upcoming: from 26 Aug 2026 Families policy bans anonymous chat apps targeting children (irrelevant).
- Content rating (IARC) questionnaire is separate and also required.
- The "Designed for Families" program page was not retrievable (404 on the first URL); Play now describes this as the Families policy plus optional Teacher Approved. Could not confirm any extra program requirement beyond the above.

### B2. Declare children, or position as a parental tool?
- There is no Play policy section on parental-control apps that I could find ("could not confirm"). The Families policy applies "once children are in an app's target audience." Android's own docs describe Google's Family Link as a separate first-party tool.
- If we declare adults only (18+) we would have to make it plausible that the app is used by parents, but the child opens and uses the player directly. Google "may review the declared audience", and our store text and screenshots will show a kids' player. Declaring adults-only while the child is the user is the likelier path to a rejection or later removal.
- If we declare an audience that includes children (for example 5-12, or "everyone including children"), we must meet the Families rules. For our design these are cheap: no ads, no ad SDKs, no AAID, no location, no accounts, no analytics.
- Competitor: WatchSafe on Play is in the Family apps category (store page category link `/store/apps/category/FAMILY`), rated "Everyone" with in-app purchases, 100+ downloads. Its exact target-audience declaration is not visible on the page, so could not confirm. It describes itself as a "parental control app".
- Recommendation: declare a children-inclusive audience (ages 5-8 and 9-12), comply with Families, and in the listing say "parents choose the videos". Keep parent features (adding links, PIN) behind a parental gate because the app is a kid app. Ask Play support or the pre-launch report if unsure; keep a written note of the declaration.
- Residual risk: Play reviewers cannot see which videos a parent adds. A parent can whitelist an unsuitable channel. Mitigations: listing and onboarding text saying parents are responsible; do not ship any default channel list with unvetted content; do not offer a "browse YouTube" feature in the app (YouTubeWhitelist has one; we should not).

### B3. Pre-upload requirements (as of 2026-11-30)
- Target API: "New apps and app updates must target Android 16 (API level 36) or higher" from 31 Aug 2026. Extension to 1 Nov 2026 was available and has now passed. Wear OS and Automotive: API 35. Source: https://support.google.com/googleplay/android-developer/answer/11926878. Existing apps must target API 35 or higher to stay available to new users.
- Personal developer accounts created after 13 Nov 2023: closed test with "a minimum of 12 testers who have been opted in continuously for at least 14 days" before applying for production access. Source: https://support.google.com/googleplay/android-developer/answer/14151465. The page does not say organisation accounts are exempt; as I know it (memory), organisation accounts (with a D-U-N-S number) are not subject to this test. Could not confirm from the fetched page. Taleemabad should publish from an organisation account.
- Other items in the Play Console before release: target audience and content declaration, content rating questionnaire, Data safety form, privacy policy URL, app access instructions (not needed, no login), ads declaration (no ads), news/health/financial declarations, 64-bit support and App Bundle (.aab) upload (memory).
- Play Age Signals API: Google is rolling it out to all markets by end of 2026 (https://techcrunch.com/2026/07/29/google-is-rolling-out-its-age-assurance-tech-for-apps-worldwide-by-year-end/). Not mandatory per Google's help page; we do not need it.
- Play App Signing: the upload key signs; Google re-signs. The SHA-1 for the API key restriction (A6) must be the Play App Signing certificate, not only the upload key.

---

## C. Child-data law in brief (not legal advice)

- COPPA (US): the FTC rule covers operators of apps "directed to children" under 13 that collect personal information. Amended rule published 22 April 2025 (https://www.ftc.gov/legal-library/browse/rules/childrens-online-privacy-protection-rule-coppa). I could not fetch the Federal Register text. From memory: effective 23 June 2025, compliance by 22 April 2026, adds separate parental consent for disclosing data to third parties, a written data-retention policy, and a written security programme. If we collect nothing from the child and nothing leaves the device, COPPA's consent machinery is not triggered.
- GDPR-K (EU/UK): Article 8 says consent for a child's data is lawful "where the child is at least 16 years old", and "Member States may provide by law for a lower age ... not below 13 years" (https://gdpr-info.eu/art-8-gdpr/). Under that age a parent must give or authorise consent and the controller must make reasonable efforts to verify. If the data never reaches us (stays on the device), we are not the controller for it.
- Pakistan: no comprehensive data protection law in force. The Personal Data Protection Bill is still a pending draft as of mid-2026; the draft has a children section that bars tracking, behavioural monitoring and targeted ads aimed at children (https://chambers.com/practice-guides/guides/data-protection-privacy-2026/pakistan/law-and-practice). The Prevention of Electronic Crimes (Amendment) Act 2025 is criminal law, not privacy law. So Pakistan law adds little now, but the draft direction matches the design below, and the app is global so COPPA/GDPR/Play rules still apply.
- YouTube itself: when a child watches an embed, YouTube/Google may process data (IP address, playback). We cannot remove that. Disclose it in the privacy policy and use youtube-nocookie.com (A2).
- Minimum-data design (recommended):
  - No child account, no name, no age, no photo. A child "profile" is just a local label and an avatar picked from built-in art.
  - All data on the device: library (video, channel, playlist IDs and cached titles), profiles, optional watch history, parent PIN hash. No analytics, no crash SDK that sends data (or Play's built-in Android vitals only).
  - Watch history is optional, off by default, local, deletable by the parent, and auto-expiring. Never uploaded.
  - Parent PIN stored as a salted hash (PBKDF2/Argon2) in Android Keystore-backed storage.
  - Data safety form answer: "No data collected", "No data shared", plus a note that YouTube's player runs in the app. Verify with a network capture before filing (the Data safety form must be accurate).

---

## D. Tech stack options

Facts checked 2026-11-30 via GitHub and pub.dev APIs.

| Option | Player library | Health | Licence | Lock down player UI | RTL/Urdu | Offline-first storage | Contributor friendliness |
|---|---|---|---|---|---|---|---|
| Native Kotlin + Jetpack Compose | android-youtube-player by PierfrancescoSoffritti (WebView wrapper of the IFrame API) | v13.1.0 released 2026-11-01; last push 2026-11-13; 3,707 stars; 244 open issues; minSdk 21; has a Compose section (`AndroidView`) | MIT | Full control of IFrame params and API (play, pause, seek, state events); README says it complies with YouTube terms; warns that replacing the IFrame UI and background play can cause Play issues | Compose has first-class RTL and Urdu fonts (Noto Nastaliq) | Room/SQLite or DataStore | Largest pool of Android devs; Kotlin; but Android-only |
| Flutter | `youtube_player` 4.0.3 (published 2026-11-21) and Flutter wrapper `youtube_player_flutter` 11.0.0; `youtube_player_iframe` 6.0.4 says on pub.dev "no longer maintained", successor is `youtube_player` | Active (repo pushed 2026-11-21; 813 stars; ~492 open issues); single maintainer (sarbagyastha) | BSD-3-Clause | Same IFrame API limits as above; wrapper uses a native WebView per platform | Flutter RTL support is solid; Urdu works | Drift/Isar/sqflite | Dart is easy for contributors; one codebase for Android, iOS, web (web uses an iframe) |
| React Native | `react-native-youtube-iframe` 2.4.1, last npm release 2025-07-01; last push 2026-09-05; 703 stars; 101 open issues | Slower; uses react-native-webview | MIT | Same IFrame API limits | RN has RTL support (I18nManager) | WatermelonDB/SQLite/MMKV | Large JS pool; heavier native tooling for screen pinning |

All three end up using the same YouTube IFrame player inside a WebView. The differences are glue code, platform reach and lock-down tooling.

Recommendation: Native Kotlin + Jetpack Compose for v1, with the data and rules (URL parsing, quota-aware sync, 30-day refresh) written as a plain Kotlin module that could later move to Kotlin Multiplatform. Reasons:
1. The hardest part of this product is device lock-down (screen pinning, lock task, kiosk, launcher), which needs Android APIs; native avoids plugin gaps.
2. Play review and API 36 behaviour changes arrive first in native tooling.
3. android-youtube-player is the best-maintained, MIT, widely used wrapper, and we can set Referer/base URL ourselves.
4. Fewer dependencies helps the Families SDK rule.
Counter-point: Flutter is the better pick if iOS/web arrive within 6-12 months and the team knows Dart; its player is also maintained (but the maintainer already deprecated one package and moved to another, so expect churn). If that is the plan, Flutter plus a thin Kotlin plugin for pinning is acceptable. Not chosen for v1 because Android-first and lock-down come first.

iOS later: no equivalent Android lock; iOS has Guided Access (user-started) and Screen Time/Managed Settings (needs Family Controls entitlement; memory, not verified). Web: IFrame works in a browser but there is no device lock.

### D1. Locking the device to the app
Source: https://developer.android.com/work/dpc/dedicated-devices/lock-task-mode

Three levels, from easiest to strongest:
1. Screen pinning (no admin rights): `startLockTask()` on a non-allowlisted app triggers screen pinning. Official note: "Screen pinning ... appears similar ... but the person using the device can exit the mode whenever they want." The user turns it on in Settings first (location varies by phone). Exit is by holding Back + Overview (or gesture equivalent) and may ask for the device PIN if "Ask for PIN before unpinning" is set (memory). A technical child can exit. YouTubeWhitelist uses this and disables the Back button in kid mode. Good enough for young children, easy to publish.
2. Lock task mode with Device Owner: "Only apps that have been allowlisted by a device policy controller (DPC) can run when the system is in lock task mode." Home and Overview are hidden, notifications are blocked, and other apps cannot launch (same page). The app can act as its own mini DPC ("A single app package that combines a kiosk ... and a mini DPC"). To become Device Owner the device must be factory-reset and provisioned (QR code or `adb shell dpm set-device-owner`; memory). That is too heavy for most parents but works for a dedicated child tablet. A DPC can "remotely stop lock task mode by removing the app package from the allowlist".
3. Custom launcher (home app): set our app as the default HOME activity, hide system UI, and use `android:lockTaskMode="if_whitelisted"`. A child can still reach Settings if the launcher exposes it; pair with a PIN. Parents choose "Always" for our launcher in system settings. No special rights; weaker than option 2 but stronger than plain pinning.

Plan: ship option 1 + 3 in v1 (works from Play without admin rights), document option 2 as the "dedicated tablet" mode. Also: PIN-protect exit; keep screen on only while playing; pause on `onStop` (background play is banned); stop receiving notification overlays by relying on lock task; block navigation inside the WebView (only allow the youtube-nocookie embed URL; cancel all other navigations, including "Watch on YouTube" and end-screen links).

---

## E. Optional cloud piece (parent manages a child's device remotely)

Goal: a parent edits the library on their own phone and the child's tablet updates. Library data is parent-owned (video/channel IDs), not child data.

| Design | How it works | Privacy | Cost | Trade-offs for open source |
|---|---|---|---|---|
| 1. No backend: QR / share code | Parent app exports the library as a signed, compressed JSON shown as a QR code or text code (or an Android share intent / file). Child device scans. | Best: nothing leaves the two devices | Free | No live sync; update by re-scanning. Fits open source (nothing to host). Library size is limited by QR capacity (a few KB); use share-file or link for more. |
| 2. Self-hostable tiny sync service | One small server (for example a Cloudflare Worker + KV, or a docker-compose with SQLite) stores an end-to-end-encrypted blob keyed by a random pairing code. Key is in the QR; the server cannot read it. | Good: server sees only ciphertext, IP, size | Free tier or a few dollars | Anyone can self-host; we host a default instance. Need abuse limits and a deletion policy. The server never needs child data. |
| 3. Firebase (Firestore/Auth) | Parent signs in, child device pairs | Weaker: Google account on the parent side; Firebase SDKs in a Families app must be checked against "approved for primarily child-directed services" (I could not confirm Firebase's child-directed status on its privacy page) | Free tier | Lock-in; contributors need a Firebase project; heavier SDK in the child app. Avoid in the child build. |
| 4. Supabase (self-hostable) | Postgres + auth + realtime | Same as above if hosted by us; self-hostable gives control | Free tier / self-host | Better for open source than Firebase (can self-host), but still a full backend and accounts. More than we need. |

Recommendation: v1 uses design 1 (no backend). If live remote management is needed later, add design 2 with end-to-end encryption and a self-hostable server, and keep the child device free of any account. Do not put a parent login in the child app.

---

## Hard constraints

1. Use only the official YouTube embedded player (IFrame API in a WebView) and the YouTube Data API v3. No NewPipe-style extraction, no yt-dlp, no downloading, no offline copies, no audio extraction (III.E.1, III.I.7).
2. Do not block or modify YouTube ads, do not inject JS/CSS into the player, and do not put any view in front of the player (III.I.5, III.I.6, Required Minimum Functionality). Handle end/pause by destroying and replacing the player, not covering it.
3. No background playback: pause when the app is not visible (III.I.9).
4. Treat the app as a Child-Directed API Client: read-only, no sign-in to YouTube, no comments, likes, uploads or playlist writes (III.J). Look up each video's Made-for-Kids status and turn off tracking for those (III.E.4.j).
5. Cached API metadata must be refreshed or deleted within 30 days (III.E.4). Store IDs plus short-lived metadata.
6. Show YouTube attribution and a privacy policy that the parent accepts and that links to the Google Privacy Policy (III.F.2, III.A.2).
7. No ads, no ad SDKs, no AAID/AD_ID permission, no location, no phone number, no analytics or crash SDK that sends data. Keep every dependency Families-safe (Families Policy).
8. Declare a children-inclusive target audience in Play Console; the listing, screenshots and onboarding must match; answer the Data safety form from a real network capture; complete IARC rating.
9. Target API level 36 or higher for new uploads (from 31 Aug 2026). Publish from an organisation account if possible; otherwise run the 12-testers-for-14-days closed test.
10. No child account or child PII. Everything lives on the device. Watch history is optional, local, off by default and deletable. Parent PIN stored hashed.
11. No in-app YouTube browsing/search for the child, no default channel list with unvetted content, no autoplay, no Shorts, no recommendations. Block all WebView navigation except the allowed embed URL.
12. The API key must be restricted (YouTube Data API only; Android package + Play App Signing SHA-1), kept out of git, and forks must supply their own. Plan for key extraction and quota exhaustion.
13. Parent controls (add/remove links, settings, exit lock) sit behind a parental gate.
14. Residual risks to state openly: same-channel suggestions may flash at end/pause; some videos refuse embedding (errors 101/150); screen pinning can be exited by a determined child; parent-added content is not reviewed by us.

## Recommended architecture

Stack: native Android, Kotlin, Jetpack Compose, MIT licence (decided) (matches android-youtube-player MIT; GPL is not needed).

Modules:
- `app` (Compose UI): Kid home (large thumbnails per channel/playlist, no search box, no feed), Player screen, Parent area (PIN gate, add link, library list, settings, privacy policy, YouTube attribution).
- `core-links`: parses pasted URLs (video, playlist, channel ID, @handle); validates with oEmbed (no quota) or `videos.list`.
- `core-youtube`: Data API client with `channels.list` (forHandle), `playlistItems.list` (uploads via `UULF` for no-Shorts, `UU` fallback), `videos.list` (embeddable + madeForKids + duration). Fallback to RSS for the newest 15. Key from `BuildConfig` (restricted), optional user-supplied key override.
- `core-player`: wraps android-youtube-player with `controls=0`, `rel=0`, `fs` as needed, `autoplay=0`, youtube-nocookie base URL, `origin`/Referer set to the app identity; own play/pause/seek buttons outside the player; destroy and replace the player on ENDED and on PAUSED; a navigation block list for the WebView; lifecycle pause on `onStop`.
- `core-data`: Room database (profiles, library items, cached metadata with `fetchedAt`, optional history); a daily WorkManager job that refreshes metadata older than 20 days and deletes anything over 30 days.
- `core-lock`: screen pinning via `startLockTask()`, optional launcher/home mode, optional Device Owner kiosk helper docs; PIN hashing in Keystore-backed storage.
- `core-share` (v1): export/import library via QR or share file, signed JSON. Later optional encrypted sync (design E.2).

Flow: parent pastes link, app resolves it and stores IDs plus metadata, parent switches to Kid mode (screen pinning on), child taps a tile, the embed plays, on end the player is destroyed and a "pick another" screen appears. No network calls other than YouTube (Data API, embed, thumbnails) and optional oEmbed/RSS.

Build and release: GitHub Actions builds an .aab with the key injected from secrets; Play App Signing; API key restricted to the Play signing SHA-1; README explains how to bring your own key; F-Droid build uses a user key. Add a `docs/policy-checklist.md` mapping each constraint above to a test (network-capture test for "no data collected", UI test for no overlay, lifecycle test for background pause).

First spikes (before building the UI): (1) confirm the embed works from a WebView with the Referer you set and with youtube-nocookie; (2) measure what the end and pause screens show with `rel=0` and `controls=0`, and confirm the destroy-and-replace trick removes the leak; (3) verify `UULF` playlists on 5 real channels (long-form only?); (4) test pinning on 3 different phone brands.

## Sources
- YouTube Developer Policies: https://developers.google.com/youtube/terms/developer-policies
- YouTube API Services Terms: https://developers.google.com/youtube/terms/api-services-terms-of-service
- Required Minimum Functionality: https://developers.google.com/youtube/terms/required-minimum-functionality
- Player parameters: https://developers.google.com/youtube/player_parameters
- IFrame API reference: https://developers.google.com/youtube/iframe_api_reference
- Quota costs: https://developers.google.com/youtube/v3/determine_quota_cost
- Quota and audits: https://developers.google.com/youtube/v3/guides/quota_and_compliance_audits
- channels.list: https://developers.google.com/youtube/v3/docs/channels/list
- Made for kids (YouTube Help): https://support.google.com/youtube/answer/9527654
- Play Families Policies: https://support.google.com/googleplay/android-developer/answer/9893335
- Play target audience and content: https://support.google.com/googleplay/android-developer/answer/9867159
- Play target API level: https://support.google.com/googleplay/android-developer/answer/11926878
- Play new personal account testing: https://support.google.com/googleplay/android-developer/answer/14151465
- Play copyright policy: https://support.google.com/googleplay/android-developer/answer/9888072
- Android lock task mode: https://developer.android.com/work/dpc/dedicated-devices/lock-task-mode
- Google Cloud API key restriction: https://docs.cloud.google.com/docs/authentication/api-keys
- GDPR Article 8: https://gdpr-info.eu/art-8-gdpr/
- FTC COPPA rule page: https://www.ftc.gov/legal-library/browse/rules/childrens-online-privacy-protection-rule-coppa
- Pakistan data protection overview: https://chambers.com/practice-guides/guides/data-protection-privacy-2026/pakistan/law-and-practice
- android-youtube-player: https://github.com/PierfrancescoSoffritti/android-youtube-player
- youtube_player (pub.dev): https://pub.dev/packages/youtube_player ; youtube_player_flutter: https://pub.dev/packages/youtube_player_flutter ; youtube_player_iframe: https://pub.dev/packages/youtube_player_iframe
- react-native-youtube-iframe: https://github.com/LonelyCpp/react-native-youtube-iframe
- NewPipe: https://github.com/TeamNewPipe/NewPipe
- YouTubeWhitelist manual: https://degipe.github.io/YouTubeWhitelist/USER_MANUAL.html
- WatchSafe on Play: https://play.google.com/store/apps/details?id=com.watchsafe.app
