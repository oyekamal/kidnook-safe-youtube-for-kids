# Rebrand research: SEO, Play Store search, AI answer engines

Date: 2026-12-09. Method: live autocomplete via curl, Play Store search pages via curl, web search, GitHub CLI. No code changed.

## 0. Limits of the evidence (read first)

- **Reddit was not reachable.** reddit.com and old.reddit.com are blocked for WebFetch and WebSearch in this environment, and curl to reddit.com/search.json returned non-JSON (blocked). I found NO verbatim r/Parenting, r/daddit or r/Mommit thread. Do not cite Reddit as evidence from this report. The parent phrasing below comes from Google autocomplete (which is aggregated real searches) and from competitor listing copy. To close the gap, someone with a browser should search those subreddits for the phrases in section 2.
- Google autocomplete shows that a phrase is searched, not how often. Ranking below is by breadth across sources, not volume. No volume tool (Ahrefs, DataForSEO) was used.
- Play Store has no public suggest endpoint (market.android.com/suggest returned 404). I used the search results pages instead, which show who ranks, not what people type.
- Urdu/Pakistan: Roman-Urdu seeds ("bachon ke liye safe youtube", "bachon ke liye youtube app") returned nothing from Google autocomplete. YouTube autocomplete for "safe youtube" returned only Hindi/Urdu-ish noise ("shafa youtube", "safa youtuber", "safe youtube channel kaise banaen"), which is a different intent (people making channels, or a name "Safa"). The only Pakistan-specific signal is news: Google launched a Shorts time limit (can be set to zero) for parents in Pakistan (propakistani.pk, see sources). Conclusion: target English; Pakistan phrasing is not a keyword lever today.

## 1. Raw evidence

### 1a. Google autocomplete (client=firefox) and YouTube autocomplete (client=youtube&ds=yt)
Endpoint: `https://suggestqueries.google.com/complete/search?client=firefox&q=<q>` and `...client=youtube&ds=yt&q=<q>`. Fetched 2026-12-09. Full raw output was captured per seed; key hits:

| Seed | Google suggestions (selected) | YouTube suggestions |
|---|---|---|
| youtube for kids | youtube for kids free / download / app / only / videos / to watch | youtube for kids only, ...videos, ...app |
| safe youtube | safe youtube channels for kids; safe youtube link | safe youtube channel; safe youtube channel for toddlers; safe youtube cartoon |
| safe youtube for kids | safe youtube channels for kids; **safe youtube alternative for kids**; **safe youtube app for kids**; safe youtube videos for kids; safe vision youtube for kids | (none) |
| youtube whitelist | youtube whitelist channels / only / **app** / **for kids** / extension | whitelist youtube channel |
| whitelist youtube channels | ...for kids; youtube whitelist channels only; can you whitelist youtube channels | whitelist youtube channel |
| youtube kids alternative | youtube kids alternative app; ...reddit; **safe youtube kids alternative**; best youtube kids alternatives; ...for fire tablet | youtube kids alternative |
| free youtube kids alternative | free youtube kids alternative; **child safe alternative to youtube** | (none) |
| youtube kids approved content only | ...not working / missing / search not working / reddit / setting / family link | youtube kids approved content only |
| youtube kids approved channels only | youtube kids only allow approved channels; how to set youtube kids to approved channels only; how to block channels on youtube kids | (none) |
| only approved channels youtube | approved channels only youtube kids; youtube only approved channels | (none) |
| youtube parental control | settings / app / time limit / shorts / ipad / on tv / for teens | youtube parental controls; ...shorts parental controls; ...on android phone; ...kaise hataye (Hindi) |
| parent controls youtube | ...shorts; ...youtube kids app; ...channel | parental controls youtube |
| block youtube shorts kids | **block youtube shorts kids**; disable youtube shorts kids; block youtube shorts on kids account/phone/ipad; stop youtube shorts for kids | how to block youtube shorts for kids |
| how to block youtube shorts on kids account | how to block/disable youtube shorts on kids account; how do i block youtube from my child | (none) |
| limit youtube shorts for child | limit youtube shorts for kids; restrict youtube shorts for kids | (none) |
| kids youtube no ads | youtube kids apk no ads; youtube kids no ads reddit; youtube kids has no ads; youtube kids app no ads | youtube kids no ads |
| youtube for kids without ads | youtube kids remove ads; youtube kids apk no ads; youtube kids no ads reddit | youtube kids no ads |
| youtube kids ads | youtube kids ads reddit; ...ad blocker; ...premium | does youtube kids have ads; youtube kids no ads |
| youtube without recommendations | youtube without recommendations (android / reddit / app); youtube no recommendations extension | youtube without recommendations |
| kids youtube time limit | youtube kids time limit not working / per day / setting; screen time limit | youtube kids time limit |
| kids youtube app | kids youtube app download / free / for android | kids youtube app; youtube kids approved content only |
| safe videos for kids | safe videos for kids on youtube; safe videos for kids to watch | (none) |
| approved youtube channels for kids | approved youtube channels for kids; what are some kid friendly youtube channels | (none) |
| youtube kids offline | youtube kids offline videos / mode / download | youtube kids offline |

