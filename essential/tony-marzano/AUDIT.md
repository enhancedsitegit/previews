# Tony Marzano Plumbing & Heating: audit of the current site

- **Site:** tonymarzanoplumbingandheating.com, built on WordPress with Elementor.
- **Measured:** 15 Dec 2026, in Playwright with iPhone 13 emulation (390 × 664 viewport, so one "phone screen" is 664px) and on a 1440 × 900 desktop.

**The business is excellent; the website undersells it.**

The business has:

- 4.9 stars from 795 Google reviews;
- 48 years as a family-owned business;
- a crew that customers name in their reviews;
- a phone that is answered 24/7.

The current site is clean and competent. But it leads with a stock faucet photo and a quote form. It puts every reason to trust the company in paragraphs and at the bottom of the page.

## What a customer is deciding

1. **Can I trust these people in my home?**
   - BrightLocal's Local Consumer Review Survey 2026 (Oct 2026, 1,002 US adults) found:
     - 92% of consumers care about star ratings;
     - 68% only use businesses rated 4 stars or higher;
     - 44% care that reviews were posted in the last month;
     - after reading positive reviews, 54% go on to visit the business's website.
   - So the site is where they confirm what the reviews told them.
   - Nielsen Norman Group's study of service sites names four things behind credibility:
     - design quality;
     - up-front disclosure (prices, contact details, what happens next);
     - comprehensive, current content, including photos of who will do the work;
     - connection to the rest of the web (reviews and so on).
2. **How do I get them here, now?**
   - Phone is still the main channel for home services.
   - Texting is growing fast as a first contact (see "Sources" for the caveats).
   - The quickest action has to be one tap away at every point on the page.

## Findings, worst first

### Must fix: costing calls today

| # | Where | What's wrong | Measured |
|---|---|---|---|
| 1 | Whole page | **The 4.9 rating is buried.** On a phone it first appears inside a paragraph 2,236px down, about 3.4 screens. The review widget is lower still. | First "4.9" at y = 2,236 |
| 2 | Whole page | **Three different review counts:** "709", "720+" and "700+". The live figure is 795. Inconsistent numbers read as careless or out of date. | Home and service pages |
| 3 | Phone, after the hero | **No way to call once you scroll.** The header doesn't stick and there's no call bar. At scroll positions 1,500, 4,000 and 8,000px no phone link is on screen. | 0 visible tel links |
| 4 | Whole page | **"24/7" first appears near the very bottom.** It is the most useful fact for someone with a leak or no heat. | First "24/7" at y = 11,850, about 18 screens |
| 5 | First scroll | **A six-field quote form** (first name, last name, address, phone, email, message) is the first thing after the hero. It gives no idea of when someone will respond. A person with water on the floor needs the phone, not a form. | Form at y = 794 |
| 6 | Coupons | **The coupons are 12.6 screens down and they contradict each other.** The text says $30 off a service call, $50 off a water heater and $250 off a boiler. The coupon cards say $25, $50 and $100. | y = 8,373 |

### Should fix: makes the business look like everyone else

| # | Where | What's wrong |
|---|---|---|
| 7 | Hero | A stock-style faucet photo behind a red triangle overlay. NN/g eye-tracking shows people ignore decorative stock images and study real photos of real work and people. The company has dozens of excellent install photos; none are in the hero. |
| 8 | Whole site | **No people.** No photo or name of Tony or the crew, yet customers name Ray in 19 of the latest 100 reviews, Ed in 9, Jeff in 8, Nick in 4 and Taurean in 3. NN/g: when you invite a stranger into your home, you want to know who is coming. |
| 9 | Services | A 12-card grid of equally weighted services fills a full phone screen per pair. It is the biggest block on the page and leads to no action. |
| 10 | Trust points | "Family owned since 1978", "licensed, insured", "PHCC member" and "available 24/7" sit in four cards at the very bottom of the page. |
| 11 | Licenses | The license numbers appear only in the footer. There is no way to check them. |
| 12 | Reviews | The widget cuts each review to three lines with "Read more", inside small cards. The strongest lines are hidden. |
| 13 | Gallery page | Photos with no captions or text, so a visitor can't tell what was done. |

### Nice to have

- **Performance:** the home page loads about 3.5 MB in 70 requests, even with tracking scripts blocked in our test.
  - It loads three Google Font families: Kanit, Plus Jakarta Sans and Roboto Condensed, each requested in every weight.
  - It also loads a third-party review widget.
- **No online booking and no text option.** Reviewers mention getting texts when the plumber is on the way, so the business already texts customers.
- **The owner has replied to 13 of the latest 100 Google reviews.** BrightLocal 2026: 89% of consumers expect a business to respond, and 42% say they're unlikely to use one that never replies. This is off-site but cheap to fix.

## What the redesign does about each

| Finding | Change in `index.html` | Result (phone) |
|---|---|---|
| 1, 2 | Rating pill above the headline. The reviews band reads "4.9" and "795 Google reviews" and uses one number everywhere. | Rating at y = 134, in the first screen |
| 3 | Sticky Call / Book / Text bar once the hero buttons scroll away. It hides over the booking panel, the closing call band and the footer. | A call button is always one tap away |
| 4 | "Open 24/7, holidays included" in the hero text, the header and the closing band. | First "24/7" at y = 339 |
| 5 | The form is replaced by a three-step "Book a visit" panel. Picking "No heat", "Leak" or "As soon as possible" shows a "calling is fastest" box with the number. | Urgent cases are steered to the phone |
| 6 | One set of coupons, shown in a top strip and its own section. | "$25 off" visible at y = 0 |
| 7 | Hero photo is their own copper boiler install, captioned, with a real Google review over it. | |
| 8 | "Customers remember our names": Tony plus five crew members and the office, each with a real review line and how many recent reviews name them. | |
| 9 | Services become two compact lists (Heating, Plumbing). Each row opens booking with that service filled in. | |
| 10, 11 | A credentials rail under the hero, plus a license card with a link to Connecticut's license lookup. | Licensed at y = 1,425 |
| 12 | Review cards show the full excerpt with the strongest line in bold, a date, the job, and a link to the original on Google. Topic filters: Fast help, Heat & boilers, Water heaters, Fair prices. | |
| 13 | Six captioned job photos. | |
| Performance | Two self-hosted variable fonts (about 70 KB), WebP photos sized to their slot, lazy-loaded below the fold, no widget scripts. | First load about 390 KB in 5 requests |

## Sources

- **BrightLocal, Local Consumer Review Survey 2026** (published 21 Oct 2026; 1,002 US adults). Read in full at brightlocal.com/research/local-consumer-review-survey.
- **Nielsen Norman Group, "Trustworthy Design"** (the four credibility factors, and up-front disclosure on service sites) and **"Photos as Web Content"** (eye-tracking on real versus stock photos). Read in full at nngroup.com.
- **Modernize 2026 homeowner survey:** 51% prefer text for first contact with a contractor, up from 29%. **Tinuiti home-services study:** 58% prefer to schedule by phone.
  - We saw both only as quoted in search results and could not open the originals. Treat them as directional; we won't quote them to an owner as exact figures without checking.
- **Review counts and quotes:** the business's own Google review feed (100 most recent reviews, 30 Apr to 12 Dec 2026) and the live total of 4.9 from 795.
