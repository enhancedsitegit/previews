# Gather: from a business name to a brief

Use this when you're given only a business and something that identifies it (a town, an address, a phone number). It is a short, fixed checklist, not open research: four kinds of source, in order, and nothing else. Nobody will answer questions or hand you more information. What these sources don't give you goes in Facts to confirm.

**Budget:** about 20 page reads in all, and under 15 minutes. If a source isn't working after two tries, note it and move on. Don't browse beyond the list.

## The only sources

| # | Source | Take from it | Never take from it |
|---|---|---|---|
| 1 | **The business's own website** (every page in its menu and footer) | Facts in its own words, photos, logo, booking link | — |
| 2 | **Its Google listing** (Google Maps, read in the browser, see step 3) | Rating and review count, reviews you can read there, photos marked as posted by the owner, phone, hours, website link | Photos posted by customers |
| 3 | **Its own Facebook and Instagram pages**, if the website or Google listing links to them | Photos, its own posts and About text | Comments by others |
| 4 | **Yelp**, plus at most one site of its trade where customers really review (a dentist's on Healthgrades, a salon's on Booksy) | Rating and count; reviews if readable | Anything not written by a reviewer or the business |

Use web search only to find these pages. A search result is a pointer, not a source: open the page itself before using anything from it.

**Off limits, even when they turn up in search:** directories and listing sites (Superpages, MapQuest, Yellow Pages, Angi, Thumbtack, BBB and the like), sites that copy reviews from elsewhere, "best of" lists, and AI-written summaries. They are often out of date, copied or filled in by someone other than the business. If one is the only place a fact appears, it becomes a question in Facts to confirm, never something on the page.

## Steps

1. **Find the right business.** Search the name with the identifier. Accept the website and the Google listing only if each matches on two of: name, street address, phone, website. If two businesses can't be told apart, or the listing says it has closed or moved, stop and report.
2. **Read the website** (source 1). Record each fact in its own words with the page it came from: services, area served, address and whether customers come to it, hours, phones, how to contact or book, licences, year founded, people, offers and prices. Note dated notices and contradictions. If it has no website, or the site is down, say so; Essential suits it, and the facts come from the Google listing instead.
3. **Read the Google listing** (source 2) **in the browser, never with curl or a page fetch.** Fetched Google pages are stripped down: they leave out the rating, the reviews and the photos, and can look like a listing with none. Open `https://www.google.com/maps/search/?api=1&query=` + the name, town and phone (URL-encoded), wait a few seconds for the place panel, and read its text.
   - Record the rating and count shown beside the name, with the date. Only if the panel itself shows no stars and no count does the listing have no rating.
   - **If the panel is a "limited view"** (the rating without a count, no Reviews tab), read the count from Google's own map card instead: load the map embed for the place (`https://www.google.com/maps?q=` + name and full address, URL-encoded, + `&z=15&hl=en&output=embed`) inside an `<iframe>` on a blank page (it refuses to open on its own), and read the card in its top-left corner: name, address, rating and count. Accept it only if the name and address match. It is the same embed the page will use for its map.
   - Open the Reviews tab and copy every review it shows, word for word, with name, date and stars (click "More" to expand long ones). A signed-out browser shows only some of them; that's fine.
   - Under Photos, open "By owner" and download those photos at full size (signed out, the limited view has no such tab: click each photo, the cover photo first, and read the attribution line in the photo viewer, which names who added it; the business's own name there means the owner posted it, and the line may not show until the photo is open). Text in them (a van, a sign) is the business's own words.
   - Read the business details in the panel: category, phone, hours, website, and its own description if it has one.
4. **Check sources 3 and 4** only for what the table allows: their own photos and words, and a second rating and count.
5. **Write the brief** in a `brief/` folder next to the page:
   - `facts.md`: each fact with its source; a ratings block (source, rating, count, link, date read); dated or conflicting items marked;
   - `reviews.json`: the reviews in the format `scripts/review_tally.py` reads;
   - `photos/` and `photos.md` (one line each: where it came from, what it visibly shows); `brand/` for the logo;
   - `sources.md`: each page used, what it matched on, and each that blocked you.

Then go on to step 1 of SKILL.md with the brief as your inputs.

## Rules that keep bad information out

- **Only the business speaks for the business.** Facts, offers and promises come from its own website, its own posts, or its Google listing's own details. A discount, service or claim found anywhere else goes in Facts to confirm.
- **Only customers speak for customers.** Quote a review only from the place it was written, word for word.
- **Only numbers you saw.** Rating and count exactly as shown, with the date. Never estimate, round up or take them from a snippet you didn't open.
- **The rating always goes in when it's good.** Even with no review text, show "4.8 stars from 212 Google reviews" with a link to the listing, in the first phone screen. Under about 4.0, leave it off and say why in DESIGN.md. If you found none, say where you looked.
- **Photos:** only the business's own. No stock photos (generic models, staged scenes, watermarks, images that don't show this business), no customer photos.
- **Blocked is blocked.** If a site refuses automated access (403, 429, a captcha) or gives an automated browser a limited view (Google's signed-out listing with few or no reviews), note it and move on. No workarounds: no logins, no paid services, and no disguising the browser as a person's (a borrowed user-agent string, stealth plugins). The rating and count are enough to build on. Don't contact the business.

## Network access

If this session's network refuses a host (the proxy says it isn't allowed), ask for that exact host with the environment tool this session offers, saying in one sentence why. Ask for what you need in one request: the website and its image host. If the request is rejected outright rather than declined, ask again with fewer hosts. If access isn't given, carry on and note what was blocked in DESIGN.md.
