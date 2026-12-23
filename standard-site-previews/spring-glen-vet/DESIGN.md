# Spring Glen Veterinary Clinic: Standard site

Preview of a proposed new website for Spring Glen Veterinary Clinic, 1632 Whitney Ave, Hamden, CT 06517, (203) 248-2104. Built 23 December 2026. The brief, audit, checks and working files are outside this folder.

## The job

A pet owner in Hamden (often new to the area, or unhappy with their last vet) is choosing where to take a dog or cat. The site has to make them trust this clinic in the first screen (the Google rating, the people, how they explain things) and make starting easy: an existing client books in the Pet Portal, a new client calls or sends a request, everyone can open the clinic in Google Maps in one tap and sees whether it is open right now (it closes every day for lunch).

## Research

### Buying situation

| Question | Answer |
|---|---|
| Urgency | Mostly planned (wellness, vaccines, dental, surgery); sometimes a sick pet "pronto" (LindP, 2020). No published emergency service: the old emergency page is gone. |
| Where | At the clinic, 1632 Whitney Ave. Customers come to it: Directions, hours and the map matter. |
| One-off or ongoing | Ongoing: a relationship over a pet's life ("taken care of our sheepdogs for 30 years", MariM, 2020). |
| Prices | Not published. One survey complaint about a quote lower than the bill (JacqE, 2020). Payment policy and CareCredit are published. |
| Risk | Health of a family member; licensed profession; anesthesia for dental and surgery. |
| How they feel | Worried about the pet, sometimes nervous ("i was so nervous", AmanM, 2021); new to the area and looking for a vet they can trust. |
| Who decides | The owner, often a family; pets have names in almost every review. |
| How they compare | Ask other dog owners (AmanM), read reviews, compare with past vets ("treatment plans involve doing the most extensive, and expensive, procedures", BriaD, 2020). |

### Reviews (newest 50 post-visit surveys, 5 Nov 2020 to 19 Apr 2021; Google review text is not visible signed out)

Counted with `review_tally.py`, then checked by reading each hit:
- Dr. Mags named in 11 of 50.
- Explaining and taking time (explained, summarized, re-explain, spent a lot of time, explanations, answered my questions): 7 of 50 (AnnR, AmanM, JohnW, BriaD, JacqE, CarlJ, DianS).
- New clients or new to the area: 9 of 50 (JohnW, DianS, JacqE, WendM 26 Nov, AlecD, ElsyR, LindP, BriaD, AmanM).
- Drive a long way to come: 3 of 50 (EverW from Torrington, SaraJ "almost an hour", WendM "an hour away"); the tally's 4th hit ("Drive up appointments") is a false match.
- 15 of 50 mention curbside care during COVID; none of those are quoted.
- Ratings: 49 five stars, 1 four stars.
- Lower notes: JacqE (quoted $140, charged $220, "I would have appreciated an update on price"). AlexG and JohnW missed being in the room (COVID).
- Named staff: Dr. Mags (11), Kayla (1, JoeS), Sarah (1, LoisD, an adoption, personal), Dr. Cosgrove (2) and Deena and Sophia (1): the last three are not on the current team page, so they are not on the site.

Published evidence used: BrightLocal Local Consumer Review Survey 2026 (68% only use businesses rated 4 stars or higher; 92% care about star ratings; 44% care that reviews were posted in the last month; 54% go on to the website after reading positive reviews; 89% expect responses, 42% unlikely to use a business that never responds). Nielsen Norman Group, "Trustworthy Design" (up-front disclosure, current content) and "Photos as Web Content" (real people studied, stock ignored).

### Decision table (ranked)

