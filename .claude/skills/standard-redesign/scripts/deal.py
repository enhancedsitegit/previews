#!/usr/bin/env python3
"""Deal the design direction, so no two builds start from the same favourites.

Left to choose, a model returns to the same few layouts, faces and grounds whatever the business is. So the builder lists
what could fit, and this script picks: at random, from what the business's facts and photos can support, leaving out what
recent builds used (history.jsonl beside this skill's SKILL.md).

  deal.py faces                                    typefaces to pick from, by voice, without the recent ones
  deal.py deal <worlds.json> --phone "(555) 010-0199" --lead <kind>[,<kind>] --has <tag>[,<tag>…] --out <deal.json>
                                                   checks the list of worlds, then deals two complete directions
  deal.py redeal <deal.json> --part <A|B>.<part> --why "…"      deals one part again, when the facts rule it out
  deal.py keep <deal.json> --chose <A|B> --screens <first_screen.json>   records the finished build for the next ones

--lead   the kind of the main reason, and the kind of fear it answers when that is another one ("method,trust"): price, person, trust, results, speed, place, method,
         care, range
--has    what the inputs hold, seen with your own eyes: wide (a photo 2000px wide or more, sharp at that size, with a quiet area; lettering across it is not quiet),
         person (a sharp photo, 900px or more, of someone who works there now or a customer), portrait (one person
         who works there now, looking at the camera, 500px or more), team (three or more matching
         portraits good enough for a first screen), photos (eight or more good photos, at least one a close view of the work), pair (a true before and after),
         place (premises worth travelling to, not a plain building), reviews (at least one good quote with a name), prices
         (published), process (stated steps), number (a checkable figure, not a price, that is itself a reason), object (something
         customers hold or read, that you have a picture of), services (six or more), words (the owner's own published
         words, plain enough to open with, that carry the main reason),
         visit (customers come to them), area (they go to customers, and the towns are published), hours (confirmed)
"""
import argparse, colorsys, datetime, hashlib, json, random, re, sys
from pathlib import Path

HISTORY = Path(__file__).resolve().parent.parent / 'history.jsonl'

# Typefaces with an open licence, each on npm as @fontsource-variable/<name> or @fontsource/<name> (lowercase, hyphens).
FACES = {
    'wide': 'Unbounded, Anybody, Krona One, Encode Sans Expanded, Michroma, Dela Gothic One, Zen Dots, Golos UI, Wix Madefor Display, Tektur',
    'condensed': 'Sofia Sans Extra Condensed, League Gothic, Saira Extra Condensed, Antonio, Fjalla One, Pathway Extreme, Khand, Big Shoulders Display, Smooch Sans, Mohave',
    'grotesque': 'Schibsted Grotesk, Familjen Grotesk, Funnel Display, Rethink Sans, Host Grotesk, Radio Canada Big, Gabarito, Darker Grotesque, Afacad Flux',
    'humanist': 'Alegreya Sans, Commissioner, Proza Libre, Gantari, Cabin, Rosario, Andika, Asap, Ysabeau, Reddit Sans',
    'rounded': 'Varela Round, Baloo 2, M PLUS Rounded 1c, Fredoka, Grandstander, Sniglet, Comfortaa, Mali, Kodchasan, Signika',
    'slab': 'Zilla Slab, Bitter, Rokkitt, Hepta Slab, Aleo, BioRhyme, Solway, Arvo, Josefin Slab, Podkova',
    'clarendon': 'Besley, Caprasimo, Chonburi, Rozha One, Gloock, Corben, Coustard, Holtwood One SC, Bevan, Goblin One',
    'book': 'Vollkorn, Alegreya, Petrona, Gelasio, Crimson Pro, Libre Caslon Text, Literata, Newsreader, Brygada 1918, Piazzolla',
    'contrast': 'Bodoni Moda, Gilda Display, Prata, Oranienbaum, Suranna, Libre Bodoni, Bellefair, Viaoda Libre, Ibarra Real Nova, Rufina',
    'flared': 'Marcellus, Forum, Federo, Philosopher, Laila, Bellota, Texturina, Spectral SC, Aboreto, Belleza',
    'sign': 'Sansita, Chango, Bowlby One, Shrikhand, Bungee, Lilita One, Rammetto One, Bagel Fat One, Carter One',
    'drafting': 'Chakra Petch, B612, Jura, Share Tech, Overpass, Barlow Semi Condensed, Red Hat Mono, Martian Mono, Oxanium, Sometype Mono',
    'stencil': 'Stardos Stencil, Saira Stencil One, Allerta Stencil, Big Shoulders Stencil Display, Sirin Stencil',
    'text': 'Source Sans 3, Public Sans, Atkinson Hyperlegible, Libre Franklin, Work Sans, IBM Plex Sans, Mulish, Karla, Noto Sans, Source Serif 4, PT Serif, Merriweather Sans, Hind, Red Hat Text, Nunito Sans, Assistant, Anek Latin, Albert Sans',
}

