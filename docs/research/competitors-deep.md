# Kidnook: competitor deep review

**Date:** 2026-11-30. **Builds on:** `competitors-first-pass.md` (first pass, search snippets only).
**Product:** open-source Android app by Taleemabad. Parents paste YouTube channel, playlist or video links. The child sees only that approved library: no recommendations, Shorts, autoplay, comments or endless scroll.

## How to read this file

Every fact has a tag:

- **[listing]** = the store listing's own text (App Store data pulled from Apple's public lookup API, Google Play page text). It is the developer's marketing.
- **[site]** = the developer's own website.
- **[review]** = text written by a user (App Store review feed, Trustpilot).
- **[gh]** = GitHub repository page.
- **[policy]** = Google/YouTube policy text.
- **[general knowledge]** = my own background knowledge, not checked in this pass. Verify before relying on it.

"Not found" means I looked and the page did not say. I did not guess.

### What I could not do (read this first)

- I did not install or run any app. Everything is read from pages. Nothing is hands-on.
- **Google Play user reviews are not visible to my fetch tool.** Review text below is mostly from the Apple App Store review feed, plus a few Play reviews for YouTube Kids. For Android-only apps (TinyTuber, WatchSafe on Play) I found no review text.
- Most of these apps are very new (launched 2025 or 2026) and have 0 to 20 ratings. Review evidence is thin for most of them. Only Safe Vision (about 1,500 ratings), YouTube Kids, Channel Lab (75) and Kids Videos Mode (132) have real volume.
- vidcove.io, safe.vision and capibro.com returned almost no text. Their facts come from the store listing.
- I found no Reddit threads for any of these apps with the search tool I have.
- What a child sees when a video ends is documented for almost none of them.
- Khan Academy Kids and PBS Kids were read from store listings only. I did not open the apps, so the "best-in-class UX" notes are limited to what the listings and reviews say.

### Corrections to the first-pass file

- WhitelistVideo is **not iOS-only**. Its site says Android, Android TV, Google TV, Windows, Mac, Chromebook, iPhone and iPad are supported. [site]
- Kivvie **does** have Android (child app on Google Play, parent web dashboard). [site]
- Streamu says it runs on **iOS and Android**. [site]
- VidCove free tier is **1 child and 5 channels** [listing], not 10.
- WatchSafe on Google Play shows **100+ downloads**. [Play page] It is tiny.
- TinyTuber is **Android first** (Play, 10+ downloads) and iOS is "coming soon". [site]
- Tubely has a "TikTok-style swipe feed", so the first-pass "nobody does a reel feed" gap is wrong. [listing, site]

---

## 1. Per-app findings

### 1.1 WhitelistVideo (Arul Prakash)

Links: https://whitelist.video · https://apps.apple.com/us/app/whitelistvideo-safe-youtube/id6757363448 · https://www.trustpilot.com/review/whitelist.video

- **Platforms:** iOS, Android, Android TV/Google TV, Windows, Mac, Chromebook, Chrome/Edge extension. Apple TV, Fire TV, Roku not yet. [site]
- **Onboarding:** parent makes a free account in the parent app or at app.whitelist.video, adds a child, approves channels, installs the child app and types a setup code. [listing]
- **Adding content:** parent approves channels; playlists (10 per child) on Premium only. Child can request a channel; parent approves in the app, **WhatsApp or Telegram** (28 actions on every plan). No "paste a link" flow is described. [site]
- **Parent controls:** PIN on parent settings [listing]; web dashboard and Android parent app [site]; protection tied to the phone's own parental controls so the child cannot just uninstall it [site].
- **Child experience:** two modes. "Full YouTube with filtering" (default) and "Curated Feed", a grid of approved videos only. Curated Feed is on Android and Android TV only. [site] What happens when a video ends: not found.
- **Time limits:** none of its own. It says to use Apple Screen Time, Google Family Link or Microsoft Family Safety. [site]
- **Profiles:** per child. [site] **History/reports:** timeline, search-query alerts, 7/30 day insights on Premium. [site]
- **Ads:** the listing says "No ads, no third-party tracking" for its own app. Basic plan sells "YouTube ad blocking". [listing] (see legal traps).
- **Offline:** not found. **Languages:** English only. [listing]
- **Price:** Free = 1 child, 2 channels [listing]. Basic $6.99 per child per month or $69.99/yr; Premium $14.99 per child per month or $119.99/yr; Lifetime $299 for up to 5 children. Prices in other countries use local purchasing-power pricing. No refunds. [site]
- **AI:** Premium "Appropriateness Check" and category filters. [site]
- **Reviews (App Store, 5 ratings):**
  - [review] "The AI content filtering is useless. A single science video generated dozens of 'inappropriate content' warnings... no controls other than on and off." (1-star-ish complaint, rated 4)
  - [review] "Easy to Bypass. Literally just switching to the YouTube app or the website bypasses it." (1 star)
  - [review] Positive: setup needs "the proper hardware" (a Google TV stick); "support is amazing".
  - [review] Trustpilot, 1 star, Aug 2026: bypassed "in under thirty seconds, by hovering over restricted videos and unmuting the preview". Only 2 reviews total, no company reply. (Probably the desktop "Full YouTube" mode, but the review does not say.)

### 1.2 Streamu (Sussex Venture Partners)

Links: https://streamu.app · https://apps.apple.com/app/id6743167638

- **Platforms:** iOS and Android (phone, tablet); TV and web "coming soon". The site contradicts itself on launch date (says available now, FAQ says June 2026 launch). [site]
- **Onboarding:** install, add child profiles, approve channels, switch to kids mode. Parent mode lives in the same app behind a PIN. Sign in on up to 8 devices. [listing, site]
- **Adding content:** channels only. Parent picks from "Streamu Verified" collections or searches YouTube for any channel, then chooses which child profiles get it. A newer version "adds channels by link" (first pass, not re-checked). Single videos: not found. [site]
- **Parent controls:** PIN to enter parent mode and to leave kids mode. A shared tablet can be locked to kids mode, a personal device to one child. [site]
- **Child experience:** "No search bar, no up next, no rabbit holes." Autoplay off by default. [listing] Home layout: not found.
- **Time limits / schedules:** not found. **History/reports:** not found.
- **Profiles:** up to 4 per family. [site]
- **Ads:** not stated. **Offline:** not found. **Languages:** English. [listing]
- **Price:** one family subscription, unlimited channels. £6.99/mo or £69.99/yr; $9.99/mo or $99.99/yr. 14-day free trial. No permanent free tier. [site]
- **Reviews (2, both 1 star):**
  - [review] "I bought this app for a year which was a huge mistake because then I realized you have to log in every time and put a code in... I entered all the YouTube channels I wanted my son to watch. He would click on them and it would state they have 300+ videos but only 5 would be up." Customer service did not fix it.
  - [review] "should be free... isn't even worth the free trial."

