# Local search: how the site helps on Google Maps

A Standard site is built to work with the business's Google listing, not beside it. This file covers three things: what Google itself says decides local results, what the site does about each part, and what the owner can do on their profile. The owner pitch (`pitch.md`) explains the same to the owner in plain words.

## Contents

1. What Google says (quote only this)
2. What the site does for each factor
3. Build checklist, every page
4. Structured data
5. What the owner can do on their Business Profile
6. What we may and may not say

## 1. What Google says

Read on Google's own help pages on 17 December 2026. Quote these, with the page, and nothing stronger.

**"Tips to improve your local ranking on Google"** (support.google.com/business/answer/7091):

- "Local results are mainly based on relevance, distance, and popularity. Together, these factors help Google find the best match for customers' searches." The page then explains three factors (its sentence says "popularity", its heading says "Prominence"; quote each as written and don't swap one for the other):
  - **Relevance:** "how well a Business Profile matches what someone is searching for. To help Google better understand your business and match it to relevant searches, provide complete and detailed business info."
  - **Distance:** "how far each business is from the customer who's searching."
  - **Prominence:** "how well-known a business is… This factor's also based on info like how many websites link to your business and how many reviews you have. More reviews and positive ratings can help your business's local ranking."
- Under "Verify your business": "This tells Google that you're authorized to represent the business, so it's more likely to show up in search results."
- "Businesses with complete and accurate info are more likely to show up in local search results."
- On reviews: "When you reply to customer reviews, it shows that you value their feedback. Positive reviews and helpful replies can help your business stand out."
- "There's no way to request or pay for a better local ranking on Google."

**"How Google sources & uses info in Business Profiles"** (support.google.com/business/answer/2721884): "Information in profiles is compiled from a variety of sources: Publicly-available information, such as crawled web content (e.g., information from a business' official website)…"

**"Local business structured data"** (developers.google.com/search/docs/appearance/structured-data/local-business): "With Local Business structured data, you can tell Google about business hours, different departments within a business…" and the rating property (`aggregateRating`) "is only recommended for sites that capture reviews about other local businesses."

That is the whole evidence base. Everything else in this file is how we act on it.

## 2. What the site does for each factor

| Factor | What the website can do | What it can't |
|---|---|---|
| **Relevance** | Google reads the business's own website when it builds the profile. So the site says, in plain words a customer would search: every service, one page for each main one, the town and the neighbourhoods it serves, the hours, the same name, address and phone as the listing. Page titles and headings name the service and the town. | Change the category on the listing. Only the owner can. |
| **Distance** | Make the location unmistakable: the full address in the same format everywhere, a Directions link and a map for businesses customers visit, the towns served for businesses that travel. | Move the business closer to the searcher. |
| **Prominence** | Show the rating and the reviews where people decide, link to the listing, and give customers a one-tap "Leave a review" link the owner can share. More reviews come from asking, and the site makes asking easy. | Create reviews or links. Never promise either. |
| **After the click** | Maps sends people to the website link on the listing. The site turns them into calls, bookings and visits: their rating first, the action one tap away, the page matching what the listing said. | — |

The last row is the part owners feel most. Ranking decides who sees the listing; the website decides whether the people who tap through it call. Keep both halves in the pitch.

## 3. Build checklist, every page

- **Title:** "[Service] in [Town], [State abbreviation] | [Business]". The home page: "[Business]: [what they do] in [Town], [State abbreviation]". Each title unique, under about 60 characters where possible; when a long business name makes that impossible, keep the order (service and town first) and let it run.
- **Meta description:** one sentence with the service, the town and the strongest fact, under about 155 characters, unique per page.
- **One H1** that names the service, and the town where it reads naturally.
- **Name, address and phone** in the footer of every page, character for character the same as the Google listing (the same street abbreviation, the suite or unit as it has it, the same phone format). If the listing and the current website disagree, use the listing's version (except a listing number that appears nowhere else, not on their site, signs or posts, which is usually a call-tracking line: then use the number they publish everywhere else; a number their site swaps in by script is call tracking too, so use the one in the page's own text), list the difference in Facts to confirm, and put it in the pitch as a found issue (with three or more numbers in use, the one on their sign and their own pages; the rest go in Facts to confirm): a mismatch is a real problem the owner may not know about.
- **Service pages** use the customer's words for the service ("Teeth whitening", not "Aesthetic solutions"). Record the primary category the Google listing shows (for example "Dentist" or "Auto repair shop") in DESIGN.md, and make sure the home page says it in words.
- **Links to the listing:** a link to the reviews on Google next to the rating (the count itself can be the link), worded in the site's voice; a link for leaving a review in the footer only, since the pages are for people choosing (it opens the listing until the owner sends their own review link: ask for it). Use the listing's Maps link (`https://www.google.com/maps/search/?api=1&query=` + name and full address, URL-encoded; the listing's own `cid` link works too). Directions use `https://www.google.com/maps/dir/?api=1&destination=` + name and full address, URL-encoded. Add "send us your Google review link" to Facts to confirm: the owner's own short review link (from their Business Profile) is better.
- **Directions and the map** for businesses customers visit (`design.md` §10): the Directions link on every page (on phones in the menu or the phone bar, on desktop in the header, the visit section or the footer), the lazy map in the home page's location section and on the visit page.
- **Internal links:** every service page links to the others and to the booking or estimate page; the home page links to every service page with the service's name as the link text.
- **The business's own profiles:** link the Facebook, Instagram and Yelp pages their site or listing links to, in the footer, even when those pages wouldn't open for us.
- **Fast and phone-first:** within the speed budget (`design.md` §11). A slow page loses the people the listing sent.

## 4. Structured data

On every page (it is small, and `check.js` looks for it on each), the same JSON-LD block for the business:

- `@type`: the most specific schema.org type that fits (look it up on schema.org's LocalBusiness list; a close sibling counts, such as `HairSalon` for a barber shop; for a trade with nothing close, the nearest parent, or `LocalBusiness`). A few fitting types sit outside LocalBusiness (`VeterinaryCare` is under MedicalOrganization): give both, `"@type": ["VeterinaryCare", "LocalBusiness"]`, so the address and hours properties still apply.
- `name`, `url`, `telephone`, `address` (a `PostalAddress` with street, town, region, postcode, country), `image` (the opening photo's URL on their current domain at the path it will have, listed in DESIGN.md as one to check at launch), and `sameAs` with the business's own social and Yelp pages.
- `openingHoursSpecification` only when the hours come from the business's own website or listing and don't conflict.
- `priceRange` only when the business publishes prices.
- **No `aggregateRating` or `review`.** Google recommends those only for sites that review other businesses; on the business's own site they look self-serving, and the reviews live on Google anyway.
- On service pages, a `Service` block is optional: `serviceType`, `provider` (the business by name and url), `areaServed` (the town).
- It must parse. `scripts/site_check.js` checks that every block parses and lists its `@type`.

## 5. What the owner can do on their Business Profile

The pitch gives the owner a short list, built from Google's tips and from what you actually saw on their listing during gather. Only include an item when you saw the gap, and say what you saw.

| Google's tip | What to check on their listing | How to put it to the owner |
|---|---|---|
| Verify | You can't see verification from outside. Only mention it as "if you haven't already". | "If you haven't verified your listing, do that first. Google says verifying "tells Google that you're authorized to represent the business, so it's more likely to show up in search results."" |
| Complete, accurate info | Hours missing or different from the website; no description; the website link missing or pointing to an old page; the category | "Your listing shows no hours. Add them, and make sure they match the new site." |
| Website link | Where the listing's website link goes | "Point your listing's website link at the new home page (or the booking page, if that's what people need most)." |
| Respond to reviews | How many of the visible reviews have a reply from the owner | "You've replied to 3 of the 20 most recent reviews." BrightLocal 2026: 89% of consumers expect a response, and 42% are unlikely to use a business that never responds (this skill's `references/research.md` §4). |
| Photos | How many photos are by the owner, and how recent | "Customers have added 60 photos; you've added 4. Add your own: the work, the shop front, the team." |
| Services and categories | The services the listing shows, if any | "Add the same services as the new site's pages, in the same words." |

Keep it to the three or four items that matter most for this business.

## 6. What we may and may not say

- **May:** "helps Google understand what you do and where", "gives Google complete and accurate information, which Google says makes you more likely to show up", "makes it easy for happy customers to leave reviews", "turns the people Maps sends you into calls and bookings", with Google's own words quoted.
- **May not:** promise rankings, "page one", the top three, more traffic, a number of new customers, or any result Google decides. Don't say the site "boosts" or "optimises" rankings. Don't call structured data a ranking factor. Don't claim a figure you didn't measure or read in a named source.
- Google's own line goes in the pitch, close to the advice: "There's no way to request or pay for a better local ranking on Google." It makes everything else we say more believable.
