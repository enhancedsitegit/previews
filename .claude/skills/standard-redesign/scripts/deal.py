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

--lead   what the main reason to choose this business is about: price, person, trust, results, speed, place, method, care, range
--has    what the inputs hold: wide (a sharp photo 2000px wide or more with a quiet area), person (a sharp photo of someone,
         900px or more), portrait (one person, 500px or more), team (three or more matching portraits), photos (eight or more
         good photos), pair (a true before and after), place (a striking photo of the premises), reviews (review text you can
         quote), prices (published), process (stated steps), number (a checkable figure that is itself a reason), object
         (something of theirs customers hold or read: a report, a card, a board), services (six or more), words (the owner's own
         published words), visit (customers come to them), hours (confirmed)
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

# Faces generated pages reach for by reflex.
REFLEX = {f.strip().lower() for f in '''Inter, Roboto, Open Sans, Lato, Montserrat, Poppins, Raleway, Oswald, Bebas Neue, Space Grotesk, Space Mono, Playfair Display,
Fraunces, Cormorant, Cormorant Garamond, EB Garamond, Lora, DM Sans, DM Serif Display, DM Serif Text, Syne, Outfit, Plus Jakarta Sans, Manrope, Sora, Urbanist,
Instrument Serif, Instrument Sans, Bricolage Grotesque, Archivo, Archivo Black, Cinzel, Lobster, Pacifico, Nunito, Quicksand, Figtree, JetBrains Mono, Geist'''.replace('\n', ' ').split(',')}

