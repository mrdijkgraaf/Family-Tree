# Genealogy round 5 — batch C: migration, places & stories

**Date:** 26 December 2026 (research round 5)
**Baseline read:** `research-round3-a/b/c/d.md`, `research-round4-a/b/c/d.md`,
`main-merged/curated.json` (8 chapters, 12 connections, 26 events, 26 stories),
`main-merged/data-{dejong,dijkgraaf,florijn,jansen}.json` (635 persons:
dejong 168, dijkgraaf 238, florijn 111, jansen 118), plus swarm migration/
stories files for cross-check only.
**Scope:** diaspora Canada / USA / Australia / Suriname / Peru — dates and
routes; internal migration distances; town histories; *new* interesting-point
stories (NL/EN, confidence, linked person IDs) that do not duplicate the 26
curated stories. **No contact, no orders, no logins.**

## Confidence rules (unchanged)

- **Confirmed** = read in the original record/scan itself.
- **Probable** = converging evidence, archival-index transcription, detailed
  compiled tree, or family-stated + corroboration.
- **Possible** = hypothesis / single unsourced tree / general-route inference.
- **Unknown** = unresolved. Compiled trees are never Confirmed.
- Birth place ≠ residence and death place ≠ residence; a birth→death pair is
  an evidenced *endpoint pair*, not a proven single move or route.
- A web negative means "not indexed", never "does not exist".
- General emigration history (ship lines, schemes) is context for a person,
  **not** proof that person used that ship/scheme. Every such step below is
  labelled Possible for the person, however Confirmed the scheme itself is.

---

## 1. Internal migration — recomputed distances (round 5)

Method: haversine (great-circle) distance between birthPlace and deathPlace
for the 157 persons whose both places are in the coordinate table used
(main Dutch towns + diaspora endpoints); town-centre coordinates, so read
± a few km. This reproduces, and now documents, the curated "11 km" claim.

| Measure | Value |
|---|---|
| Persons in merged data | 635 |
| With both birth and death place (any) | 223 |
| Birth place ≠ death place | 132 of 223 (59%) |
| Same birth/death town (in coordinate subset) | 87 |
| Dutch-internal movers (>0, <400 km, coordinate subset) | 63 |
| **Median Dutch-internal move** | **11.2 km** |
| 75th percentile, Dutch-internal | 22.3 km |
| Longest Dutch-internal endpoint pair in subset | 78 km — Brielle → Hilversum (`cornelia-corrie-dijkgraaf-1921`) |
| Next longest | 73 km Brielle → Culemborg (`teunis-teun-dijkgraaf-1889`); 59 km Delft → Culemborg ×3 (Teun 1924, Jobje 1916, Wim 1927) |
| Diaspora endpoints for scale | Amsterdam → Newton MA 5,568 km; Brielle → South Bend WA 7,988 km; Brielle → Aptos CA 8,834 km; Brielle → Iquitos 9,480 km (disputed, §2.5) |

**Caveats for the site editor (Probable as method, not as biography):**
(1) The 11 km median is a median *among movers with geocodable endpoints*;
including the 87 same-town people the overall median is 0 km. Publish it as
"median move among those who moved", not "median ancestor moved 11 km".
(2) Collateral kin are included, not only direct ancestors, so the figure
describes the whole researched kindred. (3) Intermediate residences are
invisible: Teun (1889) Brielle→Culemborg = 73 km endpoints, but his
children's birthplaces (Delft 1915/16/19, Brielle 1921/22, Delft 1924/27,
Culemborg 1930/32 — round 3C) show at least four household moves inside
that one endpoint pair.

### Hubs and repeated moves

Birth-place hubs: Leiden 46, Culemborg 25, Brielle 24, Tiel 23, Amsterdam
20, Oudenhoorn 18, Heenvliet 16, Ossenisse 13, Hoorn 12, Spijkenisse 9,
Hontenisse 8, Hengstdijk 7, Rozenburg 6, Lashburn SK 6, Delft 5, Medemblik 5.
Death-place hubs: Culemborg 20, Leiden 17, Brielle 15, Heenvliet 14,
Amsterdam 14, Hengstdijk 9, Tiel 8, Hontenisse 8.
Repeated endpoint pairs: Delft→Culemborg ×3, Oudenhoorn→Heenvliet ×3
(5 km), Spijkenisse→Puttershoek ×2, Klaaswaal→Nieuw-Beijerland ×2,
Tiel→Utrecht ×2, Culemborg→Amsterdam ×2 (51 km, the Valkonets),
Leiden→Leiderdorp ×2 (≈3 km), Ossenisse→Hontenisse ×2, Hontenisse→
Hengstdijk ×2, Ossenisse→Hengstdijk ×2 (all ≤5 km), Ursem→Avenhorn ×2,
Amsterdam→Newton MA ×2, Lashburn→Maidstone SK ×2 (≈22 km).

