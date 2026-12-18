# Rocky's Barber Shop, Milford CT: Standard site

Preview of a proposed new website. Seven pages, one owner pitch (`pitch/`). Brief, audit and checks are kept outside this folder.

## The job

A barber shop customers walk into or book online. Every visitor asks, in order: *are they good, what does it cost, can I just walk in or should I book, where is it and when are they open, who cuts?* The site answers those on the first screen and sends people to the shop's own Square booking page, to the phone or to Google Maps.

Who reads: men and parents in and around Milford deciding where to get a cut this week; many arrive from the Google listing (4.7 from 229 reviews) on a phone, comparing it with the other barbers on the Post Road.

## Research

### Buying situation

| Question | For Rocky's |
|---|---|
| Urgency | This week, often today; walk-ins welcome, appointments come first. |
| Where | At the shop, 876 Boston Post Rd: location, hours and parking matter. |
| One-off or ongoing | Ongoing: a cut every few weeks, the same barber. |
| Prices visible? | Yes, the trade expects them, and Rocky's publishes them in Square. Hiding them gets you ruled out (NN/g: a cleaning company ruled out in 35 seconds for not stating its rate). |
| Risk | Low money risk, high personal risk (a bad cut is on your head for weeks): photos of real cuts matter. |
| Feeling | Wants a good cut without hassle; parents bringing a small child for a first cut. |
| Who decides | The customer; parents for kids (Father & Son package). |
| How they compare | Google stars and count, photos of cuts, price, walk-in or not, which barber. |

### Reviews

- Google: **4.7 from 229 reviews** (map embed card, name and address match; read 18 Dec 2026). The signed-out Maps panel showed a "limited view" with no review text, so no Google review could be quoted. Google search showed an "unusual traffic" page.
- Yelp: 4 stars, 59 reviews, from Yelp's own review embeds on the current site (read 18 Dec 2026). Yelp's page itself answered with a captcha. Two review excerpts are readable, both from 2016 and both 5 stars: Dan D. (25 Jun 2016) and Calvin F. (28 May 2016). They are quoted only as excerpts Yelp's embed shows, with cuts marked, source and year.
- With two old quotes, no theme counts are possible (`review_tally.py` not run: nothing to tally). The rating with its count is the proof; the work photos are the second proof. "Collect and link current Google reviews" is in Facts to confirm.
- Calvin F.'s review names Emir, who isn't on the shop's own pages: the quote used stops before that sentence. Dan D.'s names Rocky, who retired in 2017: that part is used only on the About page, dated 2016.

### Published evidence used

- BrightLocal, Local Consumer Review Survey 2026: 92% care about star ratings, 68% only use businesses rated 4 stars or higher, 54% visit the website after reading positive reviews, 89% expect responses to reviews.
- NN/g "Trustworthy Design": up-front disclosure of prices and policies; real photos are studied, stock ignored (NN/g "Photos as Web Content").

### Decision table (ranked)

