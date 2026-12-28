# The look: a calm base, and what only they have

Two ways to fail, both seen often:

- **Convoluted:** a theme laid over everything, a new idea in every section, five background colours, photos sliced to fit shapes. It's original and nobody wants to look at it.
- **A template:** clean, bright, and identical to the last site apart from the logo. Whole photo beside a headline, tiles of services, a portrait, a coloured band of review cards, three steps, a map, a closing panel.

Good sites do two things at once. **The base** is calm and always disciplined in the same way: white ground, their colour, big whole photos, plain bold type (`design.md` §1 to §5). On it stand **a few moments made of material only this business has**. The base makes it beautiful; the moments make it theirs. This file is about the moments.

Start when the message is written (`message.md`).

## Contents

1. Lay the material out
2. The opening
3. The motif
4. The signature
5. The page's own order
6. Two first screens, one choice
7. Write it down

## 1. Lay the material out

Make one picture and look at it for a while: their logo enlarged to about 600px, every photo of their people in a row, every photo of the place and the work, and any picture on their current website (`scripts/photo_sheet.py` makes the sheet; put the logo in the folder too). Then list in `<scratch>/material.md` at least ten things that are theirs, each with where you saw it:

- **In the logo and sign:** its shapes, its curve or border, a drawing in it, how the letters are cut, its two or three colours.
- **In the place:** a stripe on the wall, the floor, the counter, the front door, the van, what they wear.
- **People and work as a set:** who has a photo, what they look like standing side by side; the finished pieces; the animals, cakes, cars.
- **Facts with a shape:** a scale (green, yellow, red), a sequence, a count, a distance, a before and an after, a map, a day by the hour.
- **Words:** what is painted on the van, what customers keep saying, what staff say on the phone, a nickname.
- **What the customer holds or looks at:** the ticket, the sample book, the report, the key tag.

Mark the three that are most beautiful and the three that say the main reason. Something in both lists is your opening.

## 2. The opening

The opening is the first thing an owner compares with the last site they saw, so it has to be impossible anywhere else. Choose the **way** their material makes it:

| Way | What it is | Needs |
|---|---|---|
| `shape` | Their photos inside a shape from their logo | A simple silhouette people know at once, photos that crop well into it |
| `line` | A curve, stripe or edge from their logo or walls that runs through the opening, cuts the photo and carries on down the page | A logo or a place with a strong line, a bright photo |
| `line-up` | The real set standing together as one picture: the team, the vans, the cakes, the finished chairs | Five or more photos taken alike |
| `object` | One thing of theirs or of the customer's, large and clean, that does part of the layout's work | A sharp photo of it on a plain ground, or a drawing simple enough to do well |
| `picture` | One photo good enough to be the whole opening, with their edge, their lettering or their own words in it; or two of theirs that say one thing together | A photo 2000px wide with a quiet area, a person or the result in it; for a pair, the same light, scale and direction |
| `lettering` | Their own word or name as the picture, with people or work in and around it | A short word that already means something to a customer. Never the founding year |
| `change` | Before and after, as the opening | A true pair, taken from the same angle |
| `tool` | The first thing the customer does, drawn from their material: point at what hurts, pick the room, enter the town | A question with four to six answers that sends people to the right page |

Rules that keep it both clean and theirs:

- **One idea.** Say it in a sentence a child would follow: "a paper boat folded from their menu", "the ferry's stripe with the crew standing on it". If it needs explaining, it's convoluted. Drop it.
- **The photos stay whole.** Faces entire, at a size where you can read the expression. If the shape cuts someone's head, change the shape's proportions or the photo, not the head.
- **The swap test.** Put another business's logo, photo and headline into this layout in your mind. If it works as well, you have made a template: go back to the material. A plain photo beside, above or behind a headline always fails, however good the photo.
- **The formula test.** Now say the idea with the business taken out: "the year they opened, made of what the trade works with", "their tools laid out in a row". If the next client could have that sentence too, it's a formula, however beautifully it's made, and two clients who meet will see it. A date is the first idea everyone has about an old business: keep it small, in the text. The idea has to need *this* logo, *these* people, *that* wall.
- **It says the reason,** or stands right beside it. The headline is plain words, never a riddle for the picture to solve.
- **Not a way the last three builds used,** and not a layout an earlier build had (§6): `python3 scripts/history.py show`.

The examples in this file are made up. They show what kind of thing to look for; using one is copying a template.

## 3. The motif

Take one line or shape from the opening and let it do **two to four jobs** further down the home page, and one on each inner page: the edge where a band begins, the spine a list hangs on, the mask of the service photos, the path between steps. It comes from *their* logo, building or work, in the exact form it has there. What every competitor could also draw (a pipe, a wrench, a pair of scissors) belongs to the trade, not to them. It always does a job. Scattered as decoration, tiled as a background or put on everything, it becomes wallpaper.

