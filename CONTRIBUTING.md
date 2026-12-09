# Contributing to Kidnook

Thank you for your interest. Kidnook is at a very early stage. **There is no app code yet.** That is fine: there is useful work you can do today, and this page says what it is.

By taking part you agree to follow the [code of conduct](CODE_OF_CONDUCT.md). Contributions are licensed under the [MIT licence](LICENSE).

## Contents

- [Good first contributions today](#good-first-contributions-today)
- [How to pick a task](#how-to-pick-a-task)
- [Policy rules and why they exist](#policy-rules-and-why-they-exist)
- [Branches and commits](#branches-and-commits)
- [Code style](#code-style)
- [How to propose a feature](#how-to-propose-a-feature)
- [How to add a language](#how-to-add-a-language)
- [How to propose a starter pack](#how-to-propose-a-starter-pack)
- [Design contributions](#design-contributions)
- [Review process](#review-process)
- [Reporting a child-safety problem](#reporting-a-child-safety-problem)

## Good first contributions today

You do not need Android Studio for any of these.

1. **Check a research claim.** The files in [docs/research/](docs/research/README.md) were written from store listings and policy pages, not from hands-on tests. Pick a claim, check it against the live page, and open an issue or a pull request that fixes or confirms it. Policy text matters most: the quotes were read through a summarising tool, so they should be re-read on the live pages.
2. **Read the policies and tell us what we missed.** Read the YouTube API Services Developer Policies, the Required Minimum Functionality page and the Google Play Families Policy. Compare them with the "Hard constraints" in [docs/research/policy-and-tech.md](docs/research/policy-and-tech.md). Open an issue for anything that looks wrong or missing.
3. **Review the Urdu text.** The Urdu in [docs/STORE-LISTING.md](docs/STORE-LISTING.md) has not been reviewed by a native speaker. Fix wording, spelling and tone.
4. **Review the design.** Read [docs/DESIGN.md](docs/DESIGN.md). Test the contrast numbers, the touch-target sizes and the right-to-left layout in your head or in a tool. Tell us what a child or a parent would trip over.
5. **Review the plan.** Read [docs/PLAN.md](docs/PLAN.md). Challenge the scope. Tell us what should be smaller.
6. **Suggest channels for a starter pack.** See [How to propose a starter pack](#how-to-propose-a-starter-pack).
7. **Improve these docs.** If something here confused you, tell us or fix it.

## How to pick a task

- Look at the open issues. Labels we plan to use: `good first issue`, `research`, `translation`, `design`, `policy`, `starter-pack`, `help wanted`. [to confirm: create these labels on GitHub]
- If there is no issue for your idea, open one first (see [How to propose a feature](#how-to-propose-a-feature)).
- Comment on the issue to say you are working on it, so two people do not do the same thing. Small fixes (typos, links) can go straight to a pull request.
- If you are stuck or unsure, ask in the issue. A short question early saves a long rewrite later.

## Policy rules and why they exist

These rules protect children, keep the app on Google Play and keep us inside YouTube's terms. A pull request that breaks one will be closed, however good the code is. The sources are in [docs/research/policy-and-tech.md](docs/research/policy-and-tech.md). That file says it is research, not legal advice, and that the quotes should be re-read on the live pages.

**Never add:**

1. **YouTube downloading or extraction.** No NewPipe-style extractors, no yt-dlp, no Piped or Invidious as a playback source, no offline copies, no audio extraction. *Why:* YouTube's developer policies forbid it, and projects that did it have received takedown notices. Play and YouTube could remove us. Offline video, if ever added, can only be content the project owns or has licensed.
2. **Ad blocking.** No code that hides, blocks or changes ads that YouTube serves. *Why:* the policies forbid interfering with YouTube-served ads. We also do not promise "ad-free" for YouTube video.
3. **Overlays on the player.** Nothing may be drawn in front of any part of YouTube's player. Our own play, pause and seek buttons sit outside it. When a video ends, we replace the player with our own screen. We do not cover it. *Why:* the Required Minimum Functionality rules forbid overlays and frames on the embedded player.
4. **Hiding or disabling the player's links.** Do not remove, cover, change or switch off the YouTube logo, title, "Watch on YouTube" or ad links, and do not add a `WebViewClient` that swallows them. *Why:* YouTube Developer Policies III.I.4 forbid it ("remove, obscure, alter, or disable any links that appear in YouTube players"). We rely on Android's screen pinning instead, and say plainly that without pinning a child can leave through those links. See [docs/PLAN.md](docs/PLAN.md) §5.4.
5. **Background play.** The video must pause when the app is not visible. No audio-only mode. *Why:* the policies forbid it, and a parent should be able to see what is playing.
6. **Ad or analytics SDKs.** No ad SDK, no analytics, no crash reporter that sends data off the device, no advertising ID. *Why:* this is a children's app. Google Play's Families Policy limits which SDKs may be in it, and our promise to parents is that no child data leaves the device. Every new dependency must be checked against that promise in its pull request.
7. **Other ways to get YouTube data.** No RSS feeds, oEmbed or page scraping as a data source; the YouTube Data API only. *Why:* III.I.14 forbids using "any technology other than YouTube API Services to access or retrieve API Data".
8. **Code copied from GPL projects.** This includes [degipe/YouTubeWhitelist](https://github.com/degipe/YouTubeWhitelist) (GPL-3.0). Do not copy, port or translate its code. *Why:* copying GPL code would force the whole app to become GPL-3.0, and Kidnook is MIT. You may read a GPL project to learn what it does, but write your own code from the idea. If you are unsure about a licence, ask in the issue before you write anything.

**Also required:**

- No accounts, no sign-in to YouTube, no comments, likes or uploads.
- No in-app YouTube search or browsing for the child, and no default channel list that a human has not reviewed.
- No autoplay and no recommendations in the child area. Shorts appear only if a parent approved each one (by link, channel or pick) and only in the finite reel: never an endless reel, never one that wraps to the start without the parent's permission, never a Short that starts unless the child swiped or tapped to it.
- Motion: nothing animated over the player, no animation that rewards watching more, and every animation must stop when Android's "Remove animations" or the app's "Less motion" is on.
- Parent controls stay behind the parental gate.
- Every new permission needs a reason written in the pull request.
- API keys never go in git. See [SECURITY.md](SECURITY.md).

If you think a rule is wrong, open an issue and argue it. Do not work around it in code.

## Branches and commits

- Fork the repository and branch from `main`, the default branch.
- Branch names: `feat/short-name`, `fix/short-name`, `docs/short-name`, `i18n/language-code`, `chore/short-name`.
- Keep one change per pull request. Small pull requests get reviewed faster.
- Commit messages follow [Conventional Commits](https://www.conventionalcommits.org/): `type(scope): short summary`. Types: `feat`, `fix`, `docs`, `i18n`, `test`, `refactor`, `chore`. Example: `docs(research): fix quota figure in policy notes`.
- Write the summary in the present tense, 72 characters or fewer. Say why in the body if it is not obvious.
- Rebase on `main` before you ask for review. Avoid merge commits.
- Do not commit secrets, API keys, `local.properties` or keystores.

## Code style

There is no code yet, so no tooling is in place. The plan:

- Kotlin official code style.
- [ktlint](https://pinterest.github.io/ktlint/) for formatting and [detekt](https://detekt.dev/) for static checks, both run in CI. [planned: not set up]
- Modules and dependency rules as in [docs/PLAN.md](docs/PLAN.md) §6: `app`, `feature:child`, `feature:reel`, `feature:parent`, `core:domain`, `core:data` (Room, DataStore and PIN storage), `core:network`, `core:player`, `core:platform`, `core:designsystem`, `core:testing`. Features never depend on each other; only `core:player` imports the player library; only `core:network` holds the API key. A build check enforces this.
- Room is the single source of truth. Repositories return `Flow` of domain types; ViewModels expose one `StateFlow` of a sealed `UiState` per screen.
- Compose: stateless composables, previews for each screen, `sp` for text and `dp` for spacing. Follow the tokens in [docs/DESIGN.md](docs/DESIGN.md).
- Tests use fakes from `core:testing`, not mocking libraries. CI never calls live YouTube: the player runs on `FakePlayerBridge`, the Data API on recorded fixtures. [planned]
- Strings go in each module's `res/values` and `res/values-ur`, never in code.

When the Gradle project exists, this section will list the exact commands.

## How to propose a feature

1. Search the open and closed issues, and [docs/PLAN.md](docs/PLAN.md), in case it is already there.
2. Open a **Feature request** issue (the form asks the right questions).
3. Say who it helps (parent or child), what problem it solves, and which policy rules it touches.
4. Wait for a maintainer to reply before you build anything big.

Features that make the child watch more, or longer, or that remove an end or a limit (especially in the Shorts reel), are unlikely to be accepted. The app's job is to help a child watch a few chosen things and then stop.

## How to add a language

English and Urdu are the first two languages. Other languages are welcome once there is an app to translate.

Planned approach (not in place yet):

- Strings live in each module's Android resource files: `src/main/res/values/strings.xml` for English and `values-<code>/strings.xml` for others (for example `values-ur`). [planned]
- Open a **Translation** issue first so we know who is working on which language.
- A translator should be a fluent, native or near-native speaker. Machine translation alone is not accepted.
- Right-to-left languages (Urdu, Arabic and others) need a layout check on a real device or emulator.
- Keep the tone simple and kind. These words are read by parents and by young children.

Until the app exists, you can help by reviewing the Urdu in [docs/STORE-LISTING.md](docs/STORE-LISTING.md).

## How to propose a starter pack

A starter pack is a short list of channels that a parent can add in one tap, for example "Urdu stories for ages 3 to 5". Nothing in a starter pack is added to a child's library without the parent choosing it. [planned for v1.1, not v1.0: the feature needs named reviewers first, so proposals are for later]

**Every channel must be reviewed by a human before it is included.** We do not trust automatic checks, titles or subscriber counts. A reviewer must watch enough of the channel to be sure it suits the stated age range.

To propose a pack, open a **Starter pack proposal** issue with:

- the age range, the language and the topic;
- for each channel: the name, the link, why it suits that age range, and what you watched (at least several recent videos and a few older ones);
- any content you would warn parents about (ads, loud sound, scary scenes, product placement);
- your own review note. Please do not propose a channel you have not watched.

A second person reviews the proposal before it is merged. Packs can be removed at any time if a channel changes. Do not include personal data. Please do not propose channels run by or aimed at identifiable private children.

## Design contributions

Design work is as welcome as code. Read [docs/DESIGN.md](docs/DESIGN.md) first.

- Mockups, icons and illustrations are welcome. Nook the mascot has a fixed look: see `web/public/mascot/`. Please do not redraw Nook in a new style.
- Say which screen and which user (child or parent) a design is for.
- Check contrast (at least 4.5 to 1 for text), touch targets (at least 48 dp for parent screens, at least 64 dp for child controls), and a right-to-left version.
- Calm over exciting: no flashing, no streaks, no rewards for watching more.
- By submitting artwork you confirm that you made it, or have the right to share it under the same terms as the project. Do not submit AI-generated art that copies a living artist's style.

## Review process

- A maintainer replies to a new pull request. [to confirm: expected reply time]
- The pull request template has a checklist. Fill it in honestly. Unchecked boxes are fine if you explain them.
- Reviewers check: does it follow the policy rules above, does it do what the issue asks, is it small enough to review, and is it explained.
- For code: tests pass and ktlint and detekt are clean, once those exist.
- For child-facing text and screens: a second reviewer reads it.
- We ask for changes politely and expect the same. If a pull request is closed, we will say why.
- Maintainers merge. Please do not merge your own pull request. [to confirm: maintainers list in a CODEOWNERS file]

## Reporting a child-safety problem

If you find a way for a child to leave the app, to see content a parent did not approve, or to get past the parent PIN, do **not** open a public issue with the details. Follow [SECURITY.md](SECURITY.md).
