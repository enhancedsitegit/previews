# Design: the base and the craft

This file is what makes the page beautiful whoever it is for: white ground, their colour, whole bright photos, plain bold type, everything finished. `direction.md` is what makes it theirs. `pages.md` has the page set; `motion.md` the motion layer.

## Contents

1. The bar
2. Their identity
3. Type
4. Colour
5. Photos
6. Proof
7. Services, the work and the proof piece
8. People and process
9. Header, closing, footer and phone bar
10. Location and hours
11. Layout and finish
12. Tells
13. The critique list

## 1. The bar

Hold every screenshot against the best local-service sites you know, on the phone. What they share is simple, and it is what people mean by a beautiful site:

- **White, their colour, and photos.** The page is white. Colour comes from the logo, on the buttons, a few words and one or two full bands. The rest of the colour on the page is in the photographs.
- **Whole, bright pictures.** As wide as the column on a phone, softly rounded, nothing written over a face, nothing cut off. Someone looking at you, or at what they care about.
- **Plain words, set big and bold.** The headline says the trade, the town and the reason. Nobody has to work it out.
- **A steady rhythm.** Heading, a line or two, a picture. The same few forms, the same space between them. You could scroll it half asleep.
- **Two or three things you'd never see anywhere else** (`direction.md`), which is why you remember it.

| Quality | Check on your screenshots |
|---|---|
| **Beautiful at a glance** | Shrink the whole phone page to a strip 200px wide. Is it calm, bright and balanced? Does any part look heavy, muddy or crammed? |
| **It makes the case** | Read only the text of the first two phone screens aloud. Would you call? |
| **Theirs** | The opening, the signature and one more section pass the swap test (`direction.md` §2). |
| **People and feeling** | Cover the words: does the first phone screen make you feel something? |
| **Finished** | The gates pass, and the screenshots survive a close look at 200%. |

When beauty and cleverness disagree, beauty wins. An owner forgives a plain section and never an ugly one.

## 2. Their identity

- **Collect it** (`gather.md` step 5): the logo and how the name is written; the sign, storefront, van, uniforms; the inside of the place; the founding year; the words of the trade; what customers praise.
- **Keep the logo whole,** as they use it, on white. Never redraw it, crop it or retype the name beside a fragment: owners notice a changed logo before anything else. Borrowing a shape or a line from it for the motif is fine; the logo itself stays as it is. Show a raster logo at no more than half its file width (phones have two or three pixels per point), and put "send us your logo file" in Facts to confirm. Only when no usable file exists, set the name in the headline face.
- **Not a mood they don't have:** no italic serifs, gold, seals or script for a garage; no dark tech look for a florist. When they do own a gold script logo, it stays in the logo.
- **Marks are forms, not claims.** A colour that means something in their material (green for "passed") keeps that meaning.

## 3. Type

- **One family, two at most.** A clean, friendly face with real weight in its bold, close in feeling to the lettering in their logo: round logo, rounder face; square logo, squarer face; a shop with a carved old sign can carry a sturdy slab or serif in its headlines, with a sans for the text. `python3 scripts/history.py show` lists good open-licence faces by feeling, without the ones recent builds used. Set the headline in three of them before choosing.
- **Sizes.** Headline 36 to 42px on a phone, 56 to 72px on a desktop. Section headings 30 to 34px and 42 to 50px, all the same. Text 17 to 18px, line-height 1.5 to 1.6. Small print 15 to 16px, nothing under 14. That is the whole scale.
- **Headline:** bold (600 to 700), line-height 1.05 to 1.12, tracking about −0.02em. Three lines on a phone, four at most; two or three on a desktop. Longer than that, and the claim needs cutting. It is one block, read in one go: never split around a photo or into two columns, however well the halves match the picture.
- **Its strongest words may take the brand colour:** the ones that carry the reason, in one place, never a random word.
- **The lead** is one short paragraph, 17 to 19px on a phone, 19 to 21px on a desktop, in a softer ink. Two or three lines.
- **Short paragraphs everywhere.** On a phone three or four lines, then a picture, a heading or space.
- **Sentence case.** No tracked capitals, no small label above every heading. `text-wrap:balance` on headings, `pretty` on paragraphs, lines under about 65 characters.
- Self-hosted woff2 (variable where there is one), `font-display:swap`, the licence beside the file.

