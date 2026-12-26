# The owner pitch

The site is half of a Standard delivery. The other half is one page written to the owner, explaining what is wrong today, what the new site does about it and how it helps on Google Maps. It is what we send first. An owner who opens it should think, in this order:

1. **"This is levels ahead of my current website."** They see their site and the new one on the same phone screen.
2. **"This fixes problems I never knew I had."** Each problem is something they can check on their own phone, with numbers.
3. **"This will bring me more customers."** Every fix is tied to what their customers weigh, in their customers' own words and in published figures. When no review text could be read, the rating and count stand in for their words: "150 people gave you 4.8" is evidence too.
4. **"This helps me on Google Maps too."** Plain words about how Google decides, what the site does, and three or four things they can do on their listing.

If a section doesn't serve one of these, cut it. Readable in four minutes.

## Contents

1. Gather the evidence
2. The page, section by section
3. Writing it
4. Building it
5. Checking it

## 1. Gather the evidence

You need three sets of facts before you write a word.

**The current site** (SKILL.md step 2): `scripts/audit_site.js` on their home page, and on one or two pages that matter (the booking or contact page, the main service page). It measures on a throttled phone and saves screenshots. Then look at the screenshots yourself and add what a script can't judge. Note each finding with where it is and how you know.

- Where is the phone number, the rating and the main action, in phone screens from the top? (A phone screen is 664px tall at 390px wide. Divide the element's distance from the top by 664.)
- **Does the first screen say why to choose them?** Run `scripts/first_screen.js` on it: the words a visitor gets, any action shown twice. A first screen with a slogan and no reason is often the costliest finding of all, and the owner has never seen it that way. Quote what it says today beside what the new one says.
- Does it say what the business does and where?
- Is anything stale or wrong: old hours, a dated notice, a copyright year, a dead link, an announcement that reads as a warning?
- Does the site disagree with the Google listing (hours, phone, address, name)? A mismatch is a real problem the owner almost never knows about (`local-search.md` §3).
- Is the booking or contact path broken, slow or hidden on a phone?
- A stock photo passed off as theirs (their logo added to a model's shirt, a stranger captioned as their team), a Yelp or Instagram widget that shows blank or other businesses, a cookie notice or a pop-up covering the first screen.
- What the site does well and what of it we kept (the logo, the colours, the name style, the photos). Owners care that it's still theirs.

If they have no website, the "current site" is what a customer sees when they search for them: the Google listing with no website link, or one pointing nowhere. Audit that instead, and make the pitch about what they miss.

**The new site:** run `scripts/audit_site.js` on the new home page too, served locally, so both are measured the same way on the same day. The preview is served from this machine and the current site from its host, so the footnote says so; tracking hosts this machine's network refuses (the script lists them) don't load here, which makes today's numbers a little kinder than what customers get, so say that too. The script measures both on the same phone-sized screen with the browser's own identity, never a borrowed one. Some site builders pick the layout by the browser's identity, so if their phone screenshot shows a shrunken desktop page, say what it shows rather than calling it what phones get. If the site answers the script with a human check, the script measures nothing: leave the measured comparisons out and say why in DESIGN.md, never measure a copy fetched another way. The same goes for a tool inside their page (a booking calendar) that refuses this browser: customers probably see it, so never report it as broken. The new site should clear every finding the old one had. If it doesn't, fix the site first.

**The listing** (from gather): rating, count, the category, how many of the visible reviews have an owner reply, how many photos are the owner's, whether hours and a website link are shown. Only what you saw. In Google's limited view (signed out) only a few reviews show, if any, and photo counts don't: count owner replies on the reviews you saw and say how many that was ("7 of the 8 reviews Google shows a signed-out visitor", as gather notes it); what you couldn't see goes in "What we need from you" as a question. Never guess a count.

## 2. The page, section by section

A single page at `<site-folder>/pitch/index.html`. In order:

**1. Opening.**
- A small line: "Prepared for [Business] by Enhanced Site, [Month Year]", the month it was built.
- Search phrases and page titles quoted in the pitch go in an element with `data-phrase`, so the quote check doesn't take them for someone's words.
- The H1 says what their customers already value and what the new site does with it, in one short sentence of twelve words at most, so the first phone screen still shows the action. Not about us. ("Customers already trust you. Now your website shows it on the first screen.")
- A lead paragraph of two or three sentences: their strongest facts (rating and count, years, what customers praise), then the main thing today's site gets wrong, measured.
- A button: "Open the new site" (to the site's home page, relative link `../`).
- Beside it on desktop, under it on phones: the **phone compare**, today's first phone screen against the new one (`assets/pitch-compare.html`), with a one-line key under it saying what each screen shows and the date.

**2. "What we found on your current site"** (goal 2). Four to seven findings, the costliest first. Each is a block:
- A heading that states the problem in the owner's terms ("Your phone number is three screens down").
- One or two sentences on why it costs customers, from the research (a published figure with its source, or a line from one of their own reviews). A measured finding with no published figure behind it (speed, a covered first screen) needs none: say what it costs the customer in plain words, and never borrow a figure that isn't in `research.md` §4.
- **Today:** the evidence, measured and specific ("2.8 phone screens down", "11 seconds on a phone connection", "the listing says closed Mondays, the site says open"). A small cropped screenshot helps where words don't (a covered first screen, a broken widget).
- **New site:** what it does instead, in one sentence, with the same measure ("On the first screen, and in a bar that follows you down the page").

Only findings you can show. Leave out anything the owner can't see or check, and anything the script marked unverified. Something only in the page's code (structured data, the search description) counts when you show where it surfaces: the description in a Google result, the hours Google shows.

**3. "Why the new site brings in more customers"** (goal 3). Three to five things the new site adds that the old one never had, each tied to what their customers weigh (the decision table). **The first is the message:** the main reason to choose them, now said on the first screen in a sentence, with the reasons that follow it (show them; owners rarely see their own strengths written down). Then the ones that matter most here: their best reviews beside what they prove, one-tap booking or directions, a page for each service, the proof piece. Each with its reason: a sentence from one of their reviews, or a figure from `research.md` §4 with its source. Then the **desktop compare** (the same component, class `wide`).

**4. "How it helps you on Google Maps"** (goal 4). From `local-search.md`:
- One sentence on what Google says decides local results, quoted as written, with the source (`local-search.md` §1).
- Three short blocks, one per factor: what Google means, in a line; what the new site does about it, specific to them ("Each service has its own page, named the way people search: Drain cleaning, Water heaters, Boiler repair").
- What happens after the tap: Maps sends people to the website link, and the site turns them into calls and bookings.
- "On your Google listing": three or four actions, each with what you saw ("You've replied to 2 of your 20 newest reviews").
- Google's own line, near the end of the section: "There's no way to request or pay for a better local ranking on Google." We never promise a position.

**5. "What we kept"** — one short paragraph or list: their logo, colours, photos, words. Optional, but owners care.

**6. "What we need from you"** — the five most important items from Facts to confirm, in the owner's words ("Are you still open Sundays?"). Not the whole list. When their photos are phone snapshots, one of the five is photos: say plainly that the design is ready for better pictures and that new photos of the people, the rooms and the work are the biggest gain left, and why (customers choose the people they can see). Don't blame the photos they have; they are what made the site theirs.

**7. Closing.** "Have a look on your phone", the button again, one line on what works in the preview (the booking flow, the menu, the gallery) and that nothing goes live until they say so. A footnote: where the reviews and ratings come from and the date read, how the measurements were taken ("on a simulated phone connection, [date]"), and that the site is a preview.

## 3. Writing it

- **To the owner, as "you" and "your customers".** Warm, direct, plain. Sign as Enhanced Site.
- **Respect the current site.** Someone they know may have built it. State what it does, measured; never mock it, never call it ugly, old-fashioned or embarrassing. The evidence makes the case.
- **No jargon.** Not SEO, LCP, schema, NAP, CTA, above the fold, conversion, UX. Say "the first screen on a phone", "how fast it shows up", "the details Google reads", "the button to book".
- **Numbers exact, with their measure.** "2.8 phone screens down", not "far down". "About 11 seconds", with the conditions in the footnote.
- **Every claim checkable.** Their reviews quoted word for word with name and source. Published figures with the source and year. Our measurements with the date and method. No invented percentages, no "studies show", no promised results ("more bookings", "rank higher"). "Brings in more customers" is the case we make from evidence, not a number we promise.
- **Short.** Each block about 60 words, 80 with a source, its Today and New site lines included. Aim for 10,000 to 13,000 px tall at 390 px wide in all (about fifteen to twenty phone screens); if it runs much longer, cut findings and gains before cutting the compares.

## 4. Building it

- One `index.html` in `pitch/`, inline CSS and JS, images in `pitch/img/` as WebP with width and height set. It can use the new site's fonts (`../assets/fonts/…`) and colours, so it reads as part of the same delivery, but it isn't part of the site: no site header or footer, not linked from any site page.
- `<meta name="robots" content="noindex, nofollow">` and a title: "[Business]: your new website, and why".
- The compares: copy `assets/pitch-compare.html` and restyle it with the site's tokens. Screenshots: the `phone-first.png` and `desktop-first.png` that `audit_site.js` saved for each site, converted to WebP (phones 780 × 1328, desktops 1440 × 900). Show the desktop compare at most 960 px wide, so the 1440 capture stays sharp (check.js wants images at 1.5× their shown width). If the audit said hosts were blocked that serve the current site's fonts or images, its screenshot isn't what customers see: get access and re-run, or leave that compare out and say why in DESIGN.md.
- Cropped evidence images (a covered first screen, a broken widget) come from the same screenshots, cropped, never edited.
- Phone first: one column, the compare at full width, blocks stacked. Desktop: the opening in two columns, findings with Today and New site side by side.
- Each Today and New site box is as tall as its own words (`align-items: start` on the row). A box stretched to match a screenshot beside it reads as an empty, unfinished panel; put the screenshot under the finding's text or inside the Today box instead.

## 5. Checking it

- `node scripts/check.js http://127.0.0.1:<port>/<folder>/pitch/ <out>`: no must-fix. A should-fix for missing structured data, if it raises one, is expected here (the pitch is not part of the site and is noindex); every other should-fix gets fixed.
- `python3 scripts/verify_quotes.py <reviews.json> <folder>/pitch/index.html --also <facts.md> references/local-search.md`: every quote passes, the reviews against the reviews and Google's words against `local-search.md`. The script reads only `<blockquote>`, `<q>` and elements with `data-quote`: put every quoted sentence (a review, Google's own words) in one of them, inline ones included, or it isn't checked. A fragment quoted inside a sentence is written `“<span data-quote>their words</span>”`: without the curly marks it reads as our own sentence; `<q>` adds a second pair of marks around text that already has them. Words quoted from their current site go in `facts.md` too, with the page they came from, so the check can find them.
- Read it once as the owner, on a phone screenshot. For each of the four goals, find the sentence that delivers it. If you can't, it isn't there yet.
- Check every number against `audit.json` for both sites, and every Google quote against `local-search.md`.
