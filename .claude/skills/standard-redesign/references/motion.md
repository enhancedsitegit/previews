# Motion and polish

What the plan promises: "cleaner, smoother animations, nothing crazy but attention to detail, think the smoothness of Apple designs." Motion is the last layer, added once the layout, copy and photos are right. It never makes up for a weak section.

The smooth sites share a few habits: nothing moves without a reason; one family of curves and a narrow band of durations makes everything feel related; nothing makes the visitor wait; and the richer motion sits under a class the page can do without. The calmest sites have no entrance motion at all.

## Contents

1. What moves, and what doesn't
2. Tokens
3. Recipes
4. Press, hover and focus
5. Reduced motion, speed and polish
6. Motion check

## 1. What moves, and what doesn't

**Motion belongs to what the visitor does** (press, hover, open, switch, drag) **and to what the page genuinely changes** (the current section, a live open-now status).

**Content is simply there.** Sections, cards, headings, text and photos are on the page when the visitor scrolls to them, and the hero is there on load. No reveal-on-scroll, no staggered card entrances, no hero text rising in, and no photo that fades, zooms or slides in, on load, on scroll or on hover, whatever a template or library offers. The plan's owner finds scroll fade-ins overused ("every time I see it I cringe") and image fade and zoom effects "too basic, it makes things look uglier". Photos appear on a placeholder in their own main colour.

**Also not done:** bouncing or springy overshoot, parallax, scroll-jacking, scroll-linked video, numbers counting up, typewriter text, animated gradients, cursor followers, and anything that loops (the live-status dot, §3, is the one exception). They read as effects.

Match motion to how often something happens:

| How often | Examples | Motion |
|---|---|---|
| On load, on scroll, as images arrive | Hero, sections, cards, photos | None |
| Once per visit | The compare slider's hint | One gentle sweep, never repeated |
| Occasionally | Panels, menus, accordions, tab changes | Transitions of about 0.4 to 0.5s in, about 0.22s out |
| Often | Hover, press, focus | Colour and tiny movement, 0.16 to 0.24s |

## 2. Tokens

Put these in `:root` and use only these curves. For durations, use these tokens or the values the recipes give:

```css
--ease-out:cubic-bezier(.23,1,.32,1);    /* things arriving or settling */
--ease-move:cubic-bezier(.32,.08,.24,1); /* things moving on screen: tab thumbs, indicators, accordions */
--ease-sheet:cubic-bezier(.32,.72,0,1);  /* panels and bars sliding in */
--ease:cubic-bezier(.25,.1,.25,1);       /* colour, background and opacity on hover */
--ease-in:cubic-bezier(.55,0,1,.45);     /* things leaving, always faster than they arrived */
--t-press:.16s; --t-hover:.24s; --t-move:.42s; --t-enter:.9s;
```

- **Arriving is slower than leaving.** A panel slides in over 0.5s and out over 0.22s: visitors watch things arrive and want departures out of the way.
- **Small distances.** Panel steps move 12px, menu links 14px, a swapped panel 6px. Movement you notice as a distance is too much.
- **Use CSS transitions** for anything the visitor triggers (they reverse midway); keyframes only for something just opened. Nothing blocks a click.
- Code copied from `patterns.md` or `assets/pitch-compare.html` keeps its behaviour but takes these curves and durations.

## 3. Recipes

