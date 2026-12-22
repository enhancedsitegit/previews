# Worked example: the reasoning on one business

**Business:** Tony Marzano Plumbing & Heating, Hartford CT, a plumber.

This file shows **how the evidence turned into decisions**. It is not a layout to reuse. The sections, palette, type and signature below belong to a 24/7 emergency trade in winter, whose 795 reviews name its crew. A dentist, a tailor or a garage will get a different page, because its customers ask different questions.

Don't open this project's HTML or CSS for layout or styling ideas. Read this, then go back to your own evidence.

## 1. The situation (step 2's questions, answered)

| Question | Answer for this business |
|---|---|
| How urgent is it? | Often an emergency: no heat in December, or water on the floor. |
| Where does the service happen? | In the customer's home, often their basement. |
| One-off or ongoing? | Mostly one-off, with some yearly maintenance. |
| Are prices visible? | Partly: published coupons and financing, but no price list. |
| Risk and regulation? | Licensed trade (state P-1 and S-3 licences). A bad job is expensive. |
| How does the customer feel? | Stressed, and wary of being overcharged by a stranger in their home. |

## 2. What the reviews said

From the 100 most recent Google reviews, tallied by theme and by name:

- Customers **named the crew** unprompted: Ray 19, Ed 9, Jeff 8, Nick 4, Taurean 3.
- They praised **someone answering the phone**: "I called, they answered the phone, which shouldn't be amazing but it is."
- They compared the business against "called around to many companies", and against an old plumber who had retired.
- Common themes: fast help, heat and boilers, water heaters, fair prices.

## 3. The decision table, ranked

| Customer question | Evidence | Page answer | Where |
|---|---|---|---|
| Are they any good? | 4.9 from 795 reviews; BrightLocal says 68% only use 4★+ | Rating and count above the headline | First phone screen |
| Will someone pick up now? | 24/7 promise; reviewers mention it unprompted | "A real person answers, 24/7" next to the Call button | First phone screen |
| Who is coming into my home? | Reviews name crew members; NN/g "who will come" | Named crew, each with a review line and a mention count | Signature section |
| What happens after I call? | NN/g up-front disclosure | Five real steps, each backed by a customer's sentence | Middle |
| What will it cost? | Coupons were buried 12 screens down and contradicted each other | One set of coupons, plus financing | Early |
| Have they done jobs like mine? | They have many good install photos; NN/g: real photos get studied | Captioned job photos | Lower |
| Are they legit? | Licences sat in the footer | A licence card with a link to the state lookup | Lower |

The top two rows went into the first phone screen. The rest set the order of the page.

## What its first phone screen looked like

Use this for the sameness test. It's described here so that you don't reproduce it.

At 390×664, from top to bottom:

1. A dark header holding the logo, a menu button and a call icon.
2. A small rating pill above the headline: "★ 4.9 from 795 Google reviews".
3. A slab-serif headline, "Hartford's family plumber, since 1978."
4. A one-line subline about a real person answering 24/7.
5. A full-width red "Call (860) 467-1891" button.
6. Book and Text buttons side by side.
7. The top of a boiler photo.

The proof here was a number, the rating, so it went *above* the headline. A business whose proof is visual should show the work instead of copying the pill.

## 4. Contact decisions

- **Urgent trade, so a call comes first:** a full-width Call button with the number written on it. Book and Text sit side by side underneath.
- **On phones**, a sticky Call / Book / Text bar appears only after the hero buttons have scrolled away.
- **Booking** is a three-step panel: what's wrong → when → where and who.
  - If someone picks "No heat" or "Leak", or chooses "As soon as possible", a callout appears: "Fastest is a call."
  - Every service row opens the panel with that service already picked.

## 5. Look decisions, from the brand

- **Colour** comes from their logo: a deep green and a red. The red is used only on call buttons, so red comes to mean "call". Plenty of white stops red and green from reading as Christmas.
- **Type:** a slab-serif display face echoing their old-school trade wordmark, and a reviewer called Tony "old-school". A clean grotesque for everything else, chosen for its clear phone-number figures.
- **Hero photo:** their own boiler install, not stock.
- **Signature: "Customers remember our names."** It came straight from the name tally, which was this business's most distinctive trust evidence. Everything else stays quiet.

## 6. Rejected as generic (before building)

- **Cream background, serif headline, terracotta accent.** That's the stock AI look, and the brand already had its own colours.
- **Three identical service cards with icons.** That was the old site's twelve-card grid again. Replaced with rows, each of which opens booking.
- **A big-number stats row** ("48 years · 795 reviews · 24/7"). Each number went where it means something instead.
- **Eyebrow labels, all-caps labels, arrow glyphs on buttons, count-up numbers.** All cut.

## 7. Measured result

- **First load:** the old site was about 3.5 MB in 70 requests; the new page is about 390 KB in 5 requests.
- **Rating:** on a phone it was first seen 2,236px down; now it is at 134px, in the first screen.
- **"24/7":** first seen at 11,850px; now at 339px.
- **Calling while scrolling:** the old site had no tel link visible at 1,500, 4,000 or 8,000px. Now a call button is always one tap away.

## What not to copy from this example

- **The section list and order.** They came from this decision table, and yours will differ.
- **The colours, the fonts and the slab-serif idea.**
- **A crew section.** Only build one if your reviews name people. If they don't, find what your reviews do single out.
- **A 24/7 line or a call-first layout.** These apply only if your business is urgent and really answers 24/7.
- **Coupons.** Only if they publish offers.
- **The three-step booking panel.** A walk-in shop may need directions and hours instead. A studio may need an enquiry with a photo upload.
- **The headline wording.** It said "Hartford's family plumber, since 1978". Don't reuse that line for someone else. The shape (what, where, since when) is fine when the words are theirs.
- **The small line above the headline.** It held the rating because the rating was the top answer. Don't add a small proof line above your headline by default. Put your top answer where it reads best for your evidence: as a photo, inside the headline itself, or as a verifiable credential.
- **"Call first, then a pair of secondary buttons, then a photo".** That order fit an emergency. A considered or visual purchase may want the work first.
