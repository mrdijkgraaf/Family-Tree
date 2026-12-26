# Research round 6, batch 4 (d) — professions via indexed population registers + Probable verification

Date: 26 December 2026. Local only; nothing pushed. Web only; no paid
services, nobody contacted. The OpenArchieven **API was not used** (prior
HTTP 429 = hard stop); the few OpenArchieven locators below came from
search-indexed pages and are cited only as locators — the archive
reference is the citation. Routes used: archive person/index pages
(Erfgoed Leiden, Gelders Archief via compiled citations, Regionaal
Archief Rivierenland, Nationaal Archief), WieWasWie (site search),
FamilySearch collection pages, Delpher (site search), transcribed church
books (NGV Betuwe/Bommelerwaard), NGV Rijnland journal, and compiled
trees (GenealogieOnline etc.) treated as leads, never as proof.

**No original scans were read in this round.** Everything below is an
indexed extract, a transcription, or a compiled citation quoting an act.
Confidence therefore caps at **Probable** for anything new here; nothing
is upgraded to Confirmed.

## Baseline (merge audit)

1,275 people; 308 direct ancestors of Matthijs; 261 people with a named
occupation overall; 94 direct ancestors with `occNL`. Ancestor
confidence: Probable 267, Confirmed 15, Possible 15, Family-stated 11.
**27 direct ancestors born ≥1800 have unknown occupation** — the target
set for this batch (table at the end).

## Headline results

1. **One new occupation** among the 27: Elisabeth de Vrind — indexed
   Leiden bevolkingsregister entry records her with **no profession**
   (1854–1861). Dated "zonder beroep", category `none`, Probable.
2. **One new occupation just outside the target set** (born 1771):
   Catharina Kramp sr — spinster (1810), zonder beroep at the 1829
   volkstelling, werkster (1832), died 19 July 1849. Probable.
3. **One occupation must be removed**: Hillegonda Herreur's `dienstbode`
   contradicts its own `occSource`, which states no beroep was found.
   Downgrade to unknown until a record surfaces.
