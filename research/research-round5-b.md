# Research round 5, batch B — unknown occupations, direct ancestors + spouses, born 1750–1950

Date: 26 Dec 2026. Evidence only: no beroep is inferred from spouse, children,
surname, poverty/tax class, or context. "Zonder beroep" is used only where a
record, index, or transcription actually says so, and is dated to that record.

## Scope and method

- Inputs read: `professions-*.json`, `research-round3-a.md` … `research-round3-d.md`,
  `research-round4-a.md` … `research-round4-d.md` (grep for
  beroep/occupation/patent/bevolking), `research-swarm-professions.md`, and
  `main-merged/data-{dejong,dijkgraaf,florijn,jansen}.json` + `curated.json`.
- "1750–1950" is interpreted as **born 1750–1950**. Undated spouses and
  ancestors born before 1750 are out of scope for this batch; if "lived during
  1750–1950" was intended, the target set is much larger and must be recomputed.
- Ancestry was computed on the union of father/mother/spouse links across
  duplicate person IDs in the branch files (naive merging breaks ancestry,
  e.g. `trees-florijn` has parents only in `data-florijn.json` while
  `pia-de-jong` points to her from `data-dejong.json`). Two missing referenced
  IDs were resolved as aliases: `jaap-dijkgraaf` = `jacob-jaap-dijkgraaf-1930`,
  `koos-de-jong` = `koos-noordholland-de-jong`. `robbert-dijkgraaf` has
  `mother: null` in the data but his note names Reggie Jansen as his mother, so
  `regina-cornelia-maria-jansen` was added manually to reach the Jansen branch.
- Result: 303 direct ancestors including Matthijs Roemer Dijkgraaf, 306
  ancestors + spouses. **59** of those, born 1750–1950, have no `occNL` in
  `main-merged` (dijkgraaf 21, dejong 12, florijn 14, jansen 12).
- Each target was searched on the open web by exact name + spouse/place +
  beroep/Profession/huwelijk/bevolkingsregister terms, including
  site-restricted GenealogieOnline "Profession" searches and children's
  marriage acts naming a parent's beroep, on top of the negative scope already
  recorded in `professions-*.json`, rounds 3–4, and the swarm professions pass.
- Confidence is **Probable** throughout the positives table: the evidence is
  compiled-tree transcriptions quoting acts/notarial material, or an archive
  index field, not original scans read in this round. Nothing is upgraded to
  Confirmed on that basis.

## Result in one line

**7 of 59 now have occupation evidence; 52 remain unknown** with a specific
breaker record named for each below. Of the 7, five are new this round
(Pieter Voogt, Leuntje Moerman, Abraham de Vriendt, Arij Moerman, Roelof
Dreef), one was already solved in the swarm pass but not yet in `main-merged`
(Adriana Pietertje Moerman), and one is upgraded (Jobje Warbout: dienstbode in
1834 before "zonder beroep" later).

## Positives — evidence table

