# Imperial Decorating & Upholstering · Premium design record

Built with the premium-redesign skill, on top of everything the Standard build does. Facts, photos and quotes are the same ones the Essential and Standard builds use; nothing new was invented.

## The Premium idea

**The conservation record.** In 2016 CT Old House called Imperial "one of the top choices of museums and private collectors for restoring Colonial and Victorian furniture." The site is laid out the way a museum catalogues an object: plates, figure numbers, entry numbers, labels, a drawing that explains how the thing is made. The founder learned upholstery in Florence, so the display face is an Italian modern (Bodoni Moda, optical sizes) set against Hanken Grotesk for reading.

Source fact for the idea: the 2016 museum quote, and the 2013 list of traditional methods (frame repair, coil springs, horse hair, hand-stitched edges, tufting, nail head trim).

## Stage (first screen)

- Night ground (#1b1514) with an oxblood glow behind the art.
- An arched window holding Imperial's own caning photo, outlined in brass, captioned "Plate I".
- Behind it, a line drawing of a side chair in front elevation draws itself in once on load (measured stroke lengths, 1.6 s, once only; off under reduced motion).
- Headline in Bodoni at display size, second line in brass italic. The museum quote sits under it with a hanging quote mark.
- Four facts across the foot of the stage: 1932, IV generations, one roof, on site.
- Phone: the arch shrinks to a small plate beside its caption; name, promise, quote, action and phone all fit in 390 × 664.

## Type

- Bodoni Moda (opsz axis, normal and italic), self-hosted woff2, OFL. Display at opsz 96, quotes at opsz 20.
- Hanken Grotesk (variable weight) for body and interface.
- Small caps with tracking for kickers; lining numerals in data; hanging punctuation on pull quotes.

## Colour

night #1b1514 · night-2 #251d1c · linen #f2ece2 · vellum #fbf8f2 · brass #b08646 · brass-light #d7b67b · oxblood #5b1925 · action yellow #e4dc3c (taken from Imperial's own trucks and signs, same as the other builds) · ink #1d1716 · muted #5f5551.

Band order: night stage → linen record → night anatomy → linen-2 family → linen services → oxblood showroom → linen visit → night closing → night footer.

## Signatures

1. **The record (before and after).** Four catalogue entries as tabs, each with a compare slider (range input over two photos, keyboard accessible, side by side without JS). The slider nudges once when it first comes into view so people see it moves. Switching entries uses a view transition.
2. **How a seat is built.** A hand-drawn section of a generic traditional sprung seat, with seven numbered parts. Choosing a part dims the rest and shows a one-line explanation. It opens on the coil springs so the drawing reads as explained before anyone touches it. The caption says plainly that it is a generic seat drawn for this page, not one of Imperial's pieces.
3. **The family as a measuring tape.** The four generations hang from a yellow tape marked 1932, 1987 and 2018.

## Illustrations (all drawn for this build, inline SVG)

Fig. 1 side chair elevation (stage) · seat section with seven parts · six service drawings (armchair, spring, cane weave, foam, tufted ottoman, drapery) · three step drawings (camera, notepad, envelope). All are generic objects: no people, no logos, no copies of Imperial's own pieces.

## Page set

- `index.html`: home.
- `antique-restoration.html`: inner page with its own stage (carved armchair photo), periods ledger, the seat drawing, two of the before-and-after entries and the closing. Cross-page view transition where the browser supports it.

## Second language

Not built. Nothing in the inputs shows customers who need one.

## Directions considered and rejected

1. Plain luxury dark site with gold serif: looks like any hotel; says nothing about upholstery.
2. Fabric swatch book everywhere: too close to the Standard build's "sample book" direction.
3. Italian workshop with terracotta and script type: the Florence fact is one line of the story, not the whole of it.
4. Full-bleed photo hero: the photos are 864 px at most and would look soft.
5. Animated 3D chair: heavy, and it would show a chair Imperial never made.

## Facts to confirm with Imperial

- That the seven parts in the seat drawing describe the way they build a traditional seat.
- Showroom hours (the site says to call ahead).
- That they are happy with the CT Old House quotes being used.

## Checks

- Static checks run here: no duplicate ids, every aria target exists, every asset file exists, image sizes match their width and height attributes, scripts parse.
- Looked at in a real browser at 1300 px and at 390 px (frames viewer).
- The essential-redesign check script (Playwright) could not run in this container, so its contrast, overflow and weight checks are still to run. Page weight on disk: 936 KB before unused photos were removed; the home page loads about 300 KB of images lazily plus fonts.

## Tier test

The test compared the Essential, Standard and Premium builds of Imperial Upholstery. Each round, a fresh reviewer saw unlabelled phone and desktop screenshots in a shuffled order. Premium ranked first in every round, but the gap to Standard stayed at "noticeable when you look" and never reached "obvious at a glance".

**Round 5, what separates Premium from Standard:**

- The signature pieces: the arched photo with its line drawing, the drag-to-compare stage and the numbered seat diagram.
- More distinctive type (high-contrast Bodoni with brass italics) and a richer dark hero.
- More detail on each piece, and a strip of key facts under the hero.

**Changes between rounds:**

- The Fig. 1 label was moved clear of the Plate I caption.
- On phone, the piece tabs became a 2×2 grid and the sticky bar now matches the main button.
- In round 5, the compare stage became a large dark mount sized by height, with tabs in a row above it.

**What the round 5 reviewer still flagged:**

- Some empty dark space remains at the top right of the stage.
- The header changes from dark to light on scroll.
- The thin display serif is hard to read at small sizes, and the Fig. 1 label is faint.
- On phone, the sticky bar covers the piece tabs.

**To widen the gap:** push the whole-page art direction further rather than polishing more parts. See section 5 of the standard-redesign skill's `references/tier-test.md`.
