# Motion and polish

The plan owner's words for what this adds: "cleaner smoother animations, nothing crazy but attention to detail, think the smoothness of Apple designs." This file turns that into rules. It is the last layer on a Standard page, applied once the layout, copy and photos are right. Motion never makes up for a weak section.

## Contents

1. What the smooth sites actually do
2. The motion tokens
3. Where motion goes, and how much
4. Component recipes
5. Reduced motion
6. Keeping it fast
7. Polish details that aren't motion
8. Motion check

## 1. What the smooth sites actually do

Studied in December 2026: Apple's Human Interface Guidelines on motion, the stylesheets of apple.com's global navigation and its iMac product page, and Emil Kowalski's animation standards (he designs motion for interfaces used by millions of people).

| What they do | Why it feels smooth | Rule here |
|---|---|---|
| Apple's guidelines: "Add motion purposefully… don't add motion for the sake of adding motion." Feedback should be "brief and precise." | Nothing moves without a reason, so what does move reads as meaning something. | Every animation has a job: show that something arrived, moved, opened or was pressed. |
| Apple's guidelines: "Let people cancel motion… don't make people wait for an animation to complete." | The page never makes you wait. | Use CSS transitions (they reverse mid-way) for anything a visitor triggers. Keyframes only for something the visitor just opened. Nothing blocks a click. |
| Apple's nav uses one custom curve everywhere, `cubic-bezier(0.32, 0.08, 0.24, 1)`, at about 0.3 to 0.47s. | One curve and a narrow band of times makes everything feel related. | Five named curves and four times (§2). No `ease-in-out` defaults, no random values. |
| Apple's nav staggers its menu items 30ms apart, opacity and movement on slightly different timings. | Items arrive as a group, not as one block. | Groups enter 60 to 80ms apart; menu links 30ms apart. Never more than about 0.3s total delay. |
| Apple's product page fades images in as they load. The plan owner disagreed when they saw it on our pages: image fade-ins and zoom-ins are "too basic, it makes things look uglier". | The calmest sites (studied: Linear, a dental group's site) have no entrance motion at all. | Photos are simply there, on a placeholder in the photo's own main colour. Nothing fades or zooms in on its own. |
| Apple's nav bar is translucent with `saturate(180%) blur(20px)` over the page. | The bar feels like a sheet of glass, light and present. | Sticky header and phone bar use the same blur, with a solid fallback where blur isn't supported. |
| Apple puts its richer motion under a class on the `html` element that its script adds. | The page is whole without the motion layer. | Motion lives under `.motion`, added in the head only when the visitor hasn't asked for reduced motion. |
| Kowalski: press feedback `scale(0.97)` at 160ms; UI under 300ms; enter with ease-out; never `ease-in` on something the visitor is watching arrive. | Buttons feel physical, and nothing feels slow. | Every pressable thing scales 0.94 to 0.985 on press. Hover and colour 240ms. |
| Kowalski: gate hover effects behind `(hover: hover) and (pointer: fine)`. | On a phone, a tap never leaves a card stuck in its hover state. | All hover movement sits in that media query. |
| Kowalski: in reduced motion, keep opacity and colour changes, remove movement. | Reduced motion still feels finished, not broken. | §5. |

**Banned: content that fades or slides in as you scroll.** The plan owner: "the scroll then things fade in is sooo overused, every time I see it I cringe." Sections, cards, headings and text are simply there when the visitor scrolls to them, and the hero is there on load. No reveal-on-scroll, no staggered card entrances, no hero text that rises in, no photo that fades, zooms or slides in (on load, on scroll or on hover), whatever a template or library offers. Motion belongs to what the visitor does (press, hover, open, switch, drag) and to things the page genuinely changes (the current section, a live open-now status).

**Also not done:** no bouncing, no springy overshoot on page elements, no parallax, no scroll-jacking, no scroll-linked video, no counting-up numbers, no typewriter text, no animated gradients, no cursor followers, nothing that loops (the live-status dot below is the one exception). Those read as effects, and the plan owner asked for "nothing crazy".

## 2. The motion tokens

Put these in `:root`. Use these curves for everything; for durations use these tokens or the values the recipes in §4 give, and nothing else:

