# Art direction

A Standard site has to make the owner say "this is levels ahead of what I have", within seconds, before reading a word. That comes from art direction: one clear idea drawn from the business itself, carried out with confident type, big photography and finished details. This file is how to get there. `composition.md` has the building blocks; `pages.md` the page set.

## Contents

1. The bar
2. Two ways this went wrong before
3. Find the concept
4. Look at the best in the trade
5. Type
6. Colour
7. Photography as layout
8. Details that read as finished
9. Template tells
10. Write it down, with sketches
11. Try three first screens, then choose

## 1. The bar

Seven qualities. Each has a check you can run on your own screenshots.

| Quality | What it means | Check |
|---|---|---|
| **It looks like them, only better** | Built from their own identity: sign, logo, colours, premises, era, town, trade. A regular customer knows it's theirs at once; a competitor couldn't wear it. | Swap the name for a competitor's down the street. If it still fits, push the concept further. |
| **Photography leads** | Their best photo is shown big. Photos are part of the layout all the way down (a full-width band, a portrait of the people, a mosaic of the work), not thumbnails in boxes. | At 1440, does the first screen give a real photo at least half its area (about 40% in a colour field, where the colour and the headline carry the rest)? Is there a second big photo moment below? |
| **Type with a voice, at real scale** | A display face that fits their identity, set big against a quiet, very readable text face. The hierarchy is obvious from across the room. | Desktop H1 at least 4× the body size. Squint at the screenshot: can you still see the order of things? |
| **Composition with rhythm** | Sections differ in shape and density: a full-width moment, an asymmetric split, a tight list, a quiet text band, one dominant section. | Write down each home section's shape. No three in a row the same. |
| **Proof up front, designed** | The rating and their best reviews are designed objects (a rating badge, a review wall with names), placed where the decision happens, not a line of grey text. | Rating with count visible on the first phone screen, linked to the listing. |
| **Finished in every detail** | Every state designed, one icon style, consistent radii and borders, optical alignment, nothing stretched, nothing broken at 360px. | `scripts/site_check.js` passes; the screenshots survive a close look at 200%. |
| **One interaction that shows the work** | A signature interaction built from their strongest proof (compare slider, filterable gallery, tabbed menu or price list, a team picker that books with the chosen person…), smooth and restrained. | It works by touch, mouse, keyboard and without JavaScript. |

Essential already does the first and fifth lightly. Standard does all seven, at a level an owner reads as "a real company's website".

**Against Essential.** A blind reviewer comparing an Essential and a Standard page of the same business called the gap "noticeable when you look" when the Standard page was the same kind of page done better. What reviewers name when the gap is obvious:

- **Scale:** photos run edge to edge in at least two places, and the headline is bigger; Essential frames its photos in a column.
- **Depth:** more real content per screen: the work in a filterable set, the people, prices, an hours table with today marked, the policies in plain words.
- **Proof as a centrepiece:** the rating as a large designed number with its count and source, near reviews with names and dates. When every readable review is over two years old, `composition.md` §3 decides instead: the rating stays compact and dated quotes carry the proof.
- **Finish:** no empty boxes, no half-filled cards, no repeated sentences, nothing that looks like a placeholder.

## 2. Two ways this went wrong before

**The luxury mood.** An early Standard build used an italic serif, wine and brass colours, and a decorative "workroom tag" motif. The plan owner called it "going in the direction of a luxury feel": decoration standing in for structure. The lesson: character must come from the business's own identity, not from a borrowed idea of "premium". No ornaments, seals, gold, faux textures or script fonts that the business doesn't own. When the business does own them (a gold script logo, maroon signage), keep them as theirs, and confine them to the logo and at most one signature element so they read as the brand, not as decoration.

**The SaaS kit.** The rebuild over-corrected into the look of a software landing page: one neutral sans everywhere, an eyebrow label and a grey second half on every heading, identical icon cards, 01/02/03 steps, a dark rounded closing panel, small grey text. It was tidy and had less personality than the business's Essential page. The owner's verdict would have been "better, marginally". The lesson: structure and polish don't replace identity.

