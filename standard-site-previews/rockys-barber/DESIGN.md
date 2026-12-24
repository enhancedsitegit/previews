# Rocky's Barber Shop, Milford CT: Standard site

Preview of a proposed new website (seven pages) and an owner pitch (`pitch/`). Research read 23 December 2026. The brief, audit, checks and working files are kept outside this folder.

**Update, 24 December 2026:** the customer review quotes were removed from every page and from the pitch. They had been read through a browser made to look like a person's, which our rules don't allow, so the site keeps only the rating and count (4.7 from 229 Google reviews, linked to the listing) and the shop's own words. The pitch no longer counts owner replies, which came from the same view.

## The job

A walk-in and appointment barber shop on Boston Post Road, open since 1969. Visitors are men (and parents, and grown children bringing a father) who want to know three things fast: is it good, can I walk in now or should I book, and what does it cost. The site answers those on the first screen and the next two sections, then shows the people, the shop and the policies.

## Design direction

### 1. Identity material found
- **Logo:** gold script "Rocky's" with a maroon edge over "BARBER SHOP" in spaced capitals. Best file: their Square brand asset, 1000×1000 transparent PNG (trimmed to 992×383). The site's own copies are 250px wide.
- **The shop itself** (owner photos on the Google listing and the site): red-and-white vintage barber chairs on round black mats, dark carved mahogany mirrors and stations, cream walls, a wood floor, black-and-white checker tiles by the door, red capes.
- **Words:** "Established 1969 • Milford, Connecticut", "Master barbers", "traditional barber shop offering hot-lather shaves", named packages ("Regular", "The Works", "Legendary", "Relax Shave", "Father & Son").
- **History:** Rocky, founder, "The Man. The Legend.", retired 2017; Eddie, owner since 2011, master barber since 1995.
- **What customers say:** walk-ins without a long wait, sons and fathers, a named barber (Dragan).

### 2. Concept
**"The shop floor at 876 Boston Post Rd, shown straight: Rocky's chair-red and carved mahogany, cream walls, the gold script sign kept exactly as it is, prices set like the wall board in plain condensed capitals, and the black-and-white floor tile as the one device."**

It decides:
- **Type:** a sturdy condensed gothic, like a barbershop's painted price board, against a plain, very readable text face. No script besides their own logo, no italic.
- **Colour:** chair red means "book"; mahogany for the dark bands; cream from the walls; gold stays inside the logo.
- **Photos:** warm, as shot (wood and tungsten), the shop floor big, the cuts as an even grid, the two portraits in black and white as the shop has them.
- **Shapes:** square and solid, like the shop's fittings. Pills only for things you press. Photos have a 4px radius; the big photos run to the screen edge with none.
- **The one device:** a strip of black-and-white checker tile (the floor by the door), used twice: under the hero photo and along the top of the price board. Never as a background.

### 3. References
Not done: the job allowed no time for open browsing, and a design gallery is not one of the gather sources. The concept comes from their own shop.

### 4. Type
- **Barlow Condensed SemiBold (600)** for headings and the price board: a condensed grotesque in the American gothic tradition of shop-window and price-board lettering; it echoes "BARBER SHOP" under the script without imitating the script. Word-spacing 0.08em on headings (condensed faces run words together). Plain zero, no hooked one.
- **Source Sans 3 (variable)** for text, buttons and every phone number: open, plain, very readable at 17–18px, with plain figures.
- Scale (phone / desktop): H1 44 / 96, section heading 36 / 56, card title 24 / 28, body 17 / 18, small 15. Desktop H1 is 5.3× body.

### 5. Colour
| Token | Hex | From | Used for |
|---|---|---|---|
| `--paper` | #fdfbf7 | warm white, cream walls lightened | page |
| `--cream` | #f3ebde | the cream walls | one pale tint (rating band, FAQ) |
| `--ink` | #21150f | dark mahogany, darker | text |
| `--muted` | #5f514a | wood in shadow | secondary text |
| `--line` | #d9ccb9 | | hairlines |
| `--wood` | #2b1614 | carved stations (#261112–#411A19 sampled) | dark bands: hero panel, price board, footer |
| `--red` | #8c2328 | the chair backs (#832024 sampled) | primary buttons and the phone bar's main button only |
| `--star-light` / `--star-dark` | #8a6414 / #e0b44b | the logo's gold, darkened / lightened | stars only |

Contrast: ink on paper 17.2, ink on cream 15.1, muted on paper 7.4, muted on cream 6.4, white on red 8.5, cream on wood 14.5, wood-muted #cdbfae on wood 9.5, gold stars on wood 8.8, dark stars on paper 5.2, on cream 4.5.