### 1.3 Kivvie (M2V2 Solutions, Australia)

Links: https://kivvie.app · https://alternativeto.net/software/kivvie/about/ · https://apps.apple.com (id6759350558)

- **Platforms:** iOS, Google Play child app, parent web dashboard. AlternativeTo also lists Android TV. [site, third-party directory]
- **Onboarding:** sign in at kivvie.app, create a child profile, approve channels, then sign in on the child app or pair with a setup code. [listing]
- **Adding content:** parent approves any public channel from the web dashboard, or starts from parent-made "Channel Packs". New uploads appear automatically. Single videos by link are allowed (any plan for a video from an approved channel; paid plans for videos from other channels, in playlists of up to 20). [site]
- **Child experience:** no home feed, Shorts, comments or open search. Discovery hides videos of 3 minutes or less (their Shorts filter). [site]
- **Time limits:** not found. **History/reports:** not found. **Offline:** AlternativeTo says "offline support for cached content"; the developer site does not say so (not confirmed).
- **Ads:** "Kivvie shows no ads, even on free accounts." [site]
- **Profiles:** yes, per child. **Languages:** English.
- **Price:** Free = 1 child, 5 channels per child, only 3 channel changes per month. Paid about $5/month (AlternativeTo; the site gives no number). [site]
- **Reviews:** none found anywhere. 0 ratings on the App Store.

### 1.4 Visor: Family Approved (Rainbox Studio)

Links: https://gotvisor.com · https://apps.apple.com/app/id6744246412

- **Platforms:** iPhone and iPad. Android not mentioned. [site, listing]
- **Onboarding:** parent sets up on their device; child enters a short access code on theirs. [listing]
- **Adding content:** child can browse a curated category list (Popular, Art, Science and Tech, Gaming, Music...), **search and send a request**; parent approves with one tap from a dashboard. [site, listing]
- **Child experience:** only approved channels, no Shorts, no ads. Layout: not found.
- **Time limits:** not found; only watch-duration reports. **History:** daily and weekly watch activity; a weekly "Week in Review". [site]
- **Offline:** not found. **Languages:** English. **Profiles:** not stated.
- **Price:** 1 week free then $1.99/mo or $14.99/yr. [site] Cheapest paid app I found.
- **Reviews (9 ratings, 4.7):** three 5-star, all generic ("simple, reliable", "approve channels once and not think about it"). No complaints found. [review]

### 1.5 VidCove (Austin Nichols)

Links: https://vidcove.io · https://apps.apple.com/us/app/id6759266666

- **Platforms:** iOS [listing]; Android and web are claimed in a search snippet but I could not confirm (the site returned only its title).
- **Adding content:** approve channels per child. **Strict Mode** = approve each video, not the whole channel. [listing]
- **Parent controls:** preview exactly what the child sees. "Unlimited screen time limits" is the listing's odd wording; no detail on how limits work. [listing]
- **History:** watch history; weekly email digest on Premium. [listing]
- **Other:** Plex library streaming per child; AI safety analysis of channels and videos. [listing]
- **Ads:** "No ads. No tracking your child." [listing] **Offline/languages:** not found / English.
- **Price:** Free = 1 child, 5 channels. Premium unlimited, 7-day trial. First pass says $7.99/mo (not re-verified).
- **Reviews (8 ratings, 5.0):** praise the AI analysis and "no more worrying about what might autoplay next". No complaints. [review]

### 1.6 WatchSafe: YouTube Control (Crucible Lab LLC)

Links: https://play.google.com/store/apps/details?id=com.watchsafe.app · https://watchsafe.app · https://apps.apple.com/app/id6758132744

- **Platforms:** Android (Play, 100+ downloads) and iOS. [Play page]
- **Adding content:** parent searches YouTube inside the app, previews, approves **videos, channels or playlists**. Uses OAuth to YouTube's public API. [listing]
- **Child experience:** plays through "YouTube's official player". "Prevent endless scrolling." Layout: not found. [listing]
- **Parent controls:** PIN and password protection. [listing]
- **Time limits:** daily limits, schedules, bedtime and school-time blocks, custom schedules by day and time. [listing]
- **Profiles:** per child. **History:** history, alerts, daily and weekly reports, educational-viewing tracking. [listing]
- **Ads:** "**Ads may appear unless paired with YouTube Premium.**" This is the only competitor that says plainly that YouTube's own ads still show. [listing]
- **Offline / languages:** not found / English.
- **Price:** subscription required, **no free trial**. Control $4.99/mo or $49.99/yr (US), Control+ higher. [listing]
- **Reviews:** 1 App Store rating (5 stars). Play review text not visible.

### 1.7 FamilyTube (Chang Chih Lai)

Links: https://getfamilytube.com/?lang=en · https://apps.apple.com/app/id6758330908

- **Platforms:** iPhone and iPad per the site; the site links a Google Play listing but does not say Android is supported. [site]
- **Adding content (best in class, 5 ways):** paste a YouTube link, share from the YouTube app (2 taps), import an entire channel, search inside the app, copy a whole playlist into a child's library. Also browse recommended channels filtered by language, age and category. [listing, site]
- **Parent controls:** parent PIN for playlists, channels, settings, profiles. [site]
- **Child experience:** aimed at ages 2 to 6. Big buttons, "no ads, no endless Up Next, no external links". [listing, site]
- **Time limits:** **not yet** (listed as "future update"). History: not found. [listing]
- **Profiles:** multiple, Pro only. **Offline:** FAQ says it does **not** download videos. [site]
- **Languages:** English, Japanese, Korean, Spanish, Traditional Chinese. [listing] Most languages of any whitelist app except Tubely's claim of 10.
- **Price:** free base; Pro (unlimited playlists, profiles) with 7-day trial; price not listed on site. First pass says $3.99/mo.
- **Reviews (10 ratings, 4.3):** no text returned by the feed.

