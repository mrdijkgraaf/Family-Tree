# Primary-record verification — de Jong / Noordholland branch — 26 Dec 2026

Scope: the seven Probable couples in `main-merged/data-dejong.json` —
Jacobus Joseph × Alida, Jacobus Cornelis × Augusta, Lambertus × Elisabeth
de Vrind, Abraham de Vrind × Elisabeth Clavan, Jacobus Filippus × Hendrika
Figelet, Klaas Noordholland × Elisabeth van Leeuwen, Cornelis Noordholland
× Dorothea Heiligers. Read first: `research-round*.md` (esp. round3-a,
round4-a, round2-a), `github-research/new-*.md`, `research-dejong*.md`,
`research-noordholland.md`, `research-koos-parents.md`,
`research-siblings-dejong.md`, `research-humanitarisme.md`.

Method: Open Archieven API name censuses + indexed-act pages (Erfgoed
Leiden ELO, Stadsarchief Amsterdam SAA, Noord-Hollands Archief NHA, Het
Utrechts Archief HUA) fetched 26 Dec 2026; WieWasWie only via cited
detail links (person search is interactive). **No original scan was read
in this round**, so nothing is upgraded to Confirmed on this round's
evidence alone. ELO record pages returned HTTP 403 to text fetch (index
identifiers below are from the API census); a 429 rate limit then stopped
further fetching — negatives are scoped to the censuses named, and
absence in an index ≠ absence in the register. No paid sources, no
contact, nothing published, site data not edited.

Confidence: **Probable-high (index)** = archive index of a primary act
naming the person/parents; **Probable** = converging index/compiled
evidence; **Possible** = compiled lead only; **Unknown** = not found.

## Verdicts at a glance

| Couple | Marriage act (indexed) | Parentage in site data | Main conflict / gap |
|---|---|---|---|
| Jacobus Joseph × Alida | **Yes, new exact ref:** Amsterdam 6 Oct 1926, NHA 358.6 inv.2917 Reg.8F fol.11, all four parents named | Both sides **Probable-high (index)** via that act | Alida birth/death, Jacobus Joseph death: no indexed act; compiled/grave only |
| Jacobus Cornelis × Augusta | Leiden 31 Aug 1887, ELO 0516 inv.4883 akte 218 | His: Probable (compiled); hers: mother only, father NN | His exact birth date/act unknown (1862 vs ages ⇒ c.1861/62); Augusta site birth year-only, fix to 26 Jan 1864 |
| Lambertus × Elisabeth de Vrind | Leiden 1 Dec 1858 (index identifier new) | Both Probable; her mother indexed at her birth/marriage/death | Lambertus birth/remarriage compiled only; death place Leiderdorp (index) vs Leiden (compiled) |
| Abraham × Elisabeth Clavan | Leiden 10 Dec 1829 akte 234 (transcribed, not re-fetched) | Both Probable | Spelling Clavan/Clavant splits the index; her 1805 baptism vs a 1789 namesake; his baptism entry unread |
| Jacobus Filippus × Hendrika | Leiden 18 Sep 1823, ELO 0516/4814 akte 169 | Both Probable | Baptism-vs-marriage-act dates both sides (Jul/Aug 1801; 1801/1802 + brother May 1801) |
| Klaas × Elisabetha van Leeuwen | Mijdrecht 9 May 1834, HUA 481 inv.901-06 akte 11, parents named | Both **Probable-high (index)** for names | Claimed baptisms Noorden 1802 / Aalsmeer 1804 still unverified; mother's name variants |
| Cornelis × Dorothea | Haarlem 19 Aug 1874, NHA 358.46 inv.21874 akte 217 | His Probable-high; hers mother only, father Unknown | Both Amsterdam deaths (1899/1923) compiled only, no indexed death act |

No couple is disproved. Every marriage in the site data is now tied to an
indexed act except Abraham × Elisabeth (1829, transcribed ref stands) —
and Lambertus × Elisabeth (1858) gained an index identifier this round.

---

## 1. Jacobus Joseph de Jong (1897–1971) × Alida Maria Noordholland (1892–1974)