# How a headline sounds from across the room. Two plain sans faces are one look to a visitor, whatever their names.
SOUNDS = {'plain sans': 'grotesque humanist rounded drafting text', 'wide sans': 'wide', 'narrow': 'condensed', 'slab': 'slab clarendon', 'serif': 'book contrast flared', 'sign': 'sign stencil'}
SOUND = {f.strip().lower(): g for g, vs in SOUNDS.items() for v in vs.split() for f in FACES[v].split(',')}

# Faces generated pages reach for by reflex.
REFLEX = {f.strip().lower() for f in '''Inter, Roboto, Open Sans, Lato, Montserrat, Poppins, Raleway, Oswald, Bebas Neue, Space Grotesk, Space Mono, Playfair Display,
Fraunces, Cormorant, Cormorant Garamond, EB Garamond, Lora, DM Sans, DM Serif Display, DM Serif Text, Syne, Outfit, Plus Jakarta Sans, Manrope, Sora, Urbanist,
Instrument Serif, Instrument Sans, Bricolage Grotesque, Archivo, Archivo Black, Cinzel, Lobster, Pacifico, Nunito, Quicksand, Figtree, JetBrains Mono, Geist'''.replace('\n', ' ').split(',')}

# How the first screen makes its case: (what the inputs must hold, the reasons it carries best, what the eye meets first on a
# phone, desktop, phone). The phone order differs on purpose: small line, claim, paragraph, stars, button is a template too.
OPENINGS = {
    'claim-as-picture': ('', 'any', 'words', 'The claim is the picture: set so large it fills the width, with a photo of a person cut into the line of type where a word ends, and the lead along its foot.', 'The claim starts at the top edge in the largest type that fits, a person cut into it; the trade and town close it; the lead is short and low.'),
    'photo-to-the-edges': ('wide', 'any', 'photo', 'One photo fills the screen edge to edge. The words sit in its quiet part, the claim large but not huge; the reasons run along the foot.', 'The photo, in its own crop, fills the whole screen behind the logo; the words stand on its darkest part or on a panel at the foot, and the face stays clear above them.'),
    'note-to-the-customer': ('words portrait', 'trust person care method', 'person', 'A short note to the customer at 24 to 32px, its first line the claim, from the owner\'s own published words, with their photo large beside it and their name where a signature goes.', 'The face first, at least a third of the screen, looking at the reader; the note starts beside or under it at 22 to 26px, the claim being its first sentence, not a headline above it.'),
    'pick-your-situation': ('services', 'range speed trust care', 'list', 'What brings people in, in their words: three to five situations, each a wide row that says what happens here and opens that page; the claim asks the question they answer.', 'The claim is a question of one or two lines; the situations follow at once, large, each a way in; a photo of someone in one of them sits between or behind the rows. No separate button.'),
    'price-board': ('prices', 'price range trust', 'object', 'The board is the hero: real services and prices set large and beautifully, the claim as its heading, a person at work beside it at full height.', 'A photo of the work or the person across the top third; the board rises over its foot with the claim as its heading and the first three prices.'),
    'straight-answers': ('', 'trust speed price method care', 'words', 'The three or four things people ask before choosing, each question small and its answer large, set around one photo of the person who answers them.', 'The first question at the top edge and the claim as its answer; the person who would answer it beside or under it, large; the next pair at the fold.'),
    'a-customer-says-it': ('reviews', 'trust person care results', 'quote', 'One customer\'s sentence is the largest thing on the screen, with their name; the business answers it with its claim and reasons, smaller, beside a photo of the person they praise.', 'The quote starts at the top, large, with the name; the person it is about comes under it, large; the claim and the lead answer it at half its size.'),
    'wall-of-work': ('photos', 'results range', 'photo', 'The work covers the screen as a tight wall of pieces of unequal size; the words take the place of two or three of them.', 'The work fills the top half in two columns cut by the edges; the words stand on solid ground below and overlap nothing.'),
    'before-after': ('pair', 'results method', 'photo', 'One piece before and after fills most of the screen and can be dragged; the words name what was done and what it means.', 'The pair fills the top half and can be dragged; the claim is about that piece.'),
    'their-own-object': ('object', 'trust method price', 'object', 'The thing customers hold or read (a report, a card, a board, a ticket) is drawn flat and large, and its own fields carry the claim, the reasons, a photo and the action.', 'The object fills the screen, recomposed for a hand: its photo slot holds the person, its heading is the claim, its lines the reasons, its last line the action.'),
    'how-a-visit-goes': ('process', 'method trust care speed', 'photo', 'What happens when you come in or call, as three or four moments across the screen, each with its photo or its plain sentence; the claim runs over them.', 'The first moment is a photo across the top; the claim under it, then the moments as a line you follow down with your thumb.'),
    'the-place-itself': ('place visit', 'place care person', 'photo', 'The room or the street as the visitor will see it, wide, with the words where a sign would be.', 'The place fills the top half, cropped to its best corner with someone in it if there is one; the words sit under it as one quiet block.'),
    'the-people': ('team', 'person care trust', 'person', 'The people you would deal with stand side by side across the full width, named, with what each is known for; the claim runs above or below them.', 'The faces come first, two of them large and a third cut by the edge, names under; the claim and the lead follow.'),
    'one-figure': ('number', 'results trust person care', 'words', 'One checkable figure (years, people, pieces, never a price) at enormous size, set against a photo and the sentence that makes it matter to the reader.', 'The figure across the width with a person standing in or against it, and the claim as the sentence that finishes it.'),
    'everything-listed': ('services', 'range results', 'list', 'All they do as one large typographic list that is the page itself; the photo beside it changes with the line you point at.', 'One photo as a band at the top, then the list at large size running off the fold, each line a way in; the claim is its first line.'),
    'the-usual-way': ('words person', 'trust method price speed', 'words', 'What people usually put up with, set quiet, against what happens here, set loud beside a photo of it happening. The usual way stays general and never points at a competitor; what happens here is only what this business has published.', 'The usual way in one quiet line at the top, struck by this shop\'s way in large type, the claim; then the photo of it happening.'),
    'three-tall-pictures': ('person photos', 'any', 'photo', 'Three tall photos side by side, each with one reason as its caption at reading size; the claim runs across the top or the foot.', 'The three stand side by side at the top edge, 45% of the screen, one of them a face; the claim under them; the reasons are their captions on the next screen.'),
    'right-now': ('hours person', 'speed place range', 'words', 'What a person can do this minute: open or not, how soon, how to get in, with the claim about it, beside whoever will answer.', 'The state of the day and the claim as one sentence, over a photo of the person who will pick up or open the door.'),
    'one-story': ('reviews', 'trust speed person care results', 'story', 'One customer\'s true story is the screen, in two or three beats from their review (what had gone wrong, what this business did, how it ended), their own words set large between short plain lines; the claim is what the story proves.', 'The story opens at the top with the trouble, in the customer\'s words; the turn comes large in the middle of the screen; the claim and the name close it. Whoever or whatever it is about stands beside the turn.'),
    'promised-and-done': ('reviews process', 'trust price care method', 'pair', 'Each promise the business publishes faces a customer saying it happened, two or three pairs across the full width, promise large, proof beside it; the claim heads them and a photo of the work or the van closes the row.', 'The first promise in large type at the top edge with its customer straight under it, as one pair; the claim follows as what the pairs add up to; the second pair crosses the fold.'),
    'the-towns-they-cover': ('area', 'place speed range trust', 'names', 'The towns they go to are the picture: their names set large, ordered by distance from the shop, theirs marked; the claim says what someone there gets, beside the person or the van that comes.', 'The names run from edge to edge at the top, cut by the sides, the shop\'s own town picked out; the van or the person arrives in front of them; the claim and the lead follow.'),
}
MASTHEADS = {
    'band': 'The logo large in a band of its own, the navigation on a second line under it. Phone: the logo large on its own band, the word Menu at the end of it.',
    'centred': 'The logo in the middle, the navigation split either side. Phone: the logo in the middle, Menu at one side.',
    'rail': 'A narrow column down the left edge holds the logo, the navigation, the address and the action; the page scrolls beside it. Phone: a slim bar with the logo and Menu.',
    'foot': 'The navigation runs along the foot of the first screen and sticks to the top once it gets there; the logo sits above. Phone: the logo at the top, Menu in a bar at the foot (whatever the actions part says of Menu), with the actions when they are docked (four don\'t fit at 360px: then Menu goes to the top).',
    'inside': 'No bar at the top: the logo sits at the head of the words, part of the composition, with the navigation small at the far side. Phone: the logo at the head of the words, a round Menu button in the corner.',
    'plain': 'One line: logo, navigation, phone number as text. Phone: the logo and Menu.',
}
# Every action appears once on the first screen; this says where.
ACTIONS = {
    'with-the-words': 'Phone: the header has only the logo and Menu; the one or two buttons sit with the words, sized to their labels or full width.',
    'dock': 'Phone: a bar at the foot of the screen, there from the start, holds the one or two actions, plus Directions as a compact third when customers come to the place; no button anywhere else on the first screen, so the words get the room. Desktop: the buttons sit with the words, or in the rail.',
    'one-each': 'Phone: the second action is a labelled button in the header and the first one sits with the words; neither appears twice. Once the first has scrolled away, a slim bar at the foot holds it alone.',
}
REASONS = {
    'large-sentences': 'Each reason is one full sentence at 28 to 44px, its proof in a small line under it; no boxes, no icons.',
    'reason-and-witness': 'Each reason faces a customer saying the same thing in their words.',
    'worry-and-answer': 'A two-column ledger: what people worry about on one side, what happens here on the other.',
    'on-the-picture': 'One large photo or their object with three to five short callouts, each pointing at the thing that proves it.',
    'beside-its-photo': 'Each reason beside the photo that shows it, the photos of different sizes and the sides uneven.',
    'one-big-then-rest': 'The strongest reason takes a screen of its own; the others follow as one short paragraph each in a row.',
    'a-paragraph': 'The whole case as one large flowing paragraph (30 to 40px), three or four sentences, its facts picked out the way this world would do it (weight, colour, size, a figure set large; underlines are what everyone does); the proof sits in the margin.',
}
LAYOUTS = {
    'margin': 'A wide text column with a narrow margin column for captions, proof and asides, down the whole page.',
    'full-bands': 'Full-width bands of colour and photo, each a scene of its own height; the content sits at a different place in each.',
    'cells': 'One grid of cells sharing hairlines; sections merge cells into big and small ones instead of sitting in rows.',
    'offset': 'Two unequal columns that swap which is wide, with things starting at different heights and photos crossing the line between them.',
    'centre-line': 'One central measure for words, with photos and tables breaking out of it to both edges.',
    'sideways': 'Down the page, some sections run sideways past the edge (work, people, reviews) and can be moved by hand; nothing the case depends on sits out of view.',
}
SKIP = {'opening': 6, 'masthead': 2, 'actions': 1, 'reasons': 3, 'layout': 2}   # how many recent builds each part avoids
POOLS = {'opening': OPENINGS, 'masthead': MASTHEADS, 'actions': ACTIONS, 'reasons': REASONS, 'layout': LAYOUTS}
NEEDS = {'reason-and-witness': 'reviews', 'beside-its-photo': 'photos', 'on-the-picture': 'photos'}
LEADS = 'price person trust results speed place method care range'.split()
TAGS = 'area wide person portrait team photos pair place reviews prices process number object services words visit hours'.split()


