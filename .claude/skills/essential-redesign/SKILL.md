---
name: essential-redesign
description: Design and build an Essential-plan website for a local service business that has no website, or one roughly ten or more years out of date. The result is one launch-quality home page. Its structure comes from what that business's customers weigh before choosing, built only from the business's own facts, reviews and photos, with professional craft. Use this whenever you are asked to design, redesign, make over or build a home page or preview site for a local business at the Essential level, including trades, clinics, shops, salons, studios, garages and firms. Also use it when you are given just a business's name and location and asked to make its site (the skill gathers the facts, reviews, ratings and photos itself), or handed a business's facts, reviews and photos and asked for "a site", even if the word Essential isn't used. Do not use it for Standard or Premium work, for prospecting for businesses to approach, for outreach emails or for audits.
---

# Essential redesign

This skill turns a local business's real facts, reviews and photos into one home page. The page should make a visitor think "I trust them" and then make getting in touch effortless. Read it all once before starting. It is short on purpose; the detail lives in `references/`.

## What "Essential" means

- **Who it's for:** a business with **no website**, or a site that hasn't been meaningfully updated in **about ten years or more**. Signs of that are no phone layout, stale facts, buried contact details and a dated look. For them, a clear, fast, trustworthy page is a big step up.
- **What it is:** one home page, a single static file with in-page sections, ready to launch except for the facts still waiting on the owner.
- **How it's made:** one solid pass through the process below: research, plan, build, the built-in checks, one critique pass, fix, stop. There are no repeated review rounds; those belong to the higher plans.
- **What it is not:** the ceiling. Standard and Premium go well beyond this, and this skill doesn't define them.
  - Don't describe Essential work as premium.
  - Don't pad it with showpiece effects to make it look bigger.
  - Its value is clarity, trust and easy contact, made with real craft. A visitor should never think "basic HTML site".

## The idea that drives every decision

Every visitor to a local business's site is asking two questions in order:

1. **Should I trust them?**
2. **How do I get started?** That means call, book, text, drive there, ask for a quote, or whatever this business supports.

The answers depend on the business.

- What makes someone trust a dentist (gentle, explains things, takes my insurance) is not what makes them trust a tow service (fast, answers at 2 AM, fair price).
- It is not what makes them trust a roofer either (photos of finished roofs, warranty, clean-up).

So **the content and the order of the page come from research on this business's customers** (step 2). They never come from a previous project.

## Not a template

- No section list, section order, palette, typeface or signature element carries over between projects.
- `references/example-tony-marzano.md` shows the *reasoning* on one business, a plumber. Its sections, colours and fonts belong to that business.
  - Read it to see how evidence became decisions.
  - Don't open that project's HTML or CSS for layout or styling.
- **The sameness test.** Run it after the plan and again at the end:
  1. If you swapped the names, would this plan fit a business in a different trade? If yes, it isn't built on this business's evidence.
  2. Compare your first phone screen with the example's, which is described in words in `references/example-tony-marzano.md`.
     - Some shared function is expected: what they do, proof, and the main action, near the top.
     - What must differ is how this business's proof is shown, the kind of headline, and the composition. For example, don't put a small line above a headline just because the example had one.
     - If yours reads as the same page with new words, rework it from your decision table.

## Inputs