| # | Customer question | Evidence | The site's answer | Where |
|---|---|---|---|---|
| 1 | Are they any good? | Google 4.7 from 229 reviews; BrightLocal: 68% only use 4★+ | Rating badge with count, linked to the listing | Home first screen (badge on the photo seam); header of inner pages near the action |
| 2 | Can I walk in, or do I book? | "Walk-ins and appointments are accepted", "Skip the line by booking", "appointments come first" (own site) | Book online button (Square) + Call; address with Directions; "walk in or book" section with the policies | Home first screen; section 5; /book/ |
| 3 | What does it cost, what's in it? | 8 services with prices in Square; "walk-ins are 5 dollars less"; the Works vs Regular vs Legendary is confusing in Square's long text | Price board: each service, price, time and what it includes in one line, each linking on | Home section 2 (right after the hero); /book/ and each service page |
| 4 | Will they do my kind of cut? | 11 of their own photos of cuts (fades, tapers, beards, boys' cuts); "traditional men's cuts … modern looks" | The cut gallery, filterable (the signature) | Home section 3; /our-work/; subsets on service pages |
| 5 | Who will cut my hair? | Eddie, owner since 2011, master barber since 1995 (own words); Dragan (book page, Square staff); founder Rocky, retired 2017 | Eddie's photo and quote, Dragan named, Rocky's story | Home section 4; /about/ |
| 6 | Where is it, when is it open, can I park? | 876 Boston Post Rd; hours on every page of the site; Google: wheelchair-accessible entrance and parking lot | Address, Directions, hours table with today marked, map, accessibility | Home section 6; /visit/; footer |
| 7 | What are the booking rules? | Card held for no-show protection only, $35 if not cancelled one hour ahead, be on time (own site) | The rules in plain words before the Book button | /book/; home FAQ |

### Ways to act, ranked

1. **Book online**: Square Appointments, the shop's working system, stable link `https://book.squareup.com/appointments/dtiielsxs8j8v5/location/HD4ZC12QX21TD/services` (no session code). Every "Book online" button goes there. Square has no stable per-service links, so every button goes to the service list.
2. **Walk in**: customers come to the shop. Directions (Google Maps) in the first screen, the phone bar and the menu; the map on Home and Visit.
3. **Call** (203) 202-9533: header, hero, bar, footer.

## Design direction

### Identity material found

- The logo: white script "Rocky's", spaced capitals "BARBER SHOP" and "MILFORD, CT" (current site; only a 250 × 123 PNG). Used as is in the header at 132px wide, under its 166px limit.
- The red-and-white enamel barber chair with chrome footrest (current site's hero; also the Google listing's cover photo).
- Carved mahogany mirror stations and a dark wood floor (shop photos).
- A black-and-white check floor at the door and a red script "Rocky's" sign in the window (visible behind two of their cut photos).
- Cream walls; black capes; chrome.
- "Established 1969 • Milford, Connecticut", "Master barbers", "hot-lather shaves", "a masterpiece, not just a haircut" (their own words).

### Concept

**"The shop floor at 876 Boston Post Rd, set as a website: the chair's enamel red, cream walls, carved-mahogany bands and the black-and-white check at the door, in sign-painter condensed lettering, with their own cuts as the pictures."**

It decides:
- **Type:** a condensed sign-style grotesque for display (window and price-board lettering), a plain readable text face.
- **Colour:** chair red for action only; mahogany for the dark bands (price board, closing, header); cream and chalk from the walls.
- **Photos:** warm, as shot in the shop; corrected gently as one set; square crops for the cuts so they read as one wall of photos.
- **Shape:** square and solid like the stations: photos unrounded, cards 10px, buttons and chips 6px / 4px.
- **One device:** a strip of black-and-white checks from the floor at the door, used twice only: under the hero and at the top of the footer.

### References

Skipped: this session's network doesn't reach other barbers' sites (tried one; the host isn't allowed). Noted as a limitation.

### Type

- **Barlow Condensed SemiBold** (display): narrow, upright, sign-painter and price-board lettering; plain digits for prices. One weight, 22 KB.
- **Source Sans 3** (variable, text): calm, very readable at 17–18px, plain zero for the phone number. 29 KB.

| Role | Desktop | Phone |
|---|---|---|
| H1 (home) | 84px / 0.98 | 42px / 1.0 |
| H1 (inner) | 68px | 38px |
| H2 | 54px | 34px |
| Card / row title | 26px | 23px |
| Body | 18px / 1.6 | 17px / 1.6 |
| Small | 15px | 15px |
| Smallest anywhere | 14px | 14px |

Desktop H1 84px is 4.7× the 18px body.

### Colour

| Token | Hex | From | Use | Contrast |
|---|---|---|---|---|
| `--chalk` | #F7F2E8 | cream walls, lightened | page | ink 15.7:1, muted 6.7:1 |
| `--cream` | #EFE7D7 | cream walls | second surface | muted 6.1:1 |
| `--ink` | #1E1815 | capes, chair base shadows | text | |
| `--muted` | #5C534C | | secondary text | 6.7 / 6.1:1 |
| `--line` | #DDD3C3 | | hairlines | |
| `--red` | #A3242B | the chair's seat (#942B2F), refined | **action only**: Book buttons, the phone bar's main button | white on it 7.4:1 |
| `--mahogany` | #3A1D19 | carved stations (#442625) deepened | header, price board, closing | white 15.3:1, `--on-dark-muted` #C9B8A6 7.9:1 |
| `--night` | #1D1714 | | footer | |