Branch geographies (Probable, synthesis of rounds 3–4 + data): Voorne-Putten
Hervormd islanders (Oudenhoorn/Heenvliet/Brielle/Rozenburg, moves mostly
<15 km until Teun); Catholic Culemborg/Tiel tailors and furniture makers;
Leiden Catholic bakers/pots/shoes (46 births, almost all staying in Leiden);
Amsterdam-Noord/Uithoorn Noordhollands; Zeeuws-Vlaanderen polder labour
(Ossenisse/Hontenisse/Hengstdijk) → Hoorn by railway (Ossenisse→Hoorn
≈158 km — the longest *branch* relocation, done across a generation, not
in one endpoint pair); West-Friesland bakers/railway (Medemblik/Ursem/
Avenhorn/Hoorn); Koos Goes (1958) → Roermond (by 1961), ≈151 km,
family-book stated.

Key internal distances for story use: Oudenhoorn–Heenvliet 5 km;
Leiden–Amsterdam 36 km; Culemborg–Ridderkerk 44 km; Delft–Culemborg 59 km;
Brielle–Culemborg 73 km; Goes–Roermond 151 km; Ossenisse–Hoorn 158 km;
Amsterdam–Lashburn SK 6,808 km.

---

## 2. Diaspora — dates, routes, what is still missing

### 2.1 Canada — Cornelia Jacoba, Cornelis Johannes, the Janus children

- **Cornelia Jacoba Noordholland** (`cornelia-jacoba-noordholland`, b.
  Amsterdam 3 Feb 1887, patient-register grade) × **Hendrik Janus**
  (`hendrik-janus`), married **Winnipeg 13 Mar 1919**, farmed south of
  Waseca / Battlevale, Saskatchewan; six children born Lashburn from 1920
  (Dio 1920, Harry 1922, William 1923, Helena 1927, Dorothy, Nellie).
  Grade: **Probable** (Manitoba marriage index + family/obituary evidence,
  rounds 2–3). Ship, port and arrival date: **Unknown**.
- Route context (general, Confirmed as history; **Possible** for her):
  a 1919 arrival falls exactly in Canada's Form 30A window — Library and
  Archives Canada holds passenger lists 1865–1935, and for 1919–1924 a
  name may be on a passenger list *and/or* a Form 30A ocean-arrival card;
  ports include Quebec/Montreal, Halifax, Saint John, and "via New York"
  lists 1906–1931 for passengers proceeding directly to Canada.
  https://www.canada.ca/en/library-archives/collection/research-help/genealogy-family-history/immigration/passenger-lists-1865-1935.html
  Dutch prairie settlement before WWI was often via the USA, with Dutch
  farm settlements at e.g. Edam, Saskatchewan, and many Dutch around
  Winnipeg; the next large Dutch wave was 1920–1929.
  https://www.familysearch.org/en/wiki/Netherlands_Emigration_and_Immigration
  So Winnipeg as marriage place does **not** prove a Winnipeg arrival or a
  direct Netherlands→Canada sailing; a US-port entry + rail west is equally
  consistent with the evidence. Do not publish a ship or route.
- **Cornelis Johannes Noordholland** (`cornelis-johannes-noordholland`,
  b. Amsterdam 2 Jun 1884, shipwright) — left for Canada **1923**
  (De Amstelbode 21 Nov 1923, unread), destination **Unknown**. Grade:
  **Probable** departure, Unknown destination. Next records unchanged:
  Form 30A (RG76) under Noordholland/Fiereg, HAL booker index, Amsterdam
  gezinskaart. Note the trap: he is *not* shown to have joined his sister
  in Saskatchewan; "Canada twice" must not become "Canada together".
- Second generation (Probable, obituary/family): **Helena Janus Pike**
  (`helena-janus-pike`, Lashburn 1927 – Maidstone 2023, teacher/organist/
  family historian, ≈22 km endpoint move — the diaspora reproducing the
  Dutch 11–22 km pattern on the prairie); **Harry Janus** (`harry-janus`,
  Lashburn 1922 – Vernon BC 2013, died on his birthday; WWII Signal Corps
  England/France/Belgium/Holland/Germany — i.e. the Canadian-born son
  returned to the Netherlands in uniform, Probable); **Lil Szkwarek**
  (`lil-szkwarek`, Winnipeg 1915 – Vernon 2020, 1,574 km endpoint pair —
  the longest *within-Canada* move in the data).

### 2.2 USA — three Brielle/Amsterdam lines, three different centuries of route

**(a) Amsterdam → Newton, Massachusetts.** **Anna Maria Helena Noordholland**
(`anna-maria-helena-noordholland`, Amsterdam 1875 – Newton 1961) ×
**Martin Boermeester** (`martin-boermeester`, Amsterdam 1877 – Newton 1971,
cigar maker), 19 Channing St, Newton (1949, prior research); son Martin
(1916–2000, d. Dracut MA, Possible link). Grade: **Probable** endpoints;
arrival year/ship **Unknown**. Route context: from 1872 the Holland-America
Line ran a direct Rotterdam–New York steam connection; HAL passenger
registers survive 1900–1962 (Rotterdam City Archives, searchable
1900–1969), and US arrival lists run via Ellis Island 1892–1957.
https://www.zeeuwsarchief.nl/en/research-guide/zeeland-immigration-in-the-united-states-and-canada/
https://www.hollandamerica.com/blog/whats-new/explore-passenger-lists-from-early-1900s/
If they arrived before 1900, no HAL register survives — a negative HAL
search would prove nothing. Next: 1900/1910 census immigration-year column,
Newton city directories, naturalisation (D. Mass.).

