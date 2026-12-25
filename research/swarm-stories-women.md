# Swarm stories — women / work / faith — 26 Dec 2026

New story cards only. Checked against the 25 existing stories in
`main-merged/curated.json` (Hij stierf op haar verjaardag; Dubbele
allianties; Sigaren op drie takken; Kleermakers overal; Water in het
bloed; De spoorwegfamilie; Vrouwen die werkten; Een naam, twee keer
gered; Canada, twee keer; Twee broers naar Rome; Zussen waaieren uit;
De lege vader; Teun bij de Imprimatur; Koos' waterbureau; Reggie's
plattegronden; Helena's brieven; Niet het gilde, maar het patent;
Leiden: bakkers, potten, schoenen; Anne Frank las haar tante; De
gebombardeerde school; Drie kusten; Dezelfde namen, steeds weer; Elf
kilometer; Katholiek, hervormd, niets; Negen kinderen) — none of the
cards below repeats those titles or their central claim; where a person
recurs, the angle is new and noted.

Sources read: `research-connections.md`, `research-siblings*.md`,
`research-innovative-institutions-church.md`, `research-round2-*.md`,
`research-round3-*.md`, `research-round4-*.md`, plus occupation fields
in `main-merged/data-*.json` / `professions-*.json` for id checking.
Person ids below were verified against `main-merged/data-dejong.json`,
`data-dijkgraaf.json`, `data-florijn.json`, `data-jansen.json`; people
named in text but absent from those files are flagged "no id in data".
Web/Delpher checks this round: "ringster" (Delpher 1933 cigar-industry
arbitration + old-occupations gloss), "dubbelaarster" (Leiden textile
glosses), Cornelia Uljee vergunninghoudster, Maria van Zuilenkom
stoelenmaaktster, Aldegonda Helena Jansen opzigster, Afra Florijn
Tilburg, Geertruida/Bep Heijster onderwijzeres, Théo Noordholland de
Jong iconografie — the last five returned no new person-level hit
(indexed-web negative only, not proof of absence).

Confidence scale as in the research files: Confirmed / Probable /
Possible / Family-stated. Evidence only; inference is labelled.

---

## 1. titleNL: Bep was ook onderwijzeres / titleEN: Bep taught too

- nl: "Van de vier dochters van Johannes Jacobus Heijster en Regina Ruijs in Tiel staan er drie voor de klas of aan het bureau: Geertruida als lerares, Bep als onderwijzeres bij haar huwelijk in 1929, en jongste zus Sis als katholiek psychologe en Margriet-columniste. Alleen oudste zus Regina Maria staat in 1931 als 'zonder beroep' in haar huwelijksakte. Reggie's moeder was dus zelf lerares voordat ze moeder van een grafisch vormgever werd."
- en: "Of the four daughters of Johannes Jacobus Heijster and Regina Ruijs in Tiel, three worked in classrooms or at a desk: Geertruida as a teacher, Bep as a schoolteacher at her 1929 marriage, and youngest sister Sis as a Catholic psychologist and Margriet columnist. Only eldest sister Regina Maria is recorded 'without occupation' in her 1931 marriage act. Reggie's mother, in other words, taught before she raised a graphic designer."
- confidence: Probable (Bep/Geertruida occupations index-level; Sis Confirmed elsewhere)
- people: `elizabeth-antonia-heijster`, `geertruida-johanna-heijster`, `regina-maria-heijster`, `francisca-catharina-heyster`
- branches: [jansen]
- evidence: Bep onderwijzeres, marriage 13 Nov 1929 Tiel, Gelders Archief index (OpenArchieven gld:CA72FC52-D2FE-43EF-B030-5F71C97B608F, via professions-jansen.json); Regina Maria zonder beroep, BS Huwelijk Tiel 15 Apr 1931 akte 19; sibship research-siblings-dijkgraaf-jansen.md §4. New angle vs "Vrouwen die werkten", which names Geertruida/Afra as teachers but not Bep.

## 2. titleNL: Leidse textielvrouwen / titleEN: Leiden textile women

