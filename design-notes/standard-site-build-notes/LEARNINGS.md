# What we learned, round by round (seed for a reusable skill)

Each entry: what was wrong -> what fixed it -> the rule to reuse.

## Rounds 1-8 (summary)
- Unconfirmed phones/hours on the page -> flag them, remove live claims like "answering now" -> Only owner-confirmed facts; everything else goes on OWNER-QUESTIONS.md.
- Long review walls -> cards open with name, job, date and the strongest sentence in bold, clamp ~5 lines with "Read the full review", swipe on phones -> Reviews are scanned, not read.
- Sticky action bar covering the form it points to -> hide the bar while the form is on screen -> A sticky CTA must never duplicate or cover the thing it leads to.
- Two "Send a photo" buttons in one view -> one per layout -> Max two competing actions per view.
- Form without a confidence moment -> "What happens next" panel beside it -> Every form says what happens after Send.
- Hours badge that claimed "open now" without data -> day-aware wording ("Open today until 5 PM") -> Time-sensitive claims must be computed, never hard-coded.
- Call dock shown while the page's own Call button is visible -> show it only when the main Call is off screen -> Never show the same action twice on one screen.

## Round 9
- **Correct is not the same as beautiful.** Each round, compare the full page side by side with a top-rated competitor's screenshot before calling it done.
- Every section had the same weight (heading, row of boxes, underlined link), so nothing stood out. Fix: one dark statement band per page (Elite financing, JTB family, FC reviews), bigger desktop h2s (36-44px), section spacing of 80-96px on desktop, body text capped at 60ch. Rule: vary the weight of sections and give each page one band that dominates.
- Underlined "See all..." links ended every section and read like a wiki. Fix: move them into the section header, right-aligned, or make them a real button. Rule: no more than two plain end-of-section links per page.
- Review cards had uneven heights, one card wasn't truncated when the others were, and phone meta lines wrapped with a leading "·". Fix: same structure in every card (name / job / stars + source and date / bold line / clipped text / button pinned to the bottom), stretched to equal height. Rule: never start a line with a separator. Put meta on its own lines.
- Elite's hero did six jobs: badge, headline, call, picker, image and a 5-box stat strip. Fix: headline, day-aware subline, Call + Book, one proof line and a photo. The problem picker became its own "What's going on?" section right below. Rule: a hero gets one message, two actions and one proof line.
- The headline hard-coded "24 hours Monday to Saturday" while the badge said "Open today until 5 PM" (Sunday). Fix: take the hours claim out of the headline and generate the subline from the day. Rule: write anything time-based once, from one source.
- Photo gaps: when the owner hasn't supplied or cleared a photo, design the slot anyway (labelled "Photo requested from ..."), put the request on OWNER-QUESTIONS.md, and never fill it with stock.
- A design note can conflict with the brand direction (rounded corners on a square-cornered brand). Keep the brand rule and say why.

## Round 10
- **A missing asset never shows as a placeholder to the public. Design the no-photo state to look finished.** Round 9's "Job photo to come" boxes made First Choice look worse than having no slots at all. Fix: First Choice went back to typographic rows; Elite technicians got monogram circles. Requests go on OWNER-QUESTIONS.md only.
- Without photos, a page wins on type and colour: a 72px condensed headline, the two actions side by side, and a proof column (rating, 24/7, years, licensed) behind an orange rule.
- Don't repeat a fact in two places in the same view (Elite: badge and subline both said "open until 5 PM"). Each piece of hero copy gets its own job.
- Show a low-resolution image no bigger than its native size, in a frame, rather than blown up and blurry.
- Each brand gets one secondary-link style (weight, colour, arrow or gold underline) instead of browser underlines, and review headers get one right-aligned link on the score's baseline.
- Phone footers: contact and hours first; long link lists collapse into accordions (open by default on desktop).
- Check class names before adding one: JTB already used `.sl` for the slider section, and a new `.sl` link turned into a dark block.
- An inline script that toggles content must run after that content. Moving an element below its script silently broke the seasonal note.

