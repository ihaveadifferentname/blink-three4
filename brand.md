# Blink brand rules

State of 2026-12-11. For AI agents and everybody who makes something for Blink: slides, pages, posts, prints, documents, code.

- All values in one file: https://three4.duczko.com/brand/tokens.json
- Everything in one download, also as a skill: https://three4.duczko.com/brand/blink-brand.zip
- The same for people, with pictures: https://three4.duczko.com/brand

## The most important rules

1. Never make up a value. Colors, sizes, spaces and corners come from this page or from `tokens.json`. If something is missing, take the nearest value and say so. No own tints, no shades.
2. Never draw the logo. Not as SVG paths, CSS shapes or text. Take one of the files below and don't change it. If you can't load the file, stop and ask for it.
3. Choose the background first, then the logo that belongs on it.
4. Say what Blink does in short, plain sentences, and say the limit in the same sentence.

## Two kinds of work

| | Everything we publish | The Blink app |
|---|---|---|
| What | slides, web, social media, print, shirts, documents, diagrams | screens of the mobile app |
| Typeface | IBM Plex Sans | Source Sans Pro |
| Orange | #F18A00, and #FC5805 for buttons and links | #FC5805 in light, #FFAD0D in dark |

Almost everything is the first kind.

## Logo

Every file also exists as PNG: write `.png` instead of `.svg`.

| Background | Logo | Logo with tagline |
|---|---|---|
| White, off-white | https://three4.duczko.com/brand/logo/blink-logo-horizontal.svg | https://three4.duczko.com/brand/logo/blink-logo-tagline.svg |
| Black, dark | https://three4.duczko.com/brand/logo/blink-logo-horizontal-on-dark.svg | https://three4.duczko.com/brand/logo/blink-logo-tagline-on-dark.svg |
| Yellow, light grey | https://three4.duczko.com/brand/logo/blink-logo-mono-black.svg | https://three4.duczko.com/brand/logo/blink-logo-mono-black-tagline.svg |
| Orange, the gradient, a photo | https://three4.duczko.com/brand/logo/blink-logo-mono-white.svg | https://three4.duczko.com/brand/logo/blink-logo-mono-white-tagline.svg |

App icon, favicon and profile picture: https://three4.duczko.com/brand/logo/blink-app-icon-dark.svg. There is only this one, on black. Don't round its corners in the file; the phone does it.