def history():
    return [json.loads(l) for l in HISTORY.read_text().splitlines() if l.strip()] if HISTORY.exists() else []


def write_history(rows):
    HISTORY.write_text(''.join(json.dumps(r, ensure_ascii=False) + '\n' for r in rows))


def ident(phone):
    """The business as a short code from its phone number: enough to know it again, without naming it in the skill."""
    return hashlib.sha256(re.sub(r'\D', '', phone)[-10:].encode()).hexdigest()[:10]


def tone(hexa):
    h = hexa.lstrip('#'); h = ''.join(c * 2 for c in h) if len(h) == 3 else h
    r, g, b = (int(h[i:i + 2], 16) / 255 for i in (0, 2, 4))
    hue, light, sat = colorsys.rgb_to_hls(r, g, b)
    return hue * 360, light, sat, max(r, g, b) - min(r, g, b)


def recent_faces(rows, n=8):
    return {f.lower() for r in rows[-n:] for f in r.get('faces', [])}


def sound(w):
    """A world's or a past build's headline voice: its own "sound", or the one its display face has in FACES."""
    face = w.get('display') or (w.get('faces') or [''])[0]
    return SOUND.get(face.strip().lower()) or (w.get('sound') or '').strip().lower() or None


def ground_side(w):
    hue, light, _, chroma = tone(w['ground'])
    return 'dark' if light < 0.25 else 'near-white or grey' if chroma < 0.03 or (light > 0.86 and 25 <= hue <= 65) else 'green to blue' if 75 <= hue <= 260 else 'red to yellow or purple'