## 4. Colour

Decide it once, in this order, and don't add to it later:

1. **Ground: white.** Text sections alternate at most with one very pale tint of the brand colour (around 3 to 6% of it). Never cream, grey or beige by habit, and never a coloured ground for the whole page.
2. **The brand colour,** taken from the logo with a colour picker, darkened just enough to hold white text. Buttons, links, a few headline words, the motif.
3. **One or two full bands** of it on the home page, white text on them, for the thing that deserves the volume (the reviews, the signature). Not next to each other.
4. **Their second colour,** if the logo has one, in one job: the action, or the motif, or one band. When the logo has a red and a blue, the red can be the action.
5. **Ink:** a very dark version of the brand colour for headings and the footer, a softer grey of the same family for text.

- **A logo without colour** (black, grey, gold on black): take one colour from something of theirs a customer would recognise (the front door, the awning, the uniform, a wall, the cloth they are known for), and ask the owner about it in Facts to confirm.
- **Two hues and their neutrals.** Stars are gold, and a scale that means something (green, yellow, red) keeps its colours in its own section. Every other colour comes from the photos.
- **A bright yellow, orange or lime** is beautiful as a band with dark text on it or as a stripe, and unreadable as text on white. Use it that way round.
- **Contrast** for every pair in use, at every width: 4.5:1 for text, 3:1 for large text and controls.
- **Squint at the whole page:** mostly white, the photos bright, the brand colour in a few clear places. If it looks tinted, striped or patchy, take colours out.

## 5. Photos

The photos make or break the page. Choose them before the layout.

**Where to look, in this order:** the pictures on their current website first (they chose them, and a warm photo of a person there is often the best thing they own), then their Google listing, then their social pages. Leave out any that look AI-made: melted hands, letters that aren't letters, skin like wax. A picture on their site that is plainly a stock photo may be used again, since they already use it: never captioned as their customer or team, with "do you hold the licence for these photos?" in Facts to confirm.

**Choose on the contact sheet** (`scripts/photo_sheet.py`), at the size each will be shown:

