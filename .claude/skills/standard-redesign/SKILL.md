---
name: standard-redesign
description: Design and build a Standard-plan website for a local business, a full multi-page site (up to ten pages) that makes the case for choosing this business, in a clean, bright, photo-led design whose home page has elements only that business could have, that fixes the problems measured on their current site and is built to work with their Google Maps listing. Use it whenever you are asked for a Standard site, a Standard redesign or makeover, a multi-page preview site for a local business, or a site that must look clearly a level above a basic one-page site, including when you are given only a business's name and town or phone (the skill gathers the facts, reviews, rating and photos itself). Do not use it for Essential or Premium work, for prospecting, or for outreach emails.
---

# Standard redesign

A Standard delivery is **a multi-page website** for the business, and nothing else: no pitch page, no page addressed to the owner. The site alone has to make the owner think:

1. **"This is levels ahead of my current website"**, and still unmistakably theirs.
2. **"This fixes problems I never knew I had"**: you measure their own site first, and the new one clears every problem found.
3. **"This will bring me more customers"**, tied to what their customers weigh.
4. **"This helps me on Google Maps too"**: the pages, words and details match how people search and what their listing says.

An owner who thinks "it's a bit better than mine" doesn't reply. That is the failure this skill exists to prevent.

This skill is complete on its own. Everything you need is in this folder; other skills and other sites in the repository are not inputs or templates, so don't open them.

## What makes it Standard

A good one-page site (the Essential plan) is clear, fast and honest. Standard keeps all of that and adds:

- **A message.** From the first phone screen a visitor knows why to pick this business over the next one on the map, in specific, provable reasons. This is the job; everything else serves it.
- **Beauty anyone can see.** White ground, their own colour, whole bright photos of people, plain bold type, everything lined up. An owner with no eye for design still feels it at a glance, on a phone.
- **A home page that couldn't be anyone else's.** The opening and two more moments are made from this business's own material: a shape from their logo, their people, a fact turned into a picture. Never a template, and never a theme laid over the page.
- **Depth:** up to ten pages, one per main service, with the work, the people, prices and policies in plain words.
- **A proof piece:** one thing the visitor can use that shows the main reason instead of saying it, with smooth, restrained motion.
- **Local search:** pages and words matched to how people search and to their Google listing.

If the home page would still work with another business's logo on it, or if it's original but not lovely to look at, it isn't Standard yet.

## The files

Read each when its step comes, not all at once.

| File | Read at |
|---|---|
| `references/gather.md` | Step 1: from a name to a brief |
| `references/research.md` | Step 3: what customers weigh, the decision table, the ways to act |
| `references/message.md` | Step 4: the reasons, the claim, the first two phone screens in words, the page as an argument |
| `references/direction.md` | Step 5: what only this business has, the opening, the motif, the signature, two first screens |
| `references/pages.md` | Step 6: the page set and each page type |
| `references/local-search.md` | Step 6: Google's own words and the build checklist |
| `references/design.md` | §1 to §5 at step 5, the rest at steps 7 to 10: the calm base (type, colour, photos), proof, every part of the site, the critique list |
| `references/motion.md` | Step 8, last: the motion layer |
| `references/patterns.md` | When you build a menu, panel, phone bar, filter or form: tested behaviour code to copy |

