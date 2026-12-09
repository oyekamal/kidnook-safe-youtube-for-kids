# Security policy

Kidnook is meant for children. We aim to make it hard for a child to leave the app or reach unapproved content, and we say plainly what we cannot stop (see "Known limits"). The threat model is in [docs/PLAN.md](docs/PLAN.md) section 6.9. We treat these as security problems, not only ordinary bugs:

- a way for a child to **leave the app** (for example to the real YouTube app, the browser or the home screen) that the plan does not already list as a known limit, or that works while the app is pinned;
- a way for a child to **see content a parent did not approve** (a recommendation, search results, a Short or video the parent did not approve, a next video that starts by itself, or a Shorts reel that does not end at its count);
- a way for a child to **get past the parent PIN or the parental gate**;
- **anything that sends child data off the device**, or any hidden network call;
- a leaked **API key**, signing key or other secret;
- a **WebView** problem that lets the player load pages other than the allowed embed.

Nothing is built yet, so there is no released version to protect today. This policy applies from the first release, and you can already report problems you find in the plan or the design.

## How to report

Please **do not** open a public issue with details.

1. Use GitHub's private vulnerability reporting on this repository (Security tab, "Report a vulnerability").
2. If that is unavailable, open an issue asking for a private contact, without details of the problem.

Please include:

- what you did, step by step, and what you expected to happen;
- the app version, Android version and phone model;
- screenshots or a short screen recording, if you can;
- whether it needs the parent's help or only the child's.

## What to expect

- We aim to reply within [to confirm: number] working days.
- We will tell you whether we accept the report as a problem, and what we plan to do.
- We will credit you in the release notes if you wish. Tell us if you prefer to stay anonymous.
- We do not run a paid bounty programme. [to confirm]

Please give us reasonable time to fix a problem before you share it publicly. Please do not test against other people's devices or accounts, and do not access data that is not yours.

## Known limits

We state these openly rather than hide them. Reports about them are still welcome if you find a worse case.

- Kidnook is not a lock. It asks Android to pin the app to the screen, which makes leaving harder. A child who learns the unpin gesture can leave, and a child can also uninstall the app or use another phone unless a parent blocks that with Family Link or device settings.
- Without pinning, or on a phone where pinning does not stop it, a tap on a link inside YouTube's player (the logo, a title, "Watch on YouTube") can open the YouTube app or a browser. We leave YouTube's links as they are, because YouTube's rules forbid changing them.
- YouTube's player may briefly show suggestions when a video ends or is paused. The plan removes the player at those moments to reduce this. It has not been tested.
- Some videos cannot be embedded and will show an error.
- A parent chooses what is in the library. We do not review it.

## Secrets

Never commit API keys, keystores or `local.properties`. The `.gitignore` in this repository ignores them. If you find a secret in the history, report it using the steps above.