| # | Customer question | Evidence | The site's answer | Where |
|---|---|---|---|---|
| 1 | Do other pet owners trust them? | Google 4.6 from 340 reviews (23 Dec 2026); BrightLocal 68% use only 4+ stars; 49 of the newest 50 surveys gave five stars | Rating with stars, count and link in the first screen of every page; compact again beside the people section (every readable review is over two years old, so no rating band of its own; dated quotes carry the proof, composition §3) | Hero; people section; header area of inner pages |
| 2 | Will the vet explain things and not rush or upsell? | 7 of 50 surveys praise explanations and time; BriaD on "practical" vs "extensive, and expensive" plans; own words: "all of your questions will be addressed" | H1 "A Hamden vet for dogs and cats who takes the time to explain"; Dr. Mags section with two dated quotes on explaining (JohnW, BriaD) | First screen; section 2 |
| 3 | Who will treat my pet? | Dr. Mags named in 11 of 50; team page lists four people with photos; NN/g | Dr. Mags shown large with what clients say; the team on About | Section 2; About |
| 4 | Do they take new patients, and how do I start? | 9 of 50 surveys are new clients; own words "If you’re new to Southern Connecticut…"; the Pet Portal is for existing clients only | "New here?" section with the first visit in their own steps and a new client's quote; the booking page has the portal for clients and a request form for new ones | Section 5; Book page |
| 5 | Do they do what my pet needs? | Service pages on their site; "no two pets are exactly the same" | Signature: the Dog / Cat care guide (what a visit covers for that animal, the core vaccines from their list), then service rows to one page per service | Sections 3 and 4; service pages |
| 6 | Are they open now, where, can I park? | Mon–Fri 9–5, closed 1–2 daily for lunch, weekends closed (site, every page; Google shows Wednesday 9–1, 2–5); wheelchair accessible parking lot and restroom (listing); old site has hours 5.5 phone screens down | Open-now status with lunch break in the first screen; hours table with today marked; address, Directions, map, parking | Hero; section 6; Visit page |
| 7 | What will it cost, how do I pay? | JacqE's quote vs bill; payment policy and CareCredit published | Payment in full at the visit, the cards, cash and CareCredit, in plain words; no prices invented | Visit section, Book page, FAQ |
| 8 | Can I get refills and food? | In-house pharmacy, online order forms, online store, price match "call for details" | Pharmacy page | Services; Pharmacy page |

### Ways to act (ranked)

1. **Book a visit** (primary, every page): goes to the Book page, which sends existing clients to the Pet Portal and gives new clients a request form. The portal's own login is the only working online system, and it only serves people already on file.
2. **Call (203) 248-2104** (secondary): answered in clinic hours; the fastest way to be seen.
3. **Directions** (Google Maps, name and full address): in the first screen, the phone menu and the phone bar.
Phone bar: Book, Call, Directions (icon and word).

## Design direction

### Identity material found
- Logo (home header, springglenvetclinic.com, 251×80 only): a grey paw print whose pad holds a teal dog silhouette and a light-blue cat silhouette, the name in a soft teal book serif.
- Colours from the logo: teal #68B0B0 (the dog), sky #A9D6EE (the cat), paw grey #D0D0D0.
- Their words: "no two pets are exactly the same, so they shouldn’t all be treated the same", "“Cookie cutter” care isn’t something you’ll find here", "better known as Dr. Mags", "compassion and professionalism with love and even some fun".
- Their photos: the cat in a window (Google cover photo, posted by the clinic, Aug 2024); four team portraits, each holding a patient (site, 2022); a staff member with a golden puppy (home page).
- Place: Whitney Avenue in the Spring Glen part of Hamden, "a couple miles from Lake Whitney".

### Concept
**The dog and the cat in their logo, side by side.** The logo puts a teal dog and a sky-blue cat together in one paw; the site does the same: the first screen is split into the logo's teal and sky, a dog's photo on the teal side and a cat's on the sky side, one headline across both. Teal keeps meaning dogs and sky keeps meaning cats in the signature Dog / Cat care guide. The type echoes their book-serif wordmark. Personal and neighbourly, never cookie-cutter: every claim is theirs or their clients'.

