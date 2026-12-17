# Tony Marzano Plumbing & Heating: redesign plan

A real Hartford, CT business. Family-owned since 1978. **4.9 stars from 795 Google reviews** (live widget data, 15 Dec 2026).

This is the first demo we send out, so every claim on the page comes from their own site or their own Google reviews. Anything we could not confirm is listed in `OWNER-QUESTIONS.md`.

## The job of the page

Someone has a cold house or a leak. They land here from Google with two questions:

1. **Can I trust these people in my home?**
2. **How do I get them here?**

The page should answer the first question before they scroll. It should then make the second a single tap from wherever they are on the page.

## Who's reading

- Homeowners in Greater Hartford, often in older homes with boilers and radiators.
- Right now (December), heating failures are the urgent case.
- Many are on a phone and some are stressed.
- The reviews describe them: people who have "called around to many companies", people whose old plumber retired after 30 years, and new buyers of a 96-year-old house.

## What we lead with, and why (sources in AUDIT.md)

| Lead with | Because |
|---|---|
| The 4.9 rating and 795-review count, in the first screen | BrightLocal 2026: 92% of consumers care about star rating and 68% only use 4+ star businesses. The old site buries the number in paragraphs and gives three different counts. |
| "A real person answers, 24/7, holidays included" | This is the business's own promise, and its reviewers bring it up unprompted, e.g. "I called, they answered the phone, which shouldn't be amazing but it is". |
| The people, by name | NN/g: when you invite a stranger into your home, you want to know who is coming. Customers name Ray in 19 of the 100 latest reviews, Ed in 9, Jeff in 8, Nick in 4 and Taurean in 3. |
| What happens after you call | NN/g says up-front disclosure builds trust. Each step is backed by a customer's own sentence. |
| Coupons and financing, before the fold on desktop and early on phone | NN/g: sites that hide prices get ruled out. The old site has them at about 70% of the way down. |
| Real job photos with captions | NN/g eye-tracking: people study real photos and ignore decorative stock. The old hero is a stock faucet. |

## Tokens

### Colour (from their logo and site)