- **A person or an animal, looking happy or cared for,** leads. A customer glad to be helped, the owner with a dog, hands finishing the work, the finished room with light in it. A building, a car park, an empty workshop or a tool never leads unless people travel to see it.
- **Bright and clear:** daylight, a simple background, eyes visible. A dark or cluttered photo makes the whole page look cheap; one fewer photo is better than one bad one.
- **About them,** and about what it sits beside.
- **Close-up snapshots** (a pulled face, a mask, a phone at arm's length) can be charming beside the words about that person further down, never in the opening.

**Show them whole.**

- **Full column width on a phone,** half the page or more on a desktop, one corner radius for all of them. Small photos in corners, overlapping piles, thin slices and collages look like clutter.
- **Keep the photo's own shape,** or close to it (4:3, 1:1, 4:5). A box that hides more than about a third of the photo is the wrong box. In CSS every `img` has `height:auto`, or an `aspect-ratio` with `object-fit:cover`; width and height attributes alone stretch it.
- **Nothing on top of it.** Text over a photo only where the photo has a real quiet area (a plain wall, sky), and on a phone put the photo above the words instead. No dark overlay to make text readable, no badge or card across a face.
- **The motif's shape is the exception** (`direction.md` §3): a mask or a curved edge from their logo is part of the design. Faces stay whole inside it.
- **Faces:** the whole head with space above it, at 390 and at 1440. Set `object-position` on the face; use a `<picture>` source when the phone needs another crop.
- **Between any two photos** on a phone, less than about two screens of anything else.

**Never larger than the file allows.** The file is at least 1.5 times as wide as the photo is shown, in CSS pixels: a 1500px file can fill 1000px and no more. `photo_sheet.py` prints each file's limit, `photo_set.py` never enlarges, and the gate flags any photo shown above its size, at tablet widths too: two columns at 1024px often show a photo larger than four at 1440. This limits the openings you can build: a photo to the edges at 1440 needs a file about 2200px wide. A file can be wide enough and still soft (upscaled, a video still, out of focus): look at every large photo at 100% on the screenshot, and show a soft one smaller.

**When every photo is small** (most under about 600px wide, as copies from listings often are): a 600px file still fills the column of a phone well enough. On a desktop show it at 400px or less, in a set or beside text, and let the motif and the type carry the scale. Ask for the originals in Facts to confirm: the phone photos behind them are usually several times larger.

**Crop with intent.** Crop out what pulls the eye at an edge and isn't the subject. Decide each photo's ratio and focal point in `photos.json`, so the set reads as one. Licence plates, screens and paperwork with names, and a recognisable customer in someone else's photo stay out. Scans are cropped inside the scan.

**A set of portraits** works when they match: same crop, same distance, faces on one line. Uneven walls behind them can be evened out in exposure and white balance, or set on a flat pale brand colour with `mix-blend-mode:multiply` when the wall is already white. Never cut people out by hand. A portrait is at least about 110px wide on a phone inside a line-up and 160px anywhere else.

**Grade them as one set:** `python3 scripts/photo_set.py <photo-dir> <out-dir> --plan photos.json` corrects exposure and white balance gently, crops around each focal point and writes WebP at every width the file can fill. Turn the correction off for any photo where it would change the colour of the work. No photo appears twice on a page, and none is shown large on more than two pages.

**A face painted on their own van or sign** is part of that van or sign: show the whole thing as theirs, never crop to the face as if it were someone who works there.

**When they have no good photo of people,** anywhere. A licensed stock photo of a customer moment may carry the opening and at most one more place: a real-looking person in the situation their customer is in or wants (a driver back on the road, a family with their dog, a client relaxed in the chair), right for the trade, the region, the season and their customers. Natural light and a candid moment; no one posing at the camera with a tool, no thumbs-up, no headset, no logos, nothing a competitor's site is likely to use as its banner. Take it only from a source you can reach properly: licensed photos the studio gave you, or a stock library's API with a key saved on this environment. A library that challenges automated visitors is blocked (`gather.md`). Record the source, the photographer, the licence and the link in DESIGN.md. It is never captioned, never described as their customer, team or premises, and never has their logo added; "send us a photo of you at work or with a customer" goes first in Facts to confirm. With no stock source, use what they have of their own people, even small, beside the words about them; with none at all, let the words and the work lead and put the people photo first in Facts to confirm. The work means the finished result the customer enjoys (the warm room, the clean kitchen, the new steps), in two or three bright, simple photos; close-ups of equipment and cables are for people in the trade, small and further down.

**Never** AI images or another business's photos, and stock only as above. Every photo has alt text saying what it shows. Leave `decoding` at its default: with `async`, full-page screenshots can show blank boxes and hide real problems.

## 6. Proof

- **Proof sits with the reason it proves:** the sentence about the price beside the price, the review naming a person beside that person. A separate wall of praise is the weakest way to use it.
- **The rating** is a number, stars, the count and the source ("4.8 from 212 Google reviews"), linked to the listing, with the stars filled to the real figure (a gold row cut at rating ÷ 5 over a grey one), never five full ones for a 4.4. Early on the page as part of the case, and once more, designed, where the reviews are. The date read goes in DESIGN.md.
- **Reviews** are word for word, with name, year, stars and source, and look like someone else talking (quotation marks or a set-apart style). **Four to six on the home page,** each beside the thing it proves, most under 20 words: the most recent that say it well, years spread. A quote in every row of a list turns the list into homework; give the list its few words and let one quote speak for all of it. The rest go on the pages they belong to. With twelve or more readable ones, chips can filter them (`patterns.md` §5).
- **The owner's replies,** where they answer under their own name, shown under the review and credited, word for word. Few things say more about who stands behind the work. Store them in `reviews.json` (`reply`, `reply_name`, `reply_date`).
- **When every readable review is over two years old,** the rating stays compact and four to six short dated quotes carry the proof.
- **When only the rating is readable,** set the number large, with the stars, count, source and link, beside their own photos of the work.
- **Press, awards, credentials:** only what the inputs state, with source and year. Nothing that looks like a seal they don't have.
- **The business speaks, not the researcher.** How the reviews were read stays in DESIGN.md and the pitch.

## 7. Services, the work and the proof piece

**Services** take the form that fits how these customers choose (`direction.md` §5): by problem, in the words they'd use on the phone; by picture, when they judge by eye; by price, exactly as published; by room, season or animal. Five or six at most on the home page, then a link to the rest. Each one links to its page, the whole row or picture is the link, and it carries its service into the action where the system allows it (`?work=` on our form, or the booking system's own link).

