#!/usr/bin/env python3
"""Keeps builds apart: what earlier home pages used, whether a new plan repeats it, and the record of a finished one.

  history.py show                                     what recent builds used, the ways still free, and typefaces by feeling
  history.py check <look.json>                        what in this plan repeats a recent build (look.json: references/direction.md §7)
  history.py keep <look.json> --screens <first.json>  records the finished build (first.json from first_screen.js --json)
"""
import datetime, difflib, hashlib, json, re, sys
from pathlib import Path

HISTORY = Path(__file__).resolve().parent.parent / 'history.jsonl'
WAYS = 'shape line line-up object picture lettering change tool'.split()
SERVICES = 'by-problem by-picture by-price by-place by-season by-name on-the-motif cards'.split()
REVIEWS = 'one-large beside-the-thing with-a-photo card-row count-first conversation filterable'.split()
# Open licence, on npm as @fontsource-variable/<name> or @fontsource/<name> (lowercase, hyphens).
FACES = {
    'round and friendly': 'Rubik, Nunito, Figtree, Quicksand, Varela Round, Baloo 2, Lexend, Gabarito',
    'geometric and clear': 'Outfit, Plus Jakarta Sans, Urbanist, Sora, Red Hat Display, Albert Sans, Onest, Wix Madefor Display',
    'sturdy and square': 'Archivo, Barlow, Sofia Sans, Chivo, Public Sans, Rethink Sans, Saira, Instrument Sans',
    'warm and human': 'Mulish, Commissioner, Alegreya Sans, Gantari, Cabin, Asap, Hind, Merriweather Sans',
    'with character': 'Bricolage Grotesque, Schibsted Grotesk, Familjen Grotesk, Hanken Grotesk, Radio Canada Big, Host Grotesk',
    'slab headlines': 'Zilla Slab, Bitter, Aleo, Roboto Slab, Hepta Slab, Solway',
    'serif headlines': 'Source Serif 4, Lora, Merriweather, Literata, Petrona, Besley',
}
COMMON = set('yellow blue green red black white brown orange purple pink gold copper teal navy with from their that this into shape shapes line lines edge edges over under down across logo wall photo photos page each same drawn'.split())
rows = [json.loads(l) for l in HISTORY.read_text().splitlines() if l.strip()] if HISTORY.exists() else []
new = [r for r in rows if r.get('way')]
ident = lambda phone: hashlib.sha256(re.sub(r'\D', '', phone)[-10:].encode()).hexdigest()[:10]   # known again without naming it
faces = lambda rs: {f.split(' Variable')[0].strip().lower() for r in rs for f in r.get('faces', []) + [r.get('face', '')] if f}


def show():
    print('Recent builds, newest last:')
    for r in new[-6:]:
        print(f"- {r['way']}: {r['opening']}\n    motif {r['motif']}; signature {r['signature']}; services {r['services']}; reviews {r['reviews']}; {r['face']}; {r['brand']}\n    headline: {r.get('claim', '')}\n    order: {' > '.join(r['order'])}")
    used = [r['way'] for r in new[-3:]]
    print(f"\nWays free: {', '.join(w for w in WAYS if w not in used)}" + (f" (the last three used {', '.join(used)})" if used else ''))
    out = faces(rows[-6:]); print('\nTypefaces, without the ones recent builds used:')
    for k, v in FACES.items(): print(f"  {k}: {', '.join(f for f in v.split(', ') if f.lower() not in out)}")
    print(f"\nservices is one of: {', '.join(SERVICES)}\nreviews is one of: {', '.join(REVIEWS)}\nway is one of: {', '.join(WAYS)}")


def check(look):
    bad = []
    need = 'phone way opening claim motif signature services reviews order face brand'.split()
    miss = [k for k in need if not look.get(k)]
    if miss: sys.exit(f"look.json lacks: {', '.join(miss)}")
    for k, allowed in (('way', WAYS), ('services', SERVICES), ('reviews', REVIEWS)):
        if look[k] not in allowed: sys.exit(f"{k} \"{look[k]}\" isn't one of: {', '.join(allowed)}")
    me = ident(look['phone']); mine = [r for r in new if r['id'] == me]; others = [r for r in new if r['id'] != me]
    if look['way'] in [r['way'] for r in others[-3:]]: bad.append(f"the opening's way ({look['way']}) is one the last three builds used")
    if look['way'] in [r['way'] for r in mine]: bad.append(f"this business already had an opening made this way ({look['way']})")
    if look['face'].lower() in faces([r for r in rows if r['id'] != me][-6:]): bad.append(f"{look['face']} was used in a recent build")
    for k in ('services', 'reviews'):
        if others and look[k] == others[-1].get(k): bad.append(f"{k} takes the same form as the last build ({look[k]})")
    if re.search(r'\b(year|since|date|1[89]\d\d|20\d\d)\b', look['opening'].lower()): bad.append('the opening rests on a date, the first idea every old business gets; use something only this one has')
    if look['services'] == 'cards': bad.append('services as plain cards is the form for a business you know nothing about')
    for r in others[-4:]:
        a, b = ([re.sub(r'[^a-z]', '', s.lower()) for s in x['order']] for x in (look, r))
        s = difflib.SequenceMatcher(None, a, b).ratio()
        if s > 0.7: bad.append(f"the home page runs in nearly the same order as the build of {r['date']} ({' > '.join(r['order'])})")
        m = lambda x: {w for w in re.findall(r'[a-z]{4,}', x['motif'].lower())} - COMMON
        if m(look) & m(r): bad.append(f"the motif ({look['motif']}) is close to an earlier one ({r['motif']})")
    print('Nothing repeats a recent build.' if not bad else 'Repeats:\n' + '\n'.join('- ' + b for b in bad))
    print('\nThe swap test and the eye decide the rest (direction.md §2, §6).')


def keep(look, screens):
    s = json.loads(Path(screens).read_text()); s = s[0] if isinstance(s, list) else s
    row = {'id': ident(look['phone']), 'date': datetime.date.today().isoformat(), **{k: v for k, v in look.items() if k != 'phone'}, 'phone': s['phone']['grid'], 'desktop': s['desktop']['grid']}
    done = [r for r in rows if not (r['id'] == row['id'] and r.get('way') == row['way'])] + [row]   # a second pass over the same design replaces it
    HISTORY.write_text(''.join(json.dumps(r, ensure_ascii=False) + '\n' for r in done)); print('Recorded. Commit history.jsonl with the site.')


a = sys.argv[1:]
if a[:1] == ['show']: show()
elif a[:1] == ['check'] and len(a) == 2: check(json.loads(Path(a[1]).read_text()))
elif a[:1] == ['keep'] and '--screens' in a and len(a) == 4: keep(json.loads(Path(a[1]).read_text()), a[a.index('--screens') + 1])
else: sys.exit(__doc__)
