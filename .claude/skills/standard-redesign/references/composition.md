# Page structure and components

A Standard page is built from the sections the best sites use, in an order that walks a visitor from "what is this" to "I'll ask for an estimate". Each section has one job, a clear heading, and its own call to action where one makes sense. The worked example is `design-tests/imperial-plan-comparison/standard/` (round 6).

## Contents

1. The section order
2. The hero
3. The proof strip
4. Services as linked cards
5. Before and after: tabs and a compare slider
6. How it works
7. People and press
8. Visit
9. FAQ
10. Closing band, footer and phone bar
11. Interaction and motion
12. Photos
13. Inner pages
14. Standard critique list

## 1. The section order

| # | Section | Job | Background |
|---|---|---|---|
| 1 | Sticky header | Brand, section nav, phone, primary button | translucent white |
| 2 | Hero (split) | Say what the business does, for whom and where; give the two actions | white |
| 3 | Proof strip | The strongest quote and 3 or 4 big numbers | white with hairlines |
| 4 | Services | Every service as a card that starts an estimate | white |
| 5 | Signature proof | The work itself, interactive (before/after for a trade, a gallery or menu for others) | tinted |
| 6 | How it works | Three numbered steps from first contact to the job | white |
| 7 | People | Who does the work, with a real quote | tinted |
| 8 | Press or reviews | Three quote cards with names and sources | white |
| 9 | Visit | Photo, address, hours, phone, directions | tinted |
| 10 | FAQ | Five or six real questions answered from facts | white |
| 11 | Closing band | Dark panel with a two-part headline and two buttons | dark |
| 12 | Footer | Brand, visit, contact, page links, legal line | white |

Alternate white and tinted backgrounds so the rhythm is visible. Drop a section only when the business has nothing true to put in it (no quotes means no press section, never invented ones). Every section heading has an eyebrow label and, on most, a two-part headline.

## 2. The hero

- **Split layout** on desktop: text about 55%, photo about 45%, vertically centred. On phones the text comes first, then the photo.
- **Text column:** the pill (one fact), the H1 (three or four lines at most, muted continuation), a lead paragraph of one or two sentences, the two buttons, then the reassurance row of three check items.
- **Photo:** the best real photo of the work in progress, in a large rounded frame with a soft shadow, and a small white caption chip at the bottom saying what it shows and where. Don't overlap the photo with cards or stats; the proof strip below carries those.
- **Phones:** H1, lead, primary button and the first reassurance item visible at 390×664. Buttons go full width and stack.

## 3. The proof strip

Directly under the hero, a full-width band between two hairlines: a quote with its source on the left, then 3 or 4 stat cells divided by hairlines. Each stat is a large number or short word (36px, weight 650) and a one-line label. Only confirmed facts: a founding year, generations, a count the business states. On narrow screens the quote spans the top and the stats form a 2×2 grid.

## 4. Services as linked cards

- A 3-column grid on desktop, 2 on tablet, 1 on phone.
- Each card: a photo (4:3, cropped to the piece), a title, one sentence, and an arrow link in the action colour. The whole card is the link and opens the estimate with that service chosen.
- Hover: lift 3px, deeper shadow, the photo scales 1.03, the arrow moves 3px.
- On phones the card turns into a row (120px photo on the left, text on the right) so six services fit in about two screens.
- Under the grid, a tinted bar: "Not sure what it needs?" with a secondary button. It catches people who don't recognise their job in the list.

## 5. Before and after: tabs and a compare slider

The signature section for any trade that changes how something looks.

- **Segmented tabs** (a pill-shaped track with the selected tab filled dark) to choose the piece. Arrow keys move between tabs; the panel fades up when it changes.
- **Compare slider:** the before and after photos stacked; the after is clipped with `clip-path: inset(0 0 0 var(--p))`; a full-height white line and a round handle with arrows mark the split. An invisible `input type=range` over the whole image drives `--p`, so dragging, clicking and arrow keys all work and it is accessible. Without JavaScript the two photos sit side by side with Before and After labels.
- **Beside it,** a card with the piece's name, a "piece 1 of 4" label, two facts as a definition list (Work, Finished in), a one-line hint ("Drag the handle, or use the arrow keys"), and a primary button ("Estimate a similar piece").
- Use only photos that show the same piece from the same angle. Facts come from the business or the source that published the photos.