**(b) Brielle → Brooklyn → Pacific County, Washington.** **Jacob Dijkgraaf**
(`jacob-dijkgraaf-1892`, Brielle 1892 – South Bend WA 1967), merchant-navy
engineer; divorced Heemstede 17 Dec 1929; married **Maria Sepulveda y
Montalvo** (`maria-sepulveda-y-montalvo`, Sabana Grande, Puerto Rico
1904–1998) at Brooklyn 19 Feb 1939 (compiled); son Lorenzo Dykgraaf
(New York 1940 – Vancouver WA 1981). Grade: **Probable**; arrival window
Dec 1929–Feb 1939, ship/crew-vs-passenger status, naturalisation:
**Unknown** (round 3C routes stand: Brooklyn 1939 licence index → Kings
licence; 1940 census; NARA T715 passenger *and* crew lists; alien-crewmen
discharged/deserted index NAID 4497925; WWII draft card 27 Apr 1942).
As a machinist grote vaart he may never appear on a passenger manifest at
all — crew lists are the likelier record, and the site should say so.

**(c) Brielle → Aptos, California.** **Job Dijkgraaf** (`job-dijkgraaf-1908`,
Brielle 1908 – Aptos CA 1987, carpenter/contractor) × Catharina Racké
(`catharina-wilhelmina-racke`, Naaldwijk 1908 – Watsonville 1977); son
Henry C. (Rotterdam 1939 – Buffalo, Missouri 2008, Southern Pacific diesel
engineer). Grade: **Probable** endpoints; emigration year/route
**Unknown** — son's 1939 Rotterdam birth only proves the family was still
(or again) in the Netherlands in 1939. Post-war Dutch emigration peaked
1948–1963, mainly to Canada, Australia, New Zealand and the USA
(https://www.familysearch.org/en/wiki/Netherlands_Emigration_and_Immigration),
which makes a post-1945 sailing **Possible**, not Probable, for Job.
Next: California Death Index entries, HAL booker index 1946–1960,
Ancestry "Canada and U.S., Dutch Emigrants, 1946–1963", N.D. Cal.
naturalisation, 1950 census.

**(d) Haarlem → South Bend, Indiana (not Washington).** **Jacoba "Ko"
Dijkgraaf** (`jacoba-ko-dijkgraaf-1928`, Brielle 1928) × **Heinrich "Henry"
Sucher** (`henry-sucher`, Vienna 1921), m. Haarlem 4 Oct 1949; her SS-5
Jan 1950 indicates US/New York presence soon after (**Probable**); Henry
executive director, South Bend (Indiana) Redevelopment Commission, died
late Jul / early Aug 1964 aged 43 (**Probable-high** window 30 Jul–3 Aug).
**Editor warning:** the family has *two* South Bends — Jacob died at South
Bend, Washington (1967) and Henry Sucher at South Bend, Indiana (1964).
Any map or story that merges them is wrong.

### 2.3 Australia — Diny Florijn × Johannes Potvliet

**Bernardina "Diny" Florijn** (`bernardina-florijn-diny`, b. Hoorn?
c.1926–29) × **Johannes Potvliet** (`johannes-potvliet`, b. Amsterdam?
14 Mar 1922, Possible); five children on the family sheet (Bernardine,
Lidwina, Maria, John, Frank Potvliet). Emigration to Australia is
**Family-stated**; city, ship, year, and any Australian record: **Unknown**
(no indexed record found through round 4; do not list her as deceased).
Route context (general): the Netherlands–Australia Migration Agreement
(NAMA) took effect 1 Apr 1951 — both governments subsidised passages,
migrants undertook to stay ≥2 years and work where directed, with
reception centres such as Bonegilla, Bathurst and Wagga Wagga; c.160,000
Dutch migrated 1949–1970, c.60% assisted, and c.30% eventually returned —
one of the highest return rates of any group.
https://dutchaustralianculturalcentre.com.au/daaag/dutch-australian-migration-history/
https://www.austlii.edu.au/cgi-bin/viewdoc/au/other/dfat/treaties/ATS/1957/4.html
For Diny personally, NAMA-assisted passage is **Possible only**: if she
left before 1951, or full-fare, or via sponsorship (from 1953), the scheme
does not apply. Next records unchanged: Nationaal Archief emigration cards
2.05.159, NAA passenger arrivals, Hoorn gezinskaart (privacy-withheld).

### 2.4 Suriname — Sister Rita Florijn

**Jacoba Johanna "Rita" Florijn** (`jacoba-florijn-rita`, b. Hoorn
11 Jan 1919), religious name Rita, many years nursing in Suriname
(**Family-stated / Probable**); congregation probably Zusters van Liefde
van Tilburg (Sisters of Charity of Our Lady Mother of Mercy), Paramaribo —
**Probable-high, not person-proven**. Dates of departure/return/death:
**Unknown**.
Institutional history (Confirmed as history): the Tilburg congregation,
founded 1832 by Joannes Zwijsen, sent sisters to Suriname in **1894** at
the urging of Apostolic Vicar Wulfingh, who needed nurses for the leper
colony (Gerardus Majella foundation); they ran schools and an internat and
worked in hospital, leper and elderly care; after a conflict with the
colonial government they founded the Catholic **Sint Vincentius Hospital**
in Paramaribo in **1916** (blessed 19 Jul 1916, Koninginnestraat 4; first
sisters had arrived 29 Sep 1894; sisters lived above the middle pavilion
until their own convent building in 1953).
https://resources.huygens.knaw.nl/repertoriumzendingmissie/gids/organisatie/organisatie/organisatie/organisatie/2258320868
https://nl.wikipedia.org/wiki/Sint_Vincentius_Ziekenhuis_(Paramaribo)
https://en.wikipedia.org/wiki/Sint_Vincentius_Hospital
So *if* Rita was a Tilburg sister in Paramaribo, her workplace was a
hospital the sisters themselves had founded after a labour conflict — but
which house (Vincentius, Gerardus Majella, a school) is **Unknown** and
must not be assigned. Next: congregation archive necrology / mission lists,
KNSM West-Indië passenger klappers (Stadsarchief Amsterdam 30565, prior
research). No contact made.

### 2.5 Peru — Ko Sucher and Iquitos (disputed endpoint)

Ko's death Jul 2006: **14 Jul Iquitos, Peru** (compiled tree / family
tradition) vs **15 Jul with death-residence Portland, Oregon** (NUMIDENT-
derived). Residence ≠ death place; both could be partly right (death in
Peru, Oregon reporting address) or the tradition could be wrong. Grade:
**Probable** that she died Jul 2006; place **disputed/Unknown**. The
9,480 km Brielle→Iquitos figure in curated stories must keep its
"if the Iquitos tradition stands" qualifier.
Place context (Confirmed as history): Iquitos, on the upper Amazon near
the Nanay mouth, capital of Loreto, is the largest city in the Peruvian
Amazon and cannot be reached by road — access is by river and air only,
c.3,700 km upstream from the Atlantic; it boomed on rubber in the
1890s–1910s, which built its riverfront mansions, then declined when
plantation rubber undercut it.
http://www.britannica.com/place/Iquitos
https://www.cambridge.org/core/journals/urban-history/article/riverine-society-iquitos-and-the-precarious-urbanization-of-amazonia/8251E1B5ED43C292DB4C2C4668546450
That isolation cuts both ways as evidence: a death there would likely
leave a local (Spanish-language, Loreto) record rather than a US one, and
a Portland residence would not generate an Oregon death certificate if she
died abroad — so *absence* of an Oregon record would weakly support
Iquitos, and its *presence* would settle for Oregon. Next: Oregon death
index Jul 2006, SSDI/NUMIDENT re-check, obituary (Portland / South Bend),
Peruvian death/burial records if accessible. Trap (round 3C, stands):
USHMM Peruvian records cover Jewish arrivals 1924–1947 and predate Ko.

