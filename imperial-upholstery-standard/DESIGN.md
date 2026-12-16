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

See the round notes added after the blind ranking.
