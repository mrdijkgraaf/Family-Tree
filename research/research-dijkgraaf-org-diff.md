# dijkgraaf.org tree_id=8 diff — integrated into Family Tree main
26 Dec 2026. Combined report for the three diffs: `dijkgraaf-org-diff-early.md`,
`dijkgraaf-org-diff-modern.md`, `dijkgraaf-org-diff-spouses.md` (+ their JSON).
Merge script: `dijkgraaf-org-diff-merge.py` (workspace, not published).

## Base and counts
- Task baseline (1,282 people / 308 ancestors / 264 occupations / 96 stories) was
  already superseded: latest main at merge time was `186a34e` "Deep Dijkgraaf2:
  1356 people, 365 ancestors". To avoid clobbering concurrent work the merge base
  was the local NGV snapshot (superset of main: 1,360 people, 367 ancestors,
  272 with occupation, 97 stories, 13 sources), union-merged, nothing removed.
- **After: 1,375 people, 367 direct ancestors (excl. Matthijs), 273 people with a
  named occupation, 98 stories, 14 sources, 0 dangling refs** (`make_data.py` +
  node load of `data.js` verified).
- Net +15 people, 109 existing records updated (exact dates/places where ours was
  missing or year-only; burials/marriages/baptisms/cremations and conflicts as
  NL/EN notes). No record deleted; no confidence upgraded to Confirmed.

## Added (15)
Early line (11 of the 13; Gijsbrecht N.N. × Maertgie Cornelis Wouters, parents of
Lijsbeth Gijsbrechts, were already in via Deep Dijkgraaf2/NGV):
Gijsbert Crijnsz. Dijkgraaf (d. before 1666, Possible), Aert Gijsbertsz. (Possible),
Leendert Arentz. + wife ? Cornelis + daughter Maertie Leenderts (Possible),
Maartje Arents (d. before 1674, Possible), Maaijtie Krijns (est. 1656),
Arentje Krijns (bapt. 4 Jan 1665 Oudenhoorn), Hadewie Arens Koms (first wife of
Pieter Krijnen, m. 16 Apr 1679 Oudenhoorn, d. est. 1681, no children),
Aren Evertse Klok × Maritie Dirks (parents of Jannetje Arents Klok, Possible).
Modern: Levenloos geboren Dijkgraaf, 5 Jul 1873 Brielle (child of Arij 1841 ×
Gerritje Kruijne). Berkhout collaterals: Catharina Berkhout (b. 5 Mar 1724
Spijkenisse) × Jan Vermeulen (bapt. 25 Jun 1713) + daughter Leentje Vermeulen
(1763–1828) — possible-sibling link to Jan/Dirk Berkhout noted, not linked.
Voogt collaterals (Kors Voogt × Pleuntje Verboom/Verboon, Willemtje 1847–1908)
were already in; marriage/lead notes added, Kors's possible parentage note-only.

## Privacy-withheld: counts only, no named placeholders
Noted on the parents, never created as people: Arij 1841 child 4 (c.1872);
Cornelis 1856 child 5 (c.1885); Jacob 1892 first-marriage child 2 (c.1915) and
Lorenzo-as-child-3 numbering (possibly two earlier Dykgraaf children, possibly
overall numbering — flag only); Piet 1896 child 1 (c.1923, mother also withheld);
Cornelis 1898 living Ing. son (after 1928); Job 1908 child 1 (1932–38);
Adriana 1890's son from her 1927 Velsen marriage. Conversely Sara Elizabeth
Jacoba 1894, hidden in tree 8's numbering, stays in ours (bevolkingsregister).

## Dedupe
Fietje/Janna/Teunis Dijkgraaf(f) 1867/1869/1870: Deep Dijkgraaf2 had already
collapsed the spelling duplicates to the `-dijkgraaf-` records; exact dates now
applied (13 Dec 1867–3 Jun 1948; 17 Feb 1869–14 Dec 1940; 31 Dec 1870–30 Apr
1952) with the Dijkgraaff spelling noted. Janna's possible 1894 Rotterdam
marriage to Christiaan Schrijnder is snippet-grade, noted as Possible only.
Arendje Leendertsd (1704) vs undated Arentje × Steven Noordijk: flagged, not merged.

