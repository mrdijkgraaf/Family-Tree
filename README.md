# Dijkgraaf / de Jong family research

**[Start with the research handoff](research/HANDOFF.md)** for the evidence rules, reading order and next searches. The [ancestor gap list](research/ancestor-gaps.csv) tracks missing parent links. Check the [current tree on main](https://github.com/mrdijkgraaf/Family-Tree/tree/main) before investigating a gap.

## Prompt for a new chat

```text
Continue my Dijkgraaf / de Jong genealogy research in https://github.com/mrdijkgraaf/Family-Tree.
Read research/HANDOFF.md on the research branch and follow its linked reports.
Compare them with main, including Sources, Explore and the open questions.
Start with Dorothea Heiligers and the earliest Dijckgraaf name bearers.
Then work through research/ancestor-gaps.csv, prioritizing direct ancestors.
Investigate original records, cite each finding and preserve uncertainty.
Save and push findings only to the research branch. Leave main unchanged.
Ask before publishing, contacting anyone or placing orders.
```

## Local research tools

This branch pins [Matt Prusak’s autoresearch-genealogy](tools/autoresearch-genealogy) and [Isaac Gemal’s Family History Starter](tools/family-history-starter) as Git submodules. From a Git clone on the research branch, with Python 3.9+ and a new private destination, run

```sh
git fetch origin main:refs/remotes/origin/main
git submodule update --init
python3 research/prepare.py ~/family-review
```

For a separate checkout use `--data /path/to/main/data.js`. The script parses JSON without executing site code. It creates a local parent-link GEDCOM, check.txt, questions.md and family.html. It also builds a separate starter workspace with the ancestor-gaps snapshot in Tables/Questions.csv. The other four tables start empty so a lead cannot accidentally become evidence. Use the starter’s RESUME.txt for later sessions in that private copy.

**Keep the output private.** Profiles without a simple death year or ISO death date use placeholders in GEDCOM. The questions use published historical names. Family structure may still identify people. Only parent links and selected years are exported. Spouse-only links, notes, citations and profile ratings are excluded. The toolkit's default assumptions about immediate relatives and scores for unsourced links do not establish or change our confidence labels. Follow [the handoff](research/HANDOFF.md) for all evidence decisions. No automatic sync, research schedule or website update runs.

## Website documentation

This branch holds an older copy of the website. Use the [main README](https://github.com/mrdijkgraaf/Family-Tree/blob/main/README.md) for current deployment instructions.

Static site for **Cloudflare Pages**. No build step, no dependencies, works offline
except that it must be served over http(s) or opened as files (passcode uses
WebCrypto, which needs a secure context: https or localhost).

Dutch first, NL|EN toggle, Middelpunt selector (Matthijs / Pia / Robbert —
Pia's view shows only her de Jong/Noordholland/Florijn/Rusting side, no
Dijkgraaf line), fan chart, classic zoomable tree, 3D tree (canvas, drag to
rotate), timeline with alive-in-year slider, places, Ontdek connection cards,
Bronnen/Sources, Samenvatting chapters, person search and panel, confidence
labels on every person and card.

## Passcode — read this

The family passcode gate is a **polite lock, not real security**. Only its
SHA-256 hash is in `app.js`, and the browser remembers unlocking for the
session (`sessionStorage`), but anyone technical can download `data.js`
directly and read everything. `noindex` headers are set, which keeps it out
of search engines, not out of reach.

For real protection, put **Cloudflare Access** in front of the Pages project
(Zero Trust → Access → Applications → add the Pages domain, allow family
email addresses). That is server-side and actually works. Keep the passcode
gate as a second, friendly layer or remove it then.

To change the passcode: `printf 'NewPasscode' | sha256sum`, put the hash in
`PASS_HASH` at the top of `app.js`.

## Deploy to Cloudflare Pages

Option A — dashboard drag-and-drop (easiest):
1. Cloudflare dashboard → Workers & Pages → Create → Pages → Upload assets.
2. Name the project (e.g. `familie-dijkgraaf`), drag this whole folder in.
3. Deploy. You get `https://<project>.pages.dev`. Share link + passcode.
4. Later updates: same project → Create deployment → upload folder again.

Option B — Wrangler CLI:
```bash
npm install -g wrangler
wrangler login
wrangler pages deploy . --project-name familie-dijkgraaf
```

Option C — git: push this folder to a GitHub repo, connect it in Pages
(Workers & Pages → Create → Pages → Connect to Git), framework preset
"None", build command empty, output directory `/`. Every push redeploys.
This is the best option if another AI or family member will edit: they edit
the repo, Pages publishes automatically.

## File layout (for the next editor — human or AI)

| File | What |
|---|---|
| `index.html` | Shell: passcode gate, header, tabs |
| `style.css` | All styling |
| `app.js` | All views/rendering; UI strings NL/EN at top in `T` |
| `history.js` | Selected Dutch historical periods, conflicts and events for the timeline |
| `netherlands.js`, `MAP-LICENSE.txt` | Local map geometry, settlement coordinates and attribution |
| `data.js` | **Generated** — do not hand-edit |
| `data-dijkgraaf.json` etc. | People per branch — **edit these** |
| `curated.json` | Timeline events, Ontdek cards, sources, summary chapters |
| `make_data.py` | Merges JSON → `data.js`: `python3 make_data.py` |
| `_headers` | Cloudflare headers (noindex etc.) |

### Add a person
Append to the right `data-<branch>.json`:
```json
{"id":"kebab-unique-id","name":"Full Name","birth":"1901-02-03","death":null,
 "birthPlace":"Culemborg","deathPlace":null,"occ":"kleermaker",
 "father":"father-id-or-null","mother":null,"spouse":null,
 "branch":"jansen","confidence":"Probable",
 "noteNL":"Eén zin.","noteEN":"One sentence."}
```
Branches: `dijkgraaf`, `jansen`, `dejong`, `florijn` (colour + Pia/Robbert
scoping follow from the ancestor graph, so parent links matter most).
Then run `python3 make_data.py` — it reports dangling father/mother/spouse
ids. Check `node --check app.js && node --check data.js && node --check history.js && node --check netherlands.js`.

### Add an event / card / source / chapter
Edit `curated.json` (`events`, `connections`, `sources`, `chapters`), each
with `nl` and `en` text and a `confidence`; re-run `make_data.py`.

### Confidence discipline (non-negotiable)
`Confirmed` (primary record seen) / `Probable` (strong converging evidence) /
`Family-stated` / `Possible` / `Unknown`. Never upgrade without new evidence.
Compiled trees (GenealogieOnline, FamilySearch, humanitarisme.nl) are hints,
not proof — verify against civil/church registers (WieWasWie, Open Archieven,
archieven.nl, Erfgoed Leiden, Gelders/Utrechts/Zeeuws/Westfries Archief,
Stadsarchief Amsterdam/Rotterdam). Flag conflicts instead of smoothing them.
A negative web search means "not web-indexed", never "does not exist".
Living people: names only, no contact details or addresses. De Jong and
Jansen are among the most common Dutch surnames — never merge same-name
people without a record naming parents, spouse, or address.

Research notes behind the data live in `../family-tree/research-*.md`
(Christmas 2026 rounds). Read them before changing a claim.

## Known limitations vs the Muse version
- No family-document photos (familieboek, Zouave sheet, letters) — those
  images were not copied; add them under `images/` and reference from
  `curated.json` cards if wanted, minding rights.
- Places is a counted list, not a map; no voyages layer.
- Timeline/Ontdek/Bronnen are curated subsets (25 events, 12 cards,
  7 sources) vs the Muse version's fuller sets; extend via `curated.json`.
- Fan chart shows 7 generations; classic tree 14; siblings appear via
  search/panel and the alive slider rather than dashed boxes.
- 3D is a lightweight canvas projection, not Three.js.
