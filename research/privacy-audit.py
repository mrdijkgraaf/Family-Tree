#!/usr/bin/env python3
"""Privacy audit of published data.js (Found-style, reimplemented).
Fails if a presumed-living non-consent person carries an exact birth date,
birthplace or narrative note, or if contact patterns appear anywhere."""
import json, re, sys, pathlib
here = pathlib.Path(__file__).parent.parent
raw = (here / 'data.js').read_text()
data = json.loads(raw[raw.index('{'):raw.rindex('}')+1])
CONSENT = {'matthijs-dijkgraaf','jurriaan-dijkgraaf','charlotte-dijkgraaf',
           'robbert-dijkgraaf','pia-de-jong','trees-florijn'}
def yr(v):
    m = re.search(r'(1[5-9]\d\d|20\d\d)', str(v or ''))
    return int(m.group()) if m else None
bad = []
for p in data['people']:
    if p['id'] in CONSENT or p.get('death'):
        continue
    b = yr(p.get('birth'))
    if b and b > 1916:
        if re.search(r'\d{4}-\d{2}', str(p.get('birth'))): bad.append((p['id'],'exact birth'))
        if p.get('birthPlace'): bad.append((p['id'],'birthPlace'))
        if p.get('noteNL') or p.get('noteEN'): bad.append((p['id'],'note'))
for pat in (r'[\w.]+@[\w.]+\.\w+', r'\+1[\d ]{7,}', r'\b06[-\s]?\d{8}\b'):
    if re.search(pat, raw): bad.append(('data.js', pat))
print('FAIL', bad) if bad else print(f"OK: {len(data['people'])} people, no presumed-living leaks")
sys.exit(1 if bad else 0)