- nl: "Achter de Leidse bakkers en pottenkooplieden werkten vrouwen in de textiel: Maria de Vriendt was dubbelaarster — zij voegde draden samen of naaide voeringen — Elisabeth Clavan spinster bij haar huwelijk in 1829, en Hendrika Figelet en Maria Cornelia Duijkers naaister. Hun beroepen staan in huwelijksakten, niet in familieverhalen. Leiden was een textielstad, en deze boom ook."
- en: "Behind Leiden's bakers and pot-dealers, women worked in textiles: Maria de Vriendt was a dubbelaarster — joining threads or sewing linings — Elisabeth Clavan a spinner at her 1829 marriage, and Hendrika Figelet and Maria Cornelia Duijkers seamstresses. Their occupations survive in marriage acts, not family stories. Leiden was a textile city, and so was this tree."
- confidence: Probable
- people: `maria-de-vriendt-1802`, `elisabeth-clavan`, `hendrika-figelet`, `maria-cornelia-duijkers`
- branches: [dejong]
- evidence: research-round3-a.md §§3–4 (Maria dubbelaarster, m.1827/1836; Elisabeth spinster, m. Abraham de Vrind 10 Dec 1829 akte 234); data-dejong.json occ fields; dubbelaarster gloss: Leiden textile occupation, thread-doubling/lining-sewing (web check 26 Dec 2026). Distinct from "Leiden: bakkers, potten, schoenen".

## 3. titleNL: Dagloonsters, journalières / titleEN: Day-labouring women

- nl: "In Zeeuws-Vlaanderen heet het werk van vrouwen dagloonster, in Franse akten journalière: Anna Catharina Florijn als werkvrouw, Jeanne Seij, en de zussen Maria en Josina Florijn. Maria stierf op 21 december 1882, 28 jaar oud; Josina, met acht kinderen, op 21 december 1940, 84 jaar oud — dezelfde kalenderdag, 58 jaar uit elkaar. Dagloon was geen bijbaan maar het beroep dat de akte vermeldt."
- en: "In Zeeuws-Vlaanderen women's work is recorded as dagloonster, journalière in French acts: Anna Catharina Florijn as a workwoman, Jeanne Seij, and sisters Maria and Josina Florijn. Maria died on 21 December 1882, aged 28; Josina, mother of eight, on 21 December 1940, aged 84 — the same calendar day, 58 years apart. Day labour was not a side job but the occupation the act records."
- confidence: Probable (compiled-tree level)
- people: `anna-catharina-florijn-1774`, `jeanne-seij`, `maria-florijn-1854`, `josina-judoca-florijn`
- branches: [florijn]
- evidence: research-siblings-florijn.md §4 (Maria twin 1854 dagloonster d.21 Dec 1882 Hengstdijk; Josina dagloonster m.21 Jan 1881, eight children, d.21 Dec 1940 Nijmegen; Anna Catharina werkvrouw/dagloonster §5); data-florijn.json occ fields.

## 4. titleNL: Dienstbode, een eeuw lang / titleEN: Domestic service, a century long

- nl: "Sara Tempelaar was dienstbode rond 1800, Ariaantje Voogt dienstmaagd in 1830, Dorothea Heiligers dienstbode bij haar huwelijk in Haarlem in 1874, en Jo Dijkgraaf nog dienstbode in de twintigste eeuw. Vier generaties, drie takken, hetzelfde beroep: inwonend werken in andermans huis. Het is het meest voorkomende vrouwenberoep in deze boom."
- en: "Sara Tempelaar was a domestic servant around 1800, Ariaantje Voogt a maidservant in 1830, Dorothea Heiligers a servant at her Haarlem marriage in 1874, and Jo Dijkgraaf still a servant in the twentieth century. Four generations, three branches, the same occupation: living in and working in someone else's house. It is the commonest women's occupation in this tree."
- confidence: Probable (Ariaantje Confirmed in data; others Probable)
- people: `sara-tempelaar`, `ariaantje-voogt`, `dorothea-heiligers`, `johanna-maria-dijkgraaf-1919`
- branches: [dijkgraaf, dejong]
- evidence: data-dijkgraaf.json / data-dejong.json occ fields and notes (Ariaantje dienstmaagd 1830; Dorothea m. Haarlem 19 Aug 1874, research-siblings-dejong.md §5); research-siblings-dijkgraaf-jansen.md §1 (Jo dienstbode).

## 5. titleNL: Ringster en Bijenkorf / titleEN: Cigar bands and the Bijenkorf

