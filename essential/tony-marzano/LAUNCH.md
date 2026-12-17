# Launch checklist: Tony Marzano redesign

The preview is a single static page at `tony-marzano/index.html`. It has no build step and no third-party scripts. Below is what has to happen before it goes live.

## Before launch

- [ ] Go through `OWNER-QUESTIONS.md` with the owner. Update coupons, financing wording, people and titles, and the text line.
- [ ] Replace the initials badges with real photos of Tony and the crew once they arrive. Use 4:5 portraits, at least 600px wide.
- [ ] **Wire up the booking form.** It currently shows a success screen without sending anything.
  - Post to the owner's choice: email via a form service, or their field-service software's request API.
  - Keep the success text honest: "We'll call you at … to confirm a time."
- [ ] Confirm (860) 467-1891 accepts SMS, or point the Text buttons at a text-enabled number.
- [ ] **Reviews:** decide how to keep them fresh. Either re-pull monthly (we have the feed format), or keep a small widget but only below the fold. The rating and count in the hero and the reviews band must come from the same source.
- [ ] Remove `<meta name="robots" content="noindex, nofollow">`, the preview line in the footer and the preview note on the booking success screen.
- [ ] Remove the compare tool: the CSS block headed "Preview tool", the `pv-` markup after the footer, the "Compare with your current site" button, the second `<script>`, and `assets/old/`.
- [ ] **Add the subpages** (one per service, plus Financing, Careers and Contact). Use the same header, footer and booking panel, and 301-redirect the old WordPress URLs to them.
- [ ] Add call tracking if they use it. The current site loads `cdn.calltrk.com`, so they have a tracking number setup. Swap numbers in the HTML, not with a script that changes the number after the page loads.
- [ ] Analytics: track clicks on tel links, sms links, "Book a visit" opens and booking sends as events.

## Already checked on the preview (15 Dec 2026)

- Rendered at 1440, 1024, 768 and 390, and on iPhone 13 emulation. No horizontal scroll and no console errors.
- **Keyboard:** the skip link works. Tab order is header, then hero, then reviews. The booking and menu panels are native modal dialogs, so focus stays inside, Esc closes them and focus returns to the button that opened them.
- **Booking:**
  - Step validation works.
  - Fields are checked when you leave them, and the error clears as soon as the input is fixed.
  - The "calling is fastest" box appears for No heat, Leak and As soon as possible, and scrolls into view.
  - Service rows open the panel with step 1 already answered.
- **Phone action bar:** hidden over the hero, the booking panel, the closing call band and the footer.
- **Reduced motion:** no load animation and instant panels.
- **First load:** about 390 KB in 5 requests. The current site is about 3.5 MB in 70 requests.
- **Photos:** every photo file is at least 1.5× its displayed width.
