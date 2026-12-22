# Spring Glen Veterinary Clinic: Standard site

Preview of a proposed new website for Spring Glen Veterinary Clinic, 1632 Whitney Ave, Hamden, CT 06517, (203) 248-2104. Built 22 December 2026 from the business's own website, its Google listing and its post-visit survey pages. The brief, the audit, the checks and working files are kept outside this folder.

## 1. The job, the reader, the situation

- **Job of the site:** let a Hamden-area pet owner see in seconds that this is a personal, unhurried practice whose vet people know by name, then book (existing clients in the Pet Portal, new clients by phone or a request), call, or get directions.
- **Who is reading:** owners of a dog or cat. Two groups show up in the surveys: long-time clients (one has come "since 1981", another "for 30 years") and people who just moved to the area or are leaving another vet (at least 29 comments are about a first visit, 2017–2020).
- **Buying situation:**
  - Urgency: mostly planned (wellness, vaccines, dental), sometimes "my pet is sick today" → phone first for urgent, book for planned.
  - Where: at the clinic, so the address, directions, hours, parking and accessibility matter.
  - Ongoing: a relationship over years. The people matter more than anything.
  - Prices: not published. Customers fear being pushed into the most expensive option; two comments wished for a price up front.
  - Risk: the health of a family member; licensed (DVM).
  - Feeling: worried, protective; pets that hate the vet ("turns into a growling meanie"), owners who call themselves a "nervous Nellie".
  - Comparison: reviews; "nearby clinics that I had researched"; leaving a previous vet.

## 2. Research