### 2.6 Rome (for completeness — the earliest "diaspora")

**Adri Noordholland** (`adri-noordholland`) enlisted as a Papal Zouave
16 Dec 1867; brother **Cornelis** (`cornelis-noordholland-1840`) also in
the Zouavenmuseum register — exactly two Noordhollands, both Uithoorn
(**Probable**). General route Brussels enrolment → Marseille embarkation →
Civitavecchia/Rome is **Possible** for them personally; ship **Unknown**;
Mentana (3 Nov 1867) is *not* proven for Adri — he enlisted six weeks
after the battle. Do not let the curated "Two brothers for Rome" acquire
a battle.

---

## 3. Town histories — only what touches this family

### Brielle / Voorne-Putten (Dijkgraaf)
Fortified former seaport on the north of Voorne-Putten at the Maas mouth;
two dike settlements (Maarland and Brielle) merged; town rights 1330
(older survey 1306); centre of Holland's herring trade. On **1 Apr 1572**
the Sea Beggars took Brielle — the rebels' first lasting foothold against
Spain ("Op 1 april verloor Alva zijn bril"); a Spanish retaking failed
after town carpenter Rochus Meeuwisz hacked open the Nieuwland sluice on
5 Apr and flooded the surroundings; 19 Gorcum martyrs were hanged outside
Brielle 9 Jul 1572. https://wanderingcities.com/netherlands/brielle/story/
Family link: Crijn Leenderts (c.1560 Oudenhoorn) is a contemporary of the
1572 capture a few km away — context, **Possible** as lived experience,
not a family event. The carpenter-and-sluice detail rhymes with four
centuries of Dijkgraaf carpenters on the island; label it theme, not descent.

### Culemborg (Dijkgraaf × Jansen)
Lek town, first mentioned 1281, town rights 6 Dec 1318; cigar industry
from 1853 (Dresselhuys & Nieuwenhuijsen, "De Jonge Amerikanen" — one
founder had sailed to America at sixteen); Cadena factory 1873, **Trio
factory 1889** behind the Varkensmarkt house; three-month cigar-makers'
strike 1891; Dresselhuys built workers' housing from 1896 that became the
**Triowijk**; in Mar 1920 cigar makers won the first nationally binding
collective agreement (CAO) in the Netherlands.
https://koloniaalerfgoedtevoet.nl/culemborg/
https://cedarsmokestories.com/story/culemborg/ (secondary; use for colour,
verify dates against the colonial-heritage walk / municipal history)
Family link: Teun (1889) cigar maker at Trio/Imprimatur, family in
Culemborg by 1930; Jaap (1930) and Reggie (1932) both born Culemborg —
the town is where the Voorne-Putten and Culemborg/Tiel lines first share
a birthplace, a generation before Robbert.