No autocomplete at all (so these phrasings are NOT searched, do not build copy around them): "kids video app no ads", "parent approved videos" (returns VHS/movie noise), "child safe youtube app", "kids safe video player no recommendations", "watch only selected youtube channels", "youtube playlist for kids only", "open source youtube kids", "bachon ke liye ...", "best youtube kids alternative 2026".

### 1b. Play Store search result pages
URL pattern: `https://play.google.com/store/search?q=<q>&c=apps&hl=en&gl=us`, fetched 2026-12-09. Package titles via `https://play.google.com/store/apps/details?id=<pkg>`.

- "youtube for kids": YouTube Kids, YouTube TV, YouTube, PBS KIDS Video, Netflix, Kidjo, KidsBeeTV (com.magikbee.kiddztube_Lite).
- "safe youtube": Safe Vision (vision.safe.kids), YouTube Kids, YouTube, **WatchSafe: YouTube Control** (com.watchsafe.app).
- "youtube whitelist": **WhitelistVideo - Parent App** (video.whitelist.parent), YouTube Kids, **WhitelistVideo - Safe Videos** (com.whitelistvideokids), **WhitelistVideo - KidSafe TV**.
- "parent approved videos": HappyKids - Kid-Safe Videos, YouTube Kids, Famisafe, Kidslox, Kids360, Kidoware Kids Place, Qustodio.
- "kids video app no ads": PBS KIDS Video, HappyKids, YouTube Kids, Baby TV, Kidoodle.TV, Kidjo, GoNoodle, Khan Academy Kids.
- "block youtube shorts kids": YouTube Kids, then single-purpose blockers (No Shorts Disable Shorts/Reels, BlockShorts: No Shorts & Reels, others). Title pattern "No Shorts", "Block Shorts".
- "youtube kids alternative": YouTube Kids, HappyKids, KidsTube: Family Videos, PBS KIDS, KidsBeeTV, KidsTube -Videos for kids only, Kids Videos & Nursery Rhymes.
- "only approved channels youtube": all official YouTube apps, Netflix. No dedicated app ranks: the niche is open on Android.
- "youtube parental control": YouTube Kids, "kids parental control", Kids360, Bark, AirDroid Parental, Kidoware, MyChildTube - Parental control.
- "safe videos for kids": HappyKids, PBS KIDS, Sensical, TubeKids: Safe Videos for Kids, YouTube Kids, Baby TV, Kidjo, KidsTube.

Title patterns on Android that already rank: "<Name> - Safe Videos", "<Name>: YouTube Control", "<Name> - Parent App", "Kid-Safe Videos", "Videos for kids only", "Safe Videos for Kids". Words used: safe, kids, videos, tube, parent, control, whitelist.

### 1c. Competitor listing copy (App Store, found via web search)
- FamilyTube: "kids can only watch videos you manually add... no random recommendations... no distracting ads".
- Kids Guardian: Safe YouTube: "parents approve specific channels... No Recommendations / No 'Up Next'".
- Kids Videos Mode for YouTube: "no ads, no comments, no recommended or autoplay videos".
- YouApprove: Safe YouTube Kids. Safe Stream App. Channel Lab: A safe YT Kids. Visor: Family Approved. WhitelistVideo: free tier limited to 10 approved channels per child. WatchSafe: short-form video controls, no free trial.
- A vendor blog (whitelist.video "How to Block YouTube Shorts for Kids (2026)") claims to summarise Reddit/Quora/LinkedIn advice and states there is no native permanent Shorts off-switch. Vendor source; unverified, and the URL I tried returned 404 on direct fetch (it appeared in search results only).
- Parent wording that appears in sources: "approved content only", "approved channels", "whitelist", "no ads", "no recommendations", "no Up Next / autoplay", "block Shorts", "time limit". Official YouTube Kids help text uses "Approved content only" (support.google.com/youtubekids/answer/6172308). Failure phrasing parents search: "approved content only not working / missing / search not working".

