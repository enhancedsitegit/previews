# Craft: what makes it look professionally made

These rules come from real makeovers and the reviews they went through. They describe *how well* things are made, not *what they look like*. The look comes from the business (SKILL.md step 4).

## Contents

1. Type
2. Colour
3. Layout and rhythm
4. Photos
5. Components
6. States
7. Motion
8. Typesetting details
9. Speed
10. Accessibility
11. Generic defaults to avoid
12. Critique list (step 8)

## 1. Type

- **At most two families.** Choose them for this trade and brand.
  - Write down why each fits: the wordmark's era, the trade's signage, the tone of the reviews.
  - Avoid the families you reach for on every project.
  - Self-host woff2 with `font-display: swap`.
  - **Getting the files:** use open-licence families (Google Fonts or Fontsource).
    - The quickest route is `npm pack @fontsource-variable/<family>`, or `@fontsource/<family>` for static weights. Unpack it and copy only the Latin woff2 files you need into `assets/fonts/`.
    - Keep the licence (OFL) file alongside them.
- **Set a real scale.** Give each role a size on phone and desktop, for example:
  - hero 40 / 60;
  - section heading 32 / 44;
  - card title 21 / 24;
  - body 17 / 18;
  - small 15.

  Nothing goes below 13px.
- **Headings:**
  - line-height 1.05–1.15 with slight negative tracking at large sizes;
  - `text-wrap: balance` on the base rule, not inside a media query;
  - a `max-width` in `ch` so the hero headline breaks into 2–3 good lines.
- **Body:**
  - line-height about 1.6;
  - about 60–70 characters per line;
  - `text-wrap: pretty`.
- **Sentence case everywhere.** No tracked ALL-CAPS labels above headings.
- **Use one weight per role.** Bold inside body text marks the one sentence a reader should catch, such as the strongest line of a review.
- **Look at the digits before you commit to a face.** The phone number and the dates are some of the most-read text on these pages. Set them in the chosen body face. A slashed or dotted zero, or a hooked 1, makes a phone number look like code.
  - Some faces offer a plain zero through a stylistic set.
  - If yours doesn't, set numbers in the other family, or choose another face.

## 2. Colour

- **Take it from the business:** logo, signage, vehicles, uniforms, premises. Name 4–6 tokens:
  - a dominant brand colour;
  - a support colour;
  - one action colour;
  - an ink and a muted text colour;
  - one tint for alternate sections;
  - hairlines.
- **Keep the action colour for the primary action only.** People learn that this colour means "do this".
  - The logo or wordmark may use it too, when that is how the brand looks.
  - Don't use it for other links, icons, labels or decoration.
- **Use colour in flat fields that reach the screen edges.** Give the page one dominant band in the brand's deep colour, where the strongest evidence lives.
- **Check contrast:**
  - 4.5:1 for text;
  - 3:1 for large text and for borders that carry meaning;
  - muted text checked on every background it sits on.
- **Watch brand pairs that drift into a theme.** Red and green can read as Christmas; orange and black as Halloween. Use plenty of white and a deep, near-neutral version of one of the two colours.
- **When the brand's action colour is pale** (yellow, lime, light orange):
  - it fails as text or as a button edge on white;
  - put dark text on it;
  - on light sections give the button a dark 1–2px edge, or use the deep brand colour for buttons and keep the pale one for dark bands;
  - check it against every background it sits on.
- **Pale accent on a near-black page reads as a stock look** (section 11). If the brand is dark plus bright, warm or cool the dark, and keep most sections light, so the bright colour stays rare.

## 3. Layout and rhythm

- **Vary section weight.** A page where every section is "heading + row of boxes" reads as a template. Mix:
  - one dominant dark band;
  - plain-text sections;
  - one heavy component, usually around the main action;
  - one photo-led section.
- **Spacing:**
  - a 4/8px rhythm;
  - section padding of about 72–120px on desktop and 56–72px on phone;
  - content up to about 1200px wide;
  - side gutters of at least 20px.
- **Alignment:** left-align text. Centre only one or two set pieces, such as a closing phone number. Columns in a row end together.
- **The hero:** one message, two actions and one proof line, plus the strongest real photo.
  - Don't put stat strips, badges or pickers in the hero.
  - On phones, the primary action goes at full width with the secondary below or beside it. All of it must be visible together with the proof, without scrolling.
  - The order comes from what the proof is:
    - a rating or credential sits as a line near the headline;
    - a photo that is itself the proof (finished work, a before and after) can lead the screen, with the headline and actions under it.
  - If it doesn't all fit in 390×664, cut in this order:
    1. the line under the headline (on phones you can move it below the actions instead of cutting it);
    2. the quote, shortened to its strongest clause;
    3. the photo's height, cropped to a wider strip;
    4. the headline, made shorter.
  - Never cut the primary action or the proof.