What it decides:
- **Type:** a book serif for display (Newsreader, upright, medium weight) answering the serif in their wordmark; a friendly, open sans for reading (Figtree).
- **Colour:** teal and sky from the logo at full strength in the two halves (hero, closing band); deep teal for the action; a deep teal-ink for the one dark band and the footer; white plus one pale sky tint.
- **Photos:** daylight snapshots shown at their own size in tall rounded frames, faces and paws whole; no cut-outs, no stock.
- **Shape language:** pills for everything you press; photos in rectangles with a 20px radius; information in hairline cells, square.
- **The one device:** the teal / sky pair, used in the hero split, the Dog / Cat guide and the closing band. Nowhere else.

### References
Skipped: the brief is to work from the business's own material, and looking up other practices' sites wasn't needed to judge this one (direction.md §4 marks it optional).

### Type
- Display: **Newsreader** (variable, weight 500 for headings). A transitional book serif like the logo's lettering, with a sturdy medium weight at large sizes. Upright only.
- Text: **Figtree** (variable, 400/600). Open, friendly, very readable at 17–18px, with plain figures for the phone number and hours.
- Scale (phone / desktop): H1 40 / 84; section H2 34 / 52; H3 22 / 26; lead 18 / 21; body 17 / 18; small 15 / 15. Nothing under 14px.

### Colour

| Token | Hex | From | Use | Contrast |
|---|---|---|---|---|
| --dog | #68B0B0 | logo dog | hero and closing left half | ink on it 6.2:1 |
| --sky | #A9D6EE | logo cat | hero and closing right half; action on the dark band | ink on it 10.0:1; on --deep 8.1:1 |
| --teal | #1D6A6C | logo teal, deepened | primary buttons, phone bar, links | white on it 6.3:1 |
| --deep | #10393B | teal, darkest | signature band, footer | white on it 12.6:1 |
| --ink | #182628 | | text | 15.6:1 on white |
| --muted | #4A5B5E | | secondary text (white and tint only, never on the halves) | 7.1:1 on white, 6.4:1 on tint |
| --tint | #E8F4FA | sky, pale | one band per page at most | |
| --line | #D3DFE2 | paw grey, cooled | hairlines | |

### Photos

| Photo | Where | Crop | Why |
|---|---|---|---|
| Cat in the window (Google cover, owner's) | Home hero, sky side | 4:5 crop from x 792 (right of the flag, which hangs across the window's top-left), ears whole; shown square on phones | The sharpest photo they have, and theirs. The flag can't share a frame with the ears (their tips sit higher than its lower edge), so every crop starts right of it. Shown at most 290px wide (442px file). |
| Sara with a white puppy | Home hero, dog side (4:5, square on phones); About (whole) | Around her face and the puppy | A person with a patient, no mask, not a selfie |
| Dr. Mags with a kitten | Home people section; About | 3:4 whole | The person reviews name most; his photo pulls a face, so it stands beside the words about him, never in a first screen |
| Kayla, Abby | About | 3:4 whole | Team cards, all four with photos |
| Golden puppy and a team member | Home "New here?" section | 6:7 whole | A first visit's feeling; the only other photo over 200px wide |
| Small 272px files (exam room, waiting room, kittens, three staff) | Not used | | They would show under 200px wide or above their size |

### Signature interaction
**"No two pets alike": a Dog / Cat care guide.** A two-way switch in the logo's colours (teal Dog, sky Cat). Each side lists what a wellness visit covers for that animal, the core vaccines from their own list (canine: rabies, distemper, hepatitis, parvovirus, parainfluenza; feline: rabies, distemper, calicivirus, herpes virus type I), the lifestyle vaccine they mention for that animal (Bordetella; feline leukemia for outdoor cats), what changes for a puppy or a kitten, and one dated client sentence; it ends with "Request a dog visit" / "Request a cat visit" opening the booking form with the animal chosen. The proof it carries: clients praise being told things up front ("how you equip me to better care for him", KathS, 2021), and the guide does that before the visit. Keyboard: arrow keys between tabs. Without JavaScript both panels show, one after the other.

