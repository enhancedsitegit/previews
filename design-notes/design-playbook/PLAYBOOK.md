# Design playbook: the skills, merged into one way of working

Sources: frontend-design, website-design (landing-page, web-review, web-design-system),
vectorlab-ux-skills (motion, transitions, reduced-motion, anti-slop, typography, spacing,
keyboard, forms, verbs), design (design-critique, accessibility-review, ux-copy), and the
artifacts design guide. Where two skills disagree, the resolution is written down below.

## 0. Direction (Dec 2026, after the Bellwick demo was rejected): trust first, then the call

Small local businesses sell trust. A visitor arrives asking two things: **"Can I trust these
people?"** and then **"How do I reach them right now?"** Every makeover is built and
pitched on those two questions. Creativity is welcome only where it serves them. The craft
goes into the fundamentals: type, photos, components and states. It does not go into a
showpiece.

1. **Always a real business, always before and after.** Measure the current site on a
   phone. Find the y position of the rating, "24/7", licenses, coupons and the first call
   button. Check whether a call button stays visible while scrolling. Measure page weight.
   These numbers are the pitch.
2. **First phone screen:**
   - the real rating and review count;
   - who they are and since when;
   - the strongest true promise (for example "a real person answers 24/7");
   - Call, plus one second action (Book or Text);
   - the offer, if there is one.
3. **Their customers' words do the selling.** Pull the latest 100 reviews. Count the
   themes and the staff names. Quote reviews word for word, with name, job, date and a
   link to the original.
4. **People.** Show the crew by name, with a review line each. Ask for photos; until they
   arrive, use finished monogram seals, never placeholders.
5. **Say what happens after they call**, step by step, each step backed by a review.
6. **One tap to act everywhere.** A sticky phone bar, booking that steers emergencies to
   the phone, and every service row opening booking already filled in.
7. **Make credentials checkable**: licenses near the top, with a link to the state lookup.
8. **One version of every fact.** Contradictions (review counts, coupon values) are
   findings in the audit. Unconfirmed facts go to OWNER-QUESTIONS.md, not onto the page.
9. **Deliverables:** DESIGN.md, AUDIT.md (sourced), OWNER-QUESTIONS.md, LAUNCH.md, the
   page, and a pitch page showing before and after, the measured change and the reason
   for each change. Reference: `essential-site-previews/tony-marzano/`.

## 1. The bar for a makeover

Our clients' sites are already clean. Clean is the floor, not the product. A makeover has
to change what a visitor does, so it adds three things a clean template does not have:

1. **One picture from the trade that sells the service.** For most local services this
   is real photos of their own work and people, not an illustration. A working demo or
   configurator only where it helps someone decide. It is drawn from the trade's own
   world (its materials, its light, its tools).
2. **An offer a visitor can take in under 30 seconds**, on the page, with no dead ends:
   a specific low-risk first step (free night demo, same-day diagnosis, fixed-price
   quote), a phone number that is always visible, and a short form with real states.
3. **Interaction polish people feel**: everything they touch answers in 100 to 300 ms,
   menus and panels enter and leave, nothing jumps.

If the owner can't point at the page and say "that will get us calls", it isn't done.

## 2. Plan before pixels (frontend-design, web-design-system)

- Write DESIGN.md first: 4 to 6 named hex colours, two typefaces with roles, an ASCII
  wireframe of the first screen, 3 principles, the one signature element.
- Review the plan against section 7 and change anything that is a default, not a choice.
  Say what changed and why.
- Write copy from the visitor's side before layout: what they get, what happens next,
  what it costs them (time, money, risk).

## 3. Spend boldness in one place

- One signature element per site. Everything around it is quiet: flat colour fields,
  generous spacing, one type family pair.
- One orchestrated motion moment (page load or one reveal), tied to the subject: lights
  switching on, a ring drawing, a before/after wiping. Not fade-up on every section.
- Before shipping, remove one accessory.