Scripts (Playwright via `require('playwright')`; if it isn't found, set `NODE_PATH=$(npm root -g)`; Python 3 with Pillow):

- `scripts/history.py`: what earlier builds used (`history.jsonl`), whether a plan repeats it, typefaces to pick from.
- `scripts/first_screen.js`: the words, the repeated actions and the layout of any page's first screens, and how alike they are to earlier builds.
- `scripts/audit_site.js`: measures a site on a throttled phone and screenshots it.
- `scripts/photo_sheet.py` and `scripts/photo_set.py`: the contact sheet, then crops, grading and WebP export.
- `scripts/review_tally.py`: counts review themes and names.
- `scripts/site_check.js`: the gate. Runs `scripts/check.js` on every page plus the site-wide and first-screen checks.
- `scripts/verify_quotes.py`: every quote against its source, word for word.
- `scripts/states_template.js`: keyboard, focus, panels and reduced motion, filled in per page.
- `assets/open-now.js`: the live open-now status. `assets/compare.html`: a before and after to drag, for a true pair of their own work.

## The process

**Folders.** Build in the folder you were given. If none was given and you're in this repository, use `standard-site-previews/<business-name>/` (lowercase, hyphens). The brief, the audits and all working files go in a scratch folder outside the delivered one. The delivered folder holds the pages, `assets/`, `robots.txt` and `DESIGN.md`.

1. **Gather.** Given only a name and an identifier, follow `references/gather.md`. Given a brief, check it against the same rules.
2. **Audit their current site.** `node scripts/audit_site.js <their-url> <scratch>/audit/current/` on the home page and the booking or contact page. Then look at the screenshots and list the problems the new site has to clear, costliest first, each with its number:
   - Where the phone number, the rating and the main action are, in phone screens from the top (a screen is 664px tall at 390px wide), and whether the first screen says why to choose them (`scripts/first_screen.js` prints the words a visitor gets).
   - Anything stale, wrong or broken: hours, name, phone or address that disagree with the Google listing, a dated notice, a dead link, a booking path hidden on a phone, a stranger's photo passed off as theirs, a pop-up over the first screen.
   - What it does well, to keep: the logo, the colours, the photos, the words people know.

   With no website, the "current site" is the Google listing. If the site refuses the script, measure nothing and say so in DESIGN.md; a tool inside their page that refuses this browser probably works for customers, so don't call it broken. If the script reports blocked hosts that serve their fonts or images, ask for them and run it again.
3. **Research.** `references/research.md`: the buying situation, the review tally, the decision table, the ranked ways to act, and whether customers come to the business. The decision table goes in DESIGN.md.
4. **The message.** `references/message.md`: the person choosing, what competitors all say, the reasons with their proof, the claim and the lead, the first two phone screens as plain text, the home page as a list of headings. Don't start designing until the text alone would make you call.
5. **The look.** Read `references/direction.md` and `references/design.md` §1 to §5. `python3 scripts/photo_sheet.py <photo-dir> <scratch>/sheet` with the logo in the folder, the list of what only they have, three openings in a sentence each, the best two built as first screens and compared, one chosen, written down and checked with `scripts/history.py check`. Build nothing else before this choice.
6. **Plan the pages.** `references/pages.md` and `references/local-search.md` §3: each page with its job, its own reason, title, H1 and the "service + town" phrase it is written for.
7. **Photos.** `scripts/photo_set.py` with a `photos.json` plan (`references/design.md` §5).
8. **Build.** Plain HTML, CSS and a little vanilla JS: no frameworks, CDNs, widgets, trackers or icon fonts. `assets/site.css` and `assets/site.js` shared by every page, one folder per page, relative links. Self-hosted woff2 fonts with their licence files. Each page's first load within about 500 KB. The business's JSON-LD on every page (`references/local-search.md` §4). Every page `noindex, nofollow`, a `robots.txt` that disallows crawling, and a footer line saying it's a preview. Motion last (`references/motion.md`), once layout, copy and photos are right.
9. **Gates.** Serve a folder that holds the site folder and nothing else of yours (a link to the site in an empty folder will do), so the site runs under a path as it will when published and your working files aren't served (`nohup python3 -m http.server <port> --bind 127.0.0.1 --directory <that folder> > <scratch>/server.log 2>&1 & echo $!`, on a line of its own, not inside brackets or after `cd …;`, so the number it prints is the server's, to stop it by at the end; a server started as a time-limited background task stops after about 30 minutes, so check it still answers before each run) and run (`site_check.js` takes about two minutes for ten pages: start it in the background):
   ```bash
   node scripts/site_check.js http://127.0.0.1:<port>/<folder>/ <full path to the site folder> <scratch>/checks/
   python3 scripts/verify_quotes.py <reviews.json> <folder>/<page>/index.html --also <facts.md>   # each page with quotes
   ```
   and a copy of `scripts/states_template.js` filled in for the home page and the booking or estimate page. If booking is an outside system, set the form selectors to null and check the buttons, menu and bar; on a page with no phone bar or closing section by design (the booking page), null those checks too; for a form set on the page rather than in a slide-over, replace the open step with a scroll to the form; radio buttons hidden behind styled labels are clicked through the label. The site passes when `site_check.js` reports no must-fix, every quote passes, the states script passes, and every should-fix is fixed or explained in DESIGN.md. Its report starts with the words a visitor reads first: read them as that visitor. Then run `scripts/audit_site.js` on the new home page and go down the step 2 list: every problem found on the old site is gone, or DESIGN.md says why not.