```css
--ease-out:cubic-bezier(.23,1,.32,1);    /* things arriving or settling */
--ease-move:cubic-bezier(.32,.08,.24,1); /* things moving on screen: tab thumbs, indicators, accordions */
--ease-sheet:cubic-bezier(.32,.72,0,1);  /* panels and bars sliding in */
--ease:cubic-bezier(.25,.1,.25,1);       /* colour, background and opacity on hover */
--ease-in:cubic-bezier(.55,0,1,.45);     /* things leaving, always faster than they arrived */
--t-press:.16s; --t-hover:.24s; --t-move:.42s; --t-enter:.9s;
```

- **Arriving is slower than leaving.** A panel slides in over 0.5s and out over 0.22s. A visitor watches things arrive and wants departures out of the way.
- **Small distances.** Panel steps move 12px, menu links 14px, a case swap 6px. Movement you notice as a distance is too much.
- **Long tails, not long waits.** The ease-out curve does most of its movement in the first third, so even a 0.5s panel feels quick and then settles.

## 3. Where motion goes, and how much

Match motion to how often something happens:

| How often | Examples | Motion |
|---|---|---|
| On load and on scroll | Hero, sections, cards, text | None. Content is already there. |
| Once per visit | Slider hint | One gentle nudge, never repeated. |
| As images arrive | Lazy photos | None. The photo appears on its placeholder. |
| Occasionally | Panels, menu, accordion, tab change | Standard transitions (0.4 to 0.5s in, about 0.22s out). |
| Often | Hover, press, focus | Colour and tiny movement only, 0.16 to 0.24s. |

## 4. Component recipes

These recipes come from an earlier Standard build. Copy the approach, not the exact numbers, when a site needs something different. Code taken from `../essential-redesign/references/patterns.md` or `assets/pitch-compare.html` keeps its behaviour but not its timings: retime it to this file's curves and durations.

- **Header:** sticky, translucent with `backdrop-filter:saturate(1.8) blur(20px)`, a solid near-white fallback without blur support. Over a dark or colour-field hero, the header takes the hero's own colour while it sits over the hero (or the hero runs up under it), so there is no seam; the light glass starts once the page scrolls past. Only when the logo still reads on that colour (a light version of it exists, or its colours are clear on the dark): a full-colour logo that fades into the hero keeps a light header, and the hero meets it as a clearly different colour (`composition.md` critique item 13). A hairline fades in once the page scrolls (0.3s).
- **Current-section indicator:** one pill behind the nav links that slides to the section in view (`--ease-move`, `--t-move`), rather than a background snapping from link to link. Position it with `transform` from the link's `offsetLeft` and width. Place it once without a transition, then turn the transition on, so it never slides in from the left edge on load. Recompute on resize and when fonts load.
- **Hero and sections:** no entrance at all. They are on the page, fully visible, from the first paint.
- **Images:** no fade, no zoom, no script. Below the first screen they load with `loading="lazy"`; every image has width and height set, sits on a placeholder background in the photo's own main colour (so a slow photo arrives as a block of its colour, not a white hole) and never shifts the layout.
- **Buttons and cards:** colour, border and shadow change over 0.24s with `--ease`. Arrows nudge 3px on hover. Press scales to 0.97 (buttons), 0.985 (cards and options), 0.94 (icon buttons) over 0.16s. Cards don't lift and their photos don't zoom: a row or card shows it can be pressed by a tint behind it and its arrow moving 3px, in the hover media query. A button's fill can rise from the bottom edge on hover (a pseudo-element moving with `transform`, 0.42s on `--ease-out`), which reads as finished without moving the button.
- **Text links:** the underline fades in (`text-decoration-color` from transparent), it doesn't snap.
- **Segmented tabs:** a thumb slides behind the selected tab (`--ease-move`, `--t-move`), sized and placed from the tab's box. The selected tab's text colour fades. Give the selected tab the thumb's colour as its own background too, once the thumb has arrived (or always, with the thumb on top), so a contrast check reads the text against the colour you see. The new panel fades in and rises 6px over 0.5s. Selecting the tab already selected does nothing. On phones every tab fits one row at 360px: give each a short label there (one or two words, with the full label as its `aria-label`) rather than a row that scrolls off the screen edge, which reviewers read as cut off.
- **Compare slider:** the knob grows to 1.06 on hover and 1.12 with a deeper shadow while held. The range input has `touch-action:pan-y` so a phone visitor can still scroll past it. The first time the slider is half in view it sweeps once, as `assets/pitch-compare.html` does: the new screen, then today's, then it rests in the middle, so the owner sees both whole before choosing where to drag. The sweep stops the moment the visitor touches it and never runs again; with reduced motion it simply rests in the middle.
- **FAQ accordion:** where the browser supports `::details-content`, the answer opens by height (`interpolate-size:allow-keywords` on `html`, `block-size` 0 to auto with `--ease-move`) and fades in; the plus turns 45°. Elsewhere it opens instantly, which is fine.
- **Slide-over panel:** slides in over 0.5s on `--ease-sheet`, the scrim fades over 0.4s; it leaves over 0.22s on `--ease-in`. The script's close delay matches the exit time. Menu links rise 30ms apart as the menu opens. Form steps slide in 12px as they change.
- **Phone action bar:** same blur as the header; slides up over 0.5s on `--ease-sheet`, away over 0.24s.
- **Live status:** where the hours are confirmed, `assets/open-now.js` shows "Open now", "Closing soon" or "Closed now" with the next change, in the business's own time zone, wherever the page has a `[data-now]` element: the first screen and beside the hours, no more (`composition.md` §8; the gate counts it). Word it in the business's voice with the script's `say` option; the default wording is the same on every site. The dot beside it may pulse gently while open (a ring fading out every 2.4s): it shows something live, so it is the one loop allowed. Keep the ring inside the text column (give the dot a small left margin), or it pokes past the page's edge on phones.
- **Moving between pages** (a page set): `@view-transition{navigation:auto}` with a quick crossfade on the root (the old page out in 0.16s, the new one in over 0.28s on `--ease-out`), so the site feels like one place. Don't give an element its own `view-transition-name` if it or anything inside it uses `backdrop-filter`: the name makes it a backdrop root and its blur stops working.
- **Smooth scrolling:** `scroll-behavior:smooth` on `html`, inside `prefers-reduced-motion:no-preference`, with `scroll-padding-top` matching the header.

