# Kids UI research: a parent-approved video app (Taleemabad, open source, Android)

Written 2026-11-30. Plain English. Every claim that comes from a source has a link. Claims that are my own design judgement are marked **(judgement)**.

**The app in one line:** a child sees only the videos and channels a parent approved. No feed, no Shorts, no recommendations. Children are about 3 to 12, many cannot read yet, some families read Urdu (right to left), devices are low-end phones and 7 to 10 inch tablets.

---

## 0. The short answer

- **Chosen direction: "Nook's Shelf".** Big picture tiles for each approved channel, shown in short pages (no endless scroll). Nook the parrot is the guide. Every video ends on an "All done" card with three choices. Nothing plays next on its own.
- **Colour roles:** Blue `#3860C1` is the floor of the child screen. White cards carry the pictures. Green `#17C65D` is the one "go" button (with a dark label, not white). Yellow `#EFAF22` is stars and the second button. Pale Turquoise `#AEE7F4` is soft panels. Purple and orange are art only. Blue dark `#1A4395` is the night floor. Ink `#151719` is for text only.
- **Two brand clashes found:** white text on green fails contrast (2.26:1), and yellow on blue just misses the 3:1 line (2.9976:1). Both are solved below with dark labels and white rims. Details in section 5.
- **Parent side** is a different room: white, quiet, standard controls, behind an adult gate.

---

## 1. Real references (images saved)

Folder: `docs/research/ui-references/` (31 files plus `SOURCES.md`). Important limit: these are app-store marketing images, not raw captures. They show good layouts but never a "video ended" screen. I looked at every image (as contact sheets per app). Here is what they actually show.

### YouTube Kids (4 files)
- `youtube-kids-home-tabs.jpg`, `youtube-kids-home-tablet.jpg`: a row of five line-icon tabs at the top (heart "recommended", shows, music, bulb "learning", signpost "explore"), a round avatar on the left and a round red search button on the right. Under them a row of 16:9 photo thumbnails, about a third of the screen wide each. Each card has a two-line title in small text and a three-dot menu. Red floor with a confetti pattern, white cards, a small lock icon bottom right. Lots of photographic thumbnails, medium amount of text.
- `youtube-kids-parent-age-levels.jpg`: parent setup screen with four white cards: "Approve content yourself", "Preschool, ages 4 and under", "Younger, ages 5 to 8", "Older, ages 9 to 12". Each has a cute teal character.
- `youtube-kids-video-grid-marketing.jpg`: a tilted mosaic of thumbnails, each a different style.
- Takeaway: the age bands (4, 5 to 8, 9 to 12) match the research bands. The home is a recommendation feed, which is exactly what we must not copy. Titles are small. Tabs are line icons, not 3D.

### Khan Academy Kids (4 files)
- `khan-academy-kids-letter-game.jpg`, `...-tablet.jpg`: flat vector animals (fox, bear, elephant, bird) with round bodies on a green hill. A big white-rounded headline on a dark navy panel. In-game: three big white letter cards and a small round grey home button top-left.
- `khan-academy-kids-library-tabs.jpg`: a "Library" screen with four round tab buttons (Books, Videos, Create, Offline), icon first and a small label under it. Below, a row of five letter chips, then book covers in a 3-column grid with rounded corners.
- `khan-academy-kids-content-grid.jpg`: a 3-column grid of square rounded tiles, each full-bleed illustration with almost no text. Banner reads "No ads or paywalls".
- Takeaway: very little text, one illustrated world, icon first, labels second. Colour panels change per message (navy, teal, orange).

### PBS KIDS Video (3 files)
- `pbs-kids-video-home-player.jpg`: round PBS KIDS logo top-left and three small rounded-square buttons top-right (download, settings, cast). One big hero still of a show, with a yellow caption band holding the show and episode names. Below it, a strip of episode stills.
- `pbs-kids-video-show-page.jpg`: show logo on top, one big hero, then an "Episodes" heading over a teal backdrop.
- `pbs-kids-video-tile-grid.jpg`: a mosaic of show stills in rounded tiles with a white border, mixed sizes, no text on the tiles. Green and orange backgrounds.
- Takeaway: the tile is the character, not a title. One hero and one row, not a feed. The top-right buttons look small (about 40 dp); copy the idea, not the size. The Radesky study below found PBS KIDS apps had no manipulative features other than autoplay.

### Lingokids (4 files)
- `lingokids-toothbrush-activity.jpg`, `...-tablet.jpg`: a giant panda fills the screen. A pink pill title "Toothbrush" at the top. A tray of five round tool icons in a purple capsule at the bottom. Soap bubbles as decoration.
- `lingokids-world-scene.jpg`: a dark teal forest with a cartoon character and glowing purple bags that sparkle (the tap targets are objects in the scene, not buttons).
- `lingokids-promo-collection.jpg`: a purple card of licensed characters. This is a promo, and shows how a kids app mixes in ads for its own content.
- Takeaway: one huge thing to touch, objects as buttons, and a bottom tray. The bottom tray conflicts with the Sesame advice about wrists resting on the bottom edge (see section 2).

### Duolingo ABC (4 files)
- `duolingo-abc-home-town.jpg`, `...-wide.jpg`: a bright 2.5D "town" built from one tall pencil-shaped tower and a small house, with a green owl flying a blimp. Headline in a rounded band at the top of each panel (blue, red, purple).
- `duolingo-abc-letter-tracing.jpg`: a lesson with a thin green progress bar and an X at the top, the name "Noah" and a huge letter "h" to trace, a bear pointing. Lots of empty white space.
- `duolingo-abc-proof-marketing.jpg`: a big white circle with "28% in 9 weeks".
- Takeaway: clear single task per screen, huge letters, calm white space. The progress bar and streak habits belong to a learning app and should not be copied into a video app.

