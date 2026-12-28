# The page set and second languages

## 1. Which pages

Build the home page and at least one inner page. Pick the inner page that the business's customers search for most, usually its main service, from the inputs. Good choices: a service page (antique restoration, roof repair, dental implants), a town page only if the inputs list towns served, a project page if there's a story with several photos.

Never invent content to fill a page. An inner page uses the same facts as the home page, gathered around one subject, plus anything in the inputs that was too detailed for the home page.

## 2. Matched parts

- Same header, footer, tokens, type scale, motif, illustration style and estimate panel.
- The inner page opens with a smaller version of the home page stage (same framing device, the page's own photo or drawing).
- It reuses at least three home page parts (a compare slider, the method list, the closing band) and adds one composition the home page doesn't have.
- Breadcrumb: "Home / Antique restoration", small, under the header.
- Links between pages use View Transitions where supported.
- Every page has its own title, description, canonical-free `noindex` and the same preview note in the footer.

## 3. A second language

Only when the inputs show the business serves customers in another language.

- One page per language (`index.html`, `es/index.html`), with `lang` set, and a language switch in the header that names each language in itself ("English", "Español").
- Translate meaning, not words. Have the copy checked by a fluent speaker before launch; until then, mark it in DESIGN.md as needing review.
- Re-set the type: longer words need the scale and line lengths checked; headlines re-balanced by hand; buttons may need two lines on phone.
- Right-to-left languages: set `dir="rtl"`, use logical CSS properties (`margin-inline-start`) everywhere, mirror arrows and sliders, keep numbers and phone numbers left-to-right.
- Pick a display face that covers the language. If it doesn't, pair a matching face for that language rather than falling back to the system font.
