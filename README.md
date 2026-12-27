# Previews

Website makeover previews for local service businesses, published with GitHub Pages from `main`:
`https://enhancedsitegit.github.io/previews/<folder>/`

Every preview is marked as a preview in its footer, carries `noindex`, and its forms send nothing.

## What's in this repository

Every top-level folder and file, what it holds, and when you'd open it.

| Folder or file | What it holds | When you'd use it |
|---|---|---|
| `essential-site-previews/` | Essential-plan previews: one single-page site per business | To show a business owner their Essential preview, or to review or edit one |
| `standard-site-previews/` | Standard-plan previews: one multi-page site per business | To show a business owner their Standard preview, or to review one |
| `standard-site-build/` | The source, build script and checks that generate three of the Standard previews (J.T. Burke, Elite, First Choice) | To change one of those three sites: edit the source here, then rebuild |
| `design-notes/` | The design playbook, and working notes from building the Standard sites (lessons, owner questions, photo list) | To learn how the sites are designed, or to see what's still open with an owner |
| `design-tests/` | Sites built only to test designs: a made-up company and one business built at all three plans | To compare plans side by side, or to try a design idea without touching a real preview |
| `.claude/` | The two Claude Code skills, `essential-redesign` and `standard-redesign`, that build new previews | To make a new preview: ask Claude Code in this repository for an Essential or Standard site |
| `README.md` | This guide | To find your way around |
| `404.html` | The page visitors see when an address doesn't exist; for the three generated Standard sites it shows that site's own not-found page | Rarely; it's rebuilt by `standard-site-build/build.py` |
| `robots.txt` | Tells search engines not to index anything here | Never; it keeps previews out of search |
| `.gitignore` | Files Git should skip, like screenshots in the root and temporary build files | Never, unless a new kind of temporary file appears |

## Previews