def worn(rows):
    """What the eye has had enough of: the headline voices of the last two builds, and a kind of ground both of them had."""
    last = rows[-2:]; g = [ground_side(r) for r in last]
    return {sound(r) for r in last} - {None}, ({g[0]} if len(g) == 2 and g[0] == g[1] else set())


def fresh_look(worlds, rows):
    v, g = worn(rows); best = [w for w in worlds if sound(w) not in v and ground_side(w) not in g]
    return best if len({w['family'].strip().lower() for w in best}) > 1 else [w for w in worlds if sound(w) not in v]


def check_worlds(worlds, rows, me):
    bad = []
    need = ['name', 'family', 'from', 'ground', 'colour', 'display', 'text', 'photo', 'marks', 'why', 'finest', 'theme']
    for i, w in enumerate(worlds, 1):
        miss = [k for k in need if not w.get(k)]
        if miss: bad.append(f'world {i} ({w.get("name", "no name")}): missing {", ".join(miss)}')
    if bad: return bad
    if len(worlds) < 7: bad.append(f'{len(worlds)} worlds; list at least 7, so the deal has something to choose from')
    fam = [w['family'].strip().lower() for w in worlds]
    if len(set(fam)) < 4: bad.append(f'only {len(set(fam))} families ({", ".join(sorted(set(fam)))}); spread the list over at least 4')
    for f in sorted(set(fam)):
        if fam.count(f) > 2: bad.append(f'{fam.count(f)} worlds in the family "{f}"; two at most')
    if sum(bool(w.get('trade')) for w in worlds) > 1: bad.append('more than one world made of the trade\'s own tools or paperwork ("trade": true); keep one')
    pale = [w for w in worlds if (lambda t: t[1] > 0.86 and 25 <= t[0] <= 65 and t[3] > 0.012)(tone(w['ground']))]
    if len(pale) > 2: bad.append(f'{len(pale)} cream or warm off-white grounds ({", ".join(w["ground"] for w in pale)}); two at most')
    loud = [w for w in worlds if (lambda t: t[3] > 0.6 and 0.36 < t[1] < 0.75)(tone(w['ground']))]
    for w in loud: bad.append(f'{w["name"]}: {w["ground"]} over a whole page is a flyer; use a deep or a soft version as the ground and keep the loud one small')
    strong = [w for w in worlds if tone(w['ground'])[1] < 0.8]
    if len(strong) < 2: bad.append('fewer than two grounds with real colour or depth (lightness under 80%); a list of pale pages is one page')
    if len({w['colour'].split(':')[0].strip().lower() for w in worlds}) < 3: bad.append('fewer than three colour strategies (quiet, committed, two-colour, drenched, photo-led)')
    used = recent_faces(rows) | {f.lower() for r in rows if r['id'] == me for f in r.get('faces', [])}
    seen = {}
    for w in worlds:
        f = w['display'].strip().lower()
        if f in REFLEX: bad.append(f'{w["name"]}: {w["display"]} is a face generated pages reach for by reflex; run `deal.py faces`')
        if f in used: bad.append(f'{w["name"]}: {w["display"]} was used in a recent build; run `deal.py faces`')
        if f in seen: bad.append(f'{w["name"]} and {seen[f]} share the display face {w["display"]}; one world each')
        seen[f] = w['name']
    for w in worlds:
        if not sound(w) or sound(w) not in SOUNDS: bad.append(f'{w["name"]}: say how {w["display"]} sounds, "sound": one of {", ".join(SOUNDS)}')
        if w in pale and sound(w) == 'serif': bad.append(f'{w["name"]}: a serif headline on cream is the page made by everyone avoiding the usual one; change the ground or the face')
    if bad: return bad
    if len({sound(w) for w in worlds}) < 4: bad.append(f'headlines in {len({sound(w) for w in worlds})} voices ({", ".join(sorted({sound(w) for w in worlds}))}); at least four of: {", ".join(SOUNDS)}')
    v, g = worn(rows); free = fresh_look(worlds, rows)
    if len(free) < 4 or len({w['family'].strip().lower() for w in free}) < 2 or any(ground_side(w) in g for w in free):
        bad.append(f'the last two builds had headlines in {" and ".join(sorted(v)) or "no known voice"}' + (f' and both had a ground that is {next(iter(g))}' if g else '') + '; at least four worlds, from two families or more, must have neither, because the deal is made from those')
    old = ({r.get('theme') for r in rows[-10:]} | {r.get('theme') for r in rows if r['id'] == me}) - {None, ''}
    for w in worlds:
        if w['theme'].strip().lower() in old: bad.append(f'{w["name"]}: a recent build was already made from a {w["theme"]}; replace it')
    mine = {r.get('family') for r in rows if r['id'] == me}
    again = [w['name'] for w in worlds if w['family'].strip().lower() in mine]
    if again: bad.append(f'this business was built before in the family of {", ".join(again)}; replace with other families')
    return bad