**The work.** When customers judge by eye (hair, finishes, repairs, gardens, food), the home page shows at least six of the business's own photos, large, with captions that say what it is.

**The proof piece:** one thing on the site the visitor can use, built from the main reason, that shows it instead of saying it. It is what the owner will show people, and usually the signature of the home page (`direction.md` §4). It comes from the content: a before and after you drag; a price you can work out from their published list; their inspection explained on a real example; the team, to pick from; the work, filtered by what you have at home; a calendar of what to do when. Draw it with the finish of the rest of the site. It works by touch, mouse and keyboard, reads as plain content without JavaScript, and fits a phone screen (a price list may take two). Before-and-after: `clip-path: inset(0 0 0 var(--p))` on the after photo, an invisible `input type=range` over it driving `--p`, two photos from the same angle, neither enlarged. Team cards: every card complete, or the quote left out for all.

## 8. People and process

- **People:** portraits with names and roles, from the business's own pages. A review line naming the person says more than a bio. All with photos or none in a row; anyone without gets a line under it. Never initials in circles. Only people the business itself names; someone only customers name stays inside their quote.
- **Process:** steps only for a real sequence, where knowing it removes a worry. Walk-in and booking businesses need the policy instead (deposits, cancellations, walk-ins), in their words. Never a reply time or a duration they haven't stated.

## 9. Header, closing, footer and phone bar

- **Header:** white, one row, about 70px high on a phone and 88 on a desktop: the logo, the pages, and the phone number as clickable text on a desktop unless the opening has a Call button. It never wraps, and never shows an action that is already on the same screen: whatever the opening has a button for joins the header once the opening's own has scrolled away (`patterns.md` §2). Where most customers phone, Call stays one tap away on a phone all the way down.
- **Closing:** the action once more, with what happens next and, for visit businesses, the address. A warm photo, or the motif, on white, the pale tint or the brand colour. On every page except the booking or estimate page.
- **Footer:** a designed ending: name, address and phone exactly as on the Google listing, today's hours or a link to them, the page links, their social links, the preview line. No credits. It runs to the bottom edge.
- **Phone bar:** the actions the header doesn't show, once the opening's own have scrolled away. Hidden over forms, the closing, the footer and open panels. Everything fits at 360px, no `body` padding. Code in `patterns.md` §4.
- **Menus and panels:** `patterns.md` §3 and `pages.md` §3.

## 10. Location and hours

**For businesses customers visit:**

- **Google Maps links** need no key and open the Maps app on phones. Put the name and full address after the `=`, URL-encoded. Directions: `https://www.google.com/maps/dir/?api=1&destination=`. The place: `https://www.google.com/maps/search/?api=1&query=`. With the name included, the link lands on their own listing, not on a list of nearby competitors.
- **A map** under the address and the Directions link, in the location section: never in the hero and never instead of the link. It answers "is this near me?" for someone new to the area. Use Google's embed, lazy-loaded:
  ```html
  <div class="map"><iframe src="https://www.google.com/maps?q=NAME%2C+FULL+ADDRESS&amp;z=15&amp;hl=en&amp;output=embed"
    title="Map showing NAME at STREET, TOWN" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe></div>
  ```
  Give its box a fixed shape so nothing jumps (about 4:3 on phones, taller beside the details on desktop), the photos' radius and border, and a plain tint while it loads (no pattern). Round the iframe itself rather than clipping its box, and mark it while it has focus, because an iframe never matches `:focus-visible`:
  ```js
  var f = document.querySelector('.map iframe');
  if (f) { var mark = function () { f.classList.toggle('in-focus', document.activeElement === f); };
    addEventListener('blur', function () { setTimeout(mark, 0); }); addEventListener('focus', mark);
    document.addEventListener('focusin', mark); document.addEventListener('focusout', function () { setTimeout(mark, 0); }); }
  ```
  with `.map iframe.in-focus{outline:3px solid <focus colour>;outline-offset:4px}`. Put "send your Google Maps embed code" in Facts to confirm. From a cloud machine, Google may refuse the map tiles (grey squares, or a blank box): that's the machine's network, and `check.js` lists it apart. Check the `src` holds the right name and address, and judge the box by its shape and its tint.