### 1.8 Channel Lab: YT Kids +chores (Aaron Heine, Design Overhaul)

Links: https://thechannellab.com · https://apps.apple.com/us/app/id6448315155

- **Platforms:** iOS (Family Sharing, up to 6). Android: not found.
- **Adding content:** starts with channels "preselected by real people, not AI"; parents can add their own. No unfiltered search. [listing]
- **Time limits:** "advanced screentime management", chores that earn time. History: yes. [listing]
- **Child experience:** blocks Shorts and recommendations; includes a "Kids Daily News" feature. [listing]
- **Ads/offline:** not found. **Languages:** English.
- **Price:** first pass says $7.99/mo or $44.99/yr (not re-verified).
- **Reviews (75 ratings, 4.4):**
  - [review] "I love this app... but when I go to search it works for like a week but then I have to wait a whole nother week to search something else." (2 stars)
  - [review] "Things kept going on my screen so could not log in." (1 star); "Glitch" (3 stars).
  - [review] "If I could rate this app and Aaron (developer) more than 5 stars... SOO responsive to suggestions (from my kids lol)."
  - [review] A child: "I don't know but this is ai slop. The picture is ai slop." (2 stars: the art looked machine-made.)

### 1.9 CapiBrowser (Nikulin Mikhail)

Links: https://capibro.com/ · https://apps.apple.com/app/id6746875190

- **Platforms:** iOS and Android (Play link on site). [site]
- **Model:** a kid browser, not only a video app. Parent approves YouTube channels **and websites**; everything else blocked. Child earns **Gems** by watching educational content, spends gems on entertainment sites or extra time in chosen apps. "Learn, Earn, Fun." [listing]
- **Parent controls:** daily limit **per channel or per website**, block Shorts, disable YouTube search, activity tracking. [site]
- **Price:** listing says Free; the site's pricing link is a placeholder. **Languages:** English.
- **Reviews:** 13 ratings (4.3); no text returned.

### 1.10 YouApprove (Edge Interactive)

Links: https://apps.apple.com/us/app/id6748365901 · https://edgeinteractive.io/

- **Platforms:** iOS. **Model:** block all channels by default, allow from a **curated list with age-based filters** or add your own. [listing]
- **Time limits:** daily limits. **History:** "see what your child watches and when". [listing]
- **Price:** free for one child, paid for more. **Languages:** English.
- **Reviews (19 ratings, 4.3):**
  - [review] "new videos dont appear u have to pay to search for stuff... every time i play a video it plays for 1 sec stops plays for 1 sec" (1 star)
  - [review] "when will new videos come out" (4 stars): new uploads from approved channels are not showing up.
  - [review] "The official kids app was absolutely terrible and unusable but this app actually gives you a fine level of control." (5 stars)

### 1.11 Safe Stream App (Shawn-Patrick Bland)

Links: https://apps.apple.com/us/app/safe-stream-app/id6757622774 · https://www.suddennorth.com/products/safestream

- **Platforms:** iOS. Android not found.
- **Adding content:** parent **pastes links or video IDs**, or uses optional in-app search. Videos, playlists, channels. Works without a YouTube account. [listing]
- **Parent controls:** PIN. **Time limits:** daily limit that pauses playback; **bedtimes**. **Profiles:** multiple, own rules. [listing]
- **Ads:** "ad free" claimed. **Price/offline/languages:** not found / not found / English.
- **Reviews (3 ratings, 3.7):** no text returned.

### 1.12 TinyTuber Kids (tinytuber.com)

Links: https://tinytuber.com · https://play.google.com/store/apps/details?id=com.tinytuber

- **Platforms:** Android (Play, 10+ downloads) and web; iOS coming soon. [site, Play page]
- **Adding content:** parent adds videos from a **web dashboard** by **searching or pasting any YouTube URL**; it fetches metadata, thumbnail and transcript. Videos only (not channels). [site]
- **AI check:** every video gets a 1 to 100 safety score from title, description, tags and transcript, plus recommended age and concerns. The FAQ says it is powered by Claude. Parent reviews the report before approving. [site]
- **Child experience:** child picks a profile (avatar, playlists), big buttons, play/pause/skip 10 seconds, **child lock** keeps them in the app. [listing]
- **Time controls (the most complete set):** daily limit per child, allowed hours and days ("videos go to sleep outside them"), **automatic stretch breaks** after too many videos or minutes, optional PIN per child profile, session summaries. "Time's Up" screen. [listing, site]
- **History:** analytics by child/day/week and an hourly heatmap; full history on Pro. [site]
- **Ads:** "no ads" for its own app; the Play text says "Videos are played from YouTube". Offline: not found. Languages: not found (English assumed).
- **Price:** Free = 1 child, 20 videos, 3 playlists. Pro $49.99/yr. [site]
- **Reviews:** none found.

### 1.13 Tubely (Jose Pena)

Links: https://tubelyapp.com · https://apps.apple.com/app/id6761312289

- **Platforms:** iOS; site links Google Play (Android supported per site). [site]
- **Adding content:** parent **searches YouTube** and adds videos; **add whole channels with auto-sync** on the Family plan. Paste-link: not stated. [listing, site]
- **Child experience:** **"TikTok-style swipe feed"** of approved videos only; "videos and Shorts shown without algorithmic recommendations". [listing, site] This is the only competitor with a reel-style feed.
- **Parent controls:** **Face ID / biometric lock** for Parent Mode; per-child volume controls. [listing]
- **Time limits:** site says custom filters and time limits per profile. History: watch time analytics, daily history. [listing, site]
- **Offline:** listing says **"Works offline with cached content"**. See legal traps.
- **Languages:** "10 languages" claimed in listing; the site shows only a US flag and does not name them; Urdu not mentioned. [listing, site]
- **Price:** Free = 1 profile, 10 videos. Basic $4.99/mo (store) vs $2.99/mo (site) conflict. Family $39.99/yr. 7-day trial.
- **Reviews (4 ratings, 5.0):** all positive: "the kids can use it independently".

### 1.14 Safe Vision Kids for YouTube (Safe Vision Parental Software, Australia)

Links: https://safe.vision/ · https://apps.apple.com/app/id1273458074 · https://justuseapp.com/en/app/1273458074/safe-vision-kids-for-youtube/reviews · https://www.internetmatters.org/advice/apps-and-platforms/guidance/safe-vision/