- **Lower sections are as finished as the first.** Reviewers scroll.
- **Use the desktop width.** A single narrow column, such as a list of steps, leaves half a 1440px screen empty and looks unfinished. Put what belongs with it alongside, such as a photo, a quote or the related facts, or narrow the section so the emptiness reads as margin.
  - A grid with an odd item out leaves a hole, for example five rows in two columns. Let the last item span both columns, or use a list.
- **Don't state the same fact twice in one view.** Count how often the page repeats the phone number and the hours. Keep them in the header or bar, the hero, the contact section and the footer.

## 4. Photos

- **Real photos of their work, place and people beat everything else.** Never use stock or AI imagery.
- **Size:**
  - the file is at least 1.5× its displayed width;
  - if it's smaller, show it smaller rather than soft;
  - never upscale a photo and present it as a better one;
  - small files usually break at tablet widths (about 560–960px), where a one-column layout stretches photos wider than on a phone. Cap each photo with `max-width` at its usable width, or go to two columns earlier.
- **Crop with care.** Remove photographer shadows and clutter at the edges, and keep the subject's focal point inside every aspect ratio you use.
- **Captions say only what is visible,** for example "New water heater and copper venting". Never caption with something you don't know, like a town, a date or who did it.
- **Missing a photo?**
  - Don't show placeholders to the public.
  - Design the no-photo state to look finished: strong type, a finished monogram seal for a person, a quote instead of an image.
  - Ask for the photo in Facts to confirm.
- **Format:** WebP at about q78, with `width` and `height` set, lazy below the fold.
  - Make a second, smaller size only when the photo is wide enough to need one, about 1,000px or more. A photo under that gets one file at its full usable size.

## 5. Components

Build only the components your decision table calls for. When you build one, build it to this standard.

- **Header:**
  - compact and sticky;
  - the logo at a size where its text is readable;
  - the primary action always present;
  - a subtle edge once scrolled;
  - on phones: the logo, a compact primary-action button and a menu button, with the menu as a slide-over panel listing the sections and the actions.
    - The compact button is a short word ("Call", "Book", "Estimate").
    - Use an icon alone only for a phone call, which the phone icon says by itself.
    - Check that the logo and both buttons fit at 360px.
- **Review cards:**
  - **Structure:** name, then the job or service if you know it, then stars with source and date on their own line, then the review with its strongest sentence in bold, then "Read on Google" (or the source) linking to the original.
  - **The name is shown as the source shows it.** That might be a full name, a first name and initial, or a survey handle like "JaneK". If the source has none, write what it writes ("Anonymous").
  - **No page for each review** (surveys, a printed list)? Leave out the per-card link. The source and date line is enough, and one "More reviews" link to the source's page goes after the cards.
  - **Same structure and equal height** in every card. Clip long reviews.
  - **On phones,** a horizontal snap row with the next card peeking in.
  - **Topic filters** only if there are enough reviews for each topic (at least 4).
  - **Never start a meta line with a separator.**
- **Services:**
  - Usually rows or short lists that act, not a grid of identical icon cards.
  - Each row opens the action with that service already filled in.
  - Group services the way customers think about them.
- **People:**
  - Names and roles only if confirmed. Use their own words or a customer's line about them.
  - With no photo, a finished monogram seal in the brand's display face, never a grey silhouette.
- **Offers and prices:**
  - exactly as published, and only if they say what you get and nothing suggests they ended (see "Offers and discounts" in the honesty rules);
  - terms shown;
  - visible early if customers in this trade expect prices.
- **Process ("what happens when you get in touch"):**
  - only if the steps are real;
  - numbered only because it is a sequence;
  - each step backed by a customer's sentence where possible.