### 6. Photos
| Photo | Where | Crop |
|---|---|---|
| Shop floor (listing, 4013px) | Home hero, full width; Book page side | 2:1 around both barbers; phones keep the same centre |
| Red chair (site hero, 2500px) | Closing band on every page but Book | 16:9 |
| Shop floor, tall version (listing) | Visit hero ("Inside the shop") | 4:5 |
| Rocky, black and white (2500px) | Home barbers; About hero | 4:5, top-weighted |
| Eddie, black and white (961px) | Home barbers; About people | 4:5 rectangle, at most 380px wide |
| Beard fade with line-up (listing, 2448px) | Shaves hero, home and work grids | 4:5 |
| Back taper (listing) | Haircuts hero, home and work grids | 4:5 |
| Fade by hand (site gallery) | Our work hero, Haircuts and Shaves grids | 4:5 |
| 12 more site gallery cuts (510 to 640px) | Home (8), Haircuts (8), Shaves (4), Our work (all, in three groups) | one ratio, 4:5 |
| Boy by the front door (site gallery) | Haircuts, kids section, at most 340px | 4:5 |
| 2018 award plaque (site) | About, award section | square |

Every photo is shown at no more than its file width / 1.5 (the gate measured this on every page). Selfies and the customer photos on the listing stay out. A cut photo can appear on more than one page (Our work hero also sits in the Haircuts and Shaves grids); there are 16 usable photos of their work in all.

### 7. Signature interaction: the price board
Their rule "prices online are for APPOINTMENTS walk-ins are 5 dollars less then posted prices online" made into the board on the wall: a mahogany board with every service and price from their booking page, and a two-way switch, **Booking online / Walking in**, that moves every price by $5 (labelled as their rule). It answers the two questions customers raise most after "are they good": can I walk in, and what will it cost. Without JavaScript the board shows both columns. Keyboard: the switch is two radio buttons. Skin fade shows "Charged separately", their own wording, because the booking page doesn't display a price.

### 8. Sketches

Phone first screen, 390×664:
```
+------------------------------+
| [Rocky's logo]  Call [Book] ≡|
|##############################|
|## shop floor, 2:1, edge   ###|
|## to edge                 ###|
|##############################|
|▚▚▚▚▚▚▚▚ checker strip ▚▚▚▚▚▚▚|
|  wood panel:                 |
|  Milford's barber shop       |
|  since 1969 (H1, 44px)       |
|  4.7 ★★★★★ 229 Google reviews|
|  [   Book online  ↗        ] |
|  ● Open now until 6pm        |
|  876 Boston Post Rd · Direct.|
+------------------------------+
```

Desktop first screen, 1440×900:
```
+--------------------------------------------------------------+
| [logo]        Services Our work About Visit  (203)… [Book]   |  wood header
|##############################################################|
|##  shop floor photo, full width, 1440×520                  ##|
|##                                                          ##|
|##   +-----------------------------+                        ##|
|##   | wood panel breaking down    |                        ##|
|▚▚▚▚▚| into the next section:      |▚▚▚▚▚ checker ▚▚▚▚▚▚▚▚▚▚▚▚|
|     | H1 96px, lead, [Book online]|  4.7 ★★★★★              |
|     | [Call (203) 202-9533]       |  229 Google reviews     |
|     +-----------------------------+  ● Open now · until 6pm |
|                                      876 Boston Post Rd …    |
+--------------------------------------------------------------+
```

Home page as section shapes:
1. Hero: full-width photo, wood panel breaking into the cream band, rating and facts beside it.
2. Cuts from the chairs: an even 4×2 grid of 8 cuts, captioned, link to Our work. (light)
3. **The price board** (dominant, signature): full-width wood band, board centred-left, walk-in policy and Book beside it. (dark)
4. Rating band: 4.7 set very large, stars, count, two links. (cream tint)
5. The barbers: Rocky and Eddie as two equal portraits, their words, Dragan by name, link to About. (light)
6. Visit: hours table with today marked, open now, address, Directions, map; accessibility. (light, split)
7. FAQ: five questions, narrow column beside a small photo. (cream tint)
8. Closing: the red chair full width with Book and Call over a dark scrim. (photo)
9. Footer (wood).

One service page (Haircuts):
```
Home / Services / Haircuts
[compact hero: H1 "Men's and children's haircuts in Milford", lead, Book, Call, rating line | photo 4:5 at its size]
What's included: rows with name, what it includes, online and walk-in price
The work: 6 cuts grid
Kids and fathers: Father & Son package + two customer lines
FAQ (3)
Other services: Shaves, Our work, Visit
Closing band
```