- **Platforms:** iOS, Android, Microsoft Store. (Internet Matters) The oldest and by far the biggest here: **1,513 App Store ratings, 4.68**. [listing]
- **Model:** "channel restriction". Every channel starts blocked; parent unblocks. Parent can pick channels, playlists or videos. Offers a verified channel list (National Geographic Kids, Disney). [listing]
- **Claims:** "100% safe", "100% secure". Internet Matters notes this is marketing, and that Safe Vision does nothing to the real YouTube app, so a child can still open YouTube. [third-party]
- **Time limits:** yes (reviews discuss them). **Languages:** English only. **Offline:** not found.
- **Price:** conflicting numbers ($2.99/$29.99 vs $4.99/$49.99 in different pages). Free with in-app purchase. Premium is the paid tier.
- **Reviews (about 1,300 analysed by a review site: 67% positive, 33% negative; from a 20-review sample):**
  - [review] Time limits are the top complaint: "the time limits don't work properly... a child asks for more time even when set to unlimited... I won't be renewing." Wants "5 more minutes" to finish a video. Wants limits per channel.
  - [review] "a lot of times it doesn't show the video I'm searching for"; search errors.
  - [review] In the car "my video freezes and I don't hear audio, while the timer keeps running".
  - [review] "Now I'm kinda mad that premium is that much."
  - [review] Feature requests: in-app playlists, a queue, resume where left off, choose video length.
  - [review] "buggy... you can't use it unless you have 5G internet".
  - [review] Praise: no ads, "nothing else/nothing better out there", "premium is worth it".

### 1.15 YouTube Kids: Approved content only mode (Google)

Links: https://support.google.com/youtubekids/answer/6172307 · https://support.google.com/youtubekids/answer/6172308 · https://apps.apple.com/au/app/id936971630 · https://play.google.com/store/apps/details?id=com.google.android.apps.youtube.kids

- **Platforms:** Android and iOS, 500M+ Play downloads. **72 languages including Urdu.** About 2.7M App Store ratings (4.65). [listing]
- **Onboarding:** parental setup is needed; profile per child; parent picks mode (Preschool, Younger, Older, Approved content only). [listing]
- **Adding content (Approved only):** "you can only watch videos, channels and collections that you've handpicked". Tap the add control on any collection, channel or video. **Search is off in this mode.** Parent can share a video or channel from the main YouTube app. The setting can only be turned on **inside the YouTube Kids app**, not in Family Link or Family Center. [site]
- **Parent controls:** multiplication problem or custom passcode; per-profile; Preview option; timer that freezes the app. [site, listing]
- **Child experience:** the same YouTube Kids home. Google's text says recommended videos come from approved content only; Watch it Again tab. [site]
- **Reviews:**
  - [review] Play, 1-2 stars: "Its trash. Trying to search for and add the quality channels is impossible... When editing the search for channels by name option yields zero results. You can only share from regular YouTube, and these are kid channels."
  - [review] Play: parents report disturbing adult-themed videos reaching young children.
  - [review] App Store: "I clicked on a video, Don't work!"
  - [review] A Turkish parent said in a complaint review that even with only educational channels approved, the app "recommends horror and violence". Single report, not a pattern. (sikayetvar.com)
  - 2026 context: 200+ child-advocacy groups asked YouTube to limit AI "slop" in YouTube Kids (April 2026). [news]
- **Our edge:** a parent cannot search channels by name in Approved mode. Pasting a link is faster than that.

### 1.16 Khan Academy Kids (best-in-class kids UX; not a video whitelist)

Link: https://apps.apple.com/us/app/khan-academy-kids/id1378467217

- Free, "100% free, no ads, no subscriptions". Ages 2 to 8. 134K ratings, 4.8. English UI; Spanish only for "Read To Me" books. [listing]
- Content: 5,000+ activities, books, videos (Super Simple Songs). Teacher tools. **Offline: "Download books and games"**. [listing]
- Parental controls exist but the listing gives no detail. [listing]
- What it teaches us (inference from listing and reviews, not hands-on): a friendly character guide (Kodi the bear), no ads or purchases, calm reward, age-appropriate. Reviews: "KAK is age appropriate and 0 advertising. They haven't asked me for any money." Complaint: "Broken... makes you log in and then it logs you out" (1 star).

### 1.17 PBS Kids Video (best-in-class kids UX; not a whitelist)

Link: https://apps.apple.com/us/app/pbs-kids-video/id435138734

- Free. 700+ episodes from 50+ shows, live local TV, songs. English and Spanish audio and captions; ASL for 15 series; descriptive audio. 374K ratings, 4.3. US only. [listing]
- **Offline: select shows can be downloaded.** (They own the content, so they can.) [listing]
- Parental controls: **not described**. Reviews ask for them.
  - [review] "Every time I play a show another one plays automatically once I start it." (1 star)
  - [review] "settings to disable auto-play... no ability for parents to control the experience."
  - [review] praises downloads "Great for in flight!", complains about missing new episodes.
- Lesson: kids love downloads for travel; autoplay is the single most named complaint. We start with autoplay off.

### 1.18 Others seen (not on your list)