- **Parking, the entrance, transit, accessibility:** only from the inputs. On a page set, the section links to the visit page.

**Hours** go in a table with today marked, written once from one source.

**"Open now"** only when the hours are confirmed: the Google listing and the hours block on their own site agree day by day (where the listing shows only some days, those days match). A stray old line elsewhere (an "open six days" in old copy) goes in Facts to confirm and doesn't block it; any disagreement between the two main sources does. Then show the hours as published, with no live claim, and ask. `assets/open-now.js` computes the status in the business's own time zone, with breaks, "Closing soon", the next opening and any holiday hours the listing shows (`dates`), in the status and in the hours table's rows (`data-day`); its comment shows the markup. When the listing shows holiday hours for some days, the hours still count as confirmed if the regular week agrees. Show it twice at most, where the visitor decides to come and beside the hours table: repeated in the closing and the footer, "Closed now" becomes the first and last thing a visitor reads. The gate counts it.

**For businesses that come to the customer:** the towns served, in words, and no map of the shop.

## 11. Layout and finish

**Layout**

- **One column width** (about 1120 to 1200px), 20px at the sides on a phone. Everything hangs on its edges, except full bands and the opening.
- **One space between sections:** about 72px on a phone, 112px on a desktop, everywhere. Inside a section: 12 to 16px from heading to text, 24 to 32px to what follows.
- **Balance.** Two halves end together or are centred on each other. No half-empty card, no row with a hole, no photo twice the weight of its text. A section's heading and what it heads share one alignment: both centred or both left. Nothing is right-aligned except numbers in a table, and no text leaves the page's side margins.
- **Phones first,** and composed: photo, heading, a line or two, the link. Nothing overflows at 320. Five or more choices become a list. Wide things get a phone form of their own.
- **Few controls:** two button styles, one height. Buttons for the main actions, text links elsewhere.
- **Nothing repeats:** no sentence twice on a page, no fact in three sections, no second hours table.
- **Six to eight sections** on the home page, **300 to 500 words** in all, and at most ten phone screens (8,400px at 390 wide). Past that it stops feeling calm and becomes something to read. Cut the weakest section before trimming every one.

**Finish**

- **One radius** for photos and cards, one for buttons. Hairlines where structure needs them; shadows only for what floats.
- **Icons:** one inline SVG set, one stroke weight, in the brand colour, where they help someone scan (a pin, a clock, a phone, the kind of job). Small drawings made for this business, in its two colours, are better still when you can draw them well. No emoji, no icon fonts.
- **Buttons:** at least 48px tall, one line, a label that says what happens. Other tap targets at least 44px.
- **States:** quiet hover, pressed (`motion.md` §4), a focus ring you can see on light and on dark, selected, error with how to fix it, success. Screenshot the ones nobody screenshots: menu open, empty submit, each step, a filter changed.
- **Typesetting:** phone numbers and prices never break; no-break spaces join pairs ("48&nbsp;years"); curly quotes, an en dash for ranges.
- **Speed:** each page's first load within about 500 KB; in a row of photos, the ones off the side of the screen load lazily. The opening photo has `fetchpriority="high"` and stays under about 250 KB at the width each screen loads (`srcset`); others under 200 KB, with width, height, a placeholder in the photo's own main colour, and `loading="lazy"` below the first screen. No third-party scripts.
- **Accessibility:** a skip link, landmarks, one H1 and headings in order, alt text on every content image, everything reachable by keyboard with a visible ring, live regions for filter results and form errors, `aria-label="4.8 out of 5 stars"` on ratings.
- **Forms** (`patterns.md` §6): visible labels, 16px inputs, checked on blur, focus to the first error. An urgent option steers to the fastest channel. Success repeats what was entered, and in a preview says plainly that nothing was sent.
- **Current on day one:** no date on the business's own facts that will make the site look old.