| ID | Name (born) | occNL | occEN | category | confidence | Source |
|---|---|---|---|---|---|---|
| `pieter-willemsz-voogt` | Pieter Willemsz Voogt (1766) | bouwman | farmer (landbouwer) | agriculture | Probable | GenealogieOnline, Stamboom Blaak-van Eeden, quoting notarial material from an 1821 Zuidland estate context: "Pieter Voogt bouwman wonende op het eiland Rozenburg", named as executor/son-in-law; identity fits Pieter Willemsz Voogt (1766–1847), second wife Cornelia Jans Verburg (m. 2 Apr 1813 Oudenhoorn). https://www.genealogieonline.nl/en/stamboom-blaak-van-eeden/I1060.php — corroborating identity page: https://www.genealogieonline.nl/en/stamboom-wolffenbuttel/I500664.php |
| `leuntje-jacobsdr-moerman` | Leuntje Jacobsdr Moerman (1767) | bouwvrouw | female farmer | agriculture | Probable | Genealogie Mostert: "Profession: BOUWVROUW", born 8 Apr 1767 Rozenburg, married Pieter Voogt 16 Apr 1790 Rozenburg. No dated act is cited for the beroep itself, hence Probable. https://www.genealogieonline.nl/en/genealogie_mostert/I33682.php |
| `abraham-de-vriend-1769` | Abraham de Vriendt (1769) | zonder beroep (1836) | no occupation recorded (1836) | none | Probable | Transcribed Leiden marriage act no. 78, 28 Apr 1836, daughter Maria de Vriendt × Franciscus Jacobus Breedeveld: "Vader: Abraham de Vriendt, zonder beroep, wonende op de Sint Jacobsgracht te Leiden; Moeder: Maria Klaasje, overleden te Leiden, 11 februari 1829." Late-life status at ~66; not proof he never had a trade, so the occNL must stay dated. https://www.genealogieonline.nl/fr/genealogie-breedeveld/I99.php |
| `arij-corneliszn-moerman` | Arij Corneliszn Moerman (1776) | kleermaker (1818–1841) | tailor | crafts | Probable | Familie van der Krans: Arij Cornelisz. Moerman, baptised before 15 Feb 1776 Brielle, died 9 Nov 1846 Oostvoorne, parents Cornelis Ariensz. Moerman × Aaltje Jansd. Brouwer, wife Rebekka de Boer; "Profession: Kleermaker (1818-1841)." https://www.genealogieonline.nl/en/stamboom-familie-van-der-krans/I15118.php |
| `roelof-dreef` | Roelof Dreef (1777) | vilder | flayer (animal skinner) | crafts | Probable | MijnStambomen, Leiden Dreef family reconstruction: "Roelof DREEF (De Reef), vilder, geboren 1777, gedoopt (rk) op 21-02-1777 te Leiden, overleden op 10-05-1818 te Leiden", married (2) 10 Nov 1810 Leiden Catharina Kramp. No beroep is given for Catharina there. https://www.mijnstambomen.nl/leiden/dreef.htm |
| `jobje-warbout` | Jobje Warbout (1805) | dienstbode (1834); zonder beroep (1858–1867) | domestic servant; no occupation recorded later | domestic | Probable | Genealogie Mostert: Jobje Warbout, born 17 Oct 1805 Oostvoorne, daughter of Maarten Warbout × Pietertje Vermeulen, married Johan Jorrich Moerman 7 Oct 1834 Oostvoorne; "Profession: DIENSTBODE (1834), ZONDER BEROEP (1858-1867)." https://www.genealogieonline.nl/fr/genealogie_mostert/I34616.php — the 1858 "zonder" is independently in the SVP marriage index below. |
| `adriana-pietertje-moerman` | Adriana Pietertje Moerman (1835) | zonder beroep (1858) | no occupation recorded (1858) | none | Probable | Already found in `research-swarm-professions.md`, not yet in `main-merged`. BS Huwelijk Oostvoorne 25 May 1858, Pieter van Dijk (21, bouwknecht) × Adriana Pietertje Moerman (22): bride `Profession: "zonder"` (index truncates "zonder beroep"); same for mother of the bride Jobje Warbout and mother of the groom Adriana Voogt; both fathers arbeider. Streekarchief Voorne-Putten archive 094, Gemeente Oostvoorne, Huwelijken Oostvoorne (1853–1862), RegistryNumber 720, DocumentNumber 4. https://www.openarchieven.nl/svp:4B7771E1-F8FC-330C-E053-050011AC1609 |

Category note: "zonder beroep" is mapped to `none` here. Existing merged data
is inconsistent — e.g. Jobje van Dijk's "zonder beroep" sits under `domestic`
— and the swarm JSON also used `none`. Recommend normalising to `none` for a
dated "zonder beroep" with no other trade, and keeping `domestic` only where a
dienstbode/dienstmaagd beroep is actually recorded (as for Jobje Warbout).

## Patent / bevolking / marriage-index assessment

The three index routes named in the brief were each tested; none of them is
name-searchable for beroep on the open web for these people and places. This
is a documented access gap, not a negative finding about the people.

- **Patentregisters (patent tax, 1806–1893)** are not name-indexed on the open
  web. Searches for patentregister + Medemblik/Tiel/Brielle/Hontenisse/Leiden
  returned only general guides and inventories, no person-level hits.
  - Zeeuws Archief guide: patentregisters sit in the former-municipality
    archives at the Zeeland archive services; fields include name, address,
    beroep + nevenberoepen, omzet and klasse.
    https://www.zeeuwsarchief.nl/zoekgids/patentregisters/
  - Regionaal Archief Rivierenland (Tiel/Culemborg area): registers van
    patentschuldigen 1806–1894 survive for 16 of 38 old municipalities;
    transcription into the online person database has only just started
    (first 55 records online per the winter-2025 newsletter).
  - Patentrecht exempted e.g. doctors, officials, lawyers and office clerks,
    and farmers/labourers were also generally exempt — so absence from a
    patent register would not prove "no occupation" anyway.
  - Consequence: the patent route for Martinus Heijster / Joannes Bek /
    Roelof Ruijs (Tiel area), Anthonij Talboom / Elisabeth Talboom
    (Hontenisse/Hengstdijk), Frans Rusting (Medemblik), Dirk van Toledo
    (Brielle) and Bartholomeus Figelet / Abraham de Vriendt (Leiden) needs an
    archive person-database/form search or the scans themselves.