## 5. Reduced motion

- Add `.motion` to `html` in a tiny script in the head, before the stylesheet, only if `prefers-reduced-motion: reduce` doesn't match. Every keyframe and nudge is written under `.motion`, so without it nothing moves.
- Under `@media (prefers-reduced-motion:reduce)`, limit `transition-property` to opacity, colour, background, border, shadow and underline colour, shorten animations to nothing, turn off smooth scrolling and drop the press scales. Fades and colour changes stay, because they help without moving anything, at 0.3s or less (the states script fails a longer one).
- The script reads the same preference before any timed close or scroll.

## 6. Keeping it fast

- Animate only `opacity`, `transform`, `translate` and, for the accordion, `block-size` on the details content. Never animate `top`, `left`, `margin`, `padding` or `box-shadow` on large areas while scrolling.
- No scroll listeners for indicators or the slider hint; use IntersectionObserver. The one scroll listener allowed (the header hairline) is passive and only toggles a class.
- No animation library. The whole motion layer is CSS plus about 40 lines of script.
- No `will-change` left on permanently.
- The hero photo never starts invisible, so the largest paint isn't delayed. Hero text animations start at 0 to 0.24s.
- Content is visible with JavaScript off, and a reload halfway down shows everything.

## 7. Polish details that aren't motion

- `-webkit-font-smoothing:antialiased`, `text-rendering:optimizeLegibility`, `text-wrap:balance` on headings, `text-wrap:pretty` on paragraphs.
- A text selection colour from the palette (a light tint of the action colour).
- `-webkit-tap-highlight-color:transparent` on links, buttons, summaries and labels, because every one of them has its own press state.
- `user-select:none` on buttons, so a double-tap doesn't highlight the label.
- Focus rings stay crisp and visible; they don't animate.

## 8. Motion check

Run after the critique list, on a desktop and a phone-sized window:

1. Does every animation have a job, and is nothing looping, bouncing or counting?
2. Is every section, card, heading and photo simply there when you scroll to it, with nothing fading, zooming or sliding in, and no photo zooming on hover?
3. Are only the curves in §2 used, and only the §2 durations or the values the §4 recipes give?
4. Does anything make the visitor wait before they can click or scroll?
5. Do leaving animations run faster than arriving ones?
6. On a phone, does a tap ever leave a card in its hover state?
7. With reduced motion turned on, is everything visible, with no movement and the fades still there?
8. Does a reload halfway down show everything, with nothing stuck invisible?
9. Do the nav indicator and tab thumb start in place on load, without sliding in from the left?
10. Can the visitor scroll the page on a phone while a finger is on the compare slider?
