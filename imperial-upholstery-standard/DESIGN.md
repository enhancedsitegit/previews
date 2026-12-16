# Imperial Decorating & Upholstering: Standard design

Built with the standard-redesign skill, from the same facts and photos as the Essential build in `../imperial-upholstery/` (made by a separate agent with essential-redesign v3). Nothing new was added to the facts; every claim traces to that build's brief.

## Design direction (round 6): built like the best-designed sites

Rounds 1 to 5 used a "sample book" direction with Cormorant Garamond italics and wine and brass colours. The plan owner judged it a luxury feel, which was not the goal, so round 6 rebuilt the page around the techniques that Stripe, Linear and Benchmade Modern (a custom upholstery maker) share. The old version is in git history.

- **Sites studied:** stripe.com (two-tone headlines, two calls to action, proof strip, big stats, cards as links), linear.app (bold statement plus muted continuation, quote cards with name and role, closing band with two buttons, multi-column footer), benchmademodern.com (numbered "how it works", reassurance facts, reviews, hours and contact in the footer).
- **Section plan:** sticky header → split hero (pill, two-part H1, lead, two buttons, three check items, caning photo with caption chip) → proof strip (2016 quote and four stats) → six service cards that start an estimate → before and after with tabs and a drag-to-compare slider → three numbered steps → family (old shop photo, Rob's quote, four generation cards) → three press quote cards → showroom visit card → FAQ accordion → dark closing band → four-column footer, with a phone action bar.
- **Type:** Hanken Grotesk only (one variable file). H1 up to 60px at weight 650 and −0.035em; H2 up to 48px; body 17px.
- **Colour tokens:** bg #ffffff, bg-2 #f6f5f2, ink #141210, ink-2 #3d3935, muted #6c665f, line #e6e2db, action brick #a1381f (tint #fbf1ee), dark #171513.
- **Shape and depth:** pill buttons, tabs and pills; 12px cards; 20px photos and panels; hairline borders with a soft two-layer shadow.
- **Interaction:** cards lift and their arrow moves on hover; tabs work with arrow keys; the compare slider is a range input over the photos (drag, click or arrow keys), side by side without JavaScript; FAQ uses details and summary; the header highlights the section in view; sections fade up once, never hiding what is already on screen; all motion off with reduced motion.
- **Left out:** logo strips (Imperial has no client logos it can show), ratings (none in the inputs), video, and anything decorative.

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

## Motion and polish (round 7)

The plan owner asked for "cleaner smoother animations, nothing crazy but attention to detail, think the smoothness of Apple designs." The motion layer follows `.claude/skills/standard-redesign/references/motion.md`:

- **Curves and times:** five named curves (arrive, move, sheet, colour, leave) and four times (press 0.16s, hover 0.24s, move 0.42s, enter 0.9s). Leaving is always faster than arriving.
- **Hero:** text rises 14px in sequence, 60ms apart; the workroom photo settles from 1.06 scale over 1.6s and is never invisible.
- **Header:** translucent with a 20px blur; a pill slides behind the nav link of the section in view.
- **Reveals:** sections and card groups fade and rise 24px once, cards 70ms apart, using `translate` so hover still works.
- **Images:** lazy photos fade in as they load, except inside the compare slider.
- **Before and after:** a dark thumb slides between tabs; the new piece fades in; the slider nudges once to show it can be dragged and stops at the first touch.
- **Press and hover:** buttons scale to 0.97 on press, cards lift 4px with a slow photo zoom on mouse hover only.
- **FAQ:** answers open by height and fade where the browser supports it.
- **Panels:** the menu and estimate panel glide in over 0.5s and leave in 0.22s; menu links arrive 30ms apart; form steps slide in 12px.
- **Reduced motion:** everything is visible with no movement; fades and colour changes stay.
