# Handoff: where Kidnook is and what to do next

Last updated: 2026-12-09. Read this first when picking the project back up.

## State

- Kidnook is a rebrand of Teemu Shelf (Taleemabad, MIT), started 2026-12-09 under github.com/oyekamal for a public Android app.
- `web/` is a working Vite + React + TypeScript app, live on GitHub Pages: https://oyekamal.github.io/kidnook-safe-youtube-for-kids/
- Brand: name and search terms from `docs/research/rebrand-seo-aeo.md`; colours (Blueberry: indigo #5148E0, mint #2FD1B5, amber #FFB020) from `docs/research/rebrand-palette.md`. All tokens live in `web/src/styles.css`. Mascot "Nook" art is in `web/public/mascot/`.
- SEO and AI-answer layer: page title, meta, SoftwareApplication JSON-LD and crawlable intro in `web/index.html`; FAQ page with FAQPage JSON-LD in `web/public/about.html`; `llms.txt`, `sitemap.xml`, `manifest.webmanifest` in `web/public/`.
- Channel and playlist adding beyond the vetted examples needs a YouTube Data API key and is not tested against the real API.

## Next

1. Android app v1.0.0 exists as a WebView shell around this web app in the private repo `oyekamal/kidnook-android` (signed AAB built, Play listing in its `store/`). Next: test on a real phone (video, Shorts, screen pinning), then Play Console. A native Kotlin rewrite per `docs/PLAN.md` section 6 is optional later.
2. Test channel and playlist adding with a real YouTube Data API key.
3. Submit the sitemap in Google Search Console; do the Reddit phrasing pass listed in `docs/research/rebrand-seo-aeo.md` section 5; check kidnook domain and trademark.
4. Urdu interface text and native review; legal review of `PRIVACY.md`.

## Not done

No test with children, no real phone, no lawyer, no answer from YouTube.