## 12. Tells

Each of these makes a page look generated or cheap. Look for them on your screenshots:

**Template:**
- a plain rectangle of a photo beside, above or behind the headline as the whole idea of the opening; the founding year set huge;
- the stock order: services, person, review band, steps, map, closing panel;
- a grid of identical icon cards; a row of four facts in cells under the opening; 01 / 02 / 03 on what isn't a sequence;
- a small label above every heading, a pill above the headline, three check marks under the buttons, a rating card stuck on a photo's corner;
- headings that name a part ("Our services", "Testimonials") where a point could stand; FAQ questions any business could answer.

**Convoluted:**
- a tinted page; more than two bands of colour; a band next to a band;
- a new layout in every section; a widget that needs instructions; a headline you have to solve;
- photos sliced, stacked, tilted, covered or tiny; a face cut by an edge;
- a theme (a ticket, a newspaper, a road sign) dressed over the whole page.

**Unfinished:**
- things that nearly line up; one column much longer than the other; a lonely word on the last line of a heading;
- white and off-white that nearly match; grey text on a tint; a stretched photo; five full stars for a 4.4;
- content fading in on scroll, photos zooming, cards lifting on hover;
- strings joined with middle dots, "WORD — fragment" labels, a rule down the left of every quote.

## 13. The critique list

On screenshots at 390 and 1440 (320 and 768 for tight spots), for the home page and each page type. Fix every "no".

1. **Beautiful.** The whole phone page shrunk to a strip: calm, bright, balanced, mostly white, the photos the best thing on it?
2. **Beside a site you admire** in any local trade, first screens side by side: does yours hold up? Say what theirs does better, and do that.
3. **Beside their current site:** is the difference obvious at a glance, and is it still clearly theirs?
4. **Theirs alone.** Do the opening, the signature and one more section pass the swap test? Does `history.py check` say nothing repeats, and `first_screen.js --history` stay under about 75%?
5. **Quick.** Is the opening's idea clear without a word of explanation? The signature in two seconds?
6. **The case.** From the text of the first two phone screens: what is sold, where, why here, what to do? Would you call?
7. **Once.** Every action once per screen, and one always reachable further down?
8. **Photos** (§5): whole, bright, at full width, heads entire at 390, 768 and 1440, none sliced, covered, blurred, stretched or shown twice?
9. **Colour** (§4): count the grounds (white, one tint, one or two bands) and the hues (two). More than that?
10. **Type** (§3): three lines of headline on a phone, one size for section headings, short paragraphs, no lonely last word?
11. **Balance** (§11): halves level, one alignment per block, the same space between sections?
12. **Headings only:** read in order, do they make the case?
13. **Proof** (§6): beside what it proves, word for word, the rating with its count and link, stars filled to the real figure? Never correct a quote: if a typo is the first thing you notice, pick another.
14. **The proof piece** works by touch, keyboard and without JavaScript, and shows the main reason?
15. **Links and labels:** every heading, link and button says what it holds or leads to; every service reaches its page and the action?
16. **Honesty:** every claim traceable to the inputs; no line that could be taken for an offer or a promise they never made; unconfirmed facts in Facts to confirm?
17. **Visit businesses:** Google Maps one tap away from the menu, the phone bar and the visit section?
18. **States, local search, motion:** §11, `local-search.md` §3, `motion.md` §6?
19. **Tells** (§12): name each one you find, and remove it.
20. **Gates:** `site_check.js`, every quote and the states script pass?
