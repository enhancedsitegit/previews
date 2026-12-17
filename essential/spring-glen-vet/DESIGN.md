# Spring Glen Veterinary Clinic: home page design

**Job of the page:** let a dog or cat owner in and around Hamden decide "I trust these people with my pet", then call or request an appointment in one tap.

**Who is reading:** mostly people choosing an ongoing vet: new to the area (many first-visit surveys say "new to CT", "since moving"), switching from another practice, or with a new puppy or kitten. Some arrive worried about a sick pet; a few are facing end-of-life care. The visit happens at the clinic. Prices are not published. Common worries in the surveys: will the vet take time and explain, will they push the most expensive option, will my nervous pet be OK, and long waits.

## Evidence

- **Reviews:** 959 post-visit surveys from the clinic's appointment system, 9 Nov 2017 to 19 Apr 2021, 406 with comments. **903 of 959 gave five stars.** No Google rating is available, so none is shown. Newest is April 2021, so every quote is dated and none is called recent.
- **Themes** (of 406 comments, Nov 2017 to Apr 2021, hits skimmed): took time, explained, answered questions or listened, about 75; options, choices or money handled without judgment 17; nervous or anxious pets put at ease 27; first visits or new to the area 39; got in quickly or urgent visits 13; waits 17 (the main complaint, and the clinic's own policy explains it); price 14 (two wanted an estimate first). 24 comments describe 2020–21 curbside visits: pandemic only, left off the page.
- **Names:** Dr. Mags in 97 of 406 comments (Nov 2017 to Apr 2021); Dr. Cosgrove 17 and Sophia/Sophie 9 (not on the clinic's team page, so not featured); Kayla 13; "Sarah" 3.
- **Published research:** BrightLocal 2026 (92% care about star ratings; 54% visit the website after reading reviews), so the survey result goes in the first screen with its dates. NN/g "Trustworthy Design" (up-front disclosure of pricing and what happens next), so payment terms and the late-running policy are stated plainly. NN/g "Photos as Web Content", so the clinic's own people photos are used and none of the old site's stock pets.

## Decision table (ranked)

| Customer question | Evidence | The page's answer | Where |
|---|---|---|---|
| Will the vet take time and explain? | About 75 of 406 comments; the clinic's own policy line about "full attention" | Headline in the clinic's own words; a visit walkthrough with clients' sentences | Hero headline; signature band |
| Do other owners trust them? | 903 of 959 five-star surveys; clients "since 1981", "30 years", drive from Torrington | Proof line with dates; six dated quotes | Hero proof line; reviews |
| Who will see my pet? | Dr. Mags in 97 comments; March 2022 team page with four portraits | Dr. Mags photo in hero; team with roles and client lines | Hero photo; team |
| Will they push costly treatment? What will it cost? | 17 comments on options and money; 2 asked for estimates | "Talking it through" and "Paying" steps: options, payment terms, CareCredit, call to ask the cost | Signature band |
| Will my nervous pet be OK? | 27 comments; 3 mention the vet sitting on the floor | Exam step quote and photo of a vet kneeling by a dog | Signature band |
| Do they treat what my pet needs? | Clinic's service pages; dogs and cats only | Seven grouped rows, each opening the request with that service chosen | Services |
| My pet is sick today | 13 comments on quick or urgent visits; emergency process not stated | "Unwell today? Call" in the services row and the request form | Services; form |
| I'm new: what do I bring? | 39 first-visit comments; the clinic's new-client policy | Four-item checklist | Find us |
| Where, and when are they open? | Address confirmed; hours contradict across sources. Pets are brought in, so a visitor who decides to go needs the way there at once | Street and town with a one-tap Google Maps "Directions" link; a map under the address, loaded only when scrolled near; "Call for current hours" | Hero (first phone screen), sticky bar, menu, Find us, footer |

## Ways to act (ranked)

1. **Call 203-248-2104.** The clinic lists it first, online requests are not instant bookings, hours are unconfirmed and sick pets need a call. Header, hero, sticky bar, closing band.
2. **Request an appointment:** a two-step preview form (pet and reason, then contact). It is a `mailto:` link underneath. The current AppointMaster link carries a session code and can't be confirmed (see below). Choosing "Sick or hurt" shows a call-first callout.
3. **Directions** to 1632 Whitney Ave, opening Google Maps (hero, sticky bar, menu, Find us, footer). **Email** info@springglenvetclinic.com.

Phone sticky bar: Call + Request + Directions. It appears after the hero buttons scroll away and hides over the closing band, the footer and open panels.

## Look

- **Colour, from the logo** (teal dog, sky-blue cat, grey paw):
  - `--deep #173A4B`: a deep version of the logo's sky blue, for the dominant band, headings and footer.
  - `--teal #0B6B70`: the logo's teal deepened to pass contrast. Used only for the primary action and the wordmark. `--teal-lt #7CC6C9` is the same teal for buttons on dark bands, with dark text.
  - `--sky #ACDBEE`: the logo's cat colour, for the closing band and accents on dark.
  - `--tint #EEF6F9`: alternate sections.
  - `--ink #18292F`, `--muted #4A5F68`; `--line #D5DDE1` (the paw grey).
- **Type:**
  - **Gelasio** for headings and the wordmark. It is the closest open-licence match to the Georgia-like teal serif in their logo. Its figures are old-style, so it never sets numbers.
  - **Source Sans 3** for body, buttons and every number. It is a humanist sans with open shapes for long policy text, and a plain, unslashed zero for the phone number.
- **Photos:** the clinic's own only. Dr. Mags with a kitten leads; the team portraits; small 2016 and 2022 photos are shown at or below their usable width. Stock pets and the unsure window photo are not used.

## Phone first screen (390×664)

White header: paw mark, "Spring Glen / Veterinary Clinic" in teal serif, a call icon and Menu. Then the photo of Dr. Mags with a kitten, full width and cropped 3:2, with a small "Dr. Mags" caption on it. Then the headline "Every pet, and every pet parent, gets our full attention." Then a full-width "Call 203-248-2104" and "Request an appointment". Then the proof line: "903 of 959 post-visit surveys gave five stars, Nov 2017 to Apr 2021". The line under the headline moves below the proof on phones, so all of this fits in 390×664 (primary action also visible at 360×640).

## Section order

1. **Hero:** the top three rows (time, trust, who).
2. **What a visit here is like** (dominant deep band, the **signature**): four real steps plus a note on running late. Each pairs the clinic's own policy (left) with a client's dated sentence (right). It answers the time, options, nervous-pet and cost rows in one place, and states the main complaint (waits) honestly.
3. **Who you'll meet:** Dr. Mags (97 mentions), Kayla, Sara and Abby, from the team page, with client lines.
4. **Services:** the clinic's own pages, grouped as owners think (new puppy, something wrong, teeth, surgery, refills, goodbye).
5. **Reviews:** six quotes spread over 2017 to 2021, covering cats, anxious dogs, urgent visits, money and end of life.
6. **Find us, then new clients:** address and Directions, the map (beside the details on desktop, under the address on phones), contact, then the new-client checklist.
7. **Closing band** (sky): call or request.
8. **Footer.**

## Rejected as generic

- A stats strip ("959 surveys, 97%, since 1981"). Each number sits where it means something, and "since 1981" appears only inside a client's quote.
- A 96.98% score or a star average from the survey page. Shown as a countable "903 of 959".
- Cream, serif and terracotta. Navy and amber. The logo's own blues and teal on white instead.
- The old site's grid of service icons and studio-pet stock photos. Rows that act, and real photos only.
- Eyebrow labels, fade-in on every section, count-ups, an "Emergency" button (nothing confirms an emergency service).

## Facts to confirm

1. **Collect current Google reviews and link them.** The page uses only the 2017–2021 post-visit surveys. No Google rating is shown until confirmed.
2. **Hours.** The website says Mon–Fri 9–5 (closed 1–2 for lunch), closed weekends. The same page says "open six days a week". The review page says Mon–Fri 9–7, Sat 9–2. Directories vary. The page says "Call for current hours" until one set is confirmed; then add hours and a computed "open now".
3. **Emergencies:** what should clients do during and after hours, and which emergency hospital do you refer to? The page only says to call if a pet is unwell today.
4. **Team today.** The page shows Dr. Mags, Kayla (Practice Manager), Sara (Head Technician, "over 10 years") and Abby (Veterinary Assistant, part-time), as on the March 2022 team page. Who is on the team now? Is Dr. Cosgrove (named in 17 surveys, 2019–20) still with you? Are the front desk staff Sophia and Deena? Fresh team photos would help, since the 2022 photos show masks.
5. **Appointment requests.** The "Request an appointment" form is a preview with no backend. Either connect it to a form-to-email service, or point the button at your AppointMaster request page if you can give a stable link (the current one carries a session code). Also send stable links for the new-client form, Pet Portal, and food and pharmacy order forms.
6. **Reply promise.** The form's success screen says the front desk would call to find a time. Confirm how and how fast you reply.
7. **Prices and estimates.** None are published. Is the "NEW Reduced Prices for annual visits" offer (about 2018) still running? Do you give estimates before treatment? A 2020 survey asked for one. A 2021 survey mentions a senior discount; confirm before adding it.
8. **Pharmacy.** Do you still price match (the page says "call for details")? What is the online store (VetSource) address, so it can be linked?
9. **Parking and entrance.** Surveys in 2020 asked for clearer signage and parking information (front on Whitney Ave versus the back lot). Send directions for the page. The map uses your Google listing found by name and address; if you have your own Google Maps embed code (Share, Embed a map), send it and we will use that.
10. **Curbside or drive-up visits** (2020–21 surveys): left off the page as a pandemic measure. Do you still offer them?
11. **Logo.** We only have a 251×80 copy. The page uses its paw mark and sets the name in type. Please send the original or vector logo.
12. **Photos.** Current photos of the building, waiting room and exam rooms. Who are the people in the "puppy kisses" and "two kittens" photos (captioned without names)?
13. **Founding year.** It isn't stated; clients mention 1981. Add "since …" only if you confirm it.
14. **Services as listed** are from pages written in 2016–2018: genetic testing, board-certified radiologist reads, cremation with ashes returned, Royal Canin recommendation. Confirm they're current.
15. **BBB.** The old site shows a BBB seal. It is not shown here; confirm the profile if you want it.
16. **Social links:** Facebook, Instagram and Yelp are linked; Twitter isn't (handle only). Confirm they're current.
17. **Animals seen:** dogs and cats only, as the site says?