### Sago Mini World (4 files)
- `sago-mini-world-home-scene.jpg`, `...-wide.jpg`, `...-kitchen-scene.jpg`, `...-offline-scenes.jpg`: full-bleed pastel scenes (cream, pink, mint). Round soft characters. A rounded label banner at the top left in orange, pink or green with white bold rounded text. A tiny home icon top-left and a tiny face icon top-right (the parent area), each about 32 dp.
- Takeaway: the best "cute and round" reference. Almost no text. The parent entry is small and hidden on purpose. Copy the feel, not the tiny sizes.

### BBC iPlayer, adult app, used as a counter-example (4 files)
- `bbc-iplayer-home.jpg`, `...-home-tablet.jpg`: near-black screen, pink BBC logo, a full-width hero picture, a white "Watch now" button, a "+ Watchlist" link, then a "New and Trending" row. Bottom bar with four items (Home, Watchlist, Downloads, Explore).
- `bbc-iplayer-popular-grid.jpg`: a two-column grid of posters with small (about 12 px) titles.
- `bbc-iplayer-player.jpg`: a player with a pause button, a pink progress bar and a 10-second skip.
- Takeaway: this is how a feed looks (rows that never end, "popular today"). Useful only for player basics. Not a kids pattern.

### CBeebies Playtime Island (4 files)
- `cbeebies-playtime-island-games-hub.jpg`, `...-wide.jpg`, `...-teletubbies.jpg`, `...-collection.jpg`: a green Christmas frame, one huge character (Hey Duggee) at nearly full height, white paper-like title banners with blue rounded text, a round red "New!" badge, small arrows at the screen edges to flip pages.
- Takeaway: arrows to flip pages instead of scrolling (a paging pattern we want). The "New!" badge is a lure; use sparingly. This is a games app, not a video app.

### What the references agree on
1. One big idea per screen, little text. (Khan, Sago, Lingokids, Duolingo)
2. Characters carry the brand and the feelings. (all of them)
3. Soft, round shapes and saturated colour. (all of them)
4. Labels come second to pictures. (Khan library tabs: icon above label)
5. The parent area is small and tucked away. (Sago face icon, YouTube lock)

### Where they are weak (we should beat them)
- Small controls (PBS top-right buttons, Sago corner icons, YouTube three-dot menu and titles).
- YouTube Kids and BBC iPlayer are feeds. Lingokids puts promo cards in the product.
- Bottom trays and bottom bars (Lingokids, BBC) sit where small hands rest.
- No reference shows a calm ending after a video.

---

## 2. Evidence-based guidance

### 2.1 Touch, gestures, scrolling (Nielsen Norman Group)
Source: https://www.nngroup.com/articles/children-ux-physical-development/ (fetched and read).
- Use "at least 2cm x 2cm touch targets for young children", four times the adult 1cm guideline. A 5 mm close button was too small for 7-year-olds; they missed it and landed in the app store.
- Age bands in the article: under 5 (limited gross motor skill, very limited fine motor), 6 to 8 (gross partly developed, fine limited), 9 to 12 (gross and fine well developed, coordination partly developed). Around 11 children use the same physical interactions as adults.
- Tapping and swiping work on touchscreens for all ages, including 3-year-olds (vertical and horizontal swipes worked in the Nick Jr. app).
- Dragging works on touchscreens only with big targets and drops are hard to place; let children tap instead of drag. Scrolling and dragging with a mouse or trackpad is hard for under-9s.
- Two-handed and fast reactive actions frustrate under-5s.
- Accidental taps on ads sent children out of the app.
- The article says nothing about the bottom edge of the screen.

Source: https://www.nngroup.com/articles/kids-cognition/ (fetched and read). Test groups were 3 to 5, 6 to 8 and 9 to 11.
- Under 6 miss subtle character reactions. Use exaggerated faces or spoken cues.
- Animated visual instructions work for pre-readers. Real-world metaphors help (drag a noodle bag to a pot).
- Children learn "redo/undo" style buttons slowly. Do not use abstract controls.
- 6 to 8 take instructions literally. Say "tap the button" and not "use a mouse".
- Audio-only explanations are fragile (audio may be blocked or muted).
- Working memory is smaller than an adult's: keep what they must remember small.
- Honest limit: this article gave no band-by-band rule for amount of text or reading level. The "minimal text for 3 to 5" advice I use below comes from the general pattern across the references and secondary summaries of NN/g, so treat it as **(judgement, supported by references)**.

### 2.2 Preschool tablet practice (Sesame Workshop)
Source: Sesame Workshop, "Best Practices: Designing Touch Tablet Experiences for Preschoolers" (2012), read through the summary at https://licensinginternational.org/news/sesame-workshop-shares-tips-for-creating-touch-screen-content-for-preschoolers and the Cooney Center repost https://joanganzcooneycenter.org/?p=19607. I could not open the full paper, so these points are from the summary.
- Tapping is one of the most intuitive actions for preschoolers. Pinching and flicking are often hard.
- Preschoolers hold tablets in landscape.
- Preschoolers rest their wrists on the bottom edge, so hotspots and icons there cause accidental taps. Keep them off the bottom edge.
- Give spoken dialogue and visual cues to children who cannot read.
- Design for parents and caregivers too (parent tips, ways to turn off distracting hotspots).

