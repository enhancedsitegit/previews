---
name: standard-redesign
description: Design and build a Standard-plan website for a local business, a full multi-page site (up to ten pages) art-directed from the business's own identity, plus an owner pitch page that audits their current site, shows the problems it fixes, makes the case for more customers and explains how the site helps on Google Maps. Use it whenever you are asked for a Standard site, a Standard redesign or makeover, a multi-page preview site for a local business, or a site that must look clearly a level above Essential, including when you are given only a business's name and town or phone (the skill gathers the facts, reviews, rating and photos itself). Do not use it for Essential or Premium work, for prospecting, or for outreach emails.
---

# Standard redesign

A Standard delivery is two things: **a multi-page website** for the business, and **a pitch page** written to the owner. Together they have to make the owner think four things:

1. **"This is levels ahead of my current website."** Not cleaner, not a bit more modern: a different league, and still unmistakably theirs.
2. **"This fixes problems I never knew I had."** Measured on their own site, shown on their own phone screen.
3. **"This will bring me more customers."** Every change tied to what their customers weigh, in their customers' words and in published figures.
4. **"This helps me on Google Maps too."** How Google decides, what the site does about it, and what to do on their listing, without promises we can't keep.

If the owner's reaction would be "it's better than mine, marginally", they won't reply. That is the failure this skill exists to prevent.

## How it relates to Essential

This skill sits on top of `essential-redesign`. **Read `../essential-redesign/SKILL.md` and its references first.** Everything there holds: gathering from a name, the research and decision table, the contact paths (including the Google Maps link and the map for businesses customers visit), the honesty rules, the craft bar and the checks. This file adds to it, and where they differ, this file wins.

What Standard adds:

| | Essential | Standard |
|---|---|---|
| Pages | One home page | Up to ten: home, a page per main service, work, about, visit, reviews, booking or estimate |
| Design | Clear and well crafted, colours and type from the business | Art-directed: a concept drawn from the business's identity, photography leading, type at real scale, finished in every detail |
| Interaction | Only what the page needs | One signature interaction built from their strongest proof, plus smooth, restrained motion |
| Local search | Title, description, structured data | Pages and words matched to how people search and to their Google listing (`references/local-search.md`) |
| For the owner | A short summary | The pitch page: audit of their current site, the case for more customers, Google Maps explained (`references/pitch.md`) |
| Quality | One critique pass | Hard gates on every page, three critique passes and the owner's-eyes test |

## The references

- `references/direction.md`: art direction. The bar, the concept from their identity, type, colour, photography, finishing details, template tells, and the Design direction with sketches.
- `references/composition.md`: the toolbox. The first-screen contract, hero forms, proof, services and prices, the signature interaction, people, location, FAQ, rhythm, the Standard critique list.
- `references/pages.md`: the page set, the header and menus, and the layout of each page type.
- `references/local-search.md`: what Google says decides local results, what the site does about each part, the build checklist, structured data, and what the owner can do on their listing.
- `references/pitch.md`: the owner pitch page.
- `references/motion.md`: the motion layer.
- `references/tier-test.md`: only when the skill itself is being tested.
- `scripts/audit_site.js`: measures a site on a throttled phone and screenshots it (the current site, then the new one).
- `scripts/photo_set.py`: crops, grades and exports the photos as one set.
- `scripts/site_check.js`: the gate. Runs Essential's `check.js` on every page plus site-wide checks.
- `assets/pitch-compare.html`: the Today and New site compare for the pitch.
- `assets/open-now.js`: the live open-now status, from the confirmed hours, in the business's time zone.

Scripts need Playwright (`require('playwright')`; if it isn't found, set `NODE_PATH=$(npm root -g)`) and Python 3 with Pillow.

## The process

Folders: build in the folder you were given. If none was given and you're in this repository, use `standard-site-previews/<business-name>/` (lowercase, hyphens). The brief, the audit and working files go in a scratch folder outside the repository (where Essential's gather says "next to the page", read: in that scratch folder); the delivered folder holds the pages, `assets/`, `pitch/` and `DESIGN.md`. Other sites in the repository are not inputs or templates: don't open them.

