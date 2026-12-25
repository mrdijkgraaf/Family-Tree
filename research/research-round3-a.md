# Research round 3A — de Jong gaps — 26 Dec 2026

Read first: `github-research/*.md` (esp. `new-gaps-dejong.md`, `Research.md`),
`research-round2-*.md`, `main-merged/data-dejong.json` (130 persons).
No repeats of settled facts except where a new source changes confidence.
Web search/open only; no scan inspected this round, so nothing new is
**Confirmed**. **Probable** = archive-index / converging evidence;
**Possible** = hypothesis / compiled lead; **Unknown** = not found.
Compiled trees (GenealogieOnline, Wijers, Friolet/de Vrind reconstructions)
are leads, never proof per link. No contact, orders or publishing.

## Verdicts at a glance

1. **Philippus de Jong × Catharina Bees: still unextended, but the search
   space is now exact.** Open Archieven API `Catharina Bees` = 13 hits
   total; only 3 are ours (Amsterdam baptism 1801, Leiden marriage 1823,
   Leiden death 1842 as mother). The other 10 are enumerated below — none
   is a Delft/Leiden/Amsterdam ondertrouw. One new Possible lead:
   Catharina Bees, notarial registration Alkmaar 16 Apr 1814 (unopened,
   403). Exact ondertrouw volumes to browse are now pinned for all three
   cities (§1).
2. **Henrica Figelet year flips back toward 1801.** The Leiden DTB index
   itself gives baptism **26 Mar 1801**, RK Bakkersteeg, ELO 1004 inv.294,
   witnesses Franciscus Hermanus Figelet + Catharina Figelet, researcher
   note "Friolet". That is a primary-register index, outweighing the
   compiled 1802 — but it collides with brother Hermanus bapt. 8 May 1801
   in the reconstruction, and with the 1823 marriage act's 1802. Keep both
   dates, label 1801 Probable (index), do not silently keep 1802.
3. **Bartholomeus Figelet death act pinpointed, not yet read:** Leiderdorp
   BS overlijden 1846 akte 7, d. 22 Feb 1846 04:30, registered 23 Feb,
   age 71, parents Bartholomeus Figelet × Geertrui Dingjan (compiled
   transcription of the act). Wife Johanna Maria van der Laar was
   probably still living in 1817 (son Bartholomeus b. Leiden 18 Feb 1817,
   m. Johanna Breedenveld 30 Jun 1842) — Possible, unsourced.
4. **De Vrind: a prior caution was wrong, and Maria Klaassen is dated.**
   Maria de Vriendt bapt. Leiden RK Utrechtse Veer 15 Jun 1802 (ELO 1004
   inv.303) is daughter of Abraham de Vriendt × **Maria Klaasse** — not
   of the first wife Elisabeth Aalbertse (buried 1793). She is Abraham
   (1805)'s full sister, a *dubbelaarster*, m.1 Leonardus Martijn Leiden
   1 Feb 1827, m.2 Franciscus Jacobus Breedeveld 28 Apr 1836, d. Leiden
   Oct 1882 (14 vs 24 Oct conflict). Maria Klaassen herself: bapt. Leiden
   30 Jan 1768, daughter of Elisabeth Andriesse (father unnamed in
   snippet), d. Leiden 11 Feb 1829; Abraham sr buried Leiden 27 Jun 1836;
   seven children named in the compilation. All Probable/Possible per
   link until DTB folios are read.
5. **Clavan chains: primary refs stand, Smit/Sjardijn still unresolved.**
   New exact date: eldest child Jacobus Volkert Clavant bapt. Leiden
   29 Apr 1792. No marriage found for Jacobus sr × Joanna Aelbersse or
   Jan Aardrijk × Maria Smit/Sjardijn in web-indexed sources.
6. **Noordholland baptisms: exact DTB volumes pinned, entries not yet
   found.** Klaas (Noorden, 29 Dec 1802 claimed): Nationaal Archief
   3.04.16.095, Noorden RK doopboek 31.II (1782–1811) first, Gereformeerd
   27 (1794–1812) second; brothers Dirk/Jacobus (Nieuwkoop): RK 8.II
   (1790–1807) and 9 (1807–1812). Elisabeth van Leeuwen (Aalsmeer,
   7 May 1804 claimed): Aalsmeer Oud-Katholiek doopboek inv.10
   (1730–1811, transcribed online) first, then NH Kudelstaart and
   Doopsgezind geboorteboeken. Neither baptism is verified yet.