def allowed(part, rows, me, has, leads, taken=()):
    pool = POOLS[part]; keys = list(pool)
    if part == 'opening':
        keys = [k for k in keys if all(n in has for n in pool[k][0].split()) and (pool[k][1] == 'any' or set(pool[k][1].split()) & set(leads))]
        firsts = {pool[t][2] for t in taken if t in pool} | {pool[r[part]][2] for r in rows[-2:] if r.get(part) in pool}   # what the eye meets first differs too
        keys = [k for k in keys if pool[k][2] not in firsts] if len([k for k in keys if pool[k][2] not in firsts]) >= 2 else keys
    keys = [k for k in keys if all(n in has for n in NEEDS.get(k, '').split())]
    mine = {r.get(part) for r in rows if r['id'] == me}
    fresh = [k for k in keys if k not in taken and k not in mine and k not in {r.get(part) for r in rows[-SKIP[part]:]}]
    for back in range(SKIP[part] - 1, -1, -1):   # too few left: let the oldest of the recent ones back in
        if len(fresh) >= 2: break
        fresh = [k for k in keys if k not in taken and k not in mine and k not in ({r.get(part) for r in rows[-back:]} if back else set())]
    return fresh or [k for k in keys if k not in taken] or keys


def text_of(part, k):
    v = POOLS[part][k]
    return f'{k} (first thing seen on a phone: {v[2]})\n      Desktop: {v[3]}\n      Phone:   {v[4]}' if part == 'opening' else f'{k}: {v}'