| Name | Hex | Use |
|---|---|---|
| Marzano green | `#0C3B38` | The one dominant band (reviews), footer, headings on light backgrounds |
| Green 700 | `#0F5A52` | Links, icons, focus ring on light backgrounds |
| Marzano red | `#8B1E2E` | Call buttons and nothing else that competes. Hover `#731725` |
| Paper | `#FFFFFF` | Base |
| Mist | `#EDF2F0` | Alternate sections, cards on white |
| Ink | `#16211F` | Body text |
| Muted | `#4A5856` | Secondary text (7.4:1 on white) |
| Star | `#F2A900` | Rating stars only |
| Signal | `#13A37F` | "Open now" dot (their site's teal) |

Red is kept for actions only, so the eye learns that red means "call". The brand's red-and-green pairing can drift toward Christmas; plenty of white and a dark green that is close to black keep it from doing so.

### Type

- **Besley** (Clarendon revival; 600–800) for headings. It is the same family of letterforms as their wordmark: bold and bracketed, old-school American trade signage. Monica V.'s review says Tony "is old-school"; the type should agree.
- **Hanken Grotesk** (400–700) for body, buttons and UI. It is clean and has good figures for phone numbers.
- Both are self-hosted variable woff2 files, about 70 KB in total.
- Scale (desktop / phone): 60/40 hero, 44/32 h2, 24/21 h3, 18/17 body, 15 small.
- Measure is at most 62ch. Body line-height is 1.6; headings sit at 1.05–1.15 with slight negative tracking.
- Use `text-wrap: balance` on headings and `pretty` on paragraphs.

### Shape and depth

- Radius scale: 6 for inputs, 10 for buttons, 14 for cards, 22 for the hero photo. Pills only for the rating badge, the photo caption and the review filters.
- Shadow is tinted green and comes in two layers: `0 1px 2px rgb(12 59 56 / .06), 0 12px 32px -12px rgb(12 59 56 / .22)`. It goes only on things that float: the hero review card, the dialog and the sticky bar.
- Hairlines are `#D4DEDB`.

### Motion

- Durations: 150 / 200 / 300 ms.
- Easing: `cubic-bezier(.16,1,.3,1)` in, `cubic-bezier(.7,0,.84,0)` out.
- Only transform and opacity animate.
- There is one orchestrated moment: on load, the hero photo settles and the review card rises 12px, 150 ms after it.
- Everything else moves only in answer to the visitor: the booking panel, review filters, the sticky bar and the FAQ.
- Reduced motion turns all of it off.

## Layout

```
DESKTOP 1440 (content 1200)
┌──────────────────────────────────────────────────────────────┐
│ $25 off any service call. See coupons and financing          │  offer strip
│ [logo]   Reviews Team Services Coupons About  [Book] [Call]   │  sticky, 76px
├──────────────────────────────────────────────────────────────┤
│ ★ 4.9 · 795 Google reviews      │  ┌──────────────────────┐   │
│ Hartford's family plumber,      │  │  copper boiler photo  │   │
│ since 1978.                     │  │                       │   │
│ sub (real person, 24/7)         │ ┌┴──────────┐            │   │
│ [Call (860) 467-1891] [Book]    │ │ Amy O. ★★★│  caption   │   │
│ text a photo · licenses         │ └───────────┘────────────┘   │
├──────────────────────────────────────────────────────────────┤
│ Google 4.9 │ Facebook 5.0 │ BBB A+ │ PHCC │ CT P-1 · S-3      │  credentials rail
├══════════════════════════════════════════════════════════════┤
│ DARK GREEN: "795 reviews…"  [filters]  3×2 real review cards  │  ← dominant band
├──────────────────────────────────────────────────────────────┤
│ "Customers remember our names"  Tony (feature) + 5 + office   │
├──────────────────────────────────────────────────────────────┤
│ What happens when you call: 5 numbered steps + quote each     │  (a real sequence)
├──────────────────────────────────────────────────────────────┤
│ Heating │ Plumbing: photo + service rows (each opens Book)     │
├──────────────────────────────────────────────────────────────┤
│ Coupons ×3 (ticket cut) + senior discount + financing         │
├──────────────────────────────────────────────────────────────┤
│ Our work: 6 captioned photos                                  │
├──────────────────────────────────────────────────────────────┤
│ Since 1978 story │ licence card │ towns + office + directions │
├──────────────────────────────────────────────────────────────┤
│ FAQ (4) │ closing call band (dark) │ footer                   │
└──────────────────────────────────────────────────────────────┘
```

### Phone (390)

- Order: rating, headline, subline, a full-width red Call button, then Book and Text side by side, then the photo with the review card under it, not over it.
- Review cards become a horizontal snap row with the next card peeking in.
- A sticky bottom bar (Call / Book / Text) appears once the hero buttons have scrolled away. It hides while the booking panel is open and over the closing call band.

Text is left-aligned throughout. The only centred element is the closing band's phone number.

## Signature (where the boldness goes)

**"Customers remember our names."** Each person gets a Besley monogram seal, a count of how many recent reviews name them, and a line from one of those reviews. It turns 795 anonymous stars into people you'd let into your basement.

Everything around it stays quiet.

## Booking panel

- A slide-over, 460px wide on desktop and full screen on phone. It has a focus trap, closes on Esc, and returns focus to the button that opened it.
- It takes three short steps:
  1. **What's going on?** Choose one of six options.
  2. **When?** As soon as possible, within a few days, or flexible; plus morning or afternoon.
  3. **Where and who?** Name, phone, street and town, and an optional note.
- If someone picks "No heat" or "Leak", or chooses "As soon as possible", a callout appears: *"Fastest is a call: (860) 467-1891. A real person answers 24/7."* That moves the urgent cases to the channel that actually helps them.
- Every service row opens the panel with step 1 already answered.
- Errors are checked when a field loses focus and clear as soon as the input is fixed. The success state repeats the phone number they gave.
- The demo has no backend. `LAUNCH.md` covers wiring it up.

## Review against generic defaults (what I changed before building)

- **First idea:** a cream background with a serif headline and terracotta accent. **Rejected.** That is the stock AI look, and the brand already has its own red and green.
- **First idea:** three identical service cards with icons. **Rejected.** That is the old site's 12-card grid again. I used two columns (Heating and Plumbing) of plain rows instead, each row being a way to book.
- **First idea:** a stats row ("48 years · 795 reviews · 24/7") as big numbers. **Rejected** as a default treatment. The numbers live where they mean something: the rating beside the headline, the years in the headline, and 24/7 beside the phone number.
- **No eyebrow labels, no ALL-CAPS labels, no arrow glyphs on buttons, no count-up numbers.**
- **First idea:** monogram circles as placeholders for team photos. **Kept**, but drawn as a finished seal (Besley initial and a hairline ring). Real photos are the first thing the owner is asked for.