- **Credentials:** licences and memberships with numbers. Link to the official lookup if one exists.
- **Location and hours:**
  - **Link to Google Maps with Google's Maps URLs.** They need no key and open the Maps app on phones. Put the business's name and full address after the `=`, URL-encoded:
    - Directions: `https://www.google.com/maps/dir/?api=1&destination=`
    - The place itself (for the address text): `https://www.google.com/maps/search/?api=1&query=`
    - Include the name, so the link lands on their own listing and not on a list of nearby businesses. If the facts give their own Maps link, you can use that for the place.
  - **A map in the location section, when customers come to the business.** The Directions link gets people there; the map answers the question they have before deciding, "is this near me?", which an address alone doesn't answer for someone new to the area.
    - Put it right under the address and the Directions button, in the section where the page answers "where are you?". Never in the hero, and never instead of the Directions link: the link is what phone visitors tap, and a map at the top slows the first screen and pushes the main action down.
    - Use Google's embed, loaded only when the visitor scrolls near it:
      ```html
      <div class="map"><iframe src="https://www.google.com/maps?q=NAME%2C+FULL+ADDRESS&amp;z=15&amp;hl=en&amp;output=embed"
        title="Map showing NAME at STREET, TOWN" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe></div>
      ```
      If the owner sends their own embed code (Google Maps, Share, Embed a map), use its `src` instead, and list "send your Google Maps embed code" in Facts to confirm either way.
    - `loading="lazy"` keeps it out of the first load. The `title` names it for screen readers. The address text and Directions button stay beside it, because the map can't be read aloud or tapped into a route as easily.
    - Give its box a fixed shape so nothing jumps when it loads: full column width, about 4:3 on phones (`aspect-ratio:4/3`), a taller box on desktop where it can sit beside the address and contact details. Same corner radius and border as the photos. Give the box a quiet background colour, so it reads as a box if the map is slow.
    - The map is a tab stop, but an iframe never matches `:focus` or `:focus-visible`, so no CSS-only ring will show on it. Mark it by script while it holds focus, and round the iframe itself (`border-radius`) rather than clipping the box with `overflow:hidden`, which would cut the ring off:
      ```js
      var f = document.querySelector('.map iframe');
      if (f) { var mark = function () { f.classList.toggle('in-focus', document.activeElement === f); };
        addEventListener('blur', function () { setTimeout(mark, 0); }); addEventListener('focus', mark);
        document.addEventListener('focusin', mark); document.addEventListener('focusout', function () { setTimeout(mark, 0); }); }
      ```
      with `.map iframe.in-focus{outline:3px solid <focus colour>;outline-offset:4px}`.
    - On phones, Google's embedded map asks for two fingers to move it, so it doesn't trap one-finger scrolling.
    - Seen from a cloud machine, Google may refuse a few map tiles ("your network may be sending automated queries"), leaving grey "no imagery" squares in your screenshots. That is the machine's network, not the page; `scripts/check.js` lists such refusals apart and doesn't count them.
    - If the business comes to the customer, no map of the shop. Name the towns served in words.
  - Hours are written once from one source.
  - For businesses customers visit, mention parking, transit and accessibility if known.
- **FAQ:** native `<details>`, with questions taken from the reviews and the facts, never invented.
- **Closing band:** one strong restatement of the primary action in a dark or brand field.
- **Footer:**
  - contact details and hours first;
  - links to the sections;
  - licences;
  - the preview line.
- **Sticky phone bar:**
  - two or three actions;
  - appears after the hero buttons scroll away;
  - hides over the closing band, the footer, forms and open panels;
  - anything a tap reveals must land above it.
- **Forms and booking panel:**
  - **The panel:** a slide-over (full screen on phones) built on `<dialog>`, with a scrim. It traps focus, Esc closes it and focus returns to whatever opened it.
  - **The steps:** a few short ones that start from the problem, echo the visitor's answers, and say "Step 2 of 3".
  - **Choice steps:** one tap target per option, at least 56px tall, in one column on phones.
  - **The urgent option:** reveals a callout steering the visitor to the fastest channel, with its button.
  - **Fields:**
    - visible labels;
    - 16px inputs;
    - checked on blur;
    - the error clears as soon as it's fixed;
    - on submit, focus moves to the first error.
  - **Success:** repeats what they entered (phone number formatted) and says what happens next. In a preview, a small note says nothing was sent.

## 6. States

Every interactive thing gets designed states:

- **hover:** quiet, about 150–200ms;
- **pressed:** 1px down and darker; never a `filter`;
- **focus-visible:** a ring in the brand's dark colour on light bands and white on dark bands, never the error or action colour;
- **selected:** a tinted fill, a 2px brand border and bold text;
- **disabled**, where needed;
- **error:** an outlined group, an icon and a message saying how to fix it;
- **success.**

Screenshot the states nobody screenshots: menu open, empty submit, selected option, each step, success, a filter changed.

## 7. Motion

- **Durations:** 100 / 150 / 200 / 300ms.
- **Easing:** ease-out `cubic-bezier(.16,1,.3,1)` for things entering; ease-in `cubic-bezier(.7,0,.84,0)` for things leaving, which also leave faster.
- **Animate only transform and opacity.** No bounce, no elastic, no infinite decorative loops.
- **At most one orchestrated moment** on load, tied to the subject: for example, the hero photo settling and a review card rising.
  - Everything else moves only in answer to the visitor: panels, menus, filters, the bar.
  - Don't fade in every section on scroll.
- **Scroll reveals must never hide content.** If you use one, it must work when the page is reloaded halfway down.
- **Never animate a fact** (no count-ups).
- **Reduced motion:** one global rule removes transitions and animations, and resets hover transforms.

## 8. Typesetting details

