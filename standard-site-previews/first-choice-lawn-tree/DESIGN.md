# First Choice Lawn & Tree: design direction

**Tier:** mid-market. Rugged, capable and fast. A crew you call when a tree is on the house.
**Idea:** *a field manual.* Bold condensed posters, tree-ring line graphics, work-order tickets and oversized numbers. Graphic on purpose, so it looks finished without photos.

## Reference patterns (top-rated tree services and trade crews; patterns only, not specific sites I have viewed)
1. The emergency number as the hero, with the hours directly under it (owner favourite, kept).
2. Problem-led navigation in the customer's words ("It fell down", "It's leaning").
3. Proof as hard numbers and job records (town, problem, what the crew did), not adjectives.

## Fixed brand
Forest `#163a28` for fields and headings, orange `#c2410c` for the primary action and markers, sage `#e6ede7` for light fields, ink `#16211b`. Barlow Condensed for display (uppercase allowed on posters), the existing body sans for text. Square 3px blocks, no radius.

## Type scale (desktop / phone)
Poster 120/64 Condensed 800 uppercase, tracking −1% · Display 76/46 Condensed 700 · H2 48/34 Condensed 700 · H3 28/24 Condensed 700 · Body 18/17, line height 1.55 · Label 15 Condensed 700 uppercase, +6% tracking · Numerals 140/88 Condensed 800.

## Spacing and layout
4px base on a 3px rule system. Sections 96px desktop, 64px phone. Container 1240px. Hard edges, with dividers made of 3px forest rules.

## Architecture (different from JTB and Elite)
1. **Emergency hero** (owner favourite) on forest, with a **tree-ring pattern** (concentric SVG rings in sage at 12% opacity) growing behind the phone block.
2. **Problem posters:** a 3×2 grid (2 columns of compact tiles on phones: icon and title only) of square poster tiles, each with a custom icon drawn in the logo's stroke style, a condensed uppercase title ("IT FELL DOWN"), one line, and an orange arrow. The "What is your tree doing?" rows become these.
3. **By the numbers:** oversized numerals for confirmed facts only: 4.8 rating, 476 Google reviews, 20+ years (the owner's own site) and 5 areas served. Hours and licensing stay out of the giant numerals until the owner confirms them (owner questions 1 and 3).
4. **Job tickets** (the signature, below) built from real Google reviews.
5. Crew rules: a numbered list of three promises (free quotes, clean-up, homes, farms and towns) with big numerals. It replaces the tiny-icon trust row.
6. **Photo quote** (owner favourite): a large dashed drop zone, then the job as 2×3 icon tiles that advance on tap.
7. Service area as a county list on a topographic line pattern. Footer: forest, quiet links.

**Service pages:** a poster header (problem title, tree-ring pattern), then two columns: content on the left and a **sticky orange call block** with a photo-quote link on the right. **Work page** becomes "Jobs from our reviews": job tickets, until the owner sends photos.

## Signature component: Job ticket
A sage card styled as a work order. No invented job numbers: the top line names the source and date ("From a Google review · 3 weeks ago"), then the job, "What the crew did", the customer's quote, and "Google review" with stars. A perforated top edge and a 3px forest frame. Facts come only from the review text.

## Motion: snappy and hard-edged
140ms with `cubic-bezier(.3,0,.2,1)` for UI states. Clip-path wipes (450ms, from the left) are used only on section headings, posters and job tickets; everything else appears without a wipe. On hover, poster arrows shift 4px and titles get an orange underline. The tree rings draw outward once on load (stroke-dashoffset, 700ms). The menu drops down from the header in 180ms. Numerals count up once. Route crossfade is 120ms. Everything is turned off under reduced motion.
