# The page set

A Standard site is a real multi-page site, built the way a paying business gets it: up to ten pages, each with its own job, its own title and its own way to ask for an estimate. A single long page is only for testing the skill. Other sites in this repository are not templates: don't open their HTML or CSS.

## Contents

1. Which pages
2. URLs, files and shared parts
3. The header, services menu and phone menu
4. The home page in a set
5. Service pages
6. The work page
7. The about page
8. The visit page
9. The estimate page
10. Titles, descriptions and local search
11. Checking a page set

## 1. Which pages

Build only the pages the business can fill truthfully from the inputs. Ten is the ceiling, not the target.

| Page | When to build it | Its job |
|---|---|---|
| Home | Always | Say what the business does and where, show the best proof, and send each visitor on to the right page |
| One page per main service | Each service with at least three facts that are specific to it (its own photos if they have any; without them the page's hero is type-led) | Answer "do they do my job, and how well?" for people who search for that service |
| Our work | Six or more photos of finished work, or before-and-after pairs | Let people see all the work in one place, each piece linked to its service |
| About | A history, named people or press | Answer "who are they, and do they do the work themselves?" |
| Visit (showroom, office, shop) | Customers come to a place | Address, directions, the map, hours, parking, what to expect and photos of the place |
| Reviews | Thirty or more readable reviews | All the reviews, filterable by theme, with the rating and links to the listing |
| Estimate, quote or booking (call it free only where the business says so) | Always | How to get started: the booking link or the form, the other ways to get in touch, and what happens next |

- **Group thin services.** If a service has one photo and two facts, put it on a page with its neighbours ("Repairs, regrouting and sealing"), so no page is padding.
- **No FAQ page.** Each FAQ answer sits on the page whose question it answers. The estimate page carries the questions about estimates.
- **No pages without content:** no blog, no reviews page without plenty of reviews (about 30 or more you can read, from the last two years; older ones stay as proof on the pages they fit, with their years), no careers page, no town pages unless the inputs list towns served (town pages are Premium).

## 2. URLs, files and shared parts

- **Real URLs.** One folder per page with its own `index.html` (`/drain-cleaning/`, `/estimate/`). Links are relative, so the site works in any folder.
- **One stylesheet and one script.** `assets/site.css` and `assets/site.js`, shared and cached by every page. A tiny inline script in the head sets the `js` and `motion` classes before first paint, as on a one-page build.
- **Same parts everywhere.** Header, footer, closing section, buttons, cards, tabs, the signature interaction, the rating badge and FAQ are written once in the build and reused. Two pages never style the same thing differently.
- **Closing section** (`composition.md` §10) on every page except the estimate or booking page, which is itself the closing action.
- **Phone action bar** on every page except the estimate page.
- **Preview builds:** every page has `<meta name="robots" content="noindex, nofollow">`, the site root's robots.txt disallows crawling, and the footer says the site is a preview and the form sends nothing.

## 3. The header, services menu and phone menu

- **Nav:** five items or fewer: Services, then the other pages (Our work, About, the visit page), then the phone number and the primary button. On a one-page build the nav jumps to sections; on a page set it goes to pages.
- **Current page:** the nav item for the current page gets `aria-current="page"` and the sliding pill sits behind it. On a service page the Services button carries the pill. The pill is placed without moving on load; it only slides when the page width changes it.
- **Services menu:** the Services item is a button that opens a small panel listing each service page with a one-line description (no icons: stock-style line icons for services read as a template (`direction.md` §9, identical icon cards); a small photo of that service is fine where every item has one), plus "All services" (the services section on the home page). It opens on click or Enter, and also on mouse hover after a short delay; it closes on Escape, on a click outside and when focus leaves it. It fades and drops 6px over 0.3s and leaves in 0.2s. Without JavaScript it opens on keyboard focus.
- **Phone menu:** the slide-over lists the service pages as a group under "Services", then the other pages, then the estimate and call buttons and the address. The current page is marked.
- **Footer:** a "Services" column and a "Company" column (Our work, About, Visit, and the main action: Free estimate, Book a visit or whatever this business offers) beside the visit and contact columns.

## 4. The home page in a set

The home page is built from `composition.md`, in the order of the decision table, and sends people on:

- Service cards link to their service pages, not to the form. The whole card is the link, its title naming the service; no "See [service]" line under each one (`direction.md` §9).
- The signature section ends with a link to the work page, if there is one.
- The people section keeps the photo and the strongest quote, and links to About. The full generations, team or history live on About.
- The visit section keeps the card and links to the visit page.
- The FAQ keeps the four or five general questions only.

## 5. Service pages

Each service page follows the same order, so the set reads as one system:

1. **Breadcrumb:** Home / Services / [Service], small, above the hero.
2. **Compact hero:** an H1 that names the service and the town ("Drain cleaning in Oakdale"), a lead with the two or three facts that matter most for this service, the main action for this service and the call button, the rating badge, and one photo of this work. With no photo of this service, the hero is type-led (the headline large on the brand colour or a tint), never a photo of something else (`composition.md` critique item 14). It meets the first-screen contract (`composition.md` §1).
3. **What's included:** the things the business does for this service, from the inputs, as a list or a few short blocks (prices beside them if published). A price worked out from the business's own stated rule ("cash customers pay 5% less") can be shown, labelled as that rule, with the rule in Facts to confirm. A price their booking system holds but doesn't display stays off the site: they chose not to show it, so ask in Facts to confirm. A general explanation of a term ("horse hair, the traditional stuffing for period seats") is fine; a claim about the business must come from the inputs.
4. **The work:** the signature interaction showing this service only, or its photos in a grid with captions.
5. **Proof for this service:** reviews that mention it, word for word with name and source, or a press line with source and year. Leave it out if the inputs have none.
6. **How it works,** only if the business has a real sequence (`composition.md` §7).
7. **Service FAQ:** two to four questions specific to this service, every answer from the inputs. With fewer than two that don't repeat the page, leave the FAQ off.
8. **Other services:** up to three cards, the other service pages first; with fewer service pages, fill the row with the work page or the visit page.
9. **Closing section.**

The action buttons on a service page carry the service: the estimate page with it already chosen (`../estimate/?work=drains`, so the form opens on its second step), or the booking system's link for that service if it has one.

## 6. The work page

- The full before-and-after tabs and compare slider, with every pair.
- Then a grid of single photos, each with a caption that says what it shows. Where the work spans several services, the caption names the service and links to it; with one service, one link for the whole grid.
- A short line under the heading on where the photos were taken and that they are the business's own.

## 7. The about page

- A compact hero with the history in one sentence and a photo of the place or the people.
- The story in dated steps (founded, handed on, today), each from the inputs. With no dates or history in the inputs, leave the steps out: the page is built around the people and how they work (in their own words and their clients'), and the missing history goes in Facts to confirm. The year in each step is part of the story; don't print sources or "as of" dates under the steps or the people. Where a source is old or unsure, put it in Facts to confirm instead (Essential's honesty rules).
- The people as cards (name, role, one line), all with photos or none (composition.md §6).
- Press or customer quotes as cards, each with a source and year, none repeated from the home page.
- A split on how the work is done (in-house, by whom), with the photo that shows it.

## 8. The visit page

- Compact hero: where it is, and whether it is open to the public.
- The visit card: address, hours (or "call ahead" when hours aren't confirmed), phone and email, Directions and call buttons, and the lazy-loaded map under them (Essential's rule, `../essential-redesign/references/craft.md` under "Location and hours").
- Parking, the entrance, public transport, accessibility: only from the inputs.
- Photos of the place with captions.
- "Before you come": two or three practical lines, only from the inputs or plain good sense ("call ahead for hours", "bring a photo of the piece").

## 9. The estimate or booking page

**If the business books through a working online system** (a booking app or scheduler with a stable link), this page doesn't rebuild it. Its first screen is a compact hero with no photo (the first-screen photo rule in `composition.md` §1 doesn't apply to this page, or to the estimate form page below): the heading, the big booking button and the phone. Below it, the page says how booking works (the business's own policies, such as deposits, cancellations and walk-ins, in their words), links to the system with a big button whose label says where it goes ("Book on our booking page", or "Book online" with a small leaving-the-site icon and that destination in its accessible name; no extra sentence explaining the button), offers the phone as the other way, and lists the services with their prices if published, each linking to the system. A service the system lists without a description gets none on the site, or only what its name already says; don't write one. Every "Book" button on the site goes to the system, or to the service's own booking link if there is one. List the choice in Facts to confirm.

**If the system only serves existing clients** (a portal that opens on "Log in" or "Find your account"), the page does both: the portal button for existing clients, then the request form below for new ones, each with a one-line heading saying who it is for. Ask in Facts to confirm whether new clients can use the portal and where form requests should go.

**Otherwise, an estimate or request form:**

- Compact hero: the promise in one line ("A few photos are enough") and no photo.
- The step form on the page, in a card, not in a slide-over panel. It reads `?work=` from the URL and starts on the second step when a service is given. On a preview, the last step shows what would be sent and says plainly that nothing was sent, with the email and phone to use today.
- Beside it on desktop, under it on phone: cards for the other ways to get in touch (call, email, visit), and the numbered "what happens next".
- The estimate FAQ (is it free, what photos help, do I need an appointment) from the inputs.
- No closing section and no phone action bar.

## 10. Titles, descriptions and local search

Follow `local-search.md` §3 and §4 on every page: titles, descriptions, one H1, the same name, address and phone as the Google listing, listing and review links, internal links and structured data. Note in DESIGN.md the plain "service + town" phrase each page is written for. Don't claim search volumes you didn't measure.

## 11. Checking a page set

- Run `scripts/site_check.js` on the whole folder (SKILL.md step 8). It runs Essential's `check.js` on every page and adds the site-wide checks: unique titles and descriptions, one H1 per page, internal links that resolve, structured data that parses, the same phone everywhere, and no leaked template text ("None", "undefined", "null").
- Click through every nav item, the services menu, the phone menu, every breadcrumb and every action button, and check that the form or booking link starts on the right service.
- The critique passes (SKILL.md step 9) apply to each page; the motion check applies once to the shared parts and once to anything only one page has.
