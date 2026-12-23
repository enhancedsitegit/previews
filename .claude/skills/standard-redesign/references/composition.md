# Composition: the toolbox

There is no fixed section order. The home page's order comes from the decision table (Essential step 2): the questions customers weigh most are answered first. This file gives the first-screen contract every page must meet, the components to build each answer from, and the rhythm rules that keep the page from reading as a template. `direction.md` decides how it looks; this file decides what goes where.

## Contents

1. The first-screen contract
2. Hero forms
3. Proof
4. Services and prices
5. The signature interaction
6. People
7. Process
8. Location and hours
9. FAQ
10. Closing, footer and phone bar
11. Rhythm
12. Photos
13. Standard critique list

## 1. The first-screen contract

**Phone, 390×664, before any scrolling:**

- the logo or the name, readable, and in the header beside it the top-ranked action as a labelled button ("Book" where most customers book online, "Call" with the phone icon where they phone), the second one labelled too when both fit beside the menu at 360px, plus the menu; an unlabelled icon, or the second action without the first, sent reviewers looking (a vet with Book alone: "where's the phone?"; a barber with Call alone: "no Book button");
- what the business does and where (in the H1 or right under it);
- the proof: the Google rating with stars and the count, linked to the listing, when it is 4.0 or higher (gather.md); otherwise the strongest visible proof (real work, a credential with its number);
- the primary action, full width or nearly, and at most one secondary; when the header already carries both labelled actions, the hero needs only the primary one, once: a filled and an outlined pill side by side under the facts, in every build, was named the studio's kit;
- for businesses customers visit, the street and town with a Directions link, and the hours: the open-now status when the hours are confirmed (§8), otherwise today's hours or a one-line summary as the site's hours table states them ("Monday to Saturday, 8am to 6pm"); two reviewers in a row called hours in the first screen the thing that wins a phone customer, and the build without them lost the point;
- a real photo clearly in view, unless the design is type-led (`direction.md` §7).

At 360×640 the primary action is still visible.

When the facts don't all fit, set them compactly, in the concept's own form: one-line rows with hairlines between (three rows take about 150px, where three cells of two lines each take twice that), one sentence of text, a sign-like strip, or a caption bar along the photo. Rows are one way, not the house style; every recent build used them, which is part of why the first screens looked alike. Word the facts in the business's voice as well: the same three lines on every site (stars with an underlined "N Google reviews", a green dot with "Open now until 6pm", the street with "Directions") were the strongest tell a blind reviewer found across the studio's portfolio. Give the status its own sentence with `say` in `assets/open-now.js`, and the rating and the address a line in the concept's voice, keeping the facts exact (the number, the count, the source, the street).

**The phone screen has its own form too.** Five phone first screens for two trades came out as one stack: a photo strip about 200px tall under the header, the headline, ruled rows for the rating, status and address, then two pills side by side. A blind reviewer put every pair at 3 out of 5 or more for sameness, even where the desktop screens were plainly different. Carry the concept to the phone rather than stacking the desktop columns. Made-up examples: the photo filling most of the screen with the headline set on its darkest part and the facts in a band along its foot; the headline set very large on the brand colour with the photo as a smaller frame beside the rating; the signature element (the price board, the before and after, the menu) opening the page with the headline above it; a portrait with one client's sentence beside it. The strip-headline-rows-buttons stack is the fallback when none of these fits the photos, not the start.

**Desktop, 1440×900:** the same, with the photo at a size that carries the page, and the header showing the phone number and the main action.

Each inner page meets the same contract, with its own subject in the H1 and the action that fits it. On an inner page the photo can be a short strip (2:1 or wider) and the lead can drop below the buttons on small phones: the H1, proof, actions and address come first.

## 2. Hero forms

Choose by the photos you have and the concept. Sketch the choice in DESIGN.md.

**The house default, to avoid.** Five Standard first screens in a row, for a vet clinic and a barber shop, came out as one layout in different colours: the headline, a paragraph, ruled rows for the rating, open status and address, and a filled and an outlined pill button stacked on the left; one photo from the header down to the right edge of the screen; on phones a photo band, the headline, the same rows and the two buttons side by side. Put next to each other, the studio's owner called them a template. Every reviewer had praised each one alone, which is why it kept coming back: it is clear, and it is the first thing that fits. A Standard site's first screen has to be recognisably its own with the logo and the words covered. If yours matches that description, change the structure (the form, where the photo and the type sit, how the facts are set), not only the colours.

