# Found + Cuth evaluation — 26 Dec 2026

Sources: github.com/0xBreadguy/found (MIT, created 25 Dec 2026; README, AGENTS.md, docs/research-playbook.md read in full; no code copied, concepts reimplemented), Cuth @ItsCuthulhu X post 25 Dec 2026 "10 new strategies added to the genealogy skill" + github.com/ItIsCuthNotCup/genealogy-agent-skills (via post summary).

## What Found does better than us
1. Privacy by construction: private archive -> whitelist projection -> published bundle; 110-year living presumption, child-year inference, RESN, ReviewedText hash, leak/canary scan, EXIF strip, strict CSP, fail-closed passcode worker, quarantined intake.
2. Ink = evidence, cyanotype blue = significance, never swapping jobs.
3. Lifespan Horizon front page; relationship path with weakest link; pedigree-collapse marking; place uncertainty halos; brick-wall tickets naming the settling record.
4. Playbook: source-grade hierarchy, triangulation, Ahnentafel slots, negative-search logging, contradictions rendered in dossier.
5. Verification culture: MoonBit oracle, Spock model checker, canary scan — overkill for us, principle (independent check) adopted as privacy-audit script.

## Privacy audit of our published data (before fix)
- 1,386 people. No emails, phone numbers, or Matthijs's addresses anywhere.
- 15 people no death + born >1916 with exact birth dates/places/notes published: core family (Matthijs, Robbert, Pia, Trees — family-supplied/public) plus Jacobus Joseph 1958, Joost 1962 (exact DOBs from familieboek), and 9 born 1917-29 presumed living under 110-year rule (Reekers 1917, Rita 1919, Dio/Afra 1920, Floor 1921, Potvliet 1922, Tonnie c.1922-24, Rietje 1925, Diny c.1926-29) — likely deceased, unproven.
- "Op het Schoor 3" Roermond street address in notes/stories (Koos deceased; Pia consultancy-associated).
- Siblings Jurriaan/Charlotte already name-only. Living descendants in stories named only from public obituaries.
- Context: password removed 26 Dec at Matthijs's instruction, site noindex; repo private, data.js openly loadable.

## Implemented (union on main 31c2c6b)
- Privacy projection in make_data.py: presumed-living non-consent redacted in published data.js only (year-only birth, no birthPlace/notes/occSource); 13 redacted; Op het Schoor house number stripped. Branch JSON unchanged. research/privacy-audit.py fails closed; passes.
- Lifespan horizon tab (Levenshorizon): direct ancestors birth-death lines, ink opacity = confidence, blue dot = story significance.
- Relationship path in person panel (Family tab): BFS centre->person, weakest-confidence link highlighted.
- Brick-wall tickets: 12 in curated.json, Open vragen tab, each names settling record + permission status.
- Ink/significance legend in horizon + path badges.
- Skill: cluster/FAN, godparents, address/employer reverse search, Dutch OCR variants, naming caution, negative-evidence logging, binary-search scans, jurisdiction/calendar; Found privacy/tickets/ink/weakest-link/intake rules.

## Not adopted / next
- Full Found migration (GEDCOM, Svelte, MoonBit): our site is richer (fan depth/gaps, Middelpunt, occupations, stories); borrow concepts only.
- ReviewedText hash + EXIF strip: apply when family photos publish.
- Intake form for relatives: Robbert now connected via Muse; artifact requests flow through Matthijs's Muse push. Quarantine rule in skill.
- CSP headers: check _headers connect-src; Cloudflare Access if password stays off and privacy matters.
- Ahnentafel numbers in fan/horizon: cheap, next.
