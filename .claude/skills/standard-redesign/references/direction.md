# Design research and the design system

Standard is not a fancier look. It is the **structure and craft that the best-designed websites share**, applied to a local business. The step up from Essential comes from clearer hierarchy, more useful sections, proof placed where people decide, and finished interaction, not from ornate fonts, italics or a "luxury" mood.

The first Standard build for Imperial Upholstery used a high-contrast serif with italics, wine and brass colours and a "workroom tag" motif. The plan owner judged it as "going in the direction of a luxury feel", which was not the point. What they wanted was "actual things": the techniques the best sites use. This file is the result of that correction. Don't drift back.

## Contents

1. What the best sites do
2. Design research for this business
3. Type
4. Colour and surfaces
5. Shape, depth and spacing
6. Writing it down

## 1. What the best sites do

Studied: stripe.com, linear.app, and benchmademodern.com (a custom upholstery maker, so the closest in trade). The same techniques appear on all three, and on most sites that people call "well designed".

| Technique | What it looks like | Why it works |
|---|---|---|
| **One clean sans family** | One modern grotesque in 2 or 3 weights for everything. Headings at weight 600 to 700 with tight letter-spacing (about −0.02 to −0.035em). | Looks current and confident. Hierarchy comes from size and weight, not from a second "decorative" face. |
| **Two-part headlines** | A dark statement, then a muted continuation ("Upholstery and antique restoration, *done in our own workroom.*" with the second part in grey). | Gives a heading a hook and an explanation at once, and adds hierarchy without another font. |
| **Pill above the hero headline** | A small rounded tag with one fact ("Since 1932 · Family-run in West Hartford"). | Places the strongest fact before the headline. |
| **Two calls to action** | One filled primary button and one outlined secondary (call, or learn more), same shape. | A clear first choice and a lower-commitment second one. |
| **Reassurance row** | Three short facts with check icons under the buttons ("Free estimates from a photo"). | Answers the doubts that stop a click, right where the click happens. |
| **Proof strip under the hero** | A band directly after the hero with a quote or logos and 3 or 4 large numbers, divided by hairlines. | Proof before the visitor has to scroll for it. Big numbers scan in a second. |
| **Cards that are links** | Each service is a card with a photo, a title, one sentence and an arrow link ("Start an estimate →"). The whole card is clickable, lifts on hover, and the arrow moves. | Turns a list of services into a set of next steps. |
| **Numbered "How it works"** | Three numbered steps, each with an icon, a short title and one sentence. | Removes the fear of the unknown. Most local sites never explain the process. |
| **Interactive proof** | Segmented tabs to switch examples; a drag slider to compare before and after. | The visitor does something, which holds attention and shows the work better than two static photos. |
| **Quotes as cards with attribution** | Each quote in a card with a quote mark, the words, and a footer with an initial avatar, the name and the role or source. | Reads as real testimony, not decoration. |
| **FAQ accordion** | Questions that open in place, with a + that turns into ×. | Answers objections without a wall of text. |
| **Dark closing band** | A rounded dark panel near the end with a two-part headline and two buttons. | A last strong ask, visually different from everything above it. |
| **Multi-column footer** | Brand and one line about the business, then columns for visit, contact and page links, then a small legal line. | Signals a real, complete site. |
| **Sticky header with an action** | A white, slightly translucent header that gains a hairline once you scroll, with the nav, the phone number and the primary button. The current section is highlighted. | The primary action never leaves the screen. |
| **Restraint** | White space, one action colour, hairline borders, very soft shadows, no textures, no ornaments. | Lets the content and the photos carry the page. |

What they don't do: italic display serifs, ornamental rules, stamps or seals, distressed textures, script fonts, gold, drop caps, or a "story" told through decoration. Leave those out of Standard.

## 2. Design research for this business

About 20 minutes.

- Look at **three to five competitors** in the same trade and area, favouring those with the best reviews. Note the sections they have and the ones they lack (most lack a process, a FAQ and proof near the top).
- Look at **one or two of the best-designed sites in or near the trade**, nationally (for upholstery, a custom furniture maker; for a vet, a well-known clinic group). Note the §1 techniques they use and how they adapt them.
- Write down, in DESIGN.md, which §1 techniques the page will use, which it leaves out, and why.
- If you can't browse, say so and work from §1.

## 3. Type

- **One sans family**, variable if possible, so one font file covers every weight. Good choices are neutral grotesques with a little character: Hanken Grotesk, Inter, Manrope, Plus Jakarta Sans, DM Sans. Use one that is available and licensed for the web, and keep its licence file next to it.
- **Weights:** 400 for body, 500 to 600 for labels and buttons, 650 to 750 for headings. No more than three.
- **Scale (desktop):** hero H1 about 56 to 60px, line-height about 1.02, letter-spacing about −0.035em, in three or four lines at most. Section H2 about 40 to 48px. Card titles 19 to 22px. Body 17px, line-height 1.6. Lead paragraphs 19px in a slightly softer ink. On phones the H1 drops to about 38 to 44px.
- **Muted continuation:** the second half of a two-part heading is the same weight and size in the muted colour. Use it on most section headings, not every one.
- **Eyebrow labels:** a short label above each section heading, in the action colour, weight 600, about 14px, sentence case. No letter-spaced capitals.
- **Never** italic display type, a serif display face, or decorative figures. Numbers in the proof strip are the same family at a large size.

## 4. Colour and surfaces

Six to eight tokens:

- `--bg` white, and `--bg-2` a barely tinted off-white for alternating sections (about #f6f5f2). Alternating section backgrounds is how the page shows its rhythm.
- `--ink` near-black, `--ink-2` a softer dark for body, `--muted` a warm grey for supporting text and the muted half of headings.
- `--line` a light hairline for borders and dividers.
- **One action colour**, taken from the business (a sign, a truck, a uniform, the photos), deep enough for white text at 4.5:1. Used only for primary buttons, eyebrow labels, links and small icon tiles (on a very light tint of the same colour). For Imperial, a brick red.
- `--dark` near-black for the closing band.

Check contrast for every pair in use.

## 5. Shape, depth and spacing

- **Radius:** one family. Pill (999px) for buttons, pills and tabs; about 12px for cards; about 20px for large photos and panels.
- **Depth:** a hairline border plus a very soft two-layer shadow on cards. Hover lifts a card by 2 to 3px and deepens the shadow. No heavy shadows.
- **Spacing:** an 8px scale. About 112px between sections on desktop and 72px on phones; about 56px from a section heading to its content. Content width about 1200px with 20 to 40px gutters.
- **Reset the browser defaults** for `figure`, `blockquote`, `dl` and `dd` (margin 0). The first build of this design had every photo and quote pushed 40px in by the default margin.
- **Header:** 72px, translucent white with a backdrop blur, a hairline once scrolled. Nav links and buttons never wrap (`white-space: nowrap`); hide the nav behind the menu button below the width where it fits (about 1180px for six links, the phone number and a button).

## 6. Writing it down

Add a **Design direction** section to DESIGN.md before the build:

1. **Sites studied** and the techniques taken from each.
2. **Section plan:** the sections in order, each with its job (`composition.md` §1).
3. **Type:** the family, the weights and the scale.
4. **Colour:** the tokens with their values, and where the action colour comes from.
5. **Shape and depth:** the radii and shadows.
6. **Interaction:** what moves or responds, and why.
7. **Left out:** §1 techniques this page doesn't use, and why.
