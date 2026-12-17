---
name: standard-redesign
description: Design and build a Standard-plan website for a local service business, a clear visual step up from an Essential site. The result uses the structure and craft of the best-designed websites (one clean sans font, two-part headlines, a proof strip, services as linked cards, interactive before and after, numbered steps, FAQ, a dark closing band, finished hover and phone states), not a fancier or luxury look, while keeping every Essential honesty and quality rule. Use it whenever you are asked to design, redesign or build a Standard site, home page, inner page or preview site for a local business, or to "make it look more professional than Essential". It builds the full page set (up to ten pages: home, service pages, work, about, visit and a free estimate page with the quote form) with page titles and descriptions written for local search. Do not use it for Essential or Premium work, outreach or audits.
---

# Standard redesign

An Essential page is clear, fast and honest. A Standard page is all of that, and it is **built the way the best-designed websites are built**. Put the two side by side and a visitor should say, without being told which is which, that the Standard one looks more expensive, more finished and more professional.

This skill sits on top of `essential-redesign`. **Read `../essential-redesign/SKILL.md` and its references first.** Everything there still applies: the inputs, the research and decision table, the contact paths, the honesty rules, the craft bar, the checks. This file only adds to it, and where the two differ, this file wins. The design detail lives in `references/`:

- `references/direction.md`: what the best sites do, design research, type, colour, shape, and writing the direction (steps A and B).
- `references/composition.md`: the section order and each component, interaction, photos, inner pages and the critique list (steps C to G).
- `references/pages.md`: the page set: which pages to build, the services menu, and the layout of service, work, about, visit and estimate pages (steps E and F).
- `references/motion.md`: the motion and polish layer, with curves, timings, component recipes, reduced motion and a motion check (steps E and G).
- `references/tier-test.md`: how to prove the design is visibly better than Essential, when the skill itself is being tested (step H). Shared with `premium-redesign`.
- `scripts/photo_set.py`: crops, corrects and exports a photo set with one consistent treatment.

## What "Standard" means for the design

Standard is **what the best-designed websites do**, applied to a local business: Stripe, Linear and the best sites in the trade. It is not a fancier or more "luxurious" look. The first Standard test used a serif with italics and wine and brass colours, and the plan owner rejected it as a luxury feel. They want "actual things": structure, hierarchy and interaction. `references/direction.md` §1 lists the techniques.

- **Clean and current.** One sans family in two or three weights, headings set tight and confident, two-part headlines with a muted second half, white and off-white backgrounds, one action colour.
- **Structured for a decision.** A split hero with a pill, two actions and a reassurance row; a proof strip under it; services as clickable cards; a numbered "How it works"; a FAQ; a dark closing band. Essential has a few of these; Standard has all that the business can fill truthfully.
- **Interactive where it shows the work.** Segmented tabs and a drag-to-compare slider for before and after (or a filterable gallery or tabbed menu), an accordion FAQ, the current section highlighted in the header, cards that respond to hover.
- **Finished.** Consistent radii, hairline borders, soft shadows, designed hover and focus states, a multi-column footer, a phone action bar.
- **Smooth.** Quiet, consistent motion in the spirit of Apple's sites: one set of curves and timings, images that fade in as they load, a sliding section indicator and tab thumb, buttons that respond to a press, panels that glide in and leave quickly. Content never fades or slides in on scroll; it is simply there. Nothing bounces, loops or makes the visitor wait, and reduced motion is fully supported.
- **Still honest and fast.** No invented facts, no stock or AI imagery, under the same first-load budget, keyboard-friendly and accessible.

What Standard is not:

- Not a mood. No italic or serif display type, ornaments, seals, textures, gold, or a motif standing in for content.
- Not Premium. Custom illustration, art-directed explainers, page transitions and a second language belong to `premium-redesign`.

## The process

Run Essential's steps 1 to 3 as written (inventory, research, contact paths). Then replace Essential's steps 4 and 5 with steps A to D below, build (E), check (F, G) and hand off (I). Step H is only for testing the skill.

### A. Design research (about 20 minutes)

Read `references/direction.md` §1 and §2. Look at three to five competitors and one or two of the best-designed sites in or near the trade, and note which of the §1 techniques each uses. If you can't browse, say so in DESIGN.md and work from §1. Never invent what a site shows.

### B. Write the design direction

