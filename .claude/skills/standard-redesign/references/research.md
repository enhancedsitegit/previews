# Research: what this business's customers weigh

The goal is a ranked **decision table**: the questions a customer of *this* business asks before choosing, the evidence for each, and where the site answers it. The table decides what the home page says and in what order. Without it you fall back on the last site you made, which is how sites start to look alike.

## Contents

1. The buying situation
2. Starting hunches by kind of business
3. Mine the reviews
4. Published evidence you can cite
5. The decision table
6. The ways to act
7. From the table to the home page

## 1. The buying situation

Answer each in a line. The answers change what the site must do.

| Question | Why it matters |
|---|---|
| How urgent is it? (now / this week / planned) | Urgent: phone first, availability up top. Planned: proof of quality, process, a quote or booking path. |
| Where does the service happen? (their home / your premises / remote) | Their home: who is coming, respect for the house. Your premises: location, parking, hours, what the place looks like. |
| One-off or ongoing? | Ongoing (dentist, mechanic, groomer): the people, how repeat booking works. One-off: proof this job will go right. |
| Are prices visible in this trade? | Where people expect prices (salons, cleaning), hiding them gets you ruled out. Where jobs are quoted, explain how pricing works. |
| What's the risk if it goes wrong? Licensed? | High risk (gas, electrical, roofing, health, legal): credentials near the top, checkable. |
| How does the customer feel arriving? | Stressed, embarrassed, in pain, excited: the tone and the first sentence follow. |
| Who decides? | Family, pets, kids or a landlord change which details matter. |
| How do people compare? | Called around, read reviews, looked at photos of work: the site should win at the comparison they actually make. |

## 2. Starting hunches by kind of business

Hunches to check against this business's reviews. If the reviews disagree, the reviews win.

| Kind of business | Customers often weigh | Usual first action |
|---|---|---|
| Emergency home trade (plumber, locksmith, HVAC repair) | Answers fast, available now, who's coming, licensed, fair price | Call |
| Planned home project (roofer, remodeler, painter, landscaper) | Photos of work like mine, process and timeline, written estimate, warranty, clean-up | Request an estimate |
| Health (dentist, physio, vet) | Gentle and explains things, the clinicians, new patients welcome, payment, location and parking | Book or call |
| Auto repair | Honest, explains the problem, fair against the dealer, turnaround, warranty, hours and location | Call, book, directions |
| Personal care (salon, barber, spa) | The look of the results, the individual stylist, a price list, online booking, the feel of the place | Book |
| Professional service (lawyer, accountant) | Experience with my problem, responsiveness, how fees work, a person to talk to | Call or consultation |
| Food and retail | What's available, hours today, where it is, photos of the actual product | Directions, order, call |

## 3. Mine the reviews

The business's own reviews are the best evidence you have: real customers saying why they chose it.

1. **Read 15 to 20 reviews start to finish before counting anything.** Note the themes in their words: speed, explained everything, price, gentle, on time, a named person.
2. **Count the themes** across all of them (as many as `gather.md` step 2 gives). Count every review you could read, testimonials on their own site included, and say in DESIGN.md how many came from each source. With fewer than about 30 complete ones (a copy cut short counts toward the themes, not toward this), the counts guide the order and the quotes but don't go on the site as numbers.
   ```bash
   python3 scripts/review_tally.py reviews.json \
     --themes "fast:same day|quick|right away;price:fair|price|reasonable|affordable" \
     --names --exclude "<words in the business name>" --phrases --dump hits.txt
   ```
   It prints the date range, the rating spread, each theme's count with sample sentences and first and last dates, recurring names (likely staff) and repeated phrases. Theme words match at the start of a word (`car` also counts "care"); end one with `\b` to match it whole. `--help` lists the options. Write each theme as the phrases customers use for that one meaning ("explained everything", "walked me through", "showed me"), not single common words: if adding one word doubles a count, it is catching other meanings.
3. **Check every count before you print it.** It counts words: "understand" catches "they understand my dog" as well as "explained so I could understand". Skim each theme in `hits.txt` and drop wrong meanings. A theme found only in one stretch of time belongs to that time. Write the count you checked, or "at least".
4. **Pick quotes.** For each strong review, mark its single strongest sentence. Prefer quotes that answer a question in your table, spread across services and years, recent first.
5. **Read the lower ratings.** They show what customers fear; answer that fear honestly where you can (how pricing works, what happens after you call).
6. **Note comparisons and backstories** ("called five places", "after the dealer quoted double"): they tell you who arrives and what they compare against.