4. **Two confidence downgrades**: Cornelia van Toledo Confirmed →
   Probable (compiled/index evidence only, birth-date conflict open);
   Tannetje Menheer Probable → Possible (her own note already says "do
   not publish as Probable").
5. **Verification with exact references** for Joannes Bek × Willemina
   van Ham (RK Tiel marriage 31 Dec 1829), Martinus Heijster × Helena
   Bek (RK Tiel baptism 12 Sep 1868), Elisabeth Peeters (death act
   Gelders Archief 207/1487 akte 114), and Catharina Kramp jr's father
   lead Jan Bettes (NGV Rijnland nr. 81, deel 4 — conclusion stated,
   underlying evidence in delen 1–3 not yet read; stays Possible, note
   only).
6. **Patent and newspaper routes: no person-level hits.** RAR patent
   transcription had only ~55 records online (winter 2025); Delpher
   exact-name searches for the distinctive couples returned nothing
   usable. Absence here proves nothing (patent exemptions; beroep
   column not indexed; archive form-databases not text-indexed).

## 1. New occupation evidence

### Elisabeth de Vrind (`elisabeth-de-vrind`) — zonder beroep, 1854–1861

Indexed bevolkingsregister entry: Elisabeth de Vrind, born 3 Apr 1836
Leiden, religion Rooms Katholiek, profession **"no profession"**.
Source: Erfgoed Leiden en omstreken, Stadsarchief van Leiden (SA III)
1816–1929, archive **0516**, inventory **1148**, Bevolkingsregister van
Leiden, Gebuurte 14, folio 263, period 1854–1861.
Archive deed: https://www.erfgoedleiden.nl/collecties/personen/zoek-op-personen/deeds/dcffb65d-179b-ec04-d9c6-fab7d04ca9a2

- Proposed: `occNL: "zonder beroep (1854–1861)"`,
  `occEN: "no occupation recorded (1854–1861)"`, category `none`,
  occConfidence **Probable** (indexed extract, scan not read).
- Also corroborates birth date/place and Catholic religion. It does not
  prove parentage or the 1858 marriage details; those stay as they are.
- The Leiden marriage akte 1 Dec 1858 (beroep bruid) remains the scan
  that could confirm or nuance this.

### Catharina Kramp sr (`catharina-kramp-sr`, b. 1771) — spinster / werkster

NGV Rijnland nr. 81 (Jan 2023), Piet de Baar, "Het zullen je voormoeders
maar wezen", deel 4, pp. 24–29:
https://www.ngv-afdelingen.nl/ryn/wp-content/uploads/2023/06/Medblad-NGV-Rijnland-81-2023-jan.pdf

- Baptised 26 Jan 1771 Bakkersteeg (RK), daughter of Joannis Kramp ×
  Elizabeth Brugman — matches tree.
- Married (1) Hendrik Swaan/Zwaan, Leiden 28 Oct 1797; he died 9 Dec
  1803 aged 40. Married (2) Roelof Dreef, Leiden 10 Nov 1810.
- 25 Oct 1810: Catharina Kramp, **spinster**, "wonende agter de
  Houtmarkt bij de molen van De Stier", Weeskamer guardianship over Jan
  (11) and Elisabeth (9) Zwaan.
- Volkstelling 1829: Houtmarkt Wijk 5 nr. 426, aged 55, **zonder
  beroep**, widow of Roelof Dreef, with Johannes Zwaan (30, sjouwer),
  Hendrik Dreef (18, boerenarbeider), Willem Kramp (4).
- 17 Nov 1832: present at son Pieter Dreef's Zoeterwoude marriage as
  Catharina Kram, **werkster**, living Leiden.
- Died **19 July 1849** during a cholera epidemic (tree has only
  "1849"); death declared by son Hendrik Dreef (39, arbeider,
  Langegracht) and son-in-law Pieter Bredeveld (45, dekenwerker,
  Waardgracht).
- Proposed: `occNL: "spinster (1810), werkster (1832); zonder beroep
  bij volkstelling 1829"`, category `labour`/`domestic` — recommend
  `labour` with the dated wording, occConfidence **Probable**
  (journal article quoting records; originals not read). Death date
  refinement to 1849-07-19, Probable.
- **Data flag:** duplicate nodes `catharina-kramp-sr` (rich) and
  `catharina-kramp-senior` (empty); `catharina-kramp-hubertus.mother`
  points at the empty one. Merge into `catharina-kramp-sr`.

### Catharina Kramp jr (`catharina-kramp-hubertus`) — father lead

Same article, p. 24: "Catharina Kramp was dus geboren in 1805 als
dochter van **Jan Bettes** en Catharina Kramp senior", and p. 27 calls
her "Catharina (Bikkes) Kramp"; it also asks whether Johannes Bikkes
(rokjeswerker, married Lena Brugman 22 Jan 1810) is identical to
Bettes. The word "dus" shows this is the conclusion of delen 1–3
(nrs. 78–80), which were **not read** in this round. Jan Bettes therefore
stays **Possible, note only** — do not link as father until delen 1–3
are read and the basis (presumably the 1805 baptism / recognition) is
seen. Her existing `werkster` (1828, still 1858) is unchanged. The
article also names her pre-marital son Willem Zwaan, born 19 Jan 1826
Leiden (mother aged 19, unmarried; declaration 21 Jan 1826 by Cornelis
Kosters, Nosocomium Academicum) — collateral, note only.

## 2. Downgrades and corrections

### Hillegonda Herreur (`hillegonda-heruer`) — remove `dienstbode`

`occNL: dienstbode`, occConfidence Probable, but `occSource` itself
says no beroep was found in existing research and no usable exact-name
web result existed on 25 Dec 2026, "not inferred". That is an internal
contradiction: the occupation has no source. This round's searches
(bevolkingsregister/gezinskaart indexed routes) also found nothing.
**Action: clear occNL/occEN, occConfidence Unknown**, keep the breaker
note (civil marriage/death akte or bevolkingsregister scan). Her birth
11 Mar 1838 Leiden is corroborated by the NGV article's child list of
Pierre Herour × Catharina Kramp (Hillegonda, geb. 11-3-1838).

### Cornelia van Toledo (`cornelia-van-toledo`) — Confirmed → Probable

Current confidence Confirmed is not supported by what has actually been
read: the swarm verification found no exact index hit in a 275-hit
census and left compiled dates at Probable; this round found only
compiled act snippets (Rolffs/dijkgraaf.org; GenealogieOnline Ter Aar).
Birth conflict remains: **2 Jan 1819** (Brielle bevolking 1877–1885,
SVP archive 084, registry 367, document 132; Rolffs event table) vs
**3 Jan 1819** (marriage index, IGI, current tree). Marriage 5 Nov 1846
Brielle akte 029 and death 12 Feb 1902 Brielle (declared 13 Feb, aged
83, parents Jacob van Toledo × Sara Tempelaar) are compiled-snippet
level. She could not sign the marriage act. **No occupation** — do not
call her huisvrouw because her mother Sara was so described. Breakers:
Brielle marriage akte 029 full text; bevolking scan (SVP 084/367/132).
Same-name trap: Cornelia van Toledo b. Oostvoorne c.1853, d. Oostvoorne
30 Sep 1889 (WieWasWie) is a different woman.

### Tannetje Menheer (`tannetje-menheer`) — Probable → Possible

Her own merged note says: birth Dirksland 11 July 1810 and parents
Cornelis Menheer × Lena Dekker come from one unsourced tree; the
Dirksland baptism book 1794–1812 does not contain her (it has Teuntje
1809); "Do not publish as Probable." Confidence field still says
Probable. **Action: confidence Possible** until the Oude-Tonge marriage
act 2 May 1845 (with supplements) is read. Occupation unknown; husband
Willem Koert already Possible, identity unresolved.

### Veronica Catharina Rusting (`veronica-rusting`) — wording discipline

Verification report dated her birth 17 Feb 1893 Medemblik; the merged
note warns not to state twinship or Medemblik birthplace as settled.
Keep person/couple **Probable**, twinship **Possible**: Gerardus
Antonius Rusting b. Medemblik 17 Feb 1893 (NHA Medemblik 1893 akte 9),
d. Medemblik 27 May 1893 akte 42. Reading birth akte 9 settles it.
Occupation unknown; Hoorn marriage akte 27 Jun 1918 akte 39 full text
(beroep bruid) and Hoorn/Amsterdam gezinskaart are the breakers. In
that akte her father Teunis Rusting is besteller aan de Hollandsche
Spoor and groom Bernardus Florijn beambte aan de Hollandsche Spoor —
neither transfers to her.

## 3. Verification with exact references (no new occupation)

- **Joannes Bek × Willemina van Ham** (`joannes-bek`,
  `wilhelmina-van-ham`): RK trouwboek Tiel 1788–1837 transcription —
  marriage Tiel **31 Dec 1829**, witnesses Anna Tijnnagel and Maria van
  Ham, pastor P. Hermans; Historische en genealogische werkgroep voor
  de Betuwe en Bommelerwaard, bewerking J. van Meurs-Verburg, controle
  en index C. Onclin, Nov 1993, bestandsnr. **BETU0057.TB** (copy from
  St. Dominicusparochie Tiel).
  https://www.ngv-afdelingen.nl/bet/wp-content/uploads/2023/01/57-RK-Trouwboek-Tiel-1788-1837.pdf
  Supports couple/marriage at Probable (tree already has civil Echteld
  30 Dec 1829 + church Tiel 31 Dec 1829). No occupations, no birth
  dates/parents proven. Civil marriage act full text remains breaker.
- **Martinus Heijster × Helena Bek** (`martinus-heijster`,
  `helena-bek`): RK doopboek Tiel 1867–1889 transcription — Joannes
  Jacobus born/baptised **12 Sep 1868**, son of Martinus Heyster ×
  Helena Bek, godparents **Joannes Bek and Wilhelmina van Ham**; also
  Wilhelmus 9 May 1868 (filius spurius of Elisabeth Heijster),
  godparents Martinus Heijster and Helena Beks.
  https://www.onsvoorgeslacht.nl/wp-content/plugins/typify-databank/download.php?item_id=2968
  Supports couple + child's date at Probable; Joannes/Wilhelmina alive
  as godparents in 1868 if identity accepted. No occupation for either
  — do **not** assign Martinus the family trade meubelmaker.
- **Elisabeth Peeters** (`elisabeth-peeters`): death Tiel **6 Jun 1864**,
  Gelders Archief, BS Overlijden, Burgerlijke stand Gelderland
  dubbelen, Tiel, archive **207**, inventory **1487**, akte **114**
  (compiled citation, Genealogie Velders). Birth-year conflict stands:
  6 Jun 1803 (tree) vs 6 Jun 1802 (Tiel bevolkingsadministratie
  1830–1840, which also gives husband Johannes Gerardus Heijster b.
  13 Jan 1797 vs tree 13 Nov 1799; his death Tiel 19 Mar 1867, GA
  207/1487 akte 47; household Keiberg 323 from 9 July 1829 — one
  snippet's "1929" is a typo, flagged not copied — Gasthuisstraat 176
  from 1 May 1832; he was kleermaker, which does not transfer to her).
  Her occupation unknown. Same-name Elisabeth Peeters records
  (Nijmegen, Didam/Arnhem, Tegelen/Venlo, Horst/Sevenum, Gierle/Lille
  landbouwster 1817–1892) are traps.
- **Anne Maria van der Linden** (`anne-maria-van-der-linden`): compiled
  page consistent with tree — b. 21 Dec 1810 Zeeland, d. 17 Apr 1843
  Escharen, daughter of Nicolaas van der Linden × Johanna Cornelissen,
  married Willem Hermans 1 Aug 1842 Escharen — but sources named only
  generically. Stays Probable; Escharen marriage act full text is the
  breaker. No occupation.
- **Aafje van der Veer** (`aafje-van-der-veer`) / **Aafje Koppes**
  (`aafje-koppes`): compiled marriage transcriptions name parents and
  dates (Avenhorn 24 Apr 1853; Akersloot 23 Feb 1862; Spanbroek 4 Apr
  1883 akte 1) but give only the **groom's** beroep (landman / arbeider
  / broodbakker). Women's occupations unknown; do not transfer. Aafje
  Koppes birth stays corrected to **12 Oct 1856** (compiled pages still
  show 13 Oct); death Medemblik 14 Mar 1899 akte 20. Aafje van der Veer
  death: tree 4 Dec 1898 Akersloot; snippet "5 Dec 1898 akte 28" is
  likely declaration date — do not overwrite without the act.