- **Bevolkingsregisters**: the indexes strip the beroep column. Concrete
  example: Frans Rusting (b. 1783 Medemblik) and Annetje Kalff (b. 1785
  Medemblik) are located in Bevolkingsregister Medemblik 4, 1850–1860
  (Westfries Archief archive 1701-15, inventory 4), in a household with Rijk
  Rusting (1825) and Maria Rusting (1809); the OpenArchieven page says "Zie de
  scan voor meer details" and lists no beroep.
  https://www.openarchieven.nl/wfa:706e928e-e0f9-dad0-fc77-033f4b71d178
  Same pattern for Wilhelmina Wageman in the Haarlem volkstelling 1839
  (Noord-Hollands Archief, archive 2295, inventory 2639): named, born Haarlem,
  no beroep in the index. https://www.openarchieven.nl/nha:4592616A-8266-4D42-AF8D-DB18089999B8
  The breaker in both cases is the scan, not another text search.
- **Marriage-act indexes** vary by archive. Streekarchief Voorne-Putten (SVP)
  marriage records carry a `Profession` field (see the 1858 Oostvoorne record
  above). Streekarchief Goeree-Overflakkee (SGO) and Haags Gemeentearchief
  records retrieved in the swarm pass did not, and bevolkingsregister index
  entries retrieved generally give name/birth only. Prior limits from the
  swarm pass also still apply: OpenArchieven API returned HTTP 429 then and
  was treated as a hard stop; `proxy.archieven.nl` act scans returned HTTP 403
  for e.g. the 1873 Koert × Romijn marriage.
- Search pollution warning: exact-name + beroep queries return large numbers
  of Nationaal Archief inventory pages stating that marriage acts *contain* a
  beroep. Those are descriptions of record types, not person evidence, and
  were discarded throughout.

## Useful negative / non-occupation evidence

- `elisabeth-hoogwerf`: marriage 20 Nov 1774 Mijnsheerenland to Teunis
  Meeldijk; gaarder entries put both in "3e Classe f 6" impost class. That is
  a tax/wealth class, not an occupation. Teunis's known beroep (boer) must not
  be transferred to her.
- `cornelia-van-bree`: marriage 18 Dec 1785 Poortugaal to Leendert Tempelaar;
  the couple belonged to the "Classis van onvermogende" (poor class) for the
  banns. Not an occupation.
- `hillegonda-van-haarlem`: NGV Rijnland articles (2022) on Hillegonda
  (1764–1834) and Catharina Kramp give her husband Hendrik Vorst as
  kamerbehangersknecht / broekemaker / broekemakersknegt and describe
  Hillegonda as very poor, but give no beroep for Hillegonda herself. Hendrik
  is not in the 59 (no birth year in merged data); incidental spouse finding
  only. https://www.ngv-afdelingen.nl/ryn/wp-content/uploads/2022/08/Medblad-NGV-Rijnland-78-2022-jan.pdf
- `gertrudis-zielhorst`: married Joannes Albertus Valkonet 1 May 1804
  Culemborg, buried 2 June 1810 Culemborg; his beroepen (schippersknecht,
  schipper, sjouwer, stoutwerker) are recorded, hers is not. Do not transfer.
- `pietertje-jansdr-vermeulen`: named without beroep in notarial summaries
  (1813/1818/1820, Oostvoorne, Hevering) and as mother in children's marriage
  acts (1833 Rockanje, 1838 Oostvoorne); husband Maarten Warbout was arbeider.
  Her daughters Jobje and Jannetje Warbout were dienstbode (1834/1838) — that
  must not be back-projected onto Pietertje.
- `cornelia-van-asch`: a compiled page lists her "Profession: Gedoopt in
  Medemblik" — a data-entry artefact, not a beroep. Discarded.
- `hester-romijn` exact dates (from swarm pass, not occupation): born 17 Jan
  1852 Stad aan 't Haringvliet, died 1 Nov 1898 Middelharnis; occupation
  still unknown because the SGO index strips profession and the 1873 marriage
  scan was unreadable (403).
