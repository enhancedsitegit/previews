# Rocky's Barber Shop: Essential home page

Preview of a proposed new site. Built only from the brief (facts.md, reviews.md, photos.md, photos/, brand/), collected 16 Dec 2026. Working notes and the photo inventory are in `work/notes.md`.

## The job of the page

Make someone who has never been to Rocky's think "that's a proper barber shop, and it's near me", then let them book or walk in without hunting. The old site buried the booking rules on a second page and the hours in a footer; this page puts both where the decision happens.

## Who is reading, in what situation

A man (or a parent with a child) looking for a haircut this week, often today, in or near Milford. The cut happens at the shop, so where, when and "can I just walk in?" are practical gates. It's ongoing: people settle on a barber. They compare by photos of cuts, location and hours, walk-in or book, and reviews. **This shop has no review text, rating or count in the inputs**, so the page cannot lean on a rating (BrightLocal 2026: 92% of consumers care about star ratings). It leans instead on what Rocky's does have: photos of the work, 57 years of continuity told as dated history, one dated third-party plaque, the owner's own words, and its rules stated up front (NN/g, "Trustworthy Design").

## Decision table (ranked)

| # | Customer question | Evidence | The page's answer | Where |
|---|---|---|---|---|
| 1 | Will they cut my hair the way I want, classic or modern? | 11 haircut photos (fades, tapers, side parts, slick-back, beards, two boys); shop's words "traditional men's cutting as well as the modern, trendy styles"; "Every haircut is finished with a straight-razor neck shave"; NN/g: real photos get studied | Headline is the neck-shave ritual; the shop floor at work leads the phone screen; an 8-photo gallery comes right after the hero | First phone screen (photo, headline); section 2 |
| 2 | Is this an established shop I can trust, with no reviews to read? | "Established 1969"; Rocky founder, retired 2017; Eddie owner since 2011, master barber since 1995, worked alongside Rocky; "Best of 2018" plaque (photo, legible); no reviews (BrightLocal: ratings matter, we have none) | "Established 1969" in the hero line; the dark signature band tells the handover from Rocky to Eddie as a dated timeline with both B&W portraits, the plaque and Eddie's own words | Hero line; section 3 (dominant band) |
| 3 | Can I walk in, when are you open, where are you? | Walk-ins and appointments accepted; "Eddie and Dragan will be accepting walk-ins, but appointments come first"; hours Mon–Fri 9–6, Sat 9–4; 876 Boston Post Rd., Milford; customers come to the shop | Address and Directions in the first phone screen; "Walk in Monday to Saturday" under the buttons; hours with today marked; a lazy map under the address | First phone screen; sections 4 and 5; phone bar; menu |
| 4 | How does booking work, and what are the rules? | Booking page, in capitals: "PLEASE READ our policy before booking": card held as no-show protection only, be on time or the barber takes the next customer, $35 fee without an hour's notice; NN/g up-front disclosure | The rules in three plain lines beside the Book button, and again inside the booking panel | Section 4 (heavy component); booking panel |
| 5 | What will it cost? | No prices in the inputs (they live in Square); walk-ins pay $5 less than the online price; NN/g: a missing rate can rule a business out | Says where prices are and states the $5 walk-in rule; asks the owner for the price list | Section 2 (under the services); section 4 |
| 6 | Who will cut my hair? | Eddie (owner, master barber, photo, his words); Dragan (named on the booking page only) | Eddie in the signature band; Eddie and Dragan named in the walk-in rules and as choices in the booking panel | Sections 3 and 4; panel |