### Sketches

Phone first screen (390×664):
```
+------------------------------+
| [logo]   [Call] [Book] [≡]   |
|##############|###############|
|## teal       |  sky        ##|
|## [Sara +    | [cat, 4:5]  ##|
|##  puppy 4:5]|             ##|
|##############|###############|
| A Hamden vet for dogs and    |
| cats who takes the time to   |
| explain (H1)                 |
| ★★★★½ 4.6 · 340 Google rev. >|
| ● Open now until 1pm, then 2 |
| 1632 Whitney Ave  Directions |
| [ Book a visit ][ Call ]     |
+------------------------------+
```

Desktop first screen (1440×900):
```
+--------------------------------------------------------------------------+
| [logo]                    Services v  About  Visit  (203) 248-2104 [Book] |
|################ teal ################|################ sky ##############|
|        A Hamden vet for dogs and cats who takes the time to explain       |
|                           (H1, centred, 84px)                             |
|   Dr. Mags leads a small team at 1632 Whitney Ave in Spring Glen (lead)  |
|  ★ 4.6 340 Google reviews  |  ● Open now until 1pm  |  1632 Whitney Ave > |
|                    [ Book a visit ] [ Call (203) 248-2104 ]               |
|        +--------+                    |                   +--------+       |
|        | Sara + |   For dogs         |        For cats   | cat in |       |
|        | puppy  |                    |                   | window |       |
+--------+--------+--------------------+-------------------+--------+-------+
```

Home page, section by section:
1. Hero: teal | sky halves, centred type, two tall photos standing on the bottom edge.
2. "Dr. Mags" (white): asymmetric split, his portrait large on the left, two dated quotes on explaining set as type on the right, the compact rating beside the heading, link to About.
3. Signature "No two pets alike" (deep band, dominant): heading, Dog / Cat switch, the panel as two columns of facts plus a quote.
4. Services (white): a tight list of six rows, each the service's name, one line, to its page.
5. "New here?" (tint): the first visit as four real steps with the puppy photo beside them, one new client's quote, and three FAQs.
6. Visit (white): hours table with today marked and the live status, address, parking, payment, Directions and the map, one client's line about the drive.
7. Closing (teal | sky halves again): "Book a visit" and the phone, the address.
8. Footer (deep).

A service page (Dental care):
```
Home / Services / Dental care
+-------------------------------- tint ---------------------------------+
| Dog and cat teeth cleaning in Hamden (H1, type-led)   ★ 4.6 · 340 >    |
| lead: cleaning and polishing under anesthesia, with dental X-rays      |
| [Book a dental visit] [Call]     1632 Whitney Ave · Directions         |
+-----------------------------------------------------------------------+
| What's included: hairline list           | Signs to watch for          |
| How a dental day goes: 3 real steps (anesthesia, blood work, X-rays)   |
| Questions (details)                                                    |
| Other services: 3 rows                                                 |
| Closing halves                                                         |
```

### Template tells checked
- Eyebrows, two-tone headings, pill above the H1, three check marks, icon cards, 01/02/03 on non-sequences, stats strip, rating card floating on the hero photo, hover lift, photo zoom, middle-dot meta strings, a colon gloss habit, rules down the left of every quote: none.
- Kept, with the information each carries: numbered steps for the first visit, surgery day and pharmacy orders (each a real sequence the customer goes through, from their pages); one centred set piece (the hero over the split, which is the concept); the dark band is used once above the footer (the signature).
- The house default first screen (headline and facts on the left, photo to the right edge): not used. The hero is centred over two colour halves with two photos standing in them.

### First screens tried (direction.md §11)

