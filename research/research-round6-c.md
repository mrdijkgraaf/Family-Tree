# Research round 6C — 26 Dec 2026
Philippus de Jong × Catharina Bees ondertrouw / Veronica Rusting Medemblik
akte 9/1893 twin test / Dorothea Heiligers Haarlem supplements /
Augusta Herreur SAA 5009 inv.600 + Cornelia Jacoba Noordholland inv.820
eenjarige tafels.

Read first: `merge-audit/output/research/merge-audit-2026-12-26.md`
(1,275 people; Dorothea mother Anna Maria, father unknown preserved),
`research-round2-a.md`, `research-round2-d.md` §5, `research-round3-a.md`
§1, `research-round3-d.md` §3, `research-round4-a.md` §1,
`research-round5-d.md` §§3.4–3.6, `github-research/new-dorothea.md`,
`github-research/Dorothea-Heiligers.md`, `github-research/new-gaps-dejong.md`,
merged `data-dejong.json` / `data-florijn.json` entries.
Web search / text-fetch only; no live browser, no paid source, no contact,
no Open Archieven API call this round (429 rule: not triggered, not tested).
**No original scan was inspected, so nothing new is Confirmed.**
Confidence: Confirmed = original inspected; Probable = archive index /
converging evidence; Possible = hypothesis / compiled lead; Unknown = not
found. Absence in web search ≠ absence in register.

## Verdicts

1. **Philippus × Catharina Bees ondertrouw: still Unknown.** Fresh exact
   searches (couple name; Beets/Beest variants + potten) return only
   archive guides, no couple record. Parents/occupations/residences 1823
   stay **Probable**; marriage, baptisms, deaths, origins **Unknown**.
   The test that matters is interactive and unrun: SAA Indexen ondertrouw
   (Amsterdam, one series Jun 1795–Feb 1811), Erfgoed Delft and Erfgoed
   Leiden person indexes — exact spec §1.
2. **Veronica Rusting twin: still Probable, death Unknown — and the
   round-5 test as worded is too narrow.** Round 5D said "if Veronica was
   his twin, akte 9 names both children". That assumes one act for both;
   round 2D recorded *two* WFA 1709-15 inv.1893g entries, same day/parents,
   with Gerardus akte 9 (compiled) and Veronica's number unread, adjacent
   8/10 expected. Dutch civil birth registration normally gives each child
   its own numbered act, so akte 9 alone may name only Gerardus and prove
   nothing either way. **Correct test: read Medemblik geboorten 1893
   akten 8, 9 and 10 together** (times, declarant, witnesses, any
   "tweeling" wording). New exact route: FamilySearch film **10725236**
   (Medemblik Geboorten 1893–1902), 1893 = images **2/26** (Genver), so
   akten 8–10 sit in the first few images. Death/burial still **Unknown**;
   exact-name web search again nil at person level.
3. **Dorothea Heiligers supplements: still uninspected; image ranges now
   pinned.** Mother Anna Maria Heiligers (Haarlem 8 Oct 1821) **Probable**,
   father **Unknown** (merge-audit state stands). Genver Haarlem index
   gives: geboorten 1849 images **457/689**, index 690/698 (film 10716352,
   698 images — consistent); huwelijken 1874 images **170/335**, index
   336/350 (film 10716409); bijlagen 1874 bijlage 1–210 images 627/1653
   and **bijlage 211–324 images 8/626** (film 10717078) — so bijlage 217
   is near the start of the second segment. NHA 358.46/11849 (birth 1849)
   and 358.46/21874 akte 217 (marriage register, *not* supplements) stand.
   Extra unrun routes from the same index: huwelijksaangiften 1874 images
   364/452 and afkondigingen 1874 images 134/278. Live spec §3.
4. **Augusta Herreur birth act: still unpulled.** SAA 5009 inv.600
   (geboorten 1864 deel 1) remains a **Probable-high sequence deduction**,
   not a citation. SAA's own guide confirms the method: 5009 has **no name
   index**; eenjarige tafel gives aangiftedatum + deel + blad, and the
   date in the tafel is the *declaration* date, not the birth date.
   New route noted in that guide: the Burgerlijke Stand is fully
   text-searchable via **Transkribus** (HTR) — search Herruer/Herreur/
   Heruer/Herour there before browsing. Father **Unknown**, death
   **Unknown**. Leiden 1887 bijlagen route stays closed (lost 1945,
   round 2A).
