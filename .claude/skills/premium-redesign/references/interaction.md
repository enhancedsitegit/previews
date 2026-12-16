# Premium interactions

Every interaction here starts as plain, complete content that works without JavaScript, and is enhanced when `.js` is on `<html>`.

## 1. Compare slider (before and after)

- Two images of the same piece stacked in one box with the same aspect ratio; the after image is clipped with `clip-path: inset(0 0 0 X%)`.
- The control is a real `<input type="range">` laid over the box (full size, transparent, `cursor: ew-resize`), so keyboard, touch and screen readers work for free. Label it "Before and after: drag to compare".
- A visible handle (a line and a knob drawn in the motif) follows the value. Show "Before" and "After" labels at the two edges.
- Start at 50%. On first reveal, a single 900ms ease from 70% to 50% shows that it moves; never loop.
- Without JavaScript, show the two images side by side with captions.
- If the two photos weren't taken from the same angle, say "photographed before and after" rather than implying an exact overlay.

## 2. Explained illustration

A drawing with numbered parts and a list of the same parts beside it.

- Each list item is a button. Hover or focus highlights the matching part (`data-part`), dims the rest to 30%, and shows its note.
- On phone the list becomes a horizontal row of chips under the drawing.
- Without JavaScript, all notes are visible as a numbered list.

## 3. View Transitions

Use `document.startViewTransition` when switching between items in a signature section (pieces, projects) and between pages in the set (`@view-transition { navigation: auto; }` for same-origin page links). Give the shared element a `view-transition-name` so the photo carries across. Feature-detect; never polyfill. Turn off with reduced motion.

## 4. Guided estimate

Essential's three-step panel, with Premium touches:

- the choices are cards with a small drawing each, from the illustration set;
- a running summary on the side (desktop) or at the top (phone) of what they've chosen;
- the success state shows the request as a printable summary card (with a print stylesheet), and still says plainly that the preview sends nothing.

## 5. Small moments

- Buttons: a fill that wipes in from the left on hover (200ms), and a pressed state.
- Links in text: underline that draws on hover.
- The header: becomes a slim bar with the name set smaller after the first screen.
- Cursor-following or parallax effects: no. They cost more than they give.

## 6. Interaction critique list

1. Does every interaction work with keyboard alone, with visible focus?
2. With JavaScript off, is every fact still on the page?
3. Does any animation loop, block reading, or run longer than 1.6s?
4. Is every moving thing explaining something?
5. With reduced motion on, is everything still usable and nothing moves?