### 1. Gather

If you were given only a name and an identifier, follow `../essential-redesign/references/gather.md`: the same fixed sources, the same budget, the same rules. Its budget covers gathering facts, reviews and photos; the audit (step 2), network requests and reading the booking or estimate system come on top. Two additions for Standard:

- **Asking for network access is not a question to a person.** If a host you need is blocked, request it with the environment tool as gather.md says, even when you were told nobody will answer questions. If the request isn't granted, carry on and note what was blocked. Some hosts only show up once the first ones work (a site's font or image servers, a booking system's own image host): ask again for those, in one request. A request waits until someone answers, sometimes for hours, so ask only for what the work can't be judged without (their site, its fonts and images, the booking or estimate page itself). A host that only serves a booking page's decoration isn't worth the wait: note it and carry on.
- From the Google listing, also note the category it shows, whether hours and a website link appear, how many of the visible reviews have a reply from the owner, and roughly how many photos are the owner's. Signed out, Google shows a limited view with no "By owner" tab: count the owner's photos from each photo's attribution line (the business's own name), and if no visible review has a reply, write that replies weren't visible rather than that there are none. The pitch uses these (`references/local-search.md` §5).
- **Reading their own site** takes one read per menu page and isn't held to gather.md's count of about 20, which is for finding things. A long list of reviews on their own site (testimonials, survey comments) is read newest first until you have about 40 readable ones or it runs out; don't page through the rest.
- Save the identity material: the logo at the best size available, photos of the sign, storefront, van or premises, and anything that shows how they present themselves.

### 2. Audit the current site

```bash
node scripts/audit_site.js <their-site-url> <scratch>/audit/current/
```

Run it on the home page, and on the booking or contact page if it's separate. It measures on a throttled phone, lists findings, and saves the screenshots the pitch compares. Then look at the screenshots and add what the script can't judge (`references/pitch.md` §1). Read its "Blocked here" line: if this machine couldn't reach the hosts that serve their fonts or images, ask for them (gather.md, Network access) and run it again. No website at all: audit what a customer finds instead (`references/pitch.md` §1).

### 3. Research, decide, map the ways to act

Essential steps 1 to 3 as written: the inventory and contact sheet, the buying situation, the review tally, the decision table, the ranked contact paths, and whether customers come to the business (Directions and the map) or it comes to them.

### 4. Art direction

Read `references/direction.md` and write the **Design direction** in DESIGN.md before any code: the identity material, the concept, up to three references, type, colour, photos, the signature interaction, ASCII sketches of the first phone and desktop screens, the home page's section shapes and one service page, and the template tells you kept and why.

Then try three structurally different first screens beside a plain baseline, and keep the one that is a level above it at a glance (`references/direction.md` §11). Build nothing else before this choice.

### 5. Plan the pages and local search

Read `references/pages.md` and `references/local-search.md`. List the pages, each with its job, its title, its H1 and the "service + town" phrase it is written for. Match the service pages to the services customers search for and to the listing's category.

### 6. Photos

Read `references/composition.md` §12 and run `scripts/photo_set.py`. The hero form follows from what the best photo can honestly fill (`references/direction.md` §7).

### 7. Build

As Essential step 6, with these changes:

- **Shared files:** `assets/site.css` and `assets/site.js` shared by every page, one folder per page with its own `index.html`, relative links (`references/pages.md` §2).
- **Components** from `references/composition.md`; behaviour code from `../essential-redesign/references/patterns.md`, restyled.
- **Motion** last, from `references/motion.md`, once layout, copy and photos are right.
- **Budget:** each page's first load within Essential's budget (about 500 KB and 10 requests).
- **Copy:** the business's own words first, the customer's words for services, buttons that say what happens.

### 8. Gates