5. **Cornelia Jacoba Noordholland birth act: still unpulled, window
   tightened from below.** SAA 5009 inv.820 (geboorten 1887 deel 1)
   anchors from HTR transcripties: p.131 = 7 Feb 1887 (akte 1519 ff.),
   p.139–140 = 9 Feb, p.144 = 11 Feb. A 3 Feb birth declared within days
   therefore falls **before p.131**; eenjarige tafel 1887 letter N first
   (Noordholland; HTR may garble as "Hoortholland", cf. 1879), Transkribus
   second, backward browse from p.131 third. Birth 3 Feb 1887 Amsterdam
   stays **Probable-high** (Binnengasthuis patient register, SAA 5268
   inv.2589); civil akte number/page **Unknown**.

## 1. Philippus de Jong × Catharina Bees — SAA ondertrouw

Baseline (Probable, index level): son Jacobus Filippus bapt. Amsterdam
Mozes- en Aäronkerk 26 Jul 1801, SAA archief 5001 inv.314 p.62, sponsors
Jacobus Merts, Anna Maria Kalf (https://www.openarchieven.nl/saa:24e16aeb-23e2-48ed-8e67-44385b42a5bd);
Leiden marriage 18 Sep 1823, ELO 0516/4814 akte 169
(https://www.openarchieven.nl/elo:0a2029f6-65de-8a1f-b965-a66bce996549),
Philippus pot dealer at Delft, Catharina pot dealer at Leiden, both
present/consenting; Jacobus d. Leiden 10 Dec 1842, ELO 0516/4963 akte 1167.
Marriage act gives son's date as 26 Aug 1801 — conflict preserved; baptism
26 Jul, birth date Unknown. **Data flag:** merged `jacobus-filippus-de-jong`
stores `birth: 1801-07-26`, i.e. the baptism date in the birth field,
while its own note says birth unknown. Recommend birth → null or a
baptism field, not silent retention.

Round-6 web work: `"Philippus de Jong" "Catharina Bees" ondertrouw
Amsterdam Delft Leiden` → SAA DTB/ondertrouw guides + Delft DTB overview,
no person hit. `"Catharina Beets" OR "Catharina Beest" "Philippus de Jong"
potten` → noise only. Round-3 Open Archieven census (exact "Catharina
Bees" = 13 hits, 3 ours, no ondertrouw) stands unretested this round.
Do-not-merge stands: Poeldijk Philippus bapt. 1780/1783, no Delft/Bees link.
Unopened leads stand: Alkmaar notarial Catharina Bees 16 Apr 1814
(`raa:58944bb4-a048-d807-de2d-6262b9e02cdf`); Johanna Catharina Elisabet
Bees, witness Amsterdam baptism 25 Jun 1810 (`saa:2b7d26d8…`).

SAA guide re-verified: ondertrouwregisters 1565–1811, archief 5001,
index inv.406–660 (kerk) / 661–761 (pui); Jun 1795–Feb 1811 all Amsterdam
ondertrouwen in one register series (inv.640–660 per round 3); entries
give ages (first marriage), birthplaces, residences, prior marriages,
groom's occupation; name-searchable via Indexen, trouwregisters are not.
https://beta.archief.amsterdam/bronnen/dtb-voor-1811 and
https://beta.archief.amsterdam/bronnen/45-ondertrouwregisters-1565-1811
Delft DTB overview re-verified: archief 14 inv.115/116 (RK trouwen),
inv.123–145 ondertrouw alle gezindten, Oude Kerk inv.20–32, Nieuwe Kerk
inv.68–89 — scanned + indexed.
https://middleware.erfgoeddelft.nl/assets/f3cb80f0-5f11-4240-82c9-f179ac98fd0c.pdf

**Live-session spec (blocked here — interactive indexes):**
1. SAA Indexen → Ondertrouwregisters: groom `Philippus de Jong`, bride
   surname variants Bees/Beets/Beest/Baes/de Bees/Beek, window 1790–1805;
   then bride-only and groom-only passes; witness-role passes Merts, Kalf.
   Record every hit's inv./folio/date/ages/birthplaces or a scoped nil.
2. Erfgoed Leiden Personen: same variants, ondertrouw/trouwen 1790–1805;
   volumes ELO 1004 inv.211 (Jun 1795–Jan 1799), inv.212 (1799–1802),
   RK Bakkersteeg inv.294. Also check survival of Leiden huwelijksbijlagen
   1823 akte 169 at ELO (municipal set; court copies lost 1945 — do not
   assume either way for 1823).
3. Erfgoed Delft Collectie: ondertrouw Delft same variants/window,
   archief 14 inv.115, 116, 123–145, 20–32, 68–89.
4. Regionaal Archief Alkmaar person search: Catharina Bees notarial
   16 Apr 1814 — eliminate or connect, do not attach on name alone.
Stop conditions: no paid extracts, no archive contact without permission;
a nil in one index is a nil for that index/spelling only.

NL · **Waarschijnlijk/Onbekend** — Philippus de Jong, pottenkoopman te
Delft, en Catharina Bees, pottenkoopvrouw te Leiden, waren de ouders van
Jacobus Filippus (gedoopt Amsterdam 26 juli 1801); hun ondertrouw,
huwelijk en herkomst zijn nog niet gevonden.
EN · **Probable/Unknown** — Philippus de Jong, pot dealer at Delft, and
Catharina Bees, pot dealer at Leiden, were the parents of Jacobus
Filippus (baptised Amsterdam 26 July 1801); their banns, marriage and
origins have not yet been found.

## 2. Veronica Rusting — Medemblik akte 9/1893 twin test

Baseline: Veronica Catharina Rusting, parents Teunis Rusting × Aafje
Koppes (Probable); m. Bernardus Florijn, Hoorn 27 Jun 1918 akte 39,
NHA 358.59 inv.21918 (index `nha:DAF15BC0-039C-4BEF-82BB-C7ABCD8AA135`).
Presumed twin Gerardus Antonius b. Medemblik 17 Feb 1893 (birth akte 9,
compiled), d. Medemblik 27 May 1893 akte 42, NHA 358.76 inv.31893.
Two WFA 1709-15 inv.1893g birth entries same day/parents
(`wfa:0336DA16-1A88-4198-B019-7BDC312F295A`, `wfa:6F51C684…`).
Merged data stores `birth: 1893-02-17, birthPlace: Medemblik,
confidence: Probable` while its note says do not state twin/Medemblik as
fact — internally consistent only if every consumer honours Probable;
flag for the site to render the date/place as probable, not plain.

Round-6 web work: exact searches for the twin/akte and for Veronica's
death returned no person-level hit (Genver Medemblik overview, collection
pages, noise). New exact refs from Genver
(https://genver.nl/nederland/noord-holland/medemblik/): Medemblik
Geboorten 1893–1902 = FamilySearch film **10725236**, year 1893 =
images **2/26**; Tafels 1883–1902 = film 10725283, tafels geboorten
1893–1902 images 66/97; Overlijden 1893–1902 = film 10725273 (Gerardus
akte 42 check). Genver flags its own data as taken over, not re-checked —
film numbers Probable until the viewer confirms them.

**Correction to round 5D:** do not test twinship on akte 9 alone. If each
twin has a separate act (the normal pattern, and consistent with two WFA
entries), akte 9 naming only Gerardus neither confirms nor refutes
Veronica. The decisive observation is the adjacent act: same parents,
same birth date/time window, declarant and witnesses, and any explicit
twin wording in either act.

**Live-session spec:**
1. FamilySearch film 10725236, images 2–10: transcribe Medemblik
   geboorten 1893 akten 8, 9, 10 in full (child, sex, birth date/time,
   parents, father's beroep/address, declarant, witnesses, margins).
   Outcomes: (a) Veronica on akte 8 or 10, same date/parents → twin
   Confirmed, birth 17 Feb 1893 Medemblik Confirmed; (b) akte 9 names
   both → same; (c) neither neighbour is Veronica → twin hypothesis
   falls back to Possible, search tafels film 10725283 images 66–97
   letter R for her actual akte number/date/place.
2. Film 10725273: Gerardus overlijden 27 May 1893 akte 42 (age in
   days/months back-calculates birth date; informants).
3. Hoorn huwelijk 27 Jun 1918 akte 39 full text (bride's stated age,
   birthplace, beroep, parents living/deceased) — independent check of
   17 Feb 1893/Medemblik.
4. Death: WieWasWie/NHA overlijden index Veronica (Catharina) Rusting /
   Florijn, Hoorn + Amsterdam first, 1935–1970 public window; CBG
   persoonskaart only with permission (paid). Do not assume she predeceased
   or survived Bernardus (d. Amsterdam 7 Jun 1953).

NL · **Waarschijnlijk/Onbekend** — Veronica Catharina Rusting was
vermoedelijk een tweelingzus van Gerardus Antonius (Medemblik 17 februari
1893, geboorteakte 9; overleden 27 mei 1893, akte 42); de akten 8–10
samen beslissen. Haar overlijden is onbekend.
EN · **Probable/Unknown** — Veronica Catharina Rusting was probably a
twin of Gerardus Antonius (Medemblik 17 February 1893, birth act 9; died
27 May 1893, act 42); acts 8–10 together decide. Her death is unknown.

## 3. Dorothea Heiligers — Haarlem supplements

Baseline (Probable): b. Haarlem 27 Jul 1849, NHA 358.46/11849
(https://www.openarchieven.nl/nha:8198236F-C804-4BC6-A9E5-63E9440CAE4A),
mother Anna Maria Heiligers, maternal recognition 7 Aug 1874 (index/
margin, Probable); m. Cornelis Noordholland, Haarlem 19 Aug 1874,
NHA 358.46/21874 akte 217
(https://www.openarchieven.nl/nha:0A3C7A7C-00AC-41EE-B173-A65826FB3A39),
dienstbode, age 25; d. Amsterdam 20 Nov 1923. Mother probably Anna Maria
b. Haarlem 8 Oct 1821 (358.46/11821), daughter of Jan Heiligers ×
Wilhelmina/Mijntje Wageman; father Unknown; Tit wife probably a younger
namesake (round 2A) — senior's later life/death Unknown again.
Compiled witnesses only (Van 't Schip): Johannes Salman 56 kuiper
Hillegom, Johannes Cornelis Rooijers 39 kleermaker, Johannes Nijssen 74
schoenmaker, Christoffel Boom 45 schoenlapper
(https://www.genealogieonline.nl/en/van-t-schip-stamboom/I23430.php) —
Possible until akte 217 is read. Do-not-merge: Dorothea Heiligers ×
Frederik Timmer (child Heemstede 1856; cf. Amsterdam marriage 22 Jan 1880
SAA 5009 inv.1624 p.46 naming that Dorothea deceased — different woman),
Rotterdam Dorothea b. 23 Sep 1858.

Round-6 web work: exact search returned the compiled marriage, the
FamilySearch Noord-Holland collection page
(https://www.familysearch.org/nl/search/collection/2020117), and the
Genver Haarlem index (https://genver.nl/files/ndx4all.php-id-0392.html),
from which the image ranges in Verdict 3 are taken. No supplement page,
no erkenning act text. NHA 358.46 is the *dubbelen* (duplicate) series;
bijlagen are a separate series — 21874 must never be cited as supplements.

**Live-session spec (FamilySearch, free account; stop if a film is
restricted — record the restriction, do not pay):**
1. Film **10717078**, bijlage 211–324 segment, images 8/626: page forward
   from image 8 checking bundle headers to **bijlage 217** (Cornelis
   Noordholland × Dorothea Heiligers, 19 Aug 1874). Transcribe every
   document: Dorothea birth extract (father field, informant, address,
   recognition margin?), Anna Maria consent/recognition copy (her beroep,
   residence, signature/mark, stated age), any father death extract or
   "vader onbekend" declaration, Cornelis militia/birth extracts.
2. Film **10716352**, geboorten 1849 images 457–689 (index 690–698):
   Dorothea act 27 Jul 1849 + margin (recognition 7 Aug 1874 reference,
   declarant, address, mother's beroep/age). Binary-search by date.
3. Film **10716409**, huwelijken 1874 images 170–335 (index 336–350):
   akte 217 full text (parents stated for both, father's status wording,
   witnesses vs compiled list, signatures).
4. Same Genver index, if films differ: huwelijksaangiften 1874 images
   364/452; afkondigingen 1874 images 134/278 — parents/ages/residences
   as declared weeks before the wedding.
5. NHA Personen form: Haarlem overlijden Anna Maria Heiligers post-1874
   (senior, b.1821) — only after bijlage 217 states whether she was
   living/consenting in Aug 1874.
Decision rule: father stays Unknown unless a document names him; a blank/
NN father field confirms Unknown, it does not license a candidate.

NL · **Waarschijnlijk/Onbekend** — Dorothea Heiligers (Haarlem 27 juli
1849 – Amsterdam 20 november 1923) was vermoedelijk een dochter van Anna
Maria Heiligers (Haarlem 8 oktober 1821), die haar op 7 augustus 1874
erkende; haar vader is onbekend. De Haarlemse huwelijksbijlagen 1874
(bijlage 217) zijn nog niet ingezien.
EN · **Probable/Unknown** — Dorothea Heiligers (Haarlem 27 July 1849 –
Amsterdam 20 November 1923) was probably a daughter of Anna Maria
Heiligers (Haarlem 8 October 1821), who acknowledged her on 7 August
1874; her father is unknown. The Haarlem 1874 marriage supplements
(bundle 217) have not yet been inspected.

## 4. Augusta Herreur — SAA 5009 inv.600 + eenjarige tafel 1864

Baseline: Augusta Maria Allegonda Herruer/Herreur b. Amsterdam 26 Jan
1864, mother Hillegonda/Allegonda Herruer (Leiden 11 Mar 1838 – Leiden
20 Nov 1910), father NN in Leiden marriage 31 Aug 1887, ELO 0516/4883
akte 218 (https://www.openarchieven.nl/elo:1f129583-f02c-84a9-25e5-ceee7f8da0b0).
Birth akte number/page/declarant/address/marginal recognition Unknown;
death Unknown. Merged data confidence `Confirmed` for the person is
stricter than the evidence for birth date/place (population register +
marriage index, act unpulled) — recommend Probable until inv.600 is read,
or scope Confirmed to identity/marriage only.

SAA guide (https://beta.archief.amsterdam/bronnen/burgerlijke-stand and
https://beta.archief.amsterdam/index.php/bronnen/burgerlijke-stand-beta):
archief 5009, **Index? Nee**; eenjarige tafel = alphabetical per year,
gives register (deel) + page; tafel date = aangiftedatum; page refs may
carry "v" (verso); Amsterdam acts also at NHA Haarlem; Burgerlijke Stand
fully searchable on Transkribus (HTR quality varies); recognition/
ontkenning appears in the birth act margin. Inv.600 = geboorten 1864
deel 1 remains the round-2A sequence deduction (anchors inv.576 1861
deel 1, inv.640 1869 deel 1) — Probable-high, verify on the inventory
page before citing.

**Live-session spec:**
1. SAA Inventarissen → archief 5009 → Geboorten → Eenjarige tafels →
   1864 volume, letter H: Herruer / Herreur / Heruer / Herour (also
   Allegonda as given name). Record aangiftedatum, deel, blad (+v).
   Expect declaration in late Jan 1864; if absent under all variants,
   tienjarige tafel 1863–1872 G–K (FamilySearch images 1462/1928 per
   round 2A) and Transkribus full-text variants.
2. Open deel 1 (expected inv.600) at that blad: transcribe akte number,
   birth date/time, address, mother (age, beroep, residence, marital
   wording), father field exactly as written, declarant + witnesses,
   all margin notes (erkenning by mother/father, later marriage note).
3. If deel/blad points elsewhere, follow the tafel, not inv.600 — the
   deduction yields to the tafel.
Stop: no paid extract; a Transkribus nil is an HTR nil only.

NL · **Waarschijnlijk/Onbekend** — Augusta Maria Allegonda Herreur werd
26 januari 1864 te Amsterdam geboren als dochter van Hillegonda
(Allegonda) Herruer; haar vader en overlijden zijn onbekend. Haar
geboorteakte wordt via de eenjarige tafel 1864 gezocht in SAA 5009
(vermoedelijk inv.600, deel 1).
EN · **Probable/Unknown** — Augusta Maria Allegonda Herreur was born at
Amsterdam on 26 January 1864, daughter of Hillegonda (Allegonda)
Herruer; her father and death are unknown. Her birth act is sought via
the 1864 one-year index in SAA 5009 (probably inv.600, part 1).

## 5. Cornelia Jacoba Noordholland — SAA 5009 inv.820 + eenjarige tafel 1887

Baseline: b. Amsterdam 3 Feb 1887 (Binnengasthuis patient register,
SAA 5268 inv.2589, Probable-high), daughter of Cornelis Noordholland ×
Dorothea Heiligers; m. Hendrick/Hendrik Janus, Winnipeg 13 Mar 1919
(Manitoba index, round 2A); d. 1973, buried Waseca, Saskatchewan
(compiled/transcription). Civil birth akte unpulled.

Round-6 anchors in inv.820 (geboorten 1887 deel 1) from HTR
transcripties surfaced in search: p.6 (2 Jan), p.13 (3 Jan, akte 103 ff.),
p.131 (7 Feb, akte 1519 ff.,
https://www.openarchieven.nl/transcripties/toon/NL-AsdSAA_1931865_131),
p.139–140 (9 Feb, akte 1615 ff.), p.144 (11 Feb, akte 1675 ff.). These
supersede the round-2A arithmetic window (pp.c.115–135): a 3 Feb birth
declared 3–6 Feb sits before p.131, roughly akte <1519. Do not cite the
inferred page/akte range as fact. HTR garbling is documented in this
family ("Hoortholland", 1879, SAA 5009 inv.736 p.123), so text search
must include garbled variants and a nil proves nothing.

**Live-session spec:**
1. SAA 5009 → Geboorten → Eenjarige tafels → 1887, letter N:
   Noordholland / Noord-Holland / Noordhollands. Record aangiftedatum,
   deel, blad (+v). Expect deel 1, early Feb 1887.
2. Transkribus full-text: "Cornelia Jacoba" + Noordholland/Hoortholland/
   Noordhollant, 1887 — cross-check only.
3. Open inv.820 at the tafel blad (or browse backward from p.131 if the
   tafel fails): transcribe akte number, birth date/time, address
   (cf. Oostenburgervoorstraat 57 in 1879 — do not assume same address),
   parents' ages/beroepen, declarant, witnesses, margins.
4. If the tafel gives a different deel, follow it; inv.820 is the
   expected, not certain, volume for a declaration after ~mid-Feb.

NL · **Waarschijnlijk** — Cornelia Jacoba Noordholland werd vermoedelijk
3 februari 1887 te Amsterdam geboren (patiëntenregister Binnengasthuis);
haar burgerlijke geboorteakte wordt via de eenjarige tafel 1887 gezocht
in SAA 5009 inv.820 (deel 1, vóór p.131).
EN · **Probable** — Cornelia Jacoba Noordholland was probably born at
Amsterdam on 3 February 1887 (Binnengasthuis patient register); her civil
birth act is sought via the 1887 one-year index in SAA 5009 inv.820
(part 1, before p.131).

## Negative scope (round 6)
Exact/variant web searches: Philippus×Bees couple + Beets/Beest;
Veronica/Gerardus twin + Veronica death; Dorothea bijlagen/akte 217;
Augusta Herruer birth; Cornelia Jacoba birth; film numbers 10725236,
10716352/10716409/10717078; SAA eenjarige tafels 1864/1887. Person-level
hits: none new. Guide/index hits used: SAA DTB + ondertrouw + Burgerlijke
Stand pages, Delft DTB overview PDF, Genver Haarlem + Medemblik indexes,
FamilySearch Noord-Holland collection page, HTR transcriptie anchors
inv.820. No Open Archieven API call, no WieWasWie form, no FamilySearch
image, no SAA Indexen form was run — those are the live-session specs
above, not negatives.

## Ranked next (free/interactive first; permission for paid/contact)
1. FamilySearch film 10725236 images 2–10 — Medemblik akten 8–10/1893
   (settles Veronica twin/date/place in one sitting).
2. FamilySearch film 10717078 bijlage 217, then 10716352 (1849 act +
   margin), 10716409 akte 217.
3. SAA eenjarige tafels 1864 H (Augusta → inv.600) and 1887 N (Cornelia
   → inv.820), Transkribus variants in parallel.
4. SAA Indexen ondertrouw Philippus × Bees variants 1790–1805; then ELO
   Personen, Erfgoed Delft, Alkmaar 1814 elimination.
5. Permission-gated only: CBG persoonskaart Veronica Rusting; any paid
   extract/scan order.