### 9. Template tells checked
- Kept: the checker strip (their floor; two uses only). Hairline rows for the visit facts (hours read as a table). Pills for buttons and the switch, because pills mean "press" everywhere on this site.
- Not used: eyebrow labels, two-tone headings, a badge above the H1, check-mark rows, icon cards, 01/02/03, number strips, hover lift, photo zoom, left-ruled quotes, middle-dot meta strings in body copy, a dark rounded closing panel (the closing is the chair photo).

### 10. Three first screens tried (work/explore/shots/)
| Option | Form | Screens |
|---|---|---|
| 1 | Colour field: wood ground, H1 and rating left, the price board in the field, a strip of cuts below the fold | opt1-1440.png, opt1-390.png |
| 2 | Full-width shop-floor photo with a wood panel breaking into the next section, rating and facts beside it | opt2-1440.png, opt2-390.png |
| 3 | Mosaic of four cuts around the headline on cream | opt3-1440.png, opt3-390.png |
| 4 | Baseline: light page, the chair photo framed beside the text | opt4-1440.png, opt4-390.png |

**Chosen: 2.** It is the only one a regular would know as Rocky's with the logo covered (their chairs, their mirrors, the floor), and the only one where a photo carries the desktop screen. Option 1 has no photo on either first screen; option 3's haircut photos could belong to any barber (fails the swap test). The baseline looks like their current page tidied. From option 1 the price board moves to section 3 as the signature; from option 3 the cuts become section 2. On phones the panel had to tighten (Call moved to the header, the lead dropped below the fold) so the rating, Book and the open status fit in 664px.

## Pages and what each answers

| Page | Search phrase it is named for | Answers |
|---|---|---|
| Home `/` | barber shop Milford CT | Are they good, are they open, what does it cost, who cuts, where |
| Haircuts `/haircuts/` | men's haircut Milford CT; kids haircut Milford CT | Haircut prices online and walking in, skin fade, Father & Son, kids, the work |
| Shaves and beards `/shaves/` | hot towel shave Milford CT; beard trim Milford CT | Shave and beard prices, what the Legendary and the Works include |
| Our work `/work/` | haircut photos Milford | Every cut photo, grouped: fades and tapers, side parts and classics, beards and boys |
| About `/about/` | Rocky's barber shop Milford history | Rocky since 1969, Eddie since 1995 (owner since 2011), Dragan, the 2018 award |
| Visit `/visit/` | barber shop Boston Post Rd Milford | Hours with today marked, open now, address, map, Directions, parking and access, walk-in or book |
| Book `/book/` | book haircut Milford CT | How booking works (card for no-shows, late rule, cancellation fee, walk-ins pay $5 less), choose a barber, every service with its own Book link |

Not built: a Reviews page (pages.md wants 30 or more readable reviews; Google showed five signed out), the Employment page (ask), a contact form (the shop takes calls, walk-ins and Square bookings; a form would be a fourth path nobody answers). Google category on the listing: Barber shop. Structured data: HairSalon on every page, Service on Haircuts and Shaves, no rating in it.

## Decision table (ranked)

| Customer question | Evidence | The page's answer | Where |
|---|---|---|---|
| 1. Are they good? | 4.7 from 229 Google reviews (read 23 Dec 2026) | Rating and count on the first screen, linked; rating band; cut photos as section 2 | Home hero, home sections 2 and 4, every inner hero |
| 2. Can I just walk in, and are they open now? | Their own rule: walk-ins welcome, appointments go first | Open-now line from the real hours, "Walk-ins welcome. Appointments go first." | Home hero facts, Visit, Book |
| 3. What will it cost? | The current site shows no service prices; Square shows them; their walk-in rule | The price board with the Online / Walking in switch | Home section 3, Haircuts, Shaves, Book |
| 4. Who will cut my hair? | Their own site names Rocky, Eddie and Dragan | Rocky and Eddie with photos, Dragan by name; Book page "Choose your barber" | Home barbers, About, Book |
| 5. Can I bring my son? | Father & Son package on Square | Kids and fathers section with the package price | Haircuts |
| 6. Where is it, can I park? | Listing: wheelchair-accessible entrance and parking lot | Address with Directions on every first screen, map, parking line | Home visit section, Visit |
| 7. Is it a real old-school shop? | Since 1969, Rocky's portrait, hot-lather shaves | "Since 1969" H1, About timeline, Shaves page | Home H1, About, Shaves |
| 8. What are the booking rules? | Their /book notice: card required for no-shows, $35 fee, be on time | The rules in plain sentences, once, on the Book page; no pop-up | Book |