- **Adriana Tool / Vrouwtje Hogendijk** (`adriana-tool`,
  `vrouwtje-hogendijk`): family reconstructions confirm marriages
  (Medemblik 29 Jan 1854; Medemblik 16 Jul 1826) and Vrouwtje's death
  28 Oct 1871 Medemblik aged 64 (birth-year variant 1807 vs 1809
  stands). Husbands'/daughter's occupations (schippersknecht, tapper,
  winkelierster Antje Tool) do not transfer. Both occupations unknown.
- **Anna Maria Heiligers** (`anna-maria-heiligers-1821`): **trap
  warning.** Haarlem notarial transcription (NHA toegang 1972, inv.
  130, pp. 91/93) calls Joost Tit's wife Anna Maria Heiligers "buiten
  beroep" — prior research identifies her as a younger namesake
  (daughter of Johannes Thomas Heiligers × Alida Boogaard), not the
  1821 woman. Amsterdam acts (SAA toegang 5009, inv. 1814 p. 13;
  inv. 1377 p. 62) show a younger Anna Maria Heiligers, naaister 1863
  aged 18, winkelierster 1886 aged 40, natural daughter of a deceased/
  absent Anna Maria Heiligers. None of naaister/winkelierster/buiten
  beroep may be assigned to the 1821 woman. Whether the Amsterdam
  mother relates to Dorothea's family is an unproven lead. Occupation
  stays unknown; breakers: Haarlem bevolking/gezinskaart scan,
  Dorothea's Haarlem marriage bijlagen 1874.

