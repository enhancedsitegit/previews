# Design research and direction

An Essential page takes its look from the business's colours and a sensible type choice. A Standard page has a **direction**: one idea from the business's own world that every design choice serves. This file covers finding it and writing it down.

## Contents

1. Design research
2. Finding the idea
3. Type
4. Colour
5. The motif
6. Writing it down

## 1. Design research

**Why:** you can't look better than the category until you've seen the category. And a reference from outside the trade shows what "expensive" looks like in this business's world.

**Competitors (three to five):**

- Search for the trade and the town, and the trade in the nearest city. Favour the businesses with the most and best reviews; they are what a customer compares against.
- Screenshot each first phone screen and first desktop screen. Note in a line each: the colours, the type, the hero, the proof shown, and one thing done well.
- Write two sentences on **what the category looks like.** For example "Every upholsterer leads with a stock photo of fabric swatches and a script logo; none shows a finished piece above the fold." That sentence tells you what to avoid and where the gap is.

**References outside the trade (two):** a business or institution in the same world that customers would see as the top of it. For a furniture restorer: a museum's conservation department, an auction house. For a vet: a specialist animal hospital, a respected pet food brand. For a roofer: an architect's portfolio. Note one thing from each that signals quality: the type scale, the white space, how photos are framed, how text and images overlap.

**Rules:**

- Look; don't copy. No layout, colour set, illustration or copy comes over from any site.
- Never state on the page or in DESIGN.md that a competitor does something you didn't see.
- If browsing isn't possible, say so and work from the business's own materials.

## 2. Finding the idea

Go through the inventory and the photo sheet and list the **concrete things** that belong to this business: objects in the photos (tags, tools, a sign, a van, a uniform, a material), the building, the town's character, phrases the owner or customers repeat, the period the business works in, a ritual (how a job is handed over, how a pet is greeted).

Pick the one that:

1. is visible or stated in the inputs;
2. connects to the top of the decision table (it helps answer "should I trust them?");
3. can be drawn simply (it can become the motif).

Name it in a few words: "the workroom tag", "the exam-room chart", "the job ticket", "the tide table". That is the direction's idea. A mood ("warm, modern, trustworthy") is not an idea; every business wants that.

**Test:** if you swap in a competitor's name, does the idea still fit? If yes, it isn't specific enough.

## 3. Type

Essential allows a safe single family. Standard needs a **pairing**:

- **A display face with character** for headlines, chosen for this business's world, and **a text face** that reads well at 16–18px. One sentence each on why.
- **A real scale.** At least a 1.33 ratio between steps. Desktop display 64–96px; phone 40–48px. Section headings 40–56px desktop. Body 17–19px.
- **Use the family's range on purpose:**
  - the display italic for quotes and pull lines;
  - oldstyle or tabular figures where they suit (`font-variant-numeric`);
  - tight tracking (−1% to −3%) at display sizes, normal for text.
- **Headline length:** write headlines that fit the scale. A 90px headline of eight words is a design; a 90px headline of twenty words is a wall.
- **Families to avoid as defaults:** Inter, Roboto, Open Sans, Montserrat, Poppins, Lato, Playfair Display and whatever you used last. You may choose one if the reason is about this business, not habit.
- **Getting the files:** `npm pack @fontsource-variable/<family>`, then copy the Latin woff2 and the OFL licence into `assets/fonts/`. Preload the display face used in the hero.

## 4. Colour

Start from the brand's colours as Essential does, then build them into a **system**:

| Token | What it does |
|---|---|
| `--paper` | Main light background. Usually a slightly warm or cool off-white that suits the direction; pure white only when the brand is clinical on purpose. |
| `--paper-2` | A second light surface for alternate bands and cards. |
| `--deep` | The brand's deep colour, for the dominant band, header and footer. |
| `--deep-2` | A second deep or mid colour for one more band, so the page isn't only light/dark. Often taken from the work itself (a fabric, a stone, a uniform). |
| `--action` | The primary action only. |
| `--ink`, `--muted` | Text. Muted checked on every surface. |
| `--line` | Hairlines and frames. |

- Plan the **band sequence** before building: for example paper, deep, paper-2, paper, deep-2, deep. Never three of the same in a row.
- Pale action colours follow Essential's rules (dark text, a dark edge on light bands).
- The motif may use a tint of the deep colour, never the action colour.

## 5. The motif

One graphic device drawn from the idea, used in at least four places. Examples:

- **A tag** (the upholsterer's paper tags): photo captions hang on tag shapes; section numbers sit in a tag; the estimate steps are tags.
- **A stitch line** (a tailor, a saddler): a dashed rule that runs between sections and around the signature.
- **A ticket** (a garage's job ticket): reviews and services set as tickets with a perforated edge.
- **A chart grid** (a clinic): a fine grid behind the signature section and the hours.

Rules:

- **It is drawn in CSS or inline SVG,** small, and in one or two tokens.
- **It never carries a fact or a claim** (no "certified", years or awards inside a seal unless the inputs say so).
- **It never looks like their logo or an accreditation mark.**
- **It is quiet.** If it's the first thing you notice, turn it down.

## 6. Writing it down

The **Design direction** section of DESIGN.md, before any build:

```markdown
## Design direction
**Idea:** <a few words>. <One sentence on where it comes from in the inputs.>
**Feels:** <3 words>. **Never:** <3 words>.
**Research:** <2 sentences on the category>; best competitor did <x>; references outside the trade: <a>, <b>.
**Motif:** <what it is>, used in <4+ places>.
**Type:** <display> for <roles> because <reason>; <text> for <roles> because <reason>. Scale: <list>.
**Colour:** <token table>. Band sequence: <list>.
**Photos:** ratios <a> and <b>; correction <what>; frame <what>; captions <how>.
**Compositions:** <section → composition, from composition.md §1>.
**Signature:** <what, and the evidence behind it>.
**Motion:** <load moment>; <reveals>.
**Rejected:** <3+ directions or defaults, with why>.
```