# How the first screen makes its case. (what the inputs must hold, the reasons it carries best, desktop, phone)
OPENINGS = {
    'claim-as-picture': ('', 'any', 'The claim is the picture: set so large it fills the width, with a photo of a person cut into the line of type where a word ends, and the reasons along its foot.', 'The claim takes the top half in the largest type that fits, the lead under it; the photo starts just above the fold and runs off it.'),
    'photo-to-the-edges': ('wide', 'any', 'One photo fills the screen edge to edge. The words sit in its quiet part at reading size and the claim is large but not huge; a solid strip along the foot holds the reasons.', 'The phone gets its own crop, filling the screen; a solid panel rises from the foot with the claim, the lead and the action, and the face shows above it.'),
    'note-to-the-customer': ('words', 'trust person care method', 'A short note to the customer at 24 to 32px, its first line the claim, in the owner\'s own published words, with their photo and name where a signature goes.', 'The note fills the screen like a letter; the face sits small beside the greeting and large in the next screen.'),
    'pick-your-situation': ('services', 'range speed trust care', 'The claim, then what brings people in, in their words: three to five situations, each a wide row that says what happens here and opens that page.', 'The claim and lead on top; the situations are the lower half and are the way in, so there is no separate button.'),
    'price-first': ('prices', 'price range trust', 'Their prices are the pitch: the claim over a set of real services and prices, set large like a board, with what a price includes.', 'The claim, one line on what the price includes, then four or five prices with the first two readable before scrolling.'),
    'straight-answers': ('', 'trust speed price method care', 'The three or four things people ask before choosing (what will it cost, who will do it, how soon, what if it goes wrong), each question small and its answer large.', 'The claim as the first answer, then the questions as short pairs, two of them on the first screen.'),
    'a-customer-says-it': ('reviews', 'trust person care results', 'One customer\'s sentence is the largest thing on the screen, with their name; the business\'s claim and reasons answer it beside or under it.', 'The quote leads, the business replies in the lead, and the action follows the reply.'),
    'wall-of-work': ('photos', 'results range', 'The work covers the screen as a tight wall of pieces of unequal size; the words take the place of two or three of them.', 'Two columns of work cut by the edges fill the upper part; the words stand on solid ground below and overlap nothing.'),
    'before-after': ('pair', 'results method', 'One piece before and after fills most of the screen and can be dragged; the words name what was done and what it means.', 'The pair at full width, then the claim about it, the lead and the action.'),
    'their-own-object': ('object', 'trust method price', 'The thing customers hold or read (a report, a card, a board, a ticket) is drawn flat and large, and its own fields carry the claim, the reasons and the action.', 'The same object recomposed for a hand: its heading is the claim, its first lines the reasons, its last line the action.'),
    'how-a-visit-goes': ('process', 'method trust care speed', 'What happens when you come in or call, as three or four moments across the screen, each with its photo or its plain sentence; the claim runs over them.', 'The claim, then the moments as a line you can follow down, the first two on the first screen.'),
    'the-place-itself': ('place visit', 'place care person', 'The room or the street as the visitor will see it, wide, with the words where a sign would be, and the way to get there as part of the picture.', 'The place fills the top, cropped to its best corner; the words and the address sit under it as one block.'),
    'the-people': ('team', 'person care trust', 'The people you would deal with stand side by side across the full width, named, with what each is known for; the claim runs above them.', 'The claim and lead, then the people in a row that runs off the edge, with the first two faces large.'),
    'one-figure': ('number', 'results trust price person', 'One checkable figure at enormous size, with the sentence that makes it matter to the reader set against it.', 'The figure across the full width, the sentence that explains it, then the lead and the action.'),
    'everything-listed': ('services', 'range price results', 'All they do as one large typographic list that is the page itself; the photo beside it changes with the line you point at.', 'The claim, the lead, then the list at large size running off the fold, each line a way in.'),
    'the-usual-way': ('words', 'trust method price speed', 'What people usually put up with, set quiet, against what happens here, set loud, line by line. Only things this business has published about how it works.', 'The claim, then the pairs stacked: the usual way in one line, this shop\'s way in the next, larger.'),
    'three-tall-pictures': ('person photos', 'any', 'Three tall photos side by side, each with one reason as its caption at reading size; the claim runs across the top.', 'The claim, then the three as rows: a square photo and its reason beside it, two rows on the first screen.'),
    'right-now': ('hours', 'speed place range', 'What a person can do this minute: open or not, how soon, how to get in, with the claim about it; the state of the day sets the words.', 'The state of the day and the claim as one sentence, the lead, then the action that fits this hour.'),
}
MASTHEADS = {
    'band': 'The logo large in a band of its own, the navigation on a second line under it. Phone: the logo large on its own band, the word Menu at the end of it.',
    'centred': 'The logo in the middle, the navigation split either side. Phone: the logo in the middle, Menu at one side.',
    'rail': 'A narrow column down the left edge holds the logo, the navigation, the address and the action; the page scrolls beside it. Phone: a slim bar with the logo and Menu.',
    'foot': 'The navigation runs along the foot of the first screen and sticks to the top once it gets there; the logo sits alone above. Phone: the logo alone at the top, Menu in the bar at the foot.',
    'inside': 'No bar at the top: the logo sits at the head of the words, part of the composition, with the navigation small at the far side. Phone: the logo at the head of the words, a round Menu button in the corner.',
    'plain': 'One line: logo, navigation, phone number as text. Phone: the logo and Menu.',
}
# Every action appears once on the first screen; this says where.
ACTIONS = {
    'with-the-words': 'Phone: the header has only the logo and Menu; the one or two buttons sit with the words, sized to their labels or full width.',
    'dock': 'Phone: a bar at the foot of the screen, there from the start, holds the one or two actions; no button anywhere else on the first screen, so the words get the room.',
    'one-each': 'Phone: the second action is a labelled button in the header and the first one sits with the words; neither appears twice.',
}
REASONS = {
    'large-sentences': 'Each reason is one full sentence at 28 to 44px, its proof in a small line under it; no boxes, no icons.',
    'reason-and-witness': 'Each reason faces a customer saying the same thing in their words.',
    'worry-and-answer': 'A two-column ledger: what people worry about on one side, what happens here on the other.',
    'on-the-picture': 'One large photo or their object with three to five short callouts, each pointing at the thing that proves it.',
    'beside-its-photo': 'Each reason beside the photo that shows it, the photos of different sizes and the sides uneven.',
    'one-big-then-rest': 'The strongest reason takes a screen of its own; the others follow as one short paragraph each in a row.',
    'a-paragraph': 'The whole case as one large flowing paragraph (30 to 40px) with the facts in it linked or marked; the proof sits in the margin.',
}
LAYOUTS = {
    'margin': 'A wide text column with a narrow margin column for captions, proof and asides, down the whole page.',
    'full-bands': 'Full-width bands of colour and photo, each a scene of its own height; the content sits at a different place in each.',
    'cells': 'One grid of cells sharing hairlines; sections merge cells into big and small ones instead of sitting in rows.',
    'offset': 'Two unequal columns that swap which is wide, with things starting at different heights and photos crossing the line between them.',
    'centre-line': 'One central measure for words, with photos and tables breaking out of it to both edges.',
    'sideways': 'Down the page, some sections run sideways past the edge (work, people, reviews) and can be moved by hand.',
}
SKIP = {'opening': 6, 'masthead': 2, 'actions': 1, 'reasons': 3, 'layout': 2}   # how many recent builds each part avoids
POOLS = {'opening': OPENINGS, 'masthead': MASTHEADS, 'actions': ACTIONS, 'reasons': REASONS, 'layout': LAYOUTS}
NEEDS = {'reason-and-witness': 'reviews', 'beside-its-photo': 'person', 'on-the-picture': 'person'}
LEADS = 'price person trust results speed place method care range'.split()
TAGS = 'wide person portrait team photos pair place reviews prices process number object services words visit hours'.split()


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


