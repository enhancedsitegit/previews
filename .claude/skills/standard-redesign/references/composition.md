# Composition and finishing

These are the moves that make a Standard page look composed by a designer rather than assembled from components. Use the ones your direction calls for; build every one you use to this standard.

## Contents

1. Section compositions
2. The hero
3. Rhythm and white space
4. Photos as one set
5. The signature section
6. Finishing details
7. Inner pages
8. Standard critique list

## 1. Section compositions

An Essential page is mostly "heading, then a grid or a list". A Standard page gives each section a shape that suits its content. Pick from these (or invent one) and **never use the same one twice in a row**.

| Name | What it is | Good for |
|---|---|---|
| **Split, offset** | Text in columns 1–5, photo in 6–12, with the photo dropping 80–160px below the text's top. | A section that explains with one photo. |
| **Overlap** | A photo bleeds to one screen edge; a text panel in `--paper` overlaps its inner edge by 60–120px. | The hero, a story or history band. |
| **Editorial spread** | A very large pull quote or headline across 8–10 columns, with small supporting text in a narrow column beside it. | A key quote, the owner's words. |
| **Index list** | Full-width rows with a number or name on the left, a sentence in the middle, the action on the right, separated by hairlines; the row expands or highlights on hover. | Services, prices, FAQs. |
| **Gallery wall** | Photos at their true sizes, arranged like framed pictures on a wall, with captions on tags or labels. | Many small photos. |
| **Full-bleed band** | One deep colour edge to edge with one strong element: a quote, a figure, a single photo. | The dominant band. |
| **Ledger / card stack** | Cards that share an edge or overlap slightly like papers on a desk. | Reviews, steps. |
| **Map and facts** | A drawn or embedded map area beside a tight block of facts set like a label. | Visit, area served. |

On phones every composition collapses to one column, but keep its character: an overlap still overlaps (by 32–48px), an editorial quote is still the largest text in the section, a gallery wall becomes a horizontal snap row of framed photos.

## 2. The hero

- **Art-direct it.** Choose one: a treated photo with the headline overlapping its edge; a photo arrangement (two or three framed photos at angles of 0 to 2 degrees) beside a large headline; or type-led with one framed photo when the photos are weak.
- **Type:** the display face at full size, the headline in 2–3 lines, with one line of supporting text at most.
- **Proof:** built into the composition, not stacked under the buttons. A rating sits on a tag or label on the photo; a quote sits in italic beside the headline with its source; a before/after pair is part of the arrangement.
- **Actions:** the primary action at full size, the secondary as a quieter button or a text link with an icon.
- **Phones:** Essential's rule holds: headline, proof and primary action all visible at 390×664. Design the phone hero separately, not as a squeezed desktop.
- **No full-bleed photo** unless the file is at least 1.5× the viewport width it fills (about 2160px for 1440px). Small photos go in frames, not across the screen.

## 3. Rhythm and white space

- **Section padding:** 120–160px top and bottom on desktop, 72–96px on phones. More space than Essential, on purpose.
- **Vary density:** after a dense section (a list of eight services) comes an airy one (one quote, one photo).
- **The zoomed-out test:** a full-page screenshot scaled to 20% should show a clear rhythm of light and dark bands, big and small type, photos left and right. If it looks like a stack of equal grey bars, change compositions.
- **Section openings:** each section starts the same way across the page (for example a small number in the motif plus the heading, or the heading plus a one-line standfirst in the text face). This is the page's voice; keep it consistent.

## 4. Photos as one set

- **Two ratios** for the whole page (for example 4:5 for pieces and 3:2 for places). Crop every photo to one of them around its subject with `scripts/photo_set.py`.
- **Correct, don't retouch.** Exposure and white balance only, the same for the whole set. Turn it off for any photo where it changes the colour of the work.
- **A frame or mat that comes from the direction:** a 10–16px `--paper` mat with a hairline (framed prints), a tag hanging from the corner, a soft shadow as if pinned. Pick one and use it everywhere.
- **Small photos:** never stretch them. Make small look intentional:
  - a gallery wall of framed photos at their true sizes;
  - a pair or trio arranged with slight overlaps;
  - a photo inside a generous mat on a coloured band;
  - a tall narrow crop beside text.
