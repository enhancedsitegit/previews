# The direction: worlds, a deal, two first screens

Left to choose, you will make the page you always make: cream or navy, one photo beside the headline, two buttons, a strip of facts. Each looks fine alone; side by side, a garage, a vet and a barber turn out to be one template in different colours. Owners notice. So the direction isn't chosen from habit. You list what could fit this business, a script deals from the list, and you build what it deals as well as you can.

Start only when the message is written (`message.md`). The direction exists to deliver it.

## Contents

1. The rut
2. Seven worlds
3. The deal
4. Two first screens
5. Choose and write it down
6. Carry it through the site

## 1. The rut

Write two sentences: the page this trade always gets, and the tasteful opposite you would reach for to avoid it (cream ground, serif headline, one warm accent). Both are out.

## 2. Seven worlds

A **world** is a way of making things look that already exists and that this business's customers know by heart: the way swimming clubs print their certificates, the way a harbour marks its berths, the way seed packets are drawn, the way a town's bus timetable is set. It gives the site its ground, colours, type voices, photo shapes, labels and small marks, all related, which is what makes a design look intended rather than assembled.

**Find them in the customers' lives and the town,** not only in the trade: what they read, collect, play, watch and queue for; the town's buildings, industry, water, sport and signs; the years the business comes from; the graphic traditions of its craft (its notation, manuals, labels, maps). The trade's own tools and paperwork are the first idea everyone has, so at most one world comes from there.

Write at least seven to `<scratch>/worlds.json`, from at least four families (print, signage, transport, sport, household, landscape, textile, architecture, instruments, packaging, broadcast, craft, school, music, food and so on):

```json
[{ "name": "County swimming certificates",
   "family": "school",
   "from": "half the reviews are parents; lessons run at the town pool since 1988",
   "why": "the feeling of being handed one: proof you can do it now",
   "ground": "#CFE6EA",
   "colour": "two-colour: pool blue in large areas, their red for the action and the seals",
   "display": "Petrona", "text": "Work Sans",
   "photo": "square, hung straight on with a wide even border, caption centred under it",
   "marks": "lane lines as dividers; the award's ruled name line under headings",
   "trade": false }]
```

- **Their identity stays.** The logo is untouched, their main colour stays the main colour or the action colour, and their photos lead. The world is how those are set. A customer of ten years should know at once whose site it is.
- **A system, not a costume.** Take the proportions, the spacing, the type, the way information is ordered. No paper texture, tape, torn edges, wood grain or props drawn in CSS.
- **Colour plans differ:** quiet (near-neutral, colour only for the action), committed (their colour carries a third or more of the page), two-colour, drenched (the colour is the ground), photo-led. Grounds differ too: at most two of the seven are cream or warm off-white, and at least two have real colour or depth.
- **Faces differ,** one per world: `python3 scripts/deal.py faces` lists open-licence faces by voice, without the ones recent builds used. Look at the name of the business set in each before writing it down.

## 3. The deal

```bash
python3 scripts/deal.py deal <scratch>/worlds.json --phone "<the business's number>" --lead <kind>[,<kind>] \
  --has <what the inputs hold> --out <scratch>/deal.json
```

`--lead` is the kind of the main reason (`message.md` §3); `--has` is what the facts and photos can support (`--help` lists both). It checks the list, then deals **two complete directions,** each with a world, an opening (how the first screen makes its case), a masthead, where the actions sit on a phone, a form for the reasons and a page layout. It leaves out what recent builds used, and everything this business had before.

**Keep what you are dealt.** The combination you wouldn't have picked is the point: working it out is the design. The opening is the boss; the other parts bend to it. When a fact or a photo truly rules a part out, `deal.py redeal` deals that part again and records why. "It would look more usual another way" is not a reason.

## 4. Two first screens

Build both, as well as each other, in two scratch HTML files outside the delivered folder: real logo, words, photos and faces. The first two phone screens and the first desktop screen of each; no motion, no other sections. **Phone first,** composed for a phone, not a desktop page folded up.

What every first screen delivers, whatever its form:

- **The message, whole:** what `message.md` §5 says the first two screens hold. If the words don't fit the form, change the form, not the message.
- **Each action once,** on the phone and on the desktop. The header doesn't repeat what sits with the words; once those scroll away, the header or the phone bar takes the action over (`patterns.md` §2 and §4). On a desktop the phone number stands in the header as text you can click.
- **Someone to feel something about:** a person, a hand at work or the result people come for is on the first phone screen, big enough to read the expression or the detail; if the opening leads with something else (a price list, an object), the person comes in the second.
- **One thing dominates.** Squint: one element wins, then the eye knows where to go.
- **Type sized to the words:** a three-word claim can run 120px on a desktop and 64px on a phone; a fourteen-word claim is stronger at 64 and 38 than broken over seven lines. The lead is at least 18px on a phone.
- **The main action is visible at 360×640.**
- The H1 holds the claim and, somewhere in it, the trade and the town (a smaller first line does it).

Then take the screenshots at 390×664 and 1440×900, and run

```bash
node scripts/first_screen.js <url A> <url B> --history <skill>/history.jsonl --json <scratch>/first.json
```

It prints the words a visitor gets, any action shown twice, and how alike the layout is to earlier builds. Above about 75% on the phone, the layout is one you have made before: change where things sit, not the colours.

## 5. Choose and write it down

Look at the two beside their current site. **Which one would make you call this business?** That one. If it's close, take the one that is less like anything you have seen for this trade. Don't blend the two into something in between. If neither is clearly better than a careful template, list new worlds and deal once more.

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
- When the site is finished, record it so the next one differs: `python3 scripts/deal.py keep <scratch>/deal.json --chose A --screens <scratch>/first.json` with the finished home page measured, and commit the skill's `history.jsonl` with the site.
