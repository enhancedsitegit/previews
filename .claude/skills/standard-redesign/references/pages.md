# The page set

A Standard site is a real multi-page site, built the way a paying business gets it: up to ten pages, each with its own job, its own title and its own way to ask for an estimate. A single long page is only for testing the skill. The worked example is `standard-site-previews/imperial-upholstery/` on the previews site.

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
| One page per main service | Each service with its own photos and at least three facts that are specific to it | Answer "do they do my job, and how well?" for people who search for that service |
| Our work | Six or more photos of finished work, or before-and-after pairs | Let people see all the work in one place, each piece linked to its service |
| About | A history, named people or press | Answer "who are they, and do they do the work themselves?" |
| Visit (showroom, office, shop) | Customers come to a place | Address, directions, what to expect and photos of the place |
| Free estimate, quote or booking | Always | The form on the page, the other ways to get in touch, and what happens next |

- **Group thin services.** If a service has one photo and two facts, put it on a page with its neighbours ("Repairs, new foam and custom pieces"), so no page is padding.
- **No FAQ page.** Each FAQ answer sits on the page whose question it answers. The estimate page carries the questions about estimates.
- **No pages without content:** no blog, no reviews page without reviews, no careers page, no town pages unless the inputs list towns served (town pages are Premium).

## 2. URLs, files and shared parts

- **Real URLs.** One folder per page with its own `index.html` (`/upholstery/`, `/free-estimate/`). Links are relative, so the site works in any folder.
- **One stylesheet and one script.** `assets/site.css` and `assets/site.js`, shared and cached by every page. A tiny inline script in the head sets the `js` and `motion` classes before first paint, as on a one-page build.
- **Same parts everywhere.** Header, footer, closing band, buttons, cards, tabs, compare slider, steps and FAQ are written once in the build and reused. Two pages never style the same thing differently.
- **Closing band** on every page except the estimate page, which is itself the closing action.
- **Phone action bar** on every page except the estimate page.
- **Preview builds:** every page has `<meta name="robots" content="noindex, nofollow">`, the site root's robots.txt disallows crawling, and the footer says the site is a preview and the form sends nothing.

## 3. The header, services menu and phone menu

- **Nav:** five items or fewer: Services, then the other pages (Our work, About, the visit page), then the phone number and the primary button. On a one-page build the nav jumps to sections; on a page set it goes to pages.
- **Current page:** the nav item for the current page gets `aria-current="page"` and the sliding pill sits behind it. On a service page the Services button carries the pill. The pill is placed without moving on load; it only slides when the page width changes it.
- **Services menu:** the Services item is a button that opens a small panel listing each service page with its icon and a one-line description, plus "All services" (the services section on the home page). It opens on click or Enter, and also on mouse hover after a short delay; it closes on Escape, on a click outside and when focus leaves it. It fades and drops 6px over 0.3s and leaves in 0.2s. Without JavaScript it opens on keyboard focus.
- **Phone menu:** the slide-over lists the service pages as a group under "Services", then the other pages, then the estimate and call buttons and the address. The current page is marked.
- **Footer:** a "Services" column and a "Company" column (Our work, About, Visit, Free estimate) beside the visit and contact columns.

## 4. The home page in a set

The home page keeps the one-page section order (`composition.md` §1) but becomes a summary that sends people on:

- Service cards link to their service pages, not to the form. Their link text says "See [service]".
- The before-and-after section ends with "See all our work".
- The people section keeps the photo and the strongest quote, and links to About. The full generations, team or history live on About.
- The visit section keeps the card and links to the visit page.
- The FAQ keeps the four or five general questions only.

## 5. Service pages

Each service page follows the same order, so the set reads as one system:

1. **Breadcrumb:** Home / Services / [Service], small, above the hero.
2. **Compact hero:** pill, a two-part H1 that names the service and the town ("Chair caning in West Hartford. Woven in our own workroom."), a lead with the two or three facts that matter most for this service, the estimate and call buttons, and one photo of this work with a caption chip. The H1 tops out around 52px.
3. **What's included:** three to six cards, each a thing the business does for this service, from the inputs, with an icon, a short name and one line. A general explanation of a term ("horse hair, the traditional stuffing for period seats") is fine; a claim about the business must come from the inputs.
4. **The work:** the before-and-after pairs or photos for this service only, in the same tabs and compare slider as the home page. With one pair, show it without tabs. With photos only, a two- or three-photo grid with captions.
5. **One piece of proof:** a quote or press line about this service, with its source and year, in a split with a photo. Leave it out if the inputs have none.
6. **How it works:** the shared numbered steps.
7. **Service FAQ:** two to four questions specific to this service, every answer from the inputs.
8. **Other services:** three cards linking to the other service pages.
9. **Closing band.**

The estimate buttons on a service page link to the estimate page with the service already chosen (`../free-estimate/?work=caning`), so the form opens on its second step.

## 6. The work page

- The full before-and-after tabs and compare slider, with every pair.
- Then a grid of single photos, each with a caption that says what it shows and a link to its service page.
- A short line under the heading on where the photos were taken and that they are the business's own.

## 7. The about page

- A compact hero with the history in one sentence and a photo of the place or the people.
- The story in dated steps (founded, handed on, today), each from the inputs, with the source and year under it.
- The people as cards (name, role, one line), with "as of [year]" where the source is old.
- Press or customer quotes as cards, each with a source and year, none repeated from the home page proof strip.
- A split on how the work is done (in-house, by whom), with the photo that shows it.

## 8. The visit page

- Compact hero: where it is, and whether it is open to the public.
- The visit card: address, hours (or "call ahead" when hours aren't confirmed), phone and email, directions and call buttons. Link to directions; don't embed a map, which costs weight and sends visitor data to a third party.
- Photos of the place with captions.
- "Before you come": two or three practical lines, only from the inputs or plain good sense ("call ahead for hours", "bring a photo of the piece").

## 9. The estimate page

- Compact hero: the promise in one line ("A few photos are enough") and no photo.
- The step form on the page, in a card, not in a slide-over panel. It reads `?work=` from the URL and starts on the second step when a service is given. On a preview, the last step shows what would be sent and says plainly that nothing was sent, with the email and phone to use today.
- Beside it on desktop, under it on phone: cards for the other ways to get in touch (call, email, visit), and the numbered "what happens next".
- The estimate FAQ (is it free, what photos help, do I need an appointment) from the inputs.
- No closing band and no phone action bar.

## 10. Titles, descriptions and local search

Standard includes local search setup, so every page is written for the people who search for it.

- **Title:** "[Service] in [Town], [State] | [Business]". The home page leads with the business name.
- **Meta description:** one sentence with the service, the town and the strongest fact, under about 155 characters.
- **One H1 per page**, naming the service and the town where it reads naturally.
- **LocalBusiness JSON-LD** on the home page with only confirmed facts: name, address, phone, email, founding year. No hours, rating or price unless the inputs confirm them.
- **Search terms:** note in DESIGN.md the plain "service + town" phrase each page is written for. Don't claim search volumes you didn't measure.

## 11. Checking a page set

- Run the checks (SKILL.md step F) on every page, at 390×844 and 1440×900.
- Click through every nav item, the services menu, the phone menu, every breadcrumb and every estimate button, and check that the form starts on the right step.
- Check that no two pages share a title or description, every page has one H1, and every internal link resolves.
- The critique passes (step G) apply to each page; the motion check applies once to the shared parts and once to anything only one page has.
