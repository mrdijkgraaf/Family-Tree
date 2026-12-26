# Genealogy round 5, batch D — remaining ancestor gaps audit — 26 Dec 2026

Scope: computed from `main-merged/data-{dijkgraaf,jansen,dejong,florijn}.json`
(634 unique persons), read against the ranked breakers in
`research-round3-{a,b,c,d}.md` and `research-round4-{a,b,c,d}.md`, then attacked
the 15 most recent / web-indexable gaps across all branches with exact-name web
searches. No logins, no contacts, no orders. Negatives below are scoped to the
indexed open web only — they are **not** evidence of absence in
WieWasWie/OpenArchieven/Zeeuwen Gezocht/BHIC/RAR/WFA form databases, which need
an interactive/browser-capable agent.

Confidence scale as before: Confirmed / Probable / Possible / Unknown,
Family-stated where applicable. Compiled trees are never upgraded past Probable
without a primary act reference.

## 1. Audit — computed ancestor completeness

### 1.1 Critical data bug found first

As merged, the Jansen branch is **disconnected**: `robbert-dijkgraaf.mother`
is `null` in `data-dijkgraaf.json`, and
`regina-cornelia-maria-jansen.spouse = "jaap-dijkgraaf"` points to a
non-existent id (the real id is `jacob-jaap-dijkgraaf-1930`; it is the only
dangling spouse reference in the four files, and there are no dangling
father/mother references). A naive ancestor walk therefore returns 255
ancestors and generation 2 at 3/4, silently dropping all 47 Jansen ancestors.

All figures below use the corrected link
`robbert-dijkgraaf.mother = regina-cornelia-maria-jansen`. **Fix both fields
in the merge** — this is the single highest-value data repair in the audit.

### 1.2 Corrected totals

302 ancestors of Matthijs (excluding himself), generations 1–13
(gen 1 = parents). 331 of the 634 persons in the files are non-ancestors
(siblings, spouses, collateral kin).

| Gen | Present | Of 2^gen | % | Brick walls in gen* |
|---|---|---|---|---|
| 1 | 2 | 2 | 100% | 0 |
| 2 | 4 | 4 | 100% | 0 |
| 3 | 8 | 8 | 100% | 0 |
| 4 | 16 | 16 | 100% | 0 |
| 5 | 30 | 32 | 94% | 5 |
| 6 | 50 | 64 | 78% | 19 |
| 7 | 60 | 128 | 47% | 31 |
| 8 | 57 | 256 | 22% | 42 |
| 9 | 29 | 512 | 6% | 12 |
| 10 | 28 | 1024 | 3% | 21 |
| 11 | 14 | 2048 | 1% | 13 |
| 12 | 2 | 4096 | 0% | 1 |
| 13 | 2 | 8192 | 0% | 2 |

\* Brick wall = both `father` and `mother` null in the JSON. Note this
overstates true ignorance: several brick walls carry Possible/Probable parents
in their notes only (e.g. Cornelia van Asch, Tannetje Menheer, Jan Heiligers —
see §3). Conversely, gen 12–13 counts are one Voorne-Putten line
(Crijn Leenderts Dijckgraaf c.1560 × Lijsbeth Gijsbrechts), not breadth.

Headline: **complete through generation 4** (all 16 great-great-grandparents
named); the only missing gen-5 slots are the two NN fathers in §3.4–3.5.
The tree halves at gen 7 and collapses after gen 8 — normal for
patronymic-era lines, and the reason round 3/4 breakers concentrate on
gen 5–7 civil-registration acts.

### 1.3 Missing fields among the 302 ancestors

| Field | Missing | Notes |
|---|---|---|
| father | 151 | 146 brick walls + 5 father-only gaps |
| mother | 153 | 146 brick walls + 7 mother-only gaps |
| both parents known | 144 present | 48% |
| exactly one parent known | 12 | listed in §1.5 |
| birth | 107 | of the 195 present: 125 exact dates, 70 year/circa only |
| birthPlace | 157 | |
| death | 148 | of the 154 present: 131 exact, 23 year/circa only; includes living/recent ancestors where death is correctly null |
| deathPlace | 183 | |

Confidence of ancestor nodes: Probable 260, Family-stated 15, Possible 15,
Confirmed 12. I.e. the tree is overwhelmingly a Probable tree — primary-act
verification, not more names, is the binding constraint past gen 5.

### 1.4 By branch

| Branch | Ancestors | Both parents known | Brick walls | One parent | Birth missing | Death missing |
|---|---|---|---|---|---|---|
| dijkgraaf | 142 | 68 | 68 | 6 | 55 | 71 |
| dejong | 61 | 29 | 28 | 4 | 14 | 27 |
| florijn | 52 | 25 | 27 | 0 | 20 | 27 |
| jansen | 47 | 22 | 23 | 2 | 18 | 23 |

Florijn has no one-parent ancestors — every Florijn gap is a full brick wall,
which is why sibling-set reconstruction (as in §3.9) pays off there.

### 1.5 The 12 one-parent ancestors (cheapest structural wins)