### 2.3 Google and Android
- Touch targets: Google's Android accessibility help says controls should be at least 48 dp wide and tall. Source: https://support.google.com/accessibility/android/answer/7101858 (seen in search results; Material density guidance also gives 48 x 48 dp with 8 dp between targets: https://material.io/design/layout/applying-density.html). I could not load the Material 3 pages themselves.
- Right to left: Android docs (fetched and read) say to use an RTL layout for RTL locales, set `android:supportsRtl="true"`, replace `left`/`right` with `start`/`end`, mirror simple drawables with `autoMirrored`, wrap inserted text with `BidiFormatter.unicodeWrap`, and test with "Force RTL layout direction". Urdu is named as an RTL language. Source: https://developer.android.com/training/basics/supporting-devices/languages. The doc points to Material's bidirectionality guide for what should and should not mirror: https://m2.material.io/design/usability/bidirectionality.html (not re-read by me).
- Google Play Families policy (fetched and read), https://support.google.com/googleplay/android-developer/answer/9893335: ads shown to children must use certified SDKs, be clearly marked, closable and must not cause accidental clicks; no "shocking or emotionally manipulative tactics" to push ads or purchases; apps may not just wrap a website without the site owner's permission (matters if we play web video: check the player and terms); declare the target audience correctly. Our app has no ads, so most of this is met by design.

### 2.4 WCAG contrast and size (W3C)
- 1.4.3: text needs 4.5:1; large text (18 pt or 14 pt bold, about 24 px or 18.5 px) needs 3:1; the numbers are strict, 4.499 fails. https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html
- 1.4.11: parts of controls needed to see them and their state, and meaningful graphics, need 3:1 against neighbouring colours. https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html
- 2.5.8 (AA): pointer targets at least 24 x 24 CSS px, with spacing exceptions. 2.5.5 uses 44 x 44. https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html. These are the adult floor; children need more (2.1).

### 2.5 Dark patterns and calm design
- Radesky et al., JAMA Network Open 2022, https://pmc.ncbi.nlm.nih.gov/articles/PMC9206186/ (fetched and read). 133 apps used by 160 children aged 3 to 5. Nearly all children (98.8%) used at least one app with a manipulative feature; only about 20% of apps had none. Categories: character pressure or shaming (about 25% of apps to prolong play), fabricated time pressure (about 17%), navigation constraints, meaning blocked or hard-to-find exits (about 46%), and lures such as sparkles and pulsing buttons at decision points (about 45%). Roadblock ads were in 22% of apps. Free apps had more of these than paid. PBS KIDS apps had none beyond autoplay. The authors' direction (my reading of their findings): visible exits, no fake urgency, no guilt from characters, careful with daily rewards, no ads that block leaving.
- Autoplay: Hiniker et al., "Coco's Videos", CHI 2018, https://faculty.washington.edu/alexisr/CocosVideos.pdf (I read the University of Washington write-up, https://ischool.uw.edu/news/2018/05/apps-children-should-emphasize-parent-and-child-choice-researchers-say, not the full paper). Preschoolers were "overwhelmingly tempted" to keep watching when the next video started on its own; parents found autoplay frustrating; the team says design can undermine or foster a child's autonomy. The write-up does not report results for the stopping-cue and one-video versions, so I use their direction (end points help) but not any number.
- UK Children's Code, standard 13 on nudge techniques: https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/childrens-information/childrens-code-guidance-and-resources/age-appropriate-design-a-code-of-practice-for-online-services/13-nudge-techniques/. The page returned 403 to my fetch, so this comes from search excerpts of the page: do not use nudges to push children toward more data or weaker privacy, nudge toward wellbeing behaviours such as taking breaks, and offer tools such as pause and save. The claim that the Code means autoplay should be off by default is from Wikipedia only and I did not verify it.

### 2.6 What "calm, non-addictive" means in screens (design rules from the evidence)
1. **Finite lists.** Every list has a visible last item. No "load more". No refresh that changes content.
2. **A real ending.** When a video ends it stops. A card says "All done". No countdown to the next video.
3. **No recommendations.** Only parent-approved items, in a stable order.
4. **No lures.** No pulsing buttons, no sparkles at decision points, no "come back tomorrow", no streaks, no "you will lose it".
5. **No guilt.** Nook never begs or sulks. He waves goodbye.
6. **Clear exits.** Home and Rest are always there, as big as Play.
7. **Time limits that end with kindness.** A rest screen the child cannot close, a gentle sound, a parent PIN to extend.
8. **Parent control of "newness".** A new approved video can wear a small star for three days. It never pulses.

---

## 3. Brand rules used (read from the Taleemabad brand skill)

Files read: the Taleemabad brand document (internal), `reference/color-tokens.md`, `reference/typography.md`, `reference/mascot-and-iconography.md`.
- Primary: Blue `#3860C1` (anchor), Green `#17C65D` (solution), Yellow `#EFAF22` (initiator). Order: yellow starts, blue anchors, green resolves.
- Secondary: Pale Turquoise `#AEE7F4`, Purple `#A84BD1`, Orange `#F67000`, never more than 40% of a design.
- Approved shades: Blue `#A7C2FB #68AAF9 #3F93E8 #1A4395`; Green `#B8F4C9 #58EC89 #0FDE5C #0F9069`; Yellow `#FFE01D #FFCB04 #EFD69C #F6961F`; Purple `#C786F2 #D0A2F4 #B25CE0 #733096`; Turquoise `#BAFCFA #88E3F2 #71BFCC #63AEBA`; Orange `#F79857 #F97C1E #F2C3B7`. "Do not invent new ones."
- Ink `#151719`: body text only, never a background. White is the other neutral. Red `#E94E5A`: errors only.
- Text rules: coloured text for headings only; never white on yellow or any light colour; check in grayscale.
- Fonts: Fredoka (headings, max weight 700), Poppins (body), Baloo Bhaijaan 2 (Urdu headlines, weights up to 800), Noto Nastaliq Urdu (Urdu body, needs line-height about 2, word-spacing 0.15em, letter-spacing 0). All are Google Fonts.
- Mascot: Nook, a round green parrot with big eyes (in the asset he also wears round glasses, a tie and orange shoes). Props and speech bubbles are his tools. The icon style is 3D with soft edges and soft tones. The star is 3D gold. Buttons copy the nuqta shape (the asset `assets/cta/cta-green.png` is a soft, elongated, pointed-ended hexagon, never a plain pill or sharp box). Container colour changes with the background: green on blue, blue on yellow, blue on green.
- UX writing: sentence case in product UI, British spelling, no end punctuation on buttons and headings, icon-only buttons at least 48 x 48.

