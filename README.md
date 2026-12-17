# Previews

Website makeover previews for local service businesses, published with GitHub Pages from `main`:
`https://enhancedsitegit.github.io/previews/<folder>/`

Every preview is marked as a preview in its footer, carries `noindex`, and its forms send nothing.

## Live previews

Each folder at the top level is one site, and its name is its web address, so don't rename or move these.

| Folder | Business | Plan |
|---|---|---|
| [`tony-marzano/`](https://enhancedsitegit.github.io/previews/tony-marzano/) | Tony Marzano Plumbing & Heating (plus `pitch.html`, the owner pitch) | Essential |
| [`imperial-upholstery/`](https://enhancedsitegit.github.io/previews/imperial-upholstery/) | Imperial Decorating & Upholstering | Essential |
| [`imperial-standard/`](https://enhancedsitegit.github.io/previews/imperial-standard/) | Imperial Decorating & Upholstering, multi-page | Standard |
| [`spring-glen-vet/`](https://enhancedsitegit.github.io/previews/spring-glen-vet/) | Spring Glen Veterinary Clinic | Essential |
| [`rockys-barber/`](https://enhancedsitegit.github.io/previews/rockys-barber/) | Rocky's Barber Shop | Essential |
| [`acme-lock/`](https://enhancedsitegit.github.io/previews/acme-lock/) | Acme Lock & Safe (built by the skill from the name alone) | Essential |
| [`tier-test/`](https://enhancedsitegit.github.io/previews/tier-test/) | Plan comparison test builds | — |
| [`elite/`](https://enhancedsitegit.github.io/previews/elite/), [`fcts/`](https://enhancedsitegit.github.io/previews/fcts/), [`jtb/`](https://enhancedsitegit.github.io/previews/jtb/) | Three multi-page trade sites, built from `src/` | — |

Each Essential folder holds `index.html`, `assets/` and a `DESIGN.md` with the reasoning and the **Facts to confirm** for the owner. That list is the reviewer's checklist before anything goes to a client.

## The Essential skill

`.claude/skills/essential-redesign/` builds an Essential-plan home page for one local business.

- **Use:** in a Claude Code session on this repository, ask for an Essential site and give the business name plus a town, address or phone number, for example "Make an Essential site for Acme Lock & Safe, North Haven, CT, (203) 239-0333".
- **What it does:** it confirms the right business, then collects the facts, the Google rating and reviews, and the business's own photos from a fixed short list of sources (its website, its Google listing, its own social pages, Yelp). Then it plans and builds the page and runs its checks. It takes about 10 to 15 minutes. Expect an approval card when it needs to reach a website the environment doesn't allow yet.
- **What it delivers:** a first draft to review and adjust, not a finished site. Nothing on it is invented; anything unconfirmed is in DESIGN.md's Facts to confirm.
- `SKILL.md` is the process; `references/` holds the research method, the source checklist (`gather.md`), craft rules and code patterns; `scripts/` holds the checks.

## Other folders

| Folder | What it is |
|---|---|
| `src/`, `tools/` | Source and build script for the `elite`, `fcts` and `jtb` sites (`tools/build.py` writes their folders), plus their checks |
| `docs/elite-fcts-jtb/` | Working notes for those three sites: lessons learned, owner questions, photo list, routing plan, review screenshots |
| `docs/design-playbook/` | The design playbook merged from the design skills, and a reviewer's favourite details |
| `examples/bellwick-demo/` | A concept site for a fictional company, built to test the playbook |
| `404.html`, `robots.txt` | Site-wide not-found page, and a robots file that keeps previews out of search |
