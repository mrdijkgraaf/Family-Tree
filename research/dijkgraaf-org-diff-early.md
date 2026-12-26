# dijkgraaf.org tree_id=8 (Zuid-Holland) vs our data — early line diff
26 Dec 2026. Normal-pace `browser.open` only (13 pages), no bulk scraping, no publish/contact.
Ours: `merge-audit/output/data-dijkgraaf.json` (550 people). Prior note: `research-dijkgraaf-org.md`.
Confidence: **Probable-compiled** for everything below unless stated — no akte/DTB citation was shown on any page read, so nothing here upgrades to Confirmed. Earliest-generation items (pre-1650) should stay **Possible** in our grading until a primary record is seen.

## Pages read
- F201 Arent × Arijaentge Crijns; F116 Krijn Arents × Sandrijntje Pieters; F1 Pieter Krijnen × Hadewie Koms / Neeltje van der Schilt; F2 Volbrecht Pietersz (3 marriages); F4 Andries × Leentje van der Meijden; F6 Cornelis "Krelis" × Elisabeth Groen; F8 Pieter 1776 × Catharina Berkhout / Magcheltje Meeldijk (followed from F6 — F6 is Cornelis's family, not Pieter's).
- Followed child/parent links: F852 Leendert Arentz., F854 Maartje Arents, F203 Crijn × Lijsbeth (via Lijsbeth), F853 Gijsbert Crijnsz., F115 Hadewie Koms, F734 Leendert Krijne × Jannetje Klok.
- One page (Maertgie Cornelis Wouters, via F203) hit a browser-service 429 and was not retried — gap noted.
- Extraction caveat: HuMo text extraction drops some linked spouses/children (F2 spouse names, F2 first-marriage children Pieter 1710/Andries 1712/Neeltje 1715 and third-marriage child 1, F203/F853 main person). Absence on an extracted page is **not** evidence of absence in their tree.

## Verdict
Direct line Crijn → Aryaentge → Krijn → Pieter Krijnen → Volbrecht 1685 → Andries 1712 → Cornelis 1741 → Pieter 1776 agrees in names, order, spouses and headline dates. The value is (a) **13 new people**, mostly siblings/spouses we lack, (b) marriage-notice/marriage and baptism dates we lack, (c) exact dates for year-only children, and (d) a handful of real conflicts (below). No new occupations for the direct line except Gerrit 1746 "timmerman/metselaar?" and Volbrecht 1743 "landbouwer" (ours: boer).

## New people (not in our 550)
| Person | Their data | Relation | Source |
|---|---|---|---|
| Gijsbrecht (no surname) | — | father of Lijsbeth Gijsbrechts | F203 |
| Maertgie Cornelis Wouters | — | mother of Lijsbeth Gijsbrechts | F203 |
| Gijsbert Crijnsz. Dijkgraaf | d. before 1666 | son of Crijn × Lijsbeth; brother of Aryaentge | F203 |
| Aert Gijsbertsz. Dijkgraaf | — | son of Gijsbert Crijnsz. | F853 |
| Leendert Arentz. Dijkgraaf | — | son of Arent × Arijaentge; brother of Krijn | F201/F852 |
| ? Cornelis | — | wife/partner of Leendert Arentz. | F852 |
| Maertie Leenderts Dijkgraaf | d. Oudenhoorn (no date) | daughter of Leendert Arentz. × ? Cornelis | F852 |
| Maartje Arents Dijkgraaf | d. before 1674 | daughter of Arent × Arijaentge; sister of Krijn | F201/F854 |
| Maaijtie Krijns Dijkgraaf | b. est. 1656 Oudenhoorn | daughter of Krijn × Sandrijntje | F116 |
| Arentje Krijns Dijkgraaf | bapt. 4 Jan 1665 Oudenhoorn | daughter of Krijn × Sandrijntje | F116 |
| Hadewie Arens Koms | b. Oudenhoorn, d. est. 1681 Oudenhoorn; m. 16 Apr 1679 Oudenhoorn | **first wife of Pieter Krijnen** (no children listed) | F1/F115 |
| Aren Evertse Klok | — | father of Jannetje Arents Klok | F734 |
| Maritie Dirks | — | mother of Jannetje Arents Klok | F734 |

