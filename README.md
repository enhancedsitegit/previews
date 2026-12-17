# Previews

Website makeover previews for local service businesses, published with GitHub Pages from `main`:
`https://enhancedsitegit.github.io/previews/<folder>/`

Every preview is marked as a preview in its footer, carries `noindex`, and its forms send nothing.

## Previews

| Folder | What it is |
|---|---|
| `essential/` | Essential-plan home pages, one folder per business, each served at `/previews/essential/<business>/` |
| [`essential/tony-marzano/`](https://enhancedsitegit.github.io/previews/essential/tony-marzano/) | Tony Marzano Plumbing & Heating, plus `pitch.html` (the owner pitch) and the audit |
| [`essential/imperial-upholstery/`](https://enhancedsitegit.github.io/previews/essential/imperial-upholstery/) | Imperial Decorating & Upholstering |
| [`essential/spring-glen-vet/`](https://enhancedsitegit.github.io/previews/essential/spring-glen-vet/) | Spring Glen Veterinary Clinic |
| [`essential/rockys-barber/`](https://enhancedsitegit.github.io/previews/essential/rockys-barber/) | Rocky's Barber Shop |
| [`essential/acme-lock/`](https://enhancedsitegit.github.io/previews/essential/acme-lock/) | Acme Lock & Safe (built by the skill from the name alone) |
| `standard/` | Standard-plan multi-page sites, one folder per business, each served at `/previews/standard/<business>/` |
| [`standard/imperial-upholstery/`](https://enhancedsitegit.github.io/previews/standard/imperial-upholstery/) | Imperial Decorating & Upholstering, 10 pages, the Standard skill's worked example |
| [`standard/jtb/`](https://enhancedsitegit.github.io/previews/standard/jtb/) | J.T. Burke & Sons (roofing, siding, windows), West Hartford, CT |
| [`standard/elite/`](https://enhancedsitegit.github.io/previews/standard/elite/) | Elite Heating & Air Conditioning, Elk Grove, CA |
| [`standard/fcts/`](https://enhancedsitegit.github.io/previews/standard/fcts/) | First Choice Lawn & Tree Service, Knoxville, TN |

Each Essential folder holds `index.html`, `assets/` and a `DESIGN.md` with the reasoning and the **Facts to confirm** for the owner. That list is the reviewer's checklist before anything goes to a client.

`standard/jtb/`, `standard/elite/` and `standard/fcts/` are generated: edit their source in `build/src/` and run `python3 build/build.py`, never the built pages. Each has a `DESIGN.md` and a `LAUNCH.md` (what to change before a site goes live). `standard/imperial-upholstery/` is edited directly, like the Essential folders.

## The Essential skill

`.claude/skills/essential-redesign/` builds an Essential-plan home page for one local business.

- **Use:** in a Claude Code session on this repository, ask for an Essential site and give the business name plus a town, address or phone number, for example "Make an Essential site for Acme Lock & Safe, North Haven, CT, (203) 239-0333".
- **What it does:** it confirms the right business, then collects the facts, the Google rating and reviews, and the business's own photos from a fixed short list of sources (its website, its Google listing, its own social pages, Yelp). Then it plans and builds the page and runs its checks. It takes about 10 to 15 minutes. Expect an approval card when it needs to reach a website the environment doesn't allow yet.
- **What it delivers:** a first draft to review and adjust, not a finished site. Nothing on it is invented; anything unconfirmed is in DESIGN.md's Facts to confirm.
- `SKILL.md` is the process; `references/` holds the research method, the source checklist (`gather.md`), craft rules and code patterns; `scripts/` holds the checks.

## The Standard skill

`.claude/skills/standard-redesign/` builds a Standard-plan site: the full page set (up to ten pages) for one local business, a clear visual step up from Essential.

- **Use:** in a Claude Code session on this repository, ask for a Standard site for a business. It reads and follows the Essential skill first, then adds its own design research, direction, photo set, signature section, motion and extra critique passes.
- **What it delivers:** a folder under `standard/<business>/` with one folder per page, `assets/` and a `DESIGN.md` with the design direction, the page list and the Facts to confirm.
- `SKILL.md` is the process; `references/` holds direction, composition, pages, motion and the tier test; `scripts/photo_set.py` prepares the photos as one set.

## Other folders

| Folder | What it is |
|---|---|
| `build/` | Source (`build/src/<site>/`), build script (`build.py`) and browser checks (`checks.js`, `check_edges.js`) for `standard/jtb`, `standard/elite` and `standard/fcts` |
| `docs/elite-fcts-jtb/` | Working notes for those three sites: lessons learned, owner questions, photo list, routing plan, review screenshots |
| `docs/design-playbook/` | The design playbook merged from the design skills, and a reviewer's favourite details |
| `design-tests/bellwick-demo/` | A concept site for a fictional company, built to test the playbook |
| [`design-tests/tier-test/`](https://enhancedsitegit.github.io/previews/design-tests/tier-test/) | The same business (Imperial) built at Essential, Standard and Premium, to test that each plan looks clearly better than the one below. `frames.html` shows a page in several scrolled frames for screenshots |
| `404.html`, `robots.txt` | Site-wide not-found page, and a robots file that keeps previews out of search |