10. **Critique.** On screenshots, not code: the critique list (`references/design.md` §13) and the motion check (`references/motion.md` §6). Look first at the whole phone page at once, as a picture: anything ugly, heavy or unbalanced goes before anything else is fixed. When something big is weak (the opening, the photos, the case), rework that before any detail. Fix, run the gates again, then record the build (`references/direction.md` §7).
11. **Hand off.** DESIGN.md holds the Message, The look, the decision table, the page list with search phrases, Facts to confirm and the gate results. It is served with the preview, so the owner may read it: describe their photos, site and team plainly and kindly ("too small for the first screen", "a playful shot, kept for the team section"), never as their fault. Finish with a short summary: what the research found, the main reason to choose them, the look and what in it is theirs alone, the pages, the three costliest problems on their current site and what the new one does about each, the gate results, and what still needs the owner.

## Honesty

The owner is judged by every word on the site. These rules have no exceptions.

- **Every fact comes from the inputs.** Never invent testimonials, ratings, counts, prices, guarantees, response times, awards, years in business, staff names, "family-owned", "best in town" or any claim the inputs don't support. What's missing or contradictory goes in **Facts to confirm** in DESIGN.md, not on the page. A role only customers describe (a mother on the phone, a son on the job) can carry the claim, without names, when two or more recent reviews agree and nothing the business says is against it; it goes first in Facts to confirm. A page can be excellent without prices or staff photos; it can't survive a made-up fact.
- **Reviews word for word**, typos kept, cuts marked "…", the reviewer's name as the source shows it, with the source and the year. If the source mangled characters (dropped apostrophes, `&amp;`), restore only those and say so in DESIGN.md. `verify_quotes.py` checks every quote.
- **Numbers exactly as seen**, with the date read in DESIGN.md. Dates (the date read, "4 days ago", today's hours) are the business's local date, not this machine's. A count you made yourself ("412 of 430 survey ratings were five stars") goes on the page only when you checked it by reading, with its source and period beside it.
- **The business's own photos first.** Their people, place and work in their own photos always come first. Only when they have no usable photo of people may a licensed stock photo of a customer moment carry the opening and one more place (`references/design.md` §5): never presented or captioned as their customer, team, premises or work, never with their logo added, and listed in DESIGN.md with its source and licence. No AI images, no photos customers posted, no photos of another business. Correction is exposure and white balance only; never change, remove or add anything in the work. Captions say only what is visible, plus what the source says about that photo.
- **Proof carries only facts.** No badge, seal or check mark for something they don't have. Unconfirmed facts are never set large.
- **The business's own facts in the present tense**, as last published, unless the inputs contradict them; each one that could have changed (staff, prices, offers) also goes in Facts to confirm. Dates belong on other people's words (reviews, press), not on the team or the services. What's contradicted or clearly over (an old holiday notice, two sets of hours) stays off; say how to find out instead. An undated notice that could apply right now (someone away, a closure) stays off too and is the first question for the owner. Holiday hours the Google listing or their own site gives for the coming days go in `open-now.js` as `dates`, so the live status and today's row are right, with no notice of their own.
- **Offers** only when the inputs say what the customer gets and nothing suggests they ended, shown exactly as published. A vague or old one, or one that ends within about a month (the owner sees the preview later), stays off the page and becomes a question for the owner. Prices their booking system or price list shows count as published, and so does a price worked out from their own stated rule, labelled as that rule.
- **"Open now"** only computed from confirmed hours (`references/design.md` §10).
- **The site speaks as the business.** How you researched (where you read a review, what was blocked, "the reviews we read") stays in DESIGN.md.
- **The audit is measured, not judged.** Every finding about the current site is something the owner can see or check, with the number, the date and the method. No mocking.
- **No promises about Google** (`references/local-search.md` §6).