Note: Hendrikson kwartierstaat (search snippet, not dijkgraaf.org) also lists a Leentje Arents b. c.1625 as Arent × Aryaentge's child — **not** on F201 and not in ours; keep as an unverified lead only, do not merge with Maartje.

## New / refined facts for people we have
### Crijn / Aryaentge generation
- Crijn Leenderts Dijckgraaf: d. **before 1623** Oudenhoorn, no birth year shown (ours: 1560–1622). Lijsbeth Gijsbrechts: d. **before 1629** (ours: 1560–1629), parents as above. Their children on F203: Gijsbert + Arijaentge only.
- Arent: b. est. **1594** Oudenhoorn, m. ±1619 Oudenhoorn (ours: Arent N.N. b. 1590). Arijaentge Crijns: b. est. **1596** Oudenhoorn (ours: 1590). Children: Leendert, Maartje, Krijn (ours: Krijn only).
- **Conflict (known, do not adopt):** they surname Arent "Dijkgraaf"; ours keeps Arent N.N. with the name passing through Aryaentge. Unsourced on-page.

### Krijn Arents (F116)
- Krijn b. est. 1620 Oudenhoorn, d. before 1684 Oudenhoorn (ours: 1620–1685); m. ±1650 **Heenvliet**.
- Sandrijntje Pieters b. ±**1622** Oudenhoorn, d. before 1677 (ours: 1620–1677).
- Children: Pieter est.1652 (d. before 1697), Maaijtie est.1656, Leendert est.1661, Arentje bapt. 1665 (ours: Pieter + Leendert only).
- Leendert Krijne: d. before 1750 (ours: 1750), occupation bode te Heenvliet (ours: gerechtsbode — same). F734: m. **11 Feb 1696 Abbenbroek** Jannetje Arents Klok, bapt. **22 Apr 1680 Vierpolders**, d. **19 Jun 1744 Heenvliet** (ours: Jannetje undated, no parents). Their children refined: Nengetien (= our undated Ningetje Leendertsd) bapt. 26 Oct 1698 Abbenbroek, d. 5 Sep 1750 Abbenbroek; Arent bapt. 26 Oct 1698 **Heenvliet**, hospes/herbergier in De Oranjeboom en gerechtsbode (ours: gerechtsbode en herbergier, b.1698 Heenvliet — same man, inn name new); Maartje bapt. 26 Jun 1701 Abbenbroek, d. 19 Aug 1782 Heenvliet (ours: 1701–?); Arendje b. 7 Aug 1704 Heenvliet, bapt. 10 Aug 1704 Abbenbroek (ours: Aarentje 1704); Krijn bapt. 28 Sep 1710 Abbenbroek, d. 6 Sep 1735 Geervliet (ours: 1710–1735 Geervliet). Ours additionally has an undated Arentje Leendertsd × Steven Noordijk — possibly the same as Arendje 1704; flag, do not merge on name alone.
- Twin question: Nengetien and Arent share bapt. 26 Oct 1698 but in different places (Abbenbroek vs Heenvliet) — likely one place is a compiler error; verify in DTB before calling them twins.