Site: he b. Leiden 10 Feb 1897, d. Brunssum 13 Apr 1971, behanger, son of
Jacobus Cornelis × Augusta; she b. Amsterdam 1 May 1892, d. 26 Nov 1974,
buried Leeuwen/Roermond, daughter of Cornelis × Dorothea.

- **Marriage — Probable-high (index), exact ref new:** Amsterdam
  6 Oct 1926, NHA archief 358.6, inv.2917, akte Reg.8F fol.11.
  Index names groom, bride and all four parents (Jacobus Cornelis de Jong
  × Augusta Maria Allegonda Herreur; Cornelis Noordholland × Dorothea
  Heiligers). https://www.openarchieven.nl/nha:B8A8F280-556B-4CDF-B6B7-AD5F043945DC
  This single act index-verifies both parentages in the site data.
  Huwelijksbijlagen 1926 are in the NHA 358.6 bijlagen series
  (reg.8F range inv.3837–3840 per the index page) — birth extracts would
  settle Alida's exact birth and both occupations/addresses.
- **His birth — Probable-high (index):** Leiden 10 Feb 1897, BS Geboorte,
  mother Augusta Maria Allegonda Herreur.
  https://www.openarchieven.nl/elo:3f28c640-1411-08d3-331f-73eacc09c2ca
  (akte number not in API excerpt; ELO page 403). SAA militieregister
  entry also indexed: https://www.openarchieven.nl/saa:98533454-f6b6-56a3-e053-b784100ade19
  OA census "Jacobus Joseph de Jong" = 6 hits, 3 ours (birth, militie,
  marriage); **no death hit** — Brunssum 13 Apr 1971 rests on Wijers
  kwartierstaat + Graftombe grave transcription (Leeuwen), Probable.
- **Her birth/death — Probable, no indexed act:** OA census
  "Alida Maria Noordholland" = **1 hit only** (the 1926 marriage).
  Amsterdam birth 1 May 1892 and death 26 Nov 1974/burial Leeuwen rest on
  Wijers (who had "[Geulle] na 1973", stale) + Graftombe. Amsterdam
  births are not comprehensively name-indexed in OA (SAA 5009 tafels /
  gezinskaart / CBG persoonskaart are the route; CBG order 169127 placed
  25 Dec). Her beroep: still Unknown — the 1926 act's bruid-beroep field
  is the breaker; do not fill huisvrouw.
- Children Koos/Theo/Ria: family-stated; no indexed act in this census
  (births 1928/1930 are inside the 100-year window until 2028/2030).

## 2. Jacobus Cornelis de Jong (1862–?) × Augusta Maria Allegonda Herreur (1864–?)

Site: he b. 1862 Leiden, schoenmaker, son of Lambertus × Elisabeth de
Vrind; she b. 1864 Amsterdam, mother Allegonda Herreur, father null,
"zonder beroep (1887)".

- **Marriage — Probable-high (index):** Leiden 31 Aug 1887, ELO 0516
  inv.4883 akte 218; bride 23, b. Amsterdam, father NN, mother Allegonda
  Herreur; WieWasWie detail 50374416.
  https://www.openarchieven.nl/elo:1f129583-f02c-84a9-25e5-ceee7f8da0b0
  Leiden huwelijksbijlagen for this act are lost (Bezuidenhout 1945,
  NA 3.330.01; round2-a) — Augusta's birth extract is not recoverable
  that way.