7. **Zouave births: Cornelis corroborated, Adri act still unlocated.**
   Cornelis b. Uithoorn 1 Aug 1840 also in Breukelen-Nijenrode population
   register 1849–1860 (RHC Vecht en Venen archief 1202 inv.72). Birth
   acts should be NHA 358.124 inv.11840 (1840) and inv.11849 (1849) —
   inventory numbers deduced from the series pattern (11824 = 1824),
   Probable, akte numbers Unknown.
8. **Alida's siblings: spouses fully dated, sisters' own professions
   still Unknown.** Wijers kwartierstaat (rev. Apr 2026) gives spouse
   parentage and Bernardus Roelofs's remarriage (Amsterdam 9 Sep 1952,
   Gerritje Henriet) — new to the site data. No beroep found for Anna
   Maria Helena, Theresia, Dorothea Alida, Elisabeth II or Alida herself
   in indexed sources; do not infer huisvrouw.

---

## 1. Jacobus Filippus de Jong — parents Philippus × Catharina Bees

Site state: `jacobus-filippus-de-jong` birth 1801-08-26, father/mother
null — **both wrong/stale**: baptism was 26 Jul 1801 (SAA 5001 inv.314
p.62, Mozes- en Aäronkerk; marriage act ELO 0516/4814 akte 169 says
26 Aug), parents Philippus de Jong (pot dealer, Delft) × Catharina Bees
(pot dealer, Leiden), both present/consenting 18 Sep 1823.

### New: full Open Archieven census for "Catharina Bees" (13 hits)
API: https://api.openarchieven.nl/1.0/records/search.json?name=Catharina%20Bees&number_show=100
Ours: Amsterdam doop 26 Jul 1801 (saa:24e16aeb…), Leiden huwelijk
18 Sep 1823 (elo:0a2029f6…), Leiden overlijden 10 Dec 1842 as mother
(elo:8c695d55…). Not ours / unproven:
- Anna Catharina Bees, mother of bride, Maastricht huwelijk 10 Jun 1824
  (rhl:f8cd383e…) — Possible kin, no link shown.
- **Catharina Bees, notariële inschrijving Alkmaar 16 Apr 1814**
  (raa:58944bb4-a048-d807-de2d-6262b9e02cdf) — **Possible lead, unopened**
  (page returned 403 to text fetch; do not retry blindly — use
  Regionaal Archief Alkmaar person search / WieWasWie). Alkmaar is on
  the Amsterdam–Leiden pot-trade axis only in the loosest sense; treat
  as a name-match to eliminate, not a candidate to attach.
- Catharina Bees bapt. Leiden 15 Mar 1671 and 7 Nov 1674 (elo:9252114e…,
  elo:07f4ac6e…) — a century early; shows "Bees" existed as a Leiden
  surname form, weakening (not killing) the misreading hypothesis.
- Catharina van Bees bapt. Bergen op Zoom 20 Apr 1782 (wba/bhi
  duplicates) — age fits a mother in 1801 (19), place does not; Possible
  only, do-not-merge without a Delft/Leiden/Amsterdam link.
- Johanna Catharina Elisabet Bees, witness Amsterdam doop 25 Jun 1810
  (saa:2b7d26d8…) — Possible kin in Amsterdam RK milieu; worth one
  lookup of that baptism's parents/sponsors.
- Catharina De Bees (Erembodegem 1849), Maria Catharina de/van Bees
  (Rotterdam 1860, Groningen 1762) — no link.

Exact-name web searches this round ("Philippus de Jong" Catharina
potten Delft/Leiden ondertrouw; "Catharina Bees" Leiden/Delft/Amsterdam)
returned only the already-known Poeldijk Philippus bapt. 1780/1783
(do-not-attach, see prior file) and noise. **Negative scope:** web-indexed
sources + Open Archieven name index. The ondertrouw registers below are
scanned/indexed unevenly; absence online ≠ absence in register.

### Exact ondertrouw volumes to browse (new, Probable refs)
Marriage must predate Jul 1801 if Jacobus was legitimate; search
c.1790–1801, all denominations (son baptised RK Amsterdam; parents'
residences Delft/Leiden in 1823 may postdate the marriage).
- **Leiden** (Erfgoed Leiden, archief 1004, Schepenhuwelijken 1795–1811):
  inv.211 Trouwen Gerecht A, Jun 1795–Jan 1799; **inv.212 Trouwen
  Gerecht B, 1799–1802** (contains May 1801 entries, e.g. folio B-175v).
  Pre-1795: NH ondertrouw + RK station marriage books (Bakkersteeg
  inv.294 covers 1757–1811 trouwboek too).