## 4. Route assessment (why so few hits)

- **Bevolkingsregister/gezinskaart indexes strip beroep.** The one
  exception found (Erfgoed Leiden) proves the rule: where an archive
  indexes profession, it surfaces; elsewhere the scan's beroep column
  is the breaker. Amsterdam (Alida Maria Noordholland): beroep is in
  Bevolkingsregisters 1851–1893, Overgenomen Delen 1893–1921,
  Gezinskaarten 1893–1939, Persoons-/archiefkaarten 1939–1994 — index
  layers give name/birth only. CBG persoonskaart (paid order 169127,
  already placed by Matthijs) is the modern-cohort breaker; this round
  used no paid service.
- **Marriage-act indexes vary by archive.** Streekarchief Voorne-Putten
  carries a Profession field — the concrete next check is Aartje Koert
  × Teun Dijkgraaf, Brielle 11 Jun 1914 (identifier not retrieved;
  SVP form database, not text-indexed). SGO/HGA indexes retrieved in
  prior rounds carry no profession.
- **Patent registers are not name-indexed** for these people/places.
  RAR (Tiel/Culemborg area): patent registers 1806–1894 survive for 16
  of 38 former municipalities; volunteer transcription into the online
  person database began winter 2025 with ~55 records (role filter
  Patentplichtige). No hit for Martinus Heijster, Joannes Bek, Roelof
  Ruijs. Patent exemptions mean absence ≠ no occupation.