Customers misspell staff names; count the spellings together. Putting a review under a person is your inference: do it only when it fits their role, and note it in DESIGN.md. Old reviews can name people who have left: check the business's current pages before quoting one that names someone.

**Reviews that aren't Google's, or are all old.** Name the source plainly where reviews appear ("post-visit surveys", "on Yelp"), with the count and date range, and link it. State a figure you can check from the data ("412 of 430 gave five stars"), never a Google-style average you computed. If the newest review is years old, show the years and never call them recent; "collect current Google reviews" goes first in Facts to confirm.

**A rating with a count is not "no reviews".** If you could read the rating and count but not the text, the rating is the proof (number, stars, count, source, link). With no reviews at all, never invent "representative" testimonials or imply a rating. Lead with the trust evidence the business does have: photos of the work and the place, years in business and continuity (only if stated), credentials with numbers and a public lookup, the owner's own words (attributed, never presented as testimonials), press with outlet and year, and an up-front process. Put each such quote beside the thing it backs up, without stars or a "What people say" heading.

## 4. Published evidence you can cite

Read in full and checked in December 2026. Cite them by name; don't stretch them past what they say.

- **BrightLocal, Local Consumer Review Survey 2026** (21 Oct 2026; 1,002 US adults): 92% of consumers care about star ratings; 68% only use businesses rated 4 stars or higher; 44% care that reviews were posted in the last month; after reading positive reviews, 54% go on to visit the business's website; 89% expect businesses to respond to reviews, and 42% are unlikely to use a business that never responds. So the website is where people confirm what the reviews told them: show the rating early, keep quotes recent and dated.
- **Nielsen Norman Group, "Trustworthy Design"** (service-site studies): credibility comes from design quality, up-front disclosure (prices or how pricing works, contact details, what happens next), comprehensive and current content, and connection to the rest of the web, such as reviews. One participant ruled out a cleaning company in 35 seconds because it didn't state its rate. For services that come into the home, people want to know who will come.
- **Nielsen Norman Group, "Photos as Web Content"** (eye-tracking): people ignore decorative stock photos and study real photos of real people and real work.

Use other research only if you read the original, and record the publisher, date and sample. Never make up a statistic; the reviews are usually enough.

## 5. The decision table

One row per customer question:

| Customer question | Evidence (counts or sources) | The site's answer | Where |
|---|---|---|---|
| "Will it hurt, will they judge me?" | "gentle" in 31 of 80 reviews; "never felt judged" in 9 | Gentleness quotes beside the dentist's portrait; her own words | Home, second section; About |

Rank the rows by how much each decides the choice (a deal-breaker beats a nice-to-have), how often customers raise it (the counts), and how distinctive this business's answer is (what only they can say beats what every competitor says). The top one or two rows shape the first screen: the headline, the proof, the photo.

## 6. The ways to act

- **List every channel the business really supports** and rank them for this situation: urgent, call first; planned, quote or book; appointment-based, book; customers come to them, directions and hours.
- **Decide whether getting there is part of the action.**
  - **Customers come to the business** (clinic, shop, salon, garage, showroom). A visitor who decides to go must open the place in Google Maps in one tap from anywhere on the site; if they have to search the name in Maps themselves, a competitor or a paid ad can come up first. So: the facts strip right under the first screen shows the street and town with a Directions link; the phone action bar carries Directions beside the main action; the menu shows the address and Directions; the location section has the address, Directions, a lazy-loaded map and parking or the entrance if known (`design.md` §11).
  - **The business comes to the customer** (plumber, cleaner, mobile groomer): the towns served, in words. The address lives in the footer and the structured data. No map of a shop.
  - **Both:** follow what the reviews and facts show most customers do.
- **An online booking or quote system they already use** (a booking app, a scheduler) is the path: link to it. A plain hosted form for booking (JotForm, Google Forms) is not such a system: build the request form, and ask in Facts to confirm where requests should go. A working hosted form for something else (a refill, records or a quote request) stays, linked. Without a stable link to the system, build the form. A link with the business's own account or shop ID in it is stable; one carrying a code that changes per visit (a long random token, `session=`) isn't, so use the stable form where both exist. List the choice in Facts to confirm.
- **Every service leads to the action** with that service already chosen where the system allows it.
- **Urgent cases are steered to the fastest channel.** Forms ask only for what the business needs to reply, and in a preview never claim anything was sent.

## 7. From the table to the home page

- The home page's order follows the rank. A section with no row behind it isn't built.
- The actions sit where a reader has just had a question answered.
- Expect the order to differ between businesses: for a dentist the people may come second, for a roofer the finished roofs and the estimate process, for a locksmith the phone and the area covered. If your order matches the last site you made, go back to the table.