- **Delft** (Archief Delft, archief 14 DTB): inv.115 RK St-Hippolytus
  (Brabantse Turfmarkt) trouwregister 1796–1812; inv.116 St-Maria en
  Ursula 1671–1811; inv.123–145 ondertrouwregisters alle gezindten
  (incl. 1801–1811 volume); inv.32 Oude Kerk ondertrouw 1792–1801;
  inv.68–89 Nieuwe Kerk ondertrouw to 1811. All scanned + indexed per
  Erfgoed Delft DTB overview — so a name-index search there is a real
  test, unlike Amsterdam BS.
- **Amsterdam** (SAA archief 5001): unified ondertrouwregisters
  **inv.640–660**, 6 Jun 1795–Feb 1811, name-indexed via SAA Indexen.
  A Philippus × Catharina entry there would give ages, birthplaces,
  addresses, witnesses — the single most informative possible hit.
- Leiden huwelijksbijlagen akte 169 (1823) remain the other breaker:
  parental consent / death extracts may state parents' ages/residences.
  Note round-2 finding: court copies for arrondissement Leiden were
  lost in 1945 (NA 3.330.01); municipal bijlagen survival must be
  checked at ELO, not assumed.

**Confidence:** parents' names/occupations/residences 1823 Probable-high
(index of primary acts); their marriage, baptisms, deaths, parentage
**Unknown**; "Bees" spelling Probable (three independent acts agree:
1801 doop, 1823 huwelijk, 1842 overlijden — misreading in all three is
unlikely; variant search Beek/Beets/Beest/Becks still open for *her*
baptism).

NL · **Waarschijnlijk** — Philippus de Jong, pottenkoopman te Delft, en
Catharina Bees, pottenkoopvrouw te Leiden, waren de ouders van Jacobus
Filippus (gedoopt Amsterdam 26 juli 1801); hun huwelijk en herkomst zijn
nog niet gevonden.
EN · **Probable** — Philippus de Jong, pot dealer at Delft, and Catharina
Bees, pot dealer at Leiden, were the parents of Jacobus Filippus
(baptised Amsterdam 26 July 1801); their marriage and origins have not
yet been found.

## 2. Figelet / Friolet — verification

- **Henrica baptism (new primary-index hit):** Henrica Figelet, doop
  **26 Mar 1801** Leiden, RK kerk aan de Bakkersteeg, ELO archief 1004
  inv.294 (doop- en trouwboek 1757–1811), witnesses Franciscus Hermanus
  Figelet + Catharina Figelet, researcher addition "Friolet".
  https://www.openarchieven.nl/elo:bd1d3e37-b719-9f13-7771-725f87ff8762
  Parents are **not shown** in the index excerpt — parentage
  Bartholomeus × Johanna Maria still rests on the 1823 marriage act +
  reconstruction. Witnesses match the reconstruction's paternal uncle
  Franciscus Hermanus (bapt. 1785) and aunt Catharina (bapt. 1782,
  m. Abraham Sinkveijl 1804) — converging, Probable.
  API census `Henrica Figelet` = 3 hits only (this baptism + 1823
  marriage ×2 archives). No 1802 baptism exists in the index.
  **Conflict to preserve:** DTB index 1801 vs marriage act "26 Mar 1802"
  vs reconstruction's Hermanus bapt. 8 May 1801 (impossible as full
  sibling if Henrica is Mar 1801). One of Hermanus's date, Henrica's
  year, or the sibling set is wrong. Breaker: read inv.294 entry +
  Hermanus entry in full (parents named?), and akte 169 stated age.