## 4. Conversion core (landing-page, verbs, forms)

- Hero says what it is, for whom, and the first step. One main action, repeated in the
  header, after the proof, at the end, and in a sticky bar on phones.
- CTAs say what happens: "Book a free night demo", never "Submit" or "Learn more".
- Forms: visible labels, 16px inputs, 44px targets, validate on blur, clear on input,
  errors that say how to fix, a success state that says exactly what happens next.
  If nothing is sent (a demo), say so; never claim a message was sent.
- Remove guesswork: show times, steps, what's included, what it costs or how pricing works.

## 5. Motion system (motion, transitions, reduced-motion)

| Token | Use |
|---|---|
| 100 ms | press feedback, colour on hover |
| 150 ms | exits, small state changes, chip toggles |
| 200 ms | menus, panels, popovers, content swaps |
| 300 ms | larger surfaces entering, lights turning on |
| ease-out `cubic-bezier(.16,1,.3,1)` | everything entering |
| ease-in `cubic-bezier(.7,0,.84,0)` | everything leaving |

- Animate transform and opacity only. Never width, height, padding, margin or top on chrome.
  Never animate elements with filters or blend modes (they stall phones).
- Every surface that opens also closes with motion: exit is faster than enter.
- Esc closes overlays at once; focus moves into the overlay and back to the trigger.
- Stagger at most 30 ms per item and about 200 ms in total; none on filter updates.
- Reserve space: overlays are fixed, swapped panels keep their height. Zero layout jump.
- **Resolution:** chrome follows the token table strictly. The single signature moment
  may run longer (up to about 2 s in total) because it is content, not chrome, and it only
  plays once. No bounce, elastic or infinite decorative loops anywhere.
- prefers-reduced-motion: the end state appears at once, no transitions over 100 ms.

## 6. Type, colour, layout (typography, colour-palette, spacing)

- Type from the trade's world, any Google font with fallbacks. Titles 32 to 56px,
  line-height about 1.05, one colour. Body 16 to 17px, lines under 70 characters.
  Sentence case labels. Nothing under 13px.
- Colour: the subject's own colours in flat fields that reach the screen edges. One
  dominant, one support, one sharp accent. Contrast 4.5:1 for text.
- Layout: content up to about 1240px, gutters of at least 16px, columns ending together,
  4/8px spacing rhythm. Lower sections as finished as the first.

## 7. Generic defaults to avoid unless the brief asks for them

- Cream #F4F1EA with a serif and a terracotta accent; near-black with an acid accent;
  navy or black with amber or neon; purple gradients.
- Broadsheet hairlines with zero radius everywhere; the SaaS card kit (identical rounded
  cards, grey shadows, gradient washes).
- Tracked ALL-CAPS eyebrows over every heading, "A · B · C" meta strings, "WORD —
  fragment" labels, monospace data labels, "→" glued to link text.
- 01/02/03 markers on things that are not a sequence; one coloured word in a headline.
- Fade-and-rise on every section, hover lift on every card, emoji icons, slogans.

## 8. Honesty (landing-page, web-review)

Never invent testimonials, review counts, star ratings, client logos, results or prices.
Use the owner's real ones, or leave a marked placeholder, or design around them (a
process, a guarantee, a live detail such as tonight's sunset time).

## 9. Quality floor (web-review, accessibility-review, keyboard, viewports)

- Check at 375, 768 and 1440 wide; no sideways scroll at 360.
- Keyboard only: visible focus on every control, logical order, skip link, overlays trap
  and restore focus.
- Reduced motion respected. Speed: LCP under 2.5 s on Slow 4G, no layout shift, fonts
  with display=swap, images sized and in modern formats.
- Basics: title, meta description, favicon, social image.

## 10. Review loop (web-review, design-critique)

Look at screenshots, never only code. Record interactions on video and read the frames.
Report must / should / nice, each with where, why it costs visitors, and the fix in the
site's own style. Fix, then look again.
