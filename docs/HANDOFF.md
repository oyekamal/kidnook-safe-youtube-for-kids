# Handoff: where Kidnook is and what to do next

Last updated: 2026-12-26. Read this first when picking the project back up.

## State

- Kidnook is a rebrand of Teemu Shelf (Taleemabad, MIT), started 2026-12-09 under github.com/oyekamal for a public Android app.
- `web/` is a working Vite + React + TypeScript app, live on GitHub Pages: https://oyekamal.github.io/kidnook-safe-youtube-for-kids/
- Brand: name and search terms from `docs/research/rebrand-seo-aeo.md`; colours (Blueberry: indigo #5148E0, mint #2FD1B5, amber #FFB020) from `docs/research/rebrand-palette.md`. All tokens live in `web/src/styles.css`. Mascot "Nook" art is in `web/public/mascot/`.
- SEO and AI-answer layer: page title, meta, SoftwareApplication JSON-LD and crawlable intro in `web/index.html`; FAQ page with FAQPage JSON-LD in `web/public/about.html`; `llms.txt`, `sitemap.xml`, `manifest.webmanifest` in `web/public/`.
- v1.2.0 (2026-12-26): dark theme fixed and a "Same as phone" theme; changing child needs the PIN; no unpinning by surprise (Android locks a phone with a screen lock on every unpin, see `web/src/lib/native.ts`); Android TV with a remote (`web/src/lib/spatial.ts`); Share from the YouTube app; playlists and `/channel/UC…` links without an API key (the official player lists the ids, oEmbed gives titles); the parent's own video files play offline.
- Only a channel's @name still needs a YouTube Data API key; that path is not tested against the real API.
- YouTube videos are never saved for offline: YouTube Developer Policies III.E.1 and Google Play's copyright policy forbid it (`docs/research/policy-and-tech.md`).

## Next

1. Android app v1.0.0 exists as a WebView shell around this web app in the private repo `oyekamal/kidnook-android` (signed AAB built, Play listing in its `store/`). Next: test on a real phone (video, Shorts, screen pinning), then Play Console. A native Kotlin rewrite per `docs/PLAN.md` section 6 is optional later.
2. Test adding a channel by @name with a real YouTube Data API key.
3. Submit the sitemap in Google Search Console; do the Reddit phrasing pass listed in `docs/research/rebrand-seo-aeo.md` section 5; check kidnook domain and trademark.
4. Urdu interface text and native review; legal review of `PRIVACY.md`.

## Not done

No test with children, no real phone, no lawyer, no answer from YouTube.