## Conflicts preserved in notes (ours/family wins in the field)
- **Jaap 1930**: tree 8 b. 13 Apr 1930 Culemborg, d. 2 May 1988 Tiel, buried
  6 May 1988 Culemborg Hervormde Begraafplaats vs family-stated 3 Apr 1930 /
  d. Culemborg — family wins.
- **Arent N.N.**: tree 8 "Arent Dijkgraaf" (back-formation) not adopted; name via
  Aryaentge stands. Estimated years Arent 1594 / Arijaentge 1596 / Sandrijntje
  c.1622 noted against ours 1590/1590/1620.
- **Catharina Berkhout**: bapt. 29 Jun 1777 Spijkenisse (theirs) vs b. 29 Jan 1777
  (ours) — one month misread; Spijkenisse DTB needed.
- **Neeltje Dijkgraaf 1769**: d. 24 Jun 1811 (theirs + our underlying Data) vs
  26 Apr 1811 (ours, Blaak-van Eeden/Rijerkerk) — unresolved, Heenvliet record needed.
- **Dirk Berkhout**: d. 13 Sep 1803 (theirs) vs 13 Sep 1808 (ours, stands);
  birth/baptism split adopted (b. 12 Jun, bapt. 22 Jun 1727). Jacomijntje van der
  Waal likewise b. 23 May / bapt. 25 May 1738.
- Also preserved: Jan Berkhout b. 22 Feb 1722 vs ours 9 Oct 1718; Janna Berkhout
  b. Brielle vs ours Pernis; Teunis Meeldijk est. 1749 Mijnsheerenland vs ours
  1739 Klaaswaal–1819 (possible conflation, not adopted); Magcheltje baptism
  6 Jul vs 27 Feb 1780 (theirs sides with 6 Jul, not independent proof);
  Pieter van Dijk winkelier/bouwman alongside arbeider; Arij 1841 rijswerker vs
  griendwerker; Cornelis 1928 "dr. in de chemie" vs doctor wiskunde/
  natuurwetenschappen; Jacoba 'Ko' Iquitos-only vs our Iquitos/Portland dispute;
  Arij 1900 d. 22 Oct 1978 Brielle adopted (compiled) with 22 Nov Rotterdam
  alternative kept in the note; "before" deaths (Leendert Krijne before 1750,
  Volbrecht 1743 before 1783, Sandrijntje before 1677) noted against our years;
  Nengetien/Arent Leenderts baptised same day in Abbenbroek vs Heenvliet — not
  called twins without DTB. Birth-vs-baptism relabelled in notes (Cornelia 1682,
  Arie 1720, Lijsbeth 1732, Leentje 1765, Jacob van Toledo 1791, Sara Tempelaar
  1792, Elisabeth Groen 1740, Arij Groen 1697, Neeltje van der Schilt 1657).

## Confidence and citations
Everything from tree 8 is **Probable compiled** (pre-1650 additions **Possible**):
no akte/DTB citation was shown on any HuMo-gen page read, and corroboration is not
independent (same GEDCOM family as earlier compiled trees). Only akte-level leads
remain the Rolffs/SVP citations: Brielle huwelijksakte 1846 nr.29 (Teunis 1815 ×
Cornelia), huwelijksakte 1888 akte 33 (Teunis 1858 × Jobje), geboorteakte 1858
nr.110 (SVP toegang 358 inv.62) — recorded in the new curated source entry.
A new curated story ("De Zuid-Hollandse boom, vergeleken / The South Holland
tree, compared", Probable) was added. Spouse lines: tree 8 is shallower than ours
(no Warbout at all; no new direct-ancestor parents) — absence there was not
treated as evidence against our deeper Toledo/Meeldijk/Tempelaar/Voogt/Moerman/
Warbout lines.

## Next primary checks
Oudenhoorn DTB (Arentje baptism 1665; Pieter Krijnen marriages 1679/1681;
Volbrecht marriages 1706/1720/1726); Spijkenisse DTB 1777 (Catharina Berkhout);
Heenvliet death/burial 1811 (Neeltje); Abbenbroek/Heenvliet baptisms 26 Oct 1698;
Rozenburg acts for Kors Voogt's parentage.