- **Bartholomeus (1775) death:** Leiderdorp BS overlijden 1846 **akte 7**,
  d. 22 Feb 1846 04:30, registered 23 Feb, age 71, son of Bartholomeus
  Figelet × Geertrui Dingjan, m. Johanna Maria van der Laar 10 Feb 1798
  Leiden (Vlastra transcription of the act,
  https://www.genealogieonline.nl/stamboom-vlastra/I73964.php).
  Probable (index/transcription, scan unread). Act should also give
  occupation, address, spouse living/deceased, informants — pull it
  before adding any beroep to `bartholomeus-figelet`.
  Note: NA dubbelen Leiderdorp overlijden (3.111.04) end 1842; 1846 act
  is municipal/ELO or WieWasWie, not NA.
- **Johanna Maria van der Laar:** no baptism/death index hit this round
  under van der Laar / de Laar with Hendrik × Gertruda Wagemaker.
  Possible youngest child Bartholomeus b. Leiden 18 Feb 1817
  (m. Johanna Breedenveld Leiden 30 Jun 1842; their son Bartholomeus
  Cornelis b. Leiden 26 Jan 1846 akte 119) would make her ~39–40 and
  living in 1817 — **Possible**, unsourced compiled; do not add as
  child yet. If true, her death is after Feb 1817, probably
  Leiden/Leiderdorp.
- Deeper Friolet line to François c.1644 (Verviers/Liège, RK Leiden):
  unchanged, secondary reconstruction, **Possible/Probable per link**,
  no new primary ref found this round. Formulation stays
  "Liège/Verviers origin, Catholic in Leiden", not Walloon-Reformed.

NL · **Waarschijnlijk** — Henrica Figelet werd op 26 maart 1801 in de
Leidse Bakkersteegkerk gedoopt (de trouwakte van 1823 zegt 1802); haar
vader Bartholomeus overleed op 22 februari 1846 te Leiderdorp.
EN · **Probable** — Henrica Figelet was baptised on 26 March 1801 at
Leiden's Bakkersteeg church (her 1823 marriage act says 1802); her
father Bartholomeus died at Leiderdorp on 22 February 1846.

## 3. De Vrind / Clavan — primary refs

### De Vrind
- **Correction:** Maria de Vriendt bapt. 15 Jun 1802, RK Utrechtse Veer,
  ELO 1004 inv.303, parents Abraham de Vriendt × **Maria Klaasse**,
  witness Jacobus Schinkelenberg (DTB index via Slottje transcription,
  https://www.genealogieonline.nl/stamboom-slottje/I39422.php).
  Prior file's "child of Elisabeth Aalbertse — impossible, do not
  attach" was based on a compiled tree's wrong mother; the DTB index
  itself names Maria Klaasse. She **is** Abraham (1805)'s sister.
  Maria: dubbelaarster; m.1 Leonardus Martijn Leiden 1 Feb 1827
  (ELO 0516 inv.4818, akte 15 per one transcription — verify; bride's
  parents Abraham × Maria Klaasse, age 24); m.2 Franciscus Jacobus
  Breedeveld (lakenwever) Leiden 28 Apr 1836; d. Leiden 14 Oct 1882
  (Slottje) vs 24 Oct 1882 (Huis Biesenburg) — conflict, Probable Oct
  1882 age 80.
- **Maria Klaassen dated (compiled, Possible/Probable):** bapt. Leiden
  30 Jan 1768, daughter of Elisabeth Andriesse (father not in snippet —
  possibly illegitimate or index-truncated; do not invent), d. Leiden
  11 Feb 1829. Abraham sr (bapt. 14 Sep 1769) buried Leiden 27 Jun 1836.
  Seven children in compilation: Johannes, Petrus, Jacobus, Maria
  (1802), Machiel, Johanna Elisabeth, Abraham (1805). Source:
  Genealogie De Vrind (Wassenaar, 6 Aug 2025)
  https://www.genealogieonline.nl/genealogie-de-vrind/afstammelingen/I152/index.php?pdf=1
- Abraham (1805) baptism 17 Jun 1805: still no DTB index excerpt with
  godparents found; inv.303 (Utrechtse Veer 1789–1811) remains the
  volume, entry to read. His marriage akte 234 (Leiden 10 Dec 1829,
  opperman × spinster) full text still unretrieved.
- Louis c.1680 × Sara du Flo chain: unchanged, compiled, no DTB folio
  per link; Abraham bapt. 6 Oct 1710 (compilation now consistently
  October, not July) × Joanna Crommerij bapt. 31 Dec 1711, ondertrouw
  29 Sep 1731 — that ondertrouw date is a checkable anchor (ELO
  schepen/NH ondertrouw 1731).

### Clavan
- Elisabeth bapt. 29 Apr 1805 RK St-Jorissteeg ELO 1004 inv.297,
  spinster, m. Abraham de Vrind 10 Dec 1829 akte 234, d. Leiden
  17 May 1864 akte 532 — Probable (index/WikiTree citing registers).
- Parents Jacobus Clavant (bapt. 18 Jan 1769 RK Kuipersteeg inv.300,
  parents Jacobus Clavant × Joanna Aelbersse, godparents Volkert
  Clavant + Margareta Bedijn; vachtenblotersknecht 1791, schrobbelaar,
  d. Leiden 2 Jan 1834 ELO 0516/4955 akte 6) × Jannetje Aardrijk
  (bapt. 23 Apr 1766 RK St-Jorissteeg inv.296; d. Leiden 8 Nov 1832
  ELO 0516/4953 akte 1248), m. Leiden 25 Jun 1791 (Schepen inv.210
  f.O-124 + RK St-Jorissteeg inv.295 f.515). Probable (transcribed
  primary refs, scans unread).
- **Smit vs Sjardijn unresolved:** baptism index inv.296 names mother
  Maria Smit (father Joannes Aartrijk); death-act-derived name is Maria
  Sjardijn (father Jan). Both could be one woman (Smit = generic,
  Sjardijn = family name) or a clerical substitution. Breakers: inv.296
  scan, 1832 akte 1248 scan, sibling Maria Aardrijk's baptism/marriage.
  Do not extend either name.
- New exact sibling date: Jacobus Volkert Clavant bapt. Leiden
  29 Apr 1792 (Van Rijn compilation). Other children Joannes 1795,
  Lucas 1802–1877, Wilhelmus d.1857, Elisabeth 1805 — compiled.
- No marriage found (web-indexed) for Jacobus sr × Joanna Aelbersse or
  Jan/Joannes Aardrijk × Maria; Leiden ondertrouw c.1760–1769
  (Aardrijk) and c.1760–1769 (Clavant) in inv.210 predecessors / RK
  station books are the route. Randa compilation shows an earlier
  Jacobus Clavant (bapt. 6 Mar 1693, son of Jacobus Jacobs Clavant
  (Lavant) × Barbara Matthijs) — Possible deep anchor, unconnected.

NL · **Waarschijnlijk** — Abraham de Vrind (gedoopt Leiden 1805) en zijn
zus Maria (gedoopt 1802, dubbelaarster) waren kinderen van Abraham de
Vriend en Maria Klaassen (1768–1829); Elisabeth Clavant was een dochter
van Jacobus Clavant en Jannetje Aardrijk.
EN · **Probable** — Abraham de Vrind (baptised Leiden 1805) and his
sister Maria (baptised 1802, a yarn-doubler) were children of Abraham
de Vriend and Maria Klaassen (1768–1829); Elisabeth Clavant was a
daughter of Jacobus Clavant and Jannetje Aardrijk.

## 4. Noordholland — Klaas / Elisabeth baptisms; Zouave births

### Klaas (claimed bapt. Noorden 29 Dec 1802)
Not verified. Exact volumes (Nationaal Archief, kopieën DTB Nieuwkoop,
toegang **3.04.16.095**):
- Noorden RK doopboeken **31.II, 1782–1811** — first choice (family RK
  in Uithoorn/Amsterdam; Zouave sons).
- Noorden Gereformeerd doopboek **27, 1794–3 Feb 1812** — second.
- Brothers Dirk (Nieuwkoop c.1800/01) + Jacobus (Nieuwkoop c.1808/09):
  Nieuwkoop RK doopboeken **8.II (1790–15 Nov 1807)** and **9
  (4 Dec 1807–1812)**; Gereformeerd 1.IV/2 and Remonstrants 4.IV as
  fallbacks. Parents' marriage c.1795–1801: Nieuwkoop/Noorden gerecht
  trouwboeken **15.IV (1800–1803) / 15.III (1794–1799)**.
Search variants: Klaas/Nicolaas/Nicolaus, Noordholland/Noord-Holland/
Noordhollands, parents Cornelis Dirkse × Jacoba/Joanna Jacoba/Anna van
der Wans/Wanssem/Wansem. A baptism entry naming both parents + witnesses
would also settle the one-woman-vs-remarriage question for the mother
if Dirk/Klaas/Jacobus entries are compared.

### Elisabeth van Leeuwen (claimed bapt. Aalsmeer 7 May 1804)
Not verified. Family at Kalslagen/Kudelstaart; Aalsmeer then had NH,
Doopsgezind and Oud-Katholiek congregations (RK parish Kudelstaart is
later). Exact volumes:
- Aalsmeer Oud-Katholiek doopboek **inv.10, 1730–1811** (incl. deceased
  dopelingen) — transcribed from microfilm at
  https://brouwertree.com/trans/aals.html (searchable text; a
  van Leeuwen/Blom absence there is a scoped negative for OK only).
- NH Kudelstaart dopen 1691–1811 (FamilySearch films M994-4FR/4F5);
  NH Aalsmeer doopboek inv.1, 1701–1811.
- Doopsgezind geboorteboeken: Oude Friese Vermaning inv.4 (1726–1811),
  Nieuwe Friese Vermaning inv.5 (1731–1811), Verenigde Waterlandse en
  Vlaamse gemeente inv.7*/8 (1737–1826 / 1747–1811) — adult baptism
  makes a 1804 infant entry a *geboorte* entry if Mennonite; family
  later RK makes this least likely, but Kalslagen geography keeps it open.
Variants: Elisabeth/Elisabetha/Lijsbet/Lijsbeth, parents Cornelis van
Leeuwen × Aaltje Blom. Siblings Adrianus (Kudelstaart 13 Nov 1808),
Pieter (c.1812/13), Cornelis jr (Uithoorn c.1816/17) baptisms/births
are parallel targets; Adrianus 1808 in same Aalsmeer/Kudelstaart books.

### Cornelis (1840) + Adri (1849) Zouave births
- Cornelis b. Uithoorn **1 Aug 1840**: corroborated by Breukelen-
  Nijenrode bevolkingsregister 1849–1860, RHC Vecht en Venen archief
  **1202 inv.72** (Smaling/Verburg household — placement still
  unexplained) https://www.openarchieven.nl/vev:1780D927-0447-4934-8853-84C921560680
  plus Zouavenmuseum register + marriage/death ages. Probable-high.
- Adri b. Uithoorn **15 Aug 1849**: family enlistment sheet (16 Dec 1867,
  tailor, parents Nicolas × Elizabeth van Leeuwen) + Zouavenmuseum
  register. Probable-high. No indexed birth act found this round
  (exact-name web/Open Archieven searches negative — index coverage,
  not absence).
- Birth acts: Noord-Hollands Archief archief **358.124** (BS Uithoorn),
  geboorten inv. pattern 11824 = 1824 ⇒ **inv.11840 (1840)** and
  **inv.11849 (1849)**, Probable deduction; akte numbers, declarant,
  father's beroep/address Unknown until read. Also in FamilySearch
  Noord-Holland civil registration 1739–1951
  https://www.familysearch.org/nl/search/collection/2020117 (live-browser
  task; text fetch cannot search it).

