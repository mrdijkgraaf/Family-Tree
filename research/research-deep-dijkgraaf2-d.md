# Deep Dijkgraaf batch 4 — primary verification against SVP indexed acts
26 Dec 2026. Baseline read: `research-dijkgraaf-org.md` (Zuid-Holland tree_id=8,
3,557 people; Rolffs SVP/Genlias citations), rounds 2C/3C/4C/5A/6D,
`research-voorneputten.md`, `research-vp-civil.md`, deep collateral/life/spouses,
`swarm-prof-dijkgraaf.md`, merge-audit (1,275 people; Dijkgraaf branch 550,
145 direct ancestors in branch, 14 Confirmed, 519 Probable, 14 Possible).

**Constraints honoured:** normal browsing pace, no bulk scraping, no paid
orders, nobody contacted. **Open Archieven API not used** (prior HTTP 429 =
hard stop; OA pages appearing in search snippets were not opened/fetched).
No original act scan was read in this batch. Everything new below is an
archival-index extract (Genlias/SVP as quoted on Rolffs), a DTB/BS-cited
transcription (Blaak-van Eeden, Ter Aar), or a compiled tree — therefore
**Probable at most** under the strict rounds 2–3/6 definition
(Confirmed = original record/scan read).

## Confidence verdict — the label problem, and the fix proposed
Rounds used two definitions: rounds 2/3/6 Confirmed = scan read; round 5A
Confirmed = exact akte reference quoted. Merge-audit data mixes both.
Proposed single rule for the site, applied in the JSON:
**Confirmed only where an exact akte reference (archive/toegang/inv./akte)
is quoted AND no material conflict stands; otherwise Probable.**
Even then, parent should note these are index-grade, not scan-read.
Downgrades proposed: `cornelia-van-toledo` (birth 2 vs 3 Jan conflict),
`teunis-teun-dijkgraaf-1889` (no birth/marriage akte number retrieved),
`sara-elizabeth-jacoba-dijkgraaf-1894` (bevolking + cemetery indexes only),
`ariaantje-voogt` and `johan-jorrich-moerman` (index-grade, birth-date
conflict / no exact birth-death akte quoted), `arent-leendertsz-dijkgraaf-1698`
(no akte reference in data/research note). Kept Confirmed (exact akte refs,
no material conflict): Andries 1712, Cornelis 1741, Andries 1772,
Teunis 1815, Teunis 1858, Jobje van Dijk, Adriana Pietertje Moerman
(occupation itself Probable — index truncates "zonder"), Robbert.