- nl: "Elly Dijkgraaf was ringster — in de sigarenindustrie bracht een ringster de bandjes om de sigaren aan, werk dat in 1933 zelfs in een arbitrage over vrouwenlonen voorkomt — en daarnaast dienstbode. Haar oudste zus Hester was serveerster bij de Bijenkorf. De dochters van sigarenmaker Teun werkten dus aan de sigaar én in het warenhuis."
- en: "Elly Dijkgraaf was a ringster — in the cigar industry a ringster applied the bands around cigars, work that appears in a 1933 arbitration over women's wages — and also a domestic servant. Her eldest sister Hester was a waitress at the Bijenkorf department store. Cigar-maker Teun's daughters thus worked on the cigar and in the department store."
- confidence: Probable (occupations Probable; ringster meaning Confirmed as a trade term, which industry Elly worked in is not proven)
- people: `aaltje-elly-dijkgraaf-1922`, `hester-dijkgraaf-1915`
- branches: [dijkgraaf]
- evidence: research-siblings-dijkgraaf-jansen.md §1; research-round3-c.md §3; Delpher, Rechterlijke beslissingen Wet op de Arbeidsovereenkomst 1933 (ringster in cigar factory, wage arbitration) https://www.delpher.nl/nl/tijdschriften/view?identifier=MMKB16:003967045:00007&coll=dts — do not state Elly's factory or industry as fact (shoe-factory ringsters also existed). New angle vs "Negen kinderen", which lists marriages, not jobs.

## 6. titleNL: De vergunning stond op haar naam / titleEN: The licence was in her name

- nl: "Cornelia Uljee, getrouwd met sigarenmaker en later kastelein Martinus Heruer, staat in 1918 als vergunninghoudster te boek in Leiden — waarschijnlijk de drankvergunning van de herberg, op haar naam. In Medemblik was Antje Tool, dochter van tapper Teunis Tool, winkelierster bij haar huwelijk in 1863. Vergunning en winkel: vrouwen als juridisch gezicht van het bedrijf."
- en: "Cornelia Uljee, married to cigar-maker turned innkeeper Martinus Heruer, is recorded in Leiden in 1918 as a licence-holder — probably the inn's drinks licence, in her name. In Medemblik, Antje Tool, daughter of tavern-keeper Teunis Tool, was a shopkeeper at her 1863 marriage. Licence and shop: women as the legal face of the business."
- confidence: Probable (licence = inn licence is inference, labelled)
- people: `cornelia-uljee`, `martinus-laurens-heruer`, `teunis-tool` (Antje Tool: no id in data — do not link `adriana-tool`, a different daughter)
- branches: [dejong, florijn]
- evidence: GenealogieOnline Van Rijn I195358 (Cornelia 1852–1918, profession 1918 vergunninghoudster; husband sigarenmaker, later kastelein) https://www.genealogieonline.nl/en/stamboom-van-rijn/I195358.php; professions-florijn.json source note (Antje winkelierster, m.23 May 1863 Medemblik).

## 7. titleNL: Stoelenmaaktster / titleEN: The chair-maker