### Hoorn / West-Friesland (Florijn × Rusting)
Hoorn station opened **20 May 1884** on the Zaandam–Hoorn line (extended
to Enkhuizen 6 Jun 1885, HSM operation), with lines to Medemblik (1887)
and Alkmaar/Heerhugowaard (1898); ProRail notes the station played a key
role in reviving a town isolated after Zuiderzee trade declined.
http://nl.wikipedia.org/wiki/Spoorlijn_Zaandam_-_Enkhuizen
https://nl.wikipedia.org/wiki/Station_Hoorn
https://www.prorail.nl/projecten/renovatie-perronkap-station-hoorn
Family link: Petrus Florijn's Zeeuws-Vlaanderen→Hoorn move coincides with
the railway's arrival (inference, **Possible** as motive); Bernardus
Florijn and father-in-law Teunis Rusting both Hollandsche Spoor
(**Probable**) — the family did not just use the new line, it staffed it.

### Ossenisse / Hontenisse / Hengstdijk (Florijn)
Zeeuws-Vlaanderen polder villages; Hengstdijk was its own gemeente until
1936 (search Hengstdijk, not only Hontenisse — round 4D). Endpoint moves
among the three are ≤5 km; the branch's one long move is the later jump
to Hoorn (≈158 km). Catholic labourers in a border polder world — the
confessional geography behind "Catholic, Hervormd, neither" (curated).

### Leiden (de Jong)
46 births, the largest hub; Lambertus bread baker, Jacobus Filippus pot
dealer, Jacobus Cornelis shoemaker — artisan Leiden, staying put:
Leiden→Leiderdorp ×2 is the branch's idea of moving. The de Jong wall
broke via a compiled tree (humanitarisme.nl), not via a place record.

### Amsterdam / Uithoorn (Noordholland)
Uithoorn tailors (Adri, Cornelis) → Amsterdam (Cornelia, Cornelis
Johannes, Anna Maria Helena all Amsterdam-born) → Winnipeg/Saskatchewan,
Canada 1923, Newton MA. Amsterdam is the family's emigration *funnel*:
every Noordholland diaspora endpoint starts from an Amsterdam birth.

### Lashburn / Maidstone / Waseca, Saskatchewan (Janus)
Prairie farm towns; six Janus children born Lashburn 1920s, Helena and
William dying Maidstone (≈22 km), Harry leaving for Vernon BC (736 km).
The second generation repeats both Dutch patterns at prairie scale:
stay-within-25-km, and one long jump west.

---

## 4. New interesting-point stories (NL/EN)

Format matches `curated.json` stories: titleNL/titleEN, nl, en, confidence,
branches, people (IDs verified against merged data 26 Dec 2026). None
duplicates the 26 curated titles. Grades are for the story as written.

### 4.1 Two South Bends
- confidence: Probable; branches: dijkgraaf; people: jacob-dijkgraaf-1892, henry-sucher, jacoba-ko-dijkgraaf-1928
- nl: De familie heeft twee South Bends en ze mogen niet worden samengevoegd: Jacob Dijkgraaf overleed in 1967 te South Bend, Washington, aan de Pacific, terwijl Henry Sucher, de man van Ko Dijkgraaf, in 1964 overleed te South Bend, Indiana, waar hij de herontwikkelingscommissie leidde. Zelfde plaatsnaam, 3.000 km ertussen.
- en: The family has two South Bends and they must not be merged: Jacob Dijkgraaf died in 1967 at South Bend, Washington, on the Pacific, while Henry Sucher, husband of Ko Dijkgraaf, died in 1964 at South Bend, Indiana, where he directed the redevelopment commission. Same town name, 3,000 km apart.

### 4.2 The carpenter who opened the sluice
- confidence: Possible; branches: dijkgraaf; people: []
- nl: Toen de Spanjaarden Brielle in april 1572 wilden heroveren, hakte stadstimmerman Rochus Meeuwisz onder vuur de Nieuwlandsluis open en zette het land onder water. Een paar kilometer verderop, te Oudenhoorn, leefde toen Crijn Leenderts Dijckgraaf, de vroegste naamdrager van de familie — timmerlieden op een eiland dat met water werd verdedigd. Thema, geen afstamming.
- en: When the Spanish tried to retake Brielle in April 1572, town carpenter Rochus Meeuwisz hacked open the Nieuwland sluice under fire and flooded the land. A few kilometres away at Oudenhoorn lived Crijn Leenderts Dijckgraaf, the family's earliest name-bearer — carpenters on an island defended with water. A theme, not a descent.

