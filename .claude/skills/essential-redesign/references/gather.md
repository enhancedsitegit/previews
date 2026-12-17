# Gather: from a business name to a brief

Use this when you're given only a business and something that identifies it (an address, a town, a phone number), not a ready brief. Do all of it yourself before step 1 of SKILL.md. Nobody will answer questions or hand you more information: what you can find and read is the input, and anything you can't find goes in Facts to confirm.

## Contents

1. Pin down the right business
2. Network access
3. The business's own website
4. Reviews, and at the very least the rating and count
5. Photos and the logo
6. Write the brief
7. What not to do

## 1. Pin down the right business

Many businesses share a name. Before collecting anything:

- Search for the name with the identifier you were given (for example the town and street). Find the business's own website and its Google Maps listing, plus any Yelp, Facebook, BBB or trade-directory listings.
- **A source counts only if it matches on at least two of:** name, street address, phone number, website address. A same-name business in another town, another branch of a chain, or a former business at the same address does not count.
- **Stop and report rather than guess** if two matching businesses can't be told apart, or if the listings say it has closed permanently or moved.
- Write down, in `brief/sources.md`, every source you used: its address, what it is, the date you read it, and what it matched on.

## 2. Network access

This session's network may only reach approved hosts. When a request is refused by the network (the proxy says the host isn't allowed, not an error from the site itself):

- Ask for the exact host to be allowed, with the environment tool this session offers for that, and say in one sentence why (for example "Download the photos from the business's own website"). The person will approve it. Ask for all the hosts you can foresee at once (the site and its image host), not one at a time.
- If the request is rejected outright (an error, rather than the person declining), one host in it may be refused by the service while the others would be fine. Ask again in smaller groups, the hosts you need most first (the business's own site and its photo hosts), and leave out archive and other optional hosts.
- If access isn't granted, carry on with what you can reach and say what was blocked in DESIGN.md.

## 3. The business's own website

- Read every page linked from its menu and footer, not only the home page: services, about, team, booking, policies, contact, FAQ, coupons.
- If a page is empty without JavaScript (Squarespace, Wix and similar), render it in the browser. A browser for a page that needs JavaScript is fine.
- Record the facts listed under "Inputs" in SKILL.md, each **in the site's own words**, with the page it came from.
- **Whose words is it?** A fact counts as the business's own only if the business wrote it or controls it: its website, a profile it has claimed (its "About" text, owner replies), its signs, van and photos. Fields filled in by a directory or an unclaimed profile ("amenities", "highlights", auto-generated descriptions, a "Senior discount" tick box) are not the business speaking. Use them to know what to ask, and put them in Facts to confirm, never on the page. That matters most for offers and promises: a visitor who asks for a discount the business never offered blames the business. Note anything dated (a notice, a copyright year, "new for 2019") and any contradictions between pages.
- Note how old the site looks and whether it works on a phone. If the site is recent, well made and current, say so at the top of DESIGN.md: the Essential plan may not be the right offer. Build the page anyway.
- **No website?** Build the facts from the Google listing, Facebook page and directories instead, under the same two-match rule.

## 4. Reviews, and at the very least the rating and count

Reviews are the strongest trust evidence a local page has, so this step is not optional.

**Look in all of these, and note what each gave you:**

- the Google listing (rating, count, and review text if you can read it);
- the business's own site: review widgets and testimonial pages (a widget loading from another host may need that host allowed, see section 2);
- Yelp, Facebook (recommendations), BBB, Nextdoor, and the directories of its trade (Angi, Houzz, Healthgrades, Vetster, Booksy, and so on);
- search result snippets, which often show the rating and count of a listing directly.

**What to record:**

- **The rating and the count, for every source where you can read them,** with the link and the date you read them. A rating with its count is worth having even when no review text can be read. Never leave the rating out because the reviews themselves were out of reach.
- **Each review you can read in full,** word for word, with the name as shown, date, star rating and source, in `brief/reviews.json` (the format `scripts/review_tally.py` reads).
- Only figures you actually saw on a page or result, never estimated or rounded up. If sources disagree, keep each with its source; the page uses the source with the most reviews, Google first when counts are close.
- If a site blocks you, note that it blocked you and move on (section 7).

**On the page:** show the rating as what it is: the number, the stars, the count and the source, for example "4.8 stars from 212 Google reviews", linked to the listing (the Maps place URL in craft.md works). Put it in the first phone screen as the proof when it's good. Counts change, so list the figure and the date you read it in Facts to confirm. If the rating is poor (under about 4.0), don't feature it; say so in DESIGN.md instead.

**If you found no rating anywhere,** write in DESIGN.md exactly where you looked and what each place returned, then follow "If there are few reviews, or none" in research.md.

## 5. Photos and the logo

- Download the business's own photos from its website and its own social profiles, at the largest size offered (Squarespace, Wix and others serve bigger versions through a width parameter or the original file link). Save them in `brief/photos/`, with a line in `brief/photos.md` for each: where it came from and what it visibly shows.
- **Leave out stock photos:** generic models, staged office scenes, watermarks, file names from stock libraries, or images that don't show this business's people, premises, vehicles or work. When unsure, leave it out and say so.
- Leave out photos customers posted on Google or Yelp; they belong to the customers.
- Get the logo at the largest size available, plus the favicon. If there's no logo file, note how the name appears on signs or vans in their photos.

## 6. Write the brief

Put it in a `brief/` folder next to the page you'll build:

- `facts.md`: everything from section 3, in the business's own words, each with its source. Mark what is dated, contradictory or unclear.
- `reviews.json` and, in `facts.md`, a ratings block: each source's rating, count, link and the date read.
- `photos/`, `photos.md`, `brand/`.
- `sources.md`: every source, what it matched on, and every source that blocked you or had nothing.

Then continue with step 1 of SKILL.md, using the brief as your inputs.

## 7. What not to do

- **Don't get around a site that blocks automated access** (a 403 or 429, a captcha, a "verify you're human" page): no browser tricks, changed user agents, proxies or repeated retries. Note it and use other sources.
- Don't log in to anything, and don't use paid data services.
- Don't fill a gap with a likely-sounding fact: an unread rating, an assumed founding year, a guessed service list. Gaps go in Facts to confirm.
- Don't contact the business.