Brand points that need a decision from the brand owner:
1. The deck says white text is fine on core green. It is not: 2.26:1. I use ink labels on green. The brand's own grayscale test agrees.
2. The brand rule "no icons in buttons" cannot hold for pre-readers. Child buttons use a big icon with an optional word. Parent buttons follow the brand rule.
3. Ink is "never a background", so the night theme uses Blue dark `#1A4395`, an approved shade, instead of near-black.
4. Mixed Urdu: the brand sets Nastaliq for body. For short child labels I recommend Baloo Bhaijaan 2, which the brand already uses for Urdu headlines, because Nastaliq needs very tall lines and is hard for beginners. Nastaliq stays for parent paragraphs.
5. Brown: none of these palettes or characters use brown. Nook's shoes are orange. No brown is introduced.

---

## 4. Contrast table (calculated, WCAG formula)

I computed each ratio from the sRGB values. "Text" needs 4.5:1 (3:1 for large text). "UI part" is a button edge, ring or icon that must show against its neighbour: 3:1.

### Pairs I recommend (all pass)
| Foreground on background | Ratio | Passes | Use |
|---|---|---|---|
| White `#FFFFFF` on Blue `#3860C1` | 5.82 | text 4.5 | child title and labels on the blue floor |
| Ink `#151719` on White | 17.97 | text 4.5 | all body text on cards |
| Ink on Green `#17C65D` | 7.94 | text 4.5 | label on the main button |
| Ink on Yellow `#EFAF22` | 9.26 | text 4.5 | label on the second button |
| Ink on Pale Turquoise `#AEE7F4` | 13.30 | text 4.5 | text on soft panels |
| Ink on Blue light `#A7C2FB` | 10.06 | text 4.5 | chips on parent screens |
| Ink on Green light `#B8F4C9` | 14.40 | text 4.5 | success banner (parent) |
| Blue `#3860C1` on White | 5.82 | text 4.5 | parent headings and links |
| Blue dark `#1A4395` on White | 9.21 | text 4.5 | child card headings, parent title |
| Blue dark on Pale Turquoise | 6.81 | text 4.5 | heading on soft panel |
| White on Blue dark | 9.21 | text 4.5 | night text |
| Pale Turquoise on Blue dark | 6.81 | text 4.5 | night secondary text |
| Blue light `#A7C2FB` on Blue dark | 5.15 | text 4.5 | night tile rim and links |
| Yellow on Blue dark | 4.75 | text 4.5 | night yellow fill edge and large star |
| Green on Blue dark | 4.07 | UI 3 only | night green fill edge (never green text) |
| White on Blue light | n/a | do not use | (about 1.7) |

### Pairs that pass only 3:1 (UI parts, large text)
| Pair | Ratio | Use |
|---|---|---|
| White on Purple `#A84BD1` | 4.57 | passes 4.5 narrowly, chip label |
| Ink on Purple | 3.93 | large text and icons only |
| Blue `#3860C1` on Blue light `#A7C2FB` | 3.25 | day tile rim on light surfaces |
| White on Green dark `#0F9069` | 4.03 | large text or UI only |
| Orange `#F67000` on Blue dark | 3.17 | UI part only |
| Ink on Red `#E94E5A` | 4.88 | error label passes 4.5 (red text on white is 3.68, fails 4.5) |

### Pairs that FAIL, never use for text or for an edge that carries meaning
| Pair | Ratio |
|---|---|
| White on Green `#17C65D` | 2.26 (brand deck clash) |
| White on Yellow `#EFAF22` | 1.94 |
| White on Orange `#F67000` | 2.90 |
| Yellow `#EFAF22` on Blue `#3860C1` | 2.9976 (misses 3:1 by a hair) |
| Green on Blue `#3860C1` | 2.57 |
| Green on White | 2.26 |
| Yellow on White | 1.94 |
| Orange on Blue | 2.00 |
| Purple on Blue | 1.27 |
| Green on Pale Turquoise | 1.68 |
| Blue on Blue dark | 1.58 |

**Rule that follows (judgement from these numbers):** a green or yellow shape never relies on its own edge against the floor. On the blue day floor it gets a 3 dp white rim (white on blue is 5.82). On white surfaces it gets a 2 dp Blue dark rim (9.21). On the night floor no rim is needed (green 4.07, yellow 4.75). Green and yellow are never used as text colour. State is never shown by colour alone: selected = thicker rim plus a check star.

---

## 5. Three directions for the child side

All three: no feed, no Shorts, no recommendations, no search box for children, no ads, no autoplay, adult gate to leave. All three have the same end-of-video card (section 8) with small differences.