### 4.3 A factory district as an address
- confidence: Probable; branches: dijkgraaf, jansen; people: teunis-teun-dijkgraaf-1889
- nl: In Culemborg bouwde sigarenfabrikant Dresselhuys vanaf 1896 arbeiderswoningen om zijn makers aan de Trio-fabriek (1889) te binden, na de staking van 1891; de wijk heet nog steeds Triowijk. Teun Dijkgraaf, sigarenmaker uit Brielle, bracht zijn gezin rond 1930 naar diezelfde sigarenstad — werk trok hem 73 km, verreweg de langste verhuizing van zijn lijn tot dan toe.
- en: In Culemborg, cigar manufacturer Dresselhuys built workers' housing from 1896 to bind his makers to the Trio factory (1889) after the 1891 strike; the district is still called Triowijk. Teun Dijkgraaf, a cigar maker from Brielle, brought his family to that same cigar town around 1930 — work pulled him 73 km, by far his line's longest move to that date.

### 4.4 Children's birthplaces as a moving diary
- confidence: Probable; branches: dijkgraaf; people: teunis-teun-dijkgraaf-1889
- nl: Waar Teun en Aartje Dijkgraaf woonden, lees je aan hun kinderen: Delft 1915, 1916 en 1919, Brielle 1921 en 1922, weer Delft 1924 en 1927, Culemborg 1930 en 1932. Geboorteplaats is geen woonplaatsbewijs, maar negen kinderen maken samen een verhuisdagboek dat geen bevolkingsregister zo compact geeft.
- en: Where Teun and Aartje Dijkgraaf lived can be read from their children: Delft 1915, 1916 and 1919, Brielle 1921 and 1922, Delft again 1924 and 1927, Culemborg 1930 and 1932. A birthplace is not proof of residence, but nine children together make a moving diary no population register gives so compactly.

### 4.5 The station that revived Hoorn
- confidence: Probable; branches: florijn; people: bernardus-florijn, teunis-rusting
- nl: Station Hoorn opende op 20 mei 1884 en hielp een stad herleven die na het wegvallen van de Zuiderzeehandel geïsoleerd was geraakt. De Florijns kwamen in diezelfde jaren uit Zeeuws-Vlaanderen naar Hoorn — en Bernardus Florijn en zijn schoonvader Teunis Rusting werkten vervolgens zelf bij de Hollandsche Spoor. De familie gebruikte de nieuwe lijn niet alleen, ze bemande haar.
- en: Hoorn station opened on 20 May 1884 and helped revive a town left isolated after Zuiderzee trade declined. The Florijns arrived in Hoorn from Zeeuws-Vlaanderen in those same years — and Bernardus Florijn and his father-in-law Teunis Rusting then worked for the Hollandsche Spoor themselves. The family did not just use the new line, it staffed it.

### 4.6 Sisters in opposite directions
- confidence: Probable; branches: florijn; people: jacoba-florijn-rita, bernardina-florijn-diny, trees-florijn
- nl: Van Trees Florijns zussen ging Rita als non-verpleegster naar Suriname, naar het westen over de Atlantische Oceaan, en Diny als emigrant naar Australië, de andere kant van de wereld. Trees bleef — Hoorn, Amsterdam, Goes, Roermond — en werd de grootmoeder in Nederland. Eén Hoorns gezin, drie continenten.
- en: Of Trees Florijn's sisters, Rita went as a nun-nurse to Suriname, west across the Atlantic, and Diny emigrated to Australia, the other side of the world. Trees stayed — Hoorn, Amsterdam, Goes, Roermond — and became the grandmother in the Netherlands. One Hoorn family, three continents.

### 4.7 The hospital the sisters founded themselves
- confidence: Possible; branches: florijn; people: jacoba-florijn-rita
- nl: Als zuster Rita een Zuster van Liefde van Tilburg was, werkte zij in Paramaribo in een ziekenhuis dat haar congregatie zelf had gesticht: na een arbeidsconflict met het Militair Hospitaal richtten de zusters in 1916 het Sint Vincentius Ziekenhuis op, nadat de bevolking met een petitie had gevraagd hen te houden. In welk huis Rita precies werkte, is nog onbekend.
- en: If Sister Rita was a Sister of Charity of Tilburg, she worked in Paramaribo in a hospital her congregation had founded itself: after a labour conflict with the Military Hospital, the sisters opened Sint Vincentius Hospital in 1916, after the population petitioned to keep them. Which house Rita herself worked in is still unknown.

### 4.8 Two years where they sent you
- confidence: Possible; branches: florijn; people: bernardina-florijn-diny, johannes-potvliet
- nl: Wie na 1 april 1951 met het Nederlands-Australische migratieakkoord vertrok, kreeg de overtocht gesubsidieerd maar moest minstens twee jaar blijven en werken waar de Australische autoriteiten hem plaatsten, vaak eerst in een opvangcentrum als Bonegilla. Of Diny en Johannes Potvliet zo gingen, is onbekend — hun schip en jaar zijn nog niet gevonden.
- en: Anyone who left after 1 April 1951 under the Netherlands–Australia Migration Agreement had the passage subsidised but had to stay at least two years and work where the Australian authorities placed them, often starting in a reception centre such as Bonegilla. Whether Diny and Johannes Potvliet went that way is unknown — their ship and year have not yet been found.