## Contact paths
1. **Book online** (Square booking page, new tab). Header Book on every page, hero, price board, bar, closing, each row on the Book page.
2. **Walk in.** Open-now status, address and Directions on every first screen, Visit page, map.
3. **Call** (203) 202-9533. Header on every page (number on desktop, Call button on phones), bar, closing, footer.

## Critique passes
1. **Craft (craft.md 12).** Fixed: figure margins framing the hero photo; buttons below the desktop fold; white button text overridden on dark bands; an empty half in the rating band (now number / heading and links / quote); sticky-column headings touching the text under them; Haircuts and Shaves grids not lining up with their "See all our work" link (now the same 4-column grid as home); the About award section repeating the people section's image-left shape (flipped); Our work repeating the shop-floor photo band (removed).
2. **Composition and the owner's eyes (composition.md 13).** Dark bands: hero panel, price board, closing, footer on home (the header is chrome). Pale tints: rating band and FAQ. Columns end together or the short side is sticky. Owner's eyes: the first screen is their floor, their barbers and their logo; the words are theirs (Regular, the Works, Legendary, their walk-in rule, "Established 1969"); nothing is invented about them, and what we could not confirm is left off and listed below.
3. **Motion (motion.md 8).** One easing family and three durations (press 160ms, hover 240ms, move 420ms). Moves: header settles on scroll, nav pill slides to the hovered item, services menu fades in and drops 6px from its button, the menu sheet slides in and out (220ms close, focus returns to the button), prices swap on the board, the phone bar slides away near the hero buttons, the closing and the footer, buttons fill on press. Page changes crossfade (view transitions). Reduced motion: nothing moves; only colour and opacity fades of 0.2s (states check: PASS on home and book).

## Gate results (23 Dec 2026)
- `site_check.js`, all 7 pages: **PASS**. Must-fix 0, should-fix 0 on every page (work/checks/gate.md).
- `states.js`: home 23 passed, 0 failed; book 13 passed, 0 failed (menu, services menu, bar, board switch, hours today, every Book link, reduced motion, no console errors).
- `verify_quotes.py`: every quote on every page found word for word (home 4, Haircuts 2, Shaves 1, About 3), before the customer quotes were removed (see the note at the top).
- Pitch `check.js`: must-fix 0; the one should-fix is "No LocalBusiness JSON-LD", expected (the pitch is not part of the site and is noindex). Pitch `verify_quotes.py` (with local-search.md): 14 checked, 0 failed.
- `audit_site.js` on the new home page, same method and day as the current site: main content 1.5 s (today 12.2 s), 618 KB in 16 requests (today 4,657 KB in 127), phone number at 30px (today 6,195px), nothing covering the first screen (today 26% and 40%), rating on the page (today none), one H1 (today 10). work/audit/new/.

**Should-fix left as is:** none on the site. In the preview the Google map embed shows Google's placeholder in our screenshots, because this build machine can't reach Google's map tiles; check it on a normal connection.

## Facts to confirm (ask the owner)
1. Skin fade price: Square holds one but doesn't show it; the site says "Charged separately".
2. Neck shave: their site says every haircut ends with a straight-razor neck shave; Square says the Regular Haircut doesn't include the hot-lather neck shave. The claim is off the new site.
3. Opening time: site and Google say 9am; Square's booking hours start at 8am.
4. Christmas Eve and Christmas Day hours (Google shows "Hours might differ").
5. Does the $5 walk-in discount apply to every service, packages included? Is there a children's price?
6. Eddie's absence "December 28-January 20" (their /book page, no year): kept off the site; add it back if current.
7. What the Father & Son package includes (Square only says the name, price and time).
8. Anyone else cutting besides Eddie and Dragan? (Only those two are on the site.)
9. A photo of Dragan; newer photos of the shop and cuts (the owner's listing photos are from November 2020).
10. The 2018 "Best of Milford" plaque: keep it on About?
11. Which Square link to use: the site uses the services list (book.squareup.com/appointments/dtiielsxs8j8v5/location/HD4ZC12QX21TD/services). Their current /book page's calendar widget did not load in Chrome; check it on a phone.
12. Email shown in the footer (rockysbarbershopct@gmail.com): keep public?
13. Square calls the shop "Rocky's Barbershop"; the listing and site say "Rocky's Barber Shop". The new site uses the listing's name.
14. The Employment page is not rebuilt.
15. The structured data and canonical address assume the site goes live at rockysmilford.com.
16. The "Leave us a review" links open the listing (search link); a direct review link from the Business Profile would open the review form.
