# Design: craft

`direction.md` decides what the site looks like. This file is the craft that makes it look expensive and hold up: identity, type, colour, photos, proof, and the parts every site has. `pages.md` has the page set; `motion.md` the motion layer.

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

| Quality | Check on your screenshots |
|---|---|
| **It makes the case.** A stranger knows from the first two phone screens why to pick this business over the next one on the map. | Read only the text of those two screens aloud (`message.md` §5). |
| **Theirs, only better.** Built from their logo, colours, photos, town and customers. | A regular of ten years knows whose site it is. With a competitor's name swapped in, it no longer fits. |
| **Nobody else's.** | Crop three sections at random with the logo hidden: could any belong to another local site? |
| **Composed.** Sections differ in form, height and density; one thing dominates each screen. | List the home sections' forms: no two the same. |
| **People and feeling.** Real people, large enough to read a face, early and often. | Cover the words: does anything on the first two phone screens make you feel something? |
| **Finished.** Every state designed, nothing stretched, nothing broken at 360px. | The gates pass; the screenshots survive a close look at 200%. |

A page like the one they have, done a little better, is only noticed when you look. The gap has to be obvious from across the room.

**What looks expensive,** whatever the world:

- **Few things on a screen, with room around them,** and one of them large.
- **Photography you could stand in:** at least one photo at the full width of the screen or most of its height, well cropped and graded, on the home page and again further down.
- **A clear step between sizes.** The claim is three to five times the lead on a desktop and about twice it on a phone, and nothing sits in between by accident: three sizes on a screen, not six.
- **Large areas are deep, soft or quiet; loud colour is small.** Bright yellow or red from edge to edge, heavy condensed capitals, boxes in every colour: that is a flyer, and it tells people the shop is cheap.
- **Things line up exactly:** the photo's edge with the text's, baselines across columns, figures in a column by their digits.
- **The small things are finished:** captions, hairlines, the rating, the menu, the buttons, the footer.
- **It moves calmly** (`motion.md`).

## 2. Their identity