### 4.9 A marriage in Winnipeg is not an arrival
- confidence: Probable; branches: dejong; people: cornelia-jacoba-noordholland, hendrik-janus
- nl: Cornelia Jacoba Noordholland trouwde op 13 maart 1919 te Winnipeg en boerde daarna bij Waseca, Saskatchewan. Dat huwelijk bewijst geen aankomst in Winnipeg: in 1919 kon een Nederlandse via Quebec, Halifax of zelfs New York binnenkomen en per trein naar het westen reizen. Haar schip staat misschien op een passagierslijst, misschien op een Form 30A-kaart — gevonden is het nog niet.
- en: Cornelia Jacoba Noordholland married at Winnipeg on 13 March 1919 and then farmed near Waseca, Saskatchewan. That marriage does not prove an arrival at Winnipeg: in 1919 a Dutchwoman could enter via Quebec, Halifax or even New York and travel west by rail. Her ship may be on a passenger list, or on a Form 30A card — it has not yet been found.

### 4.10 The son who came back in uniform
- confidence: Probable; branches: dejong; people: harry-janus, cornelia-jacoba-noordholland
- nl: Harry Janus, geboren te Lashburn, Saskatchewan, als zoon van de Amsterdamse Cornelia Jacoba, diende in de Tweede Wereldoorlog bij het Canadese Signal Corps in Engeland, Frankrijk, België, Holland en Duitsland. De emigratie van zijn moeder werd zo, één generatie later, een terugkeer — in uniform, naar het land dat zij in 1919 had verlaten.
- en: Harry Janus, born at Lashburn, Saskatchewan, son of Amsterdam-born Cornelia Jacoba, served in the Second World War with the Canadian Signal Corps in England, France, Belgium, Holland and Germany. His mother's emigration thus became, one generation later, a return — in uniform, to the country she had left in 1919.

### 4.11 Eleven kilometres, also on the prairie
- confidence: Probable; branches: dejong; people: helena-janus-pike, william-janus
- nl: Helena Janus werd geboren te Lashburn en overleed te Maidstone, Saskatchewan — 22 km verderop, als onderwijzeres en organiste. Zelfs in Canada herhaalde de familie haar Nederlandse patroon: de meeste verhuizingen binnen de 25 km, en af en toe één sprong over een oceaan.
- en: Helena Janus was born at Lashburn and died at Maidstone, Saskatchewan — 22 km away, a teacher and organist. Even in Canada the family repeated its Dutch pattern: most moves within 25 km, and now and then one jump across an ocean.

### 4.12 The engineer who may have no passenger list
- confidence: Possible; branches: dijkgraaf; people: jacob-dijkgraaf-1892, maria-sepulveda-y-montalvo
- nl: Jacob Dijkgraaf was machinist op de grote vaart. Als hij als bemanning in een Amerikaanse haven afmonsterde — of deserteerde — staat hij niet op een passagiersmanifest maar op een bemanningslijst. Dat verklaart misschien waarom zijn aankomst tussen de scheiding in 1929 en het huwelijk te Brooklyn in 1939 nog niet is gevonden.
- en: Jacob Dijkgraaf was a merchant-navy engineer. If he was discharged — or deserted — as crew in an American port, he will not be on a passenger manifest but on a crew list. That may explain why his arrival, between the 1929 divorce and the 1939 Brooklyn marriage, has not yet been found.

### 4.13 A city no road reaches
- confidence: Possible; branches: dijkgraaf; people: jacoba-ko-dijkgraaf-1928
- nl: Iquitos, waar Ko Dijkgraaf volgens de familietraditie in juli 2006 overleed, is de grootste stad van de Peruaanse Amazone en per weg onbereikbaar — alleen per rivier en vliegtuig, zo'n 3.700 km stroomopwaarts van de Atlantische Oceaan. Amerikaanse gegevens geven een woonadres bij Portland, Oregon. Welke plaats haar sterfplaats was, is nog niet opgehelderd; de afstand Brielle–Iquitos, 9.480 km, geldt alleen als de traditie klopt.
- en: Iquitos, where family tradition places Ko Dijkgraaf's death in July 2006, is the largest city of the Peruvian Amazon and unreachable by road — only by river and air, some 3,700 km upstream from the Atlantic. American records give a residence near Portland, Oregon. Which place was her place of death is unresolved; the Brielle–Iquitos distance, 9,480 km, holds only if the tradition is right.

### 4.14 Amsterdam, the funnel
- confidence: Probable; branches: dejong; people: cornelia-jacoba-noordholland, cornelis-johannes-noordholland, anna-maria-helena-noordholland
- nl: Alle Noordhollandse diaspora begint in Amsterdam: Anna Maria Helena naar Newton, Massachusetts, Cornelia Jacoba naar Saskatchewan, Cornelis Johannes in 1923 naar Canada, bestemming onbekend. De Uithoornse kleermakers werden Amsterdammers, en de Amsterdammers werden emigranten.
- en: All Noordholland diaspora begins in Amsterdam: Anna Maria Helena to Newton, Massachusetts, Cornelia Jacoba to Saskatchewan, Cornelis Johannes to Canada in 1923, destination unknown. The Uithoorn tailors became Amsterdammers, and the Amsterdammers became emigrants.

