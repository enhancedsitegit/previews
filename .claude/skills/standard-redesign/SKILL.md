---
name: standard-redesign
description: Design and build a Standard-plan website for a local service business, a clear visual step up from an Essential site. The result looks custom-made for this one business, with its own design direction, a real type pairing, varied compositions, photos treated as one set, a designed signature section and finished details, while keeping every Essential honesty and quality rule. Use it whenever you are asked to design, redesign or build a home page, inner page or preview site for a local business at the Standard level, or to "make it look more professional than Essential". It covers the design only, not Standard's other features (local research copy, quote forms, page count). Do not use it for Essential or Premium work, outreach or audits.
---

# Standard redesign

An Essential page is clear, fast and honest. A Standard page is all of that, and it also **looks designed for this business by a professional studio**. Put the two side by side and a visitor should say, without being told which is which, that the Standard one looks more expensive, more finished and more professional.

This skill sits on top of `essential-redesign`. **Read `../essential-redesign/SKILL.md` and its references first.** Everything there still applies: the inputs, the research and decision table, the contact paths, the honesty rules, the craft bar, the checks. This file only adds to it, and where the two differ, this file wins. The design detail lives in `references/`:

- `references/direction.md`: design research and writing the design direction (steps A and B).
- `references/composition.md`: the section compositions, the hero, photo sets, the signature section and finishing details (steps C to F).
- `references/tier-test.md`: how to prove the page is visibly better than Essential (step H). Shared with `premium-redesign`.
- `scripts/photo_set.py`: crops, corrects and exports a photo set with one consistent treatment.

## What "Standard" means for the design

- **Custom, not clean-generic.** An Essential page is built from good defaults and the business's colours. A Standard page has a **named design direction** taken from the business's own world, and every choice on the page traces back to it.
- **Composed, not stacked.** Sections take different shapes. Photos, type and colour overlap, bleed and layer. There is real white space, and the page has a rhythm you can see in a zoomed-out screenshot.
- **Typeset, not just styled.** A deliberate pairing with a strong size contrast, display sizes that feel confident, italics and figures used on purpose.
- **One photo set.** Every photo is cropped, corrected and framed the same way, so a dozen phone snaps read as one shoot.
- **Finished to the last pixel.** Custom icons, a motif that ties sections together, designed hover and tap states, gentle motion, a designed footer.
- **Still honest and fast.** No invented facts, no stock or AI imagery, under the same first-load budget, keyboard-friendly and accessible.

What Standard is not:

- Not Premium. Custom illustration, art-directed interactive explainers, compare sliders, page transitions and a second language belong to `premium-redesign`. Don't borrow them to look bigger.
- Not decoration for its own sake. Each added element must come from the direction, and the direction must come from the business.

## The process

Run Essential's steps 1 to 3 as written (inventory, research, contact paths). Then replace Essential's steps 4 and 5 with steps A to D below, build (E), check (F, G) and run the tier test (H).

### A. Design research (about 30 minutes)

Read `references/direction.md` §1. In short:

- Find **three to five competitors** in the same trade and area, and favour those with the best reviews. Screenshot each first phone screen and first desktop screen.
- Find **two references outside the trade** whose world the business shares, such as a museum or conservator for an antiques restorer, or a hospital or a pet brand for a vet. These raise the bar. Don't copy them.
- Write down what the category looks like (so you can stand apart from it), what the best one does well, and what none of them does that this business's evidence would support.
- If you can't browse, say so in DESIGN.md and work from the business's own materials. Never invent what a competitor's site shows.

### B. Write the design direction

Read `references/direction.md` §2 to §6. Add a **Design direction** section to DESIGN.md, before the build:

1. **The idea in one line,** taken from something real in the business's world: an object, a place, a material or a habit seen in the photos or the inputs. For example "the workroom tag" for an upholsterer whose photos show paper tags on every piece. Not a mood like "warm and modern".
2. **Three words** for how it should feel, and three it must not feel like.
3. **The motif:** one graphic device drawn from the idea, used in at least four places (a frame, a rule, a tag shape, a stitch line, a stamp). It replaces decoration; it never carries a fact.
4. **Type:** two families with roles, a scale with a ratio of at least 1.33 between steps, a desktop display size of at least 64px, and where italics, figures and the second family each appear. One sentence on why each family fits this business.
5. **Colour:** 6 to 8 tokens, including a paper (the main light background, which is rarely pure white), a deep brand colour, a second deep or mid colour for contrast bands, one action colour, ink, muted and a hairline. Contrast checked for every pair you use.
6. **Photo treatment:** the two aspect ratios you'll use, the correction (exposure and white balance only), the frame or mat, and how captions are set.
7. **Composition plan:** each section's composition from `references/composition.md` §1, with no two neighbours the same.
8. **Motion plan:** the one load moment and the scroll reveals, with what each explains.
9. **Rejected:** at least three directions or defaults you considered and why they were dropped.

