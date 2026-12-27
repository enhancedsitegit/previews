# The direction: worlds, a deal, two first screens

Left to choose, you will make the page you always make: cream or navy, one photo beside the headline, two buttons, a strip of facts. Each looks fine alone; side by side, a garage, a vet and a barber turn out to be one template in different colours. Owners notice. So the direction isn't chosen from habit. You list what could fit this business, a script deals from the list, and you build what it deals as well as you can.

Start only when the message is written (`message.md`): the direction exists to deliver it. Read `design.md` §1 to §5 first, and look at the photo sheet (`scripts/photo_sheet.py`): what the photos can carry decides half of this.

## Contents

1. The rut
2. Seven worlds
3. The deal
4. Two first screens
5. Choose and write it down
6. Carry it through the site

## 1. The rut

Write two sentences: the page this trade always gets, and the tasteful opposite you would reach for to avoid it (usually a cream or pale ground, a serif headline and one warm accent, all together). Both are out, and so is a dealt direction that has slid back into either.

## 2. Seven worlds

A **world** is a way of making things look that already exists and that this business's customers know by heart: the way swimming clubs print their certificates, the way a harbour marks its berths, the way seed packets are drawn, the way a town's bus timetable is set. It gives the site its ground, colours, type voices, photo shapes, labels and small marks, all related, which is what makes a design look intended rather than assembled.

**Take each world at its finest.** Every tradition has a cheap version and a beautiful one: the museum's poster, not the supermarket's; the good hotel's key card, not the raffle ticket. The site has to look expensive (`design.md` §1), so write down what makes the best-made version worth keeping, and build that. Handbills, price tags, warning signs and discount posters are out.

**Find them in the customers' lives and the town,** not only in the trade: what they read, collect, play, watch and queue for; the town's buildings, industry, water, sport and signs; the years the business comes from; the graphic traditions of its craft (its notation, manuals, labels, maps). The trade's own tools and paperwork are the first idea everyone has, so at most one world comes from there. The region's postcards (its railway, its coast on a chart, its ballpark, its road signs) are the second, and they fit every business in town equally: at most two, and the other worlds come from this business's own customers, people and history.

Write at least seven to `<scratch>/worlds.json`, from at least four families (print, signage, books and maps, transport, sport, household, landscape, textile, architecture, instruments, packaging, broadcast, craft, school, music, food and so on):

```json
[{ "name": "County swimming certificates",
   "family": "school", "theme": "certificate",
   "from": "half the reviews are parents; lessons run at the town pool since 1988",
   "why": "the feeling of being handed one: proof you can do it now",
   "ground": "#CFE6EA",
   "colour": "two-colour: pool blue in large areas, their red for the action and the seals",
   "display": "Petrona", "text": "Work Sans",
   "photo": "square, hung straight on with a wide even border, caption centred under it",
   "marks": "lane lines as dividers; the award's ruled name line under headings",
   "finest": "the county championship's: heavy paper, one seal, a lot of empty space, small perfect type",
   "trade": false }]
```

- **Their identity stays.** The logo is untouched, their main colour stays the main colour or the action colour, and their photos lead. The world is how those are set. A customer of ten years should know at once whose site it is.
- **A system, not a costume.** Take the proportions, the spacing, the type, the way information is ordered. No paper texture, tape, torn edges, wood grain or props drawn in CSS.
- **`theme`** is one everyday noun for the thing itself (certificate, sea chart, timetable, seed packet). The deal refuses one a recent build used.
- **Colour plans differ:** quiet (near-neutral, colour only for the action), committed (their colour carries a third or more of the page), two-colour, drenched (the colour is the ground), photo-led. Grounds differ too: at most two of the seven are cream or warm off-white, and at least two have real colour or depth. A loud colour at full strength is never the ground: use its deep or its soft version, and let the loud one be small.
- **Faces differ, and so do their voices.** A visitor doesn't tell two plain sans faces apart: heavy sans headlines on three sites in a row are one design. So the list needs at least four of the six voices (plain sans, wide sans, narrow, slab, serif, sign), and the deal is made only from worlds whose headline voice the last two builds didn't use, on a ground they didn't both have. `python3 scripts/deal.py faces` says which those are, and lists open-licence faces by voice without the recent ones. Look at the name of the business set in each before writing it down.

## 3. The deal

```bash
python3 scripts/deal.py deal <scratch>/worlds.json --phone "<the business's number>" --lead <kind>[,<kind>] \
  --has <what the inputs hold> --out <scratch>/deal.json
```

`--lead` is the kind of the main reason (`message.md` §3); `--has` is what the facts and photos can support (`--help` lists both). It checks the list, then deals **two complete directions,** each with a world, an opening (how the first screen makes its case), a masthead, where the actions sit on a phone, a form for the reasons and a page layout. It leaves out what recent builds used, and everything this business had before.