- **Delpher/newspapers: no usable hits** for Aartje Koert/Teun
  Dijkgraaf, Martinus Heijster, or the other distinctive couples in
  exact-name site search. Family notices remain a form-search task.
- **WieWasWie** person pages can carry a Beroep field, but exact-name
  site searches for the main targets returned nothing or other people.
- **FamilySearch** collection pages confirm coverage exists
  (Netherlands Archival Indexes — Population Registers; Noord-Holland
  Civil Registration 1739–1951; Gelderland Civil Registration
  1800–1952) but snippets exposed no person-level records.
- Negatives are scoped to the indexed open web. They do **not** prove
  absence in archive form-databases, scans, or CBG cards.

## 5. Same-name traps encountered (do not merge)

- Cornelis Koert, Registres Civiques Middelharnis (NA toegang
  3.02.10.01, inv. 48, folio 2244) — 1811-era, cannot be Cornelis Koert
  b. 1848. Likewise Arij Romeijn folio 2298 predates/does not identify
  Arij Romeijn b. 1811. Also Cornelis Koert 1847–1929 Dirksland and
  the Kattendijke landbouwer aged 47 in 1869.
- Anna Maria Heiligers b. 23 Sep 1804 Bergen, winkelierster, d. 1879
  Wanssum; the Joost Tit wife; the Amsterdam naaister/winkelierster
  b. c.1845 — none is `anna-maria-heiligers-1821`.
- Elisabeth Peeters landbouwster 1817–1892 Gierle/Lille and the
  Nijmegen/Didam/Tegelen/Horst namesakes.
