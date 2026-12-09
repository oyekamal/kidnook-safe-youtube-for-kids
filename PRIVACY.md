# Kidnook privacy policy (DRAFT)

> **Draft. Not legal advice. Needs legal review before launch.**
> This text describes how Kidnook is *planned* to work in version 1.0 (see [docs/PLAN.md](docs/PLAN.md)). The app does not exist yet, so nothing here has been tested or captured on the network. Every statement must be checked against the real app (including a network capture and the Google Play Data safety form) before this policy is published. A lawyer has not read this text yet, and it must be reviewed before launch. Items marked [to confirm: ...] are open.

Last updated: [to confirm: date of publication]
Who we are: Kidnook is an open-source project maintained by [oyekamal](https://github.com/oyekamal). Contact: open an issue at https://github.com/oyekamal/kidnook-safe-youtube-for-kids/issues
Contact: [to confirm: privacy contact address]

## The short version

- You do not make an account. We do not ask for your name, email or phone number.
- What a parent adds (links, child profiles, settings, PIN) stays on the phone.
- We do not run a server that receives your data. We use no ads and no analytics.
- Videos are played by YouTube's own embedded player. That player collects data under Google's privacy policy. We do not control it.

## Who this is for

Kidnook is a tool for **parents and carers**. A parent sets it up and chooses what a child can watch. By setting up the app, the parent confirms they are the child's parent or legal guardian and accepts this policy on the child's behalf. The child does not enter any information in the app.

## What stays on your device

The app stores these on the phone only. Nothing in this list is sent to us or anyone else.

- **Child profiles:** a name (any word the parent types), a picture choice, the age band (3 to 5 or 6 to 12), the daily time limit, the captions setting, and the Shorts settings (Shorts on or off, the Shorts daily limit, Shorts per session, the rest gap, the breathe break and the order). Up to 4 profiles.
- **The approved library:** the links a parent adds (as YouTube IDs), which child each one is for, the parent's own labels, and which videos the parent picked or hid.
- **Details fetched from YouTube about those links:** titles, thumbnail addresses, lengths and play status. We refresh or delete these within 30 days.
- **Where a child stopped:** the playback resume position for each video, kept for up to 30 days.
- **Daily usage:** how many seconds each profile played today, how many Shorts and how many seconds of Shorts, when the last Shorts session ended, and any extra minutes a parent gave. Rows older than 8 days are deleted. A parent can see the last 7 days in the app; it is never sent anywhere.
- **Sync and quota bookkeeping:** a short record of recent refreshes (kept 30 days), how many YouTube API units the app used today, and links waiting to be added when YouTube allows.
- **Settings:** language, whether switching profiles needs a grown-up, the last profile used, the lock mode, which privacy text version the parent accepted, the "Less motion" choice, the order of the current Shorts session, and, if the parent chooses one, their own YouTube API key.
- **The parent PIN:** stored as a salted hash, not as plain text. The recovery code is stored as a hash too, with the failed-attempt count and lockout times. Fingerprint or phone-lock unlock is optional and handled by Android; we never receive your fingerprint.
- **A local diagnostics log:** a small rolling text file with the app version, Android version, phone model, WebView version, recent screen and player events and error codes. It has no child names and no video titles. It is never sent anywhere. A parent can read it and choose to share it, for example by email or WhatsApp.

There is no watch history in version 1.0 beyond the resume position and daily usage above.

If you uninstall the app or clear its storage, all of this is deleted. The app switches off Android's cloud backup and phone-to-phone transfer for its data, so Android does not copy it to your Google account or to a new phone [to confirm: by testing on a real phone]. To move to a new phone, a parent can export the library to a file. That file holds profiles, links and picks, but no PIN, no usage and no YouTube titles. The parent decides where to send it.

The app reads the clipboard only when a parent taps Paste.

## Permissions

Version 1.0 asks for internet and network-state access, and for fingerprint use if the parent turns that on. Android's background-work tool, which refreshes details once a day, adds a few small permissions of its own [to confirm: the final list from the built app]. The app does **not** use the camera, microphone, contacts, location, phone number or storage, and has no advertising ID. (Scanning a QR code to move a library is not in version 1.0.)

## What we do not collect

- No account, name, email, phone number, address or location.
- No advertising ID. No ads of our own.
- No analytics and no crash reports sent by our code. (Google Play collects crash and not-responding reports from phones that allow it; that is Google's service, not ours.)
- No personal information from children.

## YouTube API Services

Kidnook uses **YouTube API Services** to find out what is in the channels, playlists and videos a parent adds, and to play them using YouTube's official embedded player.

By using Kidnook you agree to be bound by the **[YouTube Terms of Service](https://www.youtube.com/t/terms)**.

Google's privacy policy applies to the data that Google handles through YouTube API Services and the YouTube player: **[Google Privacy Policy](https://policies.google.com/privacy)**.

What this means in practice:

- To look up a link, the app sends the video, playlist or channel ID to YouTube, along with the app's API key. YouTube sees the request and your phone's network address, as any website would.
- When a video plays, the **embedded YouTube player collects data under Google's privacy policy**, as it does on any app or website that embeds it. YouTube may receive your network address, device details and what is played. We do not control this. The app is planned to use YouTube's privacy-enhanced player address and to play only videos that YouTube marks "made for kids". [to confirm: what the player still collects, by testing with a network capture]
- The app is read-only. It does not sign in to YouTube and does not post, like, comment or change anything on YouTube.
- Data we keep from YouTube API Services (titles, thumbnails and the like) is refreshed or deleted within 30 days. [to confirm: by implementation]
- The player may show YouTube's own ads on some videos. We do not control or block them.
- Links inside YouTube's player (such as the YouTube logo or a video title) are left as YouTube made them. The app does not remove, hide or disable them. If the app is not pinned to the screen, a tap on such a link can open the YouTube app or a browser. There, YouTube's and Google's own terms and privacy policies apply, not ours.

Kidnook is not affiliated with or endorsed by YouTube or Google.

## Children

Kidnook is planned so that our code never receives a child's information. It has no child accounts, no chat, no comments and no search. The child cannot type in personal information. The parent types profile names, and those stay on the phone. A parent chooses which channels and videos are in the library. We do not review them, and we cannot promise that every video in an approved channel is suitable.

The app asks Android to pin it to the screen while a child uses it. Pinning makes leaving the app harder, but a child can learn to unpin, and the app cannot stop that.

[to confirm: legal review of COPPA, GDPR and Pakistani law, the Google Play Families Policy, and the "Child-Directed API Client" rules]

## Your choices

- You can delete a source, a child profile or the whole library inside the app. You can erase everything with the RESET option on the PIN screen, by uninstalling the app, or by clearing its storage in Android settings.
- You can manage what Google collects through your Google account at [https://policies.google.com/privacy](https://policies.google.com/privacy) and your phone's settings.
- Because we hold no data about you, we have nothing to look up or export. If you think we do, write to the contact address above.

## Security

Data stays on your phone, in the app's private storage, protected by your phone's own security. The parent PIN is stored as a salted hash. The code is open source, so anyone can read how the app works. If you find a security problem, please follow [SECURITY.md](SECURITY.md).

## Changes to this policy

If we change this policy, we will update the date at the top and describe the change in the release notes. If a change affects children's information, we will ask the parent to accept it again before the app continues. [to confirm]

## Contact

[to confirm: privacy contact address]