Screenshots in the working folder `options/`.
- **A, colour field** (`opt-a-d.png`, `opt-a-m.png`): deep teal field, the H1 large on the left, the cat in an arch on the right, facts in a sign strip along the bottom. Strong, but text-left and photo-right is the house default in other clothes, and on phones the rating fell below the fold.
- **B, type-led** (`opt-b-*.png`): a very large H1 on white with the cat set inline in the words, a dark fact strip and a strip of four portraits below. The inline cat is too small to read, and the strip needs the cat wider than its file allows.
- **C, the logo's dog and cat** (`opt-c-*.png`): the screen split into the logo's teal and sky, one portrait standing in each half, the H1 centred across both, facts in one line, the two buttons. On phones the two photos sit side by side above the text.
- **Baseline** (`base-*.png`): light page, the cat framed in a column beside the text.

**Chosen: C**, with the halves at the logo's full teal and sky rather than pale tints (the pale version read washed out and added two pale backgrounds). Covered logo and words, it is still recognisably theirs (their two colours, a dog and a cat side by side), and it is a different kind of page from the baseline at a glance, which A and the baseline are not.

## Pages

Google listing category: **Veterinarian**. The home page says "veterinarian" in the Dr. Mags paragraph and the title.

| Page | Title | H1 | Written for |
|---|---|---|---|
| / | Spring Glen Veterinary Clinic: Vet for Dogs and Cats in Hamden, CT | A Hamden vet for dogs and cats who takes the time to explain | vet Hamden CT, veterinarian Hamden |
| /wellness-vaccines/ | Pet Wellness Exams and Vaccines in Hamden, CT \| Spring Glen Veterinary Clinic | Wellness exams and vaccines in Hamden | pet vaccinations Hamden |
| /dental-care/ | Dog and Cat Dental Care in Hamden, CT \| … | Dental care for dogs and cats in Hamden | dog teeth cleaning Hamden |
| /spay-neuter-surgery/ | Spay, Neuter and Pet Surgery in Hamden, CT \| … | Spay, neuter and surgery in Hamden | spay and neuter Hamden |
| /diagnostics/ | Pet X-Rays and Diagnostics in Hamden, CT \| … | X-rays and diagnostics for pets in Hamden | pet x-ray Hamden |
| /end-of-life-care/ | Pet Euthanasia and End-of-Life Care in Hamden, CT \| … | End-of-life care for dogs and cats in Hamden | pet euthanasia Hamden |
| /pharmacy/ | Pet Pharmacy and Prescription Refills in Hamden, CT \| … | Pet pharmacy and prescription refills in Hamden | pet prescription refill Hamden |
| /about/ | About Dr. Mags and Our Team in Hamden, CT \| … | Dr. Mags and the team at Spring Glen, Hamden | Dr. Mags Hamden vet |
| /visit/ | Hours, Directions and Parking in Hamden, CT \| … | Visit us at 1632 Whitney Ave, Hamden | Spring Glen vet hours, 1632 Whitney Ave |
| /book/ | Book a Vet Appointment in Hamden, CT \| … | Book a vet visit in Hamden | vet appointment Hamden |

No search volumes were measured. Counseling (diet, behavior) sits on the wellness page, as part of the wellness visit, where their own page puts it.

Booking: the only online system (Covetrus Pet Portal) opens on "Log in to your account" and "Find your account", so it serves existing clients. Every Book button goes to the Book page, which leads with the portal button for clients and has our own three-step request form for new clients (`?pet=` and `?work=` choose the animal and the visit; it shows what would be sent and sends nothing). The open-now status is used because the site's hours block and Google's listing agree (Wednesday 9–1 and 2–5 on Google; Monday to Friday with the 1–2pm lunch break on every page of the site); the conflicting "six days a week" line and the vendor page are in Facts to confirm.

## Reviews on the site