Focus ring: `--ink` on light surfaces, white on dark ones; never red.

### Photos

| Photo | Where | Crop and why |
|---|---|---|
| The red chair (2500 × 1406) | Home hero | 1:1 around the chair for the desktop split (shown ≤ 760px, file 1406); 16:9 strip on phones (file 1280) |
| Shop floor, barbers at work (1680 × 945) | Home "walk in or book" band, Visit | Full frame, the second big photo moment, shown ≤ 1120px |
| Eddie cutting, B&W (961 × 720) | Home people, About | Full frame, ≤ 640px |
| Rocky, B&W (2500 × 3877) | About | 4:5 portrait |
| 11 cut photos (640px, from their Instagram gallery) | The gallery; service pages | 1:1, ≤ 426px (one 480px file ≤ 320px) |

Left out: a coffee-and-planner image and a camera image on the current site (not the shop), and a "Best of 2018" plaque photo whose small print isn't legible (its source can't be named).

### Signature interaction

**The cut gallery** ("Fresh from the chair"): their own cuts in a square grid, chips to filter by Fades, Beards, Classic and Kids, each photo opening larger in a dialog with its caption, a link to its service page and Book online. Built from their strongest visible proof: the work. Works without JavaScript as a plain captioned grid.

### Sketches

Home, phone 390 × 664:

```
+------------------------------+
| [Rocky's logo]   (tel) Book ≡|  64, mahogany
|##############################|
|## red chair, 16:9, edge to ##|  ~219
|## edge                     ##|
|##############################|
|▚▞▚▞▚▞▚▞▚▞ check strip ▚▞▚▞▚▞▚▞|  12
| Haircuts, fades and          |
| hot-lather shaves in Milford |  H1 42px
| 4.7 ★★★★★  229 Google reviews|  rating, linked
| [        Book online       ] |  red, full width
| [   Call (203) 202-9533    ] |
| 876 Boston Post Rd  Directions
+------------------------------+
```

Home, desktop 1440 × 900:

```
+-------------------------------------------------------------------------------+
| [logo]   Services v  Prices  Our work  About  Visit   (203) 202-9533 [Book online]|
+--------------------------------------+----------------------------------------+
| Haircuts, fades and                  |########################################|
| hot-lather shaves                    |##                                    ##|
| in Milford                 (H1 84px) |##   the red chair, 1:1, bleeding     ##|
|                                      |##   to the right edge                ##|
| Established 1969. Master barbers…    |##                                    ##|
|                                      |##                                    ##|
| [Book online] [Call (203) 202-9533]  |+-------------+                       ##|
| 876 Boston Post Rd, Milford Directions| 4.7 ★★★★★   | (rating badge on seam)##|
|                                      | 229 Google  |                       ##|
+--------------------------------------+-------------+--------------------------+
|▚▞▚▞▚▞▚▞▚▞▚▞▚▞▚▞▚▞▚▞▚▞▚▞▚▞▚▞▚▞▚▞▚▞▚▞▚▞▚▞▚▞▚▞▚▞▚▞▚▞▚▞▚▞▚▞▚▞▚▞▚▞▚▞▚▞▚▞▚▞▚▞▚▞▚▞▚▞▚|
```

Home section shapes, in order (as built, after the critique passes):

1. **Hero**: big split, photo bleeding right (phone: photo strip first). Evidence: rows 1, 2, 6.
2. **Price board**: full-width mahogany band, heading column + two-column price list with leaders (dense). Row 3.
3. **Cut gallery** (signature, dominant): chalk, heading + chips, 4-column square grid with one dated Yelp quote as a tile. Row 4.
4. **Walk in, or book**: cream, the shop-floor photo at 1120px (second photo moment), then three columns: walk in, book online, a dated quote. Row 2.
5. **Visit**: chalk, address + hours table (today marked) + map, split. Row 6.
6. **People**: cream, split: Eddie's photo and his words; Dragan named; link to About. Row 5.
7. **FAQ**: chalk, heading + review links, questions in two columns. Row 7.
8. **Closing**: mahogany, the actions once more with the big phone number and address.
9. **Footer**: night, check strip on top.

