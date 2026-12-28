# Gather: from a business name to a brief

Use this when you're given only a business and something that identifies it (a town, an address, a phone number). It is a fixed checklist, not open research: four kinds of source, in order, and nothing else. Nobody will answer questions or send more information. What these sources don't give you goes in Facts to confirm.

**Budget:** about 20 page reads to find things (each page you load counts, a blocked one or a search too), and under 15 minutes. Reading the business's own site (one read per menu page), opening photos inside the Google listing, and the audit come on top. If a source isn't working after two tries, the second a few minutes later, note it and move on. Don't browse beyond the list: every extra site is a chance to pick up something out of date or about another business.

## The only sources

| # | Source | Take from it | Never take from it |
|---|---|---|---|
| 1 | **The business's own website** (every page in its menu and footer, and a reviews or survey page it links to on a vendor's domain) | Facts in its own words, photos, logo, booking link | — |
| 2 | **Its Google listing** (Google Maps, read in a browser, step 3) | Rating and review count, the reviews you can read, photos posted by the owner, category, phone, hours, website link | Photos posted by customers |
| 3 | **Its own Facebook and Instagram pages**, if the website or listing links to them | Its own photos, posts and About text | Comments by others |
| 4 | **Yelp**, plus at most one site of its trade where customers really review: a garage's on CARFAX or RepairPal, a dentist's or doctor's on Healthgrades, a salon's or barber's on Booksy or Vagaro. Take the first that the website or listing links to, else the first that opens; if none fits the trade, skip it | Rating and count; reviews if readable | Anything not written by a reviewer or the business |

Use web search only to find these pages. A search result is a pointer, not a source: open the page before using anything from it.

**Off limits, even when they turn up in search:** directories and listing sites (Yellow Pages, Superpages, MapQuest, Angi, Thumbtack, BBB and the like), sites that copy reviews from elsewhere, "best of" lists and AI-written summaries. They are often out of date or filled in by someone other than the business. If one is the only place a fact appears, it becomes a question in Facts to confirm, never something on the page.

## Steps

1. **Find the right business.** Search the name with the identifier. Accept the website and the Google listing only if each matches on two of: name, street address, phone, website. If two businesses can't be told apart, or the listing says it has closed or moved, stop and report.
2. **Read the website.** Record each fact in its own words with the page it came from: services, area served, address and whether customers come to it, hours, phones, how to contact or book, licences, year founded, people, offers and prices. Note dated notices and contradictions. A long list of reviews on their own site (testimonials, survey comments) is read newest first until you have about 40 or it runs out. Reviews their site copied from Google or elsewhere without a date, or cut short, are for counting themes only, never quoted, unless you find the original with its date: store them with `"count_only": true`. No website, or it's down: say so; the facts come from the listing instead.
3. **Read the Google listing in a browser, never with curl or a page fetch.** Fetched Google pages leave out the rating, the reviews and the photos, and look like a listing with none. Open `https://www.google.com/maps/search/?api=1&query=` + the name, town and phone (URL-encoded), wait a few seconds for the place panel, and read its text.
   - Record the rating and count beside the name, with the date read. Only if the panel shows no stars and no count does the listing have no rating.
   - **A "limited view"** (the rating without a count, no Reviews tab) is what Google shows automated browsers. Read the count from Google's own map card instead: load the map embed (`https://www.google.com/maps?q=` + name and full address, URL-encoded, + `&z=15&hl=en&output=embed`) in an `<iframe>` on a blank page (it won't open on its own) and read the card in its top-left corner. Accept it only if the name and address match. If the card doesn't load either, a count on the business's own site may be used as they put it ("over 700"), beside the rating you read on Google, and it goes near the top of Facts to confirm.
   - Open the Reviews tab, if there is one, sort by Newest if it lets you, and copy every review it shows word for word (a signed-out view may show only a few, unsorted: take those), with name, date and stars (click "More" on long ones). Note the owner's replies word for word with them. Google shows relative dates ("3 months ago"): record each as shown with the date you read it, and give it the year it falls in counting back from that date; when the span covers two years ("a year ago" read in March), give the earlier.
   - Photos: under "By owner", download them at full size. With no such tab, open each photo, the cover photo first, and read the attribution line in the viewer: the business's own name there means the owner posted it. The cover photo is often the sharpest the business has.
   - Note for `local-search.md`: the category, whether hours and a website link appear, how many visible reviews have an owner reply, and roughly how many photos are the owner's. When the tab shows only some reviews, count replies on those and say so ("5 of the 9 reviews Google shows a signed-out visitor"); with no tab at all, write that replies weren't visible, not that there are none.
