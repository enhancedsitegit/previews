# Spring Glen Veterinary Clinic: the new site

1632 Whitney Avenue, Hamden, Connecticut, (203) 248-2104. Facts read 2026-12-26. Google category: Veterinarian (the home page's title says "Vet for Dogs and Cats in Hamden, CT"). Ten pages, plus a page for the owner in `pitch/`. Everything is a preview: `noindex`, `robots.txt` disallows crawling, and the request form sends nothing yet.

## Message

### The person choosing
- **What just happened.** She moved to Hamden this autumn and her dog has a raw patch he won't stop licking. She typed "vet near me" and has four clinics open. (Four of the 50 surveys we could read are from people new to the area; one describes exactly this.)
- **What else she could do.** Pick the clinic with more stars, one that opens on Saturday, drive back to the old vet two hours away, or wait and see.
- **What she's afraid of.** Agreeing to a long list of tests she doesn't understand, feeling hurried, and a dog who has to be dragged through the door next time.
- **What she wants to feel.** That she knows what's wrong, why this is the plan, and that he'll be fine going back.
- **What would settle it.** People who could go anywhere and still drive an hour, saying why.

### What the others say
The sites of three other Hamden clinics couldn't be opened from this session's network, so only their Google listings were read. Their ratings run from below ours to slightly above it, and two of them show Saturday hours. So the rating and the hours can support the case here, but can't be the reason.

### Decision table
Counts come from reading all 50 readable client surveys (Nov 2020 to Apr 2021).

| Customer question | Evidence | The site's answer | Where |
|---|---|---|---|
| Will someone explain it to me? | explaining, answering or going through options: 11 of 50; home page: "all of your questions will be addressed" | the claim and the lead | first screen |
| Will I be sold things we don't need? | BriaD on other vets' "most extensive, and expensive" plans; extra vaccines only after questions about how the pet lives | BriaD's words; "we ask before we add one" | second screen, vaccines page |
| Will my pet hate it? | AmanM, AlecD | "he came to the car and was HAPPY" | second screen |
| Is it any good? | 4.6 from 340 on Google; 3 of 50 stay although they live far away | the question over the claim; the rating | first screen |
| Who will we see? | Dr. Mags named in 11 of 50; Sara over 10 years; MariM's sheepdogs, 30 years | names, faces, years | first and second screen, team |
| Is surgery safe? | exam and blood work the same day; treat and postpone if something shows; a licensed technician monitors | the same, in one sentence | second screen, surgery page |
| What will it cost, how do I pay? | no prices published; cards, cash, CareCredit with a decision right away; one survey says the bill was higher than the quote | how payment works; the rest is a question for the clinic | book page |
| When and where? | Mon to Fri 9 to 5, closed 1 to 2; Whitney Avenue | hours, map, directions | visit |

Ways to act, in order: book, call, directions (customers come to the clinic, so directions are in the phone bar, the menu, the visit section and the footer). "Book a visit" goes to the site's own `book/` page: new clients fill in a three-step request, and clients who have been before go to the pet portal, because the portal page we opened serves only people who already have an account.

### The reasons
| The fact | As a reason | Proof |
|---|---|---|
| **Main (person and trust).** Dr. Mags and the team explain | "We explain it until it makes sense." | 11 of 50 surveys; "thank you for taking the time to re-explain treatment when I was confused" (AmanM, 2021) |
| Clients stay although they live an hour away | "Why drive an hour to a vet in Hamden?" | WendM 2021, SaraJ 2020, EverW 2021 (from Torrington) |
| Extra vaccines depend on the pet's life | "We ask before we add one." | their vaccinations page |
| Surgery waits if the tests show something | "If something's off, we can treat that and postpone." | their surgery page |
| The people stay | "Sara, our head technician, here over 10 years." | their team page; MariM, 2020 |

### The claim and the lead
> **Why drive an hour to a vet in Hamden? Because we explain it until it makes sense.**
>
> Dr. Mags goes through what he's found, what he'd do and why. 340 Google reviews in, we stand at 4.6 out of 5.

Six tests: a stranger knows the trade, the town and the reason; the clinic down the road can't ask that question; it tells a worried owner which one to call; Dr. Mags could say it at the desk; the surveys and the home page back it; and it sits beside someone you'd ask. Thirteen lines were tried, of nine kinds. The nearest others were "Some of our clients drive an hour to see Dr. Mags" (evidence, not what you get) and "We ask how your pet lives before we suggest a vaccine" (true, but too narrow to lead).

### The first two phone screens in words
**One.** Why drive an hour to a vet in Hamden? Because we explain it until it makes sense. / Dr. Mags goes through what he's found, what he'd do and why. / 340 Google reviews in, we stand at 4.6 out of 5. / Book a visit. Call us.

**Two.** Will my dog hate it? "…he came to the car and was HAPPY." AmanM, 2021. / Does Dr. Mags go straight for the costliest treatment? "He was very practical and informative" BriaD, 2020. / Who will we see? Sara, our head technician, here over 10 years. And Dr. Mags, who leads the clinic.

For comparison, today's first phone screen says that the clinic is closed for Christmas and reopens on January 4, 2022.

## Direction

**Chosen: A,** and carried through all ten pages.

### 1. Thesis
People drive an hour down the parkway for a vet who explains things, so the site speaks the way a good parkway sign does: one calm panel, a few large words, and you know where you are.

### 2. World: the parkway you drive in on
Clients come from Torrington and beyond. The model is the parkway as its 1930s designers drew it: small calm signs, exactly spaced, among trees. The proportions and the lettering are borrowed. There are no arrows, shields or reflectors.

| Token | Hex | For | Contrast |
|---|---|---|---|
| Sign | `#0E464C` | their teal, deepened: the panel with the claim, later the board of distances and the footer | white on it 10.5 |
| Sky | `#D3E4E6` | the ground of the cells | ink on it 10.9 |
| Haze | `#E4EEEF` | second surface, the long paragraph | muted text on it 6.4 |
| Inner line | `#A9D6E3` | their light blue: the sign's inset line and the questions on the sign | on the sign 6.7 |
| Ink | `#0B2F34` | type | |
| Muted | `#365A5F` | questions, names under quotes | on sky 5.7 |
| Centre line | `#F6BC4B` | booking, and nothing else | ink on it 8.3 |
| Hairline | `#A3C2C7` | between cells | |

- **Type:** Overpass for everything, drawn from the US highway alphabet (open licence, self-hosted). Claim 112 / 40px at weight 800; answers 29 / 30px at 700; lead 22 / 18px; questions 18px at 600. Sentence case throughout.
- **Photos:** straight-edged, filling their cell and cut off by the edge of the sign. Never framed, never floating.
- **Labels:** the question itself, small, above each answer.
- **Marks:** the thin line set inside the sign, with one radius; hairlines between cells. Lines giving a place and a distance are kept for the visit section.
- **Logo:** their own file, untouched, on the deep teal, where its light outline reads best. It is 251px wide, so it's shown at 125px.

### 3. First screen
The claim on the sign dominates. On the phone the photo is the other half of the pair.

```
PHONE 390x664                      DESKTOP 1440x900
+--------------------------+       +---------------------------------+------------+
| logo               (=)   | sign  | logo     menu . . (203) 248-2104|            |
| Why drive an hour ...?   |       |                                 |   Sara     |
| Because we               |       | Why drive an hour to a vet ...? |   and the  |
| explain it until         |       | Because we                      |   puppy    |
| it makes sense.          |       | explain it until                |            |
+---------+----------------+       | it makes sense.                 |            |
| Dr. Mags|                |       |                                 +------------+
| goes ...|   Sara and     |       | Dr. Mags goes ...  [Book]       | Who will   |
| 340 ... |   the puppy,   |       +----------------+----------------+ we see?    |
| 4.6     |   to the fold  |       | Will my dog    | Costliest      | Sara, ...  |
| [Book]  |                |       | hate it?       | treatment?     | Dr. Mags   |
| [Call]  |                |       | "...HAPPY."    | "practical"    |            |
+---------+----------------+       +----------------+----------------+------------+
```

### 4. The home page, section by section
| Heading | Form |
|---|---|
| Why drive an hour to a vet in Hamden? Because we explain it until it makes sense. | the sign and its cells |
| We recommend the core vaccines … we ask before we add one | one paragraph lettered like a sign: the connecting words small, the facts as large lines, the way a sign sets its destinations; three notes in the margin cell |
| Ask the people who make the drive. | the second sign: Torrington, An hour, 30 years, 4.6, each with the words behind it |
| Which vaccines would yours get? | the proof piece, on a pale blue sign |
| What brings you in? | six cells of different sizes in the customer's own words, each to its page |
| Come ten minutes early the first time. | the road: one line with four stops |
| Dr. Mags takes his time. | portrait to the edge, one large quote, two short answers |
| We're on Whitney Avenue, a couple of miles from Lake Whitney. | the cat at the window at full height with the open-now line on it; hours and map beside |
| Bring us your questions. | pale blue, one line, book or call |

**Two changes since the first screens.** The rating is said in this site's own way ("340 Google reviews in, we stand at 4.6 out of 5"; on the board, "4.6. The average of all 340 reviews on Google, out of 5"). The facts inside the long paragraph are picked out by size, as a road sign does it, and no longer underlined or highlighted.

### 5. The proof piece
"Which vaccines would yours get?" You pick dog or cat, then answer the kind of question they ask at the visit (does your cat go outside?). The core list appears, and the extras show with the reason for each. It proves the main reason by explaining something. It uses only their published lists, works by touch and keyboard, and without JavaScript both lists simply show. The one-line explanations ("a virus that goes for the liver") are general veterinary knowledge in plain words, for Dr. Mags to read before launch.

### 6. The deal
| | A | B |
|---|---|---|
| World | The parkway you drive in on (transport) | The woven lead and collar (textile) |
| Opening | straight answers | a customer says it |
| Masthead | inside the composition | along the foot |
| Actions on a phone | with the words | docked |
| Reasons | a paragraph | large sentences |
| Layout | cells | margin |

- Dealt from eight worlds. The others were museum animal portraits, casement windows, a trail map, a field guide, picture books and a studbook. Nothing was dealt again.
- Told to the script: main reason person and trust; portrait, reviews, services, process, number, visit and hours. No photo is wide enough to fill a desktop.
- **Which one would make you call?** A. The question every newcomer has is answered in the largest type on the screen, the face takes up 45% of the phone, and the second screen adds four more reasons. In B the customer's sentence is warm, but the clinic's own answer is small and the second phone screen holds one reason.
- **Which looks as if it cost five times more?** On a desktop B is at least A's equal: the woven band that turns the corner and becomes the menu is its best idea. On a phone, where most people arrive, A is calmer and the logo reads better on the deep teal. B's pale cotton with a brown button also sits closer to the tasteful page this direction was meant to avoid.
- The two aren't blended.
- `first_screen.js` against the earlier builds: the finished home page is at most 63% alike on the phone and 47% on the desktop. A's first phone version, with a full-width photo under the claim, was 82 to 85% alike to three of them, so the photo moved beside the lead.

### 7. Motion
Page-to-page crossfade; the menu and the phone bar slide in and leave faster than they came; the services panel, the vaccine answer and the form steps rise a few pixels. The status dot rings only while the clinic is open. Nothing fades in on scroll and no photo zooms. With reduced motion only colour fades remain.

## Pages
| Page | Job and its own reason | Title | H1 | Written for |
|---|---|---|---|---|
| `/` | the case | Spring Glen Veterinary Clinic: Vet for Dogs and Cats in Hamden, CT | Why drive an hour to a vet in Hamden? Because we explain it until it makes sense. | vet Hamden CT |
| `checkups-vaccines/` | extra vaccines depend on how the pet lives | Dog and Cat Checkups and Vaccines in Hamden, CT | We ask how yours lives before we add a vaccine. | dog vaccines Hamden |
| `teeth-cleaning/` | X-rays below the gum line, always under anesthesia | Dog and Cat Teeth Cleaning in Hamden, CT | Most of the trouble is below the gum line. | dog teeth cleaning Hamden |
| `skin-xrays-heart/` | the cause before the treatment; a radiologist reads the X-rays | Itchy Skin, X-rays and Heart Checks for Pets in Hamden, CT | We look for the cause first. | vet dermatology, pet X-ray Hamden |
| `spay-neuter-surgery/` | exam and blood work the same day; they can postpone | Spay, Neuter and Pet Surgery in Hamden, CT | If the tests show something, we can stop and treat that first. | spay neuter Hamden |
| `food-medicine-behavior/` | a vet approves every prescription; price match on many products | Pet Food, Medicine and Behavior Advice in Hamden, CT | A vet approves every prescription before you pick it up. | pet prescription refill Hamden |
| `saying-goodbye/` | the family can stay | Cat and Dog Euthanasia in Hamden, CT | You can stay with them. | cat dog euthanasia Hamden |
| `our-team/` | the people | Our Vet Team in Hamden, CT | The people who'll do the explaining. | Dr. Mags, vet team Hamden |
| `visit/` | where, when, what if you're closed | Vet Hours and Directions in Hamden, CT | On Whitney Avenue, near Lake Whitney. | vet hours Hamden |
| `book/` | new clients ask, existing clients use the portal | Book a Vet Appointment in Hamden, CT | Tell us what's going on. | vet appointment Hamden |

Each H1 starts with the search phrase as a small question line above the answer. The titles end with the clinic's name.

**How the inner pages differ.** Checkups: Abby stands in front of the sign, on the right. Teeth: the sign's own line becomes the gum line, and the page carries on below it. Skin: three things an owner would say, each a link down the page. Surgery: Kayla on the left, then the day as a board from "8–10 hours before" to "10–14 days after". Food: no photo, five short answers and four how-to videos. Goodbye: quiet type, no photo, no booking button, only the phone. Team: four portraits. Visit: the cat at the window with the open-now line. Book: two ways in, then the form.

### Photos
- All photos are the clinic's own. The team portraits are 600 pixels wide, so they never show wider than 400. The Google cover photo of the cat is the largest file and has the full-height place on the home and visit pages. The status line covers the flag that is cut off at its top edge.
- The puppy photo is 346 pixels wide and is shown at 230 or less, so it stays a small, warm detail.
- Four older photos on the current site are 272 pixels wide. They're too small for this design; larger originals would be very welcome.
- **Check at launch:** the structured data names `https://springglenvetclinic.com/assets/img/sara-600.webp` as the clinic's image. Make sure the file is at that address.

## Gate results (2026-12-26)
| Check | Result |
|---|---|
| `site_check.js`, ten pages | pass: 0 must-fix, 0 should-fix |
| `verify_quotes.py`, every page with quotes | 17 quotes, 0 failed; none is used twice on the site |
| States script, home page | 22 of 22: menu, phone bar, the vaccine tool for dog and cat, focus rings, reduced motion |
| States script, book page | 24 of 24: every error, back and forward, the note to call if it can't wait, the summary |
| `first_screen.js` | 26 words beside the headline and buttons on the first phone screen, photo 41%, each action once |
| Pitch: `check.js`, `verify_quotes.py` | 0 must-fix, 0 should-fix; 8 quotes, 0 failed |
| Speed, home page, simulated slow phone | main content 1.1 s, complete 1.6 s, 189 KB in 7 requests (today's site: 3.5 s, 5.2 s, 866 KB in 74) |

Two notes. Three of the home page's state runs logged a browser message, "Transition was aborted", when the menu opened another page. The page itself loaded normally. It didn't come back in the last four runs or in nine separate tries, and we haven't found the cause; it would only mean that one page change skips its crossfade. The new site was served from our own machine and the current one from its host, so the speeds are close, not exact.

## Notes on the material
- Every quote passes `verify_quotes.py`. The survey page drops apostrophes ("I ve never seen"); only those were restored.
- The surveys are from 2020 and 2021 and are dated that way on the page. The clinic's own survey page is the source, not Google.
- Dr. Mags' portrait with the kitten is a playful shot. It sits beside the words about him, further down the page. Sara's photo at the desk leads because it is wide, relaxed and shows the clinic's jacket.

## Facts to confirm
1. Do clients still drive in from an hour away? Both openings rest on surveys from 2020 and 2021. Current Google reviews would let us use newer words.
2. A larger photo of Dr. Mags at work with a pet or an owner, and the original files of the team photos.
3. The logo file, larger or as a vector.
4. Hours: the hours table says Monday to Friday 9 to 5, closed 1 to 2, but the home page also says "six days a week". Google shows Saturday closed.
5. If a visit is going to cost more than the quote, do you call first? If so, it belongs on the page.
6. Are emergencies seen the same day? The site has a sentence about it that visitors can't see.
7. Are Sara, Kayla and Abby still in the roles on the team page, and is Sara's "over 10 years" now a larger number?
8. Does the online booking link work on your phone? One of the links on the current site gave an error in testing; the preview uses the address that opened.
9. The senior discount one client mentions, and the "reduced prices for annual visits" on the promotions page: are they current, and what are the terms?

10. Can someone new use the pet portal after all, and where should requests from the new form go: an email address or the desk?
11. The refill and food forms on today's site: the preview brings them together as "A refill, or food and behavior advice". Is that enough for the desk?
12. Dr. Mags to read the plain-word vaccine explanations, the spay and neuter age line (8 weeks to 6 months, depending on the breed) and the surgery timeline.
13. Holiday hours for December 31 and January 1. The site asks people to call around a holiday; the open-now line follows the weekly hours only.
14. Where should people go in an emergency when you're closed? The visit page gives only the ASPCA poison line, which your client-education page already links to.
15. Is "We're not looking for anyone right now" still true?
16. Your own Google review link; the footer opens the listing until then.
17. At launch: the Google Maps embed (it couldn't load on our machine, so please check it on yours), and the structured data image above.
