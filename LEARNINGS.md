# What we learned, round by round (seed for a reusable skill)

Each entry: what was wrong -> what fixed it -> the rule to reuse.

## Rounds 1-8 (summary)
- Unconfirmed phones/hours on the page -> flag them, remove live claims like "answering now" -> Only owner-confirmed facts; everything else goes on OWNER-QUESTIONS.md.
- Long review walls -> cards open with name, job, date and the strongest sentence in bold, clamp ~5 lines with "Read the full review", swipe on phones -> Reviews are scanned, not read.
- Sticky action bar covering the form it points to -> hide the bar while the form is on screen -> A sticky CTA must never duplicate or cover the thing it leads to.
- Two "Send a photo" buttons in one view -> one per layout -> Max two competing actions per view.
- Form without a confidence moment -> "What happens next" panel beside it -> Every form says what happens after Send.
- Hours badge that claimed "open now" without data -> day-aware wording ("Open today until 5 PM") -> Time-sensitive claims must be computed, never hard-coded.
- Call dock shown while the page's own Call button is visible -> show it only when the main Call is off screen -> Never show the same action twice on one screen.
