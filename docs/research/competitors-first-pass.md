# Kidnook: first-pass competitor research

**Started:** 2026-11-30. **Decision:** build this as a Taleemabad product. Final name chosen later: Kidnook.
**Idea:** parents add channel or video URLs; the child watches only that, in an app that replaces scrolling YouTube. Parent controls what the child consumes.
**Source note:** everything below comes from App Store / Play Store / directory listings (developer marketing). Nothing was tested hands-on.

## Competitors and what they provide

| App | Core model | Notable features | Price (listed) | Platform |
|---|---|---|---|---|
| WhitelistVideo | Block all, allow approved channels | Web parent dashboard, PIN on settings, playlists, Chrome extension, AI content analysis (paid). Shorts status conflicts between listings. | Free: 1 child, 10 channels. Paid from ~$6.99/mo | iOS, Chrome |
| Streamu | Channel whitelist | No recommendations, autoplay or endless scroll. 4 child profiles. Newer version adds channels by link. | Free + IAP | iOS |
| Kivvie | Channel whitelist | No Shorts, comments or recommendations. | Free (limited), ~$5/mo | iOS |
| Visor: Family Approved | Channel approval | Parent dashboard, daily/weekly watch activity, kids can search and request channels, blocks Shorts, ad-free, child joins with access code. | $1.99/mo or $14.99/yr | iOS |
| VidCove | Channel approval per child | Blocks Shorts, Strict Mode (per-video approval), watch history, weekly email digest, Plex streaming, AI analysis (paid). | Free: 1 child, 10 channels. $7.99/mo | iOS |
| WatchSafe | Approve videos, channels, playlists | Uses YouTube official player/API, search+preview+approve, time limits and schedules, extra profiles on higher tier. | $4.99 / $6.99 per mo (US App Store) | Android, iOS |
| FamilyTube | Parent-curated playlists | Every video chosen by parent, no ads or recommendations. | $3.99/mo, 14-day trial | iOS |
| Channel Lab | Curated channel viewer | No open search, filters Shorts and low-quality channels, chores feature. | $7.99/mo or $44.99/yr | iOS |
| CapiBrowser | Kid browser | Time limits per channel/site, gems for "educational" content, no ads. | Free | iOS |
| YouApprove | Block all, allow trusted | Free for 1 child, paid for more. | Free + paid | iOS |
| YouTube Kids | Official | "Approved content only" mode: parent picks videos/channels/collections per child, search off. | Free | Android, iOS |

Also seen, not examined: Safe Stream (pastes links and video IDs), TinyTuber (daily time limits, child lock), Tubely (curated playlists).

## Ideas worth taking (feature pool)

1. Default-deny whitelist: nothing plays unless approved.
2. Add by pasting a channel, playlist or video URL (Streamu, Safe Stream).
3. Per-child profiles, each with its own library; child joins with an access code (Visor).
4. Parent dashboard on the web and phone; PIN on settings (WhitelistVideo).
5. No recommendations, autoplay, endless scroll, comments or Shorts (Streamu, Kivvie).
6. Strict mode: approve each video, not just the channel (VidCove).
7. Kid can request a channel; parent approves (Visor).
8. Watch history, daily/weekly activity, weekly digest (Visor, VidCove).
9. Time limits and schedules (WatchSafe, TinyTuber, CapiBrowser).
10. Use YouTube's official player/API so it stays within terms (WatchSafe).
11. Reward loop for "educational" content (CapiBrowser).
12. Curated starter packs of vetted channels (Channel Lab, Tubely).
13. AI check of video content against parent rules (WhitelistVideo, VidCove paid tiers).
14. Free tier: 1 child, 10 channels is the common hook.

## Gaps nobody clearly covers (our opening)

- Android-first: only WatchSafe is clearly on Android; most are iOS-only.
- Urdu / Pakistan context: no Urdu UI or Urdu-language vetted channel packs seen.
- Taleemabad content: curated learning channels and Rumi lesson content inside the same app.
- Reel-style swipe feed built only from approved links: none found. Caution: it recreates the scroll habit; needs a deliberate end-of-feed.
- Offline downloads for low-connectivity homes (not seen).

## Open questions (at the time; see docs/PLAN.md for the current list)

- Name, target age range, and whether it ships inside the Rumi/Taleemabad brand.
- Platform: Android first? Which toolkit? The package name needs deciding with Taleemabad.
- YouTube terms: embedding via the official IFrame/API player is the safe route; downloading or re-streaming is not. Offline would need own or licensed content.
- Child-data rules: children's accounts and watch history are sensitive; collect the minimum.

## Sources
WhitelistVideo https://apps.apple.com/us/app/whitelistvideo-safe-youtube/id6757363448 ; https://www.capterra.com/p/10048454/Whitelist-Video/
Streamu https://apps.apple.com/app/id6743167638 · Kivvie https://alternativeto.net/software/kivvie/about/ · Visor https://apps.apple.com/app/id6744246412
VidCove https://apps.apple.com/us/app/id6759266666 · WatchSafe https://play.google.com/store/apps/details?id=com.watchsafe.app
FamilyTube https://apps.apple.com/app/id6758330908 · Channel Lab https://apps.apple.com/us/app/id6448315155
CapiBrowser https://apps.apple.com/app/id6746875190 · YouApprove https://apps.apple.com/us/app/id6748365901
YouTube Kids https://support.google.com/youtubekids/answer/6172307?hl=en-gb