### Direction A: "Treehouse"
- **Idea:** the home is one illustrated room in Nook's treehouse. Each approved channel is an object (a round window, a lamp, a bookshelf) the child taps.
- **Home layout:** full-screen scene, landscape first, with 3 to 6 object-buttons, each at least 120 dp. Nook in a corner, waving.
- **Navigation:** tap an object, a channel "shelf" opens as a short row of 3 to 6 big thumbnails. Back is a big round arrow top-start. Home is a house icon top-start.
- **Brand colours:** the scene is Blue and Pale Turquoise with Yellow lamps and Green leaves. Purple and orange sit in props.
- **End of video:** Nook appears at the window, "All done", three round buttons.
- **Scroll habit:** none, because there is nothing to scroll; objects are fixed.
- **Ages 3 to 5:** best. Objects are easy to understand (Sago Mini, Lingokids world scene), almost no reading, big targets.
- **Ages 6 to 12:** weaker. It can feel babyish. Hard to find a video among many channels. Does not hold more than about 8 channels without extra "rooms".
- **Cost:** a lot of art per room. Hard on low-end devices if the scenes are big layered images. Hard to mirror for RTL because the art has a direction.

### Direction B: "Nook's Shelf" (chosen)
- **Idea:** a clean shelf of big picture tiles, one tile per approved channel, shown in short pages. Nook hosts. It is the PBS KIDS tile-grid idea made finite and calm.
- **Home layout:** blue floor, white rounded cards. Phone: 2 columns by up to 3 rows (6 tiles) per page. 7 inch tablet: 3 by 2. 10 inch tablet: 4 by 2 (8 per page). Each card has a channel picture (a face or a character), and a short name under it (2 lines at most). A play-style picture comes first, the name second (Khan library pattern). Page dots under the grid show how many pages exist. Landscape and portrait both work.
- **Navigation:** home (channels) to channel page (a shelf of video cards, 6 per page, same grid) to player. The back button is a big round arrow at the top-start. Paging is a horizontal swipe or two large arrow buttons at the sides, in the middle of the screen height (never along the bottom). No vertical scroll on any child screen. No bottom bar.
- **Brand colours:** Blue floor (anchor), white cards, Green main button, Yellow stars and second button, Pale Turquoise for the "All done" panel, Blue dark for card headings. Purple and orange only in character art and category chips, well under 40%.
- **End of video:** the video freezes on its last frame, a Pale Turquoise card slides up, Nook waves, "All done". Three big buttons: Again, Pick another, Rest.
- **Scroll habit:** pages are finite and countable, the order never changes, no vertical scroll, no "load more", no related videos.
- **Ages 3 to 5:** good, with the "Little" layout (2 big tiles per row, picture only, a tap on a tile name plays a voice label).
- **Ages 6 to 12:** good. Familiar from YouTube Kids and PBS KIDS. Faster to scan, supports many channels, and the "Big" layout can show smaller tiles with 2-line names.
- **Cost:** low. Standard grid and pager. Works well on low-end devices because tiles are static images. Mirrors cleanly for RTL.

### Direction C: "Today Path"
- **Idea:** the parent picks 3 to 5 videos for today. The child sees them as stepping stones on a short path. Finish the path, the day's viewing is done.
- **Home layout:** one short winding path with 3 to 5 big round stones, each with a thumbnail. Nook stands on the next stone.
- **Navigation:** tap the next stone to play. Done stones show a gold star. A small "More" door opens the channel shelf for older children if the parent allows.
- **Brand colours:** Blue sky, Green path, Yellow stars, Nook on top.
- **End of video:** Nook hops to the next stone and says "Great", then the path shows the next stone and a "Rest" button. After the last stone, a "Day complete" scene and the app rests.
- **Scroll habit:** the strongest of the three. There is almost nothing to browse.
- **Ages 3 to 5:** very good, one choice at a time, strong natural end.
- **Ages 6 to 12:** weak. Feels controlled; older children want to choose. It also copies the progress-bar and streak feel of learning apps (Duolingo ABC), which this app wants to avoid. It puts a daily curation job on the parent, who may not do it.

### Summary table
| | A Treehouse | B Shelf | C Today Path |
|---|---|---|---|
| Ages 3 to 5 | Best | Good | Very good |
| Ages 6 to 12 | Weak | Good | Weak |
| Many channels | Poor | Good | Poor (needs More door) |
| Anti-scroll | Strong | Strong with pages and end card | Strongest |
| Art cost | High | Low | Medium |
| Low-end devices | Risky | Safe | Safe |
| RTL | Hard | Easy | Medium |
| Parent effort | Low | Low | High |

---

## 6. The pick: "Nook's Shelf"

Why, against the references:
- **PBS KIDS Video and Khan Academy Kids** show that tile grids with the character or picture first and almost no text work for this age range. Shelf uses exactly this.
- **YouTube Kids** shows the age bands (4, 5 to 8, 9 to 12) and a grid that parents already know. Shelf keeps the grid and drops the recommendation row, the tabs and the three-dot menus.
- **Sago Mini** shows how cute and round a calm screen can be, and keeps the parent door small. Shelf copies the feel (soft shapes, a label banner, a hidden parent door) but makes the door big enough to hit (48 dp) for adults.
- **CBeebies Playtime Island** shows page arrows instead of scrolling. Shelf pages the same way.
- **BBC iPlayer** is the shape to avoid: endless rows, popular today, small titles, a bottom bar.

Why, against the research:
- NN/g: big targets, swipe and tap are safe for all ages, scrolling and drag are the hard gestures. Shelf uses tap and swipe only, with 2 cm targets for the young.
- Sesame: keep important controls off the bottom edge and design for landscape. Shelf has no bottom bar and puts arrows mid-height.
- Radesky: exits must be visible, no urgency, no character pressure. Shelf has Home and Rest as big as Play, and Nook never pleads.
- Hiniker and the ICO: the end of a video should be a real stop. Shelf has an "All done" card and no autoplay.
- Practical: it holds many channels, mirrors for Urdu, runs on low-end phones, and can be built as a normal grid and pager.