- **Phone numbers never break.** Give each one a no-wrap class (`.nw{white-space:nowrap}`). If a component rule styles every span inside it, such as `.btn span{display:block}`, make the class win with a more specific selector, or use `style="white-space:nowrap"` on that one span. Use the same class for names and ranges that must stay whole, like "Dr. Reyes" and "2017–2021".
- **Join pairs that belong together with a no-break space,** such as "48&nbsp;years" and "Dec&nbsp;2026".
- **A button label is one span,** so the flex `gap` doesn't double up with a space.
- **Button labels stay on one line.** Give `.btn` `white-space:nowrap` and let the row of buttons wrap (`flex-wrap:wrap`) rather than the words inside one. A two-line "Book an / appointment" next to a one-line neighbour looks broken. If a label is too long for a 360px phone, shorten it.
- **No line starts with a separator.** Put meta details on their own lines, or draw separators in the gap so they disappear when a line wraps.
- **Avoid "A · B · C" strings and "→" glued to link text.**
- **Use curly quotes and apostrophes**, an en dash for ranges, and correct case for names.

## 9. Speed

- **First load:** about 500 KB and 10 requests at most. A good result is under 400 KB.
- **The hero image** has `fetchpriority="high"` and is at most about 250 KB. No image over about 200 KB anywhere else.
- **No layout shift.** Images have dimensions; fonts swap; nothing is injected above the content.
- **No third-party scripts.** Reviews are written into the HTML, not loaded from a widget.

## 10. Accessibility

- **A skip link,** one `h1` and headings in order. When the skip link shows, its ring must contrast with what is really behind it, which is usually the header, not the page. The states script samples the page just outside each control to measure this.
- **Landmarks:** `header`, `main`, `nav` and `footer`.
- **Alt text on every content image.** Decorative images get `alt=""`.
- **Tap targets of at least 44px.** An inline text link can reach that with padding and a matching negative margin.
- **Keyboard:** every control is reachable in a logical order with a visible ring.
- **Live regions** for filter results and form errors.
- **Star ratings** carry `aria-label="5 out of 5 stars"`.

## 11. Generic defaults to avoid

Avoid these unless this business's own brand really is one of them:

- **Stock looks:**
  - a cream background with a serif headline and a terracotta accent;
  - near-black with one acid or neon accent;
  - navy with amber;
  - purple gradients.
- **The SaaS card kit:** identical rounded cards with grey shadows and gradient washes. Also one radius on everything regardless of hierarchy.
- **Broadsheet styling:** hairlines and zero radius everywhere.
- **Label tells:**
  - tracked ALL-CAPS eyebrows above headings;
  - "WORD — fragment" labels;
  - monospace data labels;
  - 01/02/03 markers on things that aren't a sequence;
  - one coloured or italic word in a headline.
- **Number tells:** a "by the numbers" strip of big stats in the hero, and count-ups.
- **Motion tells:** fade-and-rise on every section, hover lift on every card.
- **Filler:** emoji icons, slogans, and vague copy like "Quality you can trust".

## 12. Critique list (step 8)

Look at the screenshots and answer each question honestly.

1. **First phone screen.** Does it answer the top row of the decision table? Is the primary action visible without scrolling at 390×664, with the proof? At 360×640 (a small phone), is the primary action still visible? Is there visible *proof* (a rating, real work clearly in view, a credential), not only claims?
2. **Can a visitor act from anywhere?** Is a call or book link reachable at every scroll position on a phone? If customers come to the business, can they open it in Google Maps in one tap from the first phone screen, and from the bar while scrolling? Is there a lazy-loaded map under the address in the location section?
3. **The sameness test.** Would this page fit another trade with the names swapped? Compare your first phone screen with the description in `example-tony-marzano.md`. Is it the same composition with new words?
4. **One dominant band and one signature,** with everything else quieter. Is any section the same weight as its neighbours, three times in a row?
5. **Generic tells** (section 11): any left?
6. **Photos:** sharp, real, captioned truthfully, cropped well, never above their usable width?
7. **Type:** hero headline in 2–3 good lines, comfortable body line length, no orphaned single words in headings, phone numbers unbroken?
8. **States:** every one designed and screenshotted?
9. **Honesty:** every claim traceable to the inputs? Reviews verbatim? Unconfirmed facts off the page?
10. **Checks:** does `check.js` report no errors, no sideways scroll, no tap targets under 24px, contrast passing and the critical first load under budget? Does the states script pass, and do `focus-light.png` and `focus-dark.png` show a ring you can see at a glance?
11. **The page's last screen on a phone:** does the footer run to the bottom edge, with no strip of another colour under it?
12. **Desktop at 1440:** does any section leave half the width empty, or a grid with a hole in it?
13. **Does it read as current?** Find any date on the business's own facts (team, photos, services) that makes the new site look old on its first day. Dates belong on reviews and press.

Fix what fails, re-run `check.js`, then stop.
