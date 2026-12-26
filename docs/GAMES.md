# Learning games (v1.3.0)

Seven short games, no internet needed. No timers, scores, streaks, coins or losing. About five questions, then an end screen with one idea to try off the screen. Difficulty (1 to 5) moves by itself and is never shown. Parents can turn games off per child, and game time counts toward the daily limit (it stops counting after a minute without a touch).

| Game | What the child practises | Why this one |
|---|---|---|
| Blend the sounds | Joining single sounds into a word | Tablet letter-sound games improve the trained skill; wider transfer is inconsistent ([review](https://pmc.ncbi.nlm.nih.gov/articles/PMC7048874)) |
| Same start | Hearing the first sound in a word | Same evidence |
| Number path | Counting on from the current number | Numbered board games in a line ([Siegler](https://www.cmu.edu/dietrich/psychology/cs/research-teaching/docs/SieglerBoardGamesCDPerp2009.pdf), [Laski and Siegler](https://www.cmu.edu/dietrich/psychology/cs/research-teaching/docs/2013LaskiSieglerNumberBoardGames.pdf)); [some outcomes were not significant](https://ies.ed.gov/ncee/WWC/Study/78079) |
| Feed Nook | Counting out an exact amount, making ten | [Cardinal number](https://experts.illinois.edu/en/publications/the-development-and-assessment-of-early-cardinal-number-concepts/) |
| What comes next? | Finding a repeating pattern | Goes with later maths, not proven to cause it ([Vanderbilt](https://news.vanderbilt.edu/2016/12/06/early-math-knowledge-related-to-later-achievement/)) |
| Sort it | Following a rule, then switching | [Card sorting with feedback](https://dare.uva.nl/id/c2647f74-fcc0-49c3-9a1c-c5a022385133) |
| Slow breaths | Calming down | [342 children, one-minute video](https://ed-old.gse.stanford.edu/news/how-calm-stressed-kid-one-minute-video-can-help-according-stanford-researchers) |

These studies tested other games and videos. Nobody has tested whether children learn from ours. Design rules follow the [four pillars for educational apps](https://pmc.ncbi.nlm.nih.gov/articles/PMC8916741). There is no memory game because [memory training shows little wider benefit](https://researchonline.lse.ac.uk/id/eprint/102203).

## Sound blending

`src/games/blendLogic.ts` joins single sounds while the child plays. No word is recorded. 33 sounds, all cut from human recordings (`web/public/games/sounds/CREDITS.md`). There is no "r": the only good one we have came from a speech model, not a person.

Check, 26 December 2026: Whisper large-v3-turbo chose the right word for 50 of 50 joined words when choosing from a list of 50. With no list it heard most short-vowel words correctly and did worse on words ending in p (cup, map, sheep) and on van, key, bell and coat. Those are never asked for but can still be found in "Mix freely". Rude mixes play one sound at a time and are not joined. A speech recogniser is not a child: listen to them yourself.

## Voice

`tools/make_voice.py` speaks `src/games/voiceLines.ts` with Kokoro af_heart and keeps a take that Whisper hears correctly.
