# The page set

A Standard site is a real multi-page site, built the way a paying business gets it: up to ten pages, each with its own job, its own title and its own way to act.

## Contents

1. Which pages
2. URLs, files and shared parts
3. The header, services menu and phone menu
4. The home page in a set
5. Service pages
6. The work page
7. The about page
8. The visit page
9. The booking or estimate page
10. Checking a page set

## 1. Which pages

Build only the pages the business can fill truthfully from the inputs. Ten is the ceiling, not the target.

| Page | When to build it | Its job |
|---|---|---|
| Home | Always | Say what the business does and where, show the best proof, and send each visitor on to the right page |
| One per main service | A service with at least three facts specific to it (its own photos if they have any; without them words lead the page) | Answer "do they do my job, and how well?" for people who search for that service |
| Our work | Six or more photos of finished work, or before-and-after pairs | All the work in one place, each piece linked to its service |
| About | A history, named people or press | "Who are they, and do they do the work themselves?" |
| Visit | Customers come to a place | Address, directions, the map, hours, parking, what to expect, photos of the place |
| Reviews | About 30 or more readable reviews from the last two years | All the reviews, filterable by theme, with the rating and links to the listing |
| Booking, estimate or quote (call it free only where the business does) | Always | How to get started: the booking link or the form, the other ways to get in touch, what happens next |

- **Fit the ten.** Group services first; then, where booking is a link to their own system, the visit and booking pages can be one ("Visit and book"): the visit page (§8) with the booking part of §9 under its opening. It keeps the visit page's photo and map, and counts as the booking page for the gates: no closing section, no phone bar.
- **Group thin services.** A service with one photo and two facts shares a page with its neighbours ("Repairs, regrouting and sealing"), so no page is padding.
- **No FAQ page.** Each answer sits on the page whose question it answers.
- **No empty pages:** no blog, no careers page, no reviews page without plenty of recent reviews (older ones stay as proof on the pages they fit, with their years), no town pages.

## 2. URLs, files and shared parts

- **Real URLs:** one folder per page with its own `index.html` (`/drain-cleaning/`, `/estimate/`). Links are relative, so the site works in any folder.
- **One stylesheet and one script:** `assets/site.css` and `assets/site.js`, shared by every page (`open-now.js` goes inside `site.js`). A tiny inline script in the head sets the `js` and `motion` classes before first paint (`motion.md` §5).
- **Same parts everywhere:** header, footer, closing section, buttons, tabs, the proof piece, the rating and the FAQ are written once and reused. Two pages never style the same thing differently.
- **Closing section and phone action bar** on every page except the booking or estimate page, which is itself the closing action.
- **Preview builds:** every page has `<meta name="robots" content="noindex, nofollow">`, the site root's `robots.txt` disallows crawling, and the footer says the site is a preview and the form sends nothing.

## 3. The header, services menu and phone menu

- **Nav:** five items or fewer: Services, then the other pages (Our work, About, Visit), set in the dealt masthead (`direction.md` §3); a side rail has the height to list every page and needs no Services panel. The phone number stands beside it as clickable text on a desktop, unless the opening has a Call button; the opening's actions join the header once its own have scrolled away (`patterns.md` §2).
- **Current page:** its nav item gets `aria-current="page"` and the indicator pill sits behind it; on a service page, the Services item carries it.
- **Services menu:** the Services item is a button that opens a small panel listing each service page with a one-line description (no icons; a small photo of that service is fine where every item has one), plus "All services" (the home page's services section). It opens on click or Enter and on mouse hover after a short delay; it closes on Escape, a click outside, and when focus leaves it. Without JavaScript it opens on keyboard focus.
- **Phone menu:** a slide-over (`patterns.md` §3) listing the service pages under "Services", then the other pages, then the main action, the call button and, for visit businesses, the address with Directions. The current page is marked.
- **Footer:** a Services column and a Company column (Our work, About, Visit and the main action) beside the visit and contact details.

## 4. The home page in a set

The home page is the argument from `message.md` §6, in that order, each section in the form written beside its heading (`direction.md` §6). It sends people on:

- Every service links to its page from the services section; the whole row or picture is the link.
- The work and the proof piece lead to the work page, if there is one.
- The people section leads to About, where the full team and history live.
- The visit section keeps the address, hours and map and leads to the visit page.
- An FAQ only for questions the sections didn't answer.

## 5. Service pages

Someone lands here from a search for this one job. The page makes its own small case (`message.md`): what this customer fears about this job, and why here. The parts below are what it needs; **their order follows what this service's customer asks first** (the price for a haircut, whether it's needed for a repair, what it looks like for a finish), so service pages on one site are related but not clones.