### C. Treat the photos as one set

Read `references/composition.md` §4. Run:

```bash
python3 scripts/photo_set.py <photo-dir> <out-dir> --plan photos.json
```

`photos.json` names each photo's crop ratio, its focal point and its slot widths. The script corrects exposure and white balance gently, crops to the ratio around the focal point, never enlarges, and writes WebP at each width the file can honestly fill. It prints a sheet so you can check the set reads as one.

- **Correction only.** Don't change the colour of the work itself (fabric, paint, a finished roof). If a correction shifts it visibly, turn the correction off for that photo.
- **Small photos are a design problem, not a reason for blur.** Show them at their true size in a composition that makes small look deliberate (`references/composition.md` §4).

### D. Plan the signature section

Every Standard page has one **signature section**, built around what customers praise most (the top of the decision table) and given the richest treatment on the page. It is a designed object, not a heading and a grid. `references/composition.md` §5 has the method and examples.

### E. Build

As Essential step 6, with these changes:

- **Grid:** a 12-column grid on desktop with named compositions, so sections can sit off-centre, overlap and bleed. Content up to about 1240px, with full-bleed bands and photos where the plan calls for them.
- **Hero:** art-directed as `references/composition.md` §2 describes. Bigger type, a treated photo or arrangement, the proof built into the composition, and the same phone rules as Essential (primary action and proof visible at 390×664).
- **Icons:** draw a small custom set (inline SVG) in one stroke weight and one corner style that match the type. No icon libraries.
- **Details:** `references/composition.md` §6 lists what a Standard page must finish: the header, the section openings, the motif, the states, the footer.
- **Motion:** one orchestrated load moment, plus reveals on scroll that are progressive enhancement (content is visible without JavaScript, and a reload halfway down shows everything). 200 to 600ms, transform and opacity only, `prefers-reduced-motion` turns it all off.
- **Budget:** the same first-load budget as Essential (about 500 KB and 10 requests). Two font files is the norm; three if the italic is needed above the fold.

Standard sites can run to ten pages. Build the pages the brief asks for. Inner pages reuse the home page's direction and compositions; `references/composition.md` §7 says how.

### F. Run the built-in checks

As Essential step 7, using its scripts:

```bash
node ../essential-redesign/scripts/check.js http://localhost:<port>/<folder>/ <out-dir>
```

and a copy of `../essential-redesign/scripts/states_template.js` filled in for this page. If you can't run a local browser, use the browser tools you have to take phone (390×844) and desktop (1440×900) screenshots of every section and every state, and say which checks you could not run.

### G. Two critique passes

Standard gets two passes, not one:

1. **Essential's critique list** (`../essential-redesign/references/craft.md` §12), fixed.
2. **The Standard list** at the end of `references/composition.md`, fixed.

### H. The tier test

Read `references/tier-test.md`. Put your screenshots beside an Essential build of the same business (build one with `essential-redesign` if none exists, and don't hold it back on purpose) and list the visible differences. If someone who knows nothing about the two would not say at a glance that yours looks more professional, it fails. Rework the weakest sections and look again. Section 5 of `references/tier-test.md` lists what the first full tier test taught; build those in from the start.

### I. Hand off

The folder holds the pages, `assets/` and `DESIGN.md` with its Design direction and Facts to confirm. The summary adds one line on the direction and the tier-test result.

## Honesty, restated

Everything in Essential's honesty rules holds. Three points matter more at this level, because design can imply things words don't:

- **Photo correction is not retouching.** Fix exposure and white balance; never change the work, remove a flaw from the work, or add anything to a photo.
- **A motif carries no claim.** A stamp, seal, badge or ribbon shape never holds a word like "certified", "award", "guaranteed" or a year unless the inputs say so. Don't draw anything that looks like a logo, seal or accreditation the business doesn't have.
- **Scale implies importance.** Don't set an unconfirmed fact (hours, a price, a staff name) large or in a signature section. Large type is for what is true and confirmed.