- nl: "Maria van Zuilenkom uit Culemborg was stoelenmaaktster, dochter van arbeidster Antonia van Hesteren en visverkoper Jan van Suijlekom. Na haar eerste huwelijk trouwde zij in 1875 met Paulus Salari, rietdekker én stoelenmaker. Moeder arbeidster, dochter stoelenmaaktster, tweede man stoelenmaker: het vak liep door het huishouden, niet alleen door de mannelijke lijn."
- en: "Maria van Zuilenkom of Culemborg was a chair-maker, daughter of labourer Antonia van Hesteren and fish-seller Jan van Suijlekom. After her first marriage she married Paulus Salari in 1875, a thatcher and chair-maker. Labouring mother, chair-making daughter, chair-making second husband: the trade ran through the household, not only down the male line."
- confidence: Probable
- people: `maria-van-zuilenkom-1822`, `antonia-van-hesteren` (Paulus Salari, Willem Pin: no id in data)
- branches: [jansen]
- evidence: research-siblings-dijkgraaf-jansen.md §3 (Maria 1822–1898 stoelenmaaktster, m. Willem Pin 1848, Paulus Salari 9 Jul 1875; explicitly NOT Johannes Jansen's wife — keep that exclusion); web check confirms Peek tree I5621 + Salari occupations. Antonia arbeidster, marriage 24 Nov 1821 Culemborg (data-jansen.json occSource).

## 8. titleNL: Opzigster en opzigter der wezen / titleEN: The supervisors

- nl: "Aldegonda Helena Jansen staat in het Vlissingse bevolkingsregister 1851–1855 als opzigster; haar man Henricus Corn was rijksfortwachter en opzigter der wezen. Welke instelling zij opzichtigde, is nog onbekend — maar het paar hield samen toezicht, hij over wezen en een fort, zij over iets dat het register niet noemt. Toezicht als vrouwenwerk, halverwege de negentiende eeuw."
- en: "Aldegonda Helena Jansen appears in the Vlissingen population register 1851–1855 as a female supervisor (opzigster); her husband Henricus Corn was a state fort guard and supervisor of orphans. Which institution she supervised is still unknown — but the couple supervised together, he over orphans and a fort, she over something the register does not name. Supervision as women's work, in the mid-nineteenth century."
- confidence: Probable (occupations index/Probable; pairing is documented marriage, shared workplace is not claimed)
- people: `aldegonda-helena-jansen`, `henricus-corn-1796`
- branches: [jansen]
- evidence: data-jansen.json occSource (Vlissingen bevolkingsregister, Zeeuws Archief 7434 inv.466 fol.12); research-round3-b.md §8 (Henricus rijksfortwachter/opzigter der wezen Probable); m.6 Aug 1836 's-Hertogenbosch akte 125.

## 9. titleNL: Zonder beroep / titleEN: Without occupation

- nl: "Van Alida Maria Noordhollands zussen is elk zwagerberoep gedateerd — sigarenmaker, leerling-machinist, zandvormer, fourier — maar geen enkel eigen beroep van de zussen zelf staat vast in de geïndexeerde bronnen. Hun huwelijksakten vermelden een beroep of 'zonder beroep'; die akten zijn nog niet gelezen. 'Zonder beroep' betekent hier: niet opgeschreven, niet niet-gewerkt."
- en: "For Alida Maria Noordholland's sisters, every brother-in-law's occupation is dated — cigar-maker, apprentice machinist, sand moulder, infantry quartermaster — but not one sister's own occupation is documented in indexed sources. Their marriage acts state an occupation or 'without occupation'; those acts have not yet been read. Here 'without occupation' means unwritten, not unworked."
- confidence: Probable (absence is scoped to indexed sources)
- people: `alida-maria-noordholland`, `dorothea-alida-noordholland`
- branches: [dejong]
- evidence: research-round3-a.md §5 professions summary verbatim in substance; marriage acts 1901/1907/1916/1916/1926 named as breakers. Do not fill with huisvrouw.

## 10. titleNL: Machinestikster, moeder van een journalist / titleEN: Machine-stitcher, mother of a journalist

- nl: "Johanna Dorothea Reekers, geboren in Amsterdam in 1908, was machinestikster — naaiwerk aan de machine, een generatie na de handnaaisters van Leiden. Haar zoon Jan Donkers werd journalist en stelde de kwartierstaat samen die de Noordholland-lijn documenteert. Van machinestikster naar gedrukte stamboom in één generatie."
- en: "Johanna Dorothea Reekers, born in Amsterdam in 1908, was a machine-stitcher — sewing by machine, a generation after Leiden's hand seamstresses. Her son Jan Donkers became a journalist and compiled the pedigree chart that documents the Noordholland line. From machine-stitching to a printed family tree in one generation."
- confidence: Probable
- people: `johanna-dorothea-reekers`, `jan-donkers`, `dorothea-alida-noordholland`
- branches: [dejong]
- evidence: data-dejong.json occ/note fields; research-round3-a.md §5.4 (Johanna Dorothea 1908 machinestikster).

## 11. titleNL: Snoepwinkel en vijf loopbanen / titleEN: A sweet shop and five careers

- nl: "In Brits-Columbia werkte Dorothy Janus rond 1950 in een snoepwinkel, waar zij Lil aan haar broer Harry voorstelde. Een generatie later gaf Ellen Pike les in vijf Saskatchewan-plaatsen, was medewerkster van een provinciaal parlementslid, boerin en Hereford-veehoudster, en muzieklerares. De Canadese tak draait op vrouwen die van beroep bleven wisselen."
- en: "In British Columbia, Dorothy Janus worked in a sweet shop around 1950, where she introduced Lil to her brother Harry. A generation later Ellen Pike taught in five Saskatchewan towns, worked as constituency assistant to an MLA, farmed and raised Hereford cattle, and taught music. The Canadian branch runs on women who kept changing jobs."
- confidence: Probable (Dorothy) / Confirmed (Ellen, obituary)
- people: `dorothy-janus`, `ellen-pike-oddan`
- branches: [dejong]
- evidence: professions-dejong.json sources (Lil Szkwarek obituary via research-janus.md; McCaw Funeral Service obituary, Phoebe 'Ellen' Oddan). New angle vs "Canada, twee keer" / "Helena's brieven" (Helena herself not the subject here).

## 12. titleNL: Peetouders in een kring / titleEN: Godparents in a circle

- nl: "Helena Bek werd op 26 december 1837 geboren en de volgende dag gedoopt in de Sint-Dominicus in Tiel, met haar moeders verwanten Bartelomeus en Maria van Ham als peetouders. Dertig jaar later, op 12 september 1868, stonden Helena's eigen ouders Joannes Bek en Wilhelmina van Ham als peetouders bij haar zoon. In 1832–1833 sponsorden Bek en Van Ham elkaars kinderen in beide richtingen: twee ingehuwde sibships, zichtbaar in de peetouderkolom."
- en: "Helena Bek was born on 26 December 1837 and baptised the next day at St Dominicus in Tiel, with her mother's kin Bartelomeus and Maria van Ham as godparents. Thirty years later, on 12 September 1868, Helena's own parents Joannes Bek and Wilhelmina van Ham stood as godparents to her son. In 1832–1833 Bek and Van Ham sponsored each other's children in both directions: two intermarried sibships, visible in the godparent column."
- confidence: Confirmed (transcription)
- people: `helena-bek`, `joannes-bek`, `wilhelmina-van-ham`, `johannes-jacobus-heijster`
- branches: [jansen]
- evidence: research-innovative-institutions-church.md §2 + site-ready text; research-siblings-connections.md §2 items 2, 3, 9; Tiel St Dominicus doopboek transcriptions 1831–1852 / 1867–1889.

## 13. titleNL: Oom en tante aan de doopvont / titleEN: Uncle and aunt at the font

- nl: "Toen Elisabeth Heijster in 1868 een zoon kreeg, Wilhelmus, doopten haar broer Martinus en schoonzus Helena Bek hem mee als peetouders in de Sint-Dominicus in Tiel. Het register noteert bij latere kinderen van Elisabeth zelfs een vermoeden van bigamie in het Latijn. De parochie was tegelijk moreel registrateur en vangnet: de familie stond aan de doopvont."
- en: "When Elisabeth Heijster had a son, Wilhelmus, in 1868, her brother Martinus and sister-in-law Helena Bek stood as his godparents at St Dominicus in Tiel. For Elisabeth's later children the register even notes a suspicion of bigamy, in Latin. The parish was moral registrar and safety net at once: the family stood at the font."
- confidence: Confirmed (transcription) — editor caution: sensitive, descendants may exist; publish the godparent fact, consider omitting the bigamy note
- people: `elizabeth-heijster-1838`, `willem-heijster-1868`, `martinus-heijster`, `helena-bek`
- branches: [jansen]
- evidence: research-innovative-institutions-church.md §2 (Wilhelmus b./bapt. 9 May 1868; Henrica 16 Feb 1878 note "propter dubium bigamiae probabiliter spurio"); research-siblings-connections.md §2 item 4. Willem later barbier, m.1892 Valburg (data-jansen.json).

## 14. titleNL: De weesboeken van Axel / titleEN: The Axel orphan books

- nl: "In oktober 1747 meldde Jan Florijn van de Stoppeldijkpolder de dood van zijn vrouw Elisabeth van Doesselaar bij de weeskamer van Axel, die hun zes kinderen noteerde — Maria, Jan, Elisabeth, Andrisina, Cornelis en Pieter van elf — en Jan van Doesselaar als voogd aanstelde over huis, schuur en stal. In 1757 deed weduwe Pieternella Kriekaart hetzelfde voor haar vier kinderen. De weeskamer was geen armenhuis maar eigendomsrecht voor minderjarigen, en weduwen waren de aangevers."
- en: "In October 1747 Jan Florijn of the Stoppeldijkpolder reported his wife Elisabeth van Doesselaar's death to the Axel orphan chamber, which recorded their six children — Maria, Jan, Elisabeth, Andrisina, Cornelis and Pieter, aged eleven — and appointed Jan van Doesselaar guardian over house, barn and stable. In 1757 widow Pieternella Kriekaart did the same for her four children. The orphan chamber was not a poorhouse but property law for minors, and widows were the declarants."
- confidence: Confirmed as records; Pieter's identification as father-of-the-line Probable
- people: `elisabeth-van-doesselaar`, `jan-florijn-1692` (Pieternella Kriekaart: no id in data)
- branches: [florijn]
- evidence: research-innovative-institutions-church.md §5a (Weesboeken Axel deel 835 fol.193v; deel 837 fol.130v; deel 838 fol.115); research-siblings-florijn.md §6.

## 15. titleNL: Wie voedde hen op? / titleEN: Who raised them?

- nl: "Francina Maria Valkonet was drie toen beide ouders in 1848 in Culemborg stierven, zes weken na elkaar, met een babybroertje van vijf maanden; zij werd naaister en leefde tot 1904. Aartje Koert was vier of vijf toen zij rond 1897–1898 in Ooltgensplaat wees werd; zij kreeg later negen kinderen. Wie hen opvoedde, is voor beiden nog onbekend — de armenzorglijsten en bevolkingsregisters die het zouden zeggen, staan niet online."
- en: "Francina Maria Valkonet was three when both parents died in Culemborg in 1848, six weeks apart, leaving a five-month-old baby brother; she became a seamstress and lived until 1904. Aartje Koert was four or five when she was orphaned around 1897–1898 in Ooltgensplaat; she later had nine children. Who raised either girl is still unknown — the poor-relief lists and population registers that would say are not online."
- confidence: Probable-high (civil dates); carer Unknown — do not invent a weeshuis
- people: `francina-maria-valkonet`, `aartje-koert`
- branches: [jansen, dijkgraaf]
- evidence: research-innovative-institutions-church.md §5b–c (Valkonet deaths 17 May / 30 Jun 1848, 13 children, mortality cluster; Aartje b.31 Mar 1893 Ooltgensplaat, no indexed armenzorg record). Distinct from "De lege vader" and "Negen kinderen".

## 16. titleNL: Moederloos op haar vijfde / titleEN: Motherless at five

- nl: "Veronica Catharina Rusting was ongeveer vijf toen haar moeder Aafje Koppes in 1899 stierf; haar broertje Gerardus was in 1893 al op drie maanden overleden, en of Veronica zijn tweeling was, is juist verzwakt als hypothese. Haar vader Teunis, bakker en later besteller bij de Hollandsche Spoor, bleef achter met Richardus, Catharina en Veronica. Of hij hertrouwde en waar de kinderen opgroeiden, is onbekend."
- en: "Veronica Catharina Rusting was about five when her mother Aafje Koppes died in 1899; her baby brother Gerardus had already died in 1893 at three months, and whether Veronica was his twin is a weakened hypothesis. Her father Teunis, baker and later Hollandsche Spoor deliveryman, was left with Richardus, Catharina and Veronica. Whether he remarried and where the children were raised is unknown."
- confidence: Probable; twin claim must not be stated
- people: `veronica-rusting`, `aafje-koppes`, `teunis-rusting`, `gerardus-antonius-rusting`
- branches: [florijn]
- evidence: research-siblings-florijn.md §3 (Aafje d.1899; Gerardus 17 Feb–27 May 1893 Medemblik akten 9/42; twin hypothesis weakened); research-round2-d.md §5; research-round3-d.md §3.

## 17. titleNL: In het kloosterregister, geen non / titleEN: In the convent register, not a nun

- nl: "Afra Florijn staat in het Tilburgse bevolkingsregister 1921–1939 in het deel 'Kloosters, gestichten en kazernes', tussen 25 vrouwen — maar de familie zegt uitdrukkelijk: lerares, geen non, waarschijnlijk kweekschool of internaat van zusters. Haar zus Rietje werkte volgens de familie in een 'hervorm winkel', een onzekere lezing. Katholieke dochters, één in het kloosterregister zonder non te zijn, één misschien in een hervormde winkel."
- en: "Afra Florijn appears in the Tilburg population register 1921–1939 in the volume 'Convents, institutions and barracks', among 25 women — but the family says explicitly: teacher, not a nun, probably a sisters-run teacher-training school or boarding school. Her sister Rietje worked, family says, in a 'hervorm winkel' (Reformed shop), an uncertain reading. Catholic daughters, one in the convent register without being a nun, one perhaps in a Reformed shop."
- confidence: Family-stated + index (Afra); Possible (Rietje reading — do not publish as settled)
- people: `afra-florijn`, `maria-veronica-florijn-rietje`
- branches: [florijn]
- evidence: research-siblings-florijn.md §§1.2, 1.5; research-siblings-connections.md §§3.4, do-not-state list; RAT 0918 inv.0074 folio 112 https://www.openarchieven.nl/rat:db641d71-06e7-c118-5cec-f46db8ae4421/en. New angle vs "Zussen waaieren uit".

## 18. titleNL: Trouwen naast de gebombardeerde school / titleEN: Married beside the bombed school

- nl: "Trees Florijn trouwde burgerlijk met Koos in Amsterdam op 17 mei 1956, maar kerkelijk pas op 29 november 1957, in de Sint-Ritakerk in Amsterdam-Noord. Die kerk stond naast het Sint-Rosaklooster met de Sint-Rosaschool, Trees' school die op 17 juli 1943 was gebombardeerd. Achttien maanden tussen stadhuis en kerk, en de kerk naast haar gebombardeerde school."
- en: "Trees Florijn married Koos civilly in Amsterdam on 17 May 1956, but in church only on 29 November 1957, at St Rita's in Amsterdam-Noord. That church stood beside the Sint-Rosa convent and its Sint-Rosa school, Trees's school that was bombed on 17 July 1943. Eighteen months between town hall and church, and the church beside her bombed school."
- confidence: Probable (family-stated dates/place; school–convent–church adjacency documented)
- people: `trees-florijn`, `koos-noordholland-de-jong`
- branches: [florijn, dejong]
- evidence: research-siblings-connections.md §1.6 (civil 17 May 1956, church 29 Nov 1957 St Rita); research-innovative-institutions-church.md §3 (Sint-Rosaschool part of Sint-Rosaklooster beside Sint-Ritakerk, rijksmonument 498729, bombed 17 Jul 1943). Reason for the 18-month gap: Unknown — do not invent. New link between "De gebombardeerde school" and "Katholiek, hervormd, niets", not a repeat of either.

## 19. titleNL: Paapsch vader, hervormde zoon / titleEN: Catholic father, Reformed son

- nl: "Jan Jillis Valkenet, geboren in Culemborg in 1759, werd beurtschipper op Rotterdam — maar eerst leerling in het kleermakersgilde in 1771 en later in het schippersgilde in 1791. Zijn katholieke vader, in de bron 'paapsch' genoemd, stemde in met een hervormde opvoeding van zijn zoon. Geloof als onderhandeling binnen één huishouden, een eeuw voor de gemengde huwelijken in deze boom."
- en: "Jan Jillis Valkenet, born in Culemborg in 1759, became a scheduled barge skipper to Rotterdam — but first an apprentice in the tailors' guild in 1771 and later in the skippers' guild in 1791. His Catholic father, called 'paapsch' in the source, consented to his son's Reformed upbringing. Faith as negotiation inside one household, a century before this tree's mixed marriages."
- confidence: Possible kin (do not merge into the direct line); facts Probable as compiled
- people: `jan-jillis-valkenet`
- branches: [jansen]
- evidence: data-jansen.json note/occ fields; research-connections.md faith card source line; wider Culemborg cluster, likely son of Johannes Fredericus Valkenet × Wilhelmina van Swol, unproven. Distinct from "Niet het gilde, maar het patent" (this man is in two guilds) and "Katholiek, hervormd, niets" (collateral detail not in that card's text).

## 20. titleNL: Schoolmeester, kerkvoogd, armmeester / titleEN: Schoolmaster, churchwarden, poor-master

- nl: "Adam van Toledo was in Oudenhoorn wagenmaker, schoolmeester, kerkvoogd en armmeester tegelijk — ambacht, onderwijs en armenzorg in één persoon. Andries Snijder was ouderling te Oudenhoorn en Arie Meeldijk zat in 1757 in de kerkenraad voor de diakonie. Op Voorne-Putten was geloof ook werk: onbetaald bestuur over kerk, school en armen."
- en: "Adam van Toledo in Oudenhoorn was wainwright, schoolmaster, churchwarden and poor-master at once — craft, teaching and poor relief in one person. Andries Snijder was an elder at Oudenhoorn and Arie Meeldijk sat on the church council for the diaconate in 1757. On Voorne-Putten faith was also work: unpaid governance of church, school and poor."
- confidence: Probable
- people: `adam-van-toledo`, `andries-snijder`, `arie-meeldijk`
- branches: [dijkgraaf]
- evidence: data-dijkgraaf.json occ fields; research-round4-c.md §§12–13 (Adam wagenmaker/schoolmeester/kerkvoogd/armmeester Oudenhoorn, moved 1666).

## 21. titleNL: Maria in het midden / titleEN: Maria in the middle

- nl: "Bijna elke Florijn-dochter van Bernardus en Veronica draagt Maria als tweede naam — Afra Anna Maria, Anna Antonia Maria, Bernardina Theresia Maria — en in Saskatchewan kregen ook de Janus-zonen Maria of Marie mee: Dionysius Hendrik Maria, Harry Maria, William Marie. Valkonet-dochters in Culemborg dragen het eveneens. Maria reisde mee van Hoorn en Culemborg naar de Canadese prairie, voor dochters én zonen."
- en: "Almost every Florijn daughter of Bernardus and Veronica carries Maria as a middle name — Afra Anna Maria, Anna Antonia Maria, Bernardina Theresia Maria — and in Saskatchewan the Janus sons received Maria or Marie too: Dionysius Hendrik Maria, Harry Maria, William Marie. Valkonet daughters in Culemborg carry it likewise. Maria travelled from Hoorn and Culemborg to the Canadian prairie, for daughters and sons alike."
- confidence: Probable (naming pattern observed; motive is inference)
- people: `afra-florijn`, `anna-florijn-floor`, `bernardina-florijn-diny`, `harry-janus`, `william-janus`, `francina-maria-valkonet`
- branches: [florijn, dejong, jansen]
- evidence: research-siblings-connections.md §5.2. Distinct from "Dezelfde namen, steeds weer" (Jacobus alternation / Pieter / Elisabeth reuse).

## 22. titleNL: Théo en de iconografie / titleEN: Théo and the iconography

- nl: "Koos' broer Theo, die in 1964 als eerste de naam Noordholland aannam, ligt begraven op het RK kerkhof van Sassenheim. Een 'Théo Noordholland de Jong' wordt in 2001 geciteerd over katholieke iconografie — 'Du Roi Très Chrétien au Christ-Roi' — waarschijnlijk dezelfde man, niet bewezen. De naamredder als mogelijk auteur over Christus-Koning: geloof als studie, naast Koos' waterbouw."
- en: "Koos's brother Theo, who in 1964 was first to take the name Noordholland, is buried in the Catholic cemetery at Sassenheim. A 'Théo Noordholland de Jong' is cited in 2001 on Catholic iconography — 'Du Roi Très Chrétien au Christ-Roi' — probably the same man, not proven. The surname-rescuer as possible author on Christ the King: faith as study, beside Koos's hydraulic engineering."
- confidence: Possible (identity of the author); Probable-high (Theo as Koos's brother, burial)
- people: `theo-noordholland-de-jong`, `koos-noordholland-de-jong`
- branches: [dejong]
- evidence: research-siblings-dejong.md §1 (Theo 1930–2002, RK Sassenheim grave photo 45; Persée citation Jacques Benoist, Livraisons d'histoire de l'architecture no.1 (2001) https://www.persee.fr/doc/lha_1627-4970_2001_num_1_1_864; label Possible, do not call him architect/art historian as fact). Web check 26 Dec 2026 returned no further trace. New angle vs "Een naam, twee keer gered".

---

## Explicitly not claimed

- Afra Florijn as a nun; Rita's congregation as proven; Rietje's
  "hervorm winkel" as settled reading; Elly's ringster industry/factory;
  Cornelia Uljee's licence type as proven inn licence; Aldegonda's
  institution; who raised Francina Valkonet or Aartje Koert; Veronica
  Rusting as Gerardus's twin; Jan Jillis Valkenet as direct-line kin;
  Théo the iconography author as certainly Theo; reason for Koos ×
  Trees's 18-month civil-to-church gap; any sister's occupation filled
  in as huisvrouw where the act is unread.
- Antje Tool, Pieternella Kriekaart, Paulus Salari, Willem Pin have no
  person id in `main-merged/data-*.json` — add nodes before linking.