### Pieter Krijnen (F1)
- **Two marriages, both dated:** (1) 16 Apr 1679 Oudenhoorn Hadewie Arens Koms (d. est. 1681); (2) 9 Nov 1681 Oudenhoorn Neeltje Volbrechtsdr. van der Schilt, bapt. **19 Dec 1657 Maassluis**, d. **after 1711** (ours: b.1657 Maassluis, d.1711). Neeltje's parents spelled Volbregt Arents van der Schilt × Cornelia Lambrecht Sliedrecht (ours: Volbrecht/Cornelia Lambrechts — same).
- Children (all Neeltje's, matching ours): Arie (undated, Oudenhoorn — our Possible Arie Pietersz × Ariaentje Oranje); Cornelia bapt. 18 Oct 1682; Krijntje b. 26 May 1684, bapt. 28 May 1684, **buried** 9 Dec 1729 Vierpolders (ours: d. that date); Volbrecht b. 2 Oct 1685, bapt. 7 Oct 1685; Arent b. 2 Feb 1687, bapt. 9 Feb 1687; Krijn b. 22 Feb 1690, bapt. 26 Feb 1690. All Oudenhoorn. This supports keeping Arie and Arent as two sons (our note already flags Hendrikson merging them).

### Volbrecht 1685 (F2)
- Marriage notices + marriages, all Oudenhoorn: notice 28 Nov 1706, m. 19 Dec 1706 (1st, Trijntje Snijder in ours); notice 14 Sep 1720, m. 13 Oct 1720 (2nd, Pietertje Looij); notice 15 Jun 1726, m. 7 Jul 1726 (3rd, Aagje Ruijgaart). Spouse names were dropped by extraction, order matches ours.
- Children visible: Geertje b. 6 Nov 1707; Arie **bapt.** 21 Nov 1720, d. before 1727 (ours: b. that date); Bastiaan b. 18 Apr 1723; Deumis est.1728–est.1786; Leendert b. 12 Mar 1730; Lijsbeth **bapt.** 1 Aug 1732 (ours: b.); Ningetje b. 11 Sep 1735, d. before 1738; Ningetje b. **23 Feb 1738**, d. **18 Sep 1810** Oudenhoorn (ours: 1738–1810). Extraction dropped Pieter 1710, Andries 1712, Neeltje 1715 and Arie 1727 — no conclusion drawn.

### Andries 1712 (F4)
- Marriage notice 17 Apr 1739, m. 7 May 1739, both Heenvliet (Andries × Leentje van der Meijden; names dropped by extraction, family identity certain from children).
- All 8 children match ours exactly, with baptisms added: Trijntje b.21/bapt.26 Jun 1740, d.18 Apr 1816 13:00; Cornelis b.30 Jul/bapt.6 Aug 1741, d.7 Nov 1828 16:00; Volbrecht b.9/bapt.16 Jun 1743, d. before 1783, **landbouwer**; Aartje b.27 Oct/bapt.1 Nov 1744, d.10 Nov 1783; Gerrit b.9/bapt.14 Aug 1746, d.21 Sep 1835 Bleiswijk, **timmerman/metselaar?**; Geertruij b.4/bapt.7 Apr 1748, d.16 Nov 1807; Joost b.23/bapt.24 Oct 1751, d.31 Dec 1811 Hillegersberg, timmerman; Pieter b.26/bapt.27 Oct 1754, d.23 Aug 1827 16:00. All Heenvliet unless stated.

### Cornelis 1741 (F6)
- Marriage notice 30 Mar 1764, m. 22 Apr 1764 Spijkenisse (× Elisabeth Groen; ours already had 22 Apr 1764, Pro Deo, from round 3).
- All 7 children match ours, baptisms/death-times added: Leentje **bapt. 17 Mar 1765 Spijkenisse** (ours: b.1765 Spijkenisse), d.20 Nov 1829 Zwartewaal; Arij b.3/bapt.8 Nov 1767, d.15 Apr 1811 Spijkenisse; Neeltje b.28 Nov/bapt.3 Dec 1769, d. **24 Jun 1811** (conflict below); Andries b.23/bapt.25 Oct 1772, d.6 Nov 1843 05:00; Pieter b.24/bapt.26 May 1776, d.31 May 1846 Brielle 06:00, timmerman; Jacob b.5/bapt.11 Apr 1779, d.21 Jan 1855 07:00, arbeider; Geertruij b.24/bapt.28 Jul 1782, d.25 Dec 1848 22:00. Heenvliet unless stated.

### Pieter 1776 (F8)
- (1) notice 3 Feb 1799, m. 17 Feb 1799 Spijkenisse Catharina Dirks Berkhout, **bapt. 29 Jun 1777 Spijkenisse** (conflict below), d.25 Jul 1811 Goudswaard (Piershil); parents Dirk Cornelisz Berkhout × Jacomijntje Jansdr van der Waal (ours: Dirk/Jacomijntje, patronymics new).
- (2) m. 18 Apr 1812 Nieuw Beijerland Magcheltje Meeldijk, bapt. **6 Jul 1780 Nieuw Beijerland**, d.14 Jan 1845 Brielle 11:00; parents Teunis **Ariens** Meeldijk × Elizabeth **Cornelisdr.** Hoogwerf (patronymics new). Ours already flags a 27 Feb vs 6 Jul 1780 baptism conflict — dijkgraaf.org sides with 6 Jul, not independent proof.
- Children exact (ours mostly year-only for the second family): Jacomijntje b.20/bapt.22 Sep 1799 Spijkenisse, d.17 May 1804 Spijkenisse; Cornelis b.5/bapt.12 Sep 1802, d.12 Aug 1884 Puttershoek, timmerman; Jacomina b.26/bapt.30 Jun 1805, d.23 Jan 1880 Puttershoek; Elisabeth b.12/bapt.21 Feb 1808 Goudswaard (Piershil), d.19 Feb 1877 Puttershoek; Alida b.14/bapt.21 Jul 1811 Goudswaard, d.16 May 1842 Gouda; Aaltje b.16 Sep 1813, d.4 Oct 1813 Goudswaard; Teunis b.16 Jan 1815 Goudswaard (Piershil), d.23 Mar 1870 Brielle 11:00, timmerman; Arij b. May 1816, d.28 Aug 1816 Goudswaard; Neeltje b.22 May 1817, d.11 Oct 1817 Goudswaard; Arie (ours: Ary) b.6 Jul 1819, d.8 Oct 1819 Goudswaard. Place-name: they write Goudswaard (Piershil) where ours has Piershil — same place, keep ours, note variant.

## Conflicts to preserve (do not silently overwrite)
1. Arent's surname: theirs "Arent Dijkgraaf" vs ours Arent N.N. (name via Aryaentge). Keep ours.
2. Estimated years shift by 2–6 years: Arent 1594 vs 1590, Arijaentge 1596 vs 1590, Sandrijntje ±1622 vs 1620. Estimates either way; keep ours, note theirs.
3. "Before" deaths vs our exact years: Crijn before 1623 vs 1622; Lijsbeth before 1629 vs 1629; Krijn before 1684 vs 1685; Sandrijntje before 1677 vs 1677; Pieter Krijnen before 1697 vs 1697; Leendert Krijne before 1750 vs 1750; Volbrecht 1743 before 1783 vs 1783. Theirs is the more cautious form — consider adopting "before/voor" wording where our year came from the same compiled tradition.
4. Neeltje van der Schilt d. after 1711 (theirs) vs 1711 (ours).
5. Neeltje Dijkgraaf 1769 d. 24 Jun 1811 (theirs; also our underlying "Data" per her note) vs 26 Apr 1811 (ours, from Blaak-van Eeden/Rijerkerk). Unresolved — needs Heenvliet death/burial record.
6. Catharina Berkhout bapt. 29 Jun 1777 (theirs) vs b. 29 Jan 1777 (ours). A 5-month birth–baptism gap is unlikely; one month is misread. Needs Spijkenisse DTB.
7. Magcheltje Meeldijk bapt. 6 Jul 1780 (theirs) vs 27 Feb 1780 alternative already flagged in ours.
8. Nengetien/Arent Leenderts bapt. same day, different places (Abbenbroek/Heenvliet).
9. Birth vs baptism conflation in ours for Arie 1720, Lijsbeth 1732, Leentje 1765 (theirs: baptised) — relabel, don't redate.

## Citations
None shown on any page read (no akte numbers, no DTB references, no source list). All additions are compiled-grade leads. Suggested primary checks, in order: Oudenhoorn DTB baptisms 1665 (Arentje), marriages 1679/1681 (Pieter Krijnen), 1706/1720/1726 (Volbrecht); Heenvliet marriage 1739 and baptisms 1740–1754; Spijkenisse DTB 1777 (Catharina) and Heenvliet death 1811 (Neeltje) for the two date conflicts; Abbenbroek/Heenvliet baptisms 26 Oct 1698.

## Machine-readable additions
`dijkgraaf-org-diff-early.json` — new_people (13), marriages (10), field_updates, conflicts (9), sources. IDs for new people are proposed slugs, not yet in our data; father/mother/spouse refer to existing our-ids where known.