All quotes are word for word from the clinic's post-visit survey page (Covetrus, linked from their site's "Our Reviews" widget), with the reviewer's name exactly as the page gives it (the survey system shows the first four letters of the first name and an initial run together, such as "JohnW") and the month. No characters were repaired: every quote chosen needed none. AnnR's line on explaining was dropped from the home page in the critique, because its "helpful-explained" would be the first thing a reader noticed; BriaD's line on Dr. Mags explaining his thought process stands in its place. Every readable review is from November 2020 to April 2021, so the rating stays compact and the quotes stand beside what they back; there is no reviews page. None of the quotes chosen describe curbside (COVID) visits or name staff who aren't on the current team page.

## Facts to confirm

1. **Current Google reviews.** Google's review text wasn't readable for us, and the newest review we could read anywhere is from April 2021. Send us 4 to 6 recent Google reviews you're happy to show (or let us read them on your Business Profile), and we'll swap them in for the 2020–2021 survey quotes.
2. **Hours.** The site shows Monday to Friday 9am–5pm, closed 1–2pm for lunch, closed weekends (your site's hours block and Google agree). Your home page also says "We’re open six days a week", and the AppointMaster review page lists Monday–Friday 9–7 and Saturday 9–2. Which is right today?
3. **Holiday closures.** The old site still shows a 2021 Christmas and New Year popup. Which holidays do you close for? We'd show a short notice only when one is coming up.
4. **Emergencies and after hours.** The old "Having an emergency?" page is gone (404). What should a client do when their pet is sick outside your hours, and do you see same-day sick visits? The site currently only says "If your pet is unwell today, please call."
5. **Who is on the team now.** We show Dr. Mags, Sara (Head Technician), Kayla (Practice Manager) and Abby (Veterinary Assistant, part time), from the team page and its 2022 photos. Anyone to add or remove? A sentence from each, and a bio for Dr. Mags (his is "Bio coming soon")?
6. **Pet Portal.** Can new clients use it (it opens on "Find your account")? Is https://olsr1.covetrus.com/?AID=sBpbTu353GaLE523TYID86KWJHQF8VG3R8EQHJZW2&cl=1 the right link to keep?
7. **Where form requests go.** Which email or system should first-visit and refill requests reach, and do you call people back to book (the site says "we’ll call you to set up a time")?
8. **Offers.** Your promotions page says "NEW Reduced Prices for annual visits", and a client mentions a senior discount. Are either current, and what exactly are they? Neither is on the site yet.
9. **Radiologist.** Your diagnostics page says every X-ray is evaluated by a board-certified radiologist. Is that still so? The site repeats it.
10. **Online store.** Is springglenvetclinic.securevetsource.com still active? We couldn't reach it, so it isn't linked.
11. **Google review link.** Send us your own short review link from your Business Profile for the "Leave us a review" links (they open your Maps listing for now).
12. **Logo file.** We only have a 251×80 copy of the logo, so it's shown small. A larger file or the original artwork would let it show sharper and bigger.
13. **Photos.** A few photos of the front of the clinic, the parking lot, the waiting room and an exam room would let the Visit page show the place. All the photos we have are 2022 team portraits and one cat.
14. **Map pin.** The map uses the embed from your contact page. Confirm it drops the pin on 1632 Whitney Ave.
15. **Species.** The site says you care for dogs and cats. Do you see any other animals?
16. **Street address format.** The header of the old site reads "Hamden, CT 0651" (the 7 is missing); the new site uses 06517 everywhere, as Google does.

## Changes after the critique passes (as built)

The sketches above are the plan; these are the places the build moved from it, and why.

- **Service pages have no FAQ.** Each one drafted for dental, surgery, diagnostics, end-of-life, pharmacy and wellness repeated a sentence already on that page ("nothing repeats", composition critique). The home page keeps three (paying, running late, prescription food), the Book page two.
- **Dental, surgery, end-of-life and pharmacy pages carry no client quote.** None of the 50 readable surveys mentions those services; a general quote there would repeat the home page's proof. The rating with its link stands in the first screen of each. Diagnostics quotes KentG (blood drawn, followed up) and ElizP; wellness DianS and JacqE.
- **"What's included" lists run in two columns** on desktop where there is no side content, so no section leaves half the width empty.
- **Pharmacy:** the pick-up step says "any time we're open" instead of restating the hours, and the offers list no longer restates "approved by a veterinarian" from the steps.
- **Footer hours** are one line with a link ("Open Monday to Friday. Hours and directions"); the full table lives on the home page and the Visit page only, and the open-now status shows at most twice per page.
- **Uneven two-column sections** (visit, pharmacy, wellness, surgery) use a sticky short column on desktop instead of leaving a gap of 450px or more beside the long one.
- **Tap targets:** inline rating, address, Directions, footer and "post-visit survey" caption links have a 44px tap area (caption links get it from padding with an equal negative margin, so the text doesn't move).
- **No-JavaScript view:** the Dog and Cat panels both show, one after the other, with the switch hidden; the hours fall back to the written line. Reloading halfway down the page shows everything in view at once (no entrance motion).

## Gates

Run on 23 December 2026 against http://localhost:8863/spring-glen-vet/.

- `site_check.js` (all 10 pages): **PASS**, 0 must-fix, 0 should-fix. Every page has VeterinaryCare and LocalBusiness structured data, a unique title, noindex. The first run had 10 must-fix (tap targets under 24px: the visually hidden map link, inline Directions, "340 Google reviews", the footer phone, a "Book a visit" cell) and 14 should-fix (24 to 44px targets; four pages with one column ending far above the other); the second had 10 should-fix (caption "post-visit survey" links 24px tall, footer "Visit" and "Yelp" under 44px wide). All fixed as listed above.
- Home page measured with `audit_site.js` the same way as the current site: 1.7 seconds to load and to the main content, 272 KB in 10 requests, no covering layer, tap-to-call and Directions in the first screen, no tap target under 24px, no text under 12px.

- `states.js` on the home page: 22 passed, 0 failed (menu, services menu, phone bar showing and hiding, Dog and Cat switch with keys, lazy map, focus rings on phone and desktop, reduced motion, no console errors). An earlier run had one failure: Google's map tiles inside the embedded map (google.com/maps/vt) were refused by this machine's network (403), which check.js lists under "inside embedded frames, not counted". The map is Google's own embed of their listing, so this is the sandbox, not the page; the latest run had no errors.
- `states.js` on the Book page: 23 passed, 0 failed (the three steps, errors on blur and submit, the "For:" chip from `?pet=` and `?work=`, the summary that says nothing was sent, focus, reduced motion).
- `verify_quotes.py` (reviews.json, with facts.md): home 6, wellness 4, diagnostics 2, about 4, visit 1 quotes checked; 0 failed, 0 warnings. Pitch: 17 checked against reviews.json, facts.md and local-search.md; 0 failed, 0 warnings.
- Pitch `check.js`: 0 must-fix; 1 should-fix, "No LocalBusiness JSON-LD", expected (the pitch is not part of the site and is noindex). Length on a phone: 11,368px, 17.1 screens.

## Pitch notes

- The compares use the `phone-first.png` and `desktop-first.png` that `audit_site.js` saved for both sites on 23 December 2026, converted to WebP (780 × 1328 and 1440 × 900). The current site's audit could not reach api-ro.userway.org: that host serves the UserWay accessibility button, not the site's fonts, images or booking, so the only difference from what customers see is that floating button. The compares stay.
- The cropped emergency-page image is a screenshot of https://springglenvetclinic.com/having-an-emergency/ (status 404) taken the same day at the same phone size, cropped, not edited.
- Listing actions are limited to what the signed-out view showed: the appointment link to covetrus.com, no description, one owner photo (the cat, August 2024). Review replies and photo counts weren't visible, so replies are a question in "What we need from you".
- Speed is in the footnote only (4 seconds to the main content today, 1.7 on the new site, same throttling); it isn't one of the findings, because the covered first screen is the bigger and more visible problem.