- `cornelia-van-toledo` birth-date conflict (from swarm pass): Brielle
  bevolking gives 2 Jan 1819 vs tree/marriage index 3 Jan 1819; occupation
  still unknown.

## Same-name traps avoided

- Pieter Voogt "builder": one compiled snippet mistranslates his beroep as
  English "builder". The Dutch evidence says **bouwman** (farmer). Do not use
  builder/bouwer.
- Bartholomeus Figelet: a Nationaal Archief Oost-Indië suppletiefolio for a
  Bartholomeus Figelet, stamboeknummer 43364, is **not** established as the
  Leiden 1775–1846 man. Not used.
- Anna Maria Heiligers winkelierster: the Anna Maria Heiligers born 23 Sep
  1804 Bergen, winkelierster, died 1879 Wanssum, is a different woman from
  `anna-maria-heiligers-1821` (Haarlem). Not used.
- Cornelis Koert: Cornelis Koert 1847–1929 Dirksland and Cornelis Koert,
  landbouwer, Kattendijke 1869, are not Cornelis Koert 1848–1897 (per swarm
  file). Not used.
- Ariaantje Bakker zonder beroep (1844–1874) is Ariaantje Bakker born 1819
  Alblasserdam, not `ariaantje-dirks-bakker` (1756). Antje Knijn boerenmeid
  (1870) is Antje Knijn born 1843 Hensbroek, not `antje-pieters-knijn`
  (1760). Elisabeth Peeters landbouwster is Elisabeth Peeters 1817–1892
  Gierle/Lille, not `elisabeth-peeters` (1803). None used.

## Still unknown (52) — searched-negative scope and breaker record

Searched-negative scope for every row: exact-name web search with
spouse/place/beroep terms this round, plus the negative scope already recorded
in `professions-*.json` / rounds 3–4 / swarm pass where cited. "Breaker" is
the single most promising unread record; for pre-1811 (DTB-era) women it is
usually a child's civil marriage or death act naming the mother's beroep, or a
volkstelling/bevolking scan, since DTB entries rarely state a woman's beroep.