- Petronella Hermans namesakes in Venlo/Tegelen/Helden/Horst/Sevenum
  (dienstmeid, landbouwster, winkeljuffrouw) — none is the Escharen
  woman b. 1842. An Escharen property-sale Petronella Hermans (1842)
  is unidentified.
- Regina Ruijs: daughter Regina Maria Heijster was "zonder beroep" at
  her 1931 Tiel marriage — does not transfer to her mother. Modern
  printer Regina Ruijs is a different person.
- Elisabeth Talboom: daughter Josina/Judoca Florijn was dagloonster —
  does not transfer. Antwerp/Gent/Sluis namesakes are traps.
- Cornelia van Toledo of Oostvoorne (c.1853–1889).

## 6. The 27 unknown-occupation direct ancestors born ≥1800

Status after this round: **1 resolved** (Elisabeth de Vrind, dated
zonder beroep), **26 still unknown**. Breaker = the single record most
likely to settle occupation.

| id | person | status | breaker record |
|---|---|---|---|
| aartje-koert | Aartje Koert 1893–1979 | unknown | SVP marriage index Profession field, Brielle 11 Jun 1914; CBG persoonskaart (order 169127) |
| veronica-rusting | Veronica Catharina Rusting b.1893 | unknown; twin Possible | Hoorn marriage akte 27 Jun 1918 akte 39 full text; gezinskaart; birth akte Medemblik 1893 akte 9 for twinship |
| alida-maria-noordholland | Alida Maria Noordholland 1892–1974 | unknown | Amsterdam gezinskaart 1893–1939 / persoonskaart; CBG card (order 169127) |
| regina-ruijs | Regina Ruijs 1867–1935 | unknown | Marriage act to Johannes Jacobus Heijster full text; Tiel death akte 1935 beroep field |
| jacoba-johanna-koppies | Jacoba Johanna Koppies b.c.1864 | unknown | Hoorn marriage akte 19 Sep 1884 full text (also confirms parents) |
| aafje-koppes | Aafje Koppes 1856–1899 | unknown; birth 12 Oct 1856 stands | Spanbroek marriage akte 4 Apr 1883 akte 1 full text; Medemblik death 1899 akte 20 |
| hester-romijn | Hester Romijn 1852–1898 | unknown | Marriage scan Stad aan 't Haringvliet 4 Dec 1873, SGO 1123/1059/14 |
| cornelis-koert | Cornelis Koert 1848–1897 | unknown | Same 1873 marriage scan; Middelharnis death akte 1897 |
| petronella-hermans | Petronella Hermans 1842–1883 | unknown | Marriage act to Francis Ruijs (Escharen area) full text |
| helena-bek | Helena Bek 1837–1920 | unknown; couple verified Probable | Tiel civil marriage act full text; Tiel death akte 1920; bevolking sheet |
| elisabeth-de-vrind | Elisabeth de Vrind 1836–1865 | **zonder beroep 1854–1861, Probable** | Leiden marriage akte 1 Dec 1858 to confirm |
| martinus-heijster | Martinus Heijster 1834–1905 | unknown; couple verified Probable | Tiel civil marriage act; bevolking sheet; RAR patent transcription |
| adriana-tool | Adriana Tool 1828–1909 | unknown | Medemblik marriage akte 29 Jan 1854 full text; bevolking scan |
| aafje-van-der-veer | Aafje van der Veer 1826–1898 | unknown | Avenhorn marriage 24 Apr 1853 / Akersloot 23 Feb 1862 akte 1 / death 1898 akte 28 full texts |
| elisabeth-talboom | Elisabeth Talboom 1823–1866 | unknown | Hontenisse/Hengstdijk marriage act; Hengstdijk death akte 1866 |
| anna-maria-heiligers-1821 | Anna Maria Heiligers b.1821 | unknown; traps flagged | Haarlem bevolking/gezinskaart scan; Dorothea marriage bijlagen 1874 |
| cornelia-van-toledo | Cornelia van Toledo 1819–1902 | unknown; **downgrade to Probable** | Brielle marriage akte 5 Nov 1846 akte 029; bevolking scan SVP 084/367/132 |
| aaltje-arensman | Aaltje Arensman 1817–1881 | unknown | Marriage act 30 Mar 1839 Stad aan 't Haringvliet; death akte 1881 |
| arij-romeijn | Arij Romeijn 1811–1892 | unknown | Same 1839 marriage act full text |
| tannetje-menheer | Tannetje Menheer b.1810? | unknown; **downgrade to Possible** | Oude-Tonge marriage act 2 May 1845 + bijlagen |
| anne-maria-van-der-linden | Anne Maria van der Linden 1810–1843 | unknown | Escharen marriage act 1 Aug 1842 full text |
| vrouwtje-hogendijk | Vrouwtje Hogendijk 1807–1871 | unknown | Medemblik marriage akte 16 Jul 1826; death akte 1871; bevolking scan |
| joannes-bek | Joannes Bek b.c.1806 | unknown; marriage verified Probable | Civil marriage act (Echteld 30 Dec 1829) full text; Tiel gezinskaart RAR 0605 inv.184; patent |
| wilhelmina-van-ham | Wilhelmina van Ham b.c.1804 | unknown; marriage verified Probable | Same civil marriage act; gezinskaart |
| elisabeth-peeters | Elisabeth Peeters 1803–1864 | unknown; death act ref exact | Marriage act to Johannes Gerardus Heijster; Tiel gezinskaart RAR 0605 inv.184 |
| roelof-ruijs | Roelof Ruijs b.c.1800 | unknown | Escharen/Tiel-area marriage act; RAR patent scan/transcription |
| johanna-de-laat | Johanna de Laat b.c.1800 | unknown | Same marriage act full text |