| Folder | What it is |
|---|---|
| `essential-site-previews/` | Essential-plan home pages, one folder per business, each served at `/previews/essential-site-previews/<business>/` |
| [`essential-site-previews/tony-marzano/`](https://enhancedsitegit.github.io/previews/essential-site-previews/tony-marzano/) | Tony Marzano Plumbing & Heating, plus `pitch.html` (the owner pitch) and the audit |
| [`essential-site-previews/imperial-upholstery/`](https://enhancedsitegit.github.io/previews/essential-site-previews/imperial-upholstery/) | Imperial Decorating & Upholstering |
| [`essential-site-previews/spring-glen-vet/`](https://enhancedsitegit.github.io/previews/essential-site-previews/spring-glen-vet/) | Spring Glen Veterinary Clinic |
| [`essential-site-previews/rockys-barber/`](https://enhancedsitegit.github.io/previews/essential-site-previews/rockys-barber/) | Rocky's Barber Shop |
| [`essential-site-previews/acme-lock/`](https://enhancedsitegit.github.io/previews/essential-site-previews/acme-lock/) | Acme Lock & Safe (built by the skill from the name alone) |
| `standard-site-previews/` | Standard-plan multi-page sites, one folder per business, each served at `/previews/standard-site-previews/<business>/` |
| [`standard-site-previews/imperial-upholstery/`](https://enhancedsitegit.github.io/previews/standard-site-previews/imperial-upholstery/) | Imperial Decorating & Upholstering, West Hartford, CT, 10 pages plus [`pitch/`](https://enhancedsitegit.github.io/previews/standard-site-previews/imperial-upholstery/pitch/) (the owner pitch). Built by the Standard skill from the name alone |
| [`standard-site-previews/rockys-barber/`](https://enhancedsitegit.github.io/previews/standard-site-previews/rockys-barber/) | Rocky's Barber Shop, Milford, CT, 7 pages plus [`pitch/`](https://enhancedsitegit.github.io/previews/standard-site-previews/rockys-barber/pitch/) (the owner pitch). Built by the Standard skill from the name alone (round 22: in blind tests it ranked first against the previous build, Essential and the current site, and its first screen read as the least generic) |
| [`standard-site-previews/spring-glen-vet/`](https://enhancedsitegit.github.io/previews/standard-site-previews/spring-glen-vet/) | Spring Glen Veterinary Clinic, Hamden, CT, 10 pages plus [`pitch/`](https://enhancedsitegit.github.io/previews/standard-site-previews/spring-glen-vet/pitch/) (the owner pitch). Built by the reworked Standard skill (round 38); it replaces the round 22 build, which is in the Git history |
| [`standard-site-previews/saf-t-auto/`](https://enhancedsitegit.github.io/previews/standard-site-previews/saf-t-auto/) | SAF-T Auto Centers, Wallingford, CT, 10 pages plus [`pitch/`](https://enhancedsitegit.github.io/previews/standard-site-previews/saf-t-auto/pitch/) (the owner pitch). Built by the reworked Standard skill (round 38) |
| [`standard-site-previews/riley-plumbing/`](https://enhancedsitegit.github.io/previews/standard-site-previews/riley-plumbing/) | Riley Plumbing & Heating, Berlin, CT, 8 pages plus [`pitch/`](https://enhancedsitegit.github.io/previews/standard-site-previews/riley-plumbing/pitch/) (the owner pitch). Built by the reworked Standard skill from the name and phone number alone (round 39) |
| [`standard-site-previews/jt-burke-roofing/`](https://enhancedsitegit.github.io/previews/standard-site-previews/jt-burke-roofing/) | J.T. Burke & Sons (roofing, siding, windows), West Hartford, CT |
| [`standard-site-previews/elite-heating-air/`](https://enhancedsitegit.github.io/previews/standard-site-previews/elite-heating-air/) | Elite Heating & Air Conditioning, Elk Grove, CA |
| [`standard-site-previews/first-choice-lawn-tree/`](https://enhancedsitegit.github.io/previews/standard-site-previews/first-choice-lawn-tree/) | First Choice Lawn & Tree Service, Knoxville, TN |

Each Essential folder holds `index.html`, `assets/` and a `DESIGN.md` with the reasoning and the **Facts to confirm** for the owner. That list is the reviewer's checklist before anything goes to a client.

`standard-site-previews/jt-burke-roofing/`, `standard-site-previews/elite-heating-air/` and `standard-site-previews/first-choice-lawn-tree/` are generated: edit their source in `standard-site-build/source/` and run `python3 standard-site-build/build.py`, never the built pages. Each has a `DESIGN.md` and a `LAUNCH.md` (what to change before a site goes live). `standard-site-previews/imperial-upholstery/`, `standard-site-previews/rockys-barber/`, `standard-site-previews/spring-glen-vet/`, `standard-site-previews/saf-t-auto/` and `standard-site-previews/riley-plumbing/` are edited directly, like the Essential folders.

## The Essential skill

`.claude/skills/essential-redesign/` builds an Essential-plan home page for one local business.

- **Use:** in a Claude Code session on this repository, ask for an Essential site and give the business name plus a town, address or phone number, for example "Make an Essential site for Acme Lock & Safe, North Haven, CT, (203) 239-0333".
- **What it does:** it confirms the right business, then collects the facts, the Google rating and reviews, and the business's own photos from a fixed short list of sources (its website, its Google listing, its own social pages, Yelp). Then it plans and builds the page and runs its checks. It takes about 10 to 15 minutes. Expect an approval card when it needs to reach a website the environment doesn't allow yet.
- **What it delivers:** a first draft to review and adjust, not a finished site. Nothing on it is invented; anything unconfirmed is in DESIGN.md's Facts to confirm.
- `SKILL.md` is the process; `references/` holds the research method, the source checklist (`gather.md`), craft rules and code patterns; `scripts/` holds the checks.

## The Standard skill

`.claude/skills/standard-redesign/` builds a Standard-plan site: the full page set (up to ten pages) for one local business, a clear visual step up from Essential.

- **Use:** in a Claude Code session on this repository, ask for a Standard site and give the business name plus a town, address or phone number, as for Essential. It gathers the facts the same way, audits the business's current site on a simulated phone, and art-directs the site from the business's own identity (sign, logo, premises, colours).
- **What it delivers:** a folder under `standard-site-previews/<business>/` with one folder per page, `assets/`, a `DESIGN.md` with the design direction and the Facts to confirm, and `pitch/`: a page written to the owner showing what's wrong with their current site (measured), why the new one brings in more customers, and how it helps on Google Maps. The pitch is not linked from the site and is kept out of search.
- `SKILL.md` is the process; `references/` holds gathering the brief, customer research, design, pages, local search, motion, the pitch and tested code patterns; `scripts/` holds the current-site audit (`audit_site.js`), the page and whole-site checks (`check.js`, `site_check.js`), the photo sheet and set, the review tally and the quote check (`verify_quotes.py`). It is complete on its own and doesn't read the Essential skill.

## Notes and tests in detail

| Folder | What it is |
|---|---|
| `standard-site-build/` | Source (`standard-site-build/source/<site>/`), build script (`build.py`) and browser checks (`checks.js`, `check_edges.js`, results in `speed-test-results/`) for `standard-site-previews/jt-burke-roofing`, `standard-site-previews/elite-heating-air` and `standard-site-previews/first-choice-lawn-tree` |
| `design-notes/standard-site-build-notes/` | Working notes for those three sites: lessons learned, owner questions, photo list, routing plan, review screenshots |
| `design-notes/standard-skill-tier-test.md` | How the Standard skill is tested (blind reviewers comparing it with Essential and the current site), and the results of each round, including a blind benchmark against real local-business sites from design roundups |
| `design-notes/design-playbook/` | The design playbook merged from the design skills, and a reviewer's favourite details |
| `design-tests/fictional-lighting-company/` | Bellwick Landscape Lighting, a concept site for a made-up company, built to test the playbook |
| [`design-tests/standard-premium-study/spring-glen-vet/`](https://enhancedsitegit.github.io/previews/design-tests/standard-premium-study/spring-glen-vet/) | A study for a more premium Standard look and motion, on the Spring Glen vet home page. Version 6: one white page cut by hairlines, edge to edge, with no floating cards. The sharpest photo the clinic has runs to the screen edge in the hero; the people are shown whole, in the rooms they work in, and Dr. Mags stands beside his clients' words. The clinic logo is redrawn as a vector with the name set in type. The headline comes from what clients repeat in reviews. Hours, map, new patients, payment and a quote sit in hairline cells with a live open-now status; phones get their own first screen with every fact on it. Nothing fades, rises or zooms into view; motion answers the visitor or shows live state. Version 6 follows a blind panel against two national vet chains and a dental chain: the hero is cropped clear of the awning, the review tabs fit one phone row, an empty band on phones is gone and the body text is darker. |
| [`design-tests/imperial-plan-comparison/`](https://enhancedsitegit.github.io/previews/design-tests/imperial-plan-comparison/) | The same business (Imperial) built at Essential, Standard and Premium, to test that each plan looks clearly better than the one below. `frames.html` shows a page in several scrolled frames for screenshots |