- **Before/after pairs:** the same ratio and the same crop height, side by side, labelled consistently. (Compare sliders are Premium.)
- **Captions:** in the text face at 14–15px, set the same way everywhere (on a tag, below the frame, or in the margin), saying only what is visible.

## 5. The signature section

The section a visitor remembers. It answers the top question of the decision table with the business's strongest evidence, and it gets more design time than any other section.

**How to find it:** take the top one or two rows of the decision table and ask "what is the most convincing *thing* we have for this?" Then design that thing as an object.

Examples (for reasoning, not to copy):

- An upholsterer whose proof is the work: "From the frame up", a set of before/after pairs presented as conservation records, each with a tag giving the piece and the work done, laid out like a museum case.
- A plumber whose reviews name the crew: "The people who answer", a row of cards for the named staff, each with the customers' own sentences about them, counted.
- A vet whose reviews praise how frightened pets are handled: "How we greet a nervous dog", the clinic's real steps beside customers' lines about them.

**Standard:** it is a composed section with the motif, the type at full range and the photo set at its best. It may have light interaction (tabs, a filter, an expanding row). Heavy interaction is Premium.

## 6. Finishing details

All of these, built to Essential's state rules:

- **Header:** transparent or paper over the hero, then solid with a hairline once scrolled; the current section marked in the nav as you scroll; a phone menu panel that is designed (type at full range, the actions large, the address and phone at the foot), not a plain list.
- **Custom icons:** a set of 6–12 inline SVG icons drawn for this page in one stroke weight (1.5–2px at 24px) and one corner style, matching the display face. Use them where they help scanning (services, contact rows), not as decoration on every heading.
- **The motif** in at least four places (direction.md §5).
- **Buttons:** a primary with a designed hover (colour shift plus an icon or arrow that moves 2–4px), a pressed state, a focus ring in the brand's deep colour. A secondary style and a text-link style. Three styles at most.
- **Links in text:** underlined with `text-underline-offset` and a thickness that suits the face.
- **Quotes:** opening marks hung in the margin (`hanging-punctuation` or a negative indent), the display italic, the source on its own line in the text face.
- **Numbers:** phone numbers no-break (Essential rule); oldstyle figures in body text if the face has them; tabular figures in tables and hours.
- **Footer:** designed as a section: the business name set large in the display face, contact and visit details in columns, the motif once, and the preview line.
- **Motion:** the load moment (for example the hero photos settling into their frames, 400–600ms, once), reveals as sections enter (opacity and 12–24px rise, 400ms, staggered within a section, never hiding content without JS), and state changes at 150–200ms.

## 7. Inner pages

When the brief asks for more pages:

- Each inner page opens with a short hero in one of the page's compositions (never the home hero again), then reuses the home page's section compositions in a new order.
- The header, footer, buttons, motif, photo frames and type scale are identical across pages.
- Each page keeps the primary action reachable from every scroll position on phones.
- Write the page set in DESIGN.md: page, its job, its compositions.

## 8. Standard critique list

Look at the screenshots at 390 and 1440, and at the 20% full-page view.

1. **The direction.** Could you name the idea from the screenshots alone? Is the motif visible in four places without shouting?
2. **Compositions.** Is any composition used twice in a row? Do at least four different compositions appear?
3. **Type.** Is the display face at full confidence in the hero and at least two other places? Are italics and figures used on purpose?
4. **Photos.** Do they read as one set (ratio, correction, frame)? Is any photo soft or stretched?
5. **Signature.** Is one section clearly the richest, and does it answer the top of the decision table?
6. **White space.** Do sections breathe? Does the 20% view show rhythm?
7. **Details.** Icons drawn and consistent? Header, menu, buttons, footer all designed? Motion present, gentle and off with reduced motion?
8. **The tier test** (tier-test.md): would a stranger say at a glance that this looks more professional than the Essential build?
9. **Honesty** (Essential's list plus the three points in SKILL.md).