## Direct paternal line — exact SVP/DTB references, verified or still missing
| Person | Exact reference(s) | Occupation | Verdict |
|---|---|---|---|
| Crijn Leenderts Dijckgraaf c.1560–1622 | none quoted; SVP library 611 DIJKG parenteel not retrieved (round 2C) | unknown | Possible stands; do not upgrade |
| Aryaentge Crijns × Arent N.N. | none; dijkgraaf.org tree 8 F201 calls him "Arent Dijkgraaf" — back-formation, rejected in org report | unknown | Probable; surname-through-mother vs father unresolved |
| Krijn Ariens Dijkgraeff c.1620–1685 | memorielanden Abbenbroek (compiled) | boer (compiled) | Probable |
| Pieter Krijnen Dijkgraaf est.1652–**before 1697** | Neeltje's remarriage banns 12 May 1697 (compiled); data "1697" is a terminus, not a death year | unknown | **Correct death to "before 1697"**; c.1624 birth in one tree is a generation trap, reject |
| Neeltje van der Schilt bapt.19 Dec 1657 Maassluis–**after 1711** | data "1711" likewise a terminus | unknown | Correct to "after 1711" |
| Volbrecht Pietersz b.2 Oct 1685, bapt.7 Oct 1685 Oudenhoorn | DTB Oudenhoorn boek 1 fol.172 cited for 1706 ondertrouw (Ter Aar) | unknown | Probable; **death Unknown** — "after 1726" (Ter Aar), children to 1738, unsourced "30 Dec 1756" (Groeneveld) not adopted |
| Andries 1712 b.20 Nov, bapt.27 Nov 1712 | DTB Oudenhoorn boek 1 fol.185; arbeider at son's baptism DTB Heenvliet boek 1 fol.115 (6 Aug 1741) | arbeider | Confirmed (index-grade) |
| Cornelis "Krelis" 1741 b.30 Jul, bapt.6 Aug 1741 | DTB Heenvliet boek 1 fol.115; BS Overlijden Heenvliet 1828 akte 35, SVP toegang 087 inv.984; ondertrouw Spijkenisse 30 Mar 1764 Gaarder boek 2 fol.020, Pro Deo | arbeider | Confirmed (index-grade); 7 Jul 1828 / bapt.30 Jul variants in Vennik etc. are errors, conflict preserved in note |
| Elisabeth Groen bapt.1 Sep 1740 Spijkenisse | marriage 22 Apr 1764 Spijkenisse | unknown | Probable; **death conflict stands**: 17 Aug 1810 Zuidland (HuMo/Overby) vs 29 Jan 1823 Heenvliet age 82 (De Vos-Verschuur, unsourced). Neither akte quoted. Do not silently keep 1810 as settled — JSON flags conflict, value unchanged |
| Pieter 1776 b.24 May, bapt.26 May 1776 Heenvliet, d.31 May 1846 Brielle | **no DTB folio, no BS akte number retrieved** (this batch too); timmerman proved indirectly: father aged 37, timmerman, Piershil, in Teunis 1815 birth akte (below); witness "Pieter Dijkgraaf wonende Heenvliet" SVP notariële toegang 110 inv.1210, 13 May 1809 | timmerman (Probable) | Probable stands. Next: DTB Heenvliet May 1776; BS Overlijden Brielle 1846; huwelijk Nieuw-Beijerland 18 Apr 1812 (WieWasWie WIE23777379 cited earlier; Vennik event-map 8 Apr 1812 is probably afkondiging — conflict preserved) |
| Magcheltje Meeldijk 1780–14 Jan 1845 Brielle | no akte number retrieved | unknown | Probable; baptism 27 Feb vs 6 Jul 1780 Nieuw-Beijerland unresolved; Elisabeth Hoogwerf "already deceased 1812" vs d.1 Apr 1825 conflict stands |
| Teunis 1815 b.16 Jan 1815 Piershil | BS Goudswaard-Korendijk geboorteakte 002; BS Brielle huwelijk 1837 akte 018 (Fietje), 1846 akte 029 = SVP toegang 358 inv.62 (Cornelia); BS Brielle overlijden 1870 akte 030 | timmermansknecht 1837 → timmerman | Confirmed (index-grade) |
| Cornelia van Toledo b.3 Jan 1819 Brielle (21:00 compiled) | huwelijk SVP 358/62 akte 29 gives 03-01-1819; IGI film 457384 same; Rolffs header 02-01-1819 and bevolking SVP 084/367/132 "2 Jan" conflict; birth akte note "Datum van Akte 4? Jan 1819, 11 uren; vader Jacob Toledo 28 arbeider; Sarah Templelaar 27 huisvrouw" — no akte number; overlijden Brielle 1902 akte 8, aangifte 13 Feb 1902 | **unknown** — no beroep in any extract; could not sign 1846. Do not infer zonder beroep | **Downgrade Confirmed → Probable** (birth-date conflict) |
| Sara Tempelaar (mother) | huisvrouw in 1819 birth-aktenote above; dienstbode in data (earlier, c.1800) | dienstbode → huisvrouw (1819), dated | Probable; add dated huisvrouw, keep both |
| Jacob van Toledo bapt.2 Oct 1791 Brielle, d.17 Jan 1852 Brielle | arbeider in 1819 note above (age 28) | arbeider | Probable, occupation now anchored to 1819 akte note |
| Teunis 1858 b.11 Oct 1858 Brielle | BS Geboorte Brielle akte 110, aangifte 13 Oct 1858 (SVP/Genlias via Rolffs I108); huwelijk SVP 358/62 akte 33, 7 Nov 1888; overlijden Brielle akte 10, aangifte 9 Feb 1942, "overleden te Delft 31 Jan 1942" — Delft akte number still unknown; bevolking SVP archief 084 inv.371 akte 117 | griendwerker/tuinder; arbeider in children's birth akten 1890/1892 (label shifts by record) | Confirmed (index-grade) |
| Jobje van Dijk b.16 Apr 1864 Rozenburg, d.30 Apr 1952 Rijswijk | geboorte Rozenburg akte 19 (Mostert, single-tree citation); huwelijk 358/62 akte 33 (parents Pieter × Adriana); overlijden Rijswijk akte 78 (Mostert) | zonder beroep (1888–1952, Mostert) | Confirmed (index-grade); birth/death akten still single-tree citations — verify scans before calling primary |
| Teun 1889 b.1 Mar 1889 Brielle, d.12 Oct 1969 Culemborg | bevolking SVP 084/371/117 only; **no BS geboorte akte number, no 1914 huwelijk akte number retrieved** this batch either; sigarenmaker wonende Middelharnis as witness Feb/Jun 1912 (quoted akte, Ter Aar I811) | sigarenmaker (1912, quoted akte) | **Downgrade Confirmed → Probable** |
| Aartje Koert b.31 Mar 1893 Ooltgensplaat | BS Geboorte SGO archief 1129 reg.82 doc.24 (swarm-prof); parents not in extract; huwelijk Brielle 11 Jun 1914 compiled only, SVP Profession field not retrieved (OA hard stop) | unknown | Probable; occupation still Unknown — 1914 SVP marriage index/scan is the breaker, plus CBG persoonskaart already ordered |
| Jaap 1930 | family-stated 3 Apr 1930 Culemborg, d.2 May 1988 Culemborg vs tree 8 F152 13 Apr 1930 / d.Tiel | EEG-assistent Havenbedrijf Rotterdam | Family-stated wins; conflict preserved, unchanged |