The first build had People, Walk-in and Visit as three photo/text splits in a row and restated "walk-ins pay $5 less" four times on the home page; the critique pass moved the walk-in section to a full-width photo with columns, moved Visit up (hours from 9.8 to 8.5 phone screens) and left each fact where it decides.

Service page (Haircuts), desktop:

```
Home / Services / Haircuts
+--------------------------------------+------------------------+
| Haircuts and fades in Milford (H1)   | [cut photo, 1:1]       |
| lead: any style, fades, flat tops…   |                        |
| ★ 4.7 · 229 Google reviews           |                        |
| [Book online] [Call]                 |                        |
+--------------------------------------+------------------------+
| What's included: price rows for this service (dense list)     |
| The work: grid of this service's photos                       |
| Proof: one dated quote | How it works: walk in or book         |
| FAQ (3-4)              |                                       |
| Other services: 3 cards                                        |
| Closing band                                                   |
```

### Template tells checked

| Tell | Kept? | Why |
|---|---|---|
| Eyebrow label above headings | No | |
| Two-tone headline | No | |
| Pill above hero headline | No | The rating sits as a badge on the photo seam on desktop and under the H1 on phones. |
| Three check-mark reassurances | No | |
| Identical icon cards | No | Services are rows on a price board; "other services" on service pages are 3 cards with photos, because they are page links. |
| 01/02/03 | Only on /about/'s dated story (years, a real sequence) | |
| Big-number strip | No | The one big number is the rating, in the badge. |
| Dark rounded closing panel | No | The closing is a full-width mahogany band with square edges. |
| White/off-white alternation as the only rhythm | No | Mahogany bands, a photo band and the check device break it. |
| Hover lift on every card | Only gallery tiles and "other services" cards (they open something) | |
| Everything centred | No | Left-aligned; only the closing band's phone number is centred. |

## Pages and local search

Google listing primary category: **Barber shop** (said in words on the home page: "barber shop" in the title, lead and H2s).

| Page | Job | Title | H1 | Written for |
|---|---|---|---|---|
| `/` | What, where, proof; sends to booking, prices, gallery | Rocky's Barber Shop: barber shop in Milford, CT | Haircuts, fades and hot-lather shaves in Milford | barber shop Milford CT |
| `/haircuts/` | Every cut, its price, photos of cuts, kids | Haircuts and fades in Milford, CT \| Rocky's Barber Shop | Haircuts and fades in Milford | men's haircut / fade / kids haircut Milford CT |
| `/shaves-and-beards/` | Shaves, beard trims, which package has a razor | Hot-lather shaves and beard trims in Milford, CT \| Rocky's | Hot-lather shaves and beard trims in Milford | hot towel shave Milford CT, beard trim Milford CT |
| `/our-work/` | All the cuts, filterable, each linked to its service | Haircut photos from our Milford shop \| Rocky's Barber Shop | Cuts from our chairs | barber haircut photos Milford |
| `/about/` | Since 1969: Rocky, Eddie, Dragan | About Rocky's Barber Shop, Milford, CT, since 1969 | A Milford barber shop since 1969 | Rocky's Barber Shop Milford history |
| `/visit/` | Address, hours, map, parking, accessibility | Visit us on Boston Post Rd, Milford, CT \| Rocky's Barber Shop | Find us at 876 Boston Post Rd | barber shop Boston Post Rd Milford |
| `/book/` | Prices, booking rules, the Square link | Prices and booking, Milford, CT \| Rocky's Barber Shop | Prices and booking | book barber appointment Milford CT |

`/book/` keeps the current site's URL, which the Google listing's booking link points to (`rockysmilford.com/book/`).

No reviews page (two readable reviews), no FAQ page, no town pages.

