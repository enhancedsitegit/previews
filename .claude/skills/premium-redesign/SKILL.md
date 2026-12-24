---
name: premium-redesign
description: Redesign a small business's website at the Premium design tier. Use when the plan is Premium, or when someone asks for a redesign that must look clearly richer than a Standard build of the same business. Builds on standard-redesign and essential-redesign; adds an art-directed first screen, custom illustration, richer interactions, a matched set of pages and proper second-language layout.
---

# Premium redesign

Premium is the design tier where the site feels made for this one business by a studio. A visitor should feel it within one screen, and someone placing it next to the Standard build of the same business should say, without being told which is which, "this one is in a different league".

This skill covers design only. It does not change what the plan offers outside design.

## What carries over

Everything in `../essential-redesign/` and `../standard-redesign/` still holds and is not repeated here: the honesty rules, the decision table, the phone bar, slide-over panels, preview-honest forms, accessibility, the speed budget, the design direction, the photo set, the signature section and the two critique passes. Read both SKILL.md files first, then this one. Where this file asks for more, this file wins.

## What Premium adds

| Area | Standard | Premium |
|---|---|---|
| First screen | One strong composition | Art-directed: a stage built for this business, with one illustration or graphic idea that no other site would have, and a load moment that tells a small story (under 1.6s) |
| Illustration | Custom icons | Custom SVG illustrations drawn for this business: generic objects, tools, materials or places from its world, in one consistent drawing style (`references/illustration.md`) |
| Type | Two families, a scale | A display face with character, set with real micro-typography: optical sizes, small caps, oldstyle figures in text and lining figures in data, hanging punctuation, ligatures, fleurons or rules from the face itself |
| Signature | One signature section | Two: one about the work (proof) and one that explains the craft (teaching), each interactive |
| Interaction | Tabs, reveals | Compare sliders, an explained illustration, a guided estimate, View Transitions where supported, all keyboard-usable and all working without JavaScript as plain content (`references/interaction.md`) |
| Pages | One page, plus any inner pages | A matched set: the home page and at least one inner page (a service, a town, a project) built from the same parts, so the system shows (`references/pages.md`) |
| Languages | One | When the business serves a second language, it is laid out properly, not machine-swapped (`references/pages.md` §3) |
| Detail | Finishing details list | Everything on the Standard list, plus: custom focus rings that match the motif, a designed 404 or empty state if pages exist, print styles for the estimate summary, a favicon drawn from the illustration style |

## Process

Do steps 1–4 of essential-redesign and steps A–C of standard-redesign first. Then:

### 1. Pick the Premium idea

Write a one-line idea that is bigger than the Standard motif: a world, not a shape. Take it from the business's real history, place or craft, for example "a museum conservation record" for a restorer whose press calls them a choice of museums. Write in DESIGN.md:

1. The idea and the fact it rests on (with its source).
2. The stage: what the first screen is built from (a backdrop colour, an illustration, a framing device like an arch or a catalogue plate) and the single load moment.
3. The drawing style for illustrations: line weight, fill or no fill, the palette subset, the level of detail.
4. The display face and why it belongs to this business (history, region, craft). Optical size and figure settings.
5. The two signature sections, one proof and one teaching.
6. The page set you'll build.
7. Five directions you rejected and why.

### 2. Draw the illustrations

Follow `references/illustration.md`. Draw in SVG by hand, inline, under 12 KB each. Illustrations show generic things (a chair frame, a coil spring, a needle, a bolt of fabric, a street map shape) and never a fake photo, a fake logo, a real person, or a scene presented as something that happened. An illustration that labels parts may only name parts the business's inputs mention, or say plainly that it shows a generic example.

### 3. Build the home page

Twelve-column grid as in Standard. Bands sequenced as in Standard, but at least one band must be built around an illustration rather than a photo. The art-directed first screen must still hold, on a 390×664 phone screen: the name, what they do, where, one proof, the main action and the phone. On phone, the stage simplifies; it never pushes the action below the fold.

### 4. Build the inner page(s)

Follow `references/pages.md`. Same header, footer, tokens and parts. One new composition the home page doesn't use.

### 5. Checks

Run essential's checks (`../essential-redesign/scripts/`) on every page. If no local browser can run, take screenshots in a remote browser through `../../../tier-test/frames.html` and say which checks did not run. Also check:

- every interaction with keyboard only, and with JavaScript off (content must be readable and complete);
- reduced motion: no movement beyond opacity;
- first-load weight of the home page under 650 KB (Premium gets 150 KB more than Essential for fonts and illustrations, and no more);
- every illustration has a text alternative or is marked decorative.

### 6. Critique, three passes

1. Essential's critique list.
2. Standard's critique list.
3. The Premium list in `references/illustration.md` §5 and `references/interaction.md` §6.

### 7. Tier test against Standard

Run the tier test in `design-notes/standard-skill-tier-test.md` (at the repository root) with all three builds. Premium passes only when a fresh reviewer, shown unlabelled screenshots, ranks it first and calls the gap to Standard obvious at a glance. If the gap is "nicer but similar", the Premium build is not done: go back to step 1 and push the idea further, don't add more decoration. Section 5 of `design-notes/standard-skill-tier-test.md` (at the repository root) lists what the first full tier test taught about the Premium gap.

### 8. Hand off

As in Standard, plus: list each illustration and what it shows, and note anything that needs the owner's confirmation (for example, that the layers named in a cutaway match how they work).