Recent first: Augusta Herreur (1864, father NN, §3.4); Dorothea Heiligers
(1849, father NN, §3.5); Elisabeth Peeters (1803, father NN, §3.14);
Catharina Kramp (1805, father NN, §3.15); Maria Klaassen (1768 Leiden,
father NN, mother Elisabeth Andriesse); Alida Rodegré (after 1740, mother NN,
father Frans Rodegree); then six Voorne-Putten gen-9 cases (Joosje Quartel,
Paulus van der Voorden, Lijsbeth Cleijwegh, Jacob Jacobs Boutkan, Crijntje
Cleijburgh, Jannetje de Heij — all mother NN, father known; DTB-only).

### 1.6 Most recent brick walls (gen 5–6, the actionable frontier)

Gen 5 (all five): Willem Koert + Tannetje Menheer (1810 Dirksland) —
Dijkgraaf; Johannes Jansen (c.1824) + Maria van Suijlekom (c.1830) — Jansen;
Geertruida Rijkenberg — Florijn. These five, plus the two NN fathers of
gen 4, are the entire gen-5 frontier: seven people block 64 gen-6 slots.

Gen 6 (19): Roelof Ruijs + Johanna de Laat (c.1800); Anne Marie de Vijlder
(1797–1852, **broken this round, §3.9**); Wilhelmina Wageman (c.1784 Haarlem);
Frans Rusting (1783 Medemblik); Pieter Koppies (c.1773/74–1847 Hoorn);
Cornelia van Brunselaar (1753 Zwolle–1852 's-Hertogenbosch); Jan Romeijn,
Maria Simonsdr van Noord, Cornelis Arensman, Johanna Pietersdr de Visser
(Dijkgraaf, undated); Joannes Korn, Willem Hermans (Jansen, undated);
Cornelis Dirkse Noordholland, Jacoba van der Wanssem, Aaltje Blom,
Jan Heiligers (d.1832 Haarlem) (de Jong); Andrisina Judoca de Poorter,
Elisabeth Theodoor (Florijn, undated).

Recent missing dates/places with parents known (gen ≤5, civil-era, should be
closable): Veronica Rusting (1893, birthPlace/death/deathPlace, §3.6);
Petrus Augustinus Florijn (1855, death, §3.7); Jacoba Johanna Koppies
(c.1864, exact birth + death, §3.7); Jacobus Cornelis de Jong (1862, death,
§3.4); Augusta Herreur (death, §3.4); Hester Romijn (1852–1898, both places);
Teunis Rusting (1856, birthPlace/death, §3.6); Adriana Tool (all fields);
Johannes Koppies (1822, birthPlace/death, §3.3); Anna Maria Heiligers (1821,
death); Hillegonda Heruer (1838–1910, deathPlace); Francis Ruijs (birth,
deathPlace Escharen known); Petronella Hermans (1842–1883, deathPlace);
Martinus Heijster (1834, birthPlace); Koos Noordholland de Jong (deathPlace —
family-known, not a research gap).

## 2. What round 3/4 ranked breakers already cover

Consolidated, the eight ranked lists converge on form-database / scan work,
not more web searching: SAA ondertrouw Philippus de Jong × Catharina Bees
(r3a/r4a #1 — biggest de Jong breaker); Culemborg birth akte 161/1861 +
bevolking 1860–70 Jansen × van Suijlekom (r3b #1, r4b #2); Oude-Tonge
huwelijksakte 1845 Koert × Menheer (r3c #1, r4c #1 — biggest Dijkgraaf
breaker); Hontenisse huwelijk 27 Apr 1822 + bijlagen Talboom (r3d #2,
r4d #2 — biggest Florijn breaker); BHIC Escharen huwelijken 1 Aug 1842 +
10 May 1864 Hermans/Ruijs (r4b #1); Medemblik film 6585277 deaths
(Annetje Kalff 1864, Frans Rusting 1859 ×2) (r3d #3, r4d #2); Hoorn death
24 Oct 1847 Pieter Koppies (r3d #3); WFA gezinskaart inv.65 Florijn
(r3d #4). The top-15 attack below deliberately re-tests the web-indexable
subset of these plus the audit's most recent gaps, so the final ranking (§4)
can separate "still needs a form/scan" from "web has moved".

## 3. Top 15 attacked

### 3.1 Johannes Jansen (c.1824) × Maria van Suijlekom (c.1830) — Jansen, gen 5
**Unknown parents, both.** Exact-name web search returns no person-level hit
for the couple (only Culemborg register inventories, e.g. bevolkingsregister
1860–1870 alphabetical index, https://www.genealix.nl/plaats/culemborg/).
The Oosterhout candidate for Maria is now precisely stated in a population
reconstruction: Maria van Suijlekom, b. Oosterhout 9 Nov 1830, daughter of
Adriaan van Suijlekom (scheepstimmerman, bapt. NH Oosterhout 18 Apr 1784,
d. Oosterhout 17 Feb 1857) × Johanna van der Pijl (b. Sleeuwijk 1803,
d. Oosterhout 26 Jul 1888, m. Oosterhout 25 Oct 1827); Maria m. Cornelis Blok
at Oosterhout 27 Jun 1864, daughter Cornelia Adriana Blok b. Oosterhout
21 Aug 1866. https://www.doekefkes.nl/OD/oosterhout+dongen000067.htm#33551
and …000073.htm#36988, …000185.htm. The reconstruction shows **no prior
marriage** — if she were Johannes Cornelis Jansen's mother (b. Culemborg
22 Sep 1861, akte 161), the 1864 act must call her a widow; if it calls her
a spinster (jonge dochter), the candidate dies. **Possible only, do not link.**
Breakers unchanged: Culemborg geboorteakte 161/1861 scan + bevolking 1860–70
(RAR 0827) for ages/birthplaces/household; Oosterhout huwelijk 27 Jun 1864
act (widow test).
NL · **Onbekend/Mogelijk** Johannes Jansen en Maria van Suijlekom, ouders van
Johannes Cornelis (Culemborg 22-9-1861, akte 161), zijn van onbekende
herkomst. Een Maria van Suijlekom uit Oosterhout (9-11-1830, dochter van
Adriaan en Johanna van der Pijl, gehuwd met Cornelis Blok 27-6-1864) is een
onbewezen kandidaat; haar huwelijksakte beslist of zij weduwe was.
EN · **Unknown/Possible** Johannes Jansen and Maria van Suijlekom, parents of
Johannes Cornelis (Culemborg 22 Sep 1861, act 161), are of unknown origin. A
Maria van Suijlekom of Oosterhout (9 Nov 1830, daughter of Adriaan and
Johanna van der Pijl, married Cornelis Blok 27 Jun 1864) is an unproven
candidate; her marriage act decides whether she was a widow.

### 3.2 Willem Koert × Tannetje Menheer (1810 Dirksland) — Dijkgraaf, gen 5
**Unknown (Willem) / Possible parents (Tannetje).** No new person-level web
hit. Archive route reconfirmed: Nationaal Archief toegang 3.214.02
(Oude-Tonge huwelijksakten 1812–1942; acts name both couples' parents,
birthplaces, ages), huwelijksafkondigingen 1839–1879 in toegang 3.214.05
(afkondigingen name parents + residence), FamilySearch Huwelijken 1843–1854
DGS 6427177, Huwelijksbijlagen 1844–1851 DGS 6581242 (round 4c).
https://www.nationaalarchief.nl/onderzoeken/archief/3.214.02/download/pdf
Bonus, same cluster: Hester Romijn (1852–1898, places missing) appears in a
compiled sibling set — Maria Romijn 1839–1874, Johanna Romijn 1842–1878,
Hester Romijn 1852–1898, children in the Aaltje Arensman (1817–1881) line —
consistent with the tree's Arij Romeijn × Aaltje Arensman, no places given.
https://www.genealogieonline.nl/en/van-rumpt-stamboom/I2208.php
NL · **Onbekend/Mogelijk** Willem Koert, gehuwd te Oude-Tonge in 1845 met
Tannetje Menheer (Dirksland 11-7-1810, mogelijk dochter van Cornelis Menheer
en Lena Dekker), blijft ongeplaatst; de huwelijksakte van 1845 noemt beide
ouderparen en beslist.
EN · **Unknown/Possible** Willem Koert, married at Oude-Tonge in 1845 to
Tannetje Menheer (Dirksland 11 Jul 1810, possibly daughter of Cornelis
Menheer and Lena Dekker), remains unplaced; the 1845 marriage act names both
sets of parents and decides.

### 3.3 Geertruida Rijkenberg × Johannes Koppies (1822) — Florijn, gen 5/5
**Unknown, both undated in effect.** Exact-name search finds no Geertruida
Rijkenberg of the right generation — only a Purmerend Rijkenberg family a
generation later (Hermanus Rijkenberg 1861–1931 Purmerend, daughter Sophia
Geertruida 1896–1976; compiled, no sources), which is **not** her and must
not be merged, though a Purmerend/West-Fries Rijkenberg cluster remains
Possible kin. https://www.genealogieonline.nl/en/stamboom-familie-de-wolf-en-aanverwanten/I1228.php
Johannes Koppies × Geertruida likewise returns no person hit. Breaker is
unchanged and purely archival: Hoorn bevolkingsregister household of Johannes
Koppies (identification as Jacoba's father is itself only Probable) and the
Hoorn huwelijk 19 Sep 1884 Petrus Augustinus Florijn × Jacoba Johanna Koppies
act + bijlagen, which should name Jacoba's parents, ages and birthplaces and
confirm or kill this couple.
NL · **Onbekend** Geertruida Rijkenberg en Johannes Koppies (1822), vermoedelijke
ouders van Jacoba Johanna Koppies, zijn ongedateerd en ongeplaatst; de Hoornse
huwelijksakte van 19-9-1884 moet hen bevestigen.
EN · **Unknown** Geertruida Rijkenberg and Johannes Koppies (1822), presumed
parents of Jacoba Johanna Koppies, are undated and unplaced; the Hoorn
marriage act of 19 Sep 1884 must confirm them.

### 3.4 Augusta Herreur's father (NN) + deaths of Augusta and Jacobus Cornelis de Jong — de Jong, gen 4
**Father Unknown; both deaths Unknown.** Exact-name searches
("Augusta Maria Allegonda Herreur" Amsterdam 1864; "Jacobus Cornelis de Jong"
Leiden 1862 × Herreur) return no person-level hit — scoped negative.
Breakers: Amsterdam geboorteakte 26 Jan 1864 (father field, informant,
address — Stadsarchief Amsterdam indexen; tafels geboorten 1863–1872 G–K
image 1462/1928 per Genver, https://genver.nl/files/ndx4all.php-id-0363a.html);
Leiden huwelijk 31 Aug 1887 act + bijlagen (Augusta's stated parents/age/
birthplace, father's status); Amsterdam/Leiden bevolking + overlijden indexes
for both deaths (Jacobus shoemaker Leiden→Amsterdam, children 1889 Leiden?,
1897 Leiden, 1900 — death after 1900, place unknown).
NL · **Onbekend** Augusta Herreur (Amsterdam 26-1-1864), dochter van
Hillegonda Herruer, heeft een onbekende vader; haar overlijden en dat van
Jacobus Cornelis de Jong (Leiden 1862) zijn eveneens onbekend.
EN · **Unknown** Augusta Herreur (Amsterdam 26 Jan 1864), daughter of
Hillegonda Herruer, has an unknown father; her death and that of Jacobus
Cornelis de Jong (Leiden 1862) are likewise unknown.

### 3.5 Dorothea Heiligers' father (NN) — de Jong, gen 4
**Father Unknown; mother Probable** Anna Maria Heiligers (Haarlem 8 Oct 1821).
Web search adds only the known marriage (Cornelis Noordholland × Dorothea,
Haarlem 19 Aug 1874, compiled with witnesses partly transcribed,
https://www.genealogieonline.nl/en/van-t-schip-stamboom/I23430.php) and
do-not-merge noise (a Dorothea Heiligers m. Frederik Timmer, child b. Heemstede
1856 — different woman; Rotterdam Heiligers cluster). Breakers: Haarlem
geboorteakte 27 Jul 1849 (father field/informant/address) and huwelijk
19 Aug 1874 act + bijlagen (stated parents, father's status, Anna Maria's
consent/death extract if any) — NHA Haarlem BS, form search.
NL · **Onbekend/Waarschijnlijk** Dorothea Heiligers (Haarlem 27-7-1849 –
Amsterdam 20-11-1923) was vermoedelijk een dochter van Anna Maria Heiligers;
haar vader is onbekend.
EN · **Unknown/Probable** Dorothea Heiligers (Haarlem 27 Jul 1849 – Amsterdam
20 Nov 1923) was probably a daughter of Anna Maria Heiligers; her father is
unknown.

### 3.6 Veronica Rusting (1893) birth/death + Teunis Rusting (1856) — Florijn, gen 3/4
**Veronica: exact birth, birthPlace, death all Unknown; twinship Probable
only.** New exact refs for the presumed twin: Gerardus Antonius Rusting,
b. Medemblik 17 Feb 1893 (NHA Medemblik 1893 akte 9), d. Medemblik 27 May 1893
(akte 42), son of Teunis Rusting × Aafje Koppes (Van Rijn, sourced).
https://www.genealogieonline.nl/en/stamboom-van-rijn/I164950.php
If Veronica was his twin, akte 9 names both children — reading that one act
settles twinship, exact birth date and birthplace at once; if she is not on
it, she was born elsewhere/elsewhen in 1893 and the Medemblik assumption
dies. Her death remains a CBG-persoonskaart / Hoorn gezinskaart (WFA inv.65,
privacy-withheld) question. **Warning, new:** a Teunis Rusting m. Elisabeth
Bakker (b. Enkhuizen 25 Dec 1849) at Andijk 27 Apr 1876 (two compiled trees,
one sourced) — chronologically possible for Teunis b.1856, but Elisabeth is
said to die 1890 while Teunis m. Aafje Koppes 4 Apr 1883 Spanbroek with
children from 1887; either two Teunis Rustings, a divorce, or a wrong death
year. **Do not merge** until the Andijk 1876 act (age, birthplace, parents)
is read. https://www.genealogieonline.nl/en/genealogie-mantel/I1457.php
NL · **Onbekend/Waarschijnlijk** Veronica Catharina Rusting (1893) was
vermoedelijk een tweelingzus van Gerardus Antonius (Medemblik 17-2-1893,
akte 9 – 27-5-1893, akte 42); geboorteakte 9 beslist. Haar overlijden is
onbekend.
EN · **Unknown/Probable** Veronica Catharina Rusting (1893) was probably a
twin of Gerardus Antonius (Medemblik 17 Feb 1893, act 9 – 27 May 1893,
act 42); birth act 9 decides. Her death is unknown.

### 3.7 Petrus Augustinus Florijn (1855 Ossenisse) + Jacoba Johanna Koppies (c.1864 Hoorn) deaths — Florijn, gen 4
**Both deaths Unknown; Jacoba's exact birth Unknown.** Exact-name web
searches return no person-level hit for either (only collection-level
FamilySearch/OpenArchieven pages) — scoped negative, and itself informative:
neither death is in the compiled web. Breakers: Hoorn overlijden index
(NHA/WieWasWie, deaths to 1970 public) for both names 1898–1950; Hoorn
bevolking/gezinskaarten; Jacoba via the 19 Sep 1884 huwelijk act (age →
birth year, parents — see §3.3). Petrus was a polder worker turned Hoorn
warehouse servant, last child Elisabeth Jacoba b. 23 Oct 1898 — search window
1898–1945, Hoorn first, then Oude Niedorp/Amsterdam (son Bernardus d.
Amsterdam 1953).
NL · **Onbekend** Petrus Augustinus Florijn (Ossenisse 12-2-1855) en Jacoba
Johanna Koppies (Hoorn c.1864), gehuwd te Hoorn 19-9-1884, hebben onbekende
overlijdensdata.
EN · **Unknown** Petrus Augustinus Florijn (Ossenisse 12 Feb 1855) and Jacoba
Johanna Koppies (Hoorn c.1864), married at Hoorn 19 Sep 1884, have unknown
death dates.

### 3.8 Roelof Ruijs × Johanna de Laat (c.1800) — Jansen, gen 6
**Unknown origins, both.** Exact-name search: no person-level hit (scoped
negative); Heesch Ruijs cluster remains Possible kin only, unattached.
Breaker unchanged and single-act: BHIC Escharen huwelijk 10 May 1864
Francis Ruijs × Petronella Hermans (names Francis's parents, ages,
birthplaces, residence, living/dead) + Francis's Escharen death act
22 May 1868 (index names Roelof as father) + Escharen huwelijk 1 Aug 1842
Willem Hermans × Anne Maria van der Linden for the other side (round 4b #1).
NL · **Onbekend** Roelof Ruijs en Johanna de Laat (c.1800), ouders van Francis
Ruijs, zijn van onbekende herkomst; de Escharense huwelijksakte van 10-5-1864
is de sleutel.
EN · **Unknown** Roelof Ruijs and Johanna de Laat (c.1800), parents of Francis
Ruijs, are of unknown origin; the Escharen marriage act of 10 May 1864 is
the key.

### 3.9 Anne Marie de Vijlder (1797–1852) — Florijn, gen 6 — **BROKEN, Probable**
Compiled Geneanet tree (dewaalj, "Zeeuwse families") gives a complete,
internally consistent placement matching every tree fact (m.1 Anthonij
Talboom 1822, 5 children incl. Elisabeth 1823; m.2 Jacobus de Bakker 1836):
**Anne Marie de Vijlder, b. Hontenisse 29 Nov 1797, d. Hontenisse 28 Jan 1852,
daughter of Cornelis de Vijlder (1742–1807) × Agneta Gillion (1760–1833)**
(m. 1783; his third marriage, after Anna Catharina Moens 1762 and Elisabeth
Vermorken 1780; Agneta remarried Servaas Pauwels 1814). Sibling set of ten
1786–c.1800 (Benjamin, Maria Anna, Anna Catharina, Elisabeth, Cornelia,
Petronella, Anne Marie, Apolonia, Judoca Josina, Anthonius) — Maria Anna
(1788–1857) × Jan Francies de Maagt is the line the page hangs from, which
explains the detail. Candidate grandparents, same source, **Possible only**:
Cornelis de Vijlder (1710–1773) × Judoca van de Velde (1707–1775), and
Wilhelmus Gillion × Joanna de Bruijn.
https://gw.geneanet.org/dewaalj?lang=en&n=de+vijlder&p=anne+marie
Confidence **Probable** for parents + exact dates/places (single compiled
source, no act refs shown, but exact dates, full sibling set, and both
marriages matching the tree). Merge-ready as Probable parents with note;
grandparents note-only. Primary breakers to confirm: Hontenisse geboorten
1796–1800 (FamilySearch film 6580687; BS geboorteakten from 1796,
https://genver.nl/nederland/zeeland/hontenisse/) for 29 Nov 1797;
huwelijk 27 Apr 1822 + bijlagen (film 6580724, round 4d) naming her parents;
overlijden Hontenisse 28 Jan 1852 act.
NL · **Waarschijnlijk** Anne Marie de Vijlder (Hontenisse 29-11-1797 –
Hontenisse 28-1-1852), vrouw van Anthonij Talboom en later Jacobus de Bakker,
was een dochter van Cornelis de Vijlder (1742–1807) en Agneta Gillion
(1760–1833).
EN · **Probable** Anne Marie de Vijlder (Hontenisse 29 Nov 1797 – Hontenisse
28 Jan 1852), wife of Anthonij Talboom and later Jacobus de Bakker, was a
daughter of Cornelis de Vijlder (1742–1807) and Agneta Gillion (1760–1833).

### 3.10 Wilhelmina Wageman (c.1784 Haarlem) × Jan Heiligers (d.1832) — de Jong, gen 6
**Parents Unknown, both; Jan's Martinus × Kruijt parentage Possible
(note-only).** New primary-index hit: Haarlem volkstelling 1839 registers
**Wilhelmina Wageman, born in Haarlem, and Daatje Heiligers, born in Haarlem,
at Jansstraat 40, Haarlem** (NHA, Gemeentebestuur Haarlem, archive 2295,
inv. 2639, Volkstellingsregister 1839; permalink
https://hdl.handle.net/21.12102/4592616A82664D42AF8DDB18089999B8 via
https://www.openarchieven.nl/nha:4592616A-8266-4D42-AF8D-DB18089999B8).
Co-residence of widow Wilhelmina with a Heiligers daughter seven years after
Jan's death (22 Mar 1832, age 56) corroborates the household; the index
snippet gives no ages — the scan (inv.2639, Jansstraat 40) should give ages
→ birth years for both, and Daatje's identity (Anna Maria b.1821 would be 18;
"Daatje" may be a younger sister — do not assume). Breakers: that scan;
Haarlem DTB dopen c.1770–1805 both Martinus households; Jan × Wilhelmina
marriage; Haarlem overlijden Wilhelmina after 1839.
NL · **Onbekend** Wilhelmina Wageman (Haarlem c.1784), weduwe van Jan
Heiligers (overleden Haarlem 22-3-1832), woonde in 1839 met Daatje Heiligers
op Jansstraat 40 te Haarlem; haar ouders zijn onbekend.
EN · **Unknown** Wilhelmina Wageman (Haarlem c.1784), widow of Jan Heiligers
(died Haarlem 22 Mar 1832), lived in 1839 with Daatje Heiligers at
Jansstraat 40, Haarlem; her parents are unknown.

### 3.11 Frans Rusting (1783 Medemblik) + Cornelia van Asch's parents — Florijn, gen 6/7
**Frans's parents Unknown; death 11 Jan or 7 Mar 1859 Medemblik unresolved.**
Web re-confirms only the known household (WFA Bevolkingsregister Medemblik 4,
1850–1860, archive 1701-15 inv.4: Frans b.1783, Annetje b.1785, Rijk b.1825,
Maria b.1809, all Medemblik;
https://www.openarchieven.nl/wfa:706e928e-e0f9-dad0-fc77-033f4b71d178) and the
Genver Medemblik routes (BS overlijden 1812/1868 + 1883/1950, RK dopen
1664–1811 M994-71B, NH dopen 1750–1805 M994-4NN;
https://genver.nl/nederland/noord-holland/medemblik/). Audit flag:
**Cornelia van Asch's parents Rijk Stoffels van Asch × Maartje van Pomeren
are still note-only** (Van Geelen Smit compiled page, same source as round 4 —
not independent corroboration:
https://www.genealogieonline.nl/en/stamboom-van-geelen-smit/I1784.php);
by the round-4 policy (link Probable, note Possible) they stay unlinked
until her Medemblik doop 20 Apr 1763 or overlijden 21 Oct 1829 act is read.
Breakers: Medemblik film 6585277 (Frans 1859 ×2, Annetje 1864), Frans doop
c.1783 + huwelijk 15 Jun 1805 witnesses/origin.
NL · **Onbekend** Frans Rusting (Medemblik 1783, overleden vermoedelijk
Medemblik 1859) heeft onbekende ouders; zijn vrouw Annetje Kalff was
vermoedelijk een dochter van Poulus Kalff en Cornelia van Asch.
EN · **Unknown** Frans Rusting (Medemblik 1783, died probably Medemblik 1859)
has unknown parents; his wife Annetje Kalff was probably a daughter of
Poulus Kalff and Cornelia van Asch.

### 3.12 Pieter Koppies (c.1773/74 – Hoorn 24 Oct 1847) — Florijn, gen 6
**Parents Unknown (death act names them, scan unread); birthPlace Unknown.**
Exact-name web search: no person-level hit (scoped negative). Koppies ≠
Koppes stands. Breaker is one act: Hoorn overlijdensakte 24 Oct 1847
(NHA 358.59 Hoorn overlijden; WieWasWie index → scan), which per round 3
names his parents and should give age/birthplace/spouse Elisabeth Theodoor's
status. His wife Elisabeth Theodoor is herself an undated gen-6 brick wall —
the same act plus Hoorn bevolking may date her.
NL · **Onbekend** Pieter Koppies (c.1773/74 – Hoorn 24-10-1847), man van
Elisabeth Theodoor, heeft onbekende ouders; zijn overlijdensakte noemt ze.
EN · **Unknown** Pieter Koppies (c.1773/74 – Hoorn 24 Oct 1847), husband of
Elisabeth Theodoor, has unknown parents; his death act names them.

### 3.13 Cornelis Dirkse Noordholland × Jacoba van der Wanssem — de Jong, gen 6
**Parents Unknown, both; all dates/places Unknown.** Exact-name web search:
no person-level hit under Wanssem/Wans variants (scoped negative, consistent
with round 4). "Dirkse" → father Dirk is patronymic inference only. Breakers
unchanged: Noorden RK doopboek NA 3.04.16.095 inv.31.II (Klaas bapt.
29 Dec 1802 claimed), Nieuwkoop RK 8.II/9 sibling baptisms, Cornelis × Jacoba
marriage (gerecht trouw 15.III/15.IV), BS deaths for both (round 4a #5).
NL · **Onbekend** Cornelis Dirkse Noordholland en Jacoba van der Wanssem,
ouders van Klaas (1802), zijn ongedateerd en van onbekende herkomst.
EN · **Unknown** Cornelis Dirkse Noordholland and Jacoba van der Wanssem,
parents of Klaas (1802), are undated and of unknown origin.

### 3.14 Elisabeth Peeters (1803–1864 Tiel), father NN — Jansen, gen 6
**Father Unknown; mother Hendrika Peeters; birth 6 Jun 1803 (register says
1802 — conflict stands), d. Tiel 6 Jun 1864 akte 114.** Web search finds no
person-level hit; useful route only: Tiel RK trouwboek 1788–1837 is
transcribed/indexed online (HGWBB BETU0057.TB, St. Dominicusparochie;
https://www.ngv-afdelingen.nl/bet/wp-content/uploads/2023/01/57-RK-Trouwboek-Tiel-1788-1837.pdf)
— it contains Peeters marriages (Joannes Peeterss × Henderijn Knist 4 May
1788; Petrus Peeters × Maria Blom, widow of Gerrit van Ham, 4 Jul 1803;
Joannes Peeters × Henrica Lebbers 12 May 1801) but no Hendrika Peeters
marriage in the snippets; full-text search of that PDF for "Hendrika/Henderijn
Peeters" c.1800–1803 is a free, immediate test of whether Elisabeth was
legitimate and who the father was. Also: Tiel doopboek c.1803 Elisabeth
(godparents), overlijden akte 114/1864 scan (stated parents/birthplace),
Tiel bevolking 1830–40 Heijster sheet (round 4b #4).
NL · **Onbekend** Elisabeth Peeters (6-6-1803 – Tiel 6-6-1864, akte 114),
dochter van Hendrika Peeters, heeft een onbekende vader.
EN · **Unknown** Elisabeth Peeters (6 Jun 1803 – Tiel 6 Jun 1864, act 114),
daughter of Hendrika Peeters, has an unknown father.

### 3.15 Catharina Kramp (Leiden 19 Jan 1805), father NN — de Jong, gen 6
**Father Unknown; mother Catharina Kramp sr (1771–1849); leads Jan Bettes /
Willem Hubertus Possible-weak, note-only.** Web re-confirms the compiled
household (Pieter Heruer × Catharina Kramp (Hubertus), children incl.
Johannes b. Leiden 28 Apr 1845 d. Leiden 6 Oct 1925;
https://www.genealogieonline.nl/parenteel-hemerik/I35413.php) and the two
NGV Rijnland articles that own this problem (nr.78 Jan 2022, Catharina Kramp
1771–1849 + Hillegonda van Haarlem 1764–1834; nr.82 Jun 2023 pp.34–35
"Nogmaals Catharina Kramp en Pieter Herour":
https://www.ngv-afdelingen.nl/ryn/wp-content/uploads/2023/06/Medblad-NGV-Rijnland-82-2023-juni.pdf).
Also visible: Catharina Kramp sr m. Roelof/Rudolph Dreef at Leiden
10 Nov 1810 (ondertrouw 25 Oct 1810), children Henricus 1811, Pieter 1814 —
i.e. Catharina jr (1805) predates that marriage, consistent with father NN in
her 1828 marriage index. Breakers: NGV Rijnland nr.80/81 continuation + full
read nr.82 pp.34–35 (round 4a #3) before any site use; ELO Leiden doop
19 Jan 1805 (father/godparents), Catharina sr overlijden 1849 act, Hendrik
Zwaan death date (paternity window test, round 4a #2).
NL · **Onbekend** Catharina Kramp (Leiden 19-1-1805), dochter van Catharina
Kramp sr (1771–1849) en vrouw van Pieter Heruer, heeft een onbekende vader.
EN · **Unknown** Catharina Kramp (Leiden 19 Jan 1805), daughter of Catharina
Kramp sr (1771–1849) and wife of Pieter Heruer, has an unknown father.

## 4. Ranked remaining breakers — final

Free / indexed / form-database first (browser-capable agent), in expected
yield order. Items 1–3 are data repairs requiring no research.

1. **Fix the Jansen disconnect**: `robbert-dijkgraaf.mother =
   regina-cornelia-maria-jansen`; `regina-…-jansen.spouse =
   jacob-jaap-dijkgraaf-1930`. Without this every ancestor computation,
   chart and completeness stat silently drops 47 ancestors.
2. **Merge §3.9 Anne Marie de Vijlder** Probable parents Cornelis de Vijlder
   (1742–1807) × Agneta Gillion (1760–1833), exact dates Hontenisse
   29 Nov 1797 – 28 Jan 1852; grandparents note-only Possible.
3. **Merge-or-note audit leftovers**: Cornelia van Asch's parents stay
   note-only (Possible, single compiled source) until a Medemblik act is
   read; same policy check for Tannetje Menheer and Jan Heiligers notes.
4. **Hontenisse huwelijk 27 Apr 1822 + bijlagen** Talboom × de Vijlder
   (film 6580724) — now doubly valuable: confirms Anne Marie's parents (§3.9)
   *and* Anthonij Talboom's identity/parents (Bonifacius vs Jean conflict,
   round 4d). Plus Hontenisse geboorten film 6580687 (29 Nov 1797) and
   overlijden 28 Jan 1852.
5. **Oude-Tonge huwelijksakte 2 May 1845** Koert × Menheer (RHC VPGO
   toegang 1131; NA 3.214.02; afkondigingen 3.214.05; FamilySearch DGS
   6427177 / bijlagen 6581242) — closes the weakest gen-5 pair.
6. **Culemborg geboorteakte 161/1861 + bevolking 1860–70** (RAR 0827)
   Jansen × van Suijlekom; then **Oosterhout huwelijk 27 Jun 1864** Blok ×
   van Suijlekom widow test (§3.1).
7. **BHIC Escharen huwelijken 10 May 1864** (Ruijs × Hermans) **and
   1 Aug 1842** (Hermans × van der Linden) — two gen-6 pairs, one archive.
8. **SAA Indexen ondertrouw** Philippus de Jong × Catharina
   Bees/Beets/Beest/Baes 1790–1805 (inv.640–660), then ELO Leiden /
   Erfgoed Delft same search — biggest de Jong breaker (round 4a #1).
9. **Medemblik film 6585277**: Frans Rusting deaths 11 Jan / 7 Mar 1859,
   Annetje Kalff death 1864; plus Medemblik geboorteakte 9/1893 Veronica/
   Gerardus twin test (§3.6) and Andijk huwelijk 27 Apr 1876 Teunis Rusting
   identity test.
10. **Hoorn cluster, one sitting**: overlijden 24 Oct 1847 Pieter Koppies
    (parents named); huwelijk 19 Sep 1884 Florijn × Koppies + bijlagen
    (Jacoba's parents/age — tests §3.3); overlijden index Petrus Augustinus
    Florijn + Jacoba Koppies 1898–1950 (§3.7); WFA gezinskaart inv.65
    (redacted request) for Veronica/children.
11. **Haarlem cluster**: volkstelling 1839 inv.2639 Jansstraat 40 scan
    (Wilhelmina Wageman + Daatje ages, §3.10); geboorteakte 27 Jul 1849 +
    huwelijk 19 Aug 1874 bijlagen Dorothea Heiligers (§3.5); Heiligers DTB
    dopen c.1770–1805 both Martinus households.
12. **Amsterdam/Leiden de Jong deaths**: Amsterdam geboorteakte 26 Jan 1864
    Augusta (father field), Leiden huwelijk 31 Aug 1887 bijlagen, bevolking/
    overlijden indexes for Augusta + Jacobus Cornelis (§3.4).
13. **Tiel free test first**: full-text search RK trouwboek 1788–1837 PDF
    for Hendrika Peeters (§3.14); then Tiel doop c.1803, overlijden akte
    114/1864, bevolking 1830–40 Heijster sheet; Echteld bijlagen 1829
    Bek × van Ham (FamilySearch 1949343).
14. **Leiden ELO Personen DTB batch** (round 4a #2): de Vrind dopen
    1708–1726, Clavan × Aalbertse ondertrouw c.1765–69, Aardrijk × Smit
    c.1750–63, Friolet ondertrouw origin wording, Catharina Kramp sr
    overlijden 1849 + NGV nr.80/81/82 full read (§3.15).
15. **Noorden/Nieuwkoop/Kudelstaart DTB** (NA 3.04.16.095 31.II; Nieuwkoop
    RK 8.II/9; NA 3.04.18.01/.02): Klaas Noordholland doop 1802, Cornelis ×
    Jacoba marriage (§3.13), Cornelis van Leeuwen doop c.1772, Thomas ×
    Bitter ondertrouw, Aaltje Blom death 1849–57.
16. **Zeeuwen Gezocht form searches** (round 4d #1): Talboom, Schelfhout,
    Seij, Ceuleneer, de Bruijn/Gordeijn, de Vijlder/Gillion (confirm §3.9);
    Zeeuws toegang 995 HON-3/HON-5/HON-8F; Hulst DTBL 31–36.
17. **Voorne-Putten DTB batch** (round 4c #2–9): Geervliet, Klaaswaal
    (NA 3.04.16.064), Spijkenisse (3.04.17.103), Nieuwenhoorn/Rockanje/
    Oudenhoorn, Poortugaal (3.04.16.115), Vierpolders, Mijnsheerenland
    (3.04.17.065), Schipluiden (3.04.16.129) — gen 8–10 Probable-pair
    upgrades; lowest yield per hour, do last.

Permission-gated / paid last (explicit approval only, nothing contacted or
ordered): CBG persoonskaarten (Veronica Rusting, Henricus/Bep Jansen,
Florijn children — note seven persoonskaart searches already paid 25 Dec,
order 169127, retrieve from Mijn CBG first); WFA reading-room unredacted
gezinskaart; contacting compilation authors (dewaalj, Van Geelen Smit,
Doekefkes Oosterhout reconstruction, Van Rijn) for underlying sources;
Liège/Verviers Friolet registers (BE-A0523.9999/998).

## 5. Negative scope

Exact-name web searches this round returned no person-level hit for:
Johannes Jansen × Maria van Suijlekom (Culemborg), Willem Koert × Tannetje
Menheer, Geertruida Rijkenberg, Johannes Koppies × Geertruida, Augusta
Herreur, Jacobus Cornelis de Jong (1862) × Herreur, Veronica Catharina
Rusting, Petrus Augustinus Florijn, Jacoba Johanna Koppies, Roelof Ruijs ×
Johanna de Laat, Pieter Koppies (Hoorn 1847), Cornelis Dirkse Noordholland ×
Jacoba van der Wanssem, Elisabeth Peeters (Tiel). These negatives cover the
indexed open web (compiled trees, archive inventory pages, OpenArchieven
permalinks surfaced by search engines) only. They do not cover
WieWasWie/OpenArchieven/Zeeuwen Gezocht/BHIC/RAR/WFA/ELO/SAA form searches,
FamilySearch image browse by film, or unindexed scans — which is precisely
where §4 items 4–17 point.