For businesses without before/after photos, use the same structure with a different interactive core: a filterable gallery, a menu with tabs, or a price list with tabs.

## 6. How it works

Three cards in a row (stacked on phones), each with an icon tile in the action tint, a step number in the corner ("01"), a short title and one sentence. Centred heading above, one primary button below. Steps describe what the visitor does, from their side ("Photograph the piece", "Tell us what you'd like", "Send it, and we'll reply"). Don't promise a reply time the business hasn't stated.

## 7. People and press

- **People:** a split with a real photo (an old shop photo works well in black and white) and the heading, a short paragraph and one quote with a coloured left rule and its source. Under it, a row of cards, one per person or generation, each with a small pill label, the name and one sentence.
- **Press or reviews:** three cards with a quote mark in the action colour, the quote, and a footer with an initial avatar, the name and the role or source with year. Don't repeat the proof-strip quote here.

## 8. Visit

A large photo of the showroom or premises (rounded, filling its column) beside a card with a heading, one sentence, three rows with icon tiles (address, hours, phone and email) and two buttons (directions, call). Two smaller captioned photos underneath if available. If hours are unconfirmed, say "call ahead for hours", never invent them.

## 9. FAQ

Two columns on desktop: the heading, a sentence and the contact details on the left; the accordion on the right. Use `details` and `summary` so it works without JavaScript. The first item is open. A round + icon on the right rotates 45° to become × when open. Five or six questions, each answered only from the inputs.

## 10. Closing band, footer and phone bar

- **Closing band:** a dark rounded panel (radius about 24px) inside the content width, two-part headline with the muted half in translucent white, one sentence, and a stack of two buttons (white primary, outlined secondary) plus the email as a small link.
- **Footer:** four columns (brand and one line, visit, contact, page links), then a hairline and the legal or preview line.
- **Phone action bar:** a fixed bar with the primary button and a call button, shown once the hero buttons scroll away and hidden near the closing band and footer (Essential's script does this).

## 11. Interaction and motion

- Every card, button and link has a designed hover, press and focus state. Focus rings are visible.
- The header shows the section in view with a pill that slides between links.
- Motion follows `references/motion.md`: one set of curves and times, no fade-in or slide-in on scroll, nothing looping or bouncing, and a full reduced-motion fallback.
- Content is visible without JavaScript or motion. No parallax, no scroll-jacking, no page transitions.

## 12. Photos

Run `scripts/photo_set.py` as before for consistent crops and gentle exposure and white-balance correction. Small photos go in cards and frames at their true size, never stretched across the screen. Every photo gets alt text that says what it shows.

## 13. Inner pages

A Standard site is a page set, not one page. `references/pages.md` says which pages to build and lays out each kind: service, work, about, visit and estimate. Every inner page reuses the header, footer, closing band and components from the home page.

## 14. Standard critique list

Fix every "no" before the tier test:

1. Is there exactly one type family, with no italic or serif display text?
2. Does the hero H1 fit in four lines or fewer on desktop and does nothing in the header wrap?
3. Is there a proof strip with real facts directly under the hero?
4. Is every service a clickable card that leads to its service page (or starts an estimate on a one-page build)?
5. Does the signature section let the visitor do something (tabs, slider, filter)?
6. Is the process explained in numbered steps?
7. Does every quote have a name or source and a year, and is none repeated?
8. Is there a FAQ, and is every answer from the inputs?
9. Is there a dark closing band with two actions?
10. Do white and tinted sections alternate?
11. Are `figure` and `blockquote` margins reset, so nothing is indented by accident?
12. Is there one action colour, used only for actions, labels and icon tiles?
13. Does every interactive part work by keyboard and without JavaScript?
14. Is the phone layout designed (rows for service cards, stacked buttons, the action bar), not just squeezed?
15. Does the page pass the motion check in `references/motion.md` §8?