**Start from what only this business has.** The concept (`direction.md` §3) names one thing; the first screen is built around it. Made-up examples: a bakery's morning case as a full-width photo with the name set over it in the shop's sign lettering; a café or barber whose prices are its pitch, with the menu board itself as the hero, the day's open status beside it; a roofer whose work is the proof, with a before and after of one roof filling the screen; a florist with a mosaic of this week's arrangements around the name; a practice whose reviews keep naming one person, with that person's portrait large and one client's sentence set as the headline. The facts and actions still meet §1; they take the concept's form (a sign strip, a ticket, a line of text, a caption bar on the photo) rather than the same ruled rows every time.

| Form | When | Notes |
|---|---|---|
| **Full-width photo** | A strong photo about 2200px wide or more (1.5 × a 1440px screen) | Text on a scrim or a solid panel in one corner, never floating over busy detail. Check text contrast over the photo at every width. On phones the photo sits above the text, or the text sits on the scrim's darkest part. |
| **Big split** | A strong photo about 1100 to 2200px wide | The photo runs to the page edge on one side (no frame on that side) and from the header down to the next section, 45 to 60% of the width; the text column on the other side, its left edge on the page grid. Below about 900px wide the split stacks: the photo becomes a band across the top (about 40% of the screen's width tall), then the text. A split photo narrower than about 40% of the screen is a strip that cuts its subject in half. Set `object-position` so the subject (a face, a pet's ears) stays whole at 390, 768, 1024 and 1440. |
| **Mosaic** | Several good photos, and variety is the strength (a menu, a range of work) | Three photos in an asymmetric grid around the headline. Each shown within its file size. |
| **Type-led** | Weak or few photos | The headline very large on the brand colour or the dark surface, the rating as a designed badge, the actions; a strip of the good photos below. |
| **Colour field** | Any photo set; strongest when the brand colour is distinctive | The brand colour or the dark surface fills the first screen behind the header. The headline is set very large on it; one or two photos sit within the field, one running to the screen edge or breaking into the next section, each at least half the hero's height. The photo and its field end on the same line, or the photo breaks clearly into the next section (by a third of its height or more); a photo hanging 50 to 70px below its panel reads as a misalignment. Reads as a brand, not a page of text beside a picture. Small portraits staggered in a big field read as flat, with holes beside their captions (a director: "a flat teal slab with two small staggered arches"): with only small photos, let the type and the facts fill the field and show the people below. |

The big split and the colour field with a photo at the edge are the forms that turned into the house default: use one only when the concept calls for it, and then make the photo, the type and the facts do something only this business would (a photo that breaks into the next section, type set across the photo, the signature element in the field). A hard colour edge (a field split in two colours, a panel laid over a photo) never runs through the headline, a line of facts or between two buttons: a two-colour hero whose seam cut the headline mid-word read as "unresolved" to both reviewers who saw it. Set the type inside one field, or on a solid panel that spans the edge, and keep captions beside the photo they name. A light page with one framed photo beside the text is the Essential page's form. A Standard first screen that could pass for it is not doing its job: try the forms side by side first (`direction.md` §11).

All forms: the H1 is short and specific (what, where, what sets them apart). What sets them apart comes from the reviews: count the themes across the readable ones (how many mention explaining, patience, gentleness, speed, fair prices, a named person) and put the strongest in plain words with the town, such as "The [town] dentist nervous patients recommend" for a made-up practice whose reviews keep saying so. The lead is one or two sentences that only this business could say (who leads, what sets them apart, from the inputs); a general slogan, even one of their own, goes lower on the page or not at all, and nothing overlaps the photo except one caption or the rating badge if the design calls for it.

## 3. Proof