- **Header:** sticky and translucent (`backdrop-filter:saturate(1.8) blur(20px)`) with a solid fallback where blur isn't supported. Over a dark or colour hero it takes the hero's colour while over it (`design.md` §10), and the glass starts once the page scrolls past. A hairline fades in once the page scrolls (0.3s), from one passive scroll listener that only toggles a class.
- **Current-section indicator:** one pill behind the nav links that slides to the section in view (`--ease-move`, `--t-move`), placed with `transform` from the link's `offsetLeft` and width. Place it once without a transition, then turn the transition on, so it never slides in from the left on load. Recompute on resize and when fonts load. On a page set, the pill sits behind the current page's item and only moves when the width changes it.
- **Segmented tabs:** a thumb slides behind the selected tab (`--ease-move`, `--t-move`); the selected tab's text colour fades; the new panel fades in and rises 6px over 0.5s. Give the selected tab the thumb's colour as its own background too, so a contrast check reads the text against the colour you see. Selecting the selected tab does nothing. On phones every tab fits one row at 360px: short labels there (one or two words, the full label as `aria-label`), never a row that scrolls off the edge.
- **Compare slider:** the knob grows to 1.06 on hover and 1.12 while held, with a deeper shadow. The range input has `touch-action:pan-y` so a phone visitor can still scroll past it. The first time it is half in view it sweeps once (as `assets/pitch-compare.html` does: one side, the other, then rests in the middle) so the visitor sees both whole; the sweep stops the moment it's touched and never runs again, and with reduced motion it just rests in the middle.
- **FAQ accordion:** `details` and `summary`. Where the browser supports `::details-content`, the answer opens by height (`interpolate-size:allow-keywords` on `html`, `block-size` 0 to auto on `--ease-move`) and fades in; the plus turns 45°. Elsewhere it opens instantly, which is fine.
- **Slide-over panel:** in over 0.5s on `--ease-sheet`, the scrim fading over 0.4s; out over 0.22s on `--ease-in`, with the script's close delay matching. Menu links rise 14px and fade in over `--t-move` on `--ease-out`, 30ms apart, as the menu opens (they simply go with the panel on close); form steps slide 12px as they change.
- **Services menu:** fades and drops 6px over 0.3s on `--ease-out`, leaves in 0.2s on `--ease-in`.
- **Phone action bar:** the header's blur; slides up over 0.5s on `--ease-sheet`, away over 0.24s.
- **Live status:** `assets/open-now.js` shows "Open now", "Closing soon" or "Closed now" with the next change, wherever the page has a `[data-now]` element (at most two places, `design.md` §11), worded with its `say` option. The dot may pulse gently while open (a ring fading out every 2.4s): it shows something live, so it is the one loop allowed. Give the dot a small left margin so the ring stays inside the text column on phones.
- **Between pages:** `@view-transition{navigation:auto}` with a quick crossfade on the root (out in 0.16s, in over 0.28s on `--ease-out`). Don't give an element its own `view-transition-name` if it or anything in it uses `backdrop-filter`: that stops its blur working.
- **Smooth scrolling:** `scroll-behavior:smooth` on `html` inside `prefers-reduced-motion:no-preference`, with `scroll-padding-top` matching the header.

## 4. Press, hover and focus

- Colour, border and shadow change over 0.24s on `--ease`. Text links keep their underline at rest, so they read as links; on hover its colour changes over 0.24s on `--ease` (`text-decoration-color`) rather than snapping.
- Everything pressable scales on press over 0.16s: buttons to 0.97, cards and options to 0.985, icon buttons to 0.94.
- Cards don't lift and their photos don't zoom: a row or card shows it can be pressed with a tint behind it and its arrow moving 3px. A button's fill can rise from the bottom edge on hover (a pseudo-element moving with `transform`, 0.42s on `--ease-out`).
- All hover movement sits inside `@media (hover:hover) and (pointer:fine)`, so a tap on a phone never leaves something stuck in its hover state.
- Focus rings stay crisp and visible; they don't animate.

## 5. Reduced motion, speed and polish

**Reduced motion.** A tiny script in the head, before the stylesheet, adds `js` to `html`, and `motion` too unless `prefers-reduced-motion: reduce` matches. Every keyframe and nudge is written under `.motion`, so without it nothing moves. Under `@media (prefers-reduced-motion:reduce)`, limit `transition-property` to opacity, colour, background, border, shadow and underline colour at 0.3s or less, turn off smooth scrolling and drop the press scales. Fades and colour changes stay, because they help without moving anything; `states_template.js` already allows exactly those. Scripts read the same preference before any timed close or scroll.

**Speed.**

- Animate only `opacity` and `transform` (and `block-size` for the accordion). Never `top`, `left`, `margin`, `padding` or large `box-shadow` while scrolling.
- IntersectionObserver for the indicator and the slider hint; no scroll listeners beyond the header's one.
- No animation library: CSS plus about 40 lines of script. No permanent `will-change`.
- The hero photo never starts invisible. Content is visible with JavaScript off, and a reload halfway down shows everything.

**Polish.** `-webkit-font-smoothing:antialiased`; a selection colour from the palette (a light tint of the action colour); `-webkit-tap-highlight-color:transparent` on links, buttons, summaries and labels, since each has its own press state; `user-select:none` on buttons, so a double tap doesn't highlight the label.

## 6. Motion check

On a desktop and a phone-sized window, once with reduced motion on:

1. Does every animation have a job, and is nothing looping (except the status dot), bouncing or counting?
2. Is every section, card, heading and photo simply there when you scroll to it, with nothing fading, zooming or sliding in, and no photo zooming on hover?
3. Are only the §2 curves used, with the §2 durations or the recipes' values?
4. Does anything make the visitor wait before they can click or scroll?
5. Do leaving animations run faster than arriving ones?
6. On a phone, does a tap ever leave something in its hover state?
7. With reduced motion, is everything visible, with no movement and the fades still there?
8. Does a reload halfway down show everything?
9. Do the nav indicator and tab thumb start in place on load?
10. Can a phone visitor scroll while a finger is on the compare slider?