Between the two is the answer: **their identity, art-directed.** Take what is already theirs and present it the way a good studio would.

## 3. Find the concept

1. **Collect their identity material** from gather (website, listing photos by the owner, social pages): the logo and how the name is written; the sign, the storefront, the van, uniforms; the inside of the place; price boards or menus; old photos; the founding year and what was around then; the town; the tools and vocabulary of the trade; what customers praise in their own words.
2. **Write the concept in one sentence:** what the site should feel like, as a concrete image taken from that material. Examples from made-up businesses:
   - A 1950s corner hardware store: "The shop's painted window sign, made into a website: chunky condensed capitals in the sign's green, cream paper, photos of the aisles shot straight on."
   - A family dental practice in a converted house: "Calm and domestic: soft daylight photos of the rooms, a friendly rounded sans, the practice's sage door colour, lots of air."
   - A mobile mechanic with a liveried van: "The van's livery: high-contrast orange and charcoal, a sturdy industrial sans, photos of engines close up and the van on the job."
3. **Let the concept decide** the display face, the palette, the photo treatment (warm or neutral, tight crops or wide), the shape language (square and solid, or soft and round), and at most **one graphic device taken from their material** (the stripe of their awning, the shape of their sign's border, the rule under their name on the menu board). Use the device in one or two places as a frame or divider, never as wallpaper, never as content.
4. **Keep their brand equity.** Use their logo whole, as they use it. If the file is small, show it at no more than half its file width in the header (phones have two or three pixels per point, so anything wider looks fuzzy, and two reviewers called a logo shown at two thirds of its file width "blurry"; a sharp small logo beats a soft big one) and put "send us your logo file" in Facts to confirm. Never redraw it, crop it, swap in part of it (the favicon mark) or retype the name beside a piece of it: owners notice their logo changed before anything else. Only when no usable file exists at all, set the name in the chosen display face.
5. **Test it.** The swap test (§1). The regular-customer test: would someone who has been going there for ten years recognise it as theirs?

## 4. Look at the best in the trade

Optional: do it only if the web is open to you. It isn't worth a network request or a question to anyone, and a blocked site is a reason to skip it, not to ask. Ten minutes, three sites at most. Search for well-designed independent businesses in the same trade elsewhere (not chains, not franchises, not software companies): "[trade] website design", a design gallery, or the best-known independents in big cities. For each, write one thing it does well that this business could use, and one thing it does that doesn't fit. Don't copy a layout, a palette or a brand; take the idea. If you can't browse, skip this and say so.

Their competitors in town are research for the decision table (Essential step 2), not design references. Most of them will have weak sites; that is the gap the pitch points to.

## 5. Type

- **Two families at most:** a display face chosen from the concept, and a text face that is easy to read at 17 to 18px. One family is fine when it has the range (a grotesque with a condensed width, say). A narrow width or heavy weight shrinks the word space too: at display sizes words can run together ("Getan estimate"). Add `word-spacing` (about 0.1em) to condensed headings and read them at 100% on the screenshot. Variable fonts, self-hosted woff2, two files is the norm.
- **Choose by character,** not by habit. Some open-licence starting points (check the licence and keep its file next to the font):
  - sturdy, signage, workshop: Archivo (has a width axis), Barlow Condensed, Big Shoulders Display, Saira Condensed;
  - friendly, neighbourhood: Bricolage Grotesque, Figtree, Outfit, Rubik;
  - crisp, professional: Hanken Grotesk, Schibsted Grotesk, Public Sans, IBM Plex Sans;
  - established, heritage: Newsreader, Source Serif 4, Literata, Young Serif, Zilla Slab;
  - text faces: Source Sans 3, Public Sans, Figtree, Hanken Grotesk, Atkinson Hyperlegible, Literata.
  
  Avoid the faces generated pages reach for by default: Inter as a display face, Space Grotesk, Poppins, Montserrat, Playfair Display, Fraunces, Instrument Serif. A serif is welcome when the identity is heritage; an italic only when their own brand uses one.
- **Scale with confidence.** Headline length and size are one decision: a short H1 (up to about 8 words) can run 72 to 104px on desktop and 44 to 56px on phones; a longer one comes down. Never more than three lines on desktop or four on phones. Section headings 40 to 60px. Body 17 to 18px, line-height 1.55 to 1.65, lines under about 70 characters. Small text never under 14px.
- **Display weight.** Set a large serif at a medium weight (about 500; 400 only for a face whose regular has sturdy strokes), line-height 1.0 to 1.1, tracking about -0.01 to -0.025em. Both ends failed in blind reviews: bold at 60px and up "looks clunky", and a light book face at 70px on a pale tint "looks weak" and "lacks punch". Choose a display face that has a medium weight; a family with only one light regular is a text face.
- **Contrast between levels,** not decoration. Size, weight and width make the hierarchy. Tracked capitals only for very short labels, and only if the concept calls for them (a sign-painter look), never above every heading.
- `text-wrap:balance` on headings, `text-wrap:pretty` on paragraphs; phone numbers and prices never break (`white-space:nowrap`).

## 6. Colour

- **From their identity:** sign, logo, van, paint, uniform, the colour of the place in their photos. Refine it (a sign's pure red becomes a deeper, richer red that holds white text), don't replace it.
- **Five to seven tokens:** a background and a second surface; ink and a muted ink; a line colour; the brand colour; an action colour (the brand colour itself if it gives 4.5:1 with its text, otherwise a deeper shade of it); a dark surface.
- **Tune the neutrals to the photos.** Warm photos (wood, brick, tungsten light) want warm whites and greys; cool photos (tile, steel, daylight) want cooler ones. Sample them from the photos.
- **Use colour for rhythm.** At least one section above the footer on the brand's dark colour (the services list, a big quote, the closing band), so the page isn't pale all the way down. Three reviewers in a row marked a page of pale tints with nothing dark until the footer as "washed out": "sections blur together". A light-tinted hero makes that dark band more important, not less. Light backgrounds: white plus one pale tint, no more; an off-white beside white beside a pale blue reads as "three nearly identical pale backgrounds" (the gate counts them). A light brand tint is strong as one band and weak as a wash: behind the portraits, the reviews and every quote it blurs the sections into one note (a design director: "the same pale blue sits behind the photos, the review module and both quote bands, so sections blur together"). Use it in one or two places; warmth comes from the photos.
- **One colour means "act":** the primary buttons and the phone bar. Don't use it for decoration.
- Check contrast for every pair in use, including text over photos (with its scrim) at every width.
- The stock palettes in `../essential-redesign/references/craft.md` §11 are out unless they really are this business's colours.

## 7. Photography as layout

- **The best photo leads**, big. Which photo is "best" is decided on the contact sheet, at the size the hero will show it: sharp, well lit, natural, and about this business only. Between an empty room and the same room with people at work, prefer the people when the photo is as good: customers choose people. Where customers choose the people (clinics, salons, trainers, small trades), their best photo of a person with a customer, patient or piece of work leads, on phones as well as desktop, when it holds up at hero size. A phone snapshot of a person often doesn't: a selfie close-up distorts the face, a pulled face reads as a joke, and a mask or a cluttered corner shows more the bigger it gets. Two blind reviewers called exactly that hero "the weakest single thing, seen at a glance", while the same photo at portrait size, beside what clients say about that person, read as warm. That exception is for close-ups of a person (selfies, pulled faces, masks), not for wide photos of people at work in the place: a barber shop's soft wide shot of its barbers cutting hair beat the same shop's sharper empty chair (with a bin and a cord in frame) in a blind test, 8 to 7, the reviewer naming the empty chair first among what held it back. So when the people's photos are close-up snapshots, the business's sharpest photo leads (the premises, a window, a patient or a piece of work from their own listing) and the people stand at portrait size next to the words about them. Never stock in their place. A pulled face or a selfie stays out of the first screen at any size, small portraits in a colour field included (an owner, of exactly that: "the first thing you see is snapshots, including the doctor pulling a goofy face"); it goes beside the words about that person further down. Look for the sharpest photo in every source before settling: the listing's cover photo is often the business's own (`../essential-redesign/references/gather.md` step 3). When two people share the first screen, the one who leads the business is the larger. The same holds further down: the people customers will meet now get the larger portraits; a retired founder leads the story, not the team (a reviewer: the founder "gets a huge slab" while the owner who runs the shop "is a small inset").
- **Never show a photo larger than its file allows.** The file must be at least 1.5 times as wide as the photo is shown, in CSS pixels (Essential's rule): a 1500px file can fill 1000px of the layout and no more. `../essential-redesign/scripts/photo_sheet.py` prints each file's limit. This decides the hero form (`composition.md` §2): a full-width hero on a 1440px screen needs a file about 2200px wide; a 1200px file makes a strong split or a framed hero instead. `scripts/photo_set.py` won't enlarge, and `scripts/site_check.js` flags any photo shown above its size. A file can be wide enough and still soft (upscaled, a video still, a phone photo out of focus): look at each large photo at 100% on the screenshot, and show a soft one smaller. Faces the business blurred for privacy read as damage at hero size: lead with another photo, or crop to the work and the room.
- **When every photo is small** (most under about 600px wide, as copies taken from listings often are), the design carries the size: a colour field or type-led hero, the photos at their own size in shapes, small grids or beside text, and on pages with no photo of their service, a photo of the place or the people at its size rather than a stretched one. Ask in Facts to confirm for the originals: the phone photos behind them are usually several times larger.
- **Clear the edges.** Crop out what pulls the eye at a photo's edge and isn't the subject: a flag or awning across the top, a sign fragment, a blown-out window corner. Two directors marked a dark stripe across the top of a hero photo first ("the awning ruins the crop"). Keep the subject whole (ears, the top of a head) and let the crop lose the clutter instead. When the frame's shape forces the clutter back in (an arch needs headroom above the ears, and the headroom holds the flag), change the shape for that photo: a rectangle cropped close above the subject. A build that kept a whole flag above a cat to fill an arch put the flag in the first screen, bigger than the cat's face. The frame's ratio follows the clean part of the photo, not the other way round: measure where the clutter ends, and if a tall 4:5 frame needs more height than is left below it, crop narrower or use a squarer frame (1:1 or 5:6). Two builds said the flag "can't be cropped out without cutting the ears" and kept a band of it; a near-square crop of the same file starting just below the flag kept the ears with room to spare. Phones get their own crop: a wide band at the top of a phone hero shows the top of the photo, which is where the clutter usually is, so set its `object-position` or a `<picture>` source on the subject, and look at both widths.
- **Crop with intent.** Tight crops for craft and detail (hands, tools, a finish), wide ones for the place. Decide each photo's focal point and ratio in `photos.json`, so the set reads as one.
- **Grade them as one set** (`scripts/photo_set.py`): exposure and white balance only, never the colour of the work.
- **People:** if there are photos of the owner or staff, show them as portraits with names. People choose people. Show them whole, in the room they were photographed in, cropped to one shape (a 4:5 arch or rectangle) with the face whole and at about the same distance. Keep a round or arched frame for one or two lead portraits at most, at one or two sizes; every other photo is a rectangle with the page's photo radius. Arches at four or more sizes read as stickers ("arch-shaped thumbnails at six sizes"). Show a photo at about 200px wide or more on desktop, or leave it out: a dark or busy snapshot shrunk to fit a corner reads as filler, never as proof. Don't cut people out of their photos onto a flat colour to make snapshots match: blind reviewers read cut-outs as stickers, with halos at the edges, while the room behind a person is proof the place is real. In an arch, the top of the head sits clearly below where the curve begins (headroom of about a tenth of the frame's height): an arch that slices through a head reads as a cropping mistake. On phones a portrait keeps the framing it has on desktop: at full phone width a head-and-shoulders snapshot becomes an extreme close-up that shows every flaw of the file, so give it about two thirds of the width, or the same frame with the room around it. Set `object-position` for each photo and look at every one at 390 and 1440; a frame that is mostly table or wall gets a tighter crop or another photo.
- **Spread the photos down the page.** Before building, place every photo you have: the hero, the people, and at least one photo in every run of three sections. A page that spends its photos in the hero and the team row and then runs five sections of text reads as a document; two design directors marked exactly that. Small files still break a run: one beside the steps, one in the visit section, one beside a quote about that person or pet. Every photo relates to what it sits beside; a thumbnail placed under a heading only to break the text reads as filler ("left on its own under the heading, it looks cheap").
- **Weak or few photos:** go type-led. Big type on the brand colour, the rating as a designed badge, and the few good photos shown smaller and framed. Never stock, never AI, never a photo of another business.
- Every photo has alt text that says what it shows.

## 8. Details that read as finished

- **Radii in a hierarchy,** not one value everywhere: small (4 to 6px) for inputs and chips, medium for cards, large or none for big photos, depending on the shape language. Square and solid suits a workshop; soft suits a clinic. Better still, give each shape one meaning across the site, for example pills for everything you press, arches for people, everything else square: then the shape itself tells the visitor what a thing is, and the page reads as designed rather than rounded by default.
- **Icons:** one hand-drawn inline SVG set, one stroke weight, drawn for this site (a few simple shapes). No icon fonts, no emoji, no mixed sets. Leave icons out where a word is clearer.
- **Buttons:** at least 48px tall, the label says what happens ("Book a visit", "Call (555) 010-0199"), a designed hover, press and focus state.
- **Borders and shadows:** hairlines where structure is needed, shadows only to lift what floats (menus, the phone bar, a badge over a photo). A set of related facts (hours, map, new patients, payment) in cells that share hairline borders, edge to edge, reads more finished than the same facts in floating rounded cards with shadows, and no cell is padded out to match its neighbour's height. Cards of one fixed height with empty bottoms read as a template.
- **The header:** the logo on every page and every screen, even when the hero also shows it large (once the hero scrolls away, the header is the only thing that says whose site this is), at a size you can read and as sharp as the file allows (an SVG or a file twice its shown size is best; a small file is still used whole, at a smaller size, never replaced by part of it, see §3 step 4), the nav, the phone number, the main action. On scroll it stays, compact. It never wraps.
- **The footer:** a designed ending, not a link dump: the name, address and phone as on the listing, hours, the main action, the page links, their social links, the preview line. No credits for fonts, tools or the builder: font licences stay with the font files.
- **Optical alignment:** the text column's left edge, the logo and the photos line up on one grid. Check at 1440, 1024, 768, 390 and 360.

## 9. Template tells

Each of these is fine when the content asks for it and a tell when it's there by reflex. Count them on your screenshots, and keep each only where it carries information:

- an eyebrow label above every section heading;
- a two-tone headline (dark first half, grey second half) on every section;
- a pill or badge above the hero headline;
- a row of three check-mark reassurances under the hero buttons;
- three or six identical icon cards in a grid;
- 01 / 02 / 03 on anything that isn't a real sequence the customer goes through;
- a strip of big numbers when the numbers aren't the strongest proof;
- a dark rounded panel as the closing section;
- white and off-white alternating as the only rhythm;
- the same section width, padding and heading treatment for every section;
- hover lift on every card, or a photo that zooms on hover;
- a rating card floating over the edge of the hero photo;
- a quote dropped into a grid of photos as if it were one;
- a big decorative quote mark above a quote that already has its own quote marks;
- a rule down the left of every quote (the blog blockquote): one large quote set as type, the rest as plain quoted lines with the name and year under them; two directors named the left-ruled quote repeated five or six times as a default;
- a "See [service] →" link under every item of a list: make the whole row the link (the title underlined on hover or focus), and keep one text link per section;
- a white card floating inside a coloured band, the band's colour showing all round it: use the band itself, or hairline cells;
- a colon gloss in sentence after sentence ("Same-day visits are possible: call before noon." "The deposit isn't a fee: it holds your slot."): one now and then is fine, a habit reads machine-written; write two sentences, or use a comma or a dash;
- meta strings joined with middle dots ("Monday · today", "Name · source · year"): write them as words, with a comma or brackets;
- people cut out of their photos onto a flat colour;
- a decorative pattern (graph paper, dots) in a map's frame: while the map loads, the frame is a plain tint;
- everything centred;
- the house default first screen (`composition.md` §2): headline, paragraph, ruled fact rows and a pill-button pair on the left, one photo to the right edge; five builds for two different trades came out as this one layout.

Plus everything in `../essential-redesign/references/craft.md` §11 (stock palettes, label tells, number tells, motion tells, filler copy).

## 10. Write it down, with sketches

Before building, add a **Design direction** section to DESIGN.md:

1. **Identity material found,** each with its source.
2. **The concept** in one sentence, and what it decides (type, colour, photo treatment, shape language, the one device if any).
3. **References** (§4): each site and the one idea taken.
4. **Type:** the faces, why each fits, the scale (H1, H2, body, small, on desktop and phone).
5. **Colour:** the tokens with hex values, where each comes from, and the contrast of each text pair.
6. **Photos:** which photo goes where, its crop and why.
7. **The signature interaction** and the proof it shows.
8. **Sketches in ASCII**, before any code: the home page's first phone screen (390×664) and first desktop screen (1440×900), the home page as a sequence of section shapes, and one service page. For example, a phone first screen:

   ```
   +------------------------------+
   | [logo]          Call  [Book] |
   |##############################|
   |##  best photo, 4:3, edge  ###|
   |##  to edge                ###|
   |##############################|
   | Name of the business,        |
   | what they do, where (H1)     |
   | ★ 4.8 · 212 Google reviews > |
   | [ Book a visit ][ Call ]     |
   +------------------------------+
   ```

9. **Template tells checked** (§9): which ones you kept and the information each carries.

Then try three first screens (§11) and build to the sketch of the one you chose. If the build drifts from it, update the sketch or fix the build, so DESIGN.md stays true.

## 11. Try three first screens, then choose

Going straight from one sketch to the build gives the first form that fits, usually a big split: text on a light ground beside one photo. That is also the Essential page's form, done a little bigger. Three Standard builds of one business made that way all landed only "noticeable when you look" above its Essential page in blind tests, because they were the same kind of page done better. A designer explores before committing. Do it cheaply, after the Design direction and before any page is built:

1. **Three first screens that differ in structure,** not only in colour, built around the concept's one thing (`composition.md` §2, "Start from what only this business has"). At most one of the three may be a split or a colour field with a photo at the screen edge; the others come from different forms: the signature element as the hero, a full-width photo with the type set over it, type-led, a mosaic, a portrait-led screen. Cover the logo and the words on each: if it could be any other local business's site, it is the house default (`composition.md` §2). Put all three in one scratch HTML file outside the delivered folder. Each meets the first-screen contract (`composition.md` §1) with the real logo, H1, rating, actions and photos, in the chosen type and colours. No motion, no other sections.
   Look at the phone captures too: at most one of the three may open with the photo strip, headline, fact rows and button pair (`composition.md` §1, "The phone screen has its own form too").
2. **A fourth, the baseline:** the same content as the one-page plan would set it: a light page, the photo framed in a column beside the text, a plain header. This is what the owner could get for less.
3. **Screenshot** all four at 1440×900 and 390×664, and look at them side by side.
4. **Keep the one that is a level above the baseline at a glance** and most clearly theirs. Taking the best parts of two is fine. If none is clearly above the baseline, the concept is too timid: push scale, colour or photography (§1, "Against Essential") and try again.
5. **Record** in DESIGN.md one line per option (its form and the screenshot's file name), the choice and why. Then sketch the rest of the home page from the chosen screen.

These are throwaway screens: give them about half an hour, not a finished build.