- **Rating badge:** the number large, five drawn stars with partial fill, the count, the source and a link ("4.8 from 212 Google reviews"). In the first screen of the home page; smaller in the header or near the action on inner pages. The date read goes in DESIGN.md, not on the page.
- **Review wall:** their reviews word for word, with name, date or year, stars and source. One review set large as a pull quote, the rest in columns or a masonry grid of varied lengths. With twelve or more readable reviews, theme chips that filter them (Essential's filter pattern). A "See all [count] reviews on Google" link and a "Leave us a review" link (`local-search.md` §3).
- **Reviews that name people** go next to those people (§6).
- **Press, awards, credentials:** only what the inputs state, with source and year; logos only if the business has them. Never draw anything that looks like a seal they don't have.
- Never repeat the same quote twice on one page.
- A quote looks like a quote: quotation marks (or a set-apart quote style) and the name under it. Set like body text, a client's "never once did a single staff member…" read to a reviewer as the business praising itself.
- **Recent and varied years:** use the most recent readable quotes that say the thing well, and spread their years. A page where every quote carries the same year from several years ago reads as dated to an owner ("every quote says [year]").
- **Plenty of readable reviews, all older than two years:** the rating and count stay compact (beside the heading, not a band of their own), and four to six short quotes carry the proof, each with its year, placed beside the step, service or person they speak to.
- **Few readable reviews** (a handful): the rating and count become the centrepiece instead, a band of its own with the number set large, the stars, the count, the source and the two links. Put at most one quote with its year in the band. Quotes that name a person or a service still go beside that person or service elsewhere on the page (§6), each used once. A small badge on the hero alone is not proof designed as a centrepiece. The band's line speaks to someone choosing ("Rated 4.8 by 312 customers on Google"), not to past customers: "Been in lately? Tell people how it went" read as a placeholder to a reviewer. "Leave a review" is the smaller second link.

## 4. Services and prices

Choose the form that fits how customers choose:

- **Price list or menu** (barbers, salons, cleaners, anyone who publishes prices): a clean two-column list, service and price on one line joined by a dotted or plain leader, a one-line description under each, grouped with tabs or headings when there are more than eight. Prices exactly as published, with "from" where the business says so. If prices aren't published, no prices.
- **Photo index** (trades, studios): a list of services; on desktop, hovering or focusing a name shows its photo large beside the list; on phones each row has a small photo.
- **Cards with photos:** only when every service has its own good photo. Cards in a set may differ in size (one large, others smaller) to show what matters most.

Every service links to its own page (on a page set) and has a direct action, with the service filled in where the system allows it (`?work=` on our own form, or the booking system's link for that service if it has one; otherwise its general booking link).

## 5. The signature interaction

One per site, built from the strongest visible proof. It is the section owners remember.

Whatever it is, when customers judge the work by eye (haircuts, finishes, repairs, gardens, food), the home page also shows a set of it: at least six of the business's own photos with captions. A plain captioned grid is enough; it isn't a second signature. A price board or a switch doesn't replace seeing the work; a blind reviewer marked a build down for showing one photo of a haircut on a barber's home page.

- **Before and after compare** (work that changes how things look): a drag-to-compare slider over a pair taken from the same angle. The after photo is clipped with `clip-path: inset(0 0 0 var(--p))`; a full-height line and a round handle mark the split; an invisible `input type=range` over the image drives `--p`, so drag, click and arrow keys all work and it is accessible. Segmented tabs choose the piece. Beside it, the piece's name and two facts. Without JavaScript the two photos sit side by side with Before and After labels. Never force both photos into a crop that enlarges either.
- **Filterable gallery** (a range of work or styles): chips filter a grid; each photo opens larger in a dialog with its caption and a link to the service. Works without JavaScript as a plain grid.
- **Tabbed menu or price list** (§4) when the offer itself is what people compare.
- **Team picker** (businesses where customers choose a person): a card per person with a portrait, the name, what customers say about them (a review quote naming them) and a button that books with that person, if the booking system supports it. Up to about six people, show every card at once (a row or a grid; on phones a stack): tabs that hide the team read as hidden content. Every card is complete; leave out a quote for everyone rather than for one.
- Each must work by touch, mouse and keyboard, and degrade to plain content without JavaScript.

## 6. People

- Portraits with names and roles, from the business's own pages or photos. A line from a review that names the person, with the reviewer's name, says more than a bio.
- People only customers or the press name follow Essential's honesty rules.
- Cards in a row are all the same kind: all with photos, or none. Someone without a photo gets a line under the cards ("Also cutting: Sam, Tuesdays to Saturdays"), not a half-empty card beside a full one.
- No photos of anyone: names and roles as type, or leave the section out. Never initials in circles as stand-ins for faces on a Standard site.

## 7. Process

Numbered steps only when there is a real sequence a customer goes through and knowing it removes a worry (estimates, projects, a first visit to a clinic). Walk-in and booking businesses usually need a short "how booking works" paragraph or the policy instead (cancellation, deposits, walk-ins), from the business's own words. Never promise a reply time or a duration the business hasn't stated. Show every step at once, as a row or a list: steps behind tabs hide most of the process and look like an app ("hides three of the four steps").

## 8. Location and hours

For businesses customers visit, follow Essential's rule (`../essential-redesign/SKILL.md` step 3 and `../essential-redesign/references/craft.md` under "Location and hours"): the address, a Directions link, and a lazy-loaded map under them, plus parking and the entrance if known. Hours as a table with today highlighted, and "open now" computed from the real hours only when they are confirmed (the Google listing and the hours block on the business's own site or listing-linked page agree, day by day; a stray line elsewhere that disagrees, such as an old "open six days" in the copy, goes in Facts to confirm and doesn't block it; any disagreement between the two main sources does; when the listing shows only some days, as a signed-out view often does, those days must match and the site's own hours blocks must agree with each other): Show the status twice at most, in the first screen and beside the hours table: repeated in the closing band and the footer, "Closed now" became the first and last thing a phone visitor read, four times over (the gate counts it). `assets/open-now.js` does it in the business's own time zone, with lunch breaks, "Closing soon" and the next opening (its comment shows the markup). While the map loads, its frame is a plain tint with a pin, not a pattern. On a page set, this section links to the visit page. For businesses that come to the customer: the towns served, in words, no map of the shop.

## 9. FAQ

`details` and `summary`, so it works without JavaScript; a + that turns into × when open. Questions customers actually ask (from reviews, the business's own pages and the decision table), each answered only from the inputs. Four to six on the home page; specific ones on each service page.

## 10. Closing, footer and phone bar

- **Closing action:** a section near the end that asks for the primary action once more, with the phone number and, for visit businesses, the address. Its form comes from the concept: a full-width photo with the action, a band on the brand colour, the hours and the map together. Not a dark rounded panel by reflex.
- **Footer:** `direction.md` §8.
- **Phone action bar:** Essential's pattern: appears once the hero's buttons scroll away, hides over forms, the closing section and the footer; carries the primary action, plus Directions for visit businesses or Call.

## 11. Rhythm

- **Vary the shape.** Full-width, split, list, grid, quiet text, band. No more than two sections in a row with the same layout, and no three with the same background.
- **Vary the density.** A dense section (prices, reviews) next to an open one (one big photo and a sentence).
- **One dominant section** below the hero (usually the signature), clearly the biggest thing on the page after the hero.
- **A second photo moment:** at least one full-width or large photo below the hero, when the photos allow.
- **Spacing:** about 120 to 160px between major sections on desktop and 72 to 96px on phones, the same value every time; tighter inside a group. A 180px gap before one section and 120px before the next reads as a mistake, and so does an empty area under a caption or a card because its neighbour is taller. Content width about 1200 to 1320px, text columns narrower.
- **Columns end together.** In a split section on desktop, the two columns end within about 120px of each other, or the short one is sticky (it follows the long one as the page scrolls). A heading alone in a left column beside a long list, or a small photo and quote floating beside a tall grid, leaves an empty column that two directors marked as unfinished: stack them, or balance them.
- **One alignment per block.** A centred heading has centred text and centred buttons under it; a left-aligned one has them on the left. On phones, the main buttons are full width in every section or content width in every section, not one and then the other.
- **Few controls, few styles.** Buttons for the main actions only: the hero, the signature's one action, the visit section and the closing band. Elsewhere a text link. Two button styles on the whole site (filled for the main action, outlined or a text link for the second), at one height per size, with no external-link icon on every button (say once, near the first, that booking opens their booking page). Facts in body copy as sentences or hairline rows, not bullet glyphs. A build with fifteen buttons in nine styles and eleven bullets was called "busier and more ordinary" than the study beside it, which had six, five and none.
- **Each heading says something new.** The section after the hero doesn't restate the H1's claim in other words ("The plumber who turns up on time", then "Customers say he turns up on time"): let the quotes say it.
- **Section headings** share one style, but not every section needs one: a full-width photo with a caption or a big pull quote can stand on its own.

## 12. Photos

Run `scripts/photo_set.py <photo-dir> <out-dir> --plan photos.json`. `photos.json` names each photo's ratio, focal point and the widths its slots need. The script corrects exposure and white balance gently, crops around the focal point, never enlarges, and writes WebP at each width the file can fill. Then check the sheet it prints: does the set read as one? Don't let a correction change the colour of the work itself; turn it off for that photo. Leave `decoding` at its default on `<img>`: with `decoding="async"`, full-page screenshots can show blank boxes where the photos are, which hides real problems from the critique.

## 13. Standard critique list

Run on screenshots at 390 and 1440, for the home page and each page type. Fix every "no".

1. **Owner's eyes.** Put the new home page's first phone and desktop screens beside the current site's (from the audit). Is the difference obvious at a glance, and would the owner still recognise it as theirs?
2. **Against Essential** (`direction.md` §1): count on the 1440 home screenshot. Photos edge to edge (no side margins) in at least two places, where the files are wide enough (`direction.md` §7; with smaller files the scale comes from type and colour instead)? The rating as a large designed number in a section of its own, not only a hero badge (or, when every readable review is over two years old, the compact rating plus four to six dated quotes, §3)? The story or people section led by its sharpest photo shown large? A reviewer who saw this page next to a one-page Essential site should say "obvious at a glance", not "noticeable when you look".
3. **Swap test.** Would this fit a competitor with the name changed?
4. **First-screen contract** (§1): every item on phone and desktop, on every page type?
5. **Template tells** (`direction.md` §9): each one left carries information? An arrow on every button, and dark bands in more than half of the page's sections, both read as a kit: keep the leaving-the-site mark for buttons that do leave, and keep the dark brand colour to two or three bands. No empty decorative shapes (a frame or motif with no photo or content in it) and no stock-style line icons standing in for the business's own services.
6. **Rhythm** (§11): no three sections alike in a row, one dominant section, a second photo moment?
7. **Type:** H1 big and confident, at most three lines on desktop; body comfortable; nothing under 14px; a clear space between every word of a condensed heading?
8. **Photos:** the best one leads, the set graded as one, none shown above its size? Each photo's edges line up with the text column or the screen edge at 390 and 1440, never a few pixels short of either. Archive and scanned photos are cropped inside the scan: no dark edge, white margin or tilted border. A gallery set in columns ends level, no column more than about one tile shorter than the others (or use rows). A gallery of the work is a grid of equal tiles (one crop ratio), not mixed heights, unless the photos are all one shape. Every crop of a person keeps the face whole (eyes and the top of the head in frame) at 390 and 1440: where the layout changes a photo's shape at a breakpoint, set `object-position` on the face. A photo that runs off the screen edge shows enough to read (at least about a third of the screen wide) with its subject whole; a narrow strip cut by the edge reads as a photo that didn't fit.
9. **Proof:** rating with count designed and linked; reviews verbatim with names and dates; none repeated? Choose quotes that read cleanly: never correct one, but when a typo would be the first thing a reader notices, pick another.
10. **Signature interaction:** works by touch, keyboard and without JavaScript?
11. **Every service** reaches its page and the action, with the service chosen where the booking system allows it?
12. **Local search** (`local-search.md` §3): titles, the same name, address and phone everywhere, review and listing links, Directions and map where they belong?
13. **Phone layout** designed, not squeezed; nothing overflows at 360? No block has an empty gap inside it (a grid row stretched to match a tall neighbour, such as a big rating number sitting far above its stars). No thin band of one section's colour is left between two others (a card that runs edge to edge on phones takes its section's padding with it). The header and the hero meet without a seam: the same colour, or clearly different ones, never two near-identical shades. Photos in the first phone screen are big enough to read (each at least about half the screen wide) and not cut off by the section's edge. A rating band on phones takes at most half a screen. Tabs on phones stay one row at 360px with short labels (`motion.md`, segmented tabs), never a row that scrolls off the screen edge and never wrapped into a block of buttons. Five or more choices are not tabs on a phone: show them as a list, or as a two-column grid of options of equal size.
14. **Every heading, link and button says what it holds or leads to.** A heading names its section's content: one of their slogans over a payment table reads as a mismatch, so give the slogan the section it speaks to. A link sits under or beside the content it leads on from, never alone in an empty column. A "See shaves" button opens something about shaves; a service shown with a photo has a photo of that service, or none. The same holds for small thumbnails on phones: a service's thumbnail shows that service.
15. **Nothing repeats.** No sentence appears twice on one page, and the same fact isn't restated in three sections (state it once where it decides, link to it elsewhere). No photo appears twice on one page (the hero photo is not also the first gallery tile under it), and none is shown large more than twice across the site (small thumbnails on cards that link to a page don't count). A link that names the count beside the rating ("See all 212 reviews on Google") is the way to the reviews, not a repeat. The same goes for the full week of hours (one table per page; the footer gives today's hours or a link), and for a small action repeated on every row of a list, where one action after the list does the job.
16. **Read it as a skimming customer.** Could any line be taken as an offer, a guarantee or a promise the business never made? "Take the first one free" (meaning whichever staff member is free first) reads as a free service; reword it ("or whoever is free first"). No sentence explains what a button does ("Get an estimate opens our request form"): if it needs explaining, change the label.
17. **Motion check** (`motion.md` §8)?
18. **Gates:** `scripts/site_check.js` passes?
