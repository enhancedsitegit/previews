# Imperial Decorating & Upholstering: Standard design

Built with the standard-redesign skill, from the same facts and photos as the Essential build in `../imperial-upholstery/` (made by a separate agent with essential-redesign v3). Nothing new was added to the facts; every claim traces to that build's brief.

## Design direction: "the sample book"

The idea comes from the business's own showroom: walls of hanging fabric sample books, each with a punched hole and a label strip. That label card (a small punched hole, a square left edge, a rounded right edge) is the motif. It labels photos, holds the before/after pairs, marks the methods list, the closing steps and the visit address. It carries no claim; it only organises.

- **Type:** Cormorant Garamond (display, italic for quotes) with Hanken Grotesk (text). Display tops out near 92px on desktop; scale ratio about 1.4.
- **Colour tokens:** paper #f6f1e9, paper-2 #ece4d7, card #fffdf9, umber #3b3130, umber-deep #2a2322, wine #6b2230 (from the red velvet in the work photos), action wine #6b2230 for buttons, light brass #d9b979 for accents on dark grounds (Imperial’s sign yellow was dropped after the first blind test called it cheap next to the umber), ink #231c1b, muted #5d5351, line #d8cdbd.
- **Band sequence:** paper hero → umber signature → paper family spread → paper-2 services → wine showroom → paper visit → umber closing → umber-deep footer.
- **Photos as one set:** all corrected together with `scripts/photo_set.py` (light levels and white balance only, no retouching), shown at true size in paper mats because the originals are small (max 864px wide). The old shop photo is set in warm mono.
- **Compositions used:** overlap hero, tabbed signature card, editorial pull-quote spread with a ledger of four generations, index list with a gallery wall, offset photo pair on a colour band, label card for the address, numbered closing cards.
- **Signature section:** "From the frame up": four restorations as tabs (arrow keys, Home/End) with a sample card that holds each before/after pair; the 2013 methods list below as label tags.
- **Motion:** hero photos settle on load (0.7s), sections fade up once when they reach view (never hiding what is already on screen), nav underline follows the current section, all off with reduced motion.

## Facts to confirm with the owner

Same list as the Essential build: hours (the page says to call ahead), whether the 2013–2018 CT Old House quotes may be used, the generations as of today, and the designer's name.

## Checks

Local check.js could not run here because this environment has no browser to install. The page was checked by script for duplicate ids, missing aria targets, missing files and JavaScript syntax, and screenshots were taken in a remote browser at 390px and 1440px.

## Tier test

The test compared the Essential, Standard and Premium builds of Imperial Upholstery. Spring Glen's inputs weren't available, so this build uses Imperial instead. Each round, a fresh reviewer saw unlabelled phone and desktop screenshots in a shuffled order.

| Round | Ranking | Standard vs Essential | Premium vs Standard |
|---|---|---|---|
| 1 to 4 | Premium, Standard, Essential | noticeable, up to close to obvious | noticeable |
| 5 | Premium, Standard, Essential | **obvious at a glance** | noticeable when you look |

**Round 5, what separates Standard from Essential:**

- Colour: restrained burgundy and cream, against Essential's bright yellow.
- Type: one refined serif, against Essential's generic sans.
- Layout care: framed photos with captions and roman-numeral generation columns, against Essential's uneven before/after grid.

**Changes between rounds:**

- The accent moved from a sign colour to wine.
- The hero became a single upright framed photo with no overlaps.
- The stats strip moved inside the first screen.
- Before/after became a two-column card beside portrait photos.
- Decorative dots and dashed rules came out, and the build now uses one corner radius.
- Subgrid and balanced headings were added, and all photos got the same grade.
- In round 5, the dark hero panel was cut to end at the photo, which removed a dead corner and an empty band.

**What the round 5 reviewer still flagged:**

- The stats panel looks a little misaligned behind the photo card.
- The before/after photos are soft, because the source files are small.