What we borrow from the other two: Nook in the corner as a friendly guide (A), and the strong natural stop at the end of a video, plus a "Rest" option (C).

Trade-off to accept: a grid is less magical than a treehouse for a three-year-old. We reduce this with the "Little" layout (picture only, big tiles, voice labels), set by the parent when they add a child's age.

---

## 7. Screens in detail

### 7.1 Child home (channels)
- Blue floor (Day) or Blue dark floor (Night).
- Top bar: a Nook avatar (decor, not a button) at the start, the word "Hello" is not needed. A small moon button at the end only if the parent allows manual night. Parent door: a lock icon at the end, 56 dp hit area, needs a 3-second press (see 9).
- Grid of channel cards, white, radius 28 dp. Picture first, name second.
- Page dots (finite). Arrows left and right (mirrored in RTL) at mid-height, 72 dp.
- No bottom bar. No tabs. No search for the child.
- Empty state: Nook with a speech bubble "Ask a grown-up to add videos" (voice and text, plus an icon of an adult).

### 7.2 Channel page
- Same grid, 6 per page. Video cards show a picture, a short title (2 lines), and the length as a plain number with a clock icon. No view counts, no dates, no "like".
- The last page shows an end tile: Nook and "That's all", with a big Home button. There is nothing under it.
- A small gold star on newly approved items for 3 days, never animated.

### 7.3 Player
- Full screen, landscape preferred. Controls appear on tap and hide after 4 seconds.
- Big controls: Play and Pause (center, 96 dp for Little, 72 dp for Big), Back to shelf (top-start, 72 dp), a thin progress bar (non-seekable for Little, seekable for Big with a 56 dp thumb).
- No skip-ahead, no speed menu, no captions menu for Little. Captions on or off is a parent setting.
- No next-up, no related, no comments, no share.
- Keep the controls off the bottom edge: play and pause sit in the middle; the progress bar at the bottom is display-only and not a tap zone for Little.
- Playback controls (the triangle, the seek bar) do not mirror in RTL; the layout around them does (judgement; the Material bidirectionality guide covers this and I did not re-read it).

### 7.3 After the video: the "All done" card (see section 8)

### 7.4 Rest screen (time limit reached)
- Blue dark floor, a yellow moon and sleepy Nook. Text: "Time to rest". One chime, no countdown, no "one more".
- The child cannot dismiss it. A parent can extend with the gate.

---

## 8. What happens when a video ends

1. The video stops on its last frame. Nothing starts on its own. Autoplay does not exist, even as a setting for children.
2. After 0.5 seconds a Pale Turquoise card slides up from the middle of the screen (200 ms, ease out; no slide if reduce-motion is on). Nook on the card waves once and says "All done" (recorded voice in English and Urdu, plus the text).
3. Three round buttons, 112 dp for Little, 96 dp for Big, icon first, label under, equal size and equal weight:
   - **Again** (circular arrow, Green fill, ink icon)
   - **Pick another** (grid icon, Yellow fill, ink icon)
   - **Rest** (moon icon, Blue fill with a white rim, white icon; this closes the app to a quiet screen)
4. No timer on the card. If the child does nothing for 60 seconds the screen dims to the Rest screen. It does not start anything.
5. Series option for parents (off by default): "play in order" shows one extra button, "Next episode", also on the card, never started by itself.
6. A parent can limit "Again" to a number of plays per session (default: no limit).

How this avoids the scroll habit (all of the above plus):
- Finite pages, page dots, a visible last tile.
- Stable order; no refreshing; no "for you".
- No vertical scrolling on any child screen.
- No lures: no pulsing, no sparkle at decision points, no "come back tomorrow", no streaks, no guilt from Nook.
- A daily time limit that ends in the Rest screen.

---

## 9. Parent side and how it is visibly separate

Parents are adults who want to finish a task quickly. The parent area is quiet and standard.

**What it contains (tasks first):** Add a channel or video (paste a link or share from another app, then approve), Approved list with remove, Time limit and bedtime, Child profile (age band, language), Safety (adult gate PIN, captions), Activity (what was watched, plain list), About and open source.

**Look:**
- White floor, Ink text, Blue headings and links, standard Material 3 controls, Poppins body, Fredoka only for the screen title.
- Primary button: Blue fill, white label (5.82). Secondary: Pale Turquoise fill, ink label (13.30).
- Nook is small (a 48 dp avatar in the title bar) or absent. No 3D icons here; use standard line icons.
- Dense enough to scan: 16 sp body, 48 dp targets, 16 dp gaps.
- Error colour `#E94E5A` appears here, with an icon and an ink message, never red text on white.

**How the two modes are visibly separate (all of these at once, so an adult always knows where they are):**
1. Different floor: child = saturated Blue (or Blue dark at night); parent = white.
2. Different top bar: child = no bar, only a round back and home; parent = a solid white app bar with the title "Parent area" and a padlock icon.
3. Different type and shapes: child = Fredoka, round 28 dp cards, nuqta buttons; parent = Poppins, 12 to 16 dp corners, standard buttons.
4. Different system bars: the child screen is full-screen immersive; the parent screen shows the status bar in white.
5. A one-way door: the child can only reach the parent area by pressing and holding the lock for 3 seconds and then passing an adult check (device PIN or biometric if set, otherwise a 4-digit PIN chosen by the parent; not a "read this word" quiz, because the child may read and many cannot). Leaving the parent area is one tap on "Back to child mode" (a green button at the top).
6. Different sound: child = soft chimes and voice; parent = silent.