Serve the parent folder with `nohup python3 -m http.server <port> --bind 127.0.0.1 > server.log 2>&1 &` (a server started as a time-limited background task stops after about 30 minutes; check it still answers before each check) and run:

```bash
node scripts/site_check.js http://localhost:<port>/<folder>/ <folder> <scratch>/checks/
python3 ../essential-redesign/scripts/verify_quotes.py <reviews> <folder>/<page>/index.html --also <facts>   # every page with quotes
```

and a copy of `../essential-redesign/scripts/states_template.js` filled in for the home page and the booking or estimate page. Its reduced-motion check expects every transition to be off; Standard keeps short opacity and colour fades under reduced motion (`references/motion.md` §5), so set `reducedMotionAllows` in its CONFIG to the list its comment gives for Standard. Anything it still lists as moving is a real failure. If the site books through an outside system, the booking page's copy has no form: set the form selectors to null and check the booking buttons, the phone menu and the bar instead. The template opens its form in a slide-over; for a form set inline on the page, keep its checks but replace the open step with a scroll to the form. Radio buttons hidden behind styled labels are clicked through their label, not the input. The site passes when:

- `site_check.js` says PASS: no must-fix on any page (no sideways scroll at 360 or 390, no tap target under 24px, no photo shown above its size, no leaked "None" or "undefined", unique titles, one H1 per page, links that resolve, structured data that parses);
- every quote passes `verify_quotes.py`;
- every should-fix is fixed, or DESIGN.md says why it is right as it is.

Don't go on to the pitch until the site passes.

### 9. Critique passes

On screenshots, not code:

1. Essential's critique list (`../essential-redesign/references/craft.md` §12), for the home page and each page type.
2. The Standard critique list (`references/composition.md` §13). Its first item is the **owner's-eyes test**: the new first screens beside their current site's. If the difference isn't obvious at a glance, rework the weakest part (usually the hero, the type scale or the photos), not the details.
3. The motion check (`references/motion.md` §8), on desktop and phone, once with reduced motion on.

Fix, run the gates again.

### 10. The pitch

Read `references/pitch.md`. Run `scripts/audit_site.js` on the new home page (served locally) for the same measurements and screenshots, then build `pitch/index.html`. Check it with `check.js` and `verify_quotes.py`, and read it once as the owner on a phone screenshot: find the sentence that delivers each of the four goals.

### 11. Hand off

The folder holds the pages, `assets/`, `pitch/` and `DESIGN.md` (Design direction, the page list with each page's search phrase, the decision table, Facts to confirm, and the gate results). Finish with a short summary: what the research found, the concept, the pages, the audit's main findings, the gate results, and what still needs the owner.

### The tier test (testing the skill only)

Skip on a client build. When the skill itself is being changed, read `references/tier-test.md`.

## Honesty, restated

Everything in Essential's honesty rules holds. At this level, design and the pitch can imply things words don't:

- **Photo correction is not retouching.** Exposure and white balance only; never change, remove or add anything in the work.
- **Proof carries only facts.** A badge, stat or check never holds "certified", "award", "guaranteed", a rating or a number the inputs don't give. Nothing that looks like a seal they don't have. A count you made from the gathered reviews ("412 of 430 survey ratings were five stars") counts as given when you checked it by reading, the page names its source and period beside it, and DESIGN.md says how it was counted.
- **Scale implies importance.** Unconfirmed facts (hours, prices, staff) are never set large. Prices their own booking system or price list shows count as published, and so does a price worked out from their own stated rule, labelled as that rule.
- **The audit is measured, not judged.** Every finding about the current site is something the owner can see or check, with the number, the date and how it was measured. No mocking, no "outdated" or "ugly". Findings the script marks unverified stay out.
- **No promises about Google.** Quote Google's own words, say what the site does, and never promise rankings, positions, traffic or a number of customers (`references/local-search.md` §6).
- **The pitch speaks as Enhanced Site, the site speaks as the business.** How we researched stays in DESIGN.md and the pitch footnote, never on the site.