## 2. Keyword ranking (about 20)

Score = number of source types where it appears (G = Google autocomplete, Y = YouTube autocomplete, P = Play result/title usage, C = competitor copy, S = parent-facing press/support wording). Reddit not counted (unreachable).

| # | Keyword | G | Y | P | C | S | Score | Note |
|---|---|---|---|---|---|---|---|---|
| 1 | youtube kids alternative | yes | yes | yes | yes | yes | 5 | Also "safe youtube kids alternative", "free youtube kids alternative", "child safe alternative to youtube" |
| 2 | safe youtube for kids | yes | partial ("safe youtube channel") | yes (Safe Vision, WatchSafe) | yes | yes | 5 | Variants: safe youtube app for kids, safe youtube alternative for kids |
| 3 | youtube kids approved content only | yes | yes | no | yes | yes | 4 | Problem-aware: "not working / missing" |
| 4 | youtube whitelist (channels / for kids / app) | yes | yes | yes (WhitelistVideo x3) | yes | yes | 5 | Strongest niche term; Play result #1 is a competitor |
| 5 | block youtube shorts kids | yes | yes | yes | yes | yes | 5 | Many single-purpose Play apps; no one combines it with a whitelist |
| 6 | youtube kids no ads / youtube kids app no ads | yes | yes | no | yes | yes | 4 | Ads in YouTube Kids is a real complaint (autocomplete "does youtube kids have ads") |
| 7 | youtube parental control(s) (shorts, time limit, app) | yes | yes | yes | yes | yes | 5 | Broad, very competitive; use in body, not title |
| 8 | approved youtube channels for kids | yes | no | no | yes | yes | 3 | "only allow approved channels", "set to approved channels only" |
| 9 | safe videos for kids | yes | no | yes | yes | no | 3 | Matches Play title pattern "Safe Videos for Kids" |
| 10 | youtube without recommendations | yes | yes | no | yes | no | 3 | Also "youtube no recommendations" |
| 11 | kids youtube time limit | yes | yes | no | yes | yes | 4 | "youtube kids time limit not working" signals frustration |
| 12 | youtube kids app (download / free / android) | yes | yes | yes | no | yes | 4 | Huge but navigational to Google's app |
| 13 | whitelist youtube channels (ublock/adblock) | yes | yes | partial | no | no | 2 | Mixed intent: adblock whitelisting; do not target alone |
| 14 | limit / restrict youtube shorts for kids | yes | no | yes | yes | yes | 4 | Sibling of #5 |
| 15 | kids tube app / KidsTube | yes | yes | yes (3 apps named KidsTube) | yes | no | 3 | Crowded brand space; "tube" names collide |
| 16 | youtube kids offline | yes | yes | no | no | no | 2 | Possible later feature, not now |
| 17 | parent approved videos | partial (VHS noise) | yes (weak) | yes (title usage) | yes | no | 2 | Weak in autocomplete; fine in copy |
| 18 | kids video player | yes (generic: car, 2000s) | no | yes | no | no | 2 | Ambiguous intent |
| 19 | child safe alternative to youtube | yes | no | no | yes | no | 2 | Long-tail, good for FAQ |
| 20 | curated youtube for kids | yes | no | no | yes | no | 2 | Low |

Top 10 for page copy and listing (in priority order): youtube kids alternative; youtube whitelist (for kids); safe youtube for kids; block youtube shorts kids; youtube kids approved content only; youtube kids no ads; approved youtube channels for kids; youtube parental controls / time limit; safe videos for kids; youtube without recommendations.

Insight: YouTube's own "Approved content only" mode is searched, and so are its failures ("not working", "missing"). A page that says plainly "Kidnook does what Approved content only should: only your picks, no search, no recommendations" can match that intent. Do not name it as comparison until the claim is verified against the current YouTube Kids behaviour.