Ranking: row 1 decides the choice and is answered by the most evidence; row 2 is the most distinctive (only Rocky's can say it) and replaces the missing ratings; row 3 is a universal gate but is already answered in the hero, menu and phone bar, so its full section can sit after the trust band; rows 4–6 support the action.

## Ranked contact paths

1. **Book an appointment** (primary, red). The shop pushes it ("Skip the line by booking an appointment"). Real link underneath: `mailto:` with the subject filled in. In the preview it opens a short request panel, because the inputs give no stable Square link. At launch it should go straight to the Square booking page (Facts to confirm).
2. **Directions / walk in** (secondary). Customers come to the shop and walk-ins are welcome and cheaper. Google Maps URL with the name and full address: hero, header menu, phone bar, location section.
3. **Call (203) 202-9533**. For questions and cancellations (the policy says to call an hour ahead). Header icon on phones, number in the desktop header, phone bar, booking panel, location section, closing band, footer.
4. Email (rockysbarbershopct@gmail.com): location section and footer only.

The "Today" choice in the booking panel shows a callout steering to walking in or calling, with the closing time for today computed from the published hours.

## Look

Colour, from the logo and the shop:

| Token | Value | From | Use |
|---|---|---|---|
| `--espresso` | #26180F | the logo's dark brown shadow and the carved wood stations | signature band, closing band, footer, phone bar; focus ring on light |
| `--gold` | #D4BA78 | the logo's gold script, lifted to read on dark (9.1:1 on espresso) | years in the timeline, small details on dark only; never text on white |
| `--red` | #B3242B (pressed #931C22) | the red chair seats and the red script on the front window | **Book buttons only**; white text 6.6:1 |
| `--ink` / `--muted` | #1D1612 / #5F554E | warm near-black | text; muted 7.3:1 on white, 6.3:1 on tint |
| `--tint` | #F1EFEC | the porcelain chair bases | alternate sections |
| `--line` | #DDD7D0 | | hairlines, borders |

Type (two families, self-hosted woff2, `font-display: swap`):

- **Young Serif** (headings). A heavy, rounded old-style serif with a late-1960s storefront feel, right for a shop established in 1969. It contrasts with the formal gold script of the logo instead of imitating it. Its old-style figures are used only for the timeline years.
- **Libre Franklin** (body, buttons, numbers). A revival of Franklin Gothic, the American gothic of barber-shop price boards and signs. Plain zero and sturdy lining figures, so the phone number and hours read cleanly.

Scale: hero 34/56, section heading 30/42, card title 21/24, body 17/18, small 15.

## Phone first screen (390×664)

```
[logo 140px]          [phone icon] [Book] [Menu]
[shop floor photo, full bleed, 16:9: four barbers at work, the vintage red chair in front]
Four barbers at work at once. The near chair is a vintage one.   (caption)
Every haircut finished with a
straight-razor neck shave.               (h1, 3 lines)
[ Book an appointment               ]   (red, full width)
[ pin  Directions                    ]
[      876 Boston Post Rd., Milford  ]   (outline, one tap target)
Walk in Monday to Saturday, or book ahead to skip the line.
```

Proof here is visual (a real photo of the shop at work, fully in view), not a rating pill. No line above the headline. The photo leads; the example's call-first, three-button stack is not used.

## Section order (one line of evidence each)

1. **Hero**: rows 1–3. Shop floor photo, the neck-shave headline (shop's own words), Book, Directions with the address.
2. **The cuts** (`#cuts`): row 1. Eight of their haircut photos with visible-only captions; three service rows that open booking with the service chosen; the price note (row 5); the vintage chair photo beside the services on wider screens.
3. **From Rocky to Eddie** (`#story`, the dominant dark band, the signature): rows 2 and 6. Founded 1969, Eddie master barber since 1995, owner since 2011 working alongside Rocky, Rocky retired 2017, plaque 2018; both B&W portraits; Eddie's own words, attributed, no stars.
4. **Walk in or book ahead** (`#visit`): rows 3–5. Walk-in rules and hours (today marked) beside the booking rules and the Book button.
5. **On the Boston Post Road in Milford** (`#find`): row 3. Full address (linked to Google Maps), Directions, Call, email, a map that loads only when scrolled near; links to Instagram, Facebook and Yelp. Parking isn't described in the inputs, so it isn't on the page.
6. **Closing band**: Book again, plus the phone number.
7. **Footer**: contact and hours first, section links, social links, preview line.

## Decisions on facts that could have changed

- **Hours** are shown as the old site publishes them on every page (the business's own fact, nothing contradicts it) and are listed in Facts to confirm. Today's row is marked as a reading aid; there is no "open now" claim. The booking panel's "Today" callout names today's closing time from the same hours.
- **Policies, Dragan, the $5 walk-in rule** are shown in the present tense from the booking page and listed in Facts to confirm.
- **Eddie's time-off notices** have no year, so they are left off.
- **Booking**: the inputs give only Square's widget script, not a stable booking link, so Book opens a two-step preview request panel (service and barber; day, time, name, phone) with a `mailto:` link underneath. Its success screen says nothing was sent.

## Signature element

**"Founded by Rocky. Owned by Eddie since 2011."** A dark espresso band with the two black-and-white portraits side by side (the founder leaning on a chair, the owner mid-cut) and a dated timeline in gold old-style figures. It comes from this shop's most distinctive trust evidence: 57 years of continuity and a handover where the new owner worked beside the founder for six years. It stands in for the reviews the shop doesn't have. Everything else on the page stays quiet: white and porcelain-grey sections, one red for Book.

## Rejected as generic

- **Barber-template look** (condensed all-caps display type like Bebas or Oswald, black and gold, a striped pole motif, a checkered background): a stock barbershop theme, not this shop. The checkered floor stays in the photos only.
- **Cream page, serif headline, terracotta accent**: the stock AI look. The page is white and porcelain grey; the red is the real chair red and means Book.
- **Near-black page with one bright accent**: the dark brown is kept to one dominant band, the closing band and the footer.
- **A testimonials row**: there are no reviews to quote. Eddie's words are set beside his portrait with his name and role, not under "What customers say", and with no stars.
- **"Best in town" / "CT's best barber shop"**: the shop's own claims, with no source. The dated plaque says what it says instead.
- **Big-number strip** ("57 years · 1 award"), eyebrow labels, 01/02/03 markers, fade-in on every section: cut. The only numbered-looking thing is the timeline, which is a real sequence of dated events.
- **Icon-card grid of services**: three plain rows, each opening booking with that service chosen.

## Facts to confirm

Most important first.

1. **Reviews.** We have no review text, rating or count. The old site embedded two Yelp reviews (Dan D., Calvin F.) whose words we couldn't read. Please collect current Google reviews and send the text (or permission to quote them), and we'll add a dated review band and rating. For now the page only links to your Yelp page and quotes no one.
2. **Booking link.** Send your Square Appointments booking link. At launch every Book button should open it directly (that's where the card hold happens) and the preview request panel comes out. If you'd rather take requests by email, we'll connect the form to a form-to-email service instead.
3. **Prices.** Barber customers expect prices. Send your current price list (online price for each service); we'll show it beside each service with the walk-in price ($5 less).
4. **Policies, still current?** Walk-ins and appointments both accepted; Eddie and Dragan take walk-ins, appointments first; a card is required to book as no-show protection only; be on time or your barber takes the next customer; $35 fee unless you call at least an hour before; walk-ins pay $5 less than the online price.
5. **Hours.** Monday to Friday 9AM–6PM, Saturday 9AM–4PM, Sunday closed, from your old site's footer only. Are they current, and any holiday hours?
6. **Eddie's time off.** The old site says "Eddie will be out from December 28-January 20th" and "Eddie will be away from August 4th until September 4th", with no years. Left off. If Dec 28 – Jan 20 is this winter, tell us and we'll add a dated notice.
7. **Dragan.** Confirm his role and how he'd like to be listed, whether anyone else cuts at the shop (the old About text said "a number of master barbers"), and send a photo if he'd like one.
8. **Eddie.** Happy with "Eddie, owner and master barber", "master barber since 1995", "owner since 2011", and the quote "This shop is my passion and you will never leave unsatisfied."?
9. **Rocky.** The page calls him the founder, says he worked alongside Eddie from 2011 and retired in 2017, and repeats the old site's words (hometown celebrity in Milford; style, skill and demeanor that kept customers happy for generations, from toddlers to seniors; a fixture in Connecticut for over 45 years). Is that how he and the family would like it? Did Rocky open the shop in 1969 himself? (The page says "established 1969" and "founder" separately and doesn't join them.)
10. **Hero photo.** The shop-floor photo comes from your old site (photos date 2016–2020) and appears to show Rocky at the near chair. Its caption names no one. If you'd prefer a current photo of today's team, send one; a current storefront photo would also help first-time visitors find the door.
11. **Services.** Confirmed from your words: men's haircuts (traditional and modern), children's haircuts, hot-lather shaves, a straight-razor neck shave to finish every haircut. Do you also do beard trims or lineups (several photos show beards), senior cuts, or anything else to list?
12. **Parking and entrance.** A photo from inside shows cars parked right outside the window, but parking isn't described anywhere. Where should customers park? Step-free entrance?
13. **Map.** We embedded Google Maps by name and address. Send your Google Maps embed code (Maps, Share, Embed a map) so the map pins your own listing.
14. **Award and press.** OK to show the "Best of 2018" plaque from the Milford Award Program? Any newer recognition? The old site says Rocky's was praised by the media, the mayor, firefighters and police; send articles or links if you'd like them on the page (unsourced, they're left off).
15. **"The best in town."** The old site says "We are known as the best by everyone in town" and "Work at CT's best barber shop". Left off because there's no source behind them.
16. **Hiring.** The old site has a job application page. Are you hiring? We can add a short "Work at Rocky's" line.
17. **Phone and email.** Do you take bookings by phone, and do texts to (203) 202-9533 reach you? Is rockysbarbershopct@gmail.com checked? (The no-JavaScript fallback for Book uses it.)
18. **Logo.** We only have a 250px logo on white. Send a large or vector version (ideally with a transparent background) so it stays sharp and can go on the dark footer.
19. **Social links.** Confirm Instagram (@rockysbarbershopct), Facebook (rockysmilford) and Yelp are the pages you want linked.
20. **Launch.** Remove the preview line and `noindex`, connect or remove the form, and add the site address to the JSON-LD.