### 4.15 Same town, both lines
- confidence: Probable; branches: dijkgraaf, jansen; people: robbert-dijkgraaf, pia-de-jong
- nl: Jaap Dijkgraaf (1930) en Reggie Jansen (1932) werden allebei te Culemborg geboren — de Voorne-Puttense en de Culemborgs-Tielse lijn delen daar voor het eerst een geboorteplaats, een generatie vóór hun zoon Robbert (Ridderkerk, 1960). Pia, geboren te Roermond (1961), bracht de zuidelijke lijn erbij.
- en: Jaap Dijkgraaf (1930) and Reggie Jansen (1932) were both born at Culemborg — the Voorne-Putten and Culemborg/Tiel lines first share a birthplace there, a generation before their son Robbert (Ridderkerk, 1960). Pia, born at Roermond (1961), added the southern line.

---

## 5. What to fix / not publish (editor list)

1. Curated "11 km median" → qualify as median *among movers with known
   endpoints* (11.2 km, n=63 Dutch-internal); overall median incl.
   same-town is 0 km. (§1)
2. Curated "11 km / 9,480 km to Iquitos" → keep Iquitos qualifier; death
   place disputed Portland vs Iquitos. (§2.5)
3. "Canada twice" → do not imply Cornelis Johannes joined Cornelia in
   Saskatchewan; destination Unknown. (§2.1)
4. Two South Bends (WA 1967 vs IN 1964) — check every map/story label. (§2.2d)
5. Rita: congregation Probable-high, house/workplace Unknown; Diny:
   scheme/ship/city Unknown, not deceased. (§2.3–2.4)
6. Adri Zouave: no Mentana. (§2.6)
7. No ship, port or arrival year is known for *any* diaspora person in
   this batch; general routes (HAL, Form 30A, NAMA, KNSM) are context
   labelled Possible per person.

## 6. Exact next records (no orders/contact made)

- Canada: LAC passenger lists / Form 30A 1919 (Cornelia, under
  Noordholland/Janus) and 1923 (Cornelis Johannes, Noordholland/Fiereg);
  Manitoba marriage certificate Winnipeg 13 Mar 1919 (paid — permission
  needed, not ordered).
- USA: Brooklyn 1939 licence index → Kings licence (Jacob × Maria);
  1940 census; NARA T715 + crew lists; California Death Index (Job,
  Catharina); HAL booker index (Job/Ko, 1946–1960); Oregon death index
  Jul 2006 (Ko); South Bend Tribune obituary 31 Jul–5 Aug 1964 (Henry).
- Australia: NA emigration cards 2.05.159; NAA arrivals (Potvliet/Florijn).
- Suriname: Tilburg congregation necrology/mission lists; KNSM West-Indië
  klappers, Stadsarchief Amsterdam 30565.
- Internal: bevolkingsregister/gezinskaarten for Teun's Delft↔Brielle↔
  Culemborg moves; Hoorn gezinskaart WFA inv.65 (privacy-withheld).

## 7. Web references used this round (exact URLs)

- Canada passenger lists / Form 30A: https://www.canada.ca/en/library-archives/collection/research-help/genealogy-family-history/immigration/passenger-lists-1865-1935.html
- Dutch emigration overview: https://www.familysearch.org/en/wiki/Netherlands_Emigration_and_Immigration
- HAL / Zeeland emigration guide: https://www.zeeuwsarchief.nl/en/research-guide/zeeland-immigration-in-the-united-states-and-canada/
- HAL passenger lists 1900–1969: https://www.hollandamerica.com/blog/whats-new/explore-passenger-lists-from-early-1900s/
- Dutch–Australian migration / NAMA: https://dutchaustralianculturalcentre.com.au/daaag/dutch-australian-migration-history/
- Assisted Migration Agreement text: https://www.austlii.edu.au/cgi-bin/viewdoc/au/other/dfat/treaties/ATS/1957/4.html
- Zusters van Liefde Tilburg / Suriname mission: https://resources.huygens.knaw.nl/repertoriumzendingmissie/gids/organisatie/organisatie/organisatie/organisatie/2258320868
- Sint Vincentius Ziekenhuis: https://nl.wikipedia.org/wiki/Sint_Vincentius_Ziekenhuis_(Paramaribo) ; https://en.wikipedia.org/wiki/Sint_Vincentius_Hospital
- Iquitos: http://www.britannica.com/place/Iquitos ; https://www.cambridge.org/core/journals/urban-history/article/riverine-society-iquitos-and-the-precarious-urbanization-of-amazonia/8251E1B5ED43C292DB4C2C4668546450
- Brielle history: https://wanderingcities.com/netherlands/brielle/story/
- Culemborg Trio/Cadena: https://koloniaalerfgoedtevoet.nl/culemborg/ ; https://cedarsmokestories.com/story/culemborg/
- Hoorn railway: http://nl.wikipedia.org/wiki/Spoorlijn_Zaandam_-_Enkhuizen ; https://nl.wikipedia.org/wiki/Station_Hoorn ; https://www.prorail.nl/projecten/renovatie-perronkap-station-hoorn

*Negatives this round: no new person-specific diaspora record (ship,
arrival, naturalisation, Australian/Suriname entry) was web-indexed for
Cornelia, Cornelis Johannes, Anna/Martin, Jacob, Job, Ko, Diny or Rita
beyond rounds 3–4; the new material is the recomputed distances, the
route/scheme context with exact references, town histories, and the
15 stories above. No contact, no orders.*