## 3. Brand candidates (8) and collision checks

Rules applied: no "YouTube" in the brand, not close to "Temu", short, easy to spell from hearing. Checks run 2026-12-09: Play search for exact name (top results), `gh search repos <name>`, App Store search via iTunes API (for the final picks), and DNS for .com/.app (resolves = taken or parked; no-dns = likely unregistered, not verified at a registrar).

| Candidate | Play Store (exact-name search) | GitHub | Same-name kids app? | Verdict |
|---|---|---|---|---|
| **Kidnook** | No app named Kidnook; results are unrelated kids book apps (Vooks, Mika Book) | No repo | No (App Store also none) | **Clean.** kidnook.com resolves (empty/parked, no title); kidnook.app no-dns |
| Kidpicks | No app named Kidpicks | KidPick (Laravel kindergarten pickup app, 0 stars), different product | No | Clean enough. Kid-pick could read as "pick up kids"; kidpicks.com resolves; kidpicks.app no-dns |
| Snugtube | Results are Snaptube-style video downloaders (sound-alike, spelled differently) | No repo | No | No exact collision but sounds like Snaptube, a downloader brand; "tube" also pulls downloader results. Risky for hearing-to-spelling |
| Tubenest | No app named Tubenest | 4 repos (YouTube downloader, Chrome extension organising YouTube videos) | No | Domain tubenest.com for sale; GitHub meaning is downloaders/organizers. Weak |
| Vidshelf | Only "Acta" unrelated | 4 repos including "paste a YouTube/Drive/direct link, it embeds and plays" and "YouTube-style library" | No kids app | Functional overlap on GitHub; vidshelf.com and .app taken. Avoid |
| Tinytube | **TinyTube(Beta)** (com.batwebs.tinytube1) | **its-timformation/tinytube: "a kid-friendly video player"**; tinytube.com is a kid-friendly video site | **Yes** | Direct collision. Reject |
| KidShelf | **KidShelf** (com.kidshelf.app) and Kids Shelf: Read & Learn | 3 repos incl. a kids e-books/TV site | **Yes** (kids reading app) | Direct collision. Reject |
| Cubby | Many apps named Cubby (to-do, collectibles, convenience store) | CubbyFlow etc. | Several non-kids | Name is generic, crowded, and Cubby is also a toy/TV brand. Reject |

Other names screened and dropped for collision: Playnook (PlayNook audiobook app, several games repos), Vidnest (Media Downloader app, downloader repos), Shelfie (5+ Play apps), Pocketshelf (several), Kidreel (KidReels app and a kids-reels repo "ad-free learning reels for kids"), Pickpod, Cubbytv (Cubby noise), Tinyshelf (repos, tinyshelf.com taken).

Note on "Nook" (current brand): Temu collision is the reason for the rebrand; also "Shelf" collides with many Play apps ("Shelfie", "Bookshelf").

## 4. Recommendation

**Brand: Kidnook.** "Nook" means a small cosy corner, which fits a small, safe, parent-made corner of the internet. Two syllables, one spelling from hearing ("kid" + "nook"), no collision found in Play, GitHub or App Store. Caveats: "Nook" is also Barnes & Noble's e-reader brand (different category, low risk); kidnook.com resolves to a parked or empty site, so check ownership before buying and check `kidnook.app` or `kidnook.org` at a registrar; run a trademark search before launch (not done here).

Runner-up if Kidnook fails a trademark check: Kidpicks (clean, but weaker image).

**Play Store title (29 of 30 chars):** `Kidnook: Safe Videos for Kids`
Rationale: "safe videos for kids" is the Play title pattern already ranking (HappyKids "Kid-Safe Videos", TubeKids "Safe Videos for Kids", WhitelistVideo "Safe Videos"). "YouTube" is kept out of the title per policy; it goes in the short and long descriptions.

**Play short description (76 of 80 chars):** `Only the YouTube videos you approve. No ads, no recommendations, no account.`
Reasoning: Google weights the first words; "YouTube videos you approve" captures whitelist and approved intent. Using "YouTube" in a description to describe compatibility is nominative use; add the disclaimer "Not affiliated with or endorsed by YouTube or Google" in the full description and on the web page footer.