Draw it once as inline SVG or a clip path and reuse it, always in their own colours and always the same proportions.

## 4. The signature

One section, usually the second or third, turns the strongest fact into something you **understand in two seconds without reading**: a clock face with one coloured hour, for a dentist who sees one patient at a time; the whole bill at its real size with one line on it, for a mover with one price; a street drawn from end to end with their door on it, for a shop that never moved. Large, simple, in the brand colours, with one heading that says it and a sentence of proof under it.

- It comes from a fact in the inputs, with its numbers right.
- No instructions, no legend, no controls needed to get it. Usually it is also the proof piece (`design.md` §7), so the home page has one of these, not two.
- Drawn with the finish of the rest: the page's radius, its line weight, its colours. A diagram that looks like a school worksheet is worse than none.

## 5. The page's own order

The home page is the argument from `message.md` §6. Its sections come from this business's customers, so the order and the set differ from site to site.

- **Three moments, the rest calm.** The opening, the signature and one more section pass the swap test on their own. The other sections are plain and well set, in at most three repeated forms (a heading and a photo; a list; a band). A new form in every section is noise.
- **The services list is the easiest place to be yourself.** How do *these* customers choose? By what's wrong, said the way they'd say it. By looking at a picture of it. By price. By room, by animal, by season. The list takes that form, on the motif if it fits. A grid of icon cards is the form for a business you know nothing about.
- **The reviews too:** one sentence very large; beside the thing they praise; three cards under the photo they talk about; the count as the headline. Not always a coloured band of cards.
- **Avoid the stock order:** services, person, review band, steps, map, closing panel. If yours has come out that way, the argument in `message.md` was generic: fix it there.

## 6. Two first screens, one choice

Write three openings as one sentence each, from three different things on your list, in three different ways, and put each through the swap test and the formula test. Build the best two as scratch HTML outside the delivered folder: real logo, words, photos and face; the first two phone screens and the first desktop screen. **Phone first.** Whatever the idea, each one delivers:

- **The message,** as `message.md` §5 lays it out: trade and town, the claim, the lead, one main action, all readable at a glance.
- **A face, or the work people come for,** about a third of the first phone screen or more.
- **Each action once.** The header doesn't repeat a button that sits with the words; it takes over once those scroll away (`patterns.md` §2).
- **The main action visible at 390×664,** and at 360×640.
- **Six things at most** on the first phone screen, and one of them clearly the largest. When a short phone is tight, the rating moves to the second screen first, then the lead loses a line; the picture shrinks last.

Measure and photograph both:

```bash
node scripts/first_screen.js <url A> <url B> --history <skill>/history.jsonl --json <scratch>/first.json --shots <scratch>/first
```

It prints the words a visitor gets, any action shown twice, and how alike the layout is to earlier builds. The script compares the last six builds. Above 85% on the phone, change the order: what comes first, where the picture sits, what the picture is. From 75% to 85%, set yours beside what the record says of that build (its opening and its order; the page itself isn't here): if a stranger would feel they're related, change where things sit; if they plainly differ, keep yours and say so in DESIGN.md.

Then look at the two beside the business's current site, and answer in this order:

1. **Is it beautiful?** Would you be glad to have made it? Bright, balanced, nothing cut off, nothing fighting. If neither is, the idea is too clever or the photo too weak: take the third.
2. **Is it theirs?** The swap test, with your eyes this time.
3. **Would it make you call?**

The one that wins the first two. Don't blend them.

## 7. Write it down

**The look** in DESIGN.md, half a page:

1. The opening in one sentence, its way, and where its material comes from.
2. The motif and each job it does.
3. The signature and the fact behind it.
4. The base: ground, colours with hex values and jobs, typeface and sizes, radius, photo treatment.
5. The home page: each heading with its form, and which three sections pass the swap test.
6. What you built and didn't choose, and why.

Put the same in `<scratch>/look.json` and check it against earlier builds **before** building the page:

```json
{ "phone": "(555) 010-0199", "way": "line-up", "opening": "the crew standing on the ferry's stripe",
  "motif": "the stripe", "signature": "tide clock with today's crossings", "services": "by-price", "reviews": "one-large",
  "claim": "The [town] ferry that leaves on time",
  "order": ["opening", "crossings", "prices", "review", "crew", "visit"], "face": "Outfit", "brand": "#0A5BA8" }
```

`python3 scripts/history.py check <scratch>/look.json` says what repeats a recent build. When the site is finished: `python3 scripts/history.py keep <scratch>/look.json --screens <scratch>/first.json`, with the finished home page measured, and commit `history.jsonl` with the site. The history is public: no business names, people or towns in it ("The [town] ferry that leaves on time").