Structured data on every page: `HairSalon` (schema.org has no barber-shop type; HairSalon is its nearest type for hair cutting), name, url, telephone, address, image, sameAs (Instagram, Facebook, Yelp), priceRange "$20–$60". No `openingHoursSpecification`: the current site's own hidden business-hours data (Mon–Fri 8–6, Sat 8–4, Sun 9–3) contradicts its visible hours (Mon–Fri 9–6, Sat 9–4, Sun closed), so it waits for the owner. No rating or reviews in the data.


## Build notes

- Shared `assets/site.css` and `assets/site.js`; every page is generated from one build script (shared header, services menu, phone menu, footer, closing band, phone bar, price rows, gallery, rating badge, FAQ). Relative links throughout.
- Booking: every "Book online" button goes to the shop's Square Appointments page (`book.squareup.com/appointments/dtiielsxs8j8v5/location/HD4ZC12QX21TD/services`), which the current site embeds on `/book` and the Google listing links to. Square has no stable per-service link, so service rows go to the service list. No preview form was built: the system exists and works. **In the preview these buttons open the real Square page**, so a test tap could make a real booking (said on the pitch).
- `/book/` keeps the current site's URL, which the Google listing's booking link points to.
- First load (check.js, 390px): home 183 KB in 6 requests; every page under the 500 KB / 10 request budget.
- Quotes: two Yelp excerpts from 2016 (Dan D., Calvin F.) and Eddie's own words from the current site. No repairs to any quote. The leading "Wow!" of Dan D.'s review is left off where the quote starts at his next sentence. Calvin F.'s sentence naming Emir (not on the shop's pages) is never quoted.
- Captions say only what is visible, plus the shop's own alt text "Haircut by Eddie" on two photos.
- Left out on purpose: "known as the best by everyone in town" (claim), the mayor/police/firefighters line (no source), the "Best of 2018" plaque photo (small print not legible, source unnamed), dated notices about Eddie being away, the stock camera and coffee images, the employment and "new cover page" pages.
- Hours are shown as the current site publishes them on every page (Mon–Fri 9–6, Sat 9–4, Sun closed; the Google listing shows the same for Friday), with today's row marked but no "open now". They are **not** in the structured data, because the current site's own settings data says 8 AM openings and Sunday 9–3: they wait for the owner.
- Structured data type `HairSalon`: schema.org has no barber-shop type.

## Gate results (18 Dec 2026)

- `site_check.js` on all 7 pages: **PASS**, 0 must-fix, 0 should-fix (`work/checks/final/gate.md`). Unique titles and descriptions, one H1 per page, all internal links resolve, structured data parses on every page (`HairSalon`), one phone number everywhere, noindex on every page.
- `verify_quotes.py` on every page with quotes: home 3, haircuts 1, our-work 1, about 2, visit 1: **all OK**, 0 failed, 0 repaired.
- States (`states_template.js` filled in for home and `/book/`): home 35 passed, 1 failed; `/book/` 16 passed, 1 failed. The one failure on each is the template's reduced-motion check ("longest transition 0.5s"): it expects every transition off, while Standard keeps short opacity and colour fades under reduced motion (`references/motion.md` §5). An added check confirms nothing **moves** under reduced motion (only opacity, colour, background, border, shadow and underline-colour fades remain, ≤ 0.5s). Focus rings pass contrast on light and dark bands; `focus-light.png` and `focus-dark.png` show them clearly.
- Pitch: `check.js` 0 must-fix; 1 should-fix, "No LocalBusiness JSON-LD", which is right as it is: the pitch is a letter to the owner, not a page of the business's site, and isn't linked from it. `verify_quotes.py` (reviews, facts and `local-search.md`): 8 quotes, all OK.
- Critique passes: Essential's list, the Standard list (owner's-eyes beside the current site's first screens, swap test, first-screen contract on every page type, rhythm, repeats) and the motion check were run on screenshots; fixes listed above, gates re-run after them.
- Not applicable / known: the new-site audit reports "not served over https" because the preview runs on a local server. The pitch runs about 14.6 phone screens (aim was about 12) with six findings, four gains and both compares; the compares were kept, as `pitch.md` asks.
- The inner pages meet the first-screen contract on phones with a photo strip above the H1. `/book/` is type-led (no photo), as an estimate/booking page.