**Play full description, first paragraph (keywords woven in, no stuffing):** "Kidnook is a free YouTube Kids alternative where you choose every video. Paste YouTube video, channel or playlist links, or pick from 64 vetted educational channels. Your child sees only your picks: no search, no recommendations, no autoplay trap, no ads, and no Shorts feed beyond a short, finite reel. Set daily time limits. No account needed."

**GitHub repo name: `kidnook-safe-youtube-for-kids`.** Recommend keeping "youtube" in the repo slug (not the brand): GitHub search and Google index repo names heavily, the old repo already uses `safe-youtube-for-kids` and ranked for "youtube kids alternative" in my `gh search` test (oyekamal/kidnook-safe-youtube-for-kids was the only hit for that query, with 1 star), and nominative use in a repo slug is not the same as an app title policy violation. Risk: a trademark complaint could force a rename; GitHub redirects old names, so the cost is low. Keep "YouTube" out of the repo's display name, logo and app package id. Also rename the old repo (GitHub keeps redirects) instead of creating a new one so links and the 1 star survive.

**GitHub topics (5):** `youtube-kids-alternative`, `parental-controls`, `youtube-whitelist`, `kids-safety`, `open-source` (swap `open-source` for `android` or `pwa` later when the app ships; GitHub allows up to 20 topics, so add `safe-youtube`, `screen-time`, `no-ads`, `kids-videos` too).

**Web page `<title>` (59 of 60 chars):** `Kidnook: Safe YouTube Videos for Kids, Parent-Approved Only`

**Meta description (139 of 155 chars):** `Kidnook is a free app where kids watch only the YouTube videos you approve. No ads, no recommendations, no account, with daily time limits.`

### 6 FAQ Q&As (for the page and FAQPage JSON-LD; written to be quoted)

1. **What is a safe YouTube alternative for kids that only shows videos I approve?**
   Kidnook is a free, open-source app that shows a child only the YouTube videos, channels and playlists a parent has added. There is no search box, no recommendations and no ads, and it needs no account. It is not affiliated with YouTube or Google.

2. **How do I make my kid watch only approved YouTube channels?**
   In Kidnook, paste the link to a YouTube video, channel or playlist, or pick from 64 vetted educational channels. Your child sees only those videos in a YouTube-style player. Anything you did not add cannot be opened, so there is nothing to browse into.

3. **How do I block YouTube Shorts for my kids?**
   Kidnook has no endless Shorts feed. Short videos you approve play in a finite reel that ends, so a child cannot scroll forever. Because the child can only open parent-approved items, unapproved Shorts never appear.

4. **Is there a YouTube Kids alternative with no ads and no recommendations?**
   Yes. Kidnook plays parent-approved videos with no ads, no "up next" suggestions, no autoplay chain and no comments. It is free and open source. Note that the videos themselves come from YouTube, so a channel's own sponsor mentions inside a video still play.

5. **Can I set daily screen time limits on YouTube videos for my child?**
   Yes. Kidnook lets a parent set a daily time limit. When the time is used up, the child's shelf locks until the next day. Limits are stored on the device, and no account is needed.

6. **Is Kidnook free, and does it need an account?**
   Kidnook is free and open source, has no subscription, and does not ask for an account or collect personal data. Parents choose the videos on the device; competitors such as WhitelistVideo cap free use at 10 channels per child, and Kidnook has no such cap. (Verify the competitor cap claim against the current WhitelistVideo listing before publishing; drop the sentence if unsure.)

Before publishing, check every claim in the answers against the shipped app (Shorts behaviour, time-limit lock, "no data collected", 64 channels). AI engines quote FAQ text literally, so an untrue sentence gets repeated.

### AEO notes (short)
- Put answer-first sentences (1 to 2 lines) directly under each question heading, add FAQPage JSON-LD, and keep Q wording identical to parent phrasing in section 1a ("youtube kids alternative", "approved channels only", "block youtube shorts for kids").
- Add a short comparison page, "Kidnook vs YouTube Kids Approved Content Only", factual, dated, linking to YouTube's own help page. Comparison pages are what answer engines tend to quote for "alternative" queries.
- State the facts in plain text (free, open source, Android and web, no ads, no account) in the first screen; skip claims you cannot prove ("safest").
- Add a visible "Not affiliated with or endorsed by YouTube or Google. YouTube is a trademark of Google LLC." line.
- Open the Play listing with the nominative "YouTube videos" in short and long descriptions; keep the app icon and screenshots free of YouTube logos or red-play-button imitation.

