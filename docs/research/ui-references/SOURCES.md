# UI reference images: sources

Saved 2026-11-30. All files are JPEG store-listing screenshots, downloaded as data only (nothing was opened as code). They are **marketing composites** made by each publisher for the app store, not raw screen captures. Layout facts are real, but they show the best moments, not every screen. None of them shows a "video ended" screen.

Copyright stays with each publisher. These images are kept in the repo only as private research references. Do not ship them in the app or put them in a public release.

How they were fetched: the Apple App Store lookup API (`https://itunes.apple.com/lookup?id=<id>&country=gb`) for the screenshot URLs, and the Google Play listing page for PBS KIDS Video. Width was set to 600 px (900 px for PBS).

| App | Store page | Files |
|---|---|---|
| YouTube Kids | https://apps.apple.com/gb/app/youtube-kids/id936971630 | `youtube-kids-home-tabs.jpg`, `youtube-kids-video-grid-marketing.jpg`, `youtube-kids-parent-age-levels.jpg`, `youtube-kids-home-tablet.jpg` |
| Khan Academy Kids | https://apps.apple.com/gb/app/khan-academy-kids/id1378467217 | `khan-academy-kids-letter-game.jpg`, `khan-academy-kids-library-tabs.jpg`, `khan-academy-kids-content-grid.jpg`, `khan-academy-kids-letter-game-tablet.jpg` |
| PBS KIDS Video | https://play.google.com/store/apps/details?id=org.pbskids.video | `pbs-kids-video-home-player.jpg`, `pbs-kids-video-show-page.jpg`, `pbs-kids-video-tile-grid.jpg` |
| Lingokids | https://apps.apple.com/gb/app/lingokids-games-shows/id1002043426 | `lingokids-toothbrush-activity.jpg`, `lingokids-world-scene.jpg`, `lingokids-promo-collection.jpg`, `lingokids-toothbrush-tablet.jpg` |
| Duolingo ABC (Learn to Read) | https://apps.apple.com/gb/app/learn-to-read-duolingo-abc/id1440502568 | `duolingo-abc-home-town.jpg`, `duolingo-abc-proof-marketing.jpg`, `duolingo-abc-letter-tracing.jpg`, `duolingo-abc-home-town-wide.jpg` |
| Sago Mini World | https://apps.apple.com/gb/app/sago-mini-world-kids-games/id874425722 | `sago-mini-world-home-scene.jpg`, `sago-mini-world-kitchen-scene.jpg`, `sago-mini-world-offline-scenes.jpg`, `sago-mini-world-home-scene-wide.jpg` |
| BBC iPlayer (adult app, used as a counter-example; CBeebies content lives inside it) | https://apps.apple.com/gb/app/bbc-iplayer/id416580485 | `bbc-iplayer-home.jpg`, `bbc-iplayer-popular-grid.jpg`, `bbc-iplayer-player.jpg`, `bbc-iplayer-home-tablet.jpg` |
| CBeebies Playtime Island (BBC kids games) | https://apps.apple.com/gb/app/cbeebies-playtime-island/id1140156471 | `cbeebies-playtime-island-games-hub.jpg`, `cbeebies-playtime-island-teletubbies.jpg`, `cbeebies-playtime-island-collection.jpg`, `cbeebies-playtime-island-games-hub-wide.jpg` |

Gaps, said plainly:
- There is no dedicated "BBC iPlayer Kids" or "CBeebies iPlayer" app in the UK App Store search (only BBC iPlayer, CBeebies Playtime Island, CBeebies Learn, CBeebies Get Creative). The BBC iPlayer images are the adult app. The CBeebies images are a games app, not a video app.
- The Play Store listings for Lingokids, Sago Mini and the CBeebies apps could not be found by package name, so Apple listing images were used instead.
- YouTube Kids images look like an older version of the app (about 2019 styling).
- Descriptions of what each image shows are in section 1 of `../kids-ui-research.md`.
