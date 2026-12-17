# J.T. Burke & Sons: design direction

**Tier:** premium. It should read as the most considered remodeler in Hartford County: a portfolio first, a contractor second.
**Idea:** *the finished house, presented like an editorial architecture piece.* Space, large serif type, hairlines and real photographs. No boxes, no badges.

## Reference patterns (premium remodelers and architecture firms; patterns only, not specific sites I have viewed)
1. Full-bleed project photography with the headline set over or beside it on a dark field.
2. An editorial rhythm: one idea per screen, 120–160px between sections, small-caps labels with a hairline rule above them.
3. Testimonials as large pull quotes set in the serif, one at a time, attributed like a magazine credit.

## Fixed brand
Gold `#f8b828` is used only on the single primary action, never as text. Ink `#1d2125`, slate `#1e2a35`, stone `#eef0f2`. Source Serif 4 for display and quotes, Public Sans for UI. Square corners. Rules are 1px hairlines; 2px is kept for the main frame only.

## Type scale (desktop / phone)
Display 92/48 Serif 400, tracking −1% · H2 56/34 Serif 400 · H3 30/24 Serif 500 · Lead 22/19 Sans 400 · Body 18/17 Sans 400, line height 1.6, max 62ch · Label 13 Sans 600 small caps, +12% tracking · Meta 15 Sans.

## Spacing and layout
8px base. Sections 144px desktop, 88px phone. Container 1240px, with a 12-column grid. Text never spans more than 7 columns.

## Architecture (different from Elite and FC)
1. **Reveal hero:** slate field. The H1, lead and gold "Book a free estimate" button sit in a column beside the before/after slider and never overlap it. The slider is capped at its sharp size (876px wide, the photo's native width). On phones the slider comes first at 16:9 (owner favourite), then the H1.
2. A ledger strip: *Since 1985 · Family-run · CT HIC #516729 · Owens Corning Preferred*, set in small caps between hairlines.
3. **Project spreads** (the signature, below): roofing, siding, windows and porch.
4. One large pull quote on stone. It shows "1 of N" and the source (name, job, town), with labelled Previous and Next buttons. It never autoplays.
5. The family: the team photo large, with names and roles as an editorial caption list (no checkmarks).
6. The written warranty as a typeset document excerpt (serif, numbered clauses). No fake signature: a ruled line captioned "Signed by J.T. Burke & Sons on your project certificate". It replaces the boxed certificate.
7. An estimate invitation on slate. The **consultation card** asks one question at a time with large serif answers that advance on tap. No radio circles. All contact fields sit together on one final screen.
8. Footer: small caps, hairlines and quiet links (underline on hover only).

**Service pages:** a photo header at the full container width (roofline intact, never a panoramic strip), then two columns: 7 columns of editorial body and a 4-column **sticky consultation card** (gold button, phone, next free estimate step).

## Signature component: Project spread
One large photo across 8 columns, with a 4-column caption column (label, serif title, a 2-line scope, and "See roofing →" on a shared baseline). The layout alternates left and right down the page. Captions only state facts the owner has confirmed.

## Motion: slow and calm
600ms with `cubic-bezier(.2,.7,.2,1)`. Fades and 16px rises only, with no bounce. The hero staggers in 80ms apart. Sections reveal once as they enter. The slider handle nudges once (±6%) on first view. Route crossfade is 220ms. The menu is a full-screen slate panel with a 300ms fade. Everything is turned off under reduced motion.

## Credentials
Owens Corning, AtlasPRO, EPA Lead-Safe and BBB are set as **typographic marks** (small caps, hairline dividers) until the owner sends the logo files. We don't copy third-party logos from the web.

## Image treatment
- Fixed aspect ratios only: 16:9 for the hero slider, 4:3 (or 4:5 / 3:2) for project spreads. Never a panoramic strip.
- No filters, duotones or overlays on job photos. Hover zoom is at most 1.03.
- Never display a photo larger than its native resolution (set max-width to the file's pixel width).
- Real job photos only. No stock.