## Collaterals — new exact references this batch
- **Andries Dijkgraaf 1772** (son of Cornelis × Elisabeth): bapt.25 Oct 1772
  Heenvliet, SVP toegang 137 Hervormde Kerk Heenvliet inv.72A; d.6 Nov 1843
  Heenvliet, BS Overlijden **SVP toegang 087 inv.984 akte 23**, age 71,
  parents named. No occupation/marital status in index extract — scan of
  akte 23 would give beroep + burgerlijke staat. Confirmed (index-grade) kept.
- **Sara Elizabeth Dijkgraaf 1863** (youngest surviving child of Teunis 1815):
  BS Geboorte Brielle **akte 76**, aangifte 18 May 1863, b.16 May 1863;
  huwelijk Brielle 18 May 1893 **SVP 358/62 akte 11** × Laurens Blind
  (28, Nieuwenhoorn, widower of Wouterina Catharina Heijmans; bride 30 —
  kills the bevolking "16 May 1861" variant); overlijden **akte 1, 1 Jan 1947**
  Nieuw-Helvoet, partner Laurens Blind (Rolffs I113, Genlias). Occupation:
  none in extracts — still Unknown, do not infer. Probable → keep Probable
  (exact akten now quoted; upgrade only under round-5 definition, flagged).
- **Pieter Dijkgraaf 1847**: BS Geboorte Brielle **akte 89**, aangifte
  16 Aug 1847, b.**15 Aug 1847**; huwelijk Brielle 21 May 1873
  **SVP 358/62 akte 17** × Willemtje Voogt — marriage index gives groom
  b.05-08-1847, an index error copied by Groeneveld; birth akte wins,
  conflict preserved. Overlijden Brielle 1931 akte 19, aangifte 14 Jul 1931.
  Occupation werkman (compiled) — not in extracts, Probable.
- **Willemtje Voogt** (was: no birth/parents in data): b.**14 Aug 1847
  Rozenburg**, d.**23 Oct 1908 Brielle** age 61; parents **Kors Voogt**
  (b.29 Jan 1795 Rozenburg, d.26 Feb 1860 Maassluis, bouwman) ×
  **Pleuntje Verboon/Verboom** (b.5 Feb 1812 Hof van Delft/'t Woudt,
  d.6 Apr 1860 Maassluis), m.21 Dec 1836 Rozenburg — parents/birth from
  huwelijk akte 17 extract above (father deceased Maassluis 26 Feb 1860
  noted there); death compiled. This retires the round-5 guess that
  "6 Apr 1889" was her death year (that date is her mother's, 1860 —
  likely source of confusion; flag, do not assert). Occupation unknown.
  JSON adds birth/death/places; parents named in note (no new person ids
  proposed — parent to create kors-voogt / pleuntje-verboon if wanted).
- **Margrieta Maggeltje Dijkgraaf 1838**: BS Geboorte Brielle **akte 16,
  SVP toegang 084 inv.250**, b.4 Feb 1838 (search-snippet GEDCOM citation;
  OA page not opened). Conflict: 10 Feb 1838 in Roelofs/Genealogy.com trees.
  Huwelijk 15 Aug 1866 Brielle × Adrianus Kruijne — akte number/Profession
  still not retrieved. Occupation unknown. Death 22 Sep 1923 Brielle compiled.
- **Cornelis Dijkgraaf 1851** (infant-death sibling): BS Geboorte Brielle
  akte 48, aangifte 18 Apr 1851, b.16 Apr 1851; BS Overlijden Brielle
  akte 128, aangifte 17 Aug 1855 (Rolffs I106). Exact akten now on record.
