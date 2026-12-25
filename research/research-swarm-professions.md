# Research swarm professions/dates 26 Dec 2026

Dijkgraaf batch completed (below). Jansen/de Jong/Florijn branch agents errored inference 429 rate-limit; coordinator spot searches Martinus Heijster, Aartje Koert, Alida Maria Noordholland, Jacoba Johanna Koppies found no profession/date record on open web (indexes strip beroep; population-register scans/CBG cards are route). OpenArchieven API 429 hard stop noted in Dijkgraaf report.

# Genealogy swarm 26 Dec 2026 — professions/dates, Dijkgraaf branch

Scope: `main-merged/data-dijkgraaf.json` (200 people; 145 `occCategory: unknown`), target
unknown occupation and/or missing birth/death, born ≥1800 first. Excluded: living
Matthijs/siblings (privacy), Robbert (occupation known), Jacob Dijkgraaf 1849–1866
(died young). Target set = 30 people. Output: `swarm-prof-dijkgraaf.json`, changed
fields only. No paid services, no contacting anyone, nothing published.
No huisvrouw/boer inference; "zonder beroep" only where an act/index says so.

## Hard limits hit (affect negative scope)

- **OpenArchieven API: HTTP 429** on 4 parallel show/search requests (Margrieta
  marriage show, Elisabeth marriage show, Sara bevolking show, Jacomina search).
  Treated as a hard stop for that provider in this task; no further API requests made.
  Several located records therefore could not be opened at profession level.
- **proxy.archieven.nl act scans: HTTP 403** (1873 Koert×Romijn marriage). Occupations
  that exist only on act scans are a documented gap, not a negative finding.
- A2A index profession coverage varies by archive: Streekarchief Voorne-Putten (SVP)
  marriage records include `Profession`; Streekarchief Goeree-Overflakkee (SGO) and
  Haags Gemeentearchief (HGA) records retrieved did **not** include profession/age
  fields. Bevolkingsregister entries retrieved gave name/birth date/place only.

## Positive findings (in JSON)

### 1. hester-romijn — exact birth/death/places (Confirmed, civil acts)
- Birth **17 Jan 1852, Stad aan 't Haringvliet**, parents Arij Romijn × Aaltje
  Arensman. BS Geboorte, SGO archive 1123, Registers BS Stad aan 't Haringvliet
  1812–1965, Geboorteakten 1852, RegistryNumber 38, DocumentNumber 2 (act 19 Jan 1852).
  https://www.openarchieven.nl/sgo:9C990B9A-CF22-41EC-905A-05EDC9421C0A
- Death **1 Nov 1898, Middelharnis**, parents named. BS Overlijden, SGO archive 1120,
  Registers BS Middelharnis, Overlijdensakten 1898, RegistryNumber 2087,
  DocumentNumber 55. https://www.openarchieven.nl/sgo:ED34685D-1A4F-4B1B-9D6D-B7675AC1193C
- Occupation still unknown (SGO index strips profession; 1873 marriage scan unreadable).
- JSON: birth, birthPlace, death, deathPlace (tree had years only, no places).

### 2. johanna-maria-koert — birth corrected 1881 → 26 Nov 1880 (population register + ages)
- Haags Bevolkingsregister (gezinskaarten) 1913–1939: born **26 Nov 1880, Stad aan
  het Haringvliet**, registered with Arie van der Marel (b. 20 Mar 1888 Loosduinen).
  HGA archive 0354-01, RegistryNumber 2052.
  https://www.openarchieven.nl/hga:4940BD9A-E890-4A9F-9635-A0EB3812F68F