## 7. Ranked next steps

1. **SVP Profession-field check**: Aartje Koert × Teun Dijkgraaf,
   Brielle 11 Jun 1914 (form database; needs live browser or archive
   visit — not text-indexed).
2. **CBG persoonskaarten** from order 169127 when retrieved (Aartje
   Koert, Alida Maria Noordholland, and the rest of the modern cohort).
3. **Scan batch** (beroep column / beroep bruid): SGO 1123/1059/14
   (Koert × Romijn 1873); Hoorn akte 39/1918 and 19 Sep 1884; Spanbroek
   akte 1/1883; Leiden 1 Dec 1858; Brielle akte 029/1846 + SVP
   084/367/132; Oude-Tonge 2 May 1845 + bijlagen; Escharen 1 Aug 1842;
   Medemblik 1826/1854/1871; Tiel civil marriage/death acts +
   gezinskaart RAR 0605 inv.184.
4. **Read NGV Rijnland delen 1–3** (nrs. 78–80) for the Jan Bettes
   evidence before any father link for Catharina Kramp jr.
5. **RAR patent person-database** re-check as transcription grows
   (Martinus Heijster, Joannes Bek, Roelof Ruijs); remember exemptions.
6. **Data hygiene**: merge `catharina-kramp-senior` into
   `catharina-kramp-sr`; normalise lowercase confidence values
   (`probable`/`confirmed`/`family-stated`) and dated "zonder beroep"
   category to `none` (e.g. Jobje van Dijk currently `domestic`);
   Jan Francies Florijn Jr's dagloner is inference-based Possible —
   do not treat as verified.

## Method note on confidence

Indexed extract or transcription = Probable at most. Compiled tree
only = Probable at most, Possible when single/unsourced or contradicted
(Tannetje Menheer). Identity-uncertain same-name records = rejected
traps, listed above. "Zonder beroep" is always dated to its record and
category `none` unless another trade is proven. No occupation was
inferred from a spouse, child, surname, tax class, or context.