The circle alone (https://three4.duczko.com/brand/logo/blink-mark.svg, https://three4.duczko.com/brand/logo/blink-mark-on-dark.svg) is only for icons, favicons and profile pictures. In a page, a slide or a document use the whole logo.

Always:
- Keep free space around the logo on all four sides, as much as the circle is high. Nothing goes in there.
- At least 50 pixels wide. If there is less room, use the app icon.
- Change the size only with width and height together.
- On a photo put the logo on a calm part of the picture.
- To put it into a single file, embed the file as a `data:image/svg+xml;base64,…` address. In slides and documents insert the SVG or the PNG as a picture.

Never:
- Other colors. The word is black or white. Only the circle has the gradient.
- Stretching, turning, stacking the circle above the word.
- Shadow, glow, outline or any other effect.
- The logo in color on orange or on the gradient: the circle disappears.
- Typing "blink" in Ubuntu next to a bitcoin sign.
- A translated tagline. THE EVERYDAY BITCOIN WALLET exists only in English and only as part of the file.

## Colors

| Name | HEX | CMYK | Pantone | For |
|---|---|---|---|---|
| Bitcoin orange | #F18A00 | 0 / 54 / 100 / 0 | 144 C | logo, print |
| Lightning yellow | #FFBE0B | 0 / 29 / 92 / 0 | 123 C | gradient, highlights |
| Sunset orange | #FB5607 | 0 / 76 / 95 / 0 | Orange 021 C | gradient, large areas |
| Venta black | #000000 | 0 / 0 / 0 / 100 | Process Black | letters, print, dark backgrounds |

The gradient: `linear-gradient(45deg, #FFBE0B, #FB5607)`. Yellow at the bottom left, orange at the top right. Always this angle and these two colors.

- The gradient is a large area: a first screen, a card, a sticker. Never a thin bar, never on letters, never smaller than about 200 pixels.
- Letters on orange, on yellow and on the gradient are black. Only headlines stand on the gradient, no long text.
- Orange letters on white are hard to read. Use them only from 24 pixels on.
- Dark backgrounds are pure black.
- Blue, turquoise and purple are not Blink colors.
- If a program can't draw the gradient, use plain #FB5607.

### Colors of the app

| Name | Light | Dark |
|---|---|---|
| `backgroundDefault` | #FFFFFF | #000000 |
| `textOnBackground` | #000000 | #FFFFFF |
| `textPrimary` | #3A3C51 | #FAF9F9 |
| `textSecondary` | #393939 | #E9E8E8 |
| `textMuted` | #8C8C97 | #CCCCCC |
| `textDisabled` | #AEAEB8 | #949494 |
| `neutral` | #E2E2E4 | #393939 |
| `surfaceInteractive` | #ECECEE | #1D1D1D |
| `surfacePressed` | #E1E1E3 | #2B2B2B |
| `surfaceStatic` | #F2F2F2 | #171717 |
| `accent` | #FC5805 | #FFAD0D |
| `error` | #FF5B5B | #FF5B5B |
| `errorBackground` | #FEE2E2 | #7F1D1D |
| `warning` | #E18E02 | #FFC563 |
| `textOnAccent` | #FFFFFF | #000000 |
| `textOnAccentDisabled` | #ECECEE | #1D1D1D |
| `textPlaceholder` | #E2E2E4 | #393939 |
| `borderStrong` | #AEAEB8 | #949494 |
| `surfaceInactive` | #AEAEB8 | #949494 |
| `surfaceFocused` | #E1E1E3 | #2B2B2B |
| `success` | #00A700 | #00A700 |

`surfaceInteractive` is for what people can tap, `surfacePressed` is the same thing while they hold it, `surfaceStatic` is for what only shows something. None of them has a border. The light `warning` is never a color for letters.

## Letters

IBM Plex Sans: https://fonts.google.com/specimen/IBM+Plex+Sans

| For | Size | Line | Weight |
|---|---|---|---|
| display | 68px | 1.0em | 700 |
| h1 | 38px | 1.15em | 700 |
| h2 | 24px | 1.2em | 700 |
| h3 | 20px | 1.3em | 500 |
| body | 16px | 1.5em | 400 |
| small | 14px | 1.4em | 400 |

- Sentence case for headings. No capitals, except in the tagline.
- Text is at least 14 pixels, on slides at least 16.
- Lines of 45 to 75 characters, left-aligned.
- Light (300) only from 20 pixels on. Nothing heavier than 700.
- Numbers in tables: `font-variant-numeric: tabular-nums`.
- Ubuntu Bold Italic exists only inside the logo.
- Don't replace the typeface with Arial, Helvetica, Inter or a system font.

## Space and corners

- Spaces: 3, 5, 8, 10, 14, 20, 30. Larger ones: 60, 90, 120.
- Corners: 12 for cards, fields and pictures. 20 for windows and panels. Buttons and labels are completely round (999).
- Prefer a border or another surface to a shadow. If one is needed: `0 5px 20px rgba(0,0,0,0.10)`, in dark `0 5px 20px rgba(0,0,0,0.40)`. Only one.
- Slides: 1920 × 1080, margin 90. Web: content at most 1200 wide.

## Icons

Phosphor, only outlines: `thin`, `regular` or `bold`. Use `regular` if nothing speaks against it. Never filled, never in two colors, never emoji, never mixed with another set. An icon has the color of the words next to it.

## Buttons in the app

- Round, filled with `accent`. The label is white in light mode and black in dark mode, 20 pixels, bold.
- They stand at the bottom of the screen, one below the other, the most important one on top. Never more than three.

## Pictures

- Real people who use Blink in real places: shops, markets, beaches, streets. Daylight, not posed.
- No gold coins, rockets, hooded figures, charts with arrows, suits or handshakes. No people made by AI.
- No orange over faces, no heavy filters, no text on a photo.
- The app: whole screens in a plain black phone without a brand, light unless the background is dark. Phones never touch each other. Never change words in a screenshot.
- Example account for pictures: `satoshin`, $245.86, 174,726 SAT, $69.42. Never real names, balances or payments.

## Posts for social media

- Black background. One message, one picture, one button.
- The words on one side, on the other side a phone with a real screen of the app, a little tilted.
- One large slanted shape with the gradient in a corner, usually at the bottom left.
- A small line first, then a very large white headline with 2 to 4 words in a line.
- The button is black with white letters and lies on the gradient.
- The logo is small, at the top left: https://three4.duczko.com/brand/logo/blink-logo-horizontal-on-dark.svg

## Stickers and shirts

- Sticker: circle 50 mm with the circle alone, or 75 × 25 mm with the logo. Never below 40 mm for the circle and 60 mm for the logo.
- 3 mm bleed on everything that isn't white. Matte for black and for the gradient.
- Shirt: 200 mm in the middle of the chest, or 80 mm on the left. Cap: 50 mm, circle alone. Embroidery at least 60 mm wide, better in one color.
- Send SVG or PDF to the printer, never a PNG.
- QR codes are black on white with a free edge around them, and every printed code leads somewhere real.

## Words

| We write | Not |
|---|---|
| Blink | blink, BLINK |
| The Everyday Bitcoin Wallet | any other version |
| Bitcoin for the network, bitcoin for the money | Bitcoins, BTC coins |
| sats | Sats, SATS, satoshis' |
| Lightning | lightning, LN |
| Lightning address | LN address |
| on-chain | onchain, on chain |
| Dollar Balance | Dollar Account, USD account |
| Bitcoin Balance | Bitcoin account, BTC account |
| account, for what somebody has in Blink | wallet |
| Stablesats, only for the technology behind Dollar Balance | StableSats, stablesats |
| people new to Bitcoin | newbies |

"Blink is a Lightning wallet" is right: that names a kind of product.

## How we write

- Say the limit in the same sentence as the promise. "Dollar Balance helps reduce bitcoin price volatility, but it does not remove all risk."
- Write for somebody who knows nothing yet. Everything deeper comes behind a "Learn more" link.
- Short sentences. "You" for the reader, "Blink" for the product, "we" for the team.
- A heading names the thing: "Merchant map", "Secure authentication". A short line above it says what it is good for.
- Lists are short, without a period at the end. Steps have numbers, and the word to tap is bold: Tap **Send**.
- Name places and people. Numbers as digits.
- No "unlock", "unleash", "empower", "revolutionize", "magic" or "just". No fear. No "best" or "lowest" without a number next to it.
- No exclamation mark in the app, in a heading, on a button, or next to a fee or a risk.
- If something isn't available everywhere, say where.

## Before you hand it over

- Is every color in this document, in exactly this spelling?
- Is the logo an unchanged file, the right one for its background, with free space around it?
- Are letters on orange and yellow black?
- Is it IBM Plex Sans, at least 14 pixels?
- Does every promise have its limit next to it?
- Did you leave out everything you weren't sure about, and say so?