**Given only a name and location?** Then gathering is your job: follow `references/gather.md` first. It is a short, fixed checklist (the business's website, its Google listing, its own social pages, Yelp), not open research. It confirms the right business, collects the rating and count, readable reviews and the business's own photos, and writes the brief.

You should have:

- **Facts:**
  - name and trade;
  - services;
  - area served;
  - address and whether customers come to them;
  - hours;
  - phone numbers;
  - which contact channels they actually support (texts? online booking? walk-ins? email?);
  - licences and memberships;
  - year founded;
  - owner and staff names;
  - published offers and prices;
  - their own words about themselves.
- **Reviews:**
  - each review word for word, with reviewer name, date, rating, source and link if you have them;
  - the overall rating and count, with the date you read them.
- **Photos:** their own, plus their logo.

If something is missing, don't invent it.

- Design around the gap.
- Put the question in the **Facts to confirm** list in DESIGN.md.
- A page can be excellent without staff photos or prices. It can't survive a made-up fact.

## The process

### 1. Inventory what you have

- **Read every fact.** Note contradictions, for example two different review counts or two coupon values.
  - Pick one source of truth for each.
  - List the other in Facts to confirm.
- **Make a contact sheet of the photos:** `python3 scripts/photo_sheet.py <photo-dir> <out-dir> [--brand <logo-or-other-brand-image>]`.
  - It prints each file's pixel size and the largest width it can be shown at (file width ÷ 1.5). It also flags files whose real format differs from their name, such as a `.png` that is really WebP. Convert those by content.
  - With `--brand`, it also prints the main colours of the logo, sign, ad or van photo you pass. It measures the whole image, so crop a photo of a van or sign to the painted area first, or sky and tarmac will top the list. Colours it marks neutral (greys) are for text and lines; take accents from the rest.
  - Look at the sheet and write one line per usable photo, saying only what is visible.
  - Mark which photos are strong enough for the hero.

### 2. Research what this business's customers weigh

Read `references/research.md`; it has the method and sourced figures. In short:

- **Name the buying situation.** How urgent is it? Where does the service happen (their home, the shop, remotely)? Is it one-off or ongoing? How visible are prices? How risky is it, and is it regulated? How does the customer feel?
- **Mine the reviews.** Run `python3 scripts/review_tally.py`. If you have a rating and count but little or no review text, the rating is still your proof: show it with its source and count (gather.md, section 4). If there are few reviews or none, use the "If there are few reviews, or none" section of research.md instead. Never fill the gap.
  - Read 15–20 reviews first, then choose the themes and count them.
  - Count which staff are named.
  - Collect the strongest sentence from the best reviews.
  - Note what customers compare the business against.
- **Add published evidence where it really applies.** Use the sourced figures in research.md, and cite them.
- **Write the decision table.** For each customer question, give the evidence, the answer the page gives, and where it goes. Then rank the rows.
  - The top one or two answers go in the first phone screen.
  - The rest set the order of the page.

### 3. Map the ways to act

- **List every channel the business really supports,** then rank them for this situation:
  - urgent → call first;
  - planned and considered → quote or book;
  - customers come to them → directions and hours;
  - appointment-based → book.
- **Decide whether getting there is part of the action.** Go back to step 2's buying situation: where does the service happen?
  - **Customers come to the business** (a clinic, a shop, a salon, a garage, a showroom). Picture a visitor who likes the page and the reviews and decides to go. They must be able to open the place in Google Maps in one tap, from anywhere on the page. If they have to search the name in Maps themselves, the results can put a competitor or a paid Maps ad in front of them. So:
    - the first phone screen shows the street and town, with a "Directions" link that opens Google Maps;
    - the phone action bar carries Directions next to the main action;
    - the menu shows the address and Directions near the top;
    - the location section has the address, Directions, a map that loads only when scrolled near, and parking and the entrance if known, and it sits as high as its rank in the decision table.
  - **The business comes to the customer** (a plumber, a cleaner, a mobile groomer). Show the area served instead. The address can live in the footer and the JSON-LD.
  - **Both** (a shop that also does house calls): follow what the reviews and facts show most customers do.
  - The link format and the map embed are in `references/craft.md` under "Location and hours".
- **If the business already books or quotes through a working online system** (a booking app, a scheduler, a quote tool), that is the request path. Link to it and let the label say where it goes ("Book on our booking page", or "Book online" with a small leaving-the-site icon and the destination in its accessible name), not a sentence under the button. A plain hosted form they use for requests (JotForm, Google Forms) is not such a system: build the request form, and ask in Facts to confirm where its requests should go at launch (that form's inbox or an email address). Build the preview form when there's no such system, or when the inputs don't give a stable link to it (one carrying a session code isn't stable). If your job doesn't let you open the link, go by what the inputs say about it. Either way, list the choice in Facts to confirm.
- **First screen:** the primary action plus at most one secondary.
- **The header** keeps the primary action. A compact header button doesn't count against the first screen's limit.
- **The first phone screen must show proof, not only claims.** That means something a visitor can see or check: the rating, a real photo of the work clearly in view (not just its top edge), or a credential with its number.
  - If this business's strongest proof is visual (before/after pairs, finished work), let some of it be visible on the phone before any scrolling.
- **On phones, a sticky action bar:**
  - appears only after the hero's own buttons have scrolled away;
  - hides over forms, the closing call-to-action band, the footer and any open panel.
- **Every service or offer row leads to the action, with that service already filled in.**
- **Urgent cases are steered to the fastest channel.**
- **Forms ask only for what the business needs to reply.** In a preview, the form never claims anything was sent.

### 4. Choose the look from the business

- **Colour:** take it from their logo, signage, vans, uniforms or premises. Use 4–6 named tokens.
  - Reserve one colour for the primary action, so that colour comes to mean "do this".
- **Type:** at most two families, chosen for this trade and this brand, and self-hosted.
  - You might echo the feel of their wordmark, or contrast with it on purpose.
  - Write one sentence on why each fits.
- **Photos:**
  - Use their real photos only, with the best one in the hero.
  - Captions say only what is visible.
  - Never use stock or AI images.
  - Never show a photo above its usable width.
  - If there are no good photos, let type and colour carry the page instead of placeholders.
- **One signature element.** Build it from this business's most distinctive trust evidence found in step 2, not from an effect. Keep everything else quiet.
- **Check the plan against the generic defaults** in `references/craft.md`, and change anything that is a default rather than a choice.

### 5. Write DESIGN.md (short)

Keep the reasoning to one or two screens. The decision table and Facts to confirm can run as long as they need to. It should cover:

- the job of the page;
- who is reading and in what situation;
- the decision table;
- the ranked contact paths;
- the colour and type tokens with their reasons;
- a phone first-screen sketch;
- the section order, with one line of evidence for each section;
- the signature element;
- what you rejected as generic, and why;
- **Facts to confirm**.

### 6. Build

Build in the folder you were given. If none was given and you're in this repository, use `essential-site-previews/<business-name>/` (lowercase, hyphens), and keep the brief and your working files in a scratch folder outside the repository: only the page, `assets/` and `DESIGN.md` are delivered. The page is `index.html` plus `assets/` (`fonts/`, `img/`). Put the CSS and JS inline in `index.html`. The page is small, and that saves requests. `assets/` holds only fonts and images.

Other projects' folders and notes in the same repository (other businesses, LEARNINGS files, owner-question lists) aren't inputs, so leave them alone. Everything this job needs is in the skill and the brief.

- **Plain HTML, CSS and a little vanilla JS.**
  - No frameworks, CDNs, widgets, trackers or icon fonts.
  - Use inline SVG for icons.
- **Fonts:** self-hosted woff2. A variable font, or only the weights you use.
- **Photos:**
  - WebP, sized to their slots, with `width` and `height` set.
  - Lazy-load everything below the fold; give the hero image `fetchpriority="high"`.
  - Photos about 1,000px wide or more get a second, smaller size via `srcset`. Smaller photos get one file.
- **First load budget:** about 500 KB and 10 requests at most for what the first screen needs: HTML, CSS, JS, fonts and eager images. `check.js` measures this and lists lazy images the browser fetched early separately.
- **Head:** a title, a meta description, `noindex, nofollow` (it's a preview), a favicon (an SVG data URI is fine) and LocalBusiness JSON-LD with real facts only.
- **Forms:** the preview has no backend.
  - Every button that opens a form is a real `mailto:` or `tel:` link underneath, so it still works without JavaScript.
  - Connecting the form for launch goes in Facts to confirm (see `references/patterns.md` §6).
- **Components and states:** follow `references/craft.md`. Copy behaviour code from `references/patterns.md`, which covers the slide-over panel, the sticky bar, filters and step forms. Restyle it to fit this business.
- **Copy:**
  - Use the business's own words first.
  - Buttons say what happens ("Call (555) 010-0199", "Book a cleaning"), never "Submit" or "Learn more".
  - Write in sentence case and keep numbers exact.
- **Preview notes:**
  - Put a footer line saying this is a preview of a proposed new website.
  - Any form's success screen says nothing was sent.

### 7. Run the built-in checks

1. Serve the folder (`python3 -m http.server <port>` from its parent).
2. Run `node scripts/check.js http://localhost:<port>/<folder>/ <out-dir>`. It writes screenshots at phone, tablet and desktop widths plus `report.md`. The report covers:
   - console errors;
   - sideways scrolling;
   - broken or under-sized images;
   - small tap targets;
   - heading order;
   - missing alt text;
   - text contrast;
   - critical first-load weight;
   - what is in the first phone screen;
   - whether a call link stays reachable while scrolling.
3. Run `python3 scripts/verify_quotes.py <reviews file> <folder>/index.html [--also <facts or press files>]`.
   - It checks every `<blockquote>`, `<q>` and `[data-quote]` against the reviews word for word, with "…" cuts in order. It also checks that the reviewer's name and year sit next to each quote, and prints each review's rating.
   - It lists any other curly-quoted text it couldn't check, so put every quote in one of those elements, including a short one inside a bio or caption.
   - Fix every FAIL. A FAIL means the words on the page aren't the customer's.
4. Copy `scripts/states_template.js`, fill in this page's selectors, and run it.
   - It already checks:
     - Esc and focus return;
     - the sticky bar's timing and its button contrast while shown;
     - the focus ring at every tab stop, and its contrast;
     - reduced motion.
   - List every other way into a panel in `CONFIG.flows`, such as service rows or a menu link that opens the form.
   - Add this page's own form steps in `pageSpecific()`, and states outside the panels (filters, a header that changes on scroll, live regions) in `extra()`. Screenshot each state on a phone:
     - menu open;
     - each step of any form;
     - an empty submit, a fixed error and success;
     - a filter changed;
     - the sticky bar shown and hidden.
5. Look at its screenshots, including the two focus shots it saves: one control focused on a light band and one on a dark band. The script measures the ring's contrast, but only your eyes can tell if it is easy to see on both.

### 8. One critique pass, then fix

- Look at the screenshots, not the code. Go through the critique list at the end of `references/craft.md`, the sameness test and the honesty rules below.
- Write the findings as must-fix and should-fix, fix them, and run `check.js` and `verify_quotes.py` once more.
- Then stop. Essential is one careful pass, not endless polishing.

### 9. Hand off

The folder should contain `index.html`, `assets/` and `DESIGN.md`, with Facts to confirm inside DESIGN.md. Finish with a short summary:

- what the research found;
- how it shaped the page;
- the check results;
- what still needs the owner.

## Honesty rules

These are not negotiable, because the owner will be judged by every word on the page.

- **Every fact comes from the inputs.**
- **Reviews are quoted word for word:**
  - keep the typos;
  - mark cuts with "…";
  - use the reviewer's name as given;
  - show the source and date;
  - link to the original when you have the link;
  - if the source system mangled characters, such as apostrophes dropped ("I m", "who s") or `&amp;` left in, restore only those characters. Never change a word, and say so in DESIGN.md. Prefer quotes that need no repair.
  - `scripts/verify_quotes.py` checks every quote on the page against the reviews (step 7).
- **Never invent anything**, including:
  - testimonials, ratings or counts;
  - prices, guarantees or warranties;
  - response times, awards or years in business;
  - staff names;
  - "family-owned" or "locally owned";
  - "best in town", or any other claim the inputs don't support.
- **Photo captions describe only what is visible,** plus what the inputs state about that photo. A caption supplied with the photo counts as a fact from that source, so keep close to its wording. Don't add dates, places or stories nobody gave you.
  - Quote text inside a photo (a sign, a van, a label) only if you can read every word of it at full size. Otherwise describe it ("the old shop sign") without quoting it.
- **Facts from older sources.** The page is the business's own site on its launch day, and the owner approves it before then. So:
  - **The business's own facts** (its services, its team as listed on its own pages, its policies, its founding year) go in the present tense, as the business last published them, as long as nothing in the inputs contradicts them. Each one that could have changed (who works there, prices, how fast they reply, offers) also goes in Facts to confirm.
  - **Don't put "as of 2022" on the business's own facts** in headings, bios or photo captions. A new site that dates its own team reads as stale on its first day, which is the very problem it replaces. The Facts to confirm list is where that check belongs.
  - **Dates belong on evidence from other people:** reviews, press, awards. There the date is part of what's claimed.
  - **Leave off what is contradicted or clearly over.** Examples: two sources with different hours, a holiday notice, a pandemic-only measure. Say how to find out instead ("Call for current hours") and list it.
  - **Durations:** a lower bound stays true while the thing continues, so "over 10 years with us" from an old bio can stay if the person is still listed. An exact count goes stale ("in business 25 years"), so turn it into a start year ("since 1998") or drop it.
  - **Staff bios** keep to the role, how long they've been there, and what customers say about them. Leave out personal details from old bios, such as school or plans, especially for junior staff. They date fast, and the page doesn't need them.
- **People only customers or the press name** (they're not on the business's own pages, or the inputs say they left):
  - Quote them with the source and date ("Dana Reyes, in the Valley News, 2019").
  - Don't present them as today's staff.
  - List the question in Facts to confirm.
- **Offers and discounts.** An offer goes on the page only when the inputs say what the customer gets (an amount, a percentage, a free item, a named package with a price) and nothing suggests it has ended. Show it exactly as published, with its terms, next to the service it applies to, and list it in Facts to confirm.
  - A vague or old one ("NEW reduced prices!" from years back, "ask about our specials", a coupon with a past expiry date) stays off the page: a visitor who calls for a deal that isn't there blames the business.
  - Turn it into a line for the owner in Facts to confirm instead, as an opportunity: "Your old site announced reduced prices for annual visits. Tell us the current offer and we'll show it beside wellness exams."
- **Time-sensitive claims** like "open now" are computed from the real hours, or left out.
- **Anything the inputs don't state, or state in ways that conflict,** goes in Facts to confirm, not on the page.
  - That includes hours, prices, service areas and ratings.
  - The one exception is a dated, attributed quote, which stays true as a quote.
- **The page speaks as the business, never as the researcher.** How you found things stays in DESIGN.md: which site you read a review on, mirror sites, approximate dates, what was blocked, "the reviews we read". A visitor on the business's own site should never see that. On the page a review shows the name, the source, the year and a link to the original; a count is stated as a fact of the source ("4.8 from 212 Google reviews"), and a theme count is either left out or put plainly ("Customers name Dana in most of them"), never "41 of the 67 we read".
- **Press and owner quotes are not reviews.** On a page with few reviews or none, set them apart from anything that looks like a review: say who said it, where and when, and never add stars or put them under a heading like "What customers say". `references/research.md` has more.

## The craft bar, in brief

What separates this from a basic HTML site is the details. All of them are covered in `references/craft.md`.

- **A deliberate type scale**, with balanced headings, comfortable line length and real hierarchy.
- **Sections of different weight**, with one dominant band rather than a stack of identical blocks.
- **Real photos**, cropped with care, sharp and captioned.
- **Components with all their states:** hover, pressed, focus, selected, error and success.
- **Motion only where it explains something:** 150–300 ms, transform and opacity only, with one orchestrated moment at most.
- **Small type details:** phone numbers never break, and no line starts with a separator.
- **Fast:** under 500 KB on first load, no layout shift, fonts that don't block text.
- **Accessible:** keyboard friendly, 4.5:1 text contrast, and tap targets of at least 44px.