- **Fietje van der Brugge**: huwelijk Brielle 7 Jun 1837 akte 018, witnesses
  quoted (Ary van der Brugge 54 gepensioneerd zeeloods, oom; Willem de Lange
  41 tuinier; Hendricus Scheenloop 42 metselaar; Cornelis Schoon 41
  zakdrager). Her beroep not in extract — still Unknown. Surname
  Brugge/Bruggen both in sources; keep data spelling, note variant.
- **Cornelis Dijkgraaf 1856** × Suzanna Dorsman, huwelijk Brielle
  13 Mar 1878 akte 6 (prior life research; signature/beroep not retrieved).
- **Sara Elizabeth Dijkgraaf 1889** (Pieter's daughter): b.6 Apr 1889 Brielle
  11:00, d.4 Jul 1955 Harlingen, buried 7 Jul 1955 Brielle; m.6 Jul 1916
  Brielle Bartel Speelman (schippersknecht) — HuMo F388, compiled.
  JSON fills exact dates; spouse named in note only. Not to confuse with
  Sara Elizabeth 1863 × Blind (above) — same-name trap, both kept distinct.
- **Duplicates found in merge-audit data** (not merged there): 
  `fietje-dijkgraaf-1867`/`fietje-dijkgraaff-1867`,
  `janna-dijkgraaf-1869`/`janna-dijkgraaff-1869`,
  `teunis-dijkgraaf-1870`/`teunis-dijkgraaff-1870` (children of Arij 1841,
  double-f spelling variants), plus `annetgen-van-schie` duplicate and
  `leentje-jacobsdr-van-der-linden(-k)`. JSON flags for dedupe; no deletion
  proposed here.

## Occupations/dates still missing (scoped negatives, this batch)
Searched exact name + place/akte/beroep, web-indexed content only:
Aartje Koert (1914 beroep), Margrieta 1838, Sara Elizabeth 1863,
Cornelia van Toledo, Fietje van der Brugge, Dirk van Toledo 1758
(occupation; marriage 18 May 1777 Brielle compiled, death 24 Sep 1821
Brielle no akte number), Arendje van der Voorden (d.1 Aug 1839 Brielle,
no akte), Pieter 1776 / Magcheltje akte numbers, Volbrecht/Pieter Krijnen
occupations and exact deaths, Andries 1772 beroep. Absence from search
index ≠ absence from SVP index — SVP marriage Profession fields
(1914, 1866, 1893, 1846, 1837) remain the concrete next check once a
permitted route (WieWasWie inside search / RHC VPGO catalogue / reading
room) is used; OA API stays closed per 429 hard stop.

## Next primary checks, ranked
1. SVP/RHC VPGO BS Huwelijk Brielle scans or WieWasWie Profession fields:
   1914 Teun × Aartje (akte number unknown), 1866 Margrieta × Kruijne,
   1893 akte 11, 1846 akte 29, 1837 akte 18 — beroepen + signatures.
2. BS Overlijden Brielle 1846 (Pieter 1776) + 1845 (Magcheltje) akte numbers;
   DTB Heenvliet May 1776 folio; huwelijk Nieuw-Beijerland 1812 akte
   (Catharina vs Elisabeth Berkhout; 8 vs 18 Apr).
3. Elisabeth Groen death: BS/DTB Zuidland Aug 1810 vs Heenvliet Jan 1823.
4. Andries 1772 overlijden akte 23 scan (beroep/burgerlijke staat);
   Cornelis 1741 akte 35 scan already partly quoted.
5. SVP 611 DIJKG parenteel pp.1–10 source notes (Crijn/Aryaentge/Arent) —
   reading room/reproduction needs Matthijs's permission if paid.
6. Delft overlijden 1942 akte (Teunis 1858); Rijswijk akte 78 scan (Jobje);
   Rozenburg geboorte akte 19 scan (Jobje).

## Site-ready story
NL · **Waarschijnlijk** — De Brielse akten dragen de lijn: Teunis (1815)
timmermansknecht, zijn zoon Teunis (1858) griendwerker, diens zoon Teun
(1889) sigarenmaker. Waar geen aktenummer is gevonden — Pieters dood in
1846, Aartjes beroep in 1914 — zeggen we dat erbij, in plaats van te gissen.
EN · **Probable** — The Brielle acts carry the line: Teunis (1815) carpenter's
journeyman, his son Teunis (1858) osier worker, his son Teun (1889) cigar
maker. Where no act number has been found — Pieter's death in 1846,
Aartje's occupation in 1914 — we say so instead of guessing.

JSON: `research-deep-dijkgraaf2-d.json` (updates + conflicts + dedupe flags).