Read `references/direction.md` §3 to §6 and add a **Design direction** section to DESIGN.md before the build: sites studied, the section plan, type, colour tokens, shape and depth, interaction, and what you left out.

### C. Treat the photos as one set

Read `references/composition.md` §4. Run:

```bash
python3 scripts/photo_set.py <photo-dir> <out-dir> --plan photos.json
```

`photos.json` names each photo's crop ratio, its focal point and its slot widths. The script corrects exposure and white balance gently, crops to the ratio around the focal point, never enlarges, and writes WebP at each width the file can honestly fill. It prints a sheet so you can check the set reads as one.

- **Correction only.** Don't change the colour of the work itself (fabric, paint, a finished roof). If a correction shifts it visibly, turn the correction off for that photo.
- **Small photos are a design problem, not a reason for blur.** Show them at their true size in a composition that makes small look deliberate (`references/composition.md` §4).

### D. Plan the signature section

Every Standard page has one **signature section** that lets the visitor see the work and do something with it. For a trade that changes how things look, that is before and after with tabs and a compare slider (`references/composition.md` §5). For others, a filterable gallery, a tabbed menu or a tabbed price list.

### E. Build

As Essential step 6, with these changes:

- **Sections:** follow `references/composition.md` §1, in that order, dropping only what the business can't fill truthfully.
- **Hero:** split layout as `references/composition.md` §2. Primary action and proof visible at 390×664.
- **Icons:** a small inline SVG set in one stroke weight (about 1.8 on a 24 grid), rounded caps. No icon libraries.
- **Interaction and motion:** `references/composition.md` §11 and `references/motion.md`. Add motion last, once layout, copy and photos are right. Content is visible without JavaScript or motion, and a reload halfway down shows everything.
- **Budget:** the same first-load budget as Essential (about 500 KB and 10 requests). One variable font file is the norm.

- **Folder:** build in the folder you were given. If none was given and you're in this repository, use `standard-site-previews/<business-name>/` (lowercase, hyphens), as `standard-site-previews/imperial-upholstery/` is. Keep the brief and working files outside the repository.
- **Pages:** build the full page set in `references/pages.md`: home, a page per main service, and the work, about, visit and estimate pages the business can fill, up to ten. Shared `assets/site.css` and `assets/site.js`, the same parts on every page, and a title and description per page written for local search. A client gets the whole site, never a single long page.

### F. Run the built-in checks

As Essential step 7, using its scripts:

```bash
node ../essential-redesign/scripts/check.js http://localhost:<port>/<folder>/ <out-dir>
```

and a copy of `../essential-redesign/scripts/states_template.js` filled in for this page. If you can't run a local browser, use the browser tools you have to take phone (390×844) and desktop (1440×900) screenshots of every section and every state, and say which checks you could not run.

### G. Critique passes

Standard gets three passes, not one:

1. **Essential's critique list** (`../essential-redesign/references/craft.md` §12), fixed.
2. **The Standard list** in `references/composition.md` §14, fixed.
3. **The motion check** in `references/motion.md` §8, on desktop and phone, and once with reduced motion turned on.

### H. The tier test (testing the skill only)

Skip this on a client build: the business gets its site, not a comparison. Run it only when the skill itself is being changed or tested. Read `references/tier-test.md`. Put your screenshots beside an Essential build of the same business (build one with `essential-redesign` if none exists, and don't hold it back on purpose) and list the visible differences. If someone who knows nothing about the two would not say at a glance that yours looks more professional, it fails. Rework the weakest sections and look again. Sections 5 and 6 of `references/tier-test.md` list what the tier tests taught; build those in from the start.

### I. Hand off

The folder holds one folder per page, `assets/` and `DESIGN.md` with its Design direction, the page list with the search phrase each page is written for, and Facts to confirm. The summary adds one line on the direction and lists the pages.

## Honesty, restated

Everything in Essential's honesty rules holds. Three points matter more at this level, because design can imply things words don't:

- **Photo correction is not retouching.** Fix exposure and white balance; never change the work, remove a flaw from the work, or add anything to a photo.
- **Proof carries only facts.** A stat, pill, badge or check item never holds a word like "certified", "award", "guaranteed", a rating or a number unless the inputs say so. Don't draw anything that looks like a seal or accreditation the business doesn't have.
- **Scale implies importance.** Don't set an unconfirmed fact (hours, a price, a staff name) large, in the proof strip or in the signature section. Large type is for what is true and confirmed.
