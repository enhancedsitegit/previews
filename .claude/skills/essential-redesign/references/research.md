# Research: what this business's customers weigh

The goal is a ranked **decision table**: the questions a customer of *this* business asks before choosing, the evidence for each, and where the page answers it. This table decides the content and order of the page. Without it, you will fall back on the last page you made.

## Contents

1. Name the buying situation
2. Starting hypotheses by kind of business (to check, not to copy)
3. Mine the reviews
4. Published evidence you can cite
5. Build and rank the decision table
6. Turn the table into a page order

## 1. Name the buying situation

Answer each question in a line or two. The answers change what the page must do.

| Question | Why it matters to the page |
|---|---|
| How urgent is it? (right now / this week / planned for months) | Urgent → phone first, availability and speed up top. Planned → proof of quality, process and a quote or booking path. |
| Where does the service happen? (their home / your premises / remote) | In their home → who is coming, background, respect for the house. At your premises → location, parking, hours, what the place looks like. |
| One-off or ongoing? | Ongoing (dentist, mechanic, groomer) → the relationship, the people, how booking repeat visits works. One-off → proof that this job will go right. |
| How visible are prices in this trade? | If people expect prices (salons, cleaning, oil changes), hiding them gets you ruled out. If jobs are quoted, explain how pricing works and offer an estimate. |
| What's the risk if it goes wrong? Is it licensed or regulated? | High risk (gas, electrical, roofing, health, legal) → credentials near the top, ideally checkable. |
| How does the customer feel arriving? | Stressed, embarrassed, in pain or excited. Tone, reassurance and the first sentence follow from this. |
| Who decides, and who else is involved? | Family members, pets, kids or a landlord change which details matter. |
| How do people compare options? | "Called around", read reviews, look at photos of work, ask for a quote. The page should win at the comparison they actually make. |

## 2. Starting hypotheses by kind of business

These are hunches to **check against this business's reviews**, not answers. If the reviews disagree, the reviews win.

| Kind of business | Customers often weigh | Usually the first action |
|---|---|---|
| Emergency home trade (plumber, locksmith, towing, HVAC repair) | Answers fast, available now, who's coming, licensed, fair price | Call |
| Planned home project (roofer, remodeler, painter, landscaper, fencing) | Photos of finished work like mine, process and timeline, written estimate, warranty, clean-up, financing | Request an estimate |
| Health (dentist, chiropractor, physio, vet) | Gentle and explains things, the clinicians' faces and credentials, new patients welcome, insurance and payment, location and parking | Book / call |
| Auto repair and service | Honest, explains the problem, fair compared with the dealer, turnaround time, warranty on work, hours and location | Call / book / directions |
| Personal care (salon, barber, spa, nails) | The look of the results, the individual stylist, a price list, online booking, the vibe of the place | Book |
| Professional service (lawyer, accountant, insurance agent) | Experience with *my* problem, responsiveness, how fees work, confidentiality, a person I can talk to | Call / consultation request |
| Food and retail with a counter | What's available, hours today, where it is, photos of the actual product, ordering or pickup | Directions / order / call |

## 3. Mine the reviews

The business's own reviews are the best evidence you have. They are its real customers, explaining in their own words why they chose it and what they'd tell a friend.

1. **Read 15–20 reviews start to finish before counting anything.** Write down the themes you see in their words: speed, explained everything, price, clean, gentle, on time, a named person and so on.
2. **Count the themes across all reviews** (aim for the latest 50–100):
   ```bash
   python3 scripts/review_tally.py reviews.json \
     --themes "fast:same day|quick|right away|within an hour;price:fair|price|reasonable|affordable" \
     --names --exclude "<words in the business name>" --phrases
   ```
   - **Input:** JSON (a list of objects with `text`, plus optional `name`, `rating`, `date`, `source`), CSV with the same columns, or a Markdown/text file with reviews separated by `---` lines.
   - **Output:** the date range, the rating spread, each theme's count and share with sample sentences, the names that recur across reviews (likely staff; check each one), and the most repeated phrases. The phrases help you find themes you missed.
   - Theme words match at the start of a word, so `car` also counts "care" and `fee` counts "feel". End a word with `\b` to match it whole (`car\b|curbside`).
   - Read `--help` for options.
   - It counts words, so it misses reviews that say the thing in other words. Before you print a count, read the reviews for that theme yourself, and write "at least" or the count you checked, not the script's.
3. **Pick quotes.** For each strong review, mark its single strongest sentence; you'll bold it on the card. Prefer quotes that answer a question in your table, and keep a spread across jobs and dates.
4. **Look at the lower ratings, if any.** They show what customers fear. Can the page answer that fear honestly (for example how pricing works, or what happens after you call)?
5. **Note comparisons and backstories**, such as "called five places", "after the dealer quoted double" or "our old dentist retired". They tell you who arrives at the site and what they're comparing against.