**Keep what you are dealt.** The combination you wouldn't have picked is the point: working it out is the design. The opening is the boss, above all in **what the eye meets first on a phone;** the other parts bend to it, and where two disagree the one named first in the deal wins. When the opening already lists the reasons or the steps, the opening and the form for the reasons become one piece that runs from the first screen into the second: don't make the case twice. When a fact or a photo truly rules a part out, `deal.py redeal` deals that part again and records why. "It would look more usual another way" is not a reason.

## 4. Two first screens

Build both, as well as each other, in two scratch HTML files outside the delivered folder: real logo, words, photos and faces. The first two phone screens and the first desktop screen of each; what a desktop shows below that can stay rough. No motion, no other sections. **Phone first,** composed for a phone, not a desktop page folded up.

What every first screen delivers, whatever its form:

- **The message, whole:** what `message.md` §5 says the first two screens hold. Space is tight, so spend it in this order: the claim, the face or the work, the lead, the action; the rating moves to the second screen before the photo shrinks. If the words don't fit the form, change the form, not the message.
- **Each action once,** on the phone and on the desktop. The header doesn't repeat what sits with the words; once those scroll away, the header or the phone bar takes the action over (`patterns.md` §2 and §4). On a desktop the phone number stands in the header as text you can click.
- **Someone to feel something about:** a face, hands at work or the result people come for, on the first phone screen, about a third of it, big enough to read the expression. A quarter is the least, for an opening that leads with words, a list or an object, and then the second screen gives the person or the work half. A thumbnail in a corner is not a person. When the reason is about one person and no photo of them is good enough, say "we", show the colleague who is with the customer too, and put a proper photo of that person first in Facts to confirm.
- **One thing dominates, with room around it.** Squint: one element wins. Count what's on the phone's first screen: past six separate things (logo, claim, lead, photo, action, one more), take something off.
- **Type sized to the words:** a three-word claim can run 120px on a desktop and 64px on a phone; a fourteen-word claim is stronger at 64 and 38 than broken over seven lines. The lead is at least 18px on a phone.
- **The main action is visible at 360×640.**
- The H1 holds the claim and, somewhere in it, the trade and the town (a smaller first line does it).

Then measure both, which also saves the screenshots of the two phone screens and the desktop one:

```bash
node scripts/first_screen.js <url A> <url B> --history <skill>/history.jsonl --json <scratch>/first.json --shots <scratch>/first
```

It prints the words a visitor gets, any action shown twice, and how alike the layout is to earlier builds. Above about 75% on either, the layout is one you have made before: change where things sit, not the colours. The grid sees only where things are, so look at the two side by side before you move something that works; if they plainly differ, keep it and say so. (A and B being alike doesn't matter; only one of them will exist.)

## 5. Choose and write it down

Look at the two beside their current site and ask two questions. **Which one would make you call this business? Which one looks as if it cost five times more than the site they have?** The one that wins both. If they split, fix what the better message lacks in finish: finish can be worked on, a weak message can't. If it's close, take the one less like anything you have seen for this trade. Don't blend the two. If neither looks expensive, or both are flyers, list new worlds and deal once more.

Then write **Direction** in DESIGN.md, short enough to hold in mind while building:

1. **Thesis:** one sentence joining the main reason to the world.
2. **World:** ground, colours with hex values and what each is for (contrast checked), faces and scale, photo treatment, label style, marks, and where each comes from.
3. **First screen:** phone and desktop, sketched in ASCII, with what dominates.
4. **The page:** the headings from `message.md` §6, each with its form (§6 below).
5. **The proof piece** (`design.md` §7) and the reason it proves.
6. **The deal:** what was dealt, what was dealt again and why, which one won and why.

## 6. Carry it through the site

The first screen is a promise; most sites break it one scroll later with the same rows of cards as everyone else.

- **Give each section the form its content asks for,** in the world's terms and on the dealt layout. Write the form beside each heading before building ("prices: the timetable, departures down the left"; "reviews: three large, set like programme notes"). No two sections share a form, and none is a form you'd expect with the logo hidden.
- **The dealt form for the reasons** is the second phone screen and the matching part of the desktop page.
- **Let sections differ in height, density and ground:** one very full, one nearly empty, one all photograph.
- **Inner pages** share the world, the masthead and the parts, and open in their own way: a service page opens on that service's own reason, not on a smaller copy of the home page.
- When the site is finished, record it so the next one differs: `python3 scripts/deal.py keep <scratch>/deal.json --chose A --screens <scratch>/first.json` with the finished home page measured, and commit the skill's `history.jsonl` with the site. A business is known there by a code made from its phone number, so a second build of the same one is kept away from everything its first one used.
