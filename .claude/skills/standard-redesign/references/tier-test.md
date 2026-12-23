# The tier test

The plans are priced apart, so the designs must look apart. This test checks that a Standard page looks clearly better than an Essential page of the same business, and that a Premium page looks clearly better than a Standard one. Both `standard-redesign` and `premium-redesign` use it.

## 1. Build the comparison fairly

- **Same business, same inputs.** Use the same facts, reviews and photos for every tier.
- **An honest lower tier.** If an Essential (or Standard) build of the business exists, use it. If not, build one with that tier's skill and follow it properly. A lower tier held back on purpose proves nothing.
- **The same screens.** For each build: the first phone screen (390×844), the first desktop screen (1440×900), and a full-page desktop capture. Full-page captures (Playwright's `fullPage`) leave embedded maps blank even when they work, and reviewers judge an empty box as broken. Scroll each map into view, wait a few seconds, screenshot that element, and paste it into the full-page capture at the same position.
- **Include the business's current site** when testing Standard. Its owner compares against what they have, not against our Essential. The ranking must put Standard first by an obvious gap over both.

## 2. Look side by side yourself

Put the matching screenshots next to each other and list the **visible** differences a customer would notice, not the ones you know about from the code. Aim for at least eight, spread across: the first screen, type, photos, composition, colour and rhythm, the signature section, details, and the footer.

If a difference only shows in the code or in an interaction nobody screenshots, it doesn't count for this test.

## 3. The blind ranking

Get a fresh reviewer that has seen none of the work and knows nothing about the tiers (a new subagent, with no context but this brief):

- Give it the screenshots under neutral labels (A, B, C) in a shuffled order. Remove anything in the images or file names that says which tier is which.
- Ask it to:
  1. rank the builds from most to least professional-looking, as a small-business owner choosing which to buy;
  2. say for each neighbouring pair whether the gap is **obvious at a glance**, **noticeable when you look**, or **hard to tell**;
  3. name the three things that most separate each pair;
  4. name anything that looks broken, cheap or generic in each.
- **Pass:** the ranking matches the tiers and every neighbouring gap is "obvious at a glance".
- **Fail:** fix the higher tier's weakest areas named by the reviewer (never weaken the lower tier), re-shoot and run a **new** reviewer. Don't reuse a reviewer that has seen an earlier round.

## 4. Record it

In DESIGN.md, add a short **Tier test** note: the builds compared, the reviewer's ranking and gap words, the three separating things per pair, and what you changed between rounds.

## 5. What the first tier test taught (Imperial Upholstery, five rounds)

Every round ranked the three builds in the right order. What moved the gaps from "noticeable" to "obvious" was fixing the things below, so build them in from the start.

**Standard, against Essential**

- **Accent colour:** a refined accent (wine, brass, deep green). A bright sign colour such as yellow on brown reads as a template within seconds.
- **First screen:** one upright hero photo in a frame with a plain caption, and no overlapping cards. A dark panel behind it only where it holds content, ending at the photo's bottom edge. No dead corner and no empty band under it.
- **Stats strip:** keep it inside the first screen, not floating below it.
- **Before/after:** put the photos side by side, both portrait, in one card with a title and a one-line note. Never an uneven grid where one pair stacks and its caption drifts.
- **Ornament:** no decorative dots or dashed rules. One corner radius everywhere.
- **Grid and type:** use subgrid for cards that must line up, and `text-wrap:balance` on headings.
- **Photos:** give every photo the same grade (exposure, white balance, warmth).
- **Header:** on a light stuck header, use a dark button.

**Premium, against Standard**

- **A signature piece no lower tier has:** the drag-to-compare stage, the numbered seat diagram and the line drawing beside the arched photo were what reviewers named first.
- **The compare stage:** make it large and dark, and size it by the viewport's height. Keep each photo's own shape and never force a cropped aspect, because that upscales and crops small photos badly. Put the piece tabs in a row above it, the title top-left and the details bottom-right, and leave no big empty corner.
- **Drawing labels:** keep them clear of photo captions.
- **Phone:** show piece tabs as a 2×2 grid. Make the sticky estimate bar match the main button, and keep it from covering tabs or controls.
- **Header:** the header changing from dark to light as you scroll reads as inconsistent to some reviewers, so keep one look or make the change subtle.
- **Gap to Standard:** this was the hardest gap. It stayed at "noticeable when you look" because Standard was already custom and elegant. To widen it, push the art direction further (a bolder idea for the whole page, more drawn work), rather than polishing parts that are already good.

**Screenshots without a local browser**

`design-tests/imperial-plan-comparison/frames.html` takes `p` (page path from the repository root, for example `design-tests/imperial-plan-comparison/standard/index.html`), `n` (frames), `w` and `h` (frame size), `s` (scale), `a` (an element id to scroll to) and `dy` (extra pixels). The frame shows the page top first and scrolls to `a` only after a few seconds, sometimes 10 to 15. Wait, and take the screenshot again until it has scrolled.

## 6. Round 6: the plan owner's correction

After round 5 the plan owner looked at the Standard build and said it had "fancier fonts and stuff" and was "going in the direction of a luxury feel", which was not what they meant. They wanted "actual things": to study the best-designed, most premium websites and do what they do. The blind test had ranked Standard above Essential, but for the wrong reason: decoration, not structure.

- Judge Standard by **structure and interaction**, not by how expensive the type looks. The tier test question is "does this look like a professional, well-designed site?", not "does it look like a luxury brand?".
- Round 6 rebuilt Imperial Standard with one sans family (Hanken Grotesk), a split hero with a pill, two actions and a reassurance row, a proof strip with four stats, six linked service cards, before and after with tabs and a drag-to-compare slider, three numbered steps, generation cards, press quote cards, a visit card, an accordion FAQ and a dark closing band. (Round 8 below found that this went too far the other way.)
- Build bugs from that round: browser default margins on `figure` and `blockquote` indented photos and quotes by 40px; nav links and the header button wrapped at 1440px; the H1 at 66px ran to five lines; the proof-strip quote was repeated in the press section; a `footer` element inside a quote broke Essential's script, which looks up the first `footer` on the page to hide the phone bar. Use `div class="by"` for quote attribution.

## 7. Round 7: smoothness

The plan owner liked the round 6 direction and asked for smoother, Apple-like motion with attention to detail. What came out of it, now in `references/motion.md`:

- Smoothness comes from consistency more than from effects: one small set of curves and times across every component.
- Moving indicators (nav pill, tab thumb) read as more finished than backgrounds that snap between items. Place them once without a transition, or they slide in from the left on load.
- The plan owner then rejected scroll-triggered fade-ins outright as overused ("every time I see it I cringe"). They and the hero entrance came out. Smoothness lives in the interactions: the nav pill, tab thumb, slider, presses, FAQ and panels.
- A lazy-image fade inside a compare slider shows both photos at once. (Image fades were later dropped altogether, §11.)
- Hover movement belongs behind `(hover: hover) and (pointer: fine)`.

## 8. Round 8: identity, the pitch and the gates

A review of the round 6 and 7 Imperial Standard site against the Essential pages found it tidy but generic: one neutral sans, an eyebrow and a grey half-headline on every section, identical icon cards, 01/02/03 steps, a dark rounded closing panel and small grey text. It had less personality than the Essential page of the same business, which used the shop's own yellow and a serif headline. An owner would have called it "better, marginally". It also shipped with bugs a gate would have caught: sideways scroll on phones from the menu button, phone and email links 21px tall, eleven photos shown above their file size, and the word "None" printed in the hero caption of four service pages.

What changed in the skill:

- **Art direction from the business's identity** (`direction.md`): a concept drawn from their sign, logo, premises and trade; photography leading; type at real scale; a list of template tells to count on the screenshots. Serif and display faces are allowed when their identity calls for them; a borrowed luxury mood still isn't.
- **A toolbox, not a section order** (`composition.md`): the first-screen contract (name, what and where, rating with count, the main action, Directions for visit businesses, a real photo), hero forms chosen by the photos, rhythm rules.
- **The owner pitch** (`pitch.md`) with the audit of the current site (`scripts/audit_site.js`), and **local search** done from Google's own words (`local-search.md`).
- **Gates** (`scripts/site_check.js`): every page through Essential's `check.js`, plus leaked text, titles, H1s, links, structured data and phone numbers across the site.

## 9. Rounds 9 and 10: a second business, built from the name alone

Two fresh builders got only the skill and the business's name and town (a walk-in shop with a booking app, a dated site, few readable reviews). A blind reviewer ranked four home pages: both Standard builds first and second ("hard to tell" between them), then Essential ("noticeable when you look"), then the current site ("obvious at a glance"). It called the better Standard build "levels ahead" of the current site.

- **Against the current site the skill delivers.** The pitch, the gates and the first-screen contract did their jobs: every measure and quote checked out, and the audit found problems the owner can verify (notices covering the first phone screen, hidden hours that disagree with the visible ones, a builder's demo page still linked).
- **Against Essential it is not yet obvious.** What the reviewer named as the gap, both ways: the Standard build with a dark branded hero, a rating band of its own and a large, sharp story photo beat the one with a rating card floating over the hero photo; the Essential page's dark story section, with its photos and timeline, beat the Standard build's soft enlarged photo. These are now in the critique list (`composition.md` §13, item 2), the proof rules for few or old reviews (§3) and the template tells (`direction.md` §9).
- **Two builds of one business look alike.** Same photos, same identity, same device. That is expected; the swap test across businesses is what matters.

**Round 11**, a third fresh build after those changes, with a new blind reviewer over four home pages: it met the new item 2 (photos edge to edge in four places, the rating as a large number in a band of its own, the founder's portrait large), and still landed level with the earlier Standard build ("hard to tell") and a step above Essential ("noticeable when you look"). Again "levels ahead" of the current site. The reviewer's marks against it were craft, not structure: condensed headings whose word spaces collapsed, a hero photo with privacy-blurred faces shown large, a sentence explaining a button, an inset photo a few pixels short of its column, and a rating band with no customer words (no review text was readable). Those are now in `direction.md` §5 and §7 and the critique list. Reviewers also disagree from round to round on the same parts (a quote set into the photo grid was a template tell to one, a strength to the next), so one round's ranking between two similar Standard builds is noise; the gap to Essential and to the current site is the signal.

## 10. Round 12: a third business, with the first-screen trial

A fresh builder got only the skill and the name, town and phone of a workshop with a showroom, whose current site is a recent template build (a dated notice over the hero, the phone number 16 screens down on a phone, stock photos on service pages). The builder tried five first screens beside a plain baseline (`direction.md` §11) and chose a colour field: the dark surface behind a large serif H1 and the rating, with their best close-up photo running to the screen edge. A new blind reviewer ranked four home pages: the new Standard build first, "obvious at a glance" above an older Standard build of the same business, which was level with its Essential page ("hard to tell"); the current site last, "obvious at a glance" below. It called the new build "levels ahead" of the current site and the quickest to act on from a phone.

- **The trial step is what changed the result.** The three earlier builds of another business, made without it, all chose a big split on a light page and landed one step above Essential. This one chose a different kind of first screen and was the first to clear Essential by an obvious gap.
- **What the reviewer still marked were craft slips:** an empty gap inside the rating band on phones, the hero photo repeated as the first gallery tile, a scanned archive photo with its scan edge showing, a gallery whose columns ended unevenly, a service thumbnail showing another service's work, and a soft logo. They are now in the critique list (`composition.md` §13, items 8, 13, 14 and 15) and `direction.md` §8.

**Round 13**, back on the first business with the first-screen trial: the builder chose a colour field (dark brand colour, the logo large in the hero, the shop at work running to the edge), and the reviewer called that hero the most striking of the four. It still ranked second, "noticeable when you look" behind the earlier Standard build and the same above Essential. What cost it: the desktop header had no logo (it had moved into the hero), the home page showed one photo of the work against the other build's filterable gallery of eleven, and a thin band of the section colour sat between the hero and the next section on phones. Now in `direction.md` §8 (the logo in every header), `composition.md` §5 (a set of the work on the home page) and the critique list (item 13). With few, small photos and no readable review text, this business's builds have stayed one step above Essential; the business with a rich photo set cleared it by an obvious gap.

**Round 14**, the same business again with the logo and the work-set rules: the reviewer called it against the earlier Standard build "hard to tell" (the earlier one slightly ahead on finish, this one ahead on character: the heritage headline and a large rating band), and again a noticeable step above Essential and levels ahead of the current site. The marks against it were finishing, not structure: two near-identical dark shades where the header met the hero, gallery tiles of mixed heights, a quote whose typo was the first thing read, the full week of hours twice, an arrow on every button and dark bands in most sections. Now in the critique list (items 5, 8, 9, 13 and 15). Four builds of this business have landed within one step of each other: with its few, small phone photos and no readable Google review text, the photos set the ceiling, and the next gain for a business like this comes from better photos (new ones from the owner, or a visit), not more rules.

**Round 15**, a third business (a vet clinic) from the name alone: ten pages and a pitch, every gate passing, quotes all verified. The blind reviewer ranked it first, "levels ahead" of the current site and "noticeable when you look" above the Essential page. The marks against it came from the skill, not the builder: following the old rule for a small logo file, it showed the logo's mark and retyped the name (the reviewer: "the owner will notice their logo has changed"); the hero led with a cat at a window rather than the vet with a patient (the Essential page's hero); a rating band filled a phone screen with one number while a hundred dated reviews were available; the team sat behind tabs; empty decorative arches and stock-style service icons. Now in `direction.md` §3 and §8 (the logo whole), the best-photo rule (people lead where customers choose people), `composition.md` §3 and §5 (compact rating with dated quotes; every team card at once) and the critique list (items 5 and 13).


**Round 16**, the vet clinic again with those changes: nine pages and a pitch, every gate passing, every quote verified. The logo was used whole and the hero led with the vet holding a patient. A new blind reviewer over four home pages ranked it first: "hard to tell" above round 15 (it won on the hero, the team shown at once and a service list made for the business; round 15 kept an FAQ and a closing band in view), round 15 "noticeable when you look" above the Essential page, and "levels ahead" of the current site. The marks against it were finishing: a second hero photo shown as a thin strip cut by the screen edge, a team photo cropped through the face on phones, a slogan of theirs as the hero lead and another over a payment table, a link left alone in an empty column, and review tabs wrapped into a block of buttons on phones. Now in `composition.md` §2 (the lead) and the critique list (items 8, 13 and 14). Like the barber shop, this business's photos are small and few, and it has landed one step above Essential twice; the business with a rich photo set cleared Essential by an obvious gap.

## 11. Against the best-designed sites in the trade

The plan owner then asked how Standard compares with the best-designed sites, not only with Essential, and to keep going until it is level. A study page for the vet clinic was rebuilt by hand five times and judged blind beside the home pages of two funded national vet chains and a dental chain known for its design, by two fresh reviewers each round: a design director (scores, tiers, the ten costliest differences from the best site, and photos scored apart from design) and an owner reading as a customer (ranking, three expensive and three cheap things per site, which they would call from on a phone). Map areas were excluded, since maps don't load in captures.

How it went: the first round scored it 6 against 8, with the first comment about motion and stickers; by the last, the director scored its design 7.5, level with the best site's 7.5, and put the whole page second of four (7 against 8, the gap being photography: 4 against 9.5). The owner ranked it a close second, ahead of one national chain, said the gap to the first "is something you'd only notice by looking closely", and picked it as the site they would call from on a phone. The three changes they named to close the rest were a photo shoot, a proper logo and recent reviews: none of them design.

What moved the score, and is now in the references:

- **Taking things away.** Scroll-linked effects, fades, zooms, card lifts, cut-out people and a pattern behind the map all cost points; each removal gained them (`motion.md`, `direction.md` §7 to §9).
- **The sharpest photo leads.** A playful selfie at hero size was called "the weakest single thing, seen at a glance"; the same photo at portrait size beside the reviews about that person read as warm (`direction.md` §7).
- **One meaning per shape and one use of the tint.** Pills for what you press, arches for people, square for the rest; the light brand tint as one band, not behind every section (`direction.md` §8, §9).
- **Hairline cells over cards.** Facts, steps and the visit details in edge-to-edge cells read as finished; floating cards of one height with empty bottoms read as a template.
- **Phone detail.** The hero facts as one-line rows, so the address is on the first screen; short tab labels so the tabs fit one row; a big split that stacks below 900px instead of becoming a strip (`composition.md` §1, §2).
- **Small slips cost more than their size:** a dark sliver of something at the photo's edge, an empty band between two hairlines, a quote band with an empty third, light grey body text.

What design can't fix: phone snapshots set the photo score, and two reviewers in a row named them first. When the photos are the gap, say so in the pitch (`pitch.md`): the owner's next gain is a photo session, not more design.

**Round 17**, a fresh build of the vet clinic after §11's lessons went in, judged twice. Against Essential and the current site, a new blind reviewer ranked it first: "noticeable when you look" above the Essential page and "levels ahead" of the current site (the previous Standard build fell below Essential this time; reviewers vary). Beside the best-designed sites, a design director put its design at 6.5 against the hand-built study's 8 and the best site's 8.5: same content, same photos, so the gap was craft the skill hadn't spelled out. Bold display serif at large sizes; arches cutting the tops of heads; a colour-field hero with two small snapshots and holes beside their captions; all the photos spent in the hero and the team, then five sections of text; white cards floating in coloured bands; uneven gaps between sections; the hero's claim repeated as the next heading; a font credit in the footer; tabs running off the phone's edge. The builder also missed the listing's cover photo because its attribution wasn't visible until the photo was opened. Now in `direction.md` §5, §7, §8 and §9, `composition.md` §2 and §11, `motion.md` (tabs), the gate (tabs) and Essential's `gather.md` step 3.

**Round 18**, a second fresh build after round 17's lessons: it found the listing's cover photo, set the display serif light, showed the people whole beside their quotes and used hairline lists and cells. Against Essential and the current site it again ranked above both ("noticeable when you look" above Essential, "levels ahead" of the current site), level with round 17 ("noticeable", in round 17's favour this time). Beside the best sites, a new director put its design at 6 against the study's 7.5 and the best site's 8, with Small Door's at 5. What all three reviewers named: pale tints on pale tints with nothing dark until the footer; a light book serif that "lacks punch" at display size; the hero photo hanging 60px below its panel; the awning left in the crop; a soft logo shown at two thirds of its file width; a lone filler thumbnail; process steps behind tabs. Now in `direction.md` §3, §5, §6 and §7 and `composition.md` §2 and §7. Reviewers disagreed on one thing: one preferred the people in the first screen, two preferred the sharper photo, so that rule stands.

**Round 19** kept a dark teal hero and medium serif from round 18's lessons and added a visit chooser. It ranked first against round 18, Essential and the current site. Beside the best sites, an owner's-eyes reviewer found it "hard to tell" from the study and would book from it; a director put its design at 5.5 against the study's 7. What both named: arches at six sizes, photos at about 180px, a centred heading over left-aligned buttons, a flag above the cat in the hero, and a soft logo. The empty column they saw under a portrait was sticky on the live page (full-page captures show sticky columns at their start). The layout faults are now measured at 1440 by `site_check.js`.

**Round 20** passed every one of those checks. It ranked first again ("noticeable when you look" above round 19, "levels ahead" of the current site), and on owner's eyes it came third of four, above Small Door and "hard to tell" from the study. The director put it at 6 (design 6) against the study's 7 (7.5) and Small Door's 7 (6.5): "about one point" below the study, "not a different league". What was left: a band of flag still in the crop (the builder thought it couldn't go without the ears; a squarer crop proves it can), no hours in the first screen, three near-identical pale backgrounds, the same left-ruled quote six times, a "See … →" link under every service, a font credit in the footer, and the portrait at full phone width. All are now in `direction.md` §6, §7 and §9, `composition.md` §1, and the gate.

**Round 21**, a transfer test after six rounds on one clinic: a barber shop the skill had built for before, from the name alone. Against that earlier published Standard build, its Essential page and its current site, an owner's-eyes reviewer called it "hard to tell" from the earlier build (which had found two old quotes and more photos this run's research couldn't reach), clearly above Essential and "levels ahead" of the current site. A director scored it highest of the four, 7.5 (design 8), against the earlier build's 7, Essential's 6 and the current site's 2.5, and said it would beat most local barber sites but not the best-known shops without a real photo shoot. What both named: the open-now status four times on a phone, a rating band talking to past customers, no Book in the phone header, link icons on every button, and a colon habit in the copy. Now in `composition.md` §1, §3, §8 and §11, `direction.md` §9 and the gate. The empty column they saw beside the price list was sticky.

**Round 22**, after the studio's owner put the live vet and barber first screens side by side and called them a template. A blind reviewer agreed: the round 20 vet and round 21 barber first screens scored 5 out of 5 for sameness ("the same template with the colours changed"). The skill then named that layout as the house default, asked for the hero to be built from what only the business has, and the gate flagged it. Fresh builds for both businesses broke it on desktop: the vet opened on a two-colour field for dogs and cats, the barber on a strip of the shop floor with a dark panel over it, and the same reviewer ranked them the two most designed around their own business. Both also won their tier tests: the vet first on owner's eyes against the live build (7 for design, 7.5 overall, against 7.5 and 7.5), and the barber first with design 7.5 and overall 8, the best barber score yet, against the live build's 7 and 7.5. On phones all five still opened with one stack (a photo strip, the headline, ruled fact rows, two pills), and the reviewer called the fact rows and the pill pair the studio's kit. Now in `composition.md` §1 ("The phone screen has its own form too") and the first-screen step in `direction.md` §11, with the colour-seam rule in §2.

**Round 23** tested the phone change with fresh builds of both businesses. Each phone screen took its own form (the vet type-led with a portrait beside the rating and one Book button, the barber a large photo with the headline panel over its foot), and a new blind reviewer put the pairs across businesses at 1 to 3 out of 5 for sameness on desktop, but still 3 on phones: the same three fact lines worded the same way on every site (stars and "N Google reviews", a green "Open now until 6pm", the street and "Directions"), the Call and Book header and the headline formula were what remained. The status wording is now the business's own (`say` in `assets/open-now.js`, `composition.md` §1). Neither build beat round 22: the vet was "hard to tell" from it (design 8 against 7.5, overall 7.5 against 8), and the barber lost, 7 against 8, on an empty-chair hero, no readable review text and a retired founder shown larger than the owner. The round 22 barber had read its review text by giving its browser a desktop user-agent string, which `../essential-redesign/references/gather.md` now rules out; the round 23 builder kept to the limited view.
