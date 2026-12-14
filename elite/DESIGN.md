# Elite Heating & Air: design direction

**Tier:** mid-market leaning premium. Warm, bright, quick, and run by women.
**Idea:** *a comfort concierge.* It feels like a calm, well-made app: you say what's wrong, someone you can name takes care of it. Confident blocks of colour and crisp illustration. No dashboard look, no coupon clip-art.

## Reference patterns (top-rated residential HVAC and home-service brands; patterns only, not specific sites I have viewed)
1. A seasonal hero: cooling in summer and heating in winter, chosen by date, with the urgent problem first.
2. Offers designed as objects (a refined ticket or card), with the fine print one tap away.
3. A human brand line: the company's own promise and people, named and visible.

## Fixed brand
Blue `#0b63c5` for actions and colour blocks, navy `#0d1b2e` for text and dark blocks, page `#f5f8fc`, white. Green `#3f8f1f` is used only for "open". Red Hat Display and Red Hat Text. 18px radius on cards, pills on buttons. Warmth comes from big blue and navy blocks, white space and illustration, not from a new colour.

## Type scale (desktop / phone)
Display 68/40 Display 700, tracking −2% · H2 46/30 Display 700 · H3 24/20 Display 600 · Lead 21/18 Text 400 · Body 18/17 Text 400, line height 1.55 · Label 14 Text 600, sentence case · Price numerals 72/52 Display 800, tabular.

## Spacing and layout
8px base. Sections 104px desktop, 72px phone. Container 1200px. Cards 18px radius with one soft shadow `0 10px 30px rgba(13,27,46,.08)`.

## Architecture (different from JTB and FC)
1. **Seasonal hero block** with three states from one date function (Los Angeles time): cooling May–Sep (blue), heating Nov–Feb (navy), and tune-up season Mar–Apr and Oct (deep blue). The heating art has a warm glow. The H1 names the season's problem ("AC not keeping up?" / "No heat tonight?"), with Call and "Book a visit". On the right is a custom line illustration of the season's system (condenser or furnace) in white on blue. It replaces the van.
2. **Concierge strip:** "Women-owned · Elk Grove · 26+ years · Comfort Concierge™", with the open-now status once (header only, never repeated on page H1s).
3. **Problem launcher:** six problem rows that open the booking sheet at step 2 (owner favourite flow).
4. **Offer ticket** (the signature, below).
5. Technicians: a row of review chips (all visible on desktop; horizontal scroll with a peek on phones) (initial, name, role, a one-line quote). Different from JTB's pull quote and FC's job ticket.
6. **Visit timeline:** a horizontal track with a moving dot (Call → Tech arrives → Upfront price → You choose), drawn as a line with icons, not big numerals.
7. The financing band (owner favourite $151.68/month), composed as two columns with the number, the terms and the button aligned together.
8. Towns: a one-line areas row on the home page linking to the /areas/ page (kept), and a searchable chip list inside the booking sheet. Footer: navy, quiet links.

**Service pages:** a blue header block, then two columns: content cards on the left and a **sticky concierge card** on the right (status, Call, "Book a visit", and the season's offer).

## Signature component: Offer ticket
A white card with a perforated notch (CSS radial masks), the amount at price-numeral size, one line of terms, "Book with this offer", and a "Details" disclosure for the fine print. Used for every special on the site.

## Motion: quick and springy
220ms. The overshoot curve `cubic-bezier(.2,.9,.3,1.15)` is used only on small objects (problem buttons, the offer ticket, tech chips). Large blocks and text use a plain ease-out. Cards lift 2px on hover. The hero staggers in 60ms apart with 12px rises. The illustration's fan turns once (900ms) on load and never loops. The sheet slides 250ms with a backdrop fade. Route crossfade is 150ms. The rating counts up once. Everything is turned off under reduced motion.

## Badges
BBB and GreenSky financing are set as text badges (an outline pill with a small mark). Logo files are on the owner list.

## Open question
A warm neutral page band (#fbf6ef) behind the women-owned section, recommended by the reviewer. Waiting on saoud.