- **Collect it** (`gather.md` step 5): the logo and how the name is written; the sign, storefront, van, uniforms; the inside of the place; price boards; old photos; the founding year; the tools and words of the trade; what customers praise.
- **Keep the logo whole,** as they use it. Never redraw it, crop it or retype the name beside a fragment: owners notice a changed logo before anything else. Show a raster logo at no more than half its file width (phones have two or three pixels per point), and put "send us your logo file" in Facts to confirm. Only when no usable file exists, set the name in the display face.
- **Not the luxury mood** (italic serifs, gold, seals, script fonts the business doesn't own) and **not the software kit** (one neutral sans, icon cards, 01/02/03, a dark rounded closing panel). When they do own a gold script logo, it stays in the logo.
- **Marks are forms, not claims.** The border of their sign or the dots of a report can frame a caption or a list. A colour that means something in their material (green for "passed") keeps that meaning.

## 3. Type

- **Two families at most:** the world's display face and a text face that reads easily at 17 to 18px. One is fine when it has the range.
- **The headlines are the image.** Set the claim as large as its words allow: about 72 to 130px on a desktop for a short one, 52 to 88px for a long one; on phones 34 to 60px. Five lines at most on a phone, four on a desktop. Section headings 40 to 80px, varied by what the section needs rather than one size for all.
- **The lead is not small print:** 20 to 26px on a desktop, 18 to 20px on a phone. Body text 17 to 18px, line-height 1.5 to 1.65, lines under about 70 characters. Nothing under 14px.
- **Fit the face:** a heavy sans at display size wants tight leading (0.9 to 1.0) and tracking (−0.01 to −0.035em); a serif a medium weight, 1.0 to 1.1. Condensed and heavy faces close up the space between words: add `word-spacing` and read the headings at 100%.
- **Break by phrase.** Two short sentences get their own line each (`display:block` spans in the H1). `text-wrap:balance` on headings, `pretty` on paragraphs.
- **Sentence case** for anything over three words. Small labels in the text face, bold, sentence case; tracked capitals only where the world's own lettering has them.
- Self-hosted woff2 (variable where there is one), `font-display:swap`, the licence beside the file.

## 4. Colour

- **Their colour, used on purpose.** Take it from the logo, sign, van or the place, deepen it if it must hold white text, and use it the way the world's colour plan says, all the way down the page. Colour used timidly everywhere is what makes a site look like a theme.
- **Five to seven tokens:** ground, second surface, ink, muted ink, line, brand, action. One colour means "act" and is used for nothing else.
- **A bright sign colour at full strength** belongs on the action, a rule, a tag or one block against quiet ones. Over a whole screen it reads as a discount shop: use its deep or its soft version there.
- **Neutrals lean to the photos:** warm photos want warm whites, cool ones cool. Two pale tints that nearly match read as a mistake.
- **Contrast** for every pair in use, at every width, text over photos included: 4.5:1 for text, 3:1 for large text and controls.

## 5. Photos

**Choose on the contact sheet** (`scripts/photo_sheet.py`), at the size each photo will be shown: sharp, well lit, natural, and about this business only.

- **People first.** The photos that lead are the ones with a person in them: the owner or staff at work, with a customer, or a portrait with warmth (eye contact, a smile, hands at work). A building, an empty room or a tool leads only when it is striking by itself and is what customers come for (a beautiful salon, a restored storefront), or when the dealt opening is about the work or the place. A plain photo of their building is a site built for a search engine, not for a person.
- **Large enough to feel.** One person, or one group in one frame, big enough to read their expression, rather than a row of small heads.
- **Close-up snapshots of a person** (a selfie, a pulled face, a mask, a cluttered corner) show every flaw at hero size and read as a joke or as damage. They stay out of the first screen at any size, small portraits included, and go beside the words about that person further down, at portrait size. Wide photos of people at work in the place are not snapshots: they can lead.
- **Who is larger:** when two people share a frame or a screen, the one who leads the business today. A retired founder leads the story, not the team.
- **Faces blurred for privacy** read as damage at hero size: lead with another photo.

**Never larger than the file allows.** The file is at least 1.5 times as wide as the photo is shown, in CSS pixels: a 1500px file can fill 1000px and no more. `photo_sheet.py` prints each file's limit, `photo_set.py` never enlarges, and the gate flags any photo shown above its size, at tablet widths too: two columns at 1024px often show a photo larger than four at 1440. This limits the openings you can build: a photo to the edges at 1440 needs a file about 2200px wide (say so honestly in `--has`). A file can be wide enough and still soft (upscaled, a video still, out of focus): look at every large photo at 100% on the screenshot, and show a soft one smaller.

**When every photo is small** (most under about 600px wide, as copies from listings often are), the design carries the scale: type and colour do the big things, the photos stay at their own size in shapes, small grids or beside text. Ask for the originals in Facts to confirm: the phone photos behind them are usually several times larger.

**Crop with intent.**

- Crop out what pulls the eye at an edge and isn't the subject: a flag or awning across the top, a sign fragment, a blown-out window. Keep the subject whole (the top of a head, ears) and let the crop lose the clutter. When a frame's shape forces the clutter back in (an arch needs headroom), change the shape for that photo: the ratio follows the clean part of the photo, not the other way round.
- Tight crops for craft and detail, wide ones for the place. Decide each photo's ratio and focal point in `photos.json`, so the set reads as one.
- Phones get their own crop. A band at the top of a phone screen shows the top of the photo, where clutter usually is: set `object-position` (or a `<picture>` source) on the subject, and look at 390 and 1440.
- Licence plates, screens and paperwork with names, and a customer who is recognisable in someone else's photo stay out of the crop, or the photo stays small and further down.
- Scans and archive photos are cropped inside the scan: no dark edge, white margin or tilted border.

**People.** Show the owner and staff as portraits with names: people choose people. Show them whole, in the room they were photographed in, cropped to one shape with the face whole and at about the same distance. Keep a round or arched frame for one or two lead portraits at most, at one or two sizes; every other photo is a rectangle with the page's photo radius, because arches at many sizes read as stickers. In an arch, the head sits clearly below where the curve begins. Never cut people out onto a flat colour: cut-outs read as stickers, and the room behind a person proves the place is real. A portrait is at least about 160px wide on a desktop, or left out (older sites often hold only 250 to 300px files: they fit at 160 to 180px, side by side, never larger); on phones about two thirds of the width, since full width turns a snapshot into an extreme close-up.

**Spread them down the page.** Before building, place every photo: the hero, the people, and at least one photo in every run of three sections, so no stretch reads as a document. Where a page has no photo of its subject (a service they never photographed), a photo of the team or the premises can fill that place lower down; with none, a band in the brand colour or their object's form keeps the rhythm. Each photo relates to what it sits beside; a thumbnail dropped under a heading only to break the text reads as filler. No photo appears twice on a page, and none is shown large on more than two pages (the entrance on the home and visit pages, say).

**Grade them as one set:** `python3 scripts/photo_set.py <photo-dir> <out-dir> --plan photos.json` corrects exposure and white balance gently, crops around each focal point and writes WebP at every width the file can fill. Turn the correction off for any photo where it would change the colour of the work. Check the sheet it prints: does the set read as one? Black and white is fine for a whole set when the world calls for it or the shop's own photos are; it isn't a way to hide a bad photo, and photos of the work whose colour matters stay in colour.

**A face painted on their own van or sign** is part of that van or sign: show the whole thing as theirs, never crop to the face as if it were someone who works there. **When they have no good photo of people.** A licensed stock photo of a customer moment may carry the hero and at most one band, nowhere else: a real-looking person in the situation their customer is in or wants (a driver back on the road, a family with their dog, a client relaxed in the chair), right for the trade, the region, the season and their customers. Natural light and a candid moment; no one posing at the camera with a tool, no thumbs-up, no headset, no logos, nothing a competitor's site is likely to use as its banner. Take it only from a source you can reach properly: licensed photos the studio gave you, or a stock library's API with a key saved on this environment. A library that challenges automated visitors is blocked (`gather.md`). Record the source, the photographer, the licence and the link in DESIGN.md. It is never captioned, never described as their customer, team or premises, and never has their logo added; "send us a photo of you at work or with a customer" goes first in Facts to confirm. With no stock source, use what they have of their own people, even small, beside the words about them; with none at all, let the words and the work lead and put the people photo first in Facts to confirm.

**Never** AI images or another business's photos, and stock only as above. Every photo has alt text saying what it shows. Leave `decoding` at its default: with `async`, full-page screenshots can show blank boxes and hide real problems.


## 6. Proof

- **Proof sits with the reason it proves:** the sentence about the price beside the price, the review naming a person beside that person. A separate wall of praise is the weakest way to use it.
- **The rating** is a number, stars, the count and the source ("4.8 from 212 Google reviews"), linked to the listing. Early on the page as part of the case, and once more, designed, where the reviews are. The date read goes in DESIGN.md.
- **Reviews** are word for word, with name, year, stars and source, and look like someone else talking (quotation marks or a set-apart style). Few and well chosen beats many: the most recent that say the thing well, years spread. With twelve or more readable ones, chips can filter them (`patterns.md` §5).
- **The owner's replies,** where they answer under their own name, shown under the review and credited, word for word. Few things say more about who stands behind the work. Store them in `reviews.json` (`reply`, `reply_name`, `reply_date`).
- **When every readable review is over two years old,** the rating stays compact and four to six short dated quotes carry the proof.
- **When only the rating is readable,** set the number large, with the stars, count, source and link, beside their own photos of the work.
- **Press, awards, credentials:** only what the inputs state, with source and year. Nothing that looks like a seal they don't have.
- **The business speaks, not the researcher.** How the reviews were read stays in DESIGN.md and the pitch.

## 7. Services, the work and the proof piece

**Services** take the form that fits how these customers choose: by price (a board, name and price on one line, exactly as published), by problem (what's wrong, in their words, leading to the page), by look (photos of that very work), by name (a large typographic list). Every one links to its page and carries its service into the action where the system allows it (`?work=` on our form, or the booking system's own link).

**The work.** When customers judge by eye (hair, finishes, repairs, gardens, food), the home page shows at least six of the business's own photos, large, with captions that say what it is.

**The proof piece:** one thing on the site the visitor can use, built from the main reason, that shows it instead of saying it. It is what the owner will show people. It comes from the content: a before and after you drag; a price you can work out from their published list; their inspection explained on a real example; the team, to pick from; the work, filtered by what you have at home; a calendar of what to do when. Draw it with the finish of the rest of the site. It works by touch, mouse and keyboard, reads as plain content without JavaScript, and fits a phone screen (a price list may take two). Before-and-after: `clip-path: inset(0 0 0 var(--p))` on the after photo, an invisible `input type=range` over it driving `--p`, two photos from the same angle, neither enlarged. Team cards: every card complete, or the quote left out for all.

## 8. People and process

- **People:** portraits with names and roles, from the business's own pages. A review line naming the person says more than a bio. All with photos or none in a row; anyone without gets a line under it. Never initials in circles. Only people the business itself names; someone only customers name stays inside their quote.
- **Process:** steps only for a real sequence, where knowing it removes a worry. Walk-in and booking businesses need the policy instead (deposits, cancellations, walk-ins), in their words. Never a reply time or a duration they haven't stated.

## 9. Header, closing, footer and phone bar

- **Header:** in the dealt masthead. The logo on every page, readable and sharp; the phone number as clickable text on a desktop. It never wraps, and never shows an action that is already on the same screen: whatever the opening has a button for, the number included when that button is Call, joins the header once the opening's own has scrolled away (`patterns.md` §2). Where most customers phone, Call stays one tap away on a phone all the way down.
- **Closing:** the action once more, with what happens next and, for visit businesses, the address, in a form of its own. On every page except the booking or estimate page. Not a dark rounded panel.
- **Footer:** a designed ending: name, address and phone exactly as on the Google listing, today's hours or a link to them, the page links, their social links, the preview line. No credits. It runs to the bottom edge.
- **Phone bar:** the actions the header doesn't show, once the opening's own have scrolled away (or from the start, when the deal docks them). Hidden over forms, the closing, the footer and open panels. Everything fits at 360px, no `body` padding. Code in `patterns.md` §4.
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

- **The dealt layout sets the grid;** sections break it on purpose, not by accident. One spacing value between major sections (about 110 to 170px on a desktop, 64 to 96px on phones), tighter inside a group.
- **Columns end together** (within about 120px) or the short one is sticky. No box stretched to match its neighbour, no half-empty card, no row with a hole, no section at 1440 with half its width empty by accident.
- **One alignment per block.** On phones the main buttons are all full width or all content width.
- **Few controls:** two button styles, one height per size. Buttons for the main actions, text links elsewhere. A leaving-the-site mark only on buttons that leave.
- **Nothing repeats:** no sentence twice on a page, no fact in three sections, no second hours table.
- **Phones are composed, not squeezed:** nothing overflows at 360; tabs fit one row; five or more choices become a list; wide things (tables, boards, timetables) get a phone form of their own.

**Finish**

- **Shapes with meaning:** one meaning per radius across the site. Hairlines where structure needs them; shadows only for what floats.
- **Icons** only where they are clearer than a word: one inline SVG set, one stroke. No icon fonts, emoji or stock line icons standing for services.
- **Buttons:** at least 48px tall, one line, a label that says what happens. Other tap targets at least 44px.
- **States:** quiet hover, pressed (`motion.md` §4), a focus ring you can see on light and on dark, selected, error with how to fix it, success. Screenshot the ones nobody screenshots: menu open, empty submit, each step, a filter changed.
- **Typesetting:** phone numbers and prices never break; no-break spaces join pairs ("48&nbsp;years"); curly quotes, an en dash for ranges.
- **Speed:** each page's first load within about 500 KB and 10 requests. The opening photo has `fetchpriority="high"` and stays under about 250 KB at the width each screen loads (`srcset`); others under 200 KB, with width, height, a placeholder in the photo's own main colour, and `loading="lazy"` below the first screen. No third-party scripts.
- **Accessibility:** a skip link, landmarks, one H1 and headings in order, alt text on every content image, everything reachable by keyboard with a visible ring, live regions for filter results and form errors, `aria-label="4.8 out of 5 stars"` on ratings.
- **Forms** (`patterns.md` §6): visible labels, 16px inputs, checked on blur, focus to the first error. An urgent option steers to the fastest channel. Success repeats what was entered, and in a preview says plainly that nothing was sent.
- **Current on day one:** no date on the business's own facts that will make the site look old.

## 12. Tells

Each is fine when the content asks for it and a tell when it's there by reflex. Count them on your screenshots:

- a slogan, a photo and two buttons as the whole first screen; the same action in the header and under the headline; on a phone, the stack of small line, claim, paragraph, stars, button;
- a photo beside the headline, whichever side; a rating card floating on the photo's corner; a pill above the headline; three check marks under the buttons;
- a strip of facts in cells right under the first screen; a "Find us" heading over an hours table and a map; a services list of hairline rows each ending in an arrow;
- a small label above every heading, a short bar under it, one word of a headline in another colour or in italics;
- identical cards; 01 / 02 / 03 on what isn't a sequence; big numbers that aren't the strongest proof; one giant sentence on a colour band because the page seemed to need one;
- a dark rounded closing panel; white and off-white alternating; the same width and padding for every section; everything centred;
- hover lift, photo zoom, content fading in on scroll;
- a big decorative quote mark; a rule down the left of every quote; people cut out onto a flat colour;
- "WORD — fragment" labels, strings joined with middle dots, monospace data labels, a colon gloss in sentence after sentence;
- headings that name a part ("Our services", "About us", "Testimonials") where a point could stand;
- questions any business could answer in the FAQ.

## 13. The critique list

On screenshots at 390 and 1440 (360 for tight spots), for the home page and each page type. Fix every "no".

1. **The case.** Read the text of the first two phone screens: what is sold, where, why here rather than next door, what to do? Would you call? At least two specific reasons on the first?
2. **Once.** Does every action appear once per screen, on the phone and the desktop, and is one always reachable further down?
3. **Owner's eyes.** Beside their current site's first screens, is the difference obvious at a glance, and is it still clearly theirs?
4. **Not a template.** `first_screen.js --history`: under about 75% alike to every earlier build on the phone? Three random sections with the logo hidden: recognisably this site? No two home sections in the same form?
5. **Headings only.** Read them in order: do they make the case by themselves?
6. **People.** A readable face, hands at work or the result, about a third of the first phone screen, and large again further down?
7. **Expensive** (§1): few things per screen, one big photo, three sizes, loud colour small, everything lined up? Would the owner guess it cost five times their current site?
8. **The deal.** Is the dealt opening, layout and world visible at full strength, or has it drifted back towards a photo beside a headline?
9. **Tells** (§12): name each one you find. Does each one left carry information?
10. **Type and colour:** claim as large as its words allow, lead easy to read, clear word spaces, the colour plan kept to the end of the page?
11. **Photos** (§5): none dark, blurred, soft or above its size; faces whole at 390 and 1440; graded as one set; none twice on a page or large on more than two pages?
12. **Proof** (§6): beside the reason it proves; quotes word for word; the rating with its count and link; no quote twice on the site? Never correct a quote: if a typo is the first thing you notice, pick another.
13. **The proof piece** works by touch, keyboard and without JavaScript, and shows the main reason?
14. **Links and labels:** every heading, link and button says what it holds or leads to; every service reaches its page and the action?
15. **As a skimming customer:** could any line be taken for an offer or a promise the business never made?
16. **Honesty:** every claim traceable to the inputs; unconfirmed facts off the page and in Facts to confirm?
17. **Phones:** composed, not squeezed; the last screen ends with the footer at the bottom edge?
18. **Visit businesses:** Google Maps one tap away from the menu, the phone bar and the visit section?
19. **States, local search, motion:** §11, `local-search.md` §3, `motion.md` §6?
20. **Gates:** `site_check.js`, every quote and the states script pass?
