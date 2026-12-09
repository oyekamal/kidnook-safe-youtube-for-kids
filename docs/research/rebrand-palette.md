# Kidnook rebrand: palette research

Date 2026-12-09. Real colours only; each row says where it came from. Reference images and swatch sheets are in `palette-refs/`.

## Method and limits
- CSS grep: fetched each site's HTML plus linked stylesheets, counted hex values and read custom properties. Worked for Sago Mini, Toca Boca, Lingokids, PBS KIDS (via web.archive.org copy of pbskids.org, because the live site returns 403), Netflix (help.netflix.com CSS), Khan Academy (dark/light tokens on its kids page).
- Image sampling: iTunes API gave the App Store icon (512 px) and 4 screenshots per app (saved as `<app>-icon.jpg`, `<app>-shotN.jpg`), quantized with PIL median-cut (8 colours, kmeans 3). Used for YouTube Kids, Duolingo ABC, Khan Academy Kids, Kiddopia, and to cross-check the rest. Play Store pages loaded for some apps but several package IDs 404; the App Store gave all nine.
- Not available: youtubekids.com, duolingo.com and the Khan Kids web app are JS-bundled with hashed classes (no hex in CSS), so those are image-sampled only. Kiddopia's site CSS is stock Bootstrap (#007bff etc.), so it is NOT used as brand evidence. Netflix has no public Kids-profile CSS; the Kids profile is the normal Netflix chrome (black, #E50914) with a coloured tile rail, so I report its brand colours plus the screenshot sample.
- "Role" labels (primary/secondary...) are my reading of the samples, not published brand tokens, except where a CSS variable name says so.

## 1. Per-app colours

| App | Primary | Secondary | Accent | Background | Text | Source |
|---|---|---|---|---|---|---|
| YouTube Kids | #FD0032 (red) | #0CA4A2 teal, #934AF0 violet (category tabs) | #F88C17 orange | #FDFDFD, #EEEEEE | #050404 | icon + 4 screenshots, PIL |
| PBS KIDS (web) | #00C3F7 cyan, #FF8B00 orange | #21AD09 green, #C11AA1 magenta, #0869B2 blue | #FFE000 yellow, #F41971 pink | #FFFFFF | #000000 | archive.org copy of pbskids.org CSS (top counts) |
| PBS KIDS Video app | #F7E13E yellow (42% of icon) | #2738C3 royal blue | #99CE1A lime | #FCFCFA | #242726 | App Store icon + screenshots, PIL |
| PBS (parents site) | #2638C4 | #0F1E8C navy, #2FC0EB | #99CF16, #E5296B | #FFFFFF | #32304F | pbs.org/parents CSS |
| Khan Academy Kids | #00B093 teal-green (icon 53%) | #035987 deep blue | #FD9969 peach | #FCFDFB / #DCECE9 | #24281F | icon + screenshots, PIL |
| Khan Academy (web tokens) | #0069D6 (--color-btn-bg) | n/a | #1A6FDB (dark mode btn) | #FFFFFF / dark #1B1B1F | #3A424A / dark #D1D5DB | khanacademy.org/kids CSS vars |
| Lingokids | #634BF5 / #4F67FF violet-blue; icon #0273C4 blue | #00CDC4 teal | #FF9500 orange, #FDC50A yellow | #F8F2E9 cream, #FFFFFF | #341E60 deep purple (most used colour, 75 hits) | lingokids.com CSS + icon, PIL |
| Sago Mini | #FB7938 orange (29 hits) | #51BDB5 teal, #72B844 green | #F669BD pink, #FAA61A amber | #E6F0F1, #FFFFFF | #55504F warm grey | sagomini.com CSS (--background vars) + icon |
| Toca Boca | #FFE359 yellow | #59ACFF blue, #62D962 green, #FF8CBC pink | #FF7040 orange-red | #F2F2FF (--color-daylight), #101014 (--color-midnight) | #101014 / #010101 | tocaboca.com CSS custom properties |
| Duolingo ABC | #57CC02 green (icon) | #35B3F5 sky blue, #B660FF purple | #F39E1B orange, #F2543C coral | #FFFFFF | not recoverable (white UI, dark grey text) | icon + 4 screenshots, PIL |
| Kiddopia | #7E13FD violet (icon) | #3B7FEE blue, #F8BE06 yellow | #FD3EB4 pink, #F69520 orange | #EDF5FA, #FEFEFD | not recoverable | icon + screenshots, PIL |
| Netflix (Kids profile) | #E50914 | #B20710 | n/a (tile art supplies colour) | #050505 / #221F1F | #F5F5F1 / #D5D4D1 | help.netflix.com CSS; icon/screenshots |