## Audit notes

- Current site measured with `audit_site.js` on 18 Dec 2026 (home, `/book`, and `/new-cover-page` for its screenshot). "Blocked here": only `s3-media0.fl.yelpcdn.com` (Yelp reviewer avatars far below the first screen) and, on `/book`, `cdn.cookielaw.org` (Square's cookie banner); neither serves anything in the first-screen screenshots, so the compares show what customers see. `p.typekit.net` (the site's fonts) was granted before the audit.
- The current site's "Directions" link is a `goo.gl/maps` short link; this machine could not reach goo.gl, so whether it still works is unverified and is not in the pitch.
- Positions on a 390 × 664 phone (iPhone user agent): current home: Book button 1.2 screens (under the cookie notice), call button 0.9 (under the cookie notice), phone number as text 9.3, hours 9.1, Directions 9.5, Yelp reviews 7.6, no Google rating; `/book` Square box at 2.8 screens. New home: rating 0.6, Book 0.7, Call 0.8, Directions 0.9, prices 1.9, hours 8.5.

## Research and access limits

- Google Maps showed a signed-out "limited view": rating without count, no Reviews tab, no photos tab, one day of hours. The count came from Google's own map card. No Google review text, owner-reply count or photo count could be read, so the pitch's listing advice leaves those out.
- Yelp (captcha), Facebook and Instagram (login walls) and Google search ("unusual traffic") were blocked; no workarounds.
- Network access requested and granted: square.site, app.squareup.com, squareup.com, book.squareup.com, p.typekit.net, booking-flow-production-c.squarecdn.com, seller-brand-assets-f.squarecdn.com, square-fonts-production-f.squarecdn.com.
- Design references (direction.md §4) skipped: other barbers' sites aren't reachable from this session.

## Facts to confirm

1. **Hours.** The site shows Mon–Fri 9 AM–6 PM, Sat 9 AM–4 PM, Sun closed (current site footer; Google shows Friday 9–6). The current site's hidden business-hours settings say Mon–Fri 8–6, Sat 8–4, Sun 9–3. Which is right? Then they go into the structured data too.
2. **Eddie's time off.** The current booking page says "Eddie will be out from December 28-January 20th" (no year) and the home page "away from August 4th until September 4th". Both left off. Is the December one this winter? Where should holiday notices go?
3. **Skin fade price.** Square shows it as "charged separately", no price.
4. **Neck shave.** Current site: "Every haircut is finished with a straight-razor neck shave." Square: the Regular haircut "doesn't include hot-lather neck shave". The new site follows Square (Regular: no hot-lather neck shave). Confirm.
5. **Logo file** at full size (only a 250px PNG was available; used as is).
6. **Dragan**: a photo and a line about him (named only on the booking page and in Square).
7. **Google review link** (the short link from the Business Profile) for "Leave us a review"; the site uses the listing's Maps link until then.
8. **Current reviews**: the only readable review text is two Yelp reviews from 2016. Send recent ones or let us quote from Google once reachable.
9. **Wheelchair-accessible entrance and parking lot**: from the Google listing's attributes. Parking details (own lot? spaces?) unknown.
10. **Prices** shown are the Square appointment prices read on 18 Dec 2026; walk-ins "$5 less" is the shop's own rule (not computed per service). Confirm both, and the Father & Son package contents.
11. **Booking by phone**: the current site says "Book online Or call"; the FAQ says you can book by phone. Confirm.
12. **"Master barbers"** (plural) is the shop's own wording; is Dragan a master barber too?
13. **Square booking page link** stays the same at launch; Book buttons in the preview already go to it.
14. **Instagram, Facebook, Yelp links** in the footer are the ones the current site links to; confirm they're still yours.
15. **Leftover pages** on the current site ("New cover page" juice-bar demo, Employment form): delete or keep? The new site has neither.
16. **Rocky's story wording** on the About page (from the current site); confirm Rocky is happy to be featured.
17. **Google listing**: point its website link at the new home page and keep the booking link on `/book/`.