NL · **Waarschijnlijk** — Cornelis (Uithoorn 1 augustus 1840) en Adri
(Uithoorn 15 augustus 1849) Noordholland waren pauselijke zoeaven; de
doop van hun vader Klaas te Noorden en van hun moeder Elisabeth te
Aalsmeer is nog niet in het register teruggevonden.
EN · **Probable** — Cornelis (Uithoorn 1 August 1840) and Adri
(Uithoorn 15 August 1849) Noordholland were Papal Zouaves; their father
Klaas's baptism at Noorden and mother Elisabeth's at Aalsmeer have not
yet been found in the registers.

## 5. Alida Maria Noordholland — siblings, spouses, professions

Sibship of eight (Cornelis × Dorothea) stands. Wijers kwartierstaat
Donkers (rev. Apr 2026, https://www.hjmwijers.nl/Artes/Donkers-JM-kwst.htm)
omits Elisabeth I (1879) and Cornelia Jacoba (c.1887) — already known
omissions, not evidence against them. New/precise spouse detail
(Probable, compiled from acts):
1. **Anna Maria Helena** (Amsterdam 23 Jul 1875 – 26 Dec 1961, Newton
   Cemetery MA), m. Amsterdam 6 Jun 1901 **Martin Boermeester**
   (Amsterdam 23 Nov 1877 – 16 Sep 1971 Newton, sigarenmaker, son of
   Jan Hendrik Boermeester, sigarenmaker, × Janna Kalkhoven). To USA
   before 1923. Her beroep: **Unknown** (Open Archieven census = 2 hits:
   marriage + registration 23 Jul 1875; no beroep indexed).
2. **Theresia Maria Cornelia** (Amsterdam 29 Jun 1877 – Amsterdam
   9 Apr 1951), m. Amsterdam 25 May 1916 **Bernardus Stephanus Roelofs**
   (Utrecht 20 Feb 1889 – Amsterdam 21 Oct 1960 [Wijers typo
   "21.106.1960"], leerling-machinist 1916, son of Albertus Roelofs,
   monteur, × Geertruida van der Stroom). **New:** Bernardus remarried
   Amsterdam 9 Sep 1952 Gerritje Henriet (Nieuwer-Amstel 11 Sep 1894 –
   Amsterdam 18 Jan 1983, widow of Hendrikus Wilhelmus Dankers).
   Her beroep: **Unknown**.
3. **Elisabeth Clasina Adriana I** (Amsterdam 10 Oct 1879, SAA 5009
   inv.736 p.123) — death still **Unknown**; name reuse 1889 only.
   Breaker: Amsterdam deaths 1879–1889 tafels / gezinskaart.
4. **Dorothea Alida** (Amsterdam 3 Mar 1882 – Amsterdam 13 Aug 1981,
   Noorderbegraafplaats), m. Amsterdam 31 Oct 1907 **Johannes Frederik
   Reekers** (Amsterdam 19 Sep 1882 – 20 Apr 1946, werkman 1907 /
   zandvormer). Children incl. Johanna Dorothea (1908, machinestikster),
   Johannes Frederik Theodorus (1910–1986, m. 13 May 1936 Geertruida
   Johanna Adam 1909–1995), Dorothea Elisabeth (1917, m. 14 Jan 1943
   Willem Everdinus van Erp b.1913). Her beroep: **Unknown**.
5. **Cornelis Johannes** (Amsterdam 2 Jun 1884, scheepmaker), m.
   Amsterdam 29 Dec 1909 Maria Johanna Wilhelmina Fiereg (Amsterdam
   2 Sep 1888, dau. Jan Christiaan Fiereg × Anna Wilhelmina Neijman);
   Canada 1923 unverified (unchanged).
6. **Cornelia Jacoba** (Amsterdam 3 Feb 1887 per patient register,
   SAA 5268 inv.2589; civil act in SAA 5009 inv.820 still unpulled),
   m. Winnipeg 13 Mar 1919 Hendrik Janus, farmed Waseca SK (unchanged;
   round 2A).
7. **Elisabeth Clasina Adriana II** (Amsterdam 25 Oct 1889, SAA 5009
   inv.855 p.142 akte 11252, Oostenburgervoorstraat 57 – d. [Zevenhuizen]
   after 1971), m. Amsterdam 15 Nov 1916 **Gerrit Adam Jansma**
   (Amsterdam 21 Jul 1891 – 9 Jun 1964, fourier der infanterie 1916,
   son of Hendrik Jansma × Jacoba Gooijaarts). Her beroep/death:
   **Unknown**.
8. **Alida Maria** (Amsterdam 1 May 1892 – 26 Nov 1974, buried Leeuwen
   Roermond; Wijers "[Geulle] na 1973" is stale — graftombe.nl gives
   exact dates), m. Amsterdam 6 Oct 1926 Jacobus Joseph de Jong
   (Leiden 10 Feb 1897 – Brunssum 13 Apr 1971, behanger). Her beroep:
   **Unknown** (1926 marriage akte + Amsterdam gezinskaart + CBG
   persoonskaart are the breakers; CBG order already placed 25 Dec).

Professions summary: every brother-in-law's beroep is dated (sigarenmaker,
leerling-machinist, werkman/zandvormer, fourier, behanger; Cornelis
Johannes scheepmaker; Hendrik Janus boer). **No sister's own beroep is
documented** in indexed sources — marriage akten (1901/1907/1916/1916/
1926) each state bruid's beroep or "zonder beroep" and are the exact
next pull; do not fill with huisvrouw.