## 5. Open items for a human
1. Reddit phrasing could not be gathered here. Do a manual pass on r/Parenting, r/daddit, r/Mommit for "youtube kids alternative", "approved content only", "shorts", and update section 2.
2. Check domain and trademark availability for Kidnook (kidnook.com is registered or parked; .app/.org status unverified).
3. Get real volume numbers (Play Console search terms after launch, Google Search Console, or a keyword tool) to confirm the ranking order.

## Sources
Autocomplete (fetched 2026-12-09):
- https://suggestqueries.google.com/complete/search?client=firefox&q=<seed> (seeds listed in section 1a)
- https://suggestqueries.google.com/complete/search?client=youtube&ds=yt&q=<seed>

Play Store search pages (hl=en, gl=us):
- https://play.google.com/store/search?q=youtube%20for%20kids&c=apps
- https://play.google.com/store/search?q=safe%20youtube&c=apps
- https://play.google.com/store/search?q=youtube%20whitelist&c=apps
- https://play.google.com/store/search?q=parent%20approved%20videos&c=apps
- https://play.google.com/store/search?q=kids%20video%20app%20no%20ads&c=apps
- https://play.google.com/store/search?q=block%20youtube%20shorts%20kids&c=apps
- https://play.google.com/store/search?q=youtube%20kids%20alternative&c=apps
- https://play.google.com/store/search?q=only%20approved%20channels%20youtube&c=apps
- https://play.google.com/store/search?q=youtube%20parental%20control&c=apps
- https://play.google.com/store/search?q=safe%20videos%20for%20kids&c=apps
- Candidate-name searches: same pattern with q=Kidnook, Kidpicks, Snugtube, Tubenest, Vidshelf, Tinytube, KidShelf, Cubby, Playnook, Vidnest, Shelfie, Pocketshelf, Cubbytv, Kidreel, Tinyshelf
- Package pages: play.google.com/store/apps/details?id=com.watchsafe.app, video.whitelist.parent, com.whitelistvideokids, vision.safe.kids, com.future.HappyKids, com.vidtube.mobile, com.kidstube.app, com.a3apps.kidstube, com.kidshelf.app, com.batwebs.tinytube1

Web and press:
- https://support.google.com/youtubekids/answer/6172308 (Approved content only)
- https://techcrunch.com/2018/09/13/youtube-kids-adds-a-whitelisting-parent-control-feature-plus-a-new-experience-for-tweens
- https://www.tomsguide.com/us/youtube-kids-approved-videos-parental-control,news-27072.html
- https://aap.org/en/patient-care/media-and-children/center-of-excellence-on-social-media-and-youth-mental-health/glossary-of-digital-media-platforms/youtube-kids-details-and-available-settings
- https://screenwiseapp.com/guides/how-to-setup-approved-channels-on-youtube-step-by-step-and-a-list-of-recommended-channels-based-on-kid-interests
- https://whitelist.video/compare/how-to-block-youtube-shorts-reddit (vendor, claims Reddit summary; direct fetch 404)
- https://propakistani.pk/2018/09/14/youtube-kids-now-lets-parents-control-what-content-their-children-can-view/ and Pakistan Shorts-limit mention via web search result summary
- https://apps.apple.com/app/id6758330908 (FamilyTube), https://apps.apple.com/app/id6758027372 (Kids Guardian), https://apps.apple.com/app/id6744391616 (Kids Videos Mode for YouTube), https://apps.apple.com/us/app/id6748365901 (YouApprove), https://apps.apple.com/app/id6744246412 (Visor), https://apps.apple.com/us/app/id6448315155 (Channel Lab), https://apps.apple.com/us/app/whitelistvideo-safe-youtube/id6757363448
- https://chromewebstore.google.com/detail/mapkkanjgaongckjkhklbhekefemookh (WhitelistVideo extension)

GitHub CLI queries: `gh search repos <name>` for each candidate; `gh search repos "youtube kids alternative" --sort stars` (returned oyekamal/kidnook-safe-youtube-for-kids as the only hit). iTunes search API for Kidnook, Kidpicks, Snugtube.

Not reached: reddit.com (blocked), Streamu, Kivvie, VidCove not individually checked.