Customers misspell staff names ("Sarah" for the team page's "Sara"). Count the spellings together. Putting such a review under that person is your inference, so do it only when the review fits their role, and note it in DESIGN.md.

Record the counts with the date range, for example "Maria named in 14 of 100 reviews, Mar–Dec 2026". Counts shown on the page must be true and dated.

**Check a count before you print it.** A theme word can carry another meaning: "understand" counts "they understand my dog" as well as "explained so I could understand". Run the tally with `--dump hits.txt`, which writes every matching review under each theme. Skim each theme you'll cite and drop the wrong meanings before using its number. The tally also prints each theme's first and last date. A theme that only appears in one stretch, such as curbside visits in 2020–21, belongs to that time, not to today.

### If the reviews aren't Google reviews, or are all old

Some businesses have their reviews somewhere else: post-visit surveys from their booking system, Yelp, Facebook, a trade directory.
- **Name the source plainly** wherever reviews appear ("post-visit surveys", "on Yelp"), with the count and the date range. Link to the source page if there is one. Leave out "Read on Google" if the reviews aren't from Google.
- **State a figure you can check from the data** ("412 of 430 gave five stars"), not a score the source computes in a way you can't see. Never turn it into a Google-style star average.
- **If the newest review is years old,** show the dates anyway and never call the reviews recent. The proof line carries the date range ("2017–2021"). Put "collect current Google reviews" first in Facts to confirm.
- Old reviews can name people who have since left. Before quoting one that names a person, check whether that person is on the business's own current pages (see the honesty rules in SKILL.md).

### If there are few reviews, or none

**First, a rating with its count is not "no reviews".** If you could read a rating and count anywhere but not the review text, show the rating (number, stars, count, source, linked to the listing) and use the rest of this section for the quotes you can't have.

Many Essential businesses have little online review history. They might be an older shop whose customers come by word of mouth, or a new business. **Never fill the gap with invented or "representative" testimonials, and never imply a rating you don't have.** Look for trust evidence the business *does* have, and let the research decide which of it leads:

- **Proof of the work itself:** before/after pairs, finished jobs, the workshop or premises, the people doing the work.
- **Time and continuity:** years in business, generations, the same address for decades. Use these only if stated in the facts.
- **Verifiable credentials:** licences with numbers, memberships, accreditations. Link to the public lookup if one exists.
- **The owner's own words:** quoted from an interview, an article or their materials, and attributed. They are not reviews, so never present them as customer testimonials.
- **Third-party coverage:** a local paper or trade feature. Quote it with the outlet's name and date, as coverage.
- **Up-front process:** how an estimate works, what happens to your item, what it costs to find out. Disclosure builds trust when ratings can't (see NN/g below).

**How to show quotes on a page without reviews.** A row of attributed quotes still looks like testimonials, even when each one is credited to a newspaper.
- Put each quote next to the thing it backs up: a coverage line in the hero, an owner's line beside the work it describes, a feature's line beside that service.
- Attribute each in full: the person, their role, the outlet and the year.
- Leave out stars, avatars and a "What people say" heading.

In DESIGN.md, say that reviews were missing, and add "collect and link Google reviews" to Facts to confirm. The higher plans can add reviews later; the Essential page must not pretend.

## 4. Published evidence you can cite

These were read in full and checked in December 2026. Cite them by name in DESIGN.md. Don't stretch them past what they say.

- **BrightLocal, Local Consumer Review Survey 2026** (published 21 Oct 2026; 1,002 US adults):
  - 92% of consumers care about star ratings;
  - 68% only use businesses rated 4 stars or higher;
  - 44% care that reviews were posted in the last month;
  - after reading positive reviews, 54% go on to visit the business's website;
  - 89% expect businesses to respond to reviews, and 42% are unlikely to use a business that never responds.

  So the site is where people confirm what reviews told them. Show the rating early, and keep reviews recent and dated.
- **Nielsen Norman Group, "Trustworthy Design"** (service-site studies). Credibility comes from four things:
  1. design quality;
  2. up-front disclosure: prices or how pricing works, contact details, what happens next;
  3. comprehensive, current content;
  4. connection to the rest of the web, such as reviews.

  Two observations from the studies:
  - One participant ruled out a cleaning company in 35 seconds because it didn't state its rate.
  - For services that send someone into your home, people want to know who will come.
- **Nielsen Norman Group, "Photos as Web Content"** (eye-tracking): people ignore decorative stock photos and study real photos of real people and real work.

**Directional only.** We saw these in search results but couldn't open the originals, so don't quote them as exact figures:

- a 2026 homeowner survey reporting about half preferring text for first contact with a contractor;
- a home-services study reporting most preferring to schedule by phone.

If you can reach other research, use it only if you read the original, and record the publisher, date and sample. Never make up a statistic to support a decision; the reviews are usually enough.

## 5. Build and rank the decision table

Use one row per customer question:

| Customer question | Evidence (with counts or sources) | The page's answer | Where |
|---|---|---|---|
| e.g. "Will it hurt / will they judge me?" | "gentle" in 31 of 80 reviews; "never felt judged" in 9 | Reviews about gentleness first in the review band; a dentist intro in her own words | Proof line in hero; reviews band second |

**Rank the rows** by three things:

1. **How much it decides the choice.** A deal-breaker outranks a nice-to-have.
2. **How often customers raise it.** Use the review counts.
3. **How distinctive the business's answer is.** Something only *this* business can say beats something every competitor says.

The top one or two rows go in the first phone screen, as the headline, the proof line or the hero photo.

## 6. Turn the table into a page order

- **The order follows the rank.** A section with no row behind it doesn't get built.
- **The ways to act**, ranked separately in SKILL.md step 3, are placed at the points where a reader has just had a question answered.
- **Expect the order to differ between businesses.**
  - For a dentist, the people may come second.
  - For a roofer, photos of finished roofs and the estimate process might come second.
  - For a locksmith, it might be the phone and the area covered.
  - If your order matches the last project's, go back to the table.