- Corroborated: marriage Loosduinen 15 Jul 1914 to **Arie van der Marel** (spouse
  identity new to tree), bride age 33, parents Cornelis Koert × Hester Romijn
  (HGA 0374-01, Huwelijksakten Loosduinen, Registry 2325, Document 1914-21;
  https://www.openarchieven.nl/hga:54AD39DD-DB5C-4C1A-9FC5-5BF39D50AF47); death
  Loosduinen 1 Nov 1918 age 37 (HGA 0374-01, Overlijdensakten Loosduinen,
  Registry 2338, Document 1918-182;
  https://www.openarchieven.nl/hga:8CECF174-A9D6-45FE-A94F-CB1652E601FD).
- Occupation not in any index retrieved. JSON: birth only.

### 3–4. adriana-pietertje-moerman + jobje-warbout — "zonder beroep" 1858 (Probable)
- BS Huwelijk Oostvoorne 25 May 1858, Pieter van Dijk (21, bouwknecht) × Adriana
  Pietertje Moerman (22, b. 5 Aug 1835 Oostvoorne): bride `Profession: "zonder"`;
  same for mother of bride Jobje Warbout and mother of groom Adriana Voogt; fathers
  arbeider. SVP archive 094 Gemeente Oostvoorne (1811–1930), Huwelijken Oostvoorne
  (1853–1862), RegistryNumber 720, DocumentNumber 4.
  https://www.openarchieven.nl/svp:4B7771E1-F8FC-330C-E053-050011AC1609
- Index truncates to "zonder"; standard act wording is "zonder beroep". Confidence
  set **Probable** (not Confirmed) for that truncation. Category set **`none`** —
  note inconsistency: existing Jobje van Dijk "zonder beroep" is mapped to
  `domestic` in merged data; parent may want to normalize one way or the other.
- Jobje Warbout's own marriage 7 Oct 1834 Oostvoorne (SVP archive 094, Huwelijken
  1833–1842, Registry 718, Document 10;
  https://www.openarchieven.nl/svp:4B7771E1-F809-330C-E053-050011AC1609) has no
  Profession field for the bride — the 1858 entry is the evidence.
- Adriana bevolking Oostvoorne 1860–1890 (SVP archive 094, Registry 807, Document 74;
  https://www.openarchieven.nl/svp:515B0B25-B00F-653D-E053-CA00A8C0A25A) confirms
  birth, no profession in index.

### 5. sara-elizabeth-jacoba-dijkgraaf-1894 — death 1 May 1975 (Probable, cemetery indexes)
- Graftombe.nl, Begraafplaats Schagen De Hoep: 19-01-1894 – **01-05-1975**, foto 0805.
  https://graftombe.nl/names/1982/schagen_de_hoep/D
- Online-begraafplaatsen.nl, Schagen De Hoep (Hoep 6, 1741 MC Schagen): same dates,
  age 81, spouse surname "Eijsden", grave cleared (geruimd).
  https://www.online-begraafplaatsen.nl/zerken.asp?sortpers=leeftijd&command=showpers&bgp=750&char=D
- Caveat: cemetery indexes give death date + burial place; tree deathPlace "Schagen"
  retained, not independently confirmed as place of death. Occupation not found.
  Spouse (compiled, report only): Johannes Guillaume Joseph van Eijsden, b. 9 May 1897
  Brielle, d. 9 Mar 1986 Alkmaar (dijkgraaf.org HuMo list).
- Birth confirmed by Brielle bevolking 1885–1936, SVP archive 084 inv. 371 akte 117:
  https://www.openarchieven.nl/svp:50E7AF77-DA31-0E10-E053-CA00A8C0D2B4
- JSON: death only.

### 6. lijntje-t-mannetje — birth 12 Oct 1902 Vierpolders (compiled only, Possible)
- dijkgraaf.org HuMo surname list: Lijntje 't Mannetje × Arij Dijkgraaf, born
  12 Oct 1902 Vierpolders; "‡ 02 Aug 1978 Rotterdam" in Died/Buried column —
  symbol ambiguous (death vs burial), so death **not** put in JSON.
  https://dijkgraaf.org/humo-gen/list.php?tree_id=8&pers_lastname=Mannetje&pers_prefix='t_&part_lastname=equals
- Parents (compiled): Jacob 't Mannetje (b. 25 Dec 1878 Brielle) × Teuntje van der
  Poel — explains "voorheen Van der Poel". Marriage Brielle 17 Oct 1924; residences
  Brielle → Goes 1931 → Haarlem 1941 → Den Helder 1950/54 → Brielle 1966
  (GenealogieOnline Ter Aar). Occupation not found.
- JSON: birth, birthPlace (tree had neither). Treat as compiled-grade until the
  1924 Brielle marriage act / Vierpolders birth act is checked.

## Records located, profession not retrievable (next-step material)

- Cornelis Koert × Hester Romijn, m. 4 Dec 1873 Stad aan 't Haringvliet, SGO
  archive 1123, Huwelijksakten Stad 1873, Registry 1059, Document 14; parents
  Willem Koert × Tannetje Menheer, Arij Romijn × Aaltje Arensman.
  https://www.openarchieven.nl/sgo:A2EDC85E-CC8D-434E-9520-518C47A31D9F
  Occupations of all six on scan only (403).
- Willem Koert × Tannetje Menheer marriage act exists: 2 May 1845 Oude-Tonge,
  https://www.openarchieven.nl/sgo:B3CDB4CD-84C9-469E-8E16-0A9FEFADE92A
  (show not fetched before 429). Child d. 17 Feb 1846 Oude-Tonge
  (sgo:7E6E8E7A-B6A6-40B4-9FCC-B550E406DDA5); Cornelis b. 2 Jan 1848 Oude-Tonge
  (sgo:A67EF3A2-758F-4A14-9176-406EE175B090), d. 17 May 1897 Middelharnis
  (sgo:021A6562-D2A8-4EBE-9D30-3EF0780862D9); Aartje b. 31 Mar 1893 Ooltgensplaat,
  SGO archive 1129 Registry 82 Document 24 (sgo:5F9234C5-3C18-47EE-BFAC-D54CB5CCB5F0).
  Aartje × Teun Dijkgraaf marriage 11 Jun 1914 Brielle located in SVP index;
  identifier/profession not retrieved (429) — SVP marriage index normally carries
  Profession, so this is a concrete future check.
- Margrieta Maggeltje Dijkgraaf × Adrianus Kruijne, m. 15 Aug 1866 Brielle:
  https://www.openarchieven.nl/svp:4B7771E1-D14C-330C-E053-050011AC1609
  (show blocked by 429; SVP Profession field likely). Death 22 Sep 1923 Brielle
  svp:4B7771E4-77F8-330C-E053-050011AC1609. Compiled: Adrianus bezemmaker (1869) /
  werkman (1899); no occupation for Margrieta in Van der Pijl kwartierstaat or HuMo.
- Elisabeth Dijkgraaf × Kalis, m. 11 May 1828 Puttershoek, Regionaal Archief
  Dordrecht https://www.openarchieven.nl/rad:950DF3A6-49BA-416A-93BA-FD1CAE35C9F7
  (show blocked by 429). Sons' marriages Puttershoek/Dordrecht 1853–1874 located.
- Jacomina Dijkgraaf spouse (compiled only): **Jacob Boender** (1804
  Nieuw-Beijerland–1854 Puttershoek), m. 2 May 1829 Piershil (GenealogieOnline
  Van der Waal; WikiTree Boender-116 for daughter). No occupation.
  OpenArchieven Jacomina+Puttershoek search returned 0.

## Conflicts flagged (no JSON change)

- Cornelia van Toledo birth: Brielle bevolking 1877–1885 (SVP archive 084,
  Registry 367, Document 132;
  https://www.openarchieven.nl/svp:50E7AF77-D755-0E10-E053-CA00A8C0D2B4) gives
  **2 Jan 1819**; marriage index/Rolffs and tree give 3 Jan 1819.
- Sara Elizabeth Dijkgraaf (1863): same bevolking household lists born
  **16 May 1861**; tree/HuMo 16 May 1863, marriage 18 May 1893 age 30 supports
  1862/63. Bevolking year treated as likely transcription error.
- Henrietta Petronella Spits divorce place: tree note Heemstede 17 Dec 1929;
  Ter Aar tree says Haarlem. Marriage Heemstede 1 Jul 1914 akte 038. No occupation.
- Catharina Wilhelmina Racké parentage: dijkgraaf.org d/o Hendrikus Karel Racké
  (schilder) × Bernardina Hendrina van Voorst; Westland database has a Catharina
  Wilhelmina Racké b. 1904 d/o Carel Fredrik Racké × Mietje Wissink, Naaldwijk.
  No occupation for Catharina; husband Job Dijkgraaf timmerman.
- Alida Dijkgraaf 1811: Gouda volkstelling 1840 (Streekarchief Midden-Holland,
  Archief gemeente Gouda 0056 inv. 1389 folio 527;
  https://www.openarchieven.nl/smh:a258f9c0-7097-28ca-6057-bd1bb8ed7fe9/nl) lists
  her, no profession ("dienstbode" on that page is Cornelia Seijs — not transferable).
  Compiled Jacques Bakker claims (children with Krijn van der Kolk, "naar de
  gevangenis" Mar 1839, b. 1813 Piershil) are unverified/sensitive; identity
  Probable only. No occupation evidence; none inferred.
- Margrieta birth: tree 4 Feb 1838 (BS Geboorte Brielle akte 16, SVP toegang 084
  inv. 250 per GEDCOM snippet); one compiled tree says 10 Feb 1838.
- Same-name traps avoided: Cornelis Koert 1847–1929 Dirksland ("boerenspul",
  Eilanden-Nieuws column) and Cornelis Koert, landbouwer Kattendijke 1869 age 47,
  are **not** Cornelis Koert 1848–1897; Jitske Bennink 1902–1988 Leusden is not
  Jitske Bennink 1898 Brummen; Cornelia de Lange the paediatrician is not Corrie
  Dijkgraaf-de Lange; other Debora Kerns in Galicia are not Debora Kern-Sucher.

## Negative scope (searched, no occupation/date evidence found)

Web searches (exact name + spouse/place/beroep) and/or OpenArchieven API searches
before the 429, per person — occupation remains unknown for all of these:
jobje-dijkgraaf-1916 (HuMo gives occupation only for Jo Wansing, militair),
cornelia-corrie-dijkgraaf-1921, toon-de-lange (no hits; Delpher de Lange×Dijkgraaf
Hilversum 1947 only irrelevant hits), tannetje-tanny-dijkgraaf-1932,
neeltje-nieuwkoop (HuMo dates only; parents Gerardus Nieuwkoop × Maaike Bonouvrié),
aartje-koert, cornelis-koert, hester-romijn (occupation), arij-romeijn,
aaltje-arensman, willem-koert, tannetje-menheer (death also not found; birth
11 Jul 1810 Dirksland remains one unsourced compiled tree, absent from Dirksland
baptism book 1794–1812 per round2-c), jitske-bennink (parents Derk Bennink bakker ×
Jenneken van Veluwen; Brummen bevolking 1891–1920, Regionaal Archief Zutphen
archive 2062 inv. 42 folio 33,
https://www.openarchieven.nl/szu:8abd6c26-0e85-11e0-bd00-21973653728c — no
profession), jacoba-ko-dijkgraaf-1928 (no US occupation record found; death place
Iquitos vs Portland still disputed), fietje-van-der-bruggen (API search 0 under
Bruggen; surname indexed Brugge; parents Willem van der Brugge, zeeloods, ×
Ariaantje Rip), margrieta-maggeltje-dijkgraaf-1838, sara-elizabeth-dijkgraaf-1863
(HuMo F41 occupation only for Laurens Blind, scheepstimmerman),
cornelia-van-toledo, jacomina-dijkgraaf-1805, elisabeth-dijkgraaf-1808,
alida-dijkgraaf-1811, henrietta-petronella-spits, maria-sepulveda-y-montalvo
(only compiled HuMo + Ancestry teasers; Puerto Rico civil/census occupation records
exist but are not freely indexed), catharina-wilhelmina-racke, debora-kern
(no Joods Monument person page found; occupation and Sep-vs-Nov 1942 death month
unresolved), lijntje-t-mannetje (occupation).
Patent angle: no target name suggested a patent record; none searched — stated
plainly rather than padded. Newspaper angle: Delpher tried for de Lange×Dijkgraaf;
search engines do not index OpenArchieven/WieWasWie records usefully
(site: searches for Koert returned nothing usable).

OpenArchieven API searches completed before 429: Cornelis Koert & Hester Romijn
(19 docs), Willem Koert & Tannetje Menheer (6), Hester Romijn (24), Arij Romijn &
Aaltje Arensman (7), Johanna Maria Koert & Arie van der Marel (4), Adriana Moerman
& Pieter van Dijk (31), Jobje Warbout & Johan Moerman (29), Fietje van der Bruggen
& Teunis Dijkgraaf (0), Cornelia van Toledo & Teunis Dijkgraaf (34), Margrieta
Dijkgraaf & Kruijne (16), Sara Elisabeth Dijkgraaf (16), Jacomina Dijkgraaf
eventplace Puttershoek (0), Elisabeth Dijkgraaf & Kalis (12).

## Ranked next steps (future task, not done here)

1. SVP marriage-act shows once API use is allowed again: Margrieta 1866 Brielle,
   Aartje Koert 1914 Brielle, Fietje van der Brugge 1837 Brielle akte 018,
   Cornelia van Toledo 1846 Brielle akte 029, Sara Elizabeth 1893 Brielle akte 11,
   Catharina Racké 1931 Brielle — SVP index carries Profession.
2. SGO/HGA act scans (browser, not proxy fetch): Koert×Romijn 1873, Koert×Menheer
   1845, Romijn×Arensman 1839, Johanna Maria Koert marriage 1914 / bevolking card.
3. RAD show for Elisabeth×Kalis 1828 Puttershoek; Jacomina×Boender 1829 Piershil act.
4. CBG persoonskaarten for the modern cohort (Jobje 1916, Corrie 1921, Tanny 1932,
   Toon de Lange, Neeltje Nieuwkoop, Lijntje 't Mannetje) — paid, excluded here.
5. Vierpolders birth act 12 Oct 1902 + Rotterdam death/burial Aug 1978 to confirm
   Lijntje 't Mannetje compiled dates.