| Born | ID | Name | Breaker record |
|---|---|---|---|
| 1750 | `elisabeth-hoogwerf` | Elisabeth Cornelisdr Hoogwerf | Children's civil marriage/death acts naming mother's beroep; Mijnsheerenland gaarder class (3e Classe f 6) is tax class only |
| 1753 | `arendje-van-der-voorden` | Arendje Arijsdr van der Voorden | Children's Brielle-area civil acts; Brielle bevolking scan |
| 1753 | `cornelia-van-bree` | Cornelia Pietersdr van Bree | Children's civil acts (Poortugaal area); "onvermogende" class is not a beroep |
| 1753 | `cornelia-van-brunselaar` | Cornelia van Brunselaar | 's-Hertogenbosch death act 1852 / bevolking scan; prior web civil/population/patent index search negative (merged occSource) |
| 1756 | `ariaantje-dirks-bakker` | Ariaantje Dirks Bakker | Children's civil acts (Tool family, West-Friesland); DTB-era, no beroep in exact-name search |
| 1758 | `dirk-van-toledo` | Dirk Corneliszn van Toledo | Brielle patentregister scan (not name-indexed) / children's civil acts naming father's beroep |
| 1758 | `judoca-schelfhout` | Judoca Schelfhout | Hontenisse children's civil acts; Zeeuws patent/bevolking scans via municipal archive |
| 1760 | `antje-pieters-knijn` | Antje Pieters Knijn/Konijn | Pre-civil DTB only (c.1760–1789); children's civil acts (Koppes, Avenhorn area) |
| 1763 | `cornelia-van-asch` | Cornelia van Asch | Medemblik death act 21 Oct 1829 / children's marriage acts (Kalff); compiled "Profession" field is an artefact |
| 1764 | `hillegonda-van-haarlem` | Hillegonda van Haarlem | Leiden death act 1834 / children's civil acts; husband's beroepen known, hers not in NGV Rijnland articles |
| 1766 | `jannetje-aardrijk` | Jannetje Aardrijk | Leiden children's civil acts (Clavant); Leiden bevolking scan |
| 1768 | `maria-klaassen` | Maria Klaassen/Klaasse | Leiden death act 11 Feb 1829 (named in daughter's 1836 marriage act, no beroep given there) |
| 1771 | `catharina-kramp-sr` | Catharina Kramp sr | Leiden marriage act 10 Nov 1810 (beroep bruid) / death act; Dreef reconstruction gives none |
| 1775 | `bartholomeus-figelet` | Bartholomeus Figelet | Leiderdorp death act 1846 akte 7 full text (round 3 breaker); Leiden patent scan |
| 1777 | `johanna-maria-de-laar` | Johanna Maria van der Laar | Leiden children's civil acts (Figelet); no beroep in research files |
| 1779 | `elisabeth-jansdr-schuijtman` | Elisabeth Jansdr Schuijtman | Rozenburg children's civil acts (van Dijk); SVP index Profession field check |
| 1780 | `magcheltje-meeldijk` | Magcheltje Meeldijk | Children's civil acts (Dijkgraaf); SVP index Profession field check |
| 1780 | `rebekka-de-boer` | Rebekka/Rebecca de Boer | Oostvoorne children's marriage acts naming mother's beroep; husband's kleermaker record gives none for her |
| 1782 | `gertrudis-zielhorst` | Geertruida/Gertrudis Zielhorst | Culemborg burial 2 June 1810 is pre-civil; children's civil acts naming mother's beroep |
| 1782 | `jan-pietersz-van-dijk` | Jan Pietersz van Dijk | Rozenburg patent/bevolking scan; children's civil acts (SVP Profession field) |
| 1783 | `frans-rusting` | Frans Rusting | Medemblik bevolkingsregister 1850–1860 scan (WFA 1701-15 inv. 4) + Medemblik death akten 1859 (11 Jan / 7 Mar), both unread |
| 1784 | `wilhelmina-wageman` | Wilhelmina (Mijntje) Wageman | Haarlem volkstelling 1839 scan (NHA 2295 inv. 2639) / Haarlem marriage or death akte; index gives no beroep |
| 1785 | `annetje-kalff` | Annetje Kalff | Medemblik bevolkingsregister 1850–1860 scan (WFA 1701-15 inv. 4); m. 15 June 1805 Medemblik DTB, parents/death unfound |
| 1785 | `pietertje-jansdr-vermeulen` | Pietertje Jansdr Vermeulen | Oostvoorne children's marriage acts full text (1833/1834/1838) — transcriptions name her without beroep; bevolking scan |
| 1791 | `anthonij-talboom` | Anthonij Talboom | Hontenisse patentregister scan (Zeeuws municipal archive) / marriage act full text |
| 1797 | `anne-marie-de-vijlder` | Anne Marie de Vijlder | Hontenisse marriage act full text / children's civil acts |
| c.1800 | `johanna-de-laat` | Johanna de Laat | Escharen/Tiel-area marriage act full text; RAR patent transcription when available |
| c.1800 | `roelof-ruijs` | Roelof Ruijs | Escharen/Tiel-area marriage act full text; RAR patent register scan |
| 1803 | `elisabeth-peeters` | Elisabeth Peeters | Marriage act to Johannes Gerardus Heijster full text; children's Tiel civil acts |
| c.1804 | `wilhelmina-van-ham` | Wilhelmina van Ham | Tiel civil marriage act to Joannes Bek full text; Tiel bevolking household sheet |
| c.1806 | `joannes-bek` | Joannes/Johannus Bek | Tiel civil marriage act full text; RAR patent register scan (Tiel) |
| 1807 | `vrouwtje-hogendijk` | Vrouwtje Hogendijk | Medemblik marriage act 16 July 1826 full text / Medemblik death akte 1871 / bevolking scan; named without occupation as bride's mother 1863/1869 |
| 1810 | `anne-maria-van-der-linden` | Anne Maria van der Linden | Escharen marriage act 1 Aug 1842 full text (beroep bruid); died 17 Apr 1843 Escharen |
| 1810 | `tannetje-menheer` | Tannetje Menheer | Marriage act to Willem Koert 2 May 1845 Oude-Tonge full text (identity itself only "possible" in merged data) |
| 1811 | `arij-romeijn` | Arij Romeijn | Marriage act 30 Mar 1839 Stad aan 't Haringvliet full text (SGO index strips profession) |
| 1817 | `aaltje-arensman` | Aaltje Arensman | Same 1839 marriage act full text (beroep bruid); Stad aan 't Haringvliet death akte 1881 |
| 1819 | `cornelia-van-toledo` | Cornelia van Toledo | Brielle marriage act 5 Nov 1846 akte 029 full text; Brielle bevolking scan (birth 2 vs 3 Jan 1819 conflict) |
| 1821 | `anna-maria-heiligers-1821` | Anna Maria Heiligers | Haarlem bevolking/gezinskaart scan; daughter's Haarlem marriage bijlagen 1874 (mother's beroep/address) |
| 1823 | `elisabeth-talboom` | Elisabeth Talboom | Hontenisse/Hengstdijk marriage act full text; died 1866 Hengstdijk, death akte beroep field |
| 1826 | `aafje-van-der-veer` | Aafje van der Veer | Avenhorn marriage akte 24 Apr 1853 akte 4 / Akersloot marriage akte 23 Feb 1862 akte 1 full text (transcriptions give groom's beroep only) / Akersloot death 1898 akte 28 |
| 1834 | `martinus-heijster` | Martinus Heijster | Tiel civil marriage act to Helena Bek full text; Tiel bevolking household sheet; RAR patent transcription. Family trade (meubelmaker, per curated notes) must not be assigned without a record |
| 1836 | `elisabeth-de-vrind` | Elisabeth de Vrind | Leiden marriage akte 1 Dec 1858 (beroep bruid); died 22 Aug 1865 aged 29 |
| 1837 | `helena-bek` | Helena Bek | Tiel civil marriage act full text; Tiel death akte 1920 beroep field; bevolking household sheet |
| 1842 | `petronella-hermans` | Petronella Hermans | Marriage act to Francis Ruijs full text (Escharen area, beroep bruid) |
| 1848 | `cornelis-koert` | Cornelis Koert | Marriage act 4 Dec 1873 Stad aan 't Haringvliet (SGO 1123, Registry 1059, Doc 14) scan — index strips profession, scan previously 403 |
| 1852 | `hester-romijn` | Hester Romijn | Same 1873 marriage act scan (beroep bruid); Middelharnis death akte 1 Nov 1898 |
| 1856 | `aafje-koppes` | Aafje Koppes | Spanbroek marriage akte 4 Apr 1883 akte 1 full text (transcription gives groom broodbakker only) / Medemblik death 1899 akte 20 |
| c.1864 | `jacoba-johanna-koppies` | Jacoba Johanna Koppies | Hoorn marriage akte 19 Sep 1884 full text (beroep bruid), not yet read; named without occupation as groom's mother, Hoorn 27 June 1918 akte 39 |
| 1867 | `regina-ruijs` | Regina Ruijs | Marriage act to Johannes Jacobus Heijster full text; Tiel death akte 1935 beroep field |
| 1892 | `alida-maria-noordholland` | Alida Maria Noordholland | Amsterdam gezinskaart / CBG persoonskaart (ordered 25 Dec 2026, order 169127) |
| 1893 | `aartje-koert` | Aartje Koert | Marriage act 11 June 1914 Brielle — SVP index normally carries Profession, concrete check; CBG persoonskaart (order 169127) |
| 1893 | `veronica-rusting` | Veronica Catharina Rusting | Hoorn marriage akte 27 June 1918 akte 39 full text (beroep bruid) / Hoorn-Amsterdam gezinskaart; exact birth/death still unknown |

## Recommended next steps (in order of expected yield)

1. **SVP Profession-field checks** (index already carries the field):
   Aartje Koert × Teun Dijkgraaf, 11 June 1914 Brielle; Elisabeth Schuijtman /
   Magcheltje Meeldijk children's SVP marriage records.
2. **Act scans already located**: Koert × Romijn 4 Dec 1873 (SGO 1123/1059/14);
   Cornelia van Toledo 5 Nov 1846 Brielle akte 029; Elisabeth de Vrind Leiden
   1 Dec 1858; Jacoba Koppies Hoorn 19 Sep 1884; Veronica Rusting Hoorn
   27 June 1918 akte 39; Aafje van der Veer 1853/1862; Aafje Koppes 1883.
3. **Bevolking/volkstelling scans**: Medemblik 1850–1860 (WFA 1701-15 inv. 4)
   for Frans Rusting + Annetje Kalff; Haarlem volkstelling 1839 (NHA 2295
   inv. 2639) for Wilhelmina Wageman; Tiel household sheets for
   Heijster/Bek/Ruijs.
4. **CBG persoonskaarten** (order 169127, paid 25 Dec 2026) for Alida Maria
   Noordholland and Aartje Koert when delivered.
5. **Patent registers** only via archive person-database/form search or scans
   (RAR transcription just started; Zeeuws registers in municipal archives);
   remember the exemption classes before treating absence as evidence.