4. **Check sources 3 and 4** only for what the table allows: their own photos and words, and a second rating and count.
5. **Save the identity material:** the logo at the best size available (an SVG or the largest file; note its pixel size), photos of the sign, storefront, van or premises, and anything that shows how they present themselves (colours, a menu board, uniforms).
6. **Write the brief** in a `brief/` folder in your scratch folder:
   - `facts.md`: each fact with its source; a ratings block (source, rating, count, link, date read); dated or conflicting items marked;
   - `reviews.json`: a list of `{text, name, rating, date, source}`, the format `scripts/review_tally.py` and `scripts/verify_quotes.py` read. An owner's reply goes on its review as `reply` (word for word), `reply_name` (the name it's signed with; empty if unsigned) and `reply_date`; `verify_quotes.py` checks quoted replies too. Testimonials from their own site go in the same file with `source` saying so (`date` null when the page gives none), and copies kept for counting get `"count_only": true`, which `verify_quotes.py` refuses to let you quote;
   - `photos/` and `photos.md` (one line each: where it came from, what it visibly shows); `brand/` for the logo and identity material;
   - `reasons.md`: everything that could be a reason to choose them, in their words with its source: how they price and quote, what they promise in writing, who does the work and for how long, how a visit or job goes, how soon, what they refuse to do, what customers say they did differently. This is the raw material of the message (`message.md`), and a page read only for services and hours will miss it;
   - `sources.md`: each page used, what it matched on, and each that blocked you.

## Rules that keep bad information out

- **Only the business speaks for the business.** Facts, offers and promises come from its own website, its own posts or its listing's own details. A discount, service or claim found anywhere else goes in Facts to confirm.
- **Only customers speak for customers.** Quote a review only from the place it was written, word for word.
- **Only numbers you saw.** Rating and count exactly as shown, with the date. Never estimate, round, or take them from a snippet you didn't open.
- **A good rating always goes in.** Even with no review text, "4.8 stars from 212 Google reviews", linked to the listing, sits in the first phone screen: 68% of consumers only use businesses rated 4 or higher (research.md §4), so a good rating is the first thing a visitor checks. Under about 4.0, leave it off and say why in DESIGN.md. If you found none, say where you looked.
- **Photos:** gather only the business's own (sources 1 to 3). No customer photos, nothing of another business. A stock photo is a design choice made later (design.md §5), never gathered as theirs.
- **Blocked is blocked.** If a site refuses automated access (403, 429, a captcha) or gives an automated browser a limited view, note it and move on. One later retry is fine (a captcha can be a passing limit); a second refusal is final. No logins, no paid services, no disguising the browser as a person's (a borrowed user-agent string, stealth plugins). The rating and count are enough to build on. Don't contact the business.

## Network access

If this session's network refuses a host the work needs (the proxy says it isn't allowed), ask for that exact host with the environment tool this session offers, in one sentence saying why. That means sources 1 and 2 and what they load (their site, its fonts and images, the booking page). Sources 3 and 4 aren't worth a request: note them as blocked and move on. Asking for access isn't asking a person a question: do it even when told nobody will answer. Ask for what you need in one request (the website and its image and font hosts). Some hosts only show up once the first ones work (a booking system's image host): ask again for those, together. If there is no such tool, or access isn't given, carry on and note what was blocked in DESIGN.md.