## 2. Patterns
1. **Hue.** Blue/cyan/teal appears in 8 of 9 apps (all but Netflix). Yellow/orange in 8 of 9. Green in 6, pink/magenta in 5, purple in 4. Red is the primary only for YouTube Kids and Netflix, both brand-locked.
2. **Not one colour but a small set.** Each app uses 1 anchor hue (often the icon), 2 to 3 supporting hues for categories, 1 warm accent. Typical total: 4 to 6 hues, rarely more than one at full strength per screen.
3. **Saturation.** Brand hues are strong: HSL saturation 80 to 100 and lightness 40 to 60 (e.g. #57CC02 s98 l40, #00C3F7, #FFE359, #FB7938). Tints for surfaces are very pale (l 92 to 99).
4. **Backgrounds are light.** 7 of 9 use white or near-white, or a faint tint: Toca #F2F2FF (cool), Lingokids #F8F2E9 (warm cream), Sago #E6F0F1 (cool mint), Khan #FCFDFB. Only Netflix and Toca's midnight (#101014) go dark; Khan has a proper dark theme (#1B1B1F).
5. **Text is never pure black.** Deep tinted darks: Lingokids #341E60 purple, Toca #101014, Khan #3A424A, PBS #32304F navy. The tint matches the brand hue.
6. **Vivid fills do not carry white text.** Yellow, orange, lime and sky blue use dark text; white text appears only on the deeper blues, purples, greens. That is the constraint to design around.
7. **Cool-leaning primary, warm accent** is the most common split (Lingokids violet + orange, Khan teal + peach, PBS blue + yellow/orange).
8. Brown shows up only as illustration skin/wood tones in screenshots, never as brand UI.

## 3. Palettes for Kidnook
Direction: parent-facing controls plus child-facing browse tiles, YouTube-like layout but clearly not YouTube (no red). Light backgrounds with a faint brand tint, deep tinted text, one strong anchor hue, one sun-warm accent. `primary` already passes 4.5:1 with white text so buttons can carry white labels. `secondary` and `accent` are fills that carry dark text (ratios below), never white text or thin lines.

### Option A: Lagoon (teal + sun)  (`palette-refs/option-A.png`)
| Token | Light | Dark |
|---|---|---|
| primary | #098079 | #3DD6CD |
| primary-dark (text/outline on light) | #066B68 | n/a |
| secondary | #FFC83D | #FFC83D |
| accent | #FF7A59 | #FF7A59 |
| background | #F2FBFA | #0C1A1B |
| surface | #FFFFFF | #142A2B |
| text | #10302F | #E8F7F6 |
| muted text | #4A6665 | #9CBBB9 |

### Option B: Blueberry (indigo + mint)  (`palette-refs/option-B.png`)
| Token | Light | Dark |
|---|---|---|
| primary | #5148E0 | #9A94FF |
| primary-dark (text/outline on light) | #3A32B8 | n/a |
| secondary | #2FD1B5 | #2FD1B5 |
| accent | #FFB020 | #FFB020 |
| background | #F6F5FF | #12112B |
| surface | #FFFFFF | #1D1C3F |
| text | #1D1A47 | #EEEDFF |
| muted text | #5A5784 | #A9A6D6 |

### Option C: Meadow (leaf green + sky)  (`palette-refs/option-C.png`)
| Token | Light | Dark |
|---|---|---|
| primary | #268038 | #6FD27F |
| primary-dark (text/outline on light) | #1D6B2D | n/a |
| secondary | #4DB8F5 | #4DB8F5 |
| accent | #FF9F1C | #FF9F1C |
| background | #F4FAF1 | #0E1A11 |
| surface | #FFFFFF | #16281A |
| text | #17301C | #EAF6EC |
| muted text | #4E6853 | #9DB8A2 |

## 4. WCAG contrast (computed in Python, WCAG 2.x relative luminance)

| Check | need | A | B | C |
|---|---|---|---|---|
| text on bg | 4.5 | 13.43 | 15.05 | 13.41 |
| text on surface | 4.5 | 14.13 | 16.27 | 14.23 |
| muted on bg | 4.5 | 5.90 | 6.20 | 5.77 |
| muted on surface | 4.5 | 6.21 | 6.71 | 6.12 |
| white on primary (button text) | 4.5 | 4.80 | 6.26 | 4.97 |
| primary-dark on bg | 4.5 | 6.03 | 8.34 | 6.20 |
| primary-dark on surface | 4.5 | 6.34 | 9.02 | 6.58 |
| primary vs bg (UI part) | 3 | 4.56 | 5.79 | 4.68 |
| text on secondary | 4.5 | 9.14 | 8.45 | 6.43 |
| text on accent | 4.5 | 5.51 | 8.89 | 6.93 |
| dark: text on bg | 4.5 | 16.17 | 15.95 | 16.08 |
| dark: text on surface | 4.5 | 13.66 | 14.10 | 13.97 |
| dark: muted on surface | 4.5 | 7.32 | 7.06 | 7.25 |
| dark: dprimary on bg (UI/text) | 4.5 | 9.92 | 7.06 | 9.54 |
| dark: dprimary on surface | 4.5 | 8.38 | 6.24 | 8.28 |
| dark: bg-colour text on dprimary button | 4.5 | 9.92 | 7.06 | 9.54 |

All text pairs are at or above 4.5:1 and the primary-vs-background UI pair is above 3:1 in all three palettes. Nothing failed. Notes: `secondary` on the light background is 1.5 to 2.1:1, so never use it as text or a lone icon on light; it is a fill behind dark text. In dark mode use `dprimary` for buttons with the dark `bg` colour as label.

## 5. Recommendation: Option B, Blueberry
- Highest contrast headroom everywhere (white on primary 6.26, primary-dark on bg 8.34), so it survives small screens, sunlight and cheap panels.
- Indigo/violet with mint and amber sits in the Lingokids/PBS/Kiddopia family, which is the most successful cluster, yet reads as a different brand from each: the violet-blue is deeper than Lingokids' #634BF5 and the deep indigo text #1D1A47 echoes the winners' tinted darks.
- Far from YouTube: no red or white-and-red. Red is also a "stop/error/danger" colour, so leaving it free keeps parent-control warnings legible.
- Works as a calm "locked to the parent's picks" signal at night (dark mode #12112B), where a bright green or teal would feel noisy.
- Runner-up: A (Lagoon teal), closest to Khan Kids' teal and the safest "trust" colour, but white-on-primary is only 4.80, with less margin. C (Meadow green) is closest to Duolingo's identity, so the most likely to look derivative.
- Avoided: all brown/tan, YouTube red, and any palette with more than one saturated hue competing for the primary role.

## Files
- `palette-refs/` icons and screenshots per app, `option-A.png`, `option-B.png`, `option-C.png` (header bar, tile cards with title text, buttons, light and dark panels, token strip)