def check_worlds(worlds, rows, me):
    bad = []
    need = ['name', 'family', 'from', 'ground', 'colour', 'display', 'text', 'photo', 'marks', 'why']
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
    mine = {r.get('family') for r in rows if r['id'] == me}
    again = [w['name'] for w in worlds if w['family'].strip().lower() in mine]
    if again: bad.append(f'this business was built before in the family of {", ".join(again)}; replace with other families')
    return bad


def allowed(part, rows, me, has, leads, taken=()):
    pool = POOLS[part]; keys = list(pool)
    if part == 'opening':
        keys = [k for k in keys if all(n in has for n in pool[k][0].split()) and (pool[k][1] == 'any' or set(pool[k][1].split()) & set(leads))]
    keys = [k for k in keys if all(n in has for n in NEEDS.get(k, '').split())]
    mine = {r.get(part) for r in rows if r['id'] == me}
    fresh = [k for k in keys if k not in taken and k not in mine and k not in {r.get(part) for r in rows[-SKIP[part]:]}]
    for back in range(SKIP[part] - 1, -1, -1):   # too few left: let the oldest of the recent ones back in
        if len(fresh) >= 2: break
        fresh = [k for k in keys if k not in taken and k not in mine and k not in ({r.get(part) for r in rows[-back:]} if back else set())]
    return fresh or [k for k in keys if k not in taken] or keys


def text_of(part, k):
    v = POOLS[part][k]
    return f'{k}\n      Desktop: {v[2]}\n      Phone:   {v[3]}' if part == 'opening' else f'{k}: {v}'


def show(d):
    for s in 'AB':
        x = d[s]; w = x['world']
        print(f'\nDIRECTION {s}\n  world     {w["name"]} ({w["family"]}), from: {w["from"]}\n            ground {w["ground"]}; {w["colour"]}; {w["display"]} with {w["text"]}\n            photos: {w["photo"]}; marks: {w["marks"]}')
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
        first = rnd.choice(worlds); second = rnd.choice([w for w in worlds if w['family'].strip().lower() != first['family'].strip().lower()])
        d = {'id': me, 'date': datetime.date.today().isoformat(), 'lead': leads, 'has': has, 'redeals': [], 'A': {'world': first}, 'B': {'world': second}, 'worlds': worlds}
        for p in POOLS:
            d['A'][p] = rnd.choice(allowed(p, rows, me, has, leads)); d['B'][p] = rnd.choice(allowed(p, rows, me, has, leads, (d['A'][p],)))
        Path(a.out).write_text(json.dumps(d, indent=1, ensure_ascii=False)); show(d)
        print(f'\n(openings the facts allow: {len(allowed("opening", [], me, has, leads))} of {len(OPENINGS)})')
    elif a.do == 'redeal':
        if not (a.part and a.why and re.fullmatch(r'[AB]\.\w+', a.part)): ap.error('redeal needs --part A.opening (or B.reasons, A.world…) and --why')
        s, p = a.part.split('.'); other = 'B' if s == 'A' else 'A'
        gone = {r['was'] for r in data['redeals'] if r['part'].split('.')[1] == p}
        if p == 'world':
            was = data[s]['world']['name']; left = [w for w in data['worlds'] if w['name'] not in gone | {was, data[other]['world']['name']} and w['family'] != data[other]['world']['family']]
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
        rows.append({'id': data['id'], 'date': data['date'], 'family': s['world']['family'].strip().lower(), 'faces': [s['world']['display'], s['world']['text']], 'ground': s['world']['ground'],
                     **{p: s[p] for p in POOLS}, 'phone': m['phone']['grid'], 'desktop': m['desktop']['grid']})
        write_history(rows); print(f'Recorded build {data["id"]} in {HISTORY}. Commit it with the site, so the next build avoids what this one used.')


if __name__ == '__main__':
    main()