def show(d):
    for s in 'AB':
        x = d[s]; w = x['world']
        print(f'\nDIRECTION {s}\n  world     {w["name"]} ({w["family"]}), from: {w["from"]}\n            at its finest: {w["finest"]}\n            ground {w["ground"]}; {w["colour"]}; {w["display"]} with {w["text"]}\n            photos: {w["photo"]}; marks: {w["marks"]}')
        for p in POOLS: print(f'  {p:9} {text_of(p, x[p])}')
    print('\nBuild both first screens (references/direction.md §4). Keep the deal; if a fact or a photo truly rules a part out: deal.py redeal <deal.json> --part A.opening --why "…"')


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('do', choices=['faces', 'deal', 'redeal', 'keep']); ap.add_argument('file', nargs='?')
    for o in ('--phone', '--lead', '--has', '--out', '--part', '--why', '--chose', '--screens'): ap.add_argument(o)
    a = ap.parse_args(); rows = history(); rnd = random.SystemRandom()
    if a.do == 'faces':
        used = recent_faces(rows)
        for v, s in FACES.items():
            fs = [f for f in s.split(', ') if f.lower() not in used]; rnd.shuffle(fs); print(f'{v:10} {", ".join(fs[:7])}')
        v, g = worn(rows)
        if v: print(f'\nThe last two builds had headlines in {" and ".join(sorted(v))}' + (f', both on a ground that is {next(iter(g))}' if g else '') + '. Give at least four worlds something else: the deal is made from those.')
        print('The voices: ' + '; '.join(f'{k} ({vs.replace(" ", ", ")})' for k, vs in SOUNDS.items()) + '. A face that isn\'t listed here needs "sound" in its world.')
        print('\nAny other open-licence face is fine too, except the reflex ones and those recent builds used. Install: npm pack @fontsource-variable/<name> (or @fontsource/<name>); the package holds the woff2 files and the licence.')
        return
    if not a.file: ap.error(f'{a.do} needs a file')
    data = json.loads(Path(a.file).read_text())
    if a.do == 'deal':
        if not (a.phone and a.lead and a.has is not None and a.out): ap.error('deal needs --phone, --lead, --has and --out')
        leads, has = [x.strip() for x in a.lead.split(',')], [x.strip() for x in a.has.split(',') if x.strip()]
        odd = [x for x in leads if x not in LEADS] + [x for x in has if x not in TAGS]
        if odd: ap.error(f'not known: {", ".join(odd)}. --lead takes {", ".join(LEADS)}; --has takes {", ".join(TAGS)}')
        me = ident(a.phone); worlds = data if isinstance(data, list) else data['worlds']
        bad = check_worlds(worlds, rows, me)
        if bad:
            print('The list of worlds needs work before a deal:'); [print('- ' + b) for b in bad]; sys.exit(1)
        free = fresh_look(worlds, rows); first = rnd.choice(free); others = [w for w in free if w['family'].strip().lower() != first['family'].strip().lower()]
        second = rnd.choice([w for w in others if sound(w) != sound(first)] or others)
        d = {'id': me, 'date': datetime.date.today().isoformat(), 'lead': leads, 'has': has, 'redeals': [], 'A': {'world': first}, 'B': {'world': second}, 'worlds': worlds}
        for p in POOLS:
            d['A'][p] = rnd.choice(allowed(p, rows, me, has, leads)); d['B'][p] = rnd.choice(allowed(p, rows, me, has, leads, (d['A'][p],)))
        Path(a.out).write_text(json.dumps(d, indent=1, ensure_ascii=False)); show(d)
        fits, now = len(allowed('opening', [], me, has, leads)), len(allowed('opening', rows, me, has, leads))
        print(f'\n(openings the facts allow: {fits} of {len(OPENINGS)}, {now} of them not used lately)')
        out = [w['name'] for w in worlds if w not in free]
        if out: print(f'(not in the draw, too close to the last two builds in voice or ground: {", ".join(out)})')
    elif a.do == 'redeal':
        if not (a.part and a.why and re.fullmatch(r'[AB]\.\w+', a.part)): ap.error('redeal needs --part A.opening (or B.reasons, A.world…) and --why')
        s, p = a.part.split('.'); other = 'B' if s == 'A' else 'A'
        gone = {r['was'] for r in data['redeals'] if r['part'].split('.')[1] == p}
        if p == 'world':
            was = data[s]['world']['name']; left = [w for w in fresh_look(data['worlds'], rows) if w['name'] not in gone | {was, data[other]['world']['name']} and w['family'] != data[other]['world']['family']]
            if not left: sys.exit('No world left to deal; add new ones to the list and deal again.')
            data[s]['world'] = rnd.choice(left)
        elif p in POOLS:
            was = data[s][p]; data[s][p] = rnd.choice(allowed(p, rows, data['id'], data['has'], data['lead'], {was, data[other][p]} | gone))
        else: ap.error(f'parts are world, {", ".join(POOLS)}')
        data['redeals'].append({'part': a.part, 'was': was, 'why': a.why})
        Path(a.file).write_text(json.dumps(data, indent=1, ensure_ascii=False)); show(data)
    else:
        if a.chose not in ('A', 'B') or not a.screens: ap.error('keep needs --chose A or B and --screens <first_screen.json>')
        s = data[a.chose]; m = json.loads(Path(a.screens).read_text()); m = m[0] if isinstance(m, list) else m
        rows.append({'id': data['id'], 'date': data['date'], 'family': s['world']['family'].strip().lower(), 'theme': s['world'].get('theme', '').strip().lower(), 'faces': [s['world']['display'], s['world']['text']], 'sound': sound(s['world']), 'ground': s['world']['ground'],
                     **{p: s[p] for p in POOLS}, 'phone': m['phone']['grid'], 'desktop': m['desktop']['grid']})
        write_history(rows); print(f'Recorded build {data["id"]} in {HISTORY}. Commit it with the site, so the next build avoids what this one used.')


if __name__ == '__main__':
    main()