- **Breadcrumb:** Home / Services / [Service], small, at the top.
- **The opening:** an H1 naming the service and the town, saying the reason ("Drain cleaning in Oakdale, usually the same day"), a lead with the two or three facts that matter most for it, the action for this service once, and a photo of this work. With no photo of it, words lead; never a photo of something else.
- **What's included,** with prices beside it if published. A price worked out from the business's own stated rule ("cash customers pay 5% less") can be shown, labelled as that rule, with the rule in Facts to confirm. A price their booking system holds but doesn't display stays off. A general explanation of a term is fine; a claim about the business comes from the inputs.
- **The work,** or the proof piece showing this service only.
- **Proof for this service:** reviews that mention it, or press with source and year. Left out if there are none.
- **How it works,** only for a real sequence (`design.md` §8).
- **Questions about this service,** two to four, only ones the page hasn't answered, every answer from the inputs.
- **Other services,** and the closing section.

Its action buttons carry the service: the estimate page with it chosen (`../estimate/?work=drains`, so the form opens on its second step), or the booking system's link for that service if there is one.

## 6. The work page

- All of the work: every before-and-after pair, or the whole gallery.
- Then a grid of single photos, each captioned with what it shows. Where the work spans several services, each caption names its service and links to it; with one service, one link for the whole grid.
- A line under the heading on where the photos were taken and that they are the business's own.

## 7. The about page

- An opening with the history in one sentence and a photo of the place or the people.
- The story in dated steps (founded, handed on, today), each from the inputs. With no dates or history, build the page around the people and how they work, in their own words and their clients', and put the missing history in Facts to confirm. No sources or "as of" dates printed under the steps or the people.
- The people, all with photos or none (`design.md` §8).
- Press or customer quotes with source and year, none repeated from the home page.
- How the work is done (in-house, by whom), with the photo that shows it.

## 8. The visit page

- An opening that says where it is, and whether it is open to the public.
- The address, hours (or "call ahead" when the hours aren't confirmed), phone and email, Directions and call buttons, and the lazy map under them (`design.md` §10).
- Parking, the entrance, transit, accessibility: only from the inputs.
- Photos of the place with captions.
- "Before you come": two or three practical lines, from the inputs or plain good sense ("bring a photo of the piece").

## 9. The booking or estimate page

This page's first screen has no photo: the heading, the big action and the phone.

**If the business books through a working online system,** this page doesn't rebuild it. Under that it says how booking works (their own policies on deposits, cancellations and walk-ins, in their words), links to the system with a big button whose label says where it goes ("Book on our booking page", or "Book online" with a small leaving-the-site icon and the destination in its accessible name), offers the phone as the other way, and lists the services with published prices, each linking to the system. A service the system lists without a description gets none on the site beyond what its name says. Every "Book" button on the site goes to the system, or to the service's own link there. List the choice in Facts to confirm.

**If the system only serves existing clients** (a portal that opens on "Log in"), the page does both: the portal button for existing clients, then the request form for new ones, each under a one-line heading saying who it's for. Ask in Facts to confirm whether new clients can use the portal and where form requests should go.

**Otherwise, a request form:**

- The promise in one line under the heading ("A few photos are enough").
- The step form on the page, in a card, not in a slide-over (`patterns.md` §6). It reads `?work=` from the URL and starts on the second step when a service is given. In a preview, the last step shows what would be sent, says plainly that nothing was sent, and gives the email and phone to use today.
- Beside it on desktop, under it on phones: the other ways to get in touch (call, email, visit) and the numbered "what happens next".
- The estimate questions (is it free, what photos help, do I need an appointment), answered from the inputs.

## 10. Checking a page set

- `scripts/site_check.js` on the whole folder (SKILL.md step 9) runs `check.js` on every page and adds the site-wide checks: unique titles and descriptions, one H1 per page, internal links that resolve, structured data that parses, the same phone everywhere, no leaked template text ("None", "undefined", "null"), and the design checks it reports with a pointer to the rule.
- Click through every nav item, the services menu, the phone menu, every breadcrumb and every action button, and check that the form or booking link starts on the right service.
- The critique list applies to each page type; the motion check once to the shared parts and once to anything only one page has.
