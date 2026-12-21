# Imperial Decorating & Upholstering: Standard site

Preview of a multi-page site for Imperial Decorating & Upholstering Co., Inc., 41 Prescott St, West Hartford, CT 06110, (860) 232-2277. Research, brief, audit and checks live outside this folder (the job's scratch `work/` folder). Facts were read on 21 December 2026.

## The job of the site

Someone with a sofa, a set of dining chairs, a caned rocker or a family antique wants to know two things: can these people save my piece, and how do I start? The site answers with the work itself (their own workroom and finished-piece photos, shown big), their 94-year, four-generation history and their 4.8 Google rating, then makes the first step easy: send photos for an estimate, call, or book a showroom visit to choose fabric.

**Who reads it, in what situation.** Planned, considered jobs, decided over days or weeks. The piece usually matters (an heirloom, a good frame worth saving, an expensive sofa). The customer is weighing repair against replacing, doesn't know what it will cost, and worries about handing over something irreplaceable. The work happens in the business's own workroom; customers come to the Prescott Street showroom to choose fabric (appointments preferred), or the shop picks up. Prices are quoted, not published. Not urgent, not regulated.

## Research

**Reviews.** Google shows 4.8 stars from 34 reviews (count read from Google's own map card; the Maps panel was a signed-out "limited view" with no review text, no Reviews tab, no owner-reply or photo counts). Yelp refused automated access (captcha). No review text could be read anywhere allowed, so `review_tally.py` had nothing to count and the site carries **no quotes**: the rating and count are the proof (gather.md §4; research.md "If there are few reviews"). The other trust evidence the business really has leads instead: the work in their own photos, the workroom and the people at the bench, the 1932 founding by Joseph A. Gallinoto with archive photos, and up-front process (photos → estimate, showroom → fabric, pickup and delivery).

**Published evidence used** (research.md §4): BrightLocal Local Consumer Review Survey 2026 (92% care about star ratings; 68% only use businesses rated 4 stars or higher; 54% go on to the website after reading positive reviews); NN/g "Trustworthy Design" (up-front disclosure of how pricing and next steps work; current, comprehensive content); NN/g "Photos as Web Content" (people study real photos of real work and ignore decorative stock). The current site leans on stock photos (iStock files on every service page), which is the gap that last finding points at.

### Decision table (ranked)

| # | Customer question | Evidence | The site's answer | Where |
|---|---|---|---|---|
| 1 | Can they really do this, and do they do it themselves? | Own words: "in-house master craftsmen", frame and coil spring work, hand stitching, tufting, horse hair, hand caning strand by strand; 25 own workroom and finished-piece photos; NN/g photos | The work shown big: their own photos in the hero and in a filterable gallery by craft; "in our West Hartford workroom" in the lead | Home first screen; signature section; every service page |
| 2 | Are they trusted? | 4.8 from 34 Google reviews (BrightLocal: 68% only use 4★+); since 1932; four generations; founder photo | Rating badge linked to the listing in the first screen; "since 1932" in the H1; rating as a large designed number in its own band | Hero; proof band; About |
| 3 | What will it cost, and how do I find out? | No published prices; "Use your Smart Phone… take a picture… attach your furniture image"; "We offer free estimates" (repair page); NN/g up-front disclosure | "Get an estimate": a short photo-first form that starts on the service chosen, plus what happens next | Primary action everywhere; estimate page |
| 4 | Can I see and choose the fabric? | Showroom: first-quality fabrics, 3000-book library, 20+ named design houses, decorators on staff, "Appointments are preferred", Calendly showroom booking | Showroom page with the booking link, the houses, the library and the in-stock specials as published | Home band; /showroom/ (the visit page) |
| 5 | Where are they, when are they open, can they collect it? | 41 Prescott St; Mon–Fri 9–5 (site and listing agree); pickup and delivery offered | Street and Directions in the first screen; hours table with today marked; map; pickup line | Hero; showroom page; footer |
| 6 | Do they handle my kind of job? | Six service pages on the current site; styles named (Empire, Victorian, Eastlake, Provincial); cushions for window seats, banquettes, patio, boats | A page per main service in customers' words, each with its own photos, facts and FAQ | Services menu; service pages |
| 7 | How long will it take? | Only foam is stated: "1-3 days (sometimes even the same day!)"; custom-order fabric "usually one to three days" | Stated only where they publish it; no other durations | Foam page; showroom page |
| 8 | What won't they do? | "WE DON'T MEND LEATHER OR SPLITS IN FABRIC." | Said plainly on the repair page's FAQ | /furniture-repair/ |

Top two rows go in the first phone screen: a real photo of the work plus "since 1932" in the H1, and the rating badge.

### Ranked ways to act

1. **Get an estimate** (our photo-first form on /free-estimate/, starts on the chosen service). Planned, quoted work: this is how a job starts. No-JS fallback: the page itself; the form's preview success says nothing was sent and gives the phone number.
2. **Call (860) 232-2277**: many customers of a 94-year-old shop will call. In the header on every page, in the hero, the phone bar and the footer.
3. **Book a showroom visit** on their existing Calendly page (stable link, "Visit Our Showroom … browse/select fabric and discuss my project(s) with a designer"). Labelled "Book a showroom visit, opens our booking page".
4. **Directions** to 41 Prescott St: customers come to the showroom. Street and Directions in the first screen; Directions in the phone bar and the menu; a lazy map on the home page's showroom band and the showroom page.

Phone bar: Estimate · Call · Directions.

## Design direction

### 1. Identity material found
- **The crest and wordmark** (website header and a large 1335×1041 file): two lions, a crown, an "I" monogram in a circle, a scroll, over "Imperial Decorating & Upholstering" in blackletter. Black and white only. The side-by-side version on their site exists only at 417×125, so it was rebuilt from the large file in the same arrangement (crest left, two-line wordmark right). Nothing redrawn.
- **The old shop** (black-and-white photo on their About page): a brick building with a painted sign, script "Imperial" over roman capitals "Upholstering Co.", and a lettered truck.
- **The founder**: Joseph A. Gallinoto of Florence, Italy, 1932, in a black-and-white family photo on their About page.
- **The crest on the staff's shirts** (About photo): stitched on a grey shirt and, in gold, on a black hoodie.
- **The workroom**: mint-painted walls, coil springs tied over burlap, bare frames, cane and rush coils, a foam-cutting machine, the Singer.
- **The showroom**: walls of hanging sample books from named design houses; vivid designer fabrics (William Morris Strawberry Thief, a tiger velvet, a jungle print).
- **Their current site's palette**: cream, taupe #B9A48D, brown #574B3F, dark brown #362F2A; serif headings (Libre Baskerville).

### 2. Concept
**"Ink and fabric": the black and white of their crest and their 1930s photographs as the frame, with all the colour coming from the fabric and the finished pieces, the way their showroom reads: a plain room, then the swatches.**

It decides:
- **Type:** a heritage roman serif set large (the sign's roman capitals and their own serif headings), against a plain, warm grotesque for reading.
- **Colour:** ink and paper do the work; their taupe as the one brand tone; colour itself comes only from photos.
- **Photos:** shown big and uncropped-looking, workroom and finished pieces side by side; archive photos stay black and white.
- **Shape language:** square and solid, like a workroom: small radii (2–4px) on buttons and inputs, photos square-cornered, hairlines for structure.
- **Device:** none beyond the crest itself. The crest appears in the header, once large on the About page and in the footer. No stitched lines, tags, seals or ornaments (the earlier "luxury mood" lesson).

### 3. References
Skipped: looking at other upholsterers' sites is optional (direction.md §4) and would have needed more network hosts. Nothing borrowed.

### 4. Type
- **Newsreader** (variable, opsz 18–72, wght 400–600, subset to Latin, 63 KB): a transitional roman with a true display optical size, sturdy and established, with plain lining figures. It carries on from their current serif headings and the sign's roman capitals without italic or ornament.
- **Hanken Grotesk** (variable, Latin, 29 KB): warm, open grotesque for body, buttons and the phone number; plain 0 and 1, so "(860) 232-2277" reads as a phone number, not code.
- Scale (phone / desktop): H1 42 / 88 px (opsz 72, wght 500, tracking −0.02em, line-height 1.02–1.05); H2 32 / 54; H3 22 / 26; lead 19 / 22; body 17 / 18 (line-height 1.6, max 66ch); small 15; nothing under 14.

### 5. Colour
| Token | Hex | From | Use |
|---|---|---|---|
| paper | #F8F6F1 | warm white tuned to the wood, burlap and brown fabric in their photos | page |
| stone | #EDE6DB | their site's beige, cooled a little | second surface |
| ink | #1A1612 | the crest's black, warmed | text; the dark band |
| muted | #5E554B | their brown, as text | secondary text |
| line | #D9CFC1 | — | hairlines |
| sand | #D8C7AC | their taupe #B9A48D, lightened to hold ink text | the brand tone: proof band; primary buttons on the ink band |
| walnut | #4A3628 | their button brown #362F2A / #574B3F | primary buttons and the phone bar on light surfaces |

Contrast: ink on paper 16.4; ink on stone 14.5; muted on paper 6.7, on stone 5.9; paper on walnut 10.3; ink on sand 11.0; muted-on-ink #B9AE9F on ink 8.2. Sand is never text on paper (1.5). The primary action is walnut on light surfaces and sand on the ink band, as their own site already does (dark brown buttons on light, taupe on dark).

### 6. Photos
All from their own website (iStock, Unsplash, AI and fabric-house catalogue images removed). Graded with `photo_set.py` as one set; colour correction off for every finished piece and fabric, so no fabric changes colour; archive photos untouched.
- **Home hero:** the chair seat and cushion in a strawberry-and-bird print (IMG_3433, 2500 px, sharp). Desktop: 4:5, running to the right edge of the ink field at 46% of the width (file 1000/1360 px for a 662 px slot). Phone: a 2:1 strip above the headline. It is their most colourful, sharpest finished piece, and it says "upholstery" at a glance.
- **Gallery:** 17 photos, 4:5, 4:3, 3:2 and 1:1 crops chosen per photo so no piece is cut; 640/960 px.
- **Service heroes:** 1:1 crops (960 px for a ~470 px slot): the floral armchair (upholstery), tied springs (antiques), the stripped settee frame (repair), the caned bench (cane), the foam-cutting machine (foam), the showroom (4:5).
- **Second big photo moment:** the showroom interior, edge to edge at 2:1 (2200 px file).
- **Archive:** the old shop and truck (1270 px, shown at most 846 px) on the home page and About; the founder's family photograph on About.
- **Soft files shown small:** the Singer photo and the teal chair (upscaled phone photos) at 640 px files, never wider than 426 px.
- **People:** no names were published except the founder's, so workroom photos carry what is visible ("Weaving a new seat…"), never names.

### 7. Signature interaction
**"The work, by craft"**: a gallery of their own photos with chips for each craft (All, Upholstery, Cane & rush, Frames & springs, Cushions & pillows) and a live count. Each photo opens larger in a dialog with what it shows and a link to that service's page; arrow keys and buttons move through the photos showing; Esc closes and focus returns to the photo. Without JavaScript the chips hide and each photo is a plain link to the full image. Short version (11 photos) on the home page, all 17 on /our-work/, each service page shows its own.

### 8. Sketches

First phone screen, home (390×664):
```
+------------------------------+
| [crest + wordmark] [Estimate][≡]|
|##############################|
|## strawberry-print chair  ###|  2:1 strip, edge to edge
|##############################|
|▓▓ Upholstery &             ▓▓|  ink field
|▓▓ restoration since 1932   ▓▓|  H1 42px, paper, 3 lines
|▓▓ 4.8 ★★★★★ 34 Google rev. ▓▓|  links to listing
|▓▓ [Get an estimate][ Call ]▓▓|  sand / outline
|▓▓ 41 Prescott St · Directions▓|
+------------------------------+
```
First desktop screen (1440×900):
```
+------------------------------------------------------------------+
| [crest+wordmark] Services▾ Our work Showroom About  (860)… [Get an estimate] |
|▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓|##########################|
|▓ Upholstery &                    ▓|#  strawberry-print chair #|
|▓ restoration                     ▓|#  4:5, 46% of the width,  #|
|▓ since 1932        (H1 ~95px)    ▓|#  runs to the right edge  #|
|▓                                 ▓|#  and the top and bottom  #|
|▓ lead (2 lines, muted on ink)    ▓|#  of the field            #|
|▓ 4.8 ★★★★★ 34 Google reviews     ▓|#                          #|
|▓ [Get an estimate] [Call (860)…] ▓|#                          #|
|▓ 41 Prescott St · Directions     ▓|##########################|
+------------------------------------------------------------------+
```
Home page, as section shapes:
1. Hero: ink colour field + photo to the edge (rows 1–2).
2. **From our workroom** (signature, dominant): chips + three-column masonry of 11 photos on paper (row 1).
3. **What we do**: services index on stone; list of six rows left, a 4:5 photo right that follows hover and focus (phone: a thumbnail per row) (row 6).
4. **Rating band** on sand: "4.8" set at 184 px, stars, count, "See all 34 reviews on Google", "Leave us a review" (row 2).
5. **Four generations since 1932**: split, the archive shop photo running off the left edge, their own words right (rows 1–2).
6. **Showroom**: the showroom photo edge to edge, then text + booking left and the visit card (address, Directions, Call, hours with today marked, lazy map) right (rows 4–5).
7. **Common questions**: heading left, five `details` right (rows 3, 5).
8. **Closing** on ink: "Have a piece in mind? Send us a photo.", Get an estimate, Call, address, booking.
9. Footer on stone.

One service page (all five share it):
```
Home / Services / Cane & rush seats
+-------------------------------+  +-----------------+
| H1 Chair caning and rush      |  | 1:1 photo       |
|    seats in West Hartford     |  | (phone: 5:2     |
| 4.8 ★★★★★ 34 Google reviews   |  |  strip on top)  |
| [Get an estimate][Call]       |  |                 |
| 41 Prescott St · Directions   |  +-----------------+
| lead: their own words         |
+---------------------------------------------------+
| "Seats we weave": heading left | two-column list right, their descriptions |
| (optional ink band: a real sequence or advice from their words)            |
| The work: this service's photos, opening in the viewer (stone)            |
| Questions about this service (details)                                     |
| More from Imperial: three cards                                            |
| Closing (ink), estimate link carries ?work=cane                            |
```

### 9. Template tells checked (direction.md §9)
- Eyebrow labels, two-tone headlines, a pill above the hero H1, check-mark rows, icon-card grids, number strips, hover lift on every card: none.
- **Kept:** numbered steps twice, both real sequences from their words (foam: bring in → choose → 1–3 days; estimate page: review → fabric → pickup). The ink closing band is square-edged and full width, not a rounded panel. White/off-white is not the only rhythm: ink, sand and stone bands. The "More from Imperial" cards lift on hover (one set only, links to other pages).
- Craft §11: no stock palette (ink and paper with their own taupe and brown; no terracotta, no navy and amber), no tracked capitals, no count-ups, no fade-in on scroll.

### 10. First-screen trial
Five first screens were built in a scratch file (`work/explore/`, not delivered) and shot at 1440×900 and 390×664:
- **a.html, big split:** paper page, H1 left, the strawberry-print chair to the right edge. Clearly bigger than the baseline, but the same kind of page.
- **b.html, colour field:** ink field, H1 at 96 px, the tied-springs workroom photo to the right edge with a small inset of the chair. Striking, but the springs photo is busy (red toolbox, clutter) and the inset reads as a floating card.
- **c.html, mosaic:** three photos (chair, weaving, springs) beside the headline. The photos fought each other and the headline got pushed into a narrow column.
- **d.html, baseline:** paper, small serif H1, the photo framed in a rounded box in a column. What a one-page build would look like.
- **e.html, colour field + the chair (chosen):** the ink field from (b) with the chair from (a) running to the edge. At a glance it is a level above (d): the headline is nearly twice the size, the photo fills half the screen to the edge, and the ink and crest read as theirs. On a phone everything in the contract fits in 390×664, the address with Directions included.


The trial screens used "Custom upholstery & restoration since 1932"; the critique pass shortened the H1 to "Upholstery & restoration since 1932" so it sets in three lines on desktop (it ran to four).

## Pages and local search

Google listing category: **Upholstery shop** (read 21 Dec 2026). The home page says "Upholstery" in its H1 and title. Name, address and phone everywhere match the listing character for character: "Imperial Decorating & Upholstering", "41 Prescott St, West Hartford, CT 06110", "(860) 232-2277". The current site writes "41 Prescott St." with a period; trivial, not raised as a mismatch. Hours on the site and the listing agree (Mon–Fri 9–5; the signed-out listing shows only today's row).

| Page | Job | Title | H1 | Written for |
|---|---|---|---|---|
| `/` | What, where, proof; send people on | Imperial Decorating & Upholstering: Upholstery in West Hartford, CT | Upholstery & restoration since 1932 | upholstery West Hartford |
| `/custom-upholstery/` | Do they re-upholster my piece? | Furniture Re-upholstery in West Hartford, CT \| Imperial | Furniture re-upholstery in West Hartford | furniture reupholstery West Hartford |
| `/antique-restoration/` | Can they restore an antique properly? | Antique Furniture Restoration in West Hartford, CT \| Imperial | Antique furniture restoration in West Hartford | antique furniture restoration West Hartford |
| `/furniture-repair/` | Can it be repaired, and what won't they do? | Furniture Repair in West Hartford, CT \| Imperial | Furniture repair in West Hartford | furniture repair West Hartford |
| `/cane-and-rush/` | Do they re-cane / re-rush seats? | Chair Caning & Rush Seats in West Hartford, CT \| Imperial | Chair caning and rush seats in West Hartford | chair caning West Hartford |
| `/foam-and-pillows/` | New cushion foam, how fast; pillows | Cushion Foam & Custom Pillows in West Hartford, CT \| Imperial | Cushion foam and custom pillows in West Hartford | cushion foam replacement West Hartford |
| `/showroom/` | Visit page: where, when, what's there, book | Fabric Showroom in West Hartford, CT \| Imperial | Our fabric showroom in West Hartford | upholstery fabric store West Hartford |
| `/our-work/` | All the work, by craft (the signature in full) | Our Upholstery & Restoration Work \| Imperial, West Hartford | Our upholstery and restoration work | upholstery work photos West Hartford |
| `/about/` | Who they are; do they do the work themselves? | About Imperial: Upholsterers Since 1932 \| West Hartford, CT | Four generations of upholsterers since 1932 | upholsterer West Hartford family business |
| `/estimate/` | How to start: photo-first form, other ways, what happens next | Get an Upholstery Estimate in West Hartford, CT \| Imperial | Get an estimate | upholstery estimate West Hartford |

Ten pages. Pillows were grouped with foam (one own photo of pillows, few pillow-only facts). No reviews page (no readable review text). No search volumes were measured; the phrases are the plain service + town.

- **Structured data:** `LocalBusiness` on every page (name, legal name, url, phone, PostalAddress, image, logo, foundingDate, opening hours from their site and listing, hasMap). A `Service` block on each service page. No `aggregateRating` or `review`. No `sameAs`: no social profiles were linked from the site or listing. `url` and `image` assume launch at www.imperialdecorating.com.
- **Listing links:** "34 Google reviews" and "See all 34 reviews on Google" and "Leave us a review" use the listing's Maps link until the owner sends the short review link.
- **Directions** on every page (hero line, phone bar, menu, footer); the lazy map on the home page's showroom section and on /showroom/.

## Contact paths in the build
- Every "Get an estimate" goes to `/estimate/`; from a service page it carries `?work=` and the form opens on step 2 with a removable "For: …" chip. The form has no backend: the last step shows what would be sent and says nothing was sent, with the phone number to call today. Without JavaScript the form shows a note to call.
- "Book a showroom visit" goes to their Calendly page (`https://calendly.com/imperial-decorating`), labelled "Booking opens our appointment page".
- The phone bar (Estimate · Call · Directions) appears once the hero buttons scroll away and hides over the closing band, the footer and any open dialog. Not on /estimate/.

## Facts to confirm
1. **Free estimates:** the repair page says "We offer free estimates". The site says estimates are free (home, estimate, upholstery, antique, cane and repair FAQs). True for every service?
2. **Where the estimate form should send:** connect it to their existing JotForm account (form 242404283712147) or a form-to-email service that accepts photo uploads. No email address is published anywhere; send one if it should appear.
3. **Hours:** Monday–Friday 9 AM–5 PM, closed weekends (site and listing). Still right? The **holiday closure 24 Dec–3 Jan 2027** on the current home page was left off (it ends within two weeks); add it to the listing's hours if it isn't there.
4. **Parking, entrance, transit:** not stated anywhere; the showroom page says nothing about them until confirmed.
5. **Accessibility:** "Wheelchair-accessible restroom and seating" comes from the Google listing's About tab. Confirm.
6. **Photos:** all 25 photos used are the IMG/archive files from their own site. Confirm they are all their own work and premises, and who the people are (no names are shown; only the founder is named, from their About page).
7. **Founder photo:** the About page says Joseph A. Gallinoto is "shown seated". The caption repeats that. Confirm which seated person, if they want it clearer.
8. **"Imperial Guarantee":** the re-upholstery page says workmanship is covered by it, but gives no terms. Left off the site; send the terms to show it.
9. **In-stock specials "20–50% off"** (showroom page, as published): still running?
10. **Custom-order fabric delivery "usually one to three days"** and **foam "1–3 days (sometimes the same day)"**: still true?
11. **"One of the oldest upholstering companies in the state of Connecticut"**: their own claim, kept once on About in their words. Keep?
12. **Years:** their pages say 93, 94 and "almost 100" years; the site uses "since 1932" only.
13. **Leather:** antique expertise lists "Leather"; the repair page says "We don't mend leather or splits in fabric". Both kept where each was published. Is that the right reading (upholstering in leather yes, mending torn leather no)?
14. **Google review link:** send the Business Profile's short review link for "Leave us a review".
15. **Logo:** the side-by-side logo was rebuilt from their large 1335 px logo file (crest and wordmark placed as on their current header). Send original logo files if they have them.
16. **Design houses list:** taken from their home page text and showroom logos. Still carried?
17. **Commercial, medical and hospitality clients:** from their home page. Keep?
18. **Launch address:** structured data assumes the new site replaces www.imperialdecorating.com. The current site's old URLs (/services, /new-page, /expert-furniture-repair, /foam-replacement, /cane-and-rush-weaving, /estimates, /contact, /newsletters) need redirects to the new pages.
19. **Newsletters:** the current site has seasonal newsletter posts (with AI-generated images). Not carried over; say if they want a newsletter page.

## Research notes (not on the site)
- Sources, blocks and hosts requested: `work/brief/sources.md`. Yelp refused automated access; Google's signed-out "limited view" gave the rating, category, hours row and accessibility, and Google's map card gave the count (34). No review text, owner-reply or photo counts were visible.
- No quotes appear anywhere on the site; nothing had to be repaired.

## The current site, audited (21 Dec 2026, simulated phone: 1.6 Mbps, 150 ms, CPU ×4, 390×664)
Squarespace site launched in 2025 (their own newsletter says so), so this is a Standard redesign, not a rescue.
- Phone number first appears 10,737 px down the home page (16.2 phone screens), as plain text; no tap-to-call link on the home page (one on Contact only).
- No rating or reviews anywhere on the home page; Google shows 4.8 from 34.
- No call, booking or estimate button on the first phone screen ("Book an appointment" sits inside the menu); the first booking button is 17.6 screens down, the address 16.9.
- Three dead links (404 on 21 Dec 2026): footer "Get an Estimate" → /request-an-estimate/, home "Find Your Inspiration" → /blog, "repair" on the re-upholstery page → /furniture-repair.
- Stock photos: 5 of 8 on re-upholstery, 4 of 5 on antique restoration (including its first photo), 6 of 8 on the showroom page, 3 of 4 on pillows; 22 stock images across the site.
- 3.0 MB in 66 requests; largest paint 3.0 s; load 16.2 s. Two H1s on the home page; none on Estimates.
- A red "SHOWROOM CLOSED FOR HOLIDAY BREAK 12/24-1/3/27" notice over the hero (kept off the new site; in Facts to confirm and the pitch's listing advice).
- What it does well and was kept: the crest and wordmark, the brown/taupe palette, serif headings, their own photos, the Calendly booking page, the estimate-by-photo process. Its address, phone and hours agree with the Google listing.
- New site, same script and day (from the local preview server): 502 KB in 16 requests, largest paint 1.6 s, tel link, rating, actions and Directions on the first phone screen. Its one finding, "not served over https", is the local preview server; the live site will be https.
- The estimate page's form is a JotForm embed; its header image host (files.jotform.com) stayed blocked here, so nothing about that image is claimed.

## Critique passes
**1. Essential's list (craft.md §12), home and each page type.** First phone screen answers rows 1–2 (the work, since 1932, the rating) with the primary action, at 390×664 and 360×640 on every page. Call and Directions reachable everywhere on phones (bar; check.js: tel and Maps links on screen at 1,500 and 4,000 px). Lazy map under the address. Sameness: no rating pill above the headline, no call-first emergency layout, photo-led ink field. Fixed in this pass: the home H1 ran to four lines on desktop (shortened); hyphen breaks in "re-upholstery" and "in-house" (kept whole); the story photo didn't reach the left edge (margin rule lost to a more specific one); a repeated address in the visit card; Directions styled as a primary button (now outline, so walnut stays for the main action).

**2. Standard list (composition.md §13).**
- Owner's eyes: their first phone screen is a dim photo, the logo, a menu and a red holiday notice; the new one has their work in colour, the H1, 4.8 stars, two actions and Directions. The difference is obvious at a glance, and the crest and browns keep it theirs.
- Against Essential: photos edge to edge in three places at 1440 (hero chair to the right edge, the archive shop to the left edge, the showroom band full width); the rating as a 184 px number in its own band; the story led by the archive photo large.
- Rhythm: ink → paper (dominant gallery) → stone → sand → paper → photo band + stone → paper → ink → stone. Fixed: three paper sections in a row (showroom section moved to stone).
- Nothing repeats: removed repeated facts between notes, lists and FAQs on the antique, repair, cane, foam and upholstery pages, and a repeated sentence on About. Small galleries (4 photos) set in two columns so there's no hole.
- Every link does what it says (site_check: all internal links resolve; service buttons carry `?work=`).
- Skimming customer: no line reads as an offer or promise beyond their own published words (free estimates, 1–3 days, 20–50% specials are all theirs and all in Facts to confirm).

**3. Motion (motion.md §8), desktop and phone, and with reduced motion.** Nothing fades in on scroll; only lazy images fade (0.6 s) over a tinted box, and the overlapping layers are excluded. Curves and times are the tokens (sheet 0.5 s in / 0.22 s out; services menu 0.3 s / 0.2 s; bar 0.5 s / 0.24 s; pill and FAQ 0.42 s; press 0.16 s; hover 0.24 s). Hover movement only under `(hover:hover) and (pointer:fine)`. The nav pill is placed without a transition on load and on font load; it only slides on resize. Reduced motion: no movement; fades and colour changes at 0.2 s (states script: PASS). A reload halfway down shows everything (images already loaded skip the fade). No compare slider on the site, so §8.10 doesn't apply.

## Gate results (final run, 21 Dec 2026, after the last change)
- `site_check.js`: **PASS**, 10 pages, 0 must-fix, 0 should-fix. Structured data parses on every page (LocalBusiness; plus Service on the five service pages).
- First load at 390 px (check.js): home 271 KB / 6 requests; service pages 204–291 KB / 6; showroom 289 KB; our work 281 KB; about 205 KB; estimate 174 KB / 5.
- `verify_quotes.py` on all ten pages: 0 quote elements, 0 failures, no unchecked curly-quoted text (the site carries no quotes).
- States, home (`work/states-home.js`): 32 passed, 0 failed (menu, Esc and focus return, bar timing and contrast, FAQ, chips and live region, services menu by keyboard, gallery viewer with arrows and focus return, focus rings on phone and desktop, reduced motion with `reducedMotionAllows` set to Standard's list).
- States, estimate (`work/states-estimate.js`): 28 passed, 0 failed (every step, empty-submit errors in view, blur validation, error clearing, Back, photo listing, success summary that says nothing was sent, `?work=` prefill and clearing it). No dark band on this page, so no focus-dark shot.
- Pitch: check.js 0 must-fix; the one should-fix is the expected missing LocalBusiness JSON-LD (the pitch isn't part of the site). Quotes: 2 checked against local-search.md, 0 failed. 10,685 px tall at 390 px (16.1 screens).