NL · **Waarschijnlijk** — Alida's zussen trouwden een sigarenmaker, een
leerling-machinist, een zandvormer en een fourier; hun eigen beroepen
staan nog niet vast en moeten uit de huwelijksakten komen.
EN · **Probable** — Alida's sisters married a cigar maker, an apprentice
machinist, a sand moulder and an infantry quartermaster; their own
occupations are not yet documented and must come from the marriage acts.

## Negative scope (this round)
Exact-name/variant web searches: Philippus/Catharina Bees ondertrouw
Delft/Leiden/Amsterdam; Bartholomeus/Henrica Figelet; Johanna Maria van
der Laar; Abraham/Maria de Vrind; Jacobus Clavant/Jannetje Aardrijk;
Klaas/Elisabeth baptisms; Cornelis/Adri Uithoorn births; each Alida
sibling + spouse + beroep. Open Archieven API censuses: Catharina Bees
(13), Henrica Figelet (3). One 403 (Alkmaar Bees record) — not retried.
FamilySearch/WieWasWie person search and SAA/ELO/NHA scan browsing need
a live browser; absence in web index ≠ absence in register.

## Site-ready person updates (id → field changes; do not publish unasked)
- `jacobus-filippus-de-jong`: birth `1801-08-26` → `1801-07-26` with
  noteNL/EN "gedoopt/baptised Amsterdam Mozes- en Aäronkerk 26 jul 1801
  (trouwakte: 26 aug); geboortedatum onbekend"; father → new
  `philippus-de-jong-potdealer` (Philippus de Jong, koopman in potten
  te Delft, dates Unknown, confidence probable); mother → new
  `catharina-bees` (Catharina Bees, koopvrouw in potten te Leiden,
  dates Unknown, probable); occ add "metselaar (1842)".
