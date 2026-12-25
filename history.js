'use strict';
// Selected national context for the European Netherlands. Years of transition
// show the new government. Conflict ranges include both endpoint years.
const dutchHistory=(()=>{
  const states=[
    [1560,'Habsburgse Nederlanden onder Filips II','Habsburg Netherlands under Philip II'],
    [1581,'Opstandige provincies na de afzwering van Filips II','Rebel provinces after renouncing Philip II'],
    [1588,'Republiek der Zeven Verenigde Nederlanden','Dutch Republic'],
    [1795,'Bataafse Republiek','Batavian Republic'],
    [1801,'Bataafs Gemenebest','Batavian Commonwealth'],
    [1806,'Koninkrijk Holland','Kingdom of Holland'],
    [1810,'Ingelijfd bij het Franse Keizerrijk','Annexed to the French Empire'],
    [1813,'Soeverein Vorstendom der Verenigde Nederlanden','Sovereign Principality of the United Netherlands'],
    [1815,'Koninkrijk der Nederlanden','Kingdom of the Netherlands'],
    [1848,'Koninkrijk der Nederlanden · constitutionele monarchie met ministeriële verantwoordelijkheid','Kingdom of the Netherlands · constitutional monarchy with ministerial responsibility'],
    [1940,'Koninkrijk onder Duitse bezetting · regering in Londen','Kingdom under German occupation · government in London'],
    [1945,'Koninkrijk der Nederlanden · parlementaire democratie en constitutionele monarchie','Kingdom of the Netherlands · parliamentary democracy and constitutional monarchy']
  ];
  const conflicts=[
    [1568,1608,'Nederlandse Opstand tegen Spanje','Dutch Revolt against Spain'],
    [1609,1620,'Twaalfjarig Bestand met Spanje (1609–1621)','Twelve Years’ Truce with Spain (1609–1621)'],
    [1621,1648,'Tachtigjarige Oorlog hervat','Eighty Years’ War resumed'],
    [1652,1654,'Eerste Engelse Oorlog','First Anglo-Dutch War'],
    [1665,1667,'Tweede Engelse Oorlog','Second Anglo-Dutch War'],
    [1672,1674,'Derde Engelse Oorlog','Third Anglo-Dutch War'],
    [1672,1678,'Hollandse Oorlog tegen Frankrijk','Franco-Dutch War'],
    [1688,1697,'Negenjarige Oorlog','Nine Years’ War'],
    [1702,1713,'Spaanse Successieoorlog','War of the Spanish Succession'],
    [1747,1748,'Franse inval tijdens de Oostenrijkse Successieoorlog','French invasion during the War of the Austrian Succession'],
    [1780,1784,'Vierde Engelse Oorlog','Fourth Anglo-Dutch War'],
    [1793,1802,'Franse revolutionaire oorlogen','French Revolutionary Wars'],
    [1803,1815,'Napoleontische oorlogen','Napoleonic Wars'],
    [1830,1839,'Belgische Revolutie en de daaropvolgende scheidingscrisis','Belgian Revolution and the ensuing dispute over separation'],
    [1873,1904,'Koloniale oorlog in Atjeh, met verder verzet na 1904','Colonial war in Aceh, with resistance continuing after 1904'],
    [1914,1918,'Eerste Wereldoorlog · Nederland bleef neutraal en mobiliseerde het leger','First World War · the Netherlands remained neutral and mobilised its army'],
    [1939,1939,'Tweede Wereldoorlog · Nederland mobiliseerde en bleef aanvankelijk neutraal','Second World War · the Netherlands mobilised and initially remained neutral'],
    [1940,1945,'Tweede Wereldoorlog · Duitse inval in mei 1940, bevrijding voltooid in mei 1945','Second World War · German invasion in May 1940, liberation completed in May 1945'],
    [1945,1949,'Indonesische onafhankelijkheidsoorlog','Indonesian War of Independence'],
    [1950,1953,'Koreaoorlog · Nederlandse inzet onder VN-vlag','Korean War · Dutch forces served under UN command'],
    [1992,1995,'Oorlog in Bosnië · Nederlandse deelname aan UNPROFOR','Bosnian War · Dutch participation in UNPROFOR'],
    [2002,2021,'Nederlandse militaire missies in Afghanistan','Dutch military missions in Afghanistan'],
    [2022,Infinity,'Russische invasie van Oekraïne · Nederlandse steun aan Oekraïne','Russian invasion of Ukraine · Dutch support for Ukraine']
  ];
  const events=[
    [1560,'Filips II regeert de Nederlanden vanuit Spanje.','Philip II governs the Netherlands from Spain.'],
    [1566,'De Beeldenstorm bereikt de noordelijke Nederlanden.','The wave of iconoclasm reaches the northern Netherlands.'],
    [1572,'De watergeuzen nemen Den Briel in op 1 april.','The Sea Beggars capture Brielle on 1 April.'],
    [1574,'Leiden wordt op 3 oktober ontzet.','The siege of Leiden ends on 3 October.'],
    [1579,'De Unie van Utrecht verbindt de opstandige gewesten.','The Union of Utrecht unites the rebel provinces.'],
    [1581,'Het Plakkaat van Verlatinghe verwerpt het gezag van Filips II.','The Act of Abjuration rejects the authority of Philip II.'],
    [1588,'De Staten-Generaal nemen het bestuur van de Republiek op zich.','The States General assume the government of the Republic.'],
    [1602,'De Verenigde Oost-Indische Compagnie wordt opgericht.','The Dutch East India Company is founded.'],
    [1609,'Het Twaalfjarig Bestand gaat in.','The Twelve Years’ Truce begins.'],
    [1621,'De West-Indische Compagnie wordt opgericht.','The Dutch West India Company is founded.'],
    [1637,'De Statenvertaling van de Bijbel verschijnt.','The Dutch States Bible is published.'],
    [1648,'Spanje erkent de onafhankelijkheid van de Republiek bij de Vrede van Münster.','Spain recognises Dutch independence in the Peace of Münster.'],
    [1652,'De VOC vestigt een verversingspost aan de Kaap.','The Dutch East India Company establishes a supply station at the Cape.'],
    [1667,'De Vrede van Breda beëindigt de Tweede Engelse Oorlog.','The Treaty of Breda ends the Second Anglo-Dutch War.'],
    [1672,'Rampjaar. Frankrijk, Engeland, Münster en Keulen vallen de Republiek aan.','The Disaster Year. France, England, Münster and Cologne attack the Republic.'],
    [1688,'Stadhouder Willem III steekt met een leger over naar Engeland.','Stadtholder William III sails to England with an army.'],
    [1713,'In Utrecht worden vredesverdragen gesloten.','Peace treaties are signed in Utrecht.'],
    [1717,'De Kerstvloed treft de noordelijke kust.','The Christmas Flood strikes the northern coast.'],
    [1747,'Willem IV wordt erfstadhouder van alle zeven gewesten.','William IV becomes hereditary stadtholder of all seven provinces.'],
    [1787,'Pruisische troepen herstellen de macht van stadhouder Willem V.','Prussian troops restore the power of Stadtholder William V.'],
    [1795,'Willem V vlucht en de Bataafse Republiek ontstaat.','William V flees and the Batavian Republic is established.'],
    [1798,'De eerste nationale grondwet maakt het land een eenheidsstaat.','The first national constitution creates a unitary state.'],
    [1801,'Een nieuwe staatsregeling stelt het Staatsbewind in.','A new constitution establishes the State Executive.'],
    [1806,'Lodewijk Napoleon wordt koning van Holland.','Louis Bonaparte becomes King of Holland.'],
    [1810,'Napoleon lijft het Koninkrijk Holland in bij Frankrijk.','Napoleon annexes the Kingdom of Holland to France.'],
    [1811,'De burgerlijke stand wordt in grote delen van Nederland ingevoerd.','Civil registration begins across much of the Netherlands.'],
    [1813,'Willem Frederik landt in Scheveningen en wordt soeverein vorst.','William Frederick lands at Scheveningen and becomes sovereign prince.'],
    [1815,'Willem I wordt koning van de noordelijke en zuidelijke Nederlanden.','William I becomes king of the northern and southern Netherlands.'],
    [1830,'België roept de onafhankelijkheid uit.','Belgium declares independence.'],
    [1839,'Nederland erkent België. De eerste Nederlandse spoorlijn opent tussen Amsterdam en Haarlem.','The Netherlands recognises Belgium. The first Dutch railway opens between Amsterdam and Haarlem.'],
    [1848,'De Grondwetsherziening maakt ministers verantwoordelijk en introduceert rechtstreekse verkiezingen voor de Tweede Kamer.','Constitutional reform establishes ministerial responsibility and direct elections to the lower house.'],
    [1863,'Slavernij wordt afgeschaft in Suriname en het Caribisch deel van het koninkrijk. In Suriname duurt het staatstoezicht nog tien jaar.','Slavery is abolished in Suriname and the Dutch Caribbean. State supervision continues in Suriname for ten years.'],
    [1872,'De Nieuwe Waterweg opent voor de scheepvaart.','The Nieuwe Waterweg opens to shipping.'],
    [1898,'Wilhelmina wordt ingehuldigd.','Queen Wilhelmina is inaugurated.'],
    [1914,'Nederland vangt Belgische vluchtelingen op.','The Netherlands takes in Belgian refugees.'],
    [1919,'Vrouwen krijgen actief kiesrecht.','Women gain the right to vote.'],
    [1932,'De Afsluitdijk sluit de Zuiderzee af.','The Afsluitdijk closes off the Zuiderzee.'],
    [1940,'Rotterdam wordt op 14 mei gebombardeerd.','Rotterdam is bombed on 14 May.'],
    [1941,'De Februaristaking protesteert tegen de Jodenvervolging.','The February Strike protests the persecution of Jews.'],
    [1942,'De massale deportaties van Joden uit Nederland naar vernietigingskampen beginnen.','Mass deportations of Jews from the Netherlands to extermination camps begin.'],
    [1944,'De bevrijding begint in het zuiden. In het westen begint de Hongerwinter.','Liberation begins in the south. The Hunger Winter begins in the west.'],
    [1945,'Op 5 mei eindigt de Duitse bezetting. Indonesië roept op 17 augustus de onafhankelijkheid uit.','German occupation ends on 5 May. Indonesia declares independence on 17 August.'],
    [1949,'Nederland draagt de soevereiniteit over aan Indonesië, met uitzondering van Westelijk Nieuw-Guinea.','The Netherlands transfers sovereignty to Indonesia, excluding Western New Guinea.'],
    [1953,'De Watersnoodramp treft onder meer Zuid-Holland en Zeeland.','The North Sea flood devastates parts of South Holland and Zeeland.'],
    [1957,'Nederland ondertekent het Verdrag van Rome tot oprichting van de EEG.','The Netherlands signs the Treaty of Rome establishing the EEC.'],
    [1975,'Suriname wordt onafhankelijk.','Suriname becomes independent.'],
    [1986,'De Oosterscheldekering wordt geopend.','The Eastern Scheldt storm surge barrier opens.'],
    [1992,'Het Verdrag van Maastricht wordt ondertekend.','The Maastricht Treaty is signed.'],
    [2002,'Eurobiljetten en munten komen in omloop.','Euro notes and coins enter circulation.'],
    [2013,'Willem-Alexander volgt Beatrix op.','Willem-Alexander succeeds Beatrix.'],
    [2020,'De coronapandemie bereikt Nederland.','The COVID-19 pandemic reaches the Netherlands.'],
    [2025,'Nederland herdenkt tachtig jaar bevrijding.','The Netherlands marks 80 years since liberation.']
  ];
  return (year,language)=>{
    const nl=language==='nl',col=nl?1:2;
    const state=states.filter(row=>row[0]<=year).at(-1);
    const wars=conflicts.filter(([from,to])=>year>=from&&year<=to);
    const event=events.filter(row=>row[0]<=year).at(-1);
    const prev=events.filter(row=>row[0]<year).at(-1),next=events.find(row=>row[0]>year);
    const jump=(row,label)=>row?`<button data-year="${row[0]}">${label} · ${row[0]}</button>`:'';
    return `<h2>${state[col]}</h2>
      ${wars.map(row=>`<p><b>${row[1]===Infinity?(nl?'Sinds ':'Since ')+row[0]:row[0]===row[1]?row[0]:row[0]+'–'+row[1]}</b> ${row[col+1]}</p>`).join('')}
      <p><b>${event[0]}</b> ${event[col]}</p>
      <div class="history-nav">${jump(prev,nl?'← Vorige gebeurtenis':'← Previous event')}${jump(next,nl?'Volgende gebeurtenis →':'Next event →')}</div>
      <small>${nl?'Selectie van conflicten en gebeurtenissen. Bij een machtswisseling staat de situatie aan het einde van het jaar.':'Selected conflicts and events. Government shown at year end.'}
      <a href="https://www.canonvannederland.nl/" target="_blank" rel="noopener">Canon van Nederland ↗</a></small>`;
  };
})();
