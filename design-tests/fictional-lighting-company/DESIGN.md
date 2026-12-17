# Bellwick Landscape Lighting: design plan

A concept site for a fictional company, built to test the playbook in design-notes/design-playbook/PLAYBOOK.md.

**Audience:** homeowners in a well-off suburb who have a nice house that disappears after dark.
**Primary job:** get them to book a free night demo (a designer lights their own house at sunset).
**Positioning:** premium. The price is justified by seeing the result before paying.

## Colour

| Name | Hex | Role |
|---|---|---|
| Blue hour | #0f203a | Dominant: hero sky, header, technique band, closing band |
| Dusk | #182f50 | Support: panels on the dark ground |
| Lamplight | #ffd596 | Emitted light only, and the main button on dark ground |
| Brass | #946629 | Accent on white: links, numbers, small marks (the fixtures are brass) |
| Paper | #ffffff | Light sections |
| Ink | #15202f | Text on white |

## Type

- Newsreader (display optical size, 400): headings. A calm book serif, not the usual
  Playfair or Cormorant luxury default.
- Instrument Sans (400/500/600): body, labels, buttons.

## First screen (desktop)

```
+----------------------------------------------------------------------------+
| Bellwick   Night demo  Techniques  After the demo  Questions  [Book demo]  |
+----------------------------------------------------------------------------+
|  See your home lit before            .   moon        ( big tree )          |
|  you spend a dollar.                       /\_______________/\ (canopy)    |
|                                           |  []  [] /\  []  [] |  |        |
|  Lede: free night demo at sunset          |  []  [] ||  []  [] |  |        |
|  [Book a free night demo] [Call]     maple|_ shrubs _||_ shrubs_|  |        |
|                                          path lights  \  \                  |
|  Light this house: [Path][Beds][Trees][Front]          \  \    grasses     |
+----------------------------------------------------------------------------+
```

Left-aligned copy over the sky; the house sits right of centre. Under 1024px the copy
stacks above the scene, which is cropped to the house.

## The signature

The house at blue hour. On load the lights come on in the order a designer would show
them: path from the street to the door, then garden beds, then trees, then the facade.
The visitor can switch each group on and off. It is the product, working.

## Principles

1. Show the result before asking for anything.
2. Every detail comes from the trade: sunset times, 2700K light, brass, beam diagrams.
3. Night and day alternate down the page; light only appears where something is lit.

## Review against generic defaults

- *Navy with amber* is on the default list. Revised: the dark ground is a blue-hour
  gradient sky, not flat navy, and the warm colour is a pale 2700K white used only as
  emitted light and the one main button. White sections carry brass, not amber.
- *Serif display with sans body* is common. Kept, but with Newsreader at regular weight
  and no italics or coloured words.
- No eyebrows, no all caps, no arrows on links. Numbers appear only on the install steps,
  which are a real sequence.
- No testimonials, ratings or prices: the site is built around the demo offer and a live
  sunset time instead.
