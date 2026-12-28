# Illustration and art direction

## 1. What to draw

Draw things from the business's world that a photo can't show well or doesn't exist for:

- **How it's made:** a cutaway or exploded view (the layers of a sprung seat, a wall section, a tooth, a roof).
- **Tools and materials:** a curved needle, a spring, a trowel, a roll of fabric, a bolt of cane.
- **Place:** a simplified street map shape, a building elevation, a skyline outline.
- **Time:** a timeline drawn as an object from the trade (a measuring tape, a ruler, a thread).

Never draw a person who could be mistaken for a real one, a product with a real brand, a logo, an award or seal, a map that implies a service area the inputs don't give, or anything that looks like a photo of the business's work.

## 2. One drawing style

Pick once and keep it for every drawing and the favicon:

- **Line weight:** one main weight (1.25–1.75px at 1x) and one fine weight for hatching.
- **Fill:** line only, or line plus one flat tint from the palette. No gradients, no drop shadows inside drawings.
- **Detail:** enough that the object is recognisable at 200px wide; no more.
- **Palette:** two or three tokens from DESIGN.md. On dark bands, draw in the paper colour and the accent.
- **Corners and ends:** round caps and joins, or square, but the same everywhere.

## 3. Building SVG by hand

- Draw on a 0 0 W H viewBox with whole numbers; keep paths short and readable.
- Group by part (`<g id="springs">`) so interactions can point at parts.
- Use `currentColor` and CSS variables so dark and light bands can reuse one drawing.
- Inline the SVG (no extra request) when it is above the fold or interactive; otherwise an external file is fine.
- Decorative drawings get `aria-hidden="true"`. Informative ones get `role="img"` and an `aria-label` or a `<title>`, and the same information in the text nearby.

## 4. Art-directing the first screen

The stage is built, not found. Choose one framing device and commit to it:

- an architectural frame (arch, window, doorway) cut into a backdrop, holding the hero photo;
- a catalogue plate: the photo on a mount, with a plate number, a title and a short entry set like a museum label;
- a large drawing that the photo sits inside or beside, so the drawing explains the photo.

The load moment tells a small story in one pass under 1.6s (a line drawing draws itself, a frame opens, a label slides into place), then stops. It never delays reading the headline or pressing the action: text is there from the first paint.

## 5. Premium critique list

1. Would a stranger recognise this first screen as this business with the name covered? If it could be any business in the trade, push the idea.
2. Is there at least one thing on the page a visitor would remember tomorrow (a drawing, an interaction, a type moment)?
3. Do all drawings share one style, down to line ends?
4. Does any drawing claim something the inputs don't support?
5. Is the display type set with care: optical size right for its size, figures right for the context, quotes hung, no orphans in headlines?
6. Is there one quiet section for every loud one? Premium is richer, not busier.
7. Placed next to the Standard build, are there at least five differences a non-designer would point at without being told?