- **Cocopine / Plumu** (https://cocopine.app): 28 ratings, 4.7. Search/add/block any channel or video, handpicked learning courses, points and badges, weekly summaries, time limits. Review: "Not available on Android TV. Please create it for android TV." [listing, review]
- **WYKY: Watch Your Kids' Videos** (https://wyky.app): 500+ parent-curated channels by age, liked/blocked, watch history, daily limit, "educational rewards" (a required % of watch time on educational channels). Claims its use of the API was reviewed and approved by YouTube's API compliance service, and says ads can appear inside the embedded player. 2 ratings. [listing]
- **Kids Video Guardian** (Elma Digital, id6758027372): web Parent Portal, remote lock, per-child daily limits, bedtime, watch history. 0 ratings. [listing]
- **Kids Videos Mode for Youtube** (Ubuntu Education, id6744391616): 132 ratings, 4.6. Complaints: "not production ready", "video can play only one at a time", "no way for the videos to be randomized. There's no way my child's gonna scroll all the way to the bottom", "I don't see any evidence that these shows get updated when new episodes come out", profile creation failed, black video. [review]
- **KidWatch: Safe Video for Kids** (id6791762339) and **Yocofee**: seen in search, not examined.

---

## 2. Open-source projects (GitHub)

Searched GitHub on 2026-11-30. Stars and dates from the GitHub API; features from the README or docs.

| Repo | Licence | Stack | Stars / forks | Last push | Notes |
|---|---|---|---|---|---|
| **degipe/YouTubeWhitelist** https://github.com/degipe/YouTubeWhitelist | **GPL-3.0** | Kotlin, Jetpack Compose, MVVM, Hilt, Room, Retrofit, YouTube Data API v3 + IFrame Player API | 6 / 7 | 2026-07-04 | The closest match. 31 commits, 2 releases, 3 open issues, F-Droid or APK. |
| **GHJJ123/brainrotguard** https://github.com/GHJJ123/brainrotguard | MIT | Python, FastAPI, SQLite, yt-dlp, Telegram bot, Docker | **403 / 24** | 2026-10-16 | Most popular. Self-hosted web UI, not an Android app. 15 releases, 291 commits. |
| SecFathy/KidTube https://github.com/SecFathy/KidTube | MIT | Flutter, sqflite, youtube_player_flutter, youtube_explode_dart | 48 / 11 | 2026-03-10 | 3 commits, unfinished. Default PIN 1234. Roadmap lists time limits, profiles, history, store release all "not done". |
| dreygur/yt-kids-safe https://github.com/dreygur/yt-kids-safe | MIT | Kotlin, Compose, Room, ExoPlayer, **Piped API** | 6 / 3 | 2025-12-12 | Built with AI help, says so. Plays via Piped/Invidious, not the YouTube embed. |
| gopeter/glotzi https://github.com/gopeter/glotzi | MIT | Fastify, SQLite, yt-dlp, React PWA, Capacitor APK | 2 / 0 | 2026-07-21 | Downloads videos with yt-dlp for offline. Its own README warns this "may violate the YouTube Terms of Service". UI is German. |
| JuliaSivridi/KindTube https://github.com/JuliaSivridi/KindTube | **none** | Kotlin | 0 | 2026-06-12 | No licence, so we cannot reuse its code. |
| juanmarques/KidsTube https://github.com/juanmarques/KidsTube | MIT | Kotlin | 0 | 2026-03-17 | Toddler-friendly, curated content. Not examined further. |
| eltonkola/kidztv https://github.com/eltonkola/kidztv | GPL-3.0 | Kotlin | 4 / 2 | 2026-05-24 | Video player plus launcher with parental control. |
| titaniumgui/yt-kids-morphe-patches https://github.com/titaniumgui/yt-kids-morphe-patches | GPL-3.0 | Java | 2 | 2026-11-29 | Patches the official YouTube Kids app to add a channel allow-list. Patching Google's app is a legal risk. |
| sbenhadja/TubeKids https://github.com/sbenhadja/TubeKids | MIT | Android | 1 | 2022-02-20 | Dead. |

Other whitelist-style repos seen with 0 to 2 stars: AndyJuang/yt-kids-whitelist, lvdlvd/greenlight, cchait/tubelight-app, gdf-sys/YouTube-Guardian, dheerajgith/focus-stream, shamimhcp1/nibrastube, jonjczhao/youtube-safer-streamer (Apple TV, iPhone approves). Browser extensions: Michailbul/yt-blocker-kids, ltrinchini/Youtube-Angel.

**What degipe does (the one to study):**
- Parent adds by **pasting a URL** (Manage Whitelist, + button) **or browsing YouTube inside the app** and tapping a floating add button. [gh, manual]
- Parent mode is behind a PIN. **No PIN recovery**: forgetting it means clearing app data and losing everything unless you exported JSON. [manual]
- Kid home: greeting with child name, circular channel thumbnails, rows of videos and playlists, search icon, lock icon, Back disabled. [manual]
- Time limit per child 15 to 180 minutes; countdown badge; full-screen "Time's Up!" that only the PIN dismisses; resets at midnight. [manual]
- Kiosk mode uses **Android screen pinning**. Sleep mode with volume fade. Watch stats. Export/import profiles as JSON. [gh, manual]
- Known limits it admits: whitelisting a channel exposes all its videos; Shorts URLs play in the normal player; deleted or private videos stay on the list; videos with embedding turned off are skipped; Premium ad-free may not apply in Kid Mode; needs internet; biometrics only "future". **What happens when a video ends: not stated.** [manual]
- Needs parent Google sign-in; the developer ships the API key. [manual]
- **Licence effect:** GPL-3.0. If we copy its code, our app must also be GPL-3.0. Reading it for ideas is fine.

**Take-aways:** nobody in open source has a polished, store-released Android whitelist app with the full feature set. The big one (brainrotguard, 403 stars) proves demand, but it needs a home server and a Telegram bot, which a Pakistani parent will not run.

---

## 3. (1) Feature matrix

Key: **Y** = claimed; **N** = stated no or not offered; **?** = not found. Source tags are in section 1. Price is the cheapest paid plan seen, US dollars.

| App | Android | Add by paste link | Child requests content | PIN | Biometric | Remote / web parent | Profiles | Daily limit | Bedtime / schedule | History or reports | Offline | Urdu | Free tier | Cheapest paid |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| WhitelistVideo | Y | ? | Y | Y | ? | Y (web, app, WhatsApp, Telegram) | Y | N (uses OS) | N (uses OS) | Y (paid) | ? | N | 1 child, 2 channels | $6.99 per child |
| Streamu | Y | Y (newer version) | ? | Y | ? | Y (same app, 8 devices) | Y (4) | ? | ? | ? | ? | N | None (14-day trial) | $9.99 family |
| Kivvie | Y | Y (video link) | ? | ? | ? | Y (web) | Y | ? | ? | ? | ? (third party says Y) | N | 1 child, 5 ch, 3 changes/mo | about $5 |
| Visor | ? | ? | Y | ? | ? | Y (dashboard) | ? | ? | ? | Y | ? | N | None (1-week trial) | $1.99 |
| VidCove | ? | ? | ? | ? | ? | ? | Y | Y (vague) | ? | Y | ? | N | 1 child, 5 ch | $7.99 (first pass) |
| WatchSafe | Y | ? (search) | ? | Y | ? | ? | Y | Y | Y | Y | ? | N | None, no trial | $4.99 |
| FamilyTube | ? | Y | ? | Y | ? | ? | Y (Pro) | N yet | N yet | ? | N (stated) | N | Basic player | $3.99 (first pass) |
| Channel Lab | ? | ? | ? | ? | ? | ? | ? | Y | ? | Y | ? | N | ? | $7.99 (first pass) |
| CapiBrowser | Y | ? | ? | ? | ? | ? | ? | Y (per channel) | ? | Y | ? | N | Free | n/a |
| YouApprove | ? | ? | ? | ? | ? | ? | Y (paid) | Y | ? | Y | ? | N | 1 child | ? |
| Safe Stream | ? | Y | ? | Y | ? | ? | Y | Y | Y | ? | ? | N | ? | ? |
| TinyTuber | Y | Y | ? | Y (per profile) | ? | Y (web) | Y | Y | Y | Y | ? | ? | 1 child, 20 videos | $49.99/yr |
| Tubely | Y (site) | ? | ? | ? | Y (Face ID) | ? | Y | Y (site) | ? | Y | Y (claim) | ? ("10 languages") | 1 profile, 10 videos | $2.99 to $4.99 |
| Safe Vision Kids | Y | ? | ? | ? | ? | ? | ? | Y | ? | ? | ? | N | Limited | $2.99 to $4.99 |
| YouTube Kids (Approved) | Y | N (share from YouTube) | N | Y (passcode) | N | Y (per profile) | Y | Y (timer) | ? | Y (watch it again) | N | **Y** | Free | free |
| Khan Academy Kids | Y | n/a | n/a | ? | ? | ? | Y | ? | ? | Y (teacher) | Y | N | Free | free |
| PBS Kids Video | Y | n/a | n/a | N | N | N | ? | ? | ? | ? | Y (select) | N | Free | free |
| degipe YouTubeWhitelist (OSS) | Y | Y | N | Y | N (planned) | N (local) | Y | Y | N (sleep timer only) | Y | N | ? | Free, open | free |
| BrainRotGuard (OSS) | web UI | N (search + request) | Y | Y | N | Y (Telegram) | Y | Y | Y | Y | N | N | Free, open | free |

Pattern: **nobody found has Urdu** except YouTube Kids. Nobody states what the child sees when a video ends.

---

## 4. (2) Features we should adopt, ranked

Ranked by how much they help a Pakistani parent with a cheap Android phone, and by how safe they are under YouTube's rules.

1. **Paste any link: channel (@handle, /channel/, /c/), playlist, or single video, plus the Android Share sheet from the YouTube app.** Best: **FamilyTube** (paste, share, import channel, copy playlist). Also KidTube (@handle support), Safe Stream (video IDs). YouTube Kids cannot search channels by name in Approved mode, which is why parents complain. This is our core.
2. **Official YouTube embedded player only, default-deny library.** Best: **WatchSafe** (says "official player") and degipe. Keeps us inside the terms (section 6).
3. **A designed "all done" moment when a video ends, with no autoplay and no suggestions.** Nobody documents this. PBS Kids and YouTube are the examples of what to avoid (autoplay is PBS's top complaint). Needs a policy check (section 6, item 4).
4. **Parent PIN with biometric unlock and a recovery path.** Best: **Tubely** (Face ID) for biometrics; **Streamu** for device lock to a child. Do better than degipe, which has no PIN recovery.
5. **Per-child profiles, each with its own library, and a simple child picker.** Best: **Streamu** (4 per family, unlimited channels) and TinyTuber (avatars).
6. **Daily time limit with a calm "Time's up" screen, bedtime hours, and "5 more minutes" the parent can grant.** Best: **TinyTuber** (limit, hours and days, stretch breaks, per-profile PIN) and **degipe** (clear countdown badge, PIN to dismiss). Safe Vision's reviews show limits that "don't work properly" are the top complaint, so test hard: the timer must stop when playback freezes, and must not reset by force-quitting.
7. **Child asks for a video or channel; parent approves.** Best: **Visor** (kid can search and request, one-tap approve) and **WhitelistVideo** (approve from WhatsApp). For Pakistan, a "send request to parent on WhatsApp" link is worth testing.
8. **Starter packs of vetted channels, including Urdu and Pakistan ones.** Best: **Kivvie** (Channel Packs), **WYKY** (500+ by age), Channel Lab (human curated). Nobody has Urdu packs.
9. **Simple weekly summary (what, how long) kept on the phone.** Best: **Visor** (Week in Review) and **VidCove** (digest). Keep data on device to avoid child-data duties.
10. **Backup and restore of profiles and library (JSON).** Best: **degipe**. Solves lost PIN and new phone.
11. **Screen pinning / kiosk mode so the child cannot just leave for the real YouTube app.** Best: **degipe**. Also tell parents about Family Link, since "easy to bypass by opening the YouTube app" is a real review (WhitelistVideo) and Internet Matters raised it for Safe Vision.
12. **Urdu UI (right-to-left) and English, plus big buttons for ages 2 to 6.** Best on UI language: **YouTube Kids** (72 languages); best on toddler UI: **FamilyTube**. Khan Academy Kids is the kids-UX reference.
13. **Optional strict mode (approve each video, not the whole channel).** Best: **VidCove**. Answers the "channel exposes all its videos" weakness that degipe admits.
14. **Optional reward loop (earn time by watching learning content).** Best: **CapiBrowser** (Gems) and WYKY (required % of educational watch time). Later, not in v1.
15. **Optional AI safety score on a pasted video, shown to the parent only.** Best: **TinyTuber**. WhitelistVideo's AI got a "useless, dozens of warnings" review, so only do it if it is explainable. Low priority.

**Do not copy:** YouTube ad blocking (WhitelistVideo), offline downloads (Tubely, Glotzi), Piped/yt-dlp/youtube_explode playback (dreygur, glotzi, KidTube), patching the YouTube Kids app (titaniumgui), background audio. All conflict with the YouTube policies in section 6.

**The swipe feed (Tubely):** it recreates the scroll habit you want to remove. If used, it needs a hard end after N videos or a time cap.

---

## 5. (3) Complaints and gaps we can win on

Each item cites where it came from.

1. **The free tier is too small, the paywall is at the core.** Free plans: WhitelistVideo 2 channels, Kivvie 5 channels and only 3 changes a month, VidCove 5, Tubely 10 videos, TinyTuber 20 videos. Streamu and WatchSafe have no free tier. Reviews: "should be free", "premium is that much" (Safe Vision), "you have to pay to search" (YouApprove). **We win:** free, no limits, open source.
2. **Per-child pricing.** WhitelistVideo charges per child ($6.99 to $14.99 each). Streamu's one family price is its selling point. **We win:** free for all children.
3. **Login and pairing friction.** Streamu: "you have to log in every time and put a code in." Several apps need a parent account, setup code and web dashboard. Channel Lab: "could not log in". **We win:** no account; parent and child on one phone, PIN to switch.
4. **Approved channel, but videos missing or stale.** Streamu "300+ videos but only 5 would be up"; YouApprove "new videos dont appear"; Kids Videos Mode "no evidence these shows get updated". **We win:** reliable channel sync from the channel's uploads list, with clear "why can't this play" messages (embedding disabled, private, deleted).
5. **Time limits that do not hold.** Safe Vision's biggest complaint; the timer keeps running when video freezes. **We win:** limit based on actual playback time, with "5 more minutes" for the parent.
6. **Easy to bypass.** WhitelistVideo reviews: "just switching to the YouTube app or the website bypasses it", "under thirty seconds". Safe Vision: does nothing to the real YouTube app (Internet Matters). **We win:** screen pinning, honest setup guide for Family Link, and no "100% safe" claim.
7. **Search and adding friction in the official app.** YouTube Kids Approved mode: "Trying to search for and add the quality channels is impossible... You can only share from regular YouTube." **We win:** paste a link.
8. **Autoplay and surprise next video.** PBS Kids reviews: "another one plays automatically". YouTube Kids still shows other content in its other modes. **We win:** autoplay off, library only.
9. **Android and Android TV gaps.** Most whitelist apps are iOS first or iOS only (Visor, Channel Lab, YouApprove, Safe Stream, FamilyTube per its own site). Cocopine review asks for Android TV. **We win:** Android first. (TV is a later question; the official embed rules matter there.)
10. **Language.** Urdu is supported only by YouTube Kids. None of the whitelist apps list Urdu or Pakistan channel packs. **We win:** Urdu UI, RTL, packs of Urdu learning channels, Taleemabad content.
11. **No pricing in rupees and no local payment.** WhitelistVideo uses purchasing-power prices; the rest bill in USD/GBP through Apple. **We win:** free.
12. **Trust.** Most competitors are one-person apps launched in 2025 or 2026 with under 20 ratings and "100% safe" or "can't be bypassed" claims. Support is a recurring complaint (Streamu "poor customer service"). **We win:** open code, a named organization, honest limits.
13. **Child-data minimalism.** Many require a parent account and cloud sync, which brings child-data duties. **We win:** all data on the device; no account.
14. **Art quality.** Channel Lab review: "the picture is ai slop". Kids notice. **We win:** good, consistent illustration (project rule: cute characters).

---

## 6. (4) Legal and policy traps

Not legal advice. Policy text read on 2026-11-30 from developers.google.com (YouTube API Services Developer Policies and Required Minimum Functionality). Section numbers are Google's.

1. **Do not block or hide YouTube's own ads, and do not promise "ad-free".** Rule III.I.5: do not "modify, interfere with, replace, or block YouTube-served ads". WhitelistVideo sells "YouTube ad blocking" on its Basic plan. Visor, Kivvie, VidCove, Safe Stream and TinyTuber say "no ads" without saying whether they mean only their own. WatchSafe and WYKY are the honest ones ("Ads may appear unless paired with YouTube Premium"). Say plainly what ads the embed may show. Not found: any evidence of Google acting on these specific apps.
2. **No downloading, caching or offline playback of YouTube video.** III.E.1.a-b. Tubely claims "works offline with cached content"; Kivvie is listed as offline on AlternativeTo; Glotzi downloads with yt-dlp and warns itself that it "may violate" the terms. Offline here would have to be our own or licensed content (Taleemabad lessons), not YouTube. Caching channel names, thumbnails and lists may be a gray area; check the policy text on metadata before building.
3. **No background or audio-only player.** III.I.9. Do not add a "listen only" mode.
4. **Do not change or cover the YouTube player.** III.I.6 and the Required Minimum Functionality page: "You must not display overlays, frames, or other visual elements in front of any part of a YouTube embedded player." Player size at least 200x200. Do not trigger actions from touches on the player. This matters for the video-end screen: the `rel` parameter can no longer turn related videos off. `rel=0` only makes them come from the **same channel**. [Google player parameters page] There is no documented end-screen switch. So:
   - We cannot cover the end-of-video suggestions with our own overlay.
   - A safer design to check: on the player's "ended" event, replace the player with our own screen (not an overlay on it), or stop before the end.
   - I found no competitor that documents how it handles this. Treat as the top open question for a policy read.
5. **Do not use scraping or unofficial back ends as the playback source.** Piped, Invidious, yt-dlp and `youtube_explode_dart` are used by dreygur/yt-kids-safe, glotzi, brainrotguard (search only) and KidTube. They avoid an API key but break the terms. Precedent: Google sent a cease-and-desist to YouTube Vanced in 2022 and it shut down; ReVanced got DMCA notices. [news] A French label's DMCA in 2023 removed newpipe.net from Google search; I found no direct Google legal action against NewPipe itself.
6. **If the app is aimed at children, it is a "Child-Directed API Client" (III.J).** It must follow COPPA, GDPR and local laws; tell Google it is child-directed; no personalised ads or remarketing; no write actions through the API and no feature that lets children comment, upload or create YouTube playlists (III.J.2). Our own local playlists are not YouTube write actions, but keep the child UI free of any YouTube sign-in.
7. **Made-for-Kids status.** III.E.4.j: check each embedded video's Made For Kids status; for MFK videos, tracking must be off. A whitelist can include non-MFK channels, so the player will carry data-collection duties. Set autoplay false to limit data shared before interaction (III.E.4.i).
8. **Data duties.** Privacy policy required and accessible (III.A.2). Delete a user's data within 7 days on request or account deletion (III.E.4.g). Keeping everything on the device largely removes this. Google's policy guide also lists "restricting or filtering a user's access to YouTube content without their knowledge or consent" as a violation: show parents a plain consent screen. [policy guide]
9. **Quota and audit.** Default API quota is 10,000 units a day; more needs a Compliance Audit. [policy revision history] The cost of each call type is [general knowledge: search is expensive, listing a channel's uploads is cheap; verify]. A pasted-link model that avoids search is cheaper than competitors that search YouTube inside the app.
10. **Embedding can fail.** Some videos cannot be embedded; the embed shows errors (for example Error 153 when the referrer is missing or restricted). degipe skips videos with embedding off. Pass a proper referrer/app identity (the policy requires an API client identity) and show a clear message to the parent. Streamu's "300 videos but only 5 show" may be this class of problem (my guess, not confirmed).
11. **Overclaiming.** "100% safe" (Safe Vision), "can't be bypassed" (WhitelistVideo vs the 30-second Trustpilot review). Avoid absolute claims. A whitelist exposes a channel's whole catalog; YouTube Kids' own help says no algorithm is perfect.
12. **Brand and name.** Competitors add "not affiliated with YouTube or Google" disclaimers. Do not put "YouTube" in the app name or icon [general knowledge: YouTube brand guidelines; verify].
13. **Google Play Families.** If the app is in the Families programme and shows ads, only self-certified ad SDKs are allowed; that programme was reported as not accepting new SDKs. [Play policy pages via search; verify the live page.] Showing no ads of our own avoids this. COPPA amended-rule dates were not confirmed in this pass.
14. **Licence trap.** degipe is GPL-3.0: copying its code forces GPL-3.0 on our app. KindTube has no licence, so it cannot be reused. MIT repos (KidTube, glotzi, dreygur, brainrotguard) are free to reuse, but several rely on the unofficial back ends in item 5.
15. **Store rejections.** I found no report of a kids or parental-control app removed from Google Play for YouTube API reasons. An Apple developer-forum thread shows a kids app rejected for embedding YouTube videos under Apple's IP guideline (title only; not read in full).

---

## 7. Open questions for the build

1. What does the child see when a video ends, in a way that passes the "no overlay" rule? (Policy read needed.)
2. Which API calls does paste-a-link need, and does it fit the free quota for one family?
3. Do we need a YouTube API compliance audit before release, and who files it for Taleemabad?
4. Urdu channel packs: who vets them, and do we ship them in the app or fetch them?
5. Remote parent approval via WhatsApp: build as "share a request link" only, or skip in v1?
6. Offline: ship none in v1; later, only Taleemabad-owned content.

## Sources

Store listings and data (App Store lookup API and review feeds, pulled 2026-11-30):
- https://apps.apple.com/us/app/whitelistvideo-safe-youtube/id6757363448 · https://apps.apple.com/app/id6743167638 (Streamu) · https://apps.apple.com/app/id6744246412 (Visor) · https://apps.apple.com/us/app/id6759266666 (VidCove) · https://apps.apple.com/app/id6758330908 (FamilyTube) · https://apps.apple.com/us/app/id6448315155 (Channel Lab) · https://apps.apple.com/app/id6746875190 (CapiBrowser) · https://apps.apple.com/us/app/id6748365901 (YouApprove) · https://apps.apple.com/us/app/safe-stream-app/id6757622774 · https://apps.apple.com/app/id6761312289 (Tubely) · https://apps.apple.com/app/id1273458074 (Safe Vision) · https://apps.apple.com/au/app/id936971630 (YouTube Kids) · https://apps.apple.com/app/id6758027372 (Kids Video Guardian) · https://apps.apple.com/app/id6744391616 (Kids Videos Mode) · https://apps.apple.com/app/id1549965471 (WYKY) · https://apps.apple.com/us/app/plumu/id6469459216 (Cocopine) · https://apps.apple.com/app/id6759350558 (Kivvie) · https://apps.apple.com/app/id6758132744 (WatchSafe iOS) · https://apps.apple.com/us/app/khan-academy-kids/id1378467217 · https://apps.apple.com/us/app/pbs-kids-video/id435138734
- Google Play: https://play.google.com/store/apps/details?id=com.watchsafe.app · https://play.google.com/store/apps/details?id=com.tinytuber · https://play.google.com/store/apps/details?id=com.google.android.apps.youtube.kids

Developer sites: https://whitelist.video · https://streamu.app · https://kivvie.app · https://gotvisor.com · https://vidcove.io (no text) · https://getfamilytube.com/?lang=en · https://thechannellab.com · https://capibro.com/ · https://tinytuber.com · https://tubelyapp.com · https://safe.vision/ (thin) · https://wyky.app/ · https://watchsafe.app

Third party: https://www.trustpilot.com/review/whitelist.video · https://justuseapp.com/en/app/1273458074/safe-vision-kids-for-youtube/reviews · https://alternativeto.net/software/kivvie/about/ · https://www.internetmatters.org/advice/apps-and-platforms/guidance/safe-vision/ · https://unstar.app/blog/kids-parenting-app-reviews-what-parents-complain-about-2026 (industry blog that sells review analysis; numbers are its own) · https://fortune.com/2026/04/01/ai-slop-200-organizations-letter-youtube-google/ · https://www.sikayetvar.com/en/youtube-us/youtube-kids-recommended-inappropriate-videos-to-my-toddler

YouTube / Google policy: https://developers.google.com/youtube/terms/developer-policies · https://developers.google.com/youtube/terms/required-minimum-functionality · https://developers.google.com/youtube/player_parameters · https://developers.google.com/youtube/terms/developer-policies-guide · https://developers.google.com/youtube/terms/revision-history · https://support.google.com/youtubekids/answer/6172307 · https://support.google.com/youtubekids/answer/6172308 · https://support.google.com/googleplay/android-developer/answer/12918983

Vanced / ReVanced / NewPipe: https://torrentfreak.com/youtube-vanced-app-forced-to-shut-down-for-legal-reasons-220314/ · https://torrentfreak.com/unofficial-youtube-app-revanced-hit-with-dmca-takedown-notices-221211/ · https://gigazine.net/gsc_news/en/20230713-newpipe-dmca-google-search

GitHub: https://github.com/degipe/YouTubeWhitelist (manual: https://degipe.github.io/YouTubeWhitelist/USER_MANUAL.html) · https://github.com/GHJJ123/brainrotguard · https://github.com/SecFathy/KidTube · https://github.com/dreygur/yt-kids-safe · https://github.com/gopeter/glotzi · https://github.com/JuliaSivridi/KindTube · https://github.com/juanmarques/KidsTube · https://github.com/eltonkola/kidztv · https://github.com/titaniumgui/yt-kids-morphe-patches · https://github.com/sbenhadja/TubeKids