## Round 11
- Strong section boxes lose their meaning when they repeat. FC had three 3px boxes in a row. Fix: keep the heavy box for the form only; the seasonal note became a solid sage band; the trust row uses thin dividers. Rule: one heavy-box component per page, and it marks the main action.
- One page-tone change gives rhythm: Elite's problem tiles now sit on a white band across a pale page.
- Count how often the page states hours and phone number (FC said 24/7 or hours 10 times). Keep header or dock, hero and footer, and cut the rest.
- A low-resolution owner photo can be upscaled 2x (Lanczos) with light sharpening: honest, and visibly crisper at the same display size. Keep the original file.
- Phone fold: the main button must be on the first screen. Shorten captions on phones (keep "Slide to compare") and move seasonal notes below the buttons, before you change the brief's order.
- Brief vs reviewer: when a reviewer asks to undo something the owner explicitly keeps (JTB's before/after first), keep it, fix the reviewer's underlying complaint another way, and say so.

## Round 12 (interactive states)
- Screenshot the states nobody screenshots, every round, on a phone: menu open, empty-submit error, selected option, last step, wrong input, success.
- Errors need more than red text: an outlined group, an icon, a scroll to the group with focus on its first option, and the message clears as soon as it's fixed. Optional groups never get the error outline.
- The selected state must be unmistakable: tint fill, a 2px brand border, and bold text, not just a filled radio.
- Radio tiles under 420px are one column of 56px tiles. Two columns wrap the labels.
- Sticky call bars hide while a form is on screen, on every site, not only the one where it was first noticed.
- Phone menus get group labels, a smaller face for company links, and the main actions pinned at the bottom. Opening a sheet from inside another sheet must close the first one.
- Success screens should promise a response time only once the owner confirms it. Until then, state the call-back number and open hours.
- An underline breaks under an arrow with a margin. Make the arrow inline-block so only the text is underlined, or use one border on the whole link.

## Patterns that earned a favorite
1. A real before/after or job photo is the first image. On phones it sits above the fold, under the headline.
2. The brand promise is written as a concrete consequence, placed beside a real team photo.
3. For emergency trades, phones get a giant phone block with the hours directly under it.
4. Service cards are borderless and photo-first, with all their links on a shared baseline.
5. Financing is one big monthly figure in a dark band, with the button beside it.
6. With no photos, use big proof numerals and typography. Never show placeholders.
7. Problem-first rows in plain type ("What is your tree doing?") instead of a service grid.
8. The booking sheet starts from the problem the visitor tapped and echoes their answers back on every step. Choice steps are tap-to-advance chevron rows with no Continue button: one interaction model per flow, with Enter/Space for keyboard users.

## Round 13 (finish states)
- Every interactive element needs three designed states: hover (quiet, about 200ms, a 1.03 image zoom or a border plus lift), pressed (1px down, a darker fill and an inset shadow; never `filter`, which also dims white text), and keyboard focus.
- Focus rings must not use the error colour or the action colour. Use the brand's dark colour on light bands and white on dark bands, and check one link in each band.
- When a field in error has focus, replace the outline with a soft halo in the error colour. Two stacked lines (border plus ring) look like a mistake.
- Use `text-wrap: balance` on headings, legends, success titles and short card descriptions (it only works on block elements, not inline spans), and `text-wrap: pretty` on paragraphs. Keep number pairs together with a no-break space ("26+&nbsp;years") and compound words with a non-breaking hyphen ("in&#8209;home").
- Option lists in a sheet are single-column rows of 64px or more: icon, label, hint, chevron. A 2-column grid wraps labels on phones.
- Success screens get a check mark in the brand's shape: a square gold tile, a square orange block, or a round tint. The "this is a preview" line goes in a small muted note box at the bottom.
- `prefers-reduced-motion`: one global rule that removes transitions and animations, plus resetting any hover transforms.
- To take before shots, serve the previous commit from a git worktree on a second port. When screenshotting a pressed button, move the mouse off it before releasing, or the click fires and navigates away.

## Round 14
- Don't mix interaction models in one flow. If rows advance on tap, the step has no Continue button and no "pick one" error. Size the sheet so every option shows without scrolling on a 664px-tall visible phone screen.
- A pressed state has to differ from hover: move it 1px, darken it further and add an inset shadow.

## Project context (from saoud, 2026-12-14)
- These are partner makeovers at Enhanced Site's Standard tier. They're shown on enhancedsite.com as real work and handed to the owners to launch, so they must be portfolio-quality and launch-ready. They are not cold pitches.
- Target look by tier: J.T. Burke premium; Elite mid-market leaning premium; First Choice mid-market.
- Lesson for the skill: ask for the business model and the price tier before designing, because they set how polished and restrained the page should look.

## Round R1 rebuild (real URLs and new homepages)
- Write a DESIGN.md per site before rebuilding, and give each site a different architecture, signature component and motion personality. Get the reviewer to approve them first; it caught problems (overlapping H1s, fake signatures, invented job numbers) before any code existed.
- Hash-routed one-file sites should become one real URL per page: a small build step that splits the pages, writes titles, descriptions, canonicals, OG tags, BreadcrumbList, a sitemap and a 404, and redirects old `#/` links. Keep the original file as the source so nothing is lost.
- Never show a photo above its native width. Cap the container at the file's pixel width.
- "By the numbers" bands only take confirmed facts. Anything waiting on the owner stays in normal text, never in giant numerals.
- Seasonal content: one date function in the business's own time zone, setting a single attribute on `<html>` before first paint. Test each season by faking the clock.
- Overshoot (springy) easing only on small objects. Large blocks and text move with a plain ease.
- Share images (1200×630), favicons and touch icons are rendered from HTML in the brand's fonts with the business's own photos, then checked in a contact sheet.
- Every site folder gets a LAUNCH.md: noindex off, robots, preview footer line, real form endpoint with tel/mailto fallback, owner sign-off.
- Tap-target checks must skip hidden menus and inline text links, and must measure the brief's own number (48px), not a generic 44px.

## Round R2 (reveals, head tags, subpages)
- Scroll reveals must never hide content. Check element positions at load and on scroll, resize and pageshow (a browser can restore a page already scrolled down), and add a time-out that reveals everything. Test by reloading already scrolled halfway down the page, not only by scrolling from the top.
- Never animate a fact. A count-up can be caught mid-way ("477" when the real number is 479) in a screenshot or by a reader. Show the confirmed number as it is.
- The build check must verify the head of every page: canonical, OG image and favicon. The homes went out without them because only the subpages were checked.
- Subpages are built from the home's shell (header, footer, scripts) with one content file per route and one shared sub.css per site. Changes to the shell then reach every page, and each site keeps its own template: JTB editorial with a quiet consultation rail, Elite cards with a sticky Comfort Concierge, First Choice a job sheet with a sticky orange call block (which comes first on phones).
- Reuse the business's own wording for subpage copy and check each claim against the source with grep before publishing.
- A width cap added for content (`.w{max-width}`) also caps full-bleed bands that share the class. Look at every band edge-to-edge on a wide screen after a layout change.
- Check every route for text at the window edge (x<16 at 1440): a partial cut from a larger page can leave a loose line outside its band. standard-site-build/check_edges.js does this and found 4 leaks on an old build that the other checks missed.

## Round R3 (bars, retina, separators, checks as code)
- Remove every count-up on every site in one pass and grep for the hook (`data-count`). Fixing one site and forgetting the others is how it came back.
- Sticky phone bars: show them only after the hero's own buttons have scrolled away, and hide them while a closing call-to-action or the footer is in view. If the brand is call-first and the bar is always on, remove the other call buttons from the first screen (header Call, rail call block). Hide the bar whenever a menu, sheet or dialog is open.
- Anything that answers a tap (town check, FAQ, filter) must land above the bar. Scroll the answer to mid-screen if it would end up in the bottom 110px.
- Retina: every photo file must be at least 1.5× its CSS width. With srcset, `naturalWidth` is divided by the density, so measure the real file width (load `currentSrc` into a new Image). If no bigger file exists, show the photo smaller rather than soft, and ask the owner for a bigger one.
- Separators (/ · |) belong to the item after them, drawn absolutely in the gap so hiding one never re-flows the line. A small script hides the separator on any item that starts a new line.
- The router sets `document.title` from a route table; a 404 has no entry and fell back to the home title. Check titles after scripts run, not just in the HTML.
- A class name used on one page (`.creds`) collides with the shell's styles on another. Prefix new subpage classes, and look at every new component on a page that has the shell CSS.
- Header bands need their page's own object on the right (the offer ticket, the payment figure, the map, the photo). If a page has nothing real to show, use a compact strip.
- Customer quotes with typos: show a verbatim excerpt and mark skipped text with an ellipsis. Never correct the customer's words.
- Line length is in characters, not `ch`: a narrow face at 14px fits about 80 characters in 58ch. Measure characters per rendered line.
- Links inside sentences get vertical padding (14px top and bottom) so their tap area reaches 48px without moving any text.
- standard-site-build/checks.js now runs count, title404, img, sep, bar and edge checks over every route. Run it before every send.

## Round R4 (path rewrites, revealed text, honest pixels)
- A path rewriter has to handle every candidate in a srcset, not just the first match after `srcset="`. Test what each density actually downloads (1x, 2x and 3x): a 2x desktop and 3x phone pass never request the 1x file, so a broken first candidate stays hidden. checks.js now requests every src/srcset URL on every page and fails on anything that isn't a 200.
- Text revealed by a tap (town answers, accordions) inherits its colour from wherever the widget is placed. Moving a widget into a dark header turned a dark answer white on its pale box (1.1:1). Set the colour on the answer itself, and check contrast after every scripted tap, not only on page load.
- When a list gets a new look, check for older rules on the parent section (`.f-area li`) that still match. A more specific old selector silently wins. Look at the result on both widths before saying it's done.
- A screenshot tool may cache by file name. Save each new capture under a new name, or you'll review the old image and think a fix did nothing.
- Upscaled photos are fine for sharpness at the size they were shot for, but they aren't real detail. Show them no wider than the original's width and ask the owner for the originals. Don't let an image-size check pass on invented pixels.
- Don't repeat one number in the H1, the lede and a stat block. Let the H1 make a claim in words and the stat block carry the numbers.
- Information that sits in a rail on desktop (hours) disappears or floats loose when the rail collapses on phones. Move it into the header as a meta line instead.
- `text-wrap: balance` must go on the base rule. Putting it only inside a media query does nothing at other widths.

## Round R5 (typesetting rules as code, photo handoff)
- Phone numbers must never break. Wrap every number in body text in a no-wrap span at build time (skip the head, scripts, styles and attributes), and check with a Range over each number that it has one line box.
- `text-wrap: pretty` alone barely helps: 53 short last lines became 51. A small script fixes the rest. For each block of 6+ words whose last line is under 90px it tries `balance`, and if that isn't enough it joins the last words with no-break spaces. It reruns on resize, after fonts load and after taps. A last line that is one whole link (a call to action) is fine.
- Measure line boxes from text nodes only. A padded inline link adds an element rect that looks like an extra line.
- A separator glyph alone in a text node between two links is invisible to a check that looks only inside that text node. Compare it with the neighbouring elements' line boxes. Better still, don't use a glyph between links that can wrap: use a gap, and stack them on phones.
- Join optional parts in data ("Google review · Tree removal") so a separator only appears between two parts that exist.
- A site-wide banner must earn its height on phones: one line that links to the page with the details. Hide it on the page it links to.
- When a page's purpose is a list (service areas), the list comes first on phones, even if other pages lead with the conversion card.
- Count your own scratch files before `git add -A`. Screenshots written to the repo root were committed once.
- Give the owners a photo list: every slot, what it should show, its shape, the smallest source width (2× the display width) and which current photos are upscaled.

## Round R6 (keep-together without side effects, pages that replace empty photo slots)
- A span added at build time inherits every `.x span` rule on the page. A `.bn` span for business names picked up First Choice's big-number style. Keep words together with `&nbsp;` when that's enough. When a span is needed (phone numbers), give it `style="all:unset;white-space:nowrap"` so no page rule can restyle it.
- A flex button treats each text node and span as its own item. "Call" + space + a number span becomes two items with gap *plus* a space, so the gap looks doubled. Wrap the whole label in one `all:unset` span so the button sees one item.
- A check for gluing phone numbers must climb past inline parents and measure the real gap from the last glyph to "(". Fixed bars have no `offsetParent`, so test visibility with `getClientRects()`.
- Relative dates ("3 months ago") and business names wrap badly. Join them with no-break spaces at build time.
- Reusing a class for its script hook (`.rvl` for the filter) also brings in its layout. Override the layout on the new component, or give the script its own hook.
- When the owner hasn't supplied photos, don't publish empty frames. Build the page from what is confirmed: verbatim review excerpts with ellipses marking cuts, the job type, first name and initial, the relative date and a link to the full review. Keep the photo slots in PHOTO-LIST.md.
- A guarantee reads as real when it's set as a document: the clauses word for word, numbered, the licence number at the foot. Don't add a signature or other details the owner hasn't given.
- An inline text link can reach a 44px hit area with vertical padding and an equal negative margin. The text doesn't move.
- Run screenshot scripts from the scratchpad. `.gitignore` now drops root-level PNG and JPG files as a backstop.

## Round R7 (in-page anchors, one primary action, one typographic voice)
- A hash router that calls `scrollTo(0,0)` on every `hashchange` breaks every plain `#id` link. The browser scrolls to the anchor, then the handler yanks the page back to the top. On static pages, only scroll to the top when the visible page changes, and let `#id` hashes use native scrolling. Click-test every in-page link at desktop and phone sizes (the `anchors` check). Nobody notices this from screenshots.
- `scroll-padding-top` must match the header that's actually sticky. A leftover 80px from an old sticky header lands anchors 80px low once the header scrolls away.
- A shared phone rule that promotes Call to the filled first button is right on service pages and wrong on a page whose job is something else (careers: Apply). Give that page its own class, and keep the primary action the same at every width.
- A select whose first option is a long real value looks broken when it's truncated. Start with a "Choose a …" placeholder, mark it required and give it an error message like the other fields.
- Ticks mean "included". Don't use them to list roles or places. Use plain hairline rows, and a definition list for facts (label, then value), without body text that repeats the label.
- Balance short blocks only (≤3 lines). On a long paragraph it narrows every line, and the block stops matching its neighbours.
- One document, one voice: if the clauses are serif, the steps under them are serif too.
- A centred eyebrow with a place name should break between the parts (business on one line, place on the next), never inside the place.

## Round R9 (speed, and pages that only state what's true)
- Measure speed on a throttled phone (Slow 4G, 4× CPU, DPR 3) before calling a site premium. Screenshots don't show a 5-second hero.
- A preload has to name the exact file the `<img>` will pick. Preloading the 1x file while srcset picks a 2x file at DPR 3 downloads both and starts the real hero late. Better still, give the hero one honest candidate and put `fetchpriority="high"` on it.
- Upscaled "-hd" files cost three times the bytes and add no detail. Phones at DPR 3 always pick them. Show the real file at 1×, and let the image-size check allow those files by name until the originals arrive, with a note in PHOTO-LIST.md.
- WebP at q78 halves the small photos and takes 25–35% off the big noisy ones, with no visible loss at 200%. Keep OG images as JPEG.
- A logo shown at 180 CSS px doesn't need a 420 px PNG. A 360 px WebP is 16K instead of 75K.
- Check a font change visually before taking the saving. Dropping Source Serif's optical-size axis saves 71K but makes the display headings heavier and wider, and adds a line to the hero H1. Keep the axis; `display=swap` keeps it out of the way of LCP.
- A `perf` check catches regressions: no image fetched in two sizes, above-the-fold images ≤250K, no image over 200K, LCP is text or a fetchpriority=high image.
- A map that has to say "not exact" is a weak idea. Replace it with numbers you can stand behind and label how you got them (straight-line miles from a named point, rounded), sorted nearest first.
- Don't put a row of four names under a photo of four people unless you know who is who. It reads as a caption. Set the names as one line, and caption the photo without names.
- An area link that opens a separate quote page has to carry the area in the URL (`?area=`), because a click handler on the old page can't fill a form on the new one.