- `hendrika-figelet`: birth `1802-03-26` → `1801-03-26` flagged
  conflict (DTB inv.294 vs trouwakte 1802), birthPlace Leiden
  (Bakkersteegkerk), confidence probable.
- `bartholomeus-figelet`: birth `1775` Leiden (bapt. 8 Mar 1775
  compiled), death `1846-02-22` Leiderdorp, father/mother → new
  Bartholomeus Friolet (1748–1814) × Gertruda Dingjan (bapt. 1747),
  confidence probable; occ stays Unknown pending akte 7.
- `johanna-maria-de-laar`: name → Johanna Maria **van der** Laar,
  birth `1777` Leiden (bapt. 8 Sep 1777 compiled), father/mother →
  Hendrik van der Laar × Gertruda Wagemaker, death Unknown (after
  1817 Possible), confidence possible/probable.
- `abraham-de-vrind-1805`: birth `1805` → `1805-06-17` Leiden
  (doop, Utrechtse Veer inv.303), death `1877-08-09` Leiden, father →
  new `abraham-de-vriend-1769` (bapt. 14 Sep 1769, buried 27 Jun 1836),
  mother → new `maria-klaassen` (bapt. 30 Jan 1768 – 11 Feb 1829).
  Add sister `maria-de-vriendt-1802` (bapt. 15 Jun 1802 – Oct 1882,
  dubbelaarster, spouses Leonardus Martijn / Franciscus Jacobus
  Breedeveld) as collateral, confidence probable.