Open-source note: the gate and the lock-task behaviour (stopping a child from leaving through Android's system buttons) need testing on real low-end devices; I have not verified how Android screen pinning behaves across versions.

---

## 10. Language and low-end devices

**Urdu (RTL):**
- Turn on RTL (`android:supportsRtl="true"`), use `start` and `end` everywhere, and test with "Force RTL layout direction" (Android docs, section 2.3).
- Mirror: grid order, pager direction (forward swipes right to left), back arrows, page dots. Do not mirror: media controls, the Nook artwork, numbers and clocks.
- Child labels: Baloo Bhaijaan 2 (SemiBold) at 22 sp or more. Parent paragraphs: Noto Nastaliq Urdu at 18 sp or more with line-height 2, word-spacing 0.15em, letter-spacing 0 (brand rule). Nastaliq lines are tall, so a tile's name area must be at least 64 dp high, and a name never truncates; it wraps to 2 lines, then the parent is warned in the parent area that the name is too long.
- Wrap numbers and Latin names with `BidiFormatter.unicodeWrap` (Android docs).
- Every channel name has a recorded or generated voice label, because many children cannot read in either language.

**Low-end phones and 7 to 10 inch tablets:**
- Tiles are pre-sized WebP, not full-size photos. Nook and the 3D icons are pre-rendered images at 2 sizes, not live 3D. Fonts: ship only the weights used (Fredoka 500 and 700, Poppins 400 and 600, Baloo Bhaijaan 2 600, Nastaliq 400).
- Animation: move and fade only; no blur, no shadows that animate; no more than 3 moving things at once; no video previews on tiles.
- Layout: the tile count per page comes from the screen width in dp, not from the device type; the target sizes stay the same in dp on every device.
- Test sizes: 360 x 640, 412 x 915, 600 x 960 (7 inch), 800 x 1280 (10 inch), landscape and portrait.

---

## 11. Tokens

All colours come from the Taleemabad palette or its approved shades. No new colours were invented. `#FFFFFF` and `#151719` are the brand neutrals.

### 11.1 Colour roles, light ("Day") and night

| Role | Child Day | Child Night | Parent Day | Parent Night |
|---|---|---|---|---|
| Floor (page) | Blue `#3860C1` | Blue dark `#1A4395` | White `#FFFFFF` | Blue dark `#1A4395` |
| Card / surface | White `#FFFFFF` | Blue `#3860C1` card with white text (5.82); thumbnails dimmed to 85% | White with 1 dp Blue light `#A7C2FB` outline | Blue `#3860C1` |
| Text on floor | White (5.82) | White (9.21) | Ink `#151719` (17.97) | White (9.21) |
| Text on card | Ink (17.97) | White (5.82) | Ink | White |
| Heading on card | Blue dark `#1A4395` (9.21) | White | Blue `#3860C1` (5.82) | White |
| Main action (go) | Green `#17C65D`, Ink label (7.94), white 3 dp rim (rim on floor 5.82) | Green, Ink label, no rim (edge 4.07) | Blue `#3860C1`, white label (5.82) | Blue light `#A7C2FB`, Ink label (10.06) |
| Second action | Yellow `#EFAF22`, Ink label (9.26), white 3 dp rim | Yellow, Ink label (edge 4.75) | Pale Turquoise `#AEE7F4`, Ink label (13.30) | Pale Turquoise, Ink label |
| Reward / star | Yellow `#EFAF22` on a white card edge (use Blue dark outline 2 dp) | Yellow (4.75) | not used | not used |
| Soft panel (All done, info) | Pale Turquoise `#AEE7F4`, Ink text (13.30) | Pale Turquoise, Ink text | Pale Turquoise, Ink text | Pale Turquoise, Ink text |
| Focus ring | White 4 dp (5.82 on blue) | Yellow 4 dp (4.75) | Blue dark 3 dp (9.21) | Yellow 3 dp |
| Selected state | Thicker rim plus check star (not colour alone) | same | same | same |
| Error / caution | not shown to children (use Nook "oops") | same | `#E94E5A` icon plus Ink message (4.88 on label) | same |
| Decoration only | Purple `#A84BD1`, Orange `#F67000`, Turquoise art | same | none | none |

Night is chosen by the parent's bedtime setting or the system dark mode. Secondary colours (turquoise, purple, orange) stay under 40% of any screen.

### 11.2 Type scale (sp for text; app, not print)
Base 16 sp, ratio 1.25 (the brand deck says smaller ratios suit mobile) rounded to whole sp. Child text never goes below 18 sp. Minimum Urdu child label 22 sp.

| Token | Child sp / weight | Parent sp / weight | Font |
|---|---|---|---|
| Display (page title, All done) | 40 / Fredoka 700 | 32 / Fredoka 700 | Fredoka; Urdu: Baloo Bhaijaan 2 800 |
| Title | 32 / Fredoka 600 | 24 / Fredoka 600 | Fredoka; Urdu: Baloo Bhaijaan 2 700 |
| Label (tile name, button) | 24 / Fredoka 600 | 16 / Poppins 600 | Fredoka (child), Poppins (parent) |
| Body | 20 / Poppins 400 | 16 / Poppins 400 | Poppins; Urdu: Nastaliq (parent), Baloo (child) |
| Caption (length, helper) | 18 / Poppins 500 | 14 / Poppins 400 | Poppins |
| Smallest allowed | 18 | 12 (legal text only) | n/a |

Line height: 1.3 for headings, 1.5 for body. Urdu Nastaliq: 2.0. Case: sentence case in the product (brand UX writing). Button text is not forced to caps in the product; caps is for marketing only.

### 11.3 Spacing (4 px base, in dp)
`4, 8, 12, 16, 24, 32, 48, 64`. One gap per kind of thing:
- Between tiles: 16 (Big), 24 (Little).
- Card inner padding: 16 (Big), 24 (Little).
- Screen edge margin: 16 on phones, 32 on tablets.
- Space between a control and the screen bottom edge: at least 48 for anything tappable (Sesame bottom-edge advice, judgement on the number).

### 11.4 Corner radii (nested: inner radius = outer radius minus padding)
| Token | dp | Use |
|---|---|---|
| radius.xs | 8 | parent chips, small inputs |
| radius.sm | 12 | parent buttons and text fields |
| radius.md | 16 | parent cards, dialogs |
| radius.lg | 28 | child cards (outer) |
| radius.inner | 12 | picture inside a child card with 16 dp padding (28 minus 16) |
| nuqta | soft pointed-end hexagon from `assets/cta/` as a 9-patch or vector, minimum 72 dp tall (Big), 96 dp (Little) | child buttons; never a plain pill |
| circle | 50% | round arrows, home, rest |

### 11.5 Minimum touch targets
| Where | Min target | Min gap between targets | Source |
|---|---|---|---|
| Child, ages 3 to 5 (Little) | 112 dp (about 2 cm) for any primary control; no control below 96 dp | 24 | NN/g 2 cm rule; dp conversion is approximate because screen density varies (judgement) |
| Child, ages 6 to 8 | 72 dp | 16 | judgement: NN/g only says 5 mm failed at age 7 |
| Child, ages 9 to 12 (Big) | 56 dp | 16 | judgement: above the adult 48 dp because coordination is only partly developed (NN/g) |
| Parent | 48 dp | 8 | Google and Material 48 dp, 8 dp spacing |

Never place a tap target along the bottom 48 dp of a child screen. Arrows sit at mid-height. Swipe and tap only; no pinch, no long-press (except the 3-second parent door), no drag-to-complete, no two-finger gestures.

### 11.6 Motion rules
- Durations: press feedback 100 ms, screen change 200 ms, card slide-up 200 ms, Nook reaction 1 to 2 seconds, once. Easing: ease-out. Nothing loops more than 3 times or longer than 6 seconds.
- Allowed: fade, slide, scale 1.0 to 0.95 on press. Not allowed: pulse, bounce on idle, shake, sparkle at a decision point, flashing more than 3 times a second.
- Nook moves only in response to a tap or when an end card appears. He never nags or acts bored.
- Respect Android "remove animations": all motion becomes an instant change or a 100 ms fade.
- Every tap gives feedback you can see and hear (a soft click) because young children need clear cues (Sesame and NN/g).
- Low-end devices: transform and opacity only, 30 fps is fine, no blur, no shadow animation.

### 11.7 Sound
- Soft click on press, one chime on "All done" and on Rest. Voice labels for channel names. No background music, no sounds that loop, no sounds that call the child back. Volume follows the device. A parent can mute the app.

---

## 12. Open questions and gaps

1. I could not read the full Sesame paper, the Material 3 target-size page, the ICO standard 13 page (403) or the full Coco's Videos paper. Those points are second-hand and marked.
2. The dp equivalent of "2 cm" depends on how a phone reports its density, so test on a real 7 inch tablet and a low-end phone with a ruler.
3. The age-band targets for 6 to 8 and 9 to 12 are my judgement; test them with children.
4. The store images are marketing composites and none shows a post-video screen, so section 8 rests on the research, not on a reference.
5. Brand decisions needed: ink labels on green, Baloo for Urdu child labels, Blue dark as the night floor, and icons inside child buttons.
6. Check whether the video source's terms allow a custom player with no related videos (Google Play Families policy mentions web wrappers).
7. Test with Urdu-reading children; I have found no source on their UI needs, so the RTL rules come from Android docs and the brand typography, not from child research.

---

## 13. Source list

- NN/g, Children's UX: physical development: https://www.nngroup.com/articles/children-ux-physical-development/
- NN/g, Designing for kids: cognitive considerations: https://www.nngroup.com/articles/kids-cognition/
- Sesame Workshop touch tablet best practices (summary): https://licensinginternational.org/news/sesame-workshop-shares-tips-for-creating-touch-screen-content-for-preschoolers and https://joanganzcooneycenter.org/?p=19607
- Radesky et al. 2022, manipulative design in children's apps: https://pmc.ncbi.nlm.nih.gov/articles/PMC9206186/
- Hiniker et al. 2018, Coco's Videos: https://faculty.washington.edu/alexisr/CocosVideos.pdf (write-up: https://ischool.uw.edu/news/2018/05/apps-children-should-emphasize-parent-and-child-choice-researchers-say)
- UK ICO Children's Code, standard 13: https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/childrens-information/childrens-code-guidance-and-resources/age-appropriate-design-a-code-of-practice-for-online-services/13-nudge-techniques/
- Google Play Families policy: https://support.google.com/googleplay/android-developer/answer/9893335
- Android touch target size: https://support.google.com/accessibility/android/answer/7101858
- Material density and 48 dp: https://material.io/design/layout/applying-density.html
- Android RTL and language support: https://developer.android.com/training/basics/supporting-devices/languages
- Material bidirectionality: https://m2.material.io/design/usability/bidirectionality.html
- WCAG 1.4.3: https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html
- WCAG 1.4.11: https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html
- WCAG 2.5.8: https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html
- Brand: the Taleemabad brand document (internal) and its `reference/` files
- Reference images and store links: `docs/research/ui-references/SOURCES.md`