- **Augusta birth — Probable (index), site must be dated:** Amsterdam
  **26 Jan 1864**, RK, Karthuizersstraat buurt PP no.181, SAA
  Bevolkingsregister archief 5000 deel 872 p.2657, same page as mother.
  https://www.openarchieven.nl/saa:44b1a3b2-bdab-4d95-a11d-596b6cfbf9f9
  OA census "Augusta Herruer" = 1 (this); "Augusta Herreur" = 7, all
  mother-of-child/bride/groom roles: Leiden births 26 Jan 1889
  (0516/4754 akte 113, Lambertus Jacobus Antonius; witnesses father 27,
  Martinus Laurentius Herreur 38 sigarenmaker, Theodorus Hubertus van
  Schooten 29 stoffeerder) and 10 Feb 1897 (Jacobus Joseph); Amsterdam
  marriages of sons 17 Jan 1917 and 10 Jun 1920 and 6 Oct 1926; and
  **mother of the bride, Amsterdam 19 Dec 1928**
  (https://www.openarchieven.nl/nha:260AC0EC-63FD-49B1-81F0-6D4B24E91252)
  — consistent with daughter Maria Elisabeth (b.1900, compiled only)
  marrying then; naming does not prove Augusta was alive in 1928.
  No birth/death act indexed; birth akte sought in SAA 5009 inv.600
  (geboorten 1864 deel 1, deduced; round2-a). Father: **Unknown** (NN in
  1887 act; no recognition found).
- **Augusta's mother — Probable-high (index chain), site under-filled:**
  Allegonda = Hillegonda Herruer, b. Leiden 11 Mar 1838 (ELO 0516/4699
  akte 363, parents Pierre Herruer, schoenmaker × Catharina Hubertus),
  dienstbode, ongehuwd, Amsterdam Karthuizersstraat (SAA 5000/872
  p.2657), d. Leiden 20 Nov 1910 age 72 zonder beroep (ELO 0516/5031
  akte 801). Leiden pop. registers giving 11 Mar **1842** are the same
  woman, year understated — conflict preserved, 1838 stands (age 72 in
  1910). Site `allegonda-herreur` (possible, dateless) should merge into
  Hillegonda (1838–1910) with parents Pieter/Pierre Herour (bapt. Leiden
  Pieterskerk 29 Dec 1799, ELO DTB 1004/231, d. Leiden 5 Jan 1858
  0516/4979 akte 14) × Catharina (Hubertus) Kramp (b. Leiden 19 Jan
  1805, m. Leiden 23 Oct 1828 0516/4819 akte 198, father NN). The older
  hypothesis "Augusta daughter of Pierre × Catharina" is **disproved as
  stated**: she is their granddaughter via Hillegonda; Martinus Laurens
  (b.24 Oct 1850, 0516/4711 akte 1081) is her uncle, fitting his 1889
  witness role. Do not confuse Hillegonda b.1838 with her niece
  Hillegonda b. Leiden 10 Mar 1864–24 Jul 1911 (0516/5032 akte 528).
- **Jacobus Cornelis birth/parentage — Probable (compiled), exact date
  Unknown:** site "1862 Leiden" from humanitarisme.nl (no sources);
  ages 27 at son's birth registration 28 Jan 1889 and 58, schoenmaker,
  living Amsterdam, witness 10 Jun 1920 ⇒ b. c.1861/62 — preserve as
  c.1861/62, not a firm 1862. Parents Lambertus × Elisabeth de Vrind
  rest on the compiled tree; the 1887 marriage act index excerpt in hand
  does not show the groom's parents (ELO page 403), so parentage is not
  yet index-verified. Breakers: 1887 akte 218 full text (groom age/
  birthplace/parents/beroep), Leiden birth act c.1861/62, Amsterdam
  archiefkaart. Death: Unknown (alive 1920; named as father 1926/1928,
  living/deceased unstated in index excerpts).

## 3. Lambertus de Jong (1835–1889) × Elisabeth de Vrind (1836–1865)

Site: he b. Leiden 20 May 1835, broodbakker, d. Leiderdorp 26 Nov 1889,
son of Jacobus Filippus × Hendrika Figelet, remarried Maria Cornelia
Duijkers 15 Nov 1865; she b. Leiden 3 Apr 1836, d. Leiden 22 Aug 1865,
daughter of Abraham de Vrind × Elisabeth Clavan.

- **Marriage — Probable-high (index), identifier new:** Leiden
  1 Dec 1858; Elisabeth Clavan indexed as mother of the bride.
  https://www.openarchieven.nl/elo:15d8869f-cd91-400f-0626-d6ffde6ada2f
  (akte number/beroepen not in excerpt; full act is the breaker for
  both sets of parents as recorded and Elisabeth's beroep.)
- **Elisabeth birth/death — Probable-high (index):** b. Leiden
  3 Apr 1836, mother Elisabeth Clavan
  (https://www.openarchieven.nl/elo:c21adf7b-f188-b8d5-0b20-e272b607d7a5);
  RK in Leiden bevolkingsregister 1854–61, ELO 0516 inv.1148 fol.263
  (https://www.openarchieven.nl/elo:dcffb65d-179b-ec04-d9c6-fab7d04ca9a2);
  d. Leiden 22 Aug 1865, mother Elisabeth Clavan named
  (https://www.openarchieven.nl/elo:b6ca3fcb-3f2f-2527-2a26-acd4883f8bee).
  Age 29 at death fits 1836.
- **Lambertus death — Probable-high (index):** Leiderdorp 26 Nov 1889,
  father Jacobus Filippus de Jong named.
  https://www.openarchieven.nl/elo:3a0651f5-c06e-2e40-c43a-00607ea4dfde
  This settles the place conflict: **Leiderdorp** (index + Scharleman),
  not Leiden (humanitarisme). It also index-supports his father; his
  mother Hendrika is not in the excerpt.
- **Lambertus birth/remarriage — Probable (compiled only):** b. Leiden
  20 May 1835 (Scharleman, no sources); remarriage Leiden 15 Nov 1865
  Maria Cornelia Duijkers b.29 Nov 1835 (compiled, Oud Zoeterwoude) —
  three months after Elisabeth's death; neither act was retrieved in
  the OA censuses run (common-name censuses 2,578/143 hits are not a
  scoped negative). Children Hendrica (1859–1928, compiled) and Jacobus
  Cornelis (c.1861/62) — list not proven complete.
- **Do-not-merge:** a Jacobus Filippus de Jong is indexed as father at
  Leiderdorp 27 Dec 1852 and father of the bride Leiderdorp 20 Jul 1882
  — a younger namesake (the 1801 man died 1842), not in site data;
  possibly Lambertus's brother/son. Also the Haarlem/Leiden "Lambertus
  de Jong, zonder beroep/koopman" of notarial transcripts 1871–1887 is
  a different, wealthier man.

## 4. Abraham de Vrind (1805–1877) × Elisabeth Clavan (1805–1864)

Site: he bapt. Leiden 17 Jun 1805, opperman/metselaar, d. Leiden
9 Aug 1877, son of Abraham de Vriendt × Maria Klaassen; she bapt. Leiden
29 Apr 1805, spinster, d. Leiden 17 May 1864, daughter of Jacobus
Clavant × Jannetje Aardrijk.

- **Marriage — Probable (transcribed ref):** Leiden 10 Dec 1829
  akte 234, opperman × spinster (new-gaps-dejong §4; full text,
  ages/witnesses/addresses still unretrieved). Note the index split:
  OA census "Elisabeth Clavan" (37 hits) shows her only as mother
  (children 1830/1836/1838/1841, marriages 1854/1858, death of daughter
  1865) — her own marriage/death are indexed under **Clavant**, so a
  Clavan-only search is a false negative.
- **Children index-verified as hers:** Maria b.10 Mar 1830
  (elo:d3e4891c-992e-682c-6104-d2ef6a2cae07), Elisabeth b.3 Apr 1836
  (above), Abraham b.24 Oct 1838
  (elo:a92c12e4-08f0-b69d-03c2-d9a840e82aaf), Wilhelmus b.5 Jul 1841
  (elo:d9baca01-d16b-b608-a931-b7405648ba14; d.17 Mar 1850 compiled).
- **Elisabeth baptism/death — Probable:** bapt. Leiden RK St-Jorissteeg
  29 Apr 1805, ELO 1004 inv.297, dau. Jacobus Clavant × Jannetje
  Aardrijk; d. Leiden 17 May 1864 akte 532 (WikiTree citing registers +
  compiled). **Do-not-merge:** Elisabeth Clavan bapt. Leiden
  4 Nov 1789 (elo:971f8391-f641-c9c2-0af7-2f93ae567c19) is an older
  namesake, and the many Leiden births 1820–1843 naming an Elisabeth
  Clavan as mother include at least one other woman (mother already in
  1820/1822, before this marriage).
- **Abraham baptism/parents — Probable:** bapt. Leiden 17 Jun 1805,
  probable register ELO 1004 inv.303 (RK Utrechtse Veer 1789–1811),
  entry/godparents unread; parents Abraham de Vriendt (bapt.14 Sep
  1769, buried Leiden 27 Jun 1836) × Maria Klaassen (bapt. Leiden
  30 Jan 1768, dau. Elisabeth Andriesse, father unnamed; d. Leiden
  11 Feb 1829), m. Leiden 8 Aug 1795. Sister Maria bapt.15 Jun 1802
  inv.303 is Abraham × Maria Klaasse's daughter (round3-a correction —
  not the first wife Elisabeth Aalbertse, buried 1793). Abraham's death
  Leiden 9 Aug 1877 age 72 and remarriage 1864 Anna Maria Huig are
  compiled; no indexed death hit was isolated in the 271-hit census.
- Deeper lines (de Vrind to Laurens × Sara de Flo; Clavan/Aardrijk
  parents Jan Aardrijk × Maria Smit — **not Sjardijn**, round4-a) stay
  Probable per link, compiled/register-index grade.

## 5. Jacobus Filippus de Jong (1801–1842) × Hendrika/Henrica Figelet (1801–?)

Site: he b. Amsterdam 26 Jul 1801 (baptism), koopman in potten /
metselaar 1842, d. Leiden 10 Dec 1842, son of Philippus de Jong ×
Catharina Bees; she b. Leiden 26 Mar 1801, naaister, daughter of
Bartholomeus Figelet × Johanna Maria van der Laar.

- **Marriage — Probable-high (index):** Leiden 18 Sep 1823, ELO 0516
  inv.4814 akte 169 (duplicate index rzh:532b8f04-7248-439c-bae6-70caca8b763e).
  https://www.openarchieven.nl/elo:0a2029f6-65de-8a1f-b965-a66bce996549
  Both his parents present/consenting: Philippus, pot dealer Delft;
  Catharina Bees, pot dealer Leiden; son likewise. Military consent
  21 Aug 1823, class 1820 nr.482.
- **His baptism/death — Probable-high (index):** bapt. Amsterdam
  Mozes- en Aäronkerk 26 Jul 1801, SAA archief 5001 inv.314 p.62
  (f.31v nr.4), parents Philippus × Catharina Bees, sponsors Jacobus
  Merts, Anna Maria Kalf
  (https://www.openarchieven.nl/saa:24e16aeb-23e2-48ed-8e67-44385b42a5bd);
  d. Leiden 10 Dec 1842, metselaar, ELO 0516/4963 akte 1167
  (https://www.openarchieven.nl/elo:8c695d55-c3d1-f749-8c6d-baed56d5dfce).
  **Conflict preserved:** marriage act gives 26 **Aug** 1801; baptism
  register index gives 26 **Jul** — site correctly stores July as
  baptism, birth date Unknown. Parents' marriage/origins/deaths:
  Unknown (OA census "Catharina Bees" = 13, only 3 ours; ondertrouw
  volumes pinned round3-a/4-a, interactive search outstanding).
  "Bees" spelling Probable (three acts agree).
- **Her baptism — Probable (index), year conflicted:** Henrica Figelet,
  doop Leiden RK Bakkersteeg **26 Mar 1801**, ELO 1004 inv.294,
  witnesses Franciscus Hermanus Figelet + Catharina Figelet
  (https://www.openarchieven.nl/elo:bd1d3e37-b719-9f13-7771-725f87ff8762).
  OA census "Henrica Figelet" = 3 hits only (this + 1823 marriage ×2);
  no 1802 baptism in the index. **Conflicts:** 1823 marriage act says
  26 Mar **1802**; reconstruction gives brother Hermanus bapt.
  8 May 1801, impossible as a full sibling if Henrica is Mar 1801.
  One of the three is wrong; reading inv.294 (parents named?) + Hermanus
  entry + akte 169 stated age decides. Parentage Bartholomeus × Johanna
  Maria rests on the marriage act + Friolet reconstruction (no archival
  refs) — Probable, not index-shown in the baptism excerpt.
  Her death: Unknown (no indexed hit; after 1823, probably
  Leiden/Leiderdorp; husband d.1842).
- Children Philippus Jacobus (Leiderdorp 11 Jul 1824–Leiden 27 Feb
  1910, broodbakker) and Lambertus (1835) compiled/index-mixed; list
  not proven complete (11-year gap).

## 6. Klaas (Nicolaas) Noordholland (1802–1874) × Elisabeth(a) van Leeuwen (1804–1863)

Site: he bapt. Noorden 29 Dec 1802, boerenarbeider, d. Uithoorn
26 Apr 1874, son of Cornelis Dirkse Noordholland × Jacoba van der
Wanssem; she bapt. Aalsmeer 7 May 1804, boerenmeid, d. Uithoorn
11 Feb 1863, daughter of Cornelis van Leeuwen × Aaltje Blom.

- **Marriage — Probable-high (index):** Mijdrecht 9 May 1834 akte 11,
  HUA archief 481 inv.901-06; Klaas 31 b. Noorden, parents Cornelis
  Dirkse Noordholland × Jacoba van der Wanssem; Elisabetha 30
  b. Aalsmeer, parents Cornelis van Leeuwen × Aaltje Blom.
  https://www.openarchieven.nl/hua:D34B8CD6-E247-4352-A7C2-04F145858A91
  (VEV duplicates vev:5975e313…, vev:F442F8DD….) Ages ⇒ b. c.1802/03
  and c.1803/04, consistent with claimed baptisms but not proof of the
  exact days.
- **Deaths — Probable-high (index):** Elisabeth d. Uithoorn
  11 Feb 1863, partner Nicolaas Noordholland
  (https://www.openarchieven.nl/nha:569E974C-90E4-4AE7-A6E6-DA9D58187D5C);
  Nicolaas d. Uithoorn 26 Apr 1874, NHA 358.124 inv.31874 akte 17,
  age 71 b. Noorden, partner Elisabeth van Leeuwen
  (https://www.openarchieven.nl/nha:F9A1D792-9928-410F-9B26-38D0C8E453B4).
  Klaas = Nicolaas identity is secure across marriage/children/death
  indexes. Occupations boerenarbeider/boerenmeid are compiled
  (kwartierstaat) — marriage/death act full texts would confirm;
  Klaas is "workman" as informant in 1847 (below).
- **Children — index shows more than the site's two:** Mijdrecht
  14 Nov 1835 (hua:1EFB1081-680D-4E8B-82B2-56CB763704B9), Uithoorn
  30 Aug 1838 (nha:C3B3E038-9A09-449A-83A8-09A789C6E49D), Cornelis
  Uithoorn 1 Aug 1840 (nha:7C237BCD-8E45-4172-A9BC-59238BF8E99D),
  Uithoorn 16 Aug 1843 (nha:EFA1DA03-32CA-4B9D-9ECE-6E752D956A91),
  Adri Uithoorn 15 Aug 1849 (family/Zouavenmuseum; no indexed birth
  act isolated), plus child deaths Uithoorn 6 Jun 1838
  (nha:1C015C4F-9E2E-4F00-A555-C193276D26C9), 27 Feb 1854
  (nha:8A5063BF-0DA6-4294-98A2-5C6C164F1BD5) and 9 Apr 1874
  (nha:911D20C1-1C06-40FF-801E-12C104840C19, father Nicolaas).
  Names of the 1835/1838/1843 children are not in the API excerpts —
  pull those acts before adding persons; the 1834–1849 sibship is
  larger than Cornelis + Adri.
- **Baptisms unverified:** Noorden 29 Dec 1802 and Aalsmeer 7 May 1804
  appear in no OA index hit (censuses "Klaas Noordholland" = 20,
  "Nicolaas Noordholland" = 5, "Elisabetha van Leeuwen" = 42; hers only
  the 1834 marriage). Exact volumes: NA 3.04.16.095 Noorden RK
  doopboek 31.II (1782–1811); Aalsmeer Oud-Katholiek doopboek inv.10
  (1730–1811). Keep site dates flagged "baptism not yet found in
  register".
- **Sideways corroboration stands:** her brother Adrianus van Leeuwen
  (Kudelstaart 13 Nov 1808–Kalslagen 2 May 1847), death act ELO
  122.1.01 deel 3 akte 3, informants brother Cornelis and Klaas
  Noordholland 45 "aangehuwd broer", parents Cornelis 74 × Aaltje 72
  at Kalslagen; Cornelis van Leeuwen d. Leimuiden 14 Oct 1857 age 84,
  ELO 123.1.16 deel 62 akte 38, parents **Thomas van Leeuwen × Lijsje
  Bitter** (site `cornelis-van-leeuwen` still dateless/parentless —
  fill b.13 Nov 1772 recorded, d.1857, parents Thomas × Lijsje).
  Klaas's brothers Dirk (m. Mijdrecht 14 Apr 1830, HUA 481 inv.901-02
  akte 4, mother "Joanna Jacoba van der Wans") and Jacobus (m.1
  Mijdrecht 9 Nov 1831, inv.901-03 akte 15, mother "Anna van der Wans";
  m.2 Haarlem 3 Jun 1857, NHA 358.46 inv.21857 akte 51v): mother
  Jacoba/Joanna Jacoba/Anna van der Wans/Wanssem — one woman vs
  remarriage **Unknown**. Do-not-merge: Klaas b. Nieuwkoop 27 May 1816
  (son of Cornelis veerschipper × Dirkje Samsom).

## 7. Cornelis Noordholland (1840–1899) × Dorothea Heiligers (1849–1923)

Site: he b. Uithoorn 1 Aug 1840, wagenmaker/Papal Zouave, d. Amsterdam
17 Nov 1899, son of Klaas × Elisabeth; she b. Haarlem 27 Jul 1849,
dienstbode, d. Amsterdam 20 Nov 1923, mother Anna Maria Heiligers,
father null.

- **His birth — Probable-high (index):** Uithoorn 1 Aug 1840, father
  Klaas Noordholland
  (https://www.openarchieven.nl/nha:7C237BCD-8E45-4172-A9BC-59238BF8E99D);
  corroborated by Breukelen-Nijenrode bevolkingsregister 1849–1860,
  RHC Vecht en Venen 1202 inv.72
  (https://www.openarchieven.nl/vev:1780D927-0447-4934-8853-84C921560680),
  Zouavenmuseum register, and marriage/death ages. Birth akte number
  unknown (NHA 358.124 inv.11840 deduced from series pattern).
  Mother Elisabeth is not in the API excerpt — parentage both sides
  rests on the 1874 marriage index (below).
- **Her birth — Probable (index):** Haarlem 27 Jul 1849, NHA 358.46
  inv.11849, mother Anna Maria Heiligers, maternal acknowledgment
  (erkenning) 7 Aug 1874, no father named
  (https://www.openarchieven.nl/nha:8198236F-C804-4BC6-A9E5-63E9440CAE4A).
  SAA bevolkingsregister 5000/338 blad 310 lists Anna Maria (b.1821
  Haarlem) and Dorothea (b.27 Jul 1849) on consecutive lines (scan
  inspected in github-research/Dorothea-Heiligers.md — adjacency alone
  is not maternity; the civil index is). Anna Maria b. Haarlem
  8 Oct 1821 (358.46/11821), daughter of Jan Heiligers (kleermaker,
  d. Haarlem 22 Mar 1832 age 56, 358.46/31832) × Wilhelmina/Mijntje
  Wageman — grandparents Probable; Jan's parents Martinus × Willemijntje
  Kruijt Possible/Probable, unsettled (round4-a). **Tit correction:**
  the Anna Maria who married Joost Tit is probably a younger namesake
  (dau. Johannes Thomas Heiligers × Alida Boogaard), not Dorothea's
  mother (round2-a) — do not merge; senior's later life/death Unknown.
  Possible elder sister Anna Maria junior (Amsterdam c.1845, m.1863/
  1886, "natuurlijke dochter van Anna Maria Heiligers") and probable
  younger brother Johannes Cornelis (Haarlem 24/25 Aug 1856, erkend
  12 Sep 1856) — Possible/Probable, fathers Unknown.
- **Marriage — Probable-high (index):** Haarlem 19 Aug 1874, NHA 358.46
  inv.21874 akte 217; groom's parents Klaas Noordholland × Elizabeth
  van Leeuwen, bride's mother Anna Maria Heiligers, no bride's father.
  https://www.openarchieven.nl/nha:0A3C7A7C-00AC-41EE-B173-A65826FB3A39
  Ages/beroepen (he 34 wagenmaker, she 25 dienstbode) and witnesses
  (Salman/Rooijers/Nijssen/Boom) are compiled from the act
  (Van 't Schip/Wijers), not in the index excerpt. Huwelijksbijlagen
  1874 (bijlage 217) uninspected — consent/recognition copy is the
  breaker for Dorothea's father/mother's residence.
- **Deaths — Probable (compiled only):** Cornelis d. Amsterdam
  17 Nov 1899 and Dorothea d. Amsterdam 20 Nov 1923 (Van 't Schip/
  Wijers). OA censuses "Cornelis Noordholland" (61) and "Dorothea
  Heiligers" (66) contain **no Amsterdam death hit** for either —
  Amsterdam deaths are incompletely indexed in OA; SAA tafels/
  archiefkaarten/CBG persoonskaarten are the route. Do not present
  either death as index-verified. Address Oostenburgervoorstraat 57
  Amsterdam (1879/1889 births) stands.
- Children (8) marriages naming both parents index-verified:
  6 Jun 1901, 31 Oct 1907, 29 Dec 1909, 25 May 1916, 15 Nov 1916,
  6 Oct 1926 (Alida, §1) — sibship Probable-high; Cornelia Jacoba
  b. Amsterdam 3 Feb 1887 rests on Binnengasthuis patient register
  SAA 5268 inv.2589 (parents not in API excerpt), civil act in
  SAA 5009 inv.820 unpulled.

## Site-data corrections implied (not applied)

1. `augusta-herreur`: birth `1864` → `1864-01-26` Amsterdam; mother →
   Hillegonda Herruer 1838–1910 (merge `allegonda-herreur`), parents
   Pieter Herour × Catharina Kramp; father stays null/Unknown.
2. `jacobus-cornelis-de-jong-1862`: birth `1862` → c.1861/62 flagged;
   parentage note "compiled, 1887 act full text outstanding".
3. `lambertus-de-jong-1835`: death place Leiderdorp stands (index);
   birth/remarriage flagged compiled-only.
4. `elisabeth-clavan`: note spelling split Clavan (mother roles) /
   Clavant (own marriage/death); 1789 namesake do-not-merge.
5. `jacobus-filippus-de-jong` / `hendrika-figelet`: keep both date
   conflicts visible (Jul/Aug 1801; 1801/1802 + Hermanus May 1801).
6. `klaas-noordholland` / `elisabeth-van-leeuwen`: keep baptism dates
   flagged unverified; add indexed children 1835/1838/1843 only after
   pulling those acts for names.
7. `cornelis-van-leeuwen`: fill b.13 Nov 1772 (recorded), d. Leimuiden
   14 Oct 1857, parents Thomas van Leeuwen × Lijsje Bitter (Probable).
8. `cornelis-noordholland-1840` / `dorothea-heiligers`: deaths flagged
   compiled-only; Dorothea father stays null; Anna Maria ≠ Tit wife.

## Ranked next (free/interactive first)

1. Live browser: ELO Personen full acts — Leiden huwelijk 1887 akte 218
   (groom parents), 1858 marriage, 1829 akte 234, 1823 akte 169 stated
   ages; SAA Indexen gezinskaarten/archiefkaarten for the three
   Amsterdam households; WieWasWie person pages for the 14.
2. NHA scans: Haarlem bijlagen 1874 bijlage 217; Uithoorn births
   1835/1838/1840/1843/1849 (names, beroepen); Amsterdam bijlagen 1926
   reg.8F (Alida birth extract, beroepen).
3. DTB volumes: NA 3.04.16.095 Noorden RK 31.II Dec 1802; Aalsmeer OK
   inv.10 May 1804; ELO 1004 inv.294 Henrica + Hermanus entries;
   inv.303 Abraham 1805 entry.
4. SAA 5009 tafels: Augusta birth 1864 (inv.600), Alida birth 1892,
   Cornelia birth 1887 (inv.820), Amsterdam deaths 1899/1923.
5. CBG persoonskaarten already ordered (169127) — fold in on arrival;
   no new paid orders without instruction.