- `elisabeth-clavan`: birth `1805-04-29` Leiden (doop St-Jorissteeg
  inv.297), death `1864-05-17` Leiden, father → new `jacobus-clavant-1769`
  (bapt. 18 Jan 1769 – 2 Jan 1834, vachtenblotersknecht/schrobbelaar),
  mother → new `jannetje-aardrijk` (bapt. 23 Apr 1766 – 8 Nov 1832;
  her mother Maria Smit/Sjardijn unresolved — note only).
- `klaas-noordholland` / `elisabeth-van-leeuwen`: keep dates but
  confidence note "doop Noorden/Aalsmeer nog niet in register
  teruggevonden / baptism not yet found in register" (NA 3.04.16.095
  31.II; Aalsmeer OK inv.10).
- `cornelis-noordholland-1840` / `adri-noordholland`: no field change;
  add source note NHA 358.124 inv.11840 / inv.11849 (deduced) for
  birth acts.
- `bernardus-roelofs`: note add remarriage 9 Sep 1952 Gerritje Henriet;
  death `1960-10-21` stands. Sisters' `occ` fields stay null/Unknown
  with breaker = marriage akte bruid-beroep (1901/1907/1916/1916/1926).

## Ranked next (free/interactive first)
1. Live browser: SAA Indexen ondertrouw Philippus de Jong × Catharina
   Bees (inv.640–660); Erfgoed Delft person index same names; ELO
   inv.212 (1799–1802) + inv.294 Henrica entry + Hermanus entry.
2. Leiderdorp overlijden 1846 akte 7 full text (Bartholomeus beroep,
   spouse living?); Leiden akte 169 bijlagen survival check at ELO.
3. NA 3.04.16.095 scans: Noorden RK 31.II Dec 1802; Nieuwkoop RK 8.II/9
   Dirk/Jacobus; Aalsmeer OK inv.10 transcription search van
   Leeuwen/Blom 1804/1808.
4. NHA 358.124 inv.11840 + inv.11849 birth acts Cornelis/Adri;
   Amsterdam marriage akten bruid-beroep for five sisters.
5. Alkmaar notarial Catharina Bees 1814 + Amsterdam witness Johanna
   Catharina Elisabet Bees 1810 — eliminate or connect.