**Ratings (read 22 Dec 2026):** Google 4.6 from 340 reviews (map card; the signed-out panel is a limited view with no review text). Post-visit surveys (Covetrus Rapport, the clinic's reminder vendor): 903 of 959 gave five stars, 9 Nov 2017 – 19 Apr 2021, 406 with written comments. Yelp, Facebook and Instagram refused automated access.

**Review tally** (406 written survey comments, Nov 2017 – Apr 2021; counts checked by reading the hits, `--dump`):

| Theme | Count | Notes |
|---|---|---|
| Names Dr. Mags (Mags / Magliula / "Dr. Mag") | 95 (23%) | Across the whole date range |
| Explains, takes the time, listens, answers all questions | at least 50 | e.g. "Dr. Mags always explains everything thoroughly and answers all questions." |
| Staff / team / front desk as a whole | 157 | Kayla named 13 times |
| Caring, compassion | 72 | |
| First visit, new to the area, switched vets | at least 29 | |
| Gentle, calm, comfortable, nervous pets | 29 | |
| Options explained, honest about cost, "necessary vs elective" | at least 15 | the distinctive answer to the cost fear |
| Long-time clients / worth the drive | "since 1981", "30 years", "the drive is 100% worth it", "an hour away" | |
| Wait times | 17 (mostly mild) | the main lower-rated topic, with survey glitches |

People named only by customers (Dr. Cosgrove 2019–20, Dr. Kennedy 2017–18, Sophia/Sophie and Deena/Dina at the desk, Dr. Cohen, a previous vet) are not on the business's team page: quoted only where the quote is about someone on the team page, never presented as staff. The apostrophes the survey system dropped ("didn t") were avoided: every quote on the site needs no repair.

**Published evidence used:** BrightLocal Local Consumer Review Survey 2026 (68% only use businesses rated 4 stars or higher; 54% visit the website after reading positive reviews; 89% expect businesses to respond to reviews); Nielsen Norman Group "Trustworthy Design" (up-front disclosure, who will see you) and "Photos as Web Content" (real people get studied, stock ignored).

### Decision table, ranked

| # | Customer question | Evidence | The site's answer | Where |
|---|---|---|---|---|
| 1 | Are they any good? | Google 4.6 from 340; 903 of 959 surveys five stars (2017–21); BrightLocal 68% use only 4★+ | Rating badge, linked to the listing, in the first screen of every page; the survey record beside the quotes | Hero; signature section |
| 2 | Will the vet take time with my pet and explain? | "Explains / takes the time" in at least 50 comments; their own "“Cookie cutter” care isn’t something you’ll find here" | H1 "Personal veterinary care…"; the signature: clients' words about Dr. Mags, by theme | Hero; section 2 |
| 3 | Who will see my pet? | Dr. Mags named in 95; Kayla 13; team page with four portraits; NN/g "who will come" | Dr. Mags with a kitten leads the first screen; the team as portraits with names and roles | Hero; section 3; About |
| 4 | Will they push the expensive option? What will it cost? | At least 15 comments on options and honesty about cost; 2 wished for a price up front; payment policy | "Options, explained": two quotes, how payment works, CareCredit; prices asked for in Facts to confirm | Section 4; Book page |
| 5 | Do they do my pet's problem? | Their service pages | One page per main service, named the way people search | Section 5; service pages |
| 6 | I'm new: can I come, what happens? | At least 29 first-visit comments; New Client page; the portal only serves existing clients | "Your first visit" in four real steps; a request form for new clients | Section 6; Book page |
| 7 | Where are they, when are they open? | Customers come to them; Whitney Ave; Mon–Fri 9–5 with lunch 1–2 (site; Google agrees for Tuesday) | Address and Directions in the first screen, header and phone bar; hours table with today marked; map | Section 7; Visit page |
| 8 | What if it can't wait? | Old emergency link is dead; surveys praise an urgent visit (2018) and a first-time emergency call (2019) | "Worried it can't wait? Call" in the FAQ and on the Book page; no after-hours claims | FAQ; Book page |

### Ways to act, ranked

1. **Call (203) 248-2104**: works for everyone, the fastest for anything urgent, and the business's own pages ask for it on every page.
2. **Book a visit** → the Book page: existing clients go to the Pet Portal (the listing's stable link `olsr1.covetrus.com/?AID=…`; it opens on "Find your account / Log in", so it serves existing clients only), new clients use the request form below it (preview: sends nothing).
3. **Directions** (Google Maps URL with the name and full address) in the first screen, the desktop header, the phone bar and the Visit page; the lazy map on Home and Visit.

The phone bar carries Book a visit, Call and Directions. The current site's booking buttons use session-coded links (`(S(…))`) that opened a server error page in our browser: not used.

## 3. Design direction

**Identity material found**
- Logo (site header, 251×80 only): a grey paw print with a teal dog head and a light-blue cat in silhouette, the name in a teal book serif on two lines.
- The team page's own phone portraits (600×800): Dr. Mags pulling a wide-eyed face with a kitten; Kayla in a paw-print mask with a dog; Sara with a puppy at the counter; Abby with a fluffy dog on the exam table.
- The Google listing's one owner photo (Aug 2024): a grey-and-white cat on a sunny sill under a rainbow flag. The listing also marks the clinic "LGBTQ+ friendly".
- Their words: "better known as Dr. Mags", "“Cookie cutter” care isn’t something you’ll find here", "compassion and professionalism with love and even some fun!", "Come experience the Spring Glen Difference".
- Place: Whitney Avenue in the Spring Glen part of Hamden, "a couple miles from Lake Whitney".
- No storefront, sign, waiting-room or exam-room photos exist in the sources.

**Concept:** *The neighbourhood vet everyone calls by his nickname: the logo's teal deepened into a full field, its bookish serif set big and warm, and the team's own candid portraits (pets in arms, faces pulled) carrying the page.* It decides:
- **Type:** a warm book serif for display (echoing the wordmark), a friendly clear sans for text.
- **Colour:** the logo's teal deepened for the dominant field and the action colour; the logo cat's sky blue as the light accent and the action colour on dark bands.
- **Photo treatment:** people first, shown at their own size, never stretched; the cat photo as the one wide image.
- **Shape language:** soft. One device from the logo: the **paw's toe-pad oval**, used only as the arched top of portrait frames (the hero portrait and the team portraits). No other ornament.

**References (§4):** skipped: the web beyond the listed sources wasn't needed and the brief says not to browse further.

**Type**
- Display: **Literata** (variable, optical size axis; OFL). A book serif with bracketed serifs, the nearest open face to their wordmark's teal serif, warm rather than "luxury". Weight 560 for headings, 500 for quotes.
- Text: **Figtree** (variable; OFL). Friendly, open, plain digits (no slashed zero, flat 1), so the phone number reads as a phone number.
- Scale (desktop / phone): H1 84 / 40 (home), 64 / 38 (inner); H2 52 / 34; H3 26 / 22; pull quote 40 / 26; body 18 / 17, line-height 1.6; small 15 (never under 14). Body lines under 68ch.

**Colour tokens**

| Token | Hex | From | Text pairs (contrast) |
|---|---|---|---|
| `--deep` | #0E3B3F | logo dog teal, deepened | white 12.2:1; sky 9.1:1 |
| `--teal` | #1A6B71 | logo teal, deepened to hold white | white on it 6.2:1; as text on white 6.2:1, on tint 5.6:1 |
| `--logo` | #6BB2B6 | the logo dog head | decoration only (2.4:1 on white: never text) |
| `--sky` | #BFE4F1 | the logo cat | deep text on it 9.1:1; ink 11.7:1 |
| `--tint` | #E9F5F9 | sky, lightened | muted 6.1:1 |
| `--ink` | #142628 | — | 15.7:1 on white |
| `--muted` | #4B5F61 | — | 6.8:1 on white |
| `--line` | #D3DEDF | the logo's grey paw | hairlines |

Action colour: `--teal` buttons on light bands; `--sky` buttons with `--deep` text on dark bands (the pale-brand rule). Nothing else uses either.

**Photos and where they go**

| Photo | Where | Crop and why |
|---|---|---|
| Dr. Mags with kitten (600×800) | Home hero (≤ 340px desktop; a full-width 10:7 strip on phones, cut from the same file) and About hero | He leads: customers name him in 95 comments, and the photo is the business's "fun" in one frame |
| Cat on the sill (1234×2048) | Home hero, running to the right edge (≤ 822px); Visit page strip | The one wide file; supports, doesn't lead |
| Kayla, Sara, Abby (600×800 each) | Home team row, About team | Arched-top portraits at ≤ 360px |
| Puppy kisses (346×401) | Home first-visit steps | ≤ 230px |
| Two kittens (272×306) | Wellness and vaccines page | ≤ 181px |
| Vet with stethoscope and cat (272×225) | Diagnostics page | ≤ 181px |
| (none) | Dental, Surgery and End-of-life heroes | Type-led: there is no photo of this work, and a photo of something else would stand in for it |

No photo appears twice on one page; none is shown large more than twice across the site.

**Signature interaction: "In clients' words: Dr. Mags".** Built from the strongest evidence, the 95 comments that name him and the 50+ that praise how he explains. Segmented tabs choose a theme (Explains everything / Takes his time / With nervous pets / Honest about options); a sliding thumb marks the tab; the panel holds one survey comment set large with the client's name, year and source. Works by touch, mouse and keyboard (arrow keys between tabs); without JavaScript all four quotes show as a list.

**Hero form chosen:** colour field (see §5 for the trial).

### Sketches

Phone first screen (390×664):

```
+------------------------------+
| [logo 150px]    [Call][Menu] |  white header
|##############################|
|## Dr. Mags + kitten, 10:7 ###|  full width, 390x273
|##############################|
|  deep teal field             |
| Personal vet care            |
| for dogs and cats            |  H1 Literata 40
| in Hamden                    |
| 4.6 ★★★★½ 340 Google reviews |  compact, linked
| [  Book a visit  ][  Call   ]|
| 1632 Whitney Ave…  Directions|
+------------------------------+
```

Desktop first screen (1440×900):

```
+------------------------------------------------------------------------------------+
| [logo]   Services v  About  Visit      1632 Whitney Ave  (203) 248-2104 [Book a visit]|
|####################################################################################|
|## deep teal                                    .------.    ########################|
|## Personal vet care                          /        \   ## cat on the sill    ##|
|## for dogs and cats                           | Dr Mags |  ## runs to the edge   ##|
|## in Hamden                       (H1 84)     | kitten  |  ##                    ##|
|## lead: no two pets are the same…             |_________|  ##                    ##|
|## [4.6 ★★★★½ 340 Google reviews]               caption     ##                    ##|
|## [Book a visit] [Call (203) 248-2104]                     ##                    ##|
|## 1632 Whitney Ave, Hamden, CT 06517 · Directions          ##                    ##|
+------------------------------------------------------------------------------------+
```

Home page, section by section (shape · evidence):

1. **Hero** · colour field, three columns · rows 1–3 and 7.
2. **In clients' words: Dr. Mags** · tint band, tabs + one giant quote, the dominant section · row 2 (95 + 50 comments).
3. **The team with Dr. Mags** · white, heading left, three arched portraits (Kayla, Sara, Abby) · row 3.
4. **Options, explained** · white split: their statement and payment facts left, two client quotes right · row 4.
5. **Services** · deep band, a typographic list of six services with one-line descriptions, each to its page · row 5.
6. **Your first visit** · white, four numbered steps beside a small photo and a first-visit quote · row 6.
7. **Visit us** · tint, address card + hours table (today marked) + lazy map · row 7.
8. **Questions** · white, five `details` · rows 4, 6, 8.
9. **Closing** · deep band: the phone number set large, Book and Directions · actions.
10. **Footer**.

One service page (Dental care):

```
Home / Services / Dental care
+--------------------------------------------------------------+
| tint: H1 "Dog and cat teeth cleaning in Hamden"  (type-led)  |
| lead · [Book a dental visit] [Call] · rating (compact)       |
+--------------------------------------------------------------+
| Signs to watch for (card beside the hero text)               |
| What dental care includes (list, 2 columns)                  |
| Flip the lip at home                                         |
| Questions (details)                                          |
| Other care at Spring Glen (3 cards)                          |
| Closing band                                                 |
```

### Template tells checked (§9)

- Pill above the hero headline: none. The rating sits under the H1 as a designed badge.
- Eyebrow labels: none; headings stand alone.
- 01/02/03: only on "Your first visit", which is a real sequence a new client goes through.
- Identical icon cards: none; services are a typographic list.
- Dark bands: three (hero, services, closing) of ten sections.
- Closing section: a full-bleed band with the phone number as the type, not a rounded panel.
- Big-number strip: none; the only big number is the rating, the strongest proof.
- Hover lift: only on the "other services" cards, which are links.
- Everything centred: no; left-aligned except the closing phone number.

## 4. First-screen trial

Four first screens, same content, real logo, H1, rating, actions and photos (`work/explore/`, screenshots `explore/shots/{A,B,C,D}-{d,p}.png`):

- **A, big split:** tint page, text left, the cat photo filling the right half. Clean, but the cat leads, and a photo "that could belong to anyone in the trade" should support. (A-d.png, A-p.png)
- **B, colour field:** deep teal field, H1 at 84px, Dr. Mags in an arched frame, the cat running to the right edge. Reads as a brand at a glance and is unmistakably theirs. (B-d.png, B-p.png)
- **C, team mosaic:** white, H1 left, the four portraits in a staggered 2×2 grid. Warm, but on phones the four portraits shrink to a quarter of the screen each. (C-d.png, C-p.png)
- **D, baseline:** light page, Dr. Mags framed in a column beside a 52px sans headline. What a one-page plan would do. (D-d.png, D-p.png)

**Chosen: B**, with C's idea moved down the page (the team row in section 3). B is the only one that reads a level above D before a word is read: scale (the 84px serif), colour (a full teal field from their logo) and a person leading. On phones, B's portrait becomes a 10:7 strip so the H1, rating, both actions and the address fit in 664px.

## 5. Pages and local search

Google listing category: **Veterinarian**. The home page says "veterinary care" and "small animal hospital" in words. Name, address and phone as on the listing everywhere: *Spring Glen Veterinary Clinic, 1632 Whitney Ave, Hamden, CT 06517, (203) 248-2104*.

| Page | URL | Job | Title | H1 | Written for |
|---|---|---|---|---|---|
| Home | `/` | Who, where, proof, send each visitor on | Spring Glen Veterinary Clinic: vet for dogs and cats in Hamden, CT | Personal vet care for dogs and cats in Hamden | vet Hamden CT / veterinarian Hamden |
| Wellness and vaccines | `/wellness-vaccines/` | Check-ups, vaccines, parasites, counseling | Wellness exams and vaccines in Hamden, CT \| Spring Glen Veterinary Clinic | Wellness exams and vaccines for dogs and cats in Hamden | pet vaccinations Hamden / wellness exam |
| Dental care | `/dental-care/` | Teeth cleaning, X-rays, extractions | Dog and cat teeth cleaning in Hamden, CT \| Spring Glen Veterinary Clinic | Dog and cat teeth cleaning in Hamden | dog teeth cleaning Hamden |
| Surgery, spay and neuter | `/surgery-spay-neuter/` | Surgery day, recovery, spay/neuter | Spay, neuter and pet surgery in Hamden, CT \| Spring Glen Veterinary Clinic | Spay, neuter and surgery for dogs and cats in Hamden | spay neuter Hamden |
| X-rays and diagnostics | `/diagnostics/` | Screenings, X-rays, skin, heart | Pet X-rays and diagnostics in Hamden, CT \| Spring Glen Veterinary Clinic | X-rays and diagnostics for pets in Hamden | pet X-ray Hamden |
| End-of-life care | `/end-of-life-care/` | Euthanasia and aftercare, gently | End-of-life care for pets in Hamden, CT \| Spring Glen Veterinary Clinic | End-of-life care for dogs and cats in Hamden | pet euthanasia Hamden |
| About | `/about/` | Dr. Mags, the team, how they work | About Dr. Mags and the team \| Spring Glen Veterinary Clinic, Hamden | Dr. Mags and the Spring Glen team | Spring Glen vet Dr. Magliula |
| Visit | `/visit/` | Address, map, hours, accessibility, what to bring | Directions and hours in Hamden, CT \| Spring Glen Veterinary Clinic | Visit us at 1632 Whitney Ave in Hamden | animal hospital Whitney Ave Hamden |
| Book | `/book/` | Portal for existing clients, request form for new clients, policies, refills | Book a vet appointment in Hamden, CT \| Spring Glen Veterinary Clinic | Book a visit | vet appointment Hamden |

Not built: a reviews page (no readable reviews from the last two years: the survey comments end in April 2021 and Google's text isn't readable signed out), a work page (not a visual trade), town pages (Premium), a pharmacy page (folded into Book: too thin alone), counseling (folded into Wellness). Search volumes were not measured. Every page links to the Google listing ("See all 340 reviews on Google", "Leave us a review") and carries Directions; the home and visit pages have a lazy map that loads on tap or when scrolled near.

Structured data: the same `["VeterinaryCare","LocalBusiness"]` block on every page (name, url, telephone, fax, address, image, logo, hasMap, sameAs Facebook, Instagram and Yelp; X/Twitter left out until the owner says it is still used). No `openingHoursSpecification`: the business's own site contradicts its hours block ("open six days a week") and the survey profile lists other hours, so hours stay in Facts to confirm. No `aggregateRating` or `review`. Service pages add a `Service` block.

## 6. Build notes, and where the build departs from a rule

- **Stack:** static HTML generated by a script in the working folder, one stylesheet (`assets/site.css`), one script (`assets/site.js`), Literata and Figtree self-hosted as WebFonts (OFL licences in `assets/fonts/`). Photos are WebP, resized and cropped only. `robots.txt` blocks all crawling while this is a preview.
- **Booking:** existing clients go to the Pet Portal link from the Google listing. New clients get a two-step request form on `/book/#new`; service pages open it with their visit type already chosen (`?visit=dental`). In the preview the form sends nothing and its success screen says so. Before launch it needs a form-to-email service and someone to answer it (Facts to confirm 3).
- **Rating kept compact, with no band of its own.** composition §3 says that when every readable review is more than two years old, the rating stays compact; §13.2 and direction §1 ask for the rating set large in its own section. The newest readable comments are from April 2021, so the rating sits under the H1 with a 46px number with the count linked to Google, and the survey record ("903 of 959 post-visit surveys gave five stars, November 2017 to April 2021") is a dated line, not a band.
- **White header over the deep hero.** motion.md suggests the header take the hero's colour. The logo is a raster file with a transparent background whose grey paws and teal lettering fail on deep teal, so the header stays white. The white and the deep teal are clearly different colours, which §13.13 allows.
- **Type-led heroes on Dental, Surgery and End-of-life.** pages.md asks for a hero photo on service pages; composition §13.14 says a photo of that service or none. There are no photos of this work, so these heroes are type with a card beside the H1.
- **Team cards carry no quotes.** Only Kayla is named in comments often enough to quote, and "every card complete" means the same parts on every card, so the cards have photo, name and role, and one client quote (BeveS 2019) sits beside the row.
- **Hours shown as published, with today marked; no "open now".** The site's own pages disagree about the hours (Facts to confirm 2), so the page never makes a live claim. No `openingHoursSpecification` either.
- **Book page has no closing band and no phone bar:** the page is the action, and the bar would cover the form.
- **The arrow circles on the service rows** are part of each link, not separate buttons.
- **Motion:** header hairline (0.3s), services menu (in 0.24s, out 0.16s), phone menu sheet (in 0.5s on `--ease-sheet`, out 0.22s on `--ease-in`), phone action bar (up 0.5s, away 0.24s), tab thumb and FAQ open on `--ease-move` 0.42s, lazy images fade 0.6s, buttons press to 0.97 over 0.16s. No scroll reveals. Under reduced motion only 0.2s opacity and colour fades remain.

## 7. Critique passes

Done on screenshots at 360, 390, 768, 1024 and 1440 (`work/shots/`, `work/checks/<page>/`).

**Owner's-eyes test** (composition §13.1; `work/shots/owners-eyes.png`): today's first screens are a grey page under a 2021 holiday pop-up; the new ones are a deep teal field with Dr. Mags and a kitten. The difference is obvious at a glance on both, and the logo, the teal and the "better known as Dr. Mags" line keep it theirs.

What the passes changed:
- Desktop hero crop showed the flag behind the cat; moved to the cat.
- Phone first screen: Directions wrapped off the screen; the ZIP is now hidden on phones in that line only.
- The signature section didn't collapse on phones; now one column with a 2×2 tab grid.
- Selected tab read as transparent over white; it now takes a background once the thumb arrives.
- Nav pill picked up a hidden menu link on service pages; fixed.
- About photo was shown above its file size at 768px; it now uses the strip crop below 900px.
- Copy cut for honesty: "quiet", "arranged", a claim about checking teeth at every exam, a dermatology answer the source doesn't give, and leash wording that didn't match the policy. Facts repeated within a service page (anesthesia, fasting, stitches, cremation) now appear once.
- Services menu moved onto the motion tokens, and its hover rules now apply only on devices that hover.

**Rhythm and swap check:** no two neighbouring sections share a shape (hero field, tabs, portrait row, split, deep list, steps, address and map, FAQ, closing band). Swapping in another vet's name breaks the page: the H1 photo, the Dr. Mags tabs, the team and the "Cookie cutter" line are all theirs.

**Template tells:** as listed in §3; none came back during the build.

**Motion check (motion.md §8), desktop and phone** (`work/checks/motion.txt`): every curve is a token; durations are tokens or recipe values; nothing loops; nothing is faded or hidden after scrolling or after a reload halfway down (except the book page's radio inputs, which are invisible by design: the chips around them show the choice); the nav pill and tab thumb start in place; leaving is faster than arriving everywhere; hover effects only apply on devices that hover (the one rule outside that query turns the card lift off under reduced motion). With reduced motion on, the states checks found nothing moving and the allowed fades at 0.2s. The pitch's compare slider uses `touch-action: pan-y`, so the page still scrolls under a finger.

## 8. Gate results (22 December 2026)

- **site_check.js: PASS.** Must fix 0, should fix 0, on all 9 pages. Critical first load at 390px: home 344 KB in 8 requests; About 227 KB / 6; Visit 213 KB / 6; Diagnostics 205 KB / 6; Book 197 KB / 5; Wellness 194 KB / 5; Dental 193 KB / 5; Surgery 193 KB / 5; End-of-life 192 KB / 5 (served uncompressed by the local server). Structured data parses on every page; the map loads lazily; the first phone screen has a call link, Directions and the rating.
- **verify_quotes.py:** every quote passes (home 8, Wellness 3, Diagnostics 2, End-of-life 1, About 4, Book 1, pitch 13; 0 failed, 0 warnings).
- **States, home** (copy of `states_template.js`, Standard reduced-motion list): 19 passed, 0 failed. **States, book** (form flow, errors, success, `?visit=` prefill): 21 passed, 0 failed. No console errors; focus rings visible on phone and desktop.
- **check.js on the pitch:** must fix 0; one should-fix, "No LocalBusiness JSON-LD", expected (the pitch is not part of the site and is noindex).
- Primary action visible at 360×640 on home, Dental, About, Visit and Book.

## 9. The pitch

`pitch/index.html`, written to the owner and signed Enhanced Site. Both home pages were measured with `audit_site.js` on 22 December 2026 on a throttled phone connection (1.6 Mbps, 150 ms, CPU slowed 4×):

| | Today | New site |
|---|---|---|
| Main content shows | 4.2 s | 1.7 s |
| Finished loading | 5.4 s | 2 s |
| Downloads | 67 requests, 772 KB | 10 requests, 351 KB |
| First phone screen | covered about 100% by a 2021 holiday pop-up; no tap-to-call, no clear action | call, Book a visit, Directions, rating |
| Rating on the page | none | 4.6 from 340, at the top of every page |

Other findings in the pitch, each checked by hand: the header "emergency ?" button and the "online form" / "schedule a cleaning" links open "Oops, this page no longer exists!" (HTTP 404); "book an appointment today!" opened a server error in Chromium (curl was redirected to the portal instead, so the pitch asks the owner to try it); the header ZIP reads "0651"; the home page says "open six days a week" against Monday-to-Friday hours; the only map link is the footer address, 3,518px down on a phone (about 5.3 screens, measured with a separate script the same day). Left out of the pitch: the 2018 "NEW Reduced Prices" banner (the owner may still offer it: Facts to confirm 8) and the missing ZIP digit's effect on Google (not measurable).

Read as the owner on a phone (`work/checks/pitch/390-full.png`, 11,718px, about 17.6 phone screens with two compares and the evidence image):
1. Levels ahead: the phone compare beside the H1, "Your clients ask for Dr. Mags by name. The new site puts him and your 4.6 rating first."
2. Problems they never knew: "Your Book and Emergency buttons lead to error pages", with the three screenshots.
3. More clients: "BrightLocal’s 2026 survey: 68% of people only use businesses rated 4 stars or higher, and 54% visit the website after reading positive reviews. Your site is where they check." and the four gains, each with a client's words or a published source.
4. Google Maps: Google's sentence on relevance, distance and popularity, a block per factor naming their pages, "After the tap", four listing actions, and "There's no way to request or pay for a better local ranking on Google."

## 10. Facts to confirm

1. **Hours.** The site lists Mon–Fri 9–5, closed 1–2, weekends closed; the home page says "open six days a week"; the survey profile lists Mon–Fri 9–7 and Saturday 9–2. Which is right? (Then add opening hours to the structured data.)
2. **Reviews.** The newest readable comments are from April 2021. Collect current Google reviews (or a survey export) so the site can show recent, dated words.
3. **Booking for new clients.** Can new clients use the Pet Portal? Where should the request form send (a form-to-email service), and who answers it?
4. **After hours and emergencies.** What should clients do? The old emergency page is gone, so the site only says to call.
5. **The team.** Is Dr. Cosgrove (named in 17 comments, 2019–2020) still with the practice? A bio for Kayla?
6. **Logo and photos.** A vector or larger logo file; original team photos; photos of the building, waiting room, exam rooms and dental or surgery work.
7. **Parking and entrance.** A survey says parking is in back and the entrance is on Whitney Ave. Confirm before putting it on the Visit page.
8. **Offers.** The 2018 "Reduced Prices for annual visits" and any senior discount: terms, or remove.
9. **Google links.** The review short link (for "Leave us a review") and the Maps embed code.
10. **Refills.** How refill requests should reach the pharmacy.
11. **Price match.** Which products, and how.
12. **Current site.** Remove the holiday pop-up and fix the header ZIP ("0651") now, whatever happens with the new site.
13. **Cat on the sill.** Confirm the photo was taken at the clinic.
14. **X/Twitter.** Still used? It is left out of the site.
15. **Royal Canin.** Happy to name the brand on the Wellness page?
