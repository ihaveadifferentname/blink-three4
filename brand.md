# Blink brand rules

State of 2026-12-11. For AI agents and everybody who makes something for Blink: slides, pages, posts, prints, documents, code.

- All values in one file: https://three4.duczko.com/brand/tokens.json
- Everything in one download, also as a skill: https://three4.duczko.com/brand/blink-brand.zip
- The same for people, with pictures: https://three4.duczko.com/brand

The parts "Black shows, white explains", "Drawings" and "Templates" are new (2 January 2027). Use them; our designer still has to check them.

## The most important rules

1. Never make up a value. Colors, sizes, spaces and corners come from this page or from `tokens.json`. If something is missing, take the nearest value and say so. No own tints, no shades.
2. Never draw the logo. Not as SVG paths, CSS shapes or text. Take one of the files below and don't change it. If you can't load the file, stop and ask for it.
3. Choose the background first, then the logo that belongs on it.
4. Say what Blink does in short, plain sentences, and say the limit in the same sentence.
5. Look for a template first (at the end of this page) and change only the words and the picture.
6. Blink's website has a playful version with animals, blue, purple, turquoise and green areas and letters with a black edge. That's an experiment and not the brand: never take anything from there, unless somebody asks for the playful look by name. Then, and only then: https://three4.duczko.com/brand/playful.md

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
- Most of a page is black and white. Orange is rare: that's why people see it.
- One orange for each background: #FFAD0D on black, #FC5805 on white, for the button and for the one thing that matters in a picture.
- Green (#00A700) means dollars or "done". It is never there just to look nice, and a check mark is never orange.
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

32 icons as files: https://three4.duczko.com/brand/icons/, for example https://three4.duczko.com/brand/icons/storefront.svg. Others from Phosphor, only outlines: `thin`, `regular` or `bold`. Use `regular` if nothing speaks against it. Never filled, never in two colors, never emoji, never mixed with another set. An icon has the color of the words next to it.

## Buttons in the app

- Round, filled with `accent`. The label is white in light mode and black in dark mode, 20 pixels, bold.
- They stand at the bottom of the screen, one below the other, the most important one on top. Never more than three.

## Pictures

- Real people who use Blink in real places: shops, markets, beaches, streets. Daylight, not posed.
- No gold coins, rockets, hooded figures, charts with arrows, suits or handshakes. No people made by AI.
- No orange over faces, no heavy filters, no text on a photo.
- The app: whole screens in a plain black phone without a brand, light unless the background is dark. Phones never touch each other. Never change words in a screenshot.
- Example account for pictures: `satoshin`, $245.86, 174,726 SAT, $69.42. Never real names, balances or payments.

- A phone is tilted by at most 8° on black and stands straight on white. Never a made-up screen.

## Black shows, white explains

| Background | For | What is in the picture |
|---|---|---|
| Black, with the card | posts, covers, app stores, the head of an email | a real screen of the app in dark, or one big number |
| White | slides, guides, one page, the text of an email | one drawing, or a real screen in light |

- One claim and one picture each time. If you can't name the picture in five words, it is two pictures.
- A headline is a sentence that says something: "Find shops that take bitcoin", not "Merchant map".
- The card: the gradient on a rounded rectangle, tilted by 5°, corners of 5 % of the width of the picture. It lies in a corner at the bottom, goes over the edge on two sides and covers about a third. Always this form.
- No text on a screenshot or on a photo.
- One button at most: round, in the orange of the background, with black letters. On the gradient black with white letters.
- The logo is small and in a corner, in one series always in the same one.

### Posts

1600 × 900, 1080 × 1080, 1080 × 1350, story 1080 × 1920. One small line in #FFAD0D, then a white headline with 2 to 5 words, at least 9 % of the height of the picture. On the other side the phone, on the card. Or one number as large as possible with one line below it. An explanation in several pictures is white.

### Slides

1920 × 1080, margins 90. The frame always stays the same, only the picture changes:

1. Where we are, in capitals, 24 pixels, bold
2. The claim, 76 pixels, bold
3. One picture, about 1664 × 380
4. One or two short explanations, 32 pixels, each one begins with a bold word
5. The sentence that people remember, 40 pixels, bold

Nothing is smaller than 24 pixels. The story is in the notes of the speaker. A chart only when the form of the numbers is the point. The cover is black, with one word of the title in #FFAD0D.

### App stores, one page, email

- App store: one benefit for each picture, at most two lines. The card runs through the whole row.
- One page: A4, white, black head with the logo, at most three parts, one button.
- Email: 600 pixels wide. Only the head is a picture, everything else is real text. Arial or Helvetica if IBM Plex Sans is missing.

## Drawings

For an idea that has no screen. 12 are ready, each for white and for black (`-on-dark`): https://three4.duczko.com/brand/drawings/blink-sending.svg, and in the same way `getting-paid`, `saving`, `fees`, `fast`, `keys`, `shops`, `places`, `one`, `waiting`, `growing`, `not-yet`.

- Flat shapes, black lines (white on black), 7 wide on 300 × 220, round ends. Corners 12. No shadows, no gradients, no 3D, no emoji, never an icon made big.
- One thing is orange. Dollars and "done" are green.
- People are a circle over a round body, without faces and hands: black for us, grey (#AEAEB8) for the others, orange for the one it is about.
- Dashed lines mean "not yet" or "gone".
- Words stand next to a drawing, not in it.

## Templates

Change the words and the picture, keep the rest. Every SVG has real text in IBM Plex Sans and exists as PNG, too.

| For | File |
|---|---|
| Posts with a phone | https://three4.duczko.com/brand/templates/blink-post-wide.svg, `blink-post-square`, `blink-post-high`, `blink-story`. Without words: `blink-post-wide-empty.png` and so on |
| A number | https://three4.duczko.com/brand/templates/blink-number.svg |
| An explanation in three steps | https://three4.duczko.com/brand/templates/blink-explain-1.svg, `-2`, `-3` |
| Slides, eight layouts | https://three4.duczko.com/brand/templates/blink-slides.pptx |
| App stores, 1242 × 2688 | https://three4.duczko.com/brand/templates/blink-store-1.svg, `-2`, `-3` |
| One page, A4 | https://three4.duczko.com/brand/templates/blink-one-pager.svg |
| Email | https://three4.duczko.com/brand/templates/blink-email.html, its head: `blink-email-header.svg` |
| Backgrounds | https://three4.duczko.com/brand/backgrounds/blink-gradient.png, `blink-card.png`, `blink-pattern.jpg` |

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

About Blink, short: "Blink is the everyday Bitcoin wallet. Send and receive bitcoin, usually in seconds."

Longer: "Blink is the everyday Bitcoin wallet. You can send and receive bitcoin over Lightning, have a Bitcoin Balance and a Dollar Balance, and find shops on a map that take bitcoin. It started in 2020 as the Bitcoin Beach Wallet in El Zonte, a surf town in El Salvador."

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
- Is only one thing in the picture orange, and green only for dollars and "done"?
- Does every picture say one thing, and can you name it in five words?
- Does every promise have its limit next to it?
- Did you leave out everything you weren't sure about, and say so?
