'use strict';
/* Family Tree standalone app. Data lives in data.js (window.FAMILY_DATA).
   Passcode gate: SHA-256 hash only. This is a polite lock, not security —
   see README.md. Use Cloudflare Access for real protection. */
const D=window.FAMILY_DATA;
const byId=new Map(D.people.map(p=>[p.id,p]));
const homeId='matthijs-dijkgraaf';
const centres=new Map([['matthijs',homeId],['pia','pia-de-jong'],['robbert','robbert-dijkgraaf']]);
const initialHash=location.hash.slice(1);
let lang=initialHash.startsWith('en')?'en':'nl';
const initialId=initialHash.replace(/^(nl|en)-/,'');
let centerId=centres.get(initialId)||(byId.has(initialId)?initialId:homeId);
const fanTrail=[];
let tab='fan';
const T={
 nl:{sub:n=>`${n} personen · Nederlands eerst · zekerheid altijd vermeld`,center:'Middelpunt',search:'Zoek persoon…',
  tabs:{fan:'Waaier',classic:'Klassieke boom',d3:'3D-boom',horizon:'Levenshorizon','timeline':'Tijdlijn',places:'Plaatsen',explore:'Ontdek',stories:'Verhalen',walls:'Open vragen',sources:'Bronnen',summary:'Samenvatting'},
  branches:{dijkgraaf:'Dijkgraaf',jansen:'Jansen / Heijster',dejong:'de Jong / Noordholland',florijn:'Florijn / Rusting'},
  born:'Geboren',died:'Overleden',occ:'Beroep',occUnknown:'Beroep onbekend',occNone:'Geen beroep vermeld',occChild:'—',allOcc:'Alle beroepen',father:'Vader',mother:'Moeder',spouse:'Partner',children:'Kinderen',confidence:'Zekerheid',
  fanHint:'Klik een segment voor de persoon. Broers/zussen van Matthijs: Jurriaan en Charlotte staan naast hem in het middelpunt.',
  classicHint:'Sleep om te bewegen, scroll/knijp om te zoomen, klik een vakje.',
  d3Hint:'Sleep om te draaien, scroll om te zoomen, klik een bol.',
  alive:'Wie leefde er in jaar',placesHint:'Geboorte- en sterfplaatsen, geteld. Klik een plaats voor de mensen.',
  footer:'Gebouwd 25 december 2026 uit familieonderzoek. Labels: Bevestigd / Waarschijnlijk / Familie / Mogelijk / Onbekend. Niets is opgewaardeerd zonder bewijs.'},
 en:{sub:n=>`${n} people · Dutch first · confidence always labelled`,center:'Centred on',search:'Search person…',
  tabs:{fan:'Fan chart',classic:'Classic tree',d3:'3D tree',horizon:'Lifespan horizon',timeline:'Timeline',places:'Places',explore:'Explore',stories:'Stories',walls:'Open questions',sources:'Sources',summary:'Summary'},
  branches:{dijkgraaf:'Dijkgraaf',jansen:'Jansen / Heijster',dejong:'de Jong / Noordholland',florijn:'Florijn / Rusting'},
  born:'Born',died:'Died',occ:'Occupation',occUnknown:'Occupation unknown',occNone:'No occupation recorded',occChild:'—',allOcc:'All occupations',father:'Father',mother:'Mother',spouse:'Spouse',children:'Children',confidence:'Confidence',
  fanHint:'Click a segment for the person. Matthijs’s siblings Jurriaan and Charlotte stand beside him at the centre.',
  classicHint:'Drag to pan, scroll/pinch to zoom, click a box.',
  d3Hint:'Drag to rotate, scroll to zoom, click a sphere.',
  alive:'Who was alive in year',placesHint:'Birth and death places, counted. Click a place for its people.',
  footer:'Built 25 December 2026 from family research. Labels: Confirmed / Probable / Family-stated / Possible / Unknown. Nothing upgraded without evidence.'}
};
const CONF={Confirmed:{nl:'Bevestigd',en:'Confirmed'},Probable:{nl:'Waarschijnlijk',en:'Probable'},'Family-stated':{nl:'Familie',en:'Family-stated'},Possible:{nl:'Mogelijk',en:'Possible'},Unknown:{nl:'Onbekend',en:'Unknown'}};
const COL={dijkgraaf:'#206052',jansen:'#cc9049',dejong:'#ae5036',florijn:'#416c85'};
/* ---------- Occupations ---------- */
const OCC={
 agriculture:{nl:'Landbouw',en:'Agriculture',col:'#5a7d2a',icon:'M4 20 C4 10 10 4 20 4 C20 14 14 20 4 20 M4 20 C8 14 12 10 18 6'},
 crafts:{nl:'Ambacht',en:'Crafts',col:'#9a5b2e',icon:'M14 4 L20 10 L12 18 L6 12 Z M6 12 L3 21 L12 18'},
 trade:{nl:'Handel',en:'Trade',col:'#b7791f',icon:'M4 8 H20 L18 20 H6 Z M8 8 C8 4 16 4 16 8'},
 maritime:{nl:'Scheepvaart',en:'Maritime',col:'#2e6f8e',icon:'M12 3 V15 M5 15 H19 L16 20 H8 Z M12 5 L18 12 H12'},
 transport:{nl:'Vervoer',en:'Transport',col:'#6b5b95',icon:'M4 16 H20 M6 16 V8 H18 V16 M8 20 a2 2 0 1 0 0.01 0 M16 20 a2 2 0 1 0 0.01 0'},
 industry:{nl:'Industrie',en:'Industry',col:'#7a4a3a',icon:'M4 20 V10 L10 13 V10 L16 13 V6 H20 V20 Z'},
 services:{nl:'Diensten',en:'Services',col:'#3f7d6b',icon:'M5 12 a7 7 0 0 1 14 0 M12 5 V3 M5 12 H3 M21 12 H19 M8 20 H16'},
 domestic:{nl:'Huishouden',en:'Household',col:'#a06a8a',icon:'M4 11 L12 4 L20 11 M6 10 V20 H18 V10'},
 education:{nl:'Onderwijs',en:'Education',col:'#416c85',icon:'M3 8 L12 4 L21 8 L12 12 Z M7 10 V16 C7 18 17 18 17 16 V10'},
 religion:{nl:'Kerk & zorg',en:'Church & care',col:'#8a6d3b',icon:'M12 3 V21 M7 8 H17'},
 government:{nl:'Overheid',en:'Government',col:'#4a5d7a',icon:'M4 20 H20 M6 20 V10 M10 20 V10 M14 20 V10 M18 20 V10 M3 10 L12 4 L21 10 Z'},
 arts:{nl:'Kunst & letters',en:'Arts & letters',col:'#ae5036',icon:'M5 19 C9 5 15 5 19 5 C19 12 13 19 5 19 M5 19 L3 21'},
 science:{nl:'Wetenschap',en:'Science',col:'#206052',icon:'M12 3 a4 4 0 1 0 0.01 0 M5 21 a7 7 0 0 1 14 0'},
 military:{nl:'Militair',en:'Military',col:'#5d6148',icon:'M12 3 L19 6 V12 C19 17 15 20 12 21 C9 20 5 17 5 12 V6 Z'},
 labour:{nl:'Arbeid',en:'Labour',col:'#7d6a4f',icon:'M4 20 L14 6 M14 6 L18 4 L20 8 L16 10 M4 20 L7 21 L6 17'},
 other:{nl:'Overig',en:'Other',col:'#6b655a',icon:'M12 5 a2 2 0 1 0 0.01 0 M12 12 a2 2 0 1 0 0.01 0 M12 19 a2 2 0 1 0 0.01 0'},
 none:{nl:'Geen beroep vermeld',en:'No occupation recorded',col:'#9a958a',icon:'M5 12 H19'},
 unknown:{nl:'Beroep onbekend',en:'Occupation unknown',col:'#b5aea0',icon:'M9 9 a3 3 0 1 1 4 3 C12 13 12 14 12 16 M12 20 a0.5 0.5 0 1 0 0.01 0'}
};
const occCat=p=>OCC[p.occCategory]?p.occCategory:(p.occNL?'other':'unknown');
function occText(p){const t=T[lang];
  if(p.occNL)return lang==='nl'?p.occNL:(p.occEN||p.occNL);
  if(p.occCategory==='none')return t.occNone;
  return t.occUnknown;}
function occIcon(p,size=14){const c=OCC[occCat(p)];
  return `<svg class="occ-icon" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="${c.col}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${c.icon}"/></svg>`;}
function occChip(p,cls=''){const c=OCC[occCat(p)];
  return `<span class="occ-chip ${cls}" style="--occ:${c.col}">${occIcon(p)}<span>${esc(occText(p))}</span></span>`;}
function centreBranches(){return centerId==='pia-de-jong'?['dejong','florijn']:centerId==='robbert-dijkgraaf'?['dijkgraaf','jansen']:['dijkgraaf','jansen','dejong','florijn'];}
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const yr=d=>d?String(d).slice(0,4):'?';
const lifespan=p=>`${yr(p.birth)}–${p.death?yr(p.death):''}`;
function ancestors(id,depth=0,out=new Map()){const p=byId.get(id);if(!p||out.has(id))return out;out.set(id,{p,depth});if(p.father)ancestors(p.father,depth+1,out);if(p.mother)ancestors(p.mother,depth+1,out);return out;}
function scoped(){ // centre person + ancestors + their spouses/siblings already in data via parent links of ancestors' children
  const anc=ancestors(centerId);const keep=new Set(anc.keys());
  for(const {p} of anc.values()){if(p.spouse&&anc.has(p.spouse))keep.add(p.spouse);}
  // add siblings of centre and of ancestors (share a parent) — but for Pia/Robbert this stays within their side
  for(const p of D.people){if(p.father&&[...anc.values()].some(a=>a.p.id!==p.id&&a.p.father===p.father))keep.add(p.id);}
  if(centerId==='matthijs-dijkgraaf'){['jurriaan-dijkgraaf','charlotte-dijkgraaf'].forEach(id=>byId.has(id)&&keep.add(id));}
  return D.people.filter(p=>keep.has(p.id));
}
function setHash(){
  const slug=[...centres].find(([,id])=>id===centerId)?.[0]||centerId;
  history.replaceState(null,'','#'+lang+'-'+slug);
}
function changeCentre(id,back=false){
  if(!byId.has(id)||(!back&&id===centerId))return;
  if(!back)fanTrail.push(centerId);
  centerId=id;
  classic={x:20,y:20,k:0.8};
  $('#panel').hidden=true;
  $('#search').value='';
  $('#search-results').replaceChildren();
  render();
}
function openPerson(id){const p=byId.get(id);if(!p)return;const t=T[lang];
  const link=x=>x&&byId.has(x)?`<button data-person="${esc(x)}">${esc(byId.get(x).name)}</button>`:'—';
  const kids=D.people.filter(c=>c.father===id||c.mother===id);
  const siblings=D.people.filter(c=>c.id!==id&&((p.father&&c.father===p.father)||(p.mother&&c.mother===p.mother)));
  const events=(D.events||[]).filter(e=>e.people?.includes(id)).sort((a,b)=>a.year-b.year);
  for(const [field,label] of [['birth',t.born],['death',t.died]]){
    if(!p[field])continue;
    const date=String(p[field]);
    const year=Number(date.match(/\d{4}/)?.[0]);
    if(year)events.push({year,display:date,[lang]:[label,p[field+'Place']].filter(Boolean).join(' · ')});
  }
  events.sort((a,b)=>a.year-b.year);
  const note=lang==='nl'?(p.noteNL||p.noteEN):(p.noteEN||p.noteNL);
  const sections=[tr('Profiel','Profile'),tr('Familie','Family'),t.tabs.timeline];
  $('#panel').innerHTML=`<button id="panel-close" aria-label="${tr('Sluiten','Close')}">×</button>
   <span class="badge" style="border-color:${COL[p.branch]};color:${COL[p.branch]}">${esc(t.branches[p.branch]||p.branch)}</span>
   <span class="badge">${esc((CONF[p.confidence]||CONF.Unknown)[lang])}</span>
   <h2>${esc(p.name)}</h2><p>${esc(lifespan(p))}</p>
   <div class="profile-tabs">${sections.map((label,i)=>`<button aria-pressed="${i===0}">${label}</button>`).join('')}</div>
   <section><div class="occ-panel">${occChip(p,'big')}
     <small>${esc(OCC[occCat(p)][lang])}${p.occConfidence&&p.occNL?' · '+esc((CONF[p.occConfidence]||CONF.Unknown)[lang]):''}</small>
     ${p.occSource?`<details class="occ-source"><summary>${lang==='nl'?'Bron beroep':'Occupation source'}</summary><p>${esc(p.occSource)}</p></details>`:''}
   </div>
   <p>${t.born}: ${esc(p.birth||'?')} ${esc(p.birthPlace||'')}<br>${t.died}: ${esc(p.death||'—')} ${esc(p.deathPlace||'')}</p>${note?`<p>${esc(note)}</p>`:''}</section>
   <section hidden><p>${t.father}: ${link(p.father)}<br>${t.mother}: ${link(p.mother)}<br>${t.spouse}: ${link(p.spouse)}</p>
   ${pathHTML(id)}${kids.length?`<p>${t.children}<br>${kids.map(k=>link(k.id)).join('<br>')}</p>`:''}
   ${siblings.length?`<p>${tr('Gedeelde ouder','Shared parent')}<br>${siblings.map(k=>link(k.id)).join('<br>')}</p>`:''}</section>
   <section hidden>${events.map(e=>`<p><b>${esc(e.display||e.year)}</b><br>${esc(e[lang])}</p>`).join('')||`<p>${tr('Geen gekoppelde gebeurtenissen.','No linked events.')}</p>`}</section>`;
  const switches=$('#panel').querySelectorAll('.profile-tabs button');
  switches.forEach((b,i)=>b.onclick=()=>{
    switches.forEach((item,j)=>item.setAttribute('aria-pressed',String(i===j)));
    $('#panel').querySelectorAll('section').forEach((section,j)=>section.hidden=i!==j);
  });
  const focus=document.createElement('button');
  focus.className='focus-tree';
  focus.textContent=lang==='nl'?'Toon in stamboom':'View in tree';
  focus.onclick=()=>{tab='fan';changeCentre(id,id===centerId)};
  $('#panel h2').after(focus);
  $('#panel').scrollTop=0;
  $('#panel').hidden=false;
  const opener=document.activeElement;
  $('#panel-close').onclick=()=>{
    $('#panel').hidden=true;
    if(opener?.isConnected)opener.focus({preventScroll:true});
  };
  document.querySelectorAll('#panel [data-person]').forEach(a=>a.onclick=()=>openPerson(a.dataset.person));
}
function legend(people){const t=T[lang];const used=[...new Set(people.map(p=>p.branch))];
  return `<div class="legend">${used.map(b=>`<span><span class="dot" style="background:${COL[b]}"></span>${esc(t.branches[b]||b)}</span>`).join('')}</div>`;}
/* ---------- Fan chart ---------- */
let wideFan=true,showGaps=true;
try{wideFan=localStorage.getItem('family-fan-shape')!=='circle';showGaps=localStorage.getItem('family-fan-gaps')!=='0'}catch{}
const pastel={dijkgraaf:'#dbc9ad',jansen:'#afd6ac',dejong:'#abc9dc',florijn:'#dfb5b4'};
function renderFan(){const t=T[lang];const people=scoped();
  // Allocate outer arcs by recorded leaves so a deep line stays selectable.
  let line=[];
  function measure(id,path=[]){
    const p=byId.get(id);
    if(!p||path.includes(p))return null;
    const chain=path.concat(p);
    if(chain.length>line.length)line=chain;
    const father=measure(p.father,chain),mother=measure(p.mother,chain);
    return {p,father,mother,size:Math.max(1,(father?.size||0)+(mother?.size||0))};
  }
  const root=measure(centerId),cx=420,cy=420;
  const hub=wideFan?62:(centerId===homeId?83:65);

  const oldest=line.at(-1),nl=lang==='nl';
  const status=p=>esc((CONF[p.confidence]||CONF.Unknown)[lang]);
  const palette=wideFan?pastel:COL;
  const view=$('#view-fan');
  view.classList.toggle('wide-fan',wideFan);
  const limit=Math.min(generationLimit,line.length);
  const step=(410-hub)/Math.max(1,limit-1);
  const knownByGen=Array(limit).fill(0);let gapCount=0;
  (function count(node,gen){if(gen>=limit)return;if(node){knownByGen[gen]++;count(node.father,gen+1);count(node.mother,gen+1)}else if(gen>0)gapCount++})(root,0);
  let segs='<defs><pattern id="gap-hatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="7" height="7" fill="#f4f1ea"/><line x1="0" y1="0" x2="0" y2="7" stroke="#b9b2a4" stroke-width="2"/></pattern></defs>';
  function seg(node,gen,a0,a1){const {p,father,mother}=node,id=p.id;
    if(gen>=limit)return;
    const r0=gen===0?0:hub+(gen-1)*step,r1=gen===0?hub:hub+gen*step;
    const pt=(r,a)=>[cx+r*Math.cos(a),cy+r*Math.sin(a)];
    if(gen===0){
      const labels=id===homeId?['Jurriaan /','Matthijs /','Charlotte']:
        [id==='pia-de-jong'?'Pia':id==='robbert-dijkgraaf'?'Robbert':p.name.split(/[ /]/)[0]];
      segs+=`<circle class="fan-seg" data-id="${id}" cx="${cx}" cy="${cy}" r="${hub}" fill="${palette[p.branch]}"/>
        <text text-anchor="middle" font-size="${Math.min(wideFan?17:22,(wideFan?135:175)/labels[0].length)}" style="fill:white">
        ${labels.map((name,i)=>`<tspan x="${cx}" y="${cy+6+(i-(labels.length-1)/2)*(wideFan?22:29)}">${esc(name)}</tspan>`).join(' ')}
        </text>`;
    }
    else{const [x0,y0]=pt(r1,a0),[x1,y1]=pt(r1,a1),[x2,y2]=pt(r0,a1),[x3,y3]=pt(r0,a0);
      const large=(a1-a0)>Math.PI?1:0;
      segs+=`<path class="fan-seg" data-id="${id}" fill="${palette[p.branch]}" fill-opacity="${1-gen*0.63/Math.max(1,line.length-1)}" d="M${x0},${y0} A${r1},${r1} 0 ${large} 1 ${x1},${y1} L${x2},${y2} A${r0},${r0} 0 ${large} 0 ${x3},${y3} Z"><title>${esc(p.name)} ${lifespan(p)}</title></path>`;
      const mid=(a0+a1)/2,r=(r0+r1)/2,[tx,ty]=pt(r,mid);
      const label=wideFan?(gen<=3?(id==='pia-de-jong'?'Pia':p.name.split(' ')[0]):'?'):gen>4?yr(p.birth):p.name.split(' ').at(-1);
      const angle=mid*180/Math.PI;
      const rotation=angle+90+(Math.sin(mid)>0?180:0);
      if(wideFan && gen>3){
        const name=p.name.split(' ')[0];
        const size=Math.min(9,step*.56,(r*(a1-a0)-3)/(name.length*.62));
        if(size>1.3)segs+=`<text class="outer-name" visibility="hidden" data-size="${size}" x="${tx}" y="${ty}" dominant-baseline="middle" text-anchor="middle" font-size="${size}" transform="rotate(${rotation} ${tx} ${ty})">${esc(name)}</text>`;
      }else if(label!=='?' && r*(a1-a0)>label.length*7+6){
        segs+=`<text x="${tx}" y="${ty}" dominant-baseline="middle" text-anchor="middle" style="fill:${!wideFan&&gen<=4?'#fff':'#18261f'}" font-size="${wideFan?Math.min(15,step*.65):12}" transform="rotate(${rotation} ${tx} ${ty})">${esc(label)}</text>`;
      }
    }
    const split=(showGaps||gen<2)?0.5:(father?.size||0)/node.size;
    const mid=a0+(a1-a0)*split;
    const gap=(g,x0,x1,role)=>{if(g>=limit)return;const gr0=hub+(g-1)*step,gr1=hub+g*step;
      const [gx0,gy0]=pt(gr1,x0),[gx1,gy1]=pt(gr1,x1),[gx2,gy2]=pt(gr0,x1),[gx3,gy3]=pt(gr0,x0);
      const gl=(x1-x0)>Math.PI?1:0;
      const label=(nl?'Onbekend':'Unknown')+' · '+(role==='father'?(nl?'vader van ':'father of '):(nl?'moeder van ':'mother of '))+p.name+' · '+(nl?'generatie ':'generation ')+g;
      segs+=`<path class="fan-gap" data-label="${esc(label)}" fill="url(#gap-hatch)" d="M${gx0},${gy0} A${gr1},${gr1} 0 ${gl} 1 ${gx1},${gy1} L${gx2},${gy2} A${gr0},${gr0} 0 ${gl} 0 ${gx3},${gy3} Z"><title>${esc(label)}</title></path>`;};
    if(father)seg(father,gen+1,a0,mid);else if(showGaps)gap(gen+1,a0,mid,'father');
    if(mother)seg(mother,gen+1,mid,a1);else if(showGaps)gap(gen+1,mid,a1,'mother');
  }
  const sweep=wideFan?Math.PI*1.16:Math.PI*2;
  const axis=wideFan?-Math.PI/2:0;
  seg(root,0,axis-sweep/2,axis+sweep/2);
  $('#view-fan').innerHTML=`<div class="intro">
  <div class="fan-shape">
    <button aria-pressed="${!wideFan}">${nl?'Cirkel':'Circle'}</button>
    <button aria-pressed="${wideFan}">${nl?'Waaier':'Fan'}</button>
  </div>
  <div class="kicker">${lang==='nl'?'Kwartierstaat':'Ancestor chart'} &nbsp; / &nbsp; ${people.length} ${lang==='nl'?'personen':'people'}</div>
  <h2>${nl?'De familie van':'The family of'}<br>
    <label class="fan-choice"><em>${esc($('#center-select').selectedOptions[0].text)}</em>
      <select id="fan-select" aria-label="${t.center}">${$('#center-select').innerHTML}</select>
    </label>
  </h2>
  <p>${line.length===1?(nl?'Er zijn geen ouders vastgelegd.':'No parents are recorded.'):
    (nl?'Kies een voorouder om die in het midden te zetten. Klik op het midden voor het profiel.':'Select an ancestor to centre the chart on them. Click the centre to open the profile.')}</p>
  <details class="lineage">
    <summary>${line.length} ${nl?'generaties':'generations'} · ${nl?'tot':'to'} ${esc(oldest.name)} (${oldest.birth?.length===4?'ca. ':''}${yr(oldest.birth)}) · ${status(oldest)}</summary>
    ${line.map(p=>`<button data-person="${esc(p.id)}"><span>${yr(p.birth)} &nbsp; ${esc(p.name)}<br><small class="occ-line">${esc(occText(p))}</small></span><small>${status(p)}</small></button>`).join('')}
  </details>
  ${legend(people)}
  <div class="fan-stats" aria-label="${nl?'Bekende voorouders per generatie':'Known ancestors per generation'}">
    <strong>${limit} ${nl?'generaties':'generations'}${showGaps?` · ${gapCount} ${nl?'gaten':'gaps'}`:''}</strong>
    ${knownByGen.map((known,gen)=>gen?`<span title="${nl?'Generatie':'Generation'} ${gen}">${gen}: ${known}/${2**gen}</span>`:'').join('')}
  </div>
  <button class="detail">${lang==='nl'?'Bekijk profiel':'View profile'} &nbsp; ↗</button>
  ${fanTrail.length?`<button class="fan-back">← ${nl?'Terug':'Back'}</button>`:''}</div>
   <svg viewBox="0 0 840 ${wideFan?534:840}" width="100%" style="max-width:${wideFan?1240:840}px;display:block;margin:auto">${segs}</svg>
   <div class="fan-tip" aria-hidden="true" hidden></div>`;
  if(wideFan && line.length>1){
    const svg=view.querySelector('svg');
    const box=svg.getBBox();
    svg.setAttribute('viewBox', [box.x-12,box.y-12,box.width+24,box.height+24].join(' '));
  }
  view.querySelectorAll('.fan-shape button').forEach((button,i)=>{
    button.onclick=()=>{
      if(wideFan===Boolean(i))return;
      wideFan=Boolean(i);
      try{localStorage.setItem('family-fan-shape',wideFan?'wide':'circle')}catch{}
      renderFan();
      $('.fan-shape [aria-pressed=true]').focus({preventScroll:true});
    };
  });
  installFan(view,line.length,limit);
  const tip=$('.fan-tip');
  function showTip(el,x,y){
    tip.textContent=el.getAttribute('aria-label');
    tip.hidden=false;
    tip.style.left=Math.max(6,Math.min(x-tip.offsetWidth/2,innerWidth-tip.offsetWidth-6))+'px';
    tip.style.top=(y>tip.offsetHeight+20?y-tip.offsetHeight-12:y+16)+'px';
  }
  document.querySelectorAll('.lineage button').forEach(button=>{
    button.onclick=()=>openPerson(button.dataset.person);
  });
  $('#fan-select').value=centerId;
  $('#fan-select').onchange=e=>changeCentre(e.target.value);
  if(fanTrail.length)$('.fan-back').onclick=()=>changeCentre(fanTrail.pop(),true);
  $('.detail').onclick=()=>openPerson(centerId);
  document.querySelectorAll('.fan-seg').forEach(el=>{
    el.setAttribute('tabindex','0');
    el.setAttribute('role','button');
    const person=byId.get(el.dataset.id);
    const description=person.name+' · '+lifespan(person)+' · '+occText(person)+' · '+status(person);
    el.setAttribute('aria-label',description);
    el.querySelector('title')?.remove();
    el.onpointermove=e=>{if(e.pointerType!=='touch')showTip(el,e.clientX,e.clientY)};
    el.onfocus=()=>{
      const box=el.getBoundingClientRect();
      showTip(el,box.x+box.width/2,box.y+box.height/2);
    };
    el.onblur=el.onpointerleave=()=>{tip.hidden=true};
    el.onclick=()=>{tip.hidden=true;person.id===centerId?openPerson(centerId):changeCentre(person.id)};
    el.oncontextmenu=e=>{e.preventDefault();tip.hidden=true;openPerson(person.id)};
    el.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();el.onclick()}};
  });
  document.querySelectorAll('.fan-gap').forEach(el=>{
    el.setAttribute('tabindex','0');el.setAttribute('role','img');
    el.setAttribute('aria-label',el.dataset.label);
    el.onpointermove=e=>{if(e.pointerType!=='touch'){tip.textContent=el.dataset.label;tip.hidden=false;tip.style.left=Math.max(6,Math.min(e.clientX-tip.offsetWidth/2,innerWidth-tip.offsetWidth-6))+'px';tip.style.top=(e.clientY>tip.offsetHeight+20?e.clientY-tip.offsetHeight-12:e.clientY+16)+'px'}};
    el.onfocus=()=>{const box=el.getBoundingClientRect();tip.textContent=el.dataset.label;tip.hidden=false;tip.style.left=Math.max(6,box.x+box.width/2-tip.offsetWidth/2)+'px';tip.style.top=Math.max(6,box.y-tip.offsetHeight-8)+'px'};
    el.onblur=el.onpointerleave=()=>{tip.hidden=true};
    el.onclick=()=>{tip.textContent=el.dataset.label;tip.hidden=false};
  });
}
/* ---------- Classic tree ---------- */
let classic={x:20,y:20,k:0.8};
function renderClassic(){const t=T[lang];const people=scoped();const anc=ancestors(centerId);
  const maxGen=Math.max(...[...anc.values()].map(a=>a.depth),1);
  // assign y by leaf order recursion
  const pos=new Map();let leaf=0;
  (function place(id,gen){const p=byId.get(id);if(!p)return 0;
    let y;const kids=[p.father,p.mother].filter(x=>x&&byId.has(x)&&gen<14);
    if(!kids.length){y=leaf++;}
    else{const ys=kids.map(k=>place(k,gen+1));y=ys.reduce((a,b)=>a+b,0)/ys.length;}
    pos.set(id,{x:gen*230,y:y*74,p});return y;})(centerId,0);
  const H=Math.max(leaf*74,400),W=(maxGen+1)*230+220;
  let lines='',boxes='';
  for(const {x,y,p} of pos.values()){for(const par of [p.father,p.mother]){if(par&&pos.has(par)){const q=pos.get(par);
    lines+=`<path d="M${x+200},${y+30} C ${x+230},${y+30} ${q.x-30},${q.y+30} ${q.x},${q.y+30}" fill="none" stroke="#c9bda6"/>`;}}
    const occ=occText(p);
    boxes+=`<g class="person-box" data-id="${p.id}" transform="translate(${x},${y})"><title>${esc(p.name)} · ${esc(occ)}</title><rect width="200" height="68" rx="8" style="stroke:${COL[p.branch]}"/>
     <circle cx="16" cy="52" r="5" fill="${OCC[occCat(p)].col}"/>
     <text x="10" y="22" font-size="14">${esc(p.name.length>26?p.name.slice(0,25)+'…':p.name)}</text>
     <text x="10" y="40" font-size="12" fill="#6b655a">${lifespan(p)} · ${esc(p.birthPlace||'')}</text>
     <text x="27" y="56" font-size="11.5" fill="${OCC[occCat(p)].col}">${esc(occ.length>30?occ.slice(0,29)+'…':occ)}</text></g>`;}
  $('#view-classic').innerHTML=`${legend(people)}<p class="hint">${t.classicHint}</p>
   <div class="zoom"><button data-z="in">+</button><button data-z="out">−</button><button data-z="fit">Fit</button></div>
   <div id="classic-wrap"><svg id="classic-svg" width="100%" height="100%"><g id="classic-g" transform="translate(${classic.x},${classic.y}) scale(${classic.k})">${lines}${boxes}</g></svg></div>`;
  const wrap=$('#classic-wrap'),g=$('#classic-g');
  const apply=()=>g.setAttribute('transform',`translate(${classic.x},${classic.y}) scale(${classic.k})`);
  document.querySelectorAll('.zoom button').forEach(b=>b.onclick=()=>{if(b.dataset.z==='in')classic.k*=1.2;else if(b.dataset.z==='out')classic.k/=1.2;else{classic={x:20,y:20,k:Math.min(wrap.clientWidth/W,wrap.clientHeight/H)||0.8};}apply();});
  let drag=null;
  wrap.onpointerdown=e=>{drag={x:e.clientX,y:e.clientY};wrap.setPointerCapture(e.pointerId);};
  wrap.onpointermove=e=>{if(!drag)return;classic.x+=e.clientX-drag.x;classic.y+=e.clientY-drag.y;drag={x:e.clientX,y:e.clientY};apply();};
  wrap.onpointerup=()=>drag=null;
  wrap.onwheel=e=>{e.preventDefault();classic.k*=e.deltaY<0?1.1:0.9;apply();};
  document.querySelectorAll('.person-box').forEach(el=>el.onclick=()=>openPerson(el.dataset.id));
}
/* ---------- 3D (canvas, no library) ---------- */
function render3D(){const t=T[lang];const people=scoped();const anc=ancestors(centerId);
  $('#view-3d').innerHTML=`${legend(people)}<p class="hint">${t.d3Hint}</p><canvas id="three"></canvas>`;
  const cv=$('#three'),ctx=cv.getContext('2d');
  const nodes=people.map((p,i)=>{const a=anc.get(p.id);const gen=a?a.depth:3;
    const ang=i*2.399963;const rad=40+gen*55;
    return{p,x:Math.cos(ang)*rad,y:(parseInt(yr(p.birth))||1900-1900)*0+ (gen-4)*46,z:Math.sin(ang)*rad,gen};});
  const nodeById=new Map(nodes.map(n=>[n.p.id,n]));
  let rotY=0.6,rotX=0.35,zoom=1,drag=null;
  function draw(){const w=cv.width=cv.clientWidth*devicePixelRatio,h=cv.height=cv.clientHeight*devicePixelRatio;
    ctx.clearRect(0,0,w,h);const cx=w/2,cy=h/2,s=Math.min(w,h)/700*zoom*devicePixelRatio;
    const proj=n=>{let{x,y,z}=n;let X=x*Math.cos(rotY)-z*Math.sin(rotY),Z=x*Math.sin(rotY)+z*Math.cos(rotY);
      let Y=y*Math.cos(rotX)-Z*Math.sin(rotX);Z=y*Math.sin(rotX)+Z*Math.cos(rotX);
      const f=600/(600+Z);return[cx+X*s*f,cy+Y*s*f,f,Z];};
    ctx.strokeStyle='rgba(255,255,255,.25)';
    for(const n of nodes){for(const par of [n.p.father,n.p.mother]){const q=nodeById.get(par);if(!q)continue;
      const[a,b]=proj(n),[c,d]=proj(q);ctx.beginPath();ctx.moveTo(a,b);ctx.lineTo(c,d);ctx.stroke();}}
    const sorted=[...nodes].sort((a,b)=>proj(b)[3]-proj(a)[3]);
    cv._hits=[];
    for(const n of sorted){const[x,y,f]=proj(n);const r=Math.max(3,(11-n.gen)*f*devicePixelRatio*0.7);
      ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fillStyle=COL[n.p.branch];ctx.fill();
      if(n.gen<=2){ctx.fillStyle='#fff';ctx.font=`${12*devicePixelRatio}px Georgia`;ctx.textAlign='center';ctx.fillText(n.p.name.split(' ')[0],x,y-r-4);}
      cv._hits.push({x:x/devicePixelRatio,y:y/devicePixelRatio,r:r/devicePixelRatio,id:n.p.id});}
  }
  draw();
  cv.onpointerdown=e=>{drag={x:e.clientX,y:e.clientY,moved:false};cv.setPointerCapture(e.pointerId);};
  cv.onpointermove=e=>{if(!drag)return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y;if(Math.abs(dx)+Math.abs(dy)>4)drag.moved=true;
    rotY+=dx*0.008;rotX+=dy*0.008;drag={x:e.clientX,y:e.clientY,moved:drag.moved};draw();};
  cv.onpointerup=e=>{if(drag&&!drag.moved){const r=cv.getBoundingClientRect();const mx=e.clientX-r.left,my=e.clientY-r.top;
      const hit=[...(cv._hits||[])].reverse().find(h=>(mx-h.x)**2+(my-h.y)**2<=Math.max(h.r,10)**2);
      if(hit)openPerson(hit.id);}drag=null;};
  cv.onwheel=e=>{e.preventDefault();zoom*=e.deltaY<0?1.1:0.9;draw();};
}
/* ---------- Timeline + alive slider ---------- */
let timelineYear=1900;
function renderTimeline(){const t=T[lang];const people=scoped();const ids=new Set(people.map(p=>p.id));
  const events=(D.events||[]).filter(e=>!e.people||e.people.some(id=>ids.has(id))).sort((a,b)=>a.year-b.year);
  $('#view-timeline').innerHTML=`<section class="history">
    <div class="history-controls"><label for="alive-range">${lang==='nl'?'Nederland in':'The Netherlands in'} <b id="alive-year"></b></label>
    <input id="alive-range" type="range" min="1560" max="2026" value="${timelineYear}"></div>
    <div id="history-context" aria-live="polite"></div></section>
    <h3 id="year-heading"></h3><div id="alive-out"></div>
   <div class="tl" style="margin-top:2rem">${events.map(e=>`<article><button data-date="${e.year}">${e.year}</button><p>${esc(lang==='nl'?e.nl:e.en)}</p></article>`).join('')}</div>`;
  const upd=()=>{const y=+$('#alive-range').value;$('#alive-year').textContent=y;
    timelineYear=y;
    $('#year-heading').textContent=t.alive+' '+y+'?';
    $('#history-context').innerHTML=dutchHistory(y,lang);
    const nl=lang==='nl';
    const recorded=[],uncertain=[];
    for(const p of people){
      const birth=parseInt(yr(p.birth)),death=parseInt(yr(p.death));
      if(!birth||birth>y||/doodgeboren/i.test(p.name))continue;
      if(death&&death>=y)recorded.push(p);
      else if(!death&&y-birth<=110)uncertain.push(p);
    }
    const links=list=>list.map(p=>`<button data-person="${esc(p.id)}">${esc(p.name)} (${esc(lifespan(p))})</button>`).join(' ');
    $('#alive-out').innerHTML=`${links(recorded)||'—'}
      ${uncertain.length?`<details><summary>${nl?'Geen overlijdensjaar bekend':'Death year unknown'} · ${uncertain.length}</summary>
      <p>${nl?'Mogelijk in leven. Alleen geboorten in de voorgaande 110 jaar.':'Possibly alive. Only births within the preceding 110 years are included.'}</p>
      ${links(uncertain)}</details>`:''}`;
    document.querySelectorAll('#alive-out [data-person]').forEach(a=>a.onclick=()=>openPerson(a.dataset.person));};
  $('#history-context').onclick=e=>{
    const jump=e.target.closest('button[data-year]');
    if(!jump)return;
    $('#alive-range').value=jump.dataset.year;
    upd();
    $('#alive-range').focus({preventScroll:true});
  };
  $('#alive-range').oninput=upd;upd();
  document.querySelectorAll('[data-date]').forEach(b=>b.onclick=()=>{
    $('#alive-range').value=b.dataset.date;upd();window.scrollTo(0,0);
  });
}
/* ---------- Places ---------- */
let placeMode='both',mapScope='nl';
const WORLD_POINTS={ // [lon,lat] approximate
 'Lashburn, Saskatchewan, Canada':[-109.6,53.1],'Maidstone, Saskatchewan, Canada':[-109.3,53.1],
 'Saskatchewan, Canada':[-106,52.1],'Vernon, British Columbia, Canada':[-119.3,50.3],
 'Winnipeg, Manitoba, Canada':[-97.1,49.9],'Aptos, California, USA':[-121.9,36.98],
 'Buffalo, Missouri, USA':[-93.1,37.6],'Dracut, Massachusetts, USA':[-71.3,42.7],
 'Newton, Massachusetts, USA':[-71.2,42.3],'New York, USA':[-74,40.7],
 'South Bend, Washington, USA':[-123.8,46.7],'Vancouver, Washington, USA':[-122.7,45.6],
 'Iquitos, Peru':[-73.2,-3.7],'Paramaribo, Suriname':[-55.2,5.85],
 'Australia':[134,-25],'Sabana Grande, Puerto Rico':[-66.95,18.08],
 'Watsonville, California, USA':[-121.76,36.91],'South Bend, Indiana, USA (waarschijnlijk / probable)':[-86.25,41.68],
 'Iquitos, Peru / Portland, Oregon, USA (betwist / disputed)':[-73.2,-3.7],'Wenen / Vienna, Austria':[16.37,48.21],
 'Kolomyja':[25.04,48.53],'Auschwitz (samengesteld / compiled)':[19.2,50.03],'Rome, Italy':[12.5,41.9],
 'Princeton, New Jersey, USA':[-74.66,40.35],'Toronto / Canada (bestemming onbekend)':[-79.38,43.65],
 'Amsterdam':[4.9,52.37],'Nederland / Netherlands':[5.3,52.2]
};
const MIGRATION_POINTS=[ // story places without birth/death place fields
 {name:'Paramaribo, Suriname',people:['jacoba-florijn-rita']},
 {name:'Australia',people:['bernardina-florijn-diny','johannes-potvliet']},
 {name:'Rome, Italy',people:['adri-noordholland','cornelis-noordholland-1840']},
 {name:'Princeton, New Jersey, USA',people:['robbert-dijkgraaf','pia-de-jong']}
];
function renderPlaces(){
  const nl=lang==='nl',places=new Map();
  const add=(place,p,kind)=>{if(!place)return;
    if(!places.has(place))places.set(place,{born:[],died:[],all:new Map()});
    const e=places.get(place);e[kind].push(p);e.all.set(p.id,p);};
  for(const p of scoped()){
    if(placeMode!=='died')add(p.birthPlace,p,'born');
    if(placeMode!=='born')add(p.deathPlace,p,'died');
  }
  const membersOf=e=>[...e.all.values()];
  const rows=[...places].map(([name,e])=>[name,membersOf(e),e])
    .sort((a,b)=>b[1].length-a[1].length||a[0].localeCompare(b[0],'nl'));
  const mapped=rows.filter(([name])=>typeof townPoints!=='undefined'&&Object.hasOwn(townPoints,name));
  const worldRows=rows.filter(([name])=>WORLD_POINTS[name]);
  const view=$('#view-places');
  const modeBtn=(v,label)=>`<button data-mode="${v}" aria-pressed="${placeMode===v}">${label}</button>`;
  const scopeBtn=(v,label)=>`<button data-scope="${v}" aria-pressed="${mapScope===v}">${label}</button>`;
  view.innerHTML=`
    <div class="facts-head"><h2>${nl?'Familie op de kaart':'Family on the map'}</h2>
    <button id="places-toggle" aria-expanded="false">${nl?'Alle plaatsen':'All places'} · ${rows.length}</button></div>
    <div class="map-filters" role="group" aria-label="${nl?'Kaartfilters':'Map filters'}">
      <span class="seg">${modeBtn('born',nl?'Geboren':'Born')}${modeBtn('died',nl?'Overleden':'Died')}${modeBtn('both',nl?'Beide':'Both')}</span>
      <span class="seg">${scopeBtn('nl','Nederland')}${scopeBtn('world',nl?'Wereld':'World')}</span>
    </div>
    <div class="atlas">
      <div>
        <div class="map-frame">
          <svg viewBox="0 0 600 700" aria-label="${mapScope==='world'?(nl?'Wereldkaart (schematisch)':'World map (schematic)'):(nl?'Kaart van Nederland':'Map of the Netherlands')}">
            ${mapScope==='nl'?`<g id="provinces">${typeof provincePaths!=='undefined'?provincePaths.map(d=>`<path d="${d}"/>`).join(''):''}</g>`:`<g id="world-grid"></g>`}
            <g id="map-labels" aria-hidden="true"></g><g id="pins"></g>
          </svg>
          <div class="map-tools">
            <button data-zoom="2" aria-label="${nl?'Inzoomen':'Zoom in'}">+</button>
            <button data-zoom=".5" aria-label="${nl?'Uitzoomen':'Zoom out'}">−</button>
            <button data-zoom="0">${nl?'Overzicht':'Reset'}</button>
          </div>
          <output id="map-caption"></output>
        </div>
        <p class="map-note">${mapScope==='world'
          ?(nl?'Schematische wereldkaart: lengte-/breedtegraad bij benadering. Canada (Saskatchewan, Manitoba, British Columbia), VS, Peru, Suriname en Australië zijn zichtbaar.':'Schematic world map: approximate longitude/latitude. Canada (Saskatchewan, Manitoba, British Columbia), USA, Peru, Suriname and Australia are shown.')
          :(nl?'De cijfers tellen personen per plaats. Kies een groene groep om in te zoomen. Plaatsen zijn bij benadering weergegeven op een moderne kaart.':'Numbers count people per place. Select a green cluster to zoom in. Locations are approximate on a modern map.')}</p>
        <small><a href="MAP-LICENSE.txt">GeoNames · CC BY 4.0 / Click That ’Hood · MIT</a></small>
      </div>
      <section class="gazetteer" hidden><button class="close-places" aria-label="${nl?'Sluiten':'Close'}">×</button>
        <h3>${nl?'Alle plaatsen':'All places'} · ${rows.length}</h3>
        <p>${nl?'Ook buitenlandse en onzekere plaatsen staan in de lijst.':'The list includes overseas and uncertain places.'}</p>
        <input type="search" id="place-search" aria-label="${nl?'Zoek plaats':'Find place'}" placeholder="${nl?'Zoek plaats…':'Find place…'}">
        <div id="town-list"></div>
        <div id="town-people" aria-live="polite"></div>
      </section>
    </div>`;
  function showPlaces(open){$('.gazetteer').hidden=!open;$('#places-toggle').setAttribute('aria-expanded',String(open));if(open)$('.gazetteer').scrollTop=0;}
  $('#places-toggle').onclick=()=>showPlaces($('.gazetteer').hidden);
  $('.close-places').onclick=()=>showPlaces(false);
  view.querySelectorAll('[data-mode]').forEach(b=>b.onclick=()=>{placeMode=b.dataset.mode;renderPlaces();});
  view.querySelectorAll('[data-scope]').forEach(b=>b.onclick=()=>{mapScope=b.dataset.scope;renderPlaces();});
  let selected='',scale=1,cx=300,cy=350;
  const svg=view.querySelector('svg'),pins=$('#pins'),list=$('#town-list');
  function drawList(){
    const q=$('#place-search').value.toLowerCase().trim();
    list.innerHTML=rows.map(([name,members],i)=>name.toLowerCase().includes(q)?
      `<button data-index="${i}" aria-pressed="${selected===name}">${esc(name)} <b>${members.length}</b></button>`:'').join('')||(nl?'Geen plaatsen gevonden':'No matches');
    list.querySelectorAll('button').forEach(button=>button.onclick=()=>choose(rows[button.dataset.index][0]));
  }
  function choose(name){
    showPlaces(true);
    selected=name;
    if(mapScope==='nl'&&typeof townPoints!=='undefined'&&townPoints[name]){
      [cx,cy]=townPoints[name];
      const distances=mapped.filter(([other])=>other!==name).map(([other])=>{
        const [x,y]=townPoints[other];return Math.hypot(x-cx,y-cy);});
      const needed=distances.length?2**Math.ceil(Math.log2(45/Math.min(...distances))):2;
      scale=Math.min(32,Math.max(scale,needed,2));
    }
    const entry=places.get(name);
    const members=entry?membersOf(entry):[];
    const mig=MIGRATION_POINTS.find(m=>m.name===name);
    const migPeople=mig?mig.people.map(id=>byId.get(id)).filter(Boolean):[];
    const all=[...new Map([...members,...migPeople].map(p=>[p.id,p])).values()];
    $('#town-people').innerHTML=`<h3 tabindex="-1">${esc(name)} · ${all.length}</h3>
      <div class="member-grid">${all.map(p=>{
        const dates=[];
        if(p.birthPlace===name&&placeMode!=='died')dates.push('✳ '+yr(p.birth));
        if(p.deathPlace===name&&placeMode!=='born')dates.push('† '+yr(p.death));
        if(migPeople.includes(p)&&!dates.length)dates.push(nl?'emigratie / werk':'migration / work');
        return `<button data-person="${esc(p.id)}"><strong>${esc(p.name)} ↗</strong><small>${esc(dates.join(' · '))}</small>${occChip(p)}</button>`;
      }).join('')}</div>`;
    $('#town-people').querySelectorAll('button').forEach(b=>b.onclick=()=>openPerson(b.dataset.person));
    drawList();drawMap();
    const heading=$('#town-people h3');
    heading.focus({preventScroll:true});heading.scrollIntoView({block:'nearest'});
  }
  function zoom(factor,x=cx,y=cy){
    scale=Math.max(1,Math.min(32,scale*factor));
    cx=scale===1?300:x;cy=scale===1?350:y;drawMap();
  }
  function drawWorld(){
    const proj=([lon,lat])=>[ (lon+180)/360*600, (90-lat)/180*700 ];
    const grid=$('#world-grid');
    if(grid){let g='';
      for(let lon=-180;lon<=180;lon+=30){const[x]=proj([lon,0]);g+=`<line x1="${x}" y1="0" x2="${x}" y2="700"/>`;}
      for(let lat=-60;lat<=90;lat+=30){const[,y]=proj([0,lat]);g+=`<line x1="0" y1="${y}" x2="600" y2="${y}"/>`;}
      // schematic continent hints (very approximate ellipses)
      g+=`<ellipse cx="105" cy="235" rx="95" ry="85"/><ellipse cx="165" cy="430" rx="48" ry="95"/>
          <ellipse cx="315" cy="215" rx="55" ry="42"/><ellipse cx="330" cy="360" rx="62" ry="95"/>
          <ellipse cx="455" cy="250" rx="120" ry="80"/><ellipse cx="495" cy="455" rx="58" ry="42"/>`;
      grid.innerHTML=g;}
    const items=worldRows.map(([name,members])=>({name,members,point:WORLD_POINTS[name]}));
    for(const m of MIGRATION_POINTS){
      if(!items.some(i=>i.name===m.name))
        items.push({name:m.name,members:m.people.map(id=>byId.get(id)).filter(Boolean),point:WORLD_POINTS[m.name],migration:true});
    }
    $('#map-labels').innerHTML=items.map(({name,point})=>{const[x,y]=proj(point);
      return `<text x="${Math.min(590,x+20)}" y="${y+5}">${esc(name.split(',')[0])}</text>`;}).join('');
    pins.innerHTML=items.map(({name,members,point,migration},i)=>{const[x,y]=proj(point);
      return `<g role="button" tabindex="0" aria-label="${esc(name)} (${members.length})" data-world="${esc(name)}"
        transform="translate(${x} ${y})" class="pin ${migration?'migration':''} ${selected===name?'chosen':''}">
        <title>${esc(name)}</title><circle r="16"/><text y="6" text-anchor="middle">${members.length}</text></g>`;}).join('');
    const caption=$('#map-caption');
    caption.textContent=selected||(nl?'Kies een plaats — Canada staat linksboven':'Choose a place — Canada is top left');
    for(const pin of pins.children){
      pin.onmouseenter=pin.onfocus=()=>caption.textContent=pin.dataset.world;
      pin.onclick=()=>choose(pin.dataset.world);
      pin.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();pin.onclick()}};
    }
    view.querySelectorAll('[data-zoom]').forEach(b=>b.disabled=true);
  }
  function drawMap(){
    if(mapScope==='world')return drawWorld();
    const project=([x,y])=>[300+(x-cx)*scale,350+(y-cy)*scale];
    const prov=$('#provinces');
    if(prov)prov.setAttribute('transform',`translate(300 350) scale(${scale}) translate(${-cx} ${-cy})`);
    const groups=[];
    for(const [name,members] of mapped){
      const [x,y]=project(townPoints[name]);
      let group=groups.find(g=>Math.hypot(g.x-x,g.y-y)<44);
      if(!group){group={x,y,names:[],members:new Set()};groups.push(group)}
      group.names.push(name);members.forEach(p=>group.members.add(p.id));
    }
    const anchors=scale===1?['Amsterdam','Brielle','Leiden','Tiel','Roermond','Zwolle','Hoorn','Goes']:
      [...new Set([selected,...mapped.map(([name])=>name)])].filter(name=>townPoints[name]);
    const labels=[];
    for(const name of anchors){
      const [x,y]=project(townPoints[name]);const width=name.length*9+10;
      if(x<0||x>600||y<0||y>700||labels.length>=12)continue;
      for(const [left,top] of [[x+26,y-11],[x-width-26,y-11],[x-width/2,y-48],[x-width/2,y+26]]){
        if(left<3||left+width>597||top<72||top>628)continue;
        if(groups.some(g=>g.x>left-23&&g.x<left+width+23&&g.y>top-23&&g.y<top+45))continue;
        if(labels.some(l=>l.left<left+width&&l.left+l.width>left&&Math.abs(l.top-top)<25))continue;
        labels.push({left,top,width,name});break;
      }
    }
    $('#map-labels').innerHTML=labels.map(l=>`<text x="${l.left+4}" y="${l.top+17}">${esc(l.name)}</text>`).join('');
    pins.innerHTML=groups.map(({x,y,names,members},i)=>{
      if(x<0||y<0||x>600||y>700)return '';
      const active=names.includes(selected),multi=names.length>1,title=names.join(' · ');
      return `<g role="button" tabindex="0" aria-label="${esc(title)} (${members.size})" data-pin="${i}"
        transform="translate(${x} ${y})" class="pin ${multi?'cluster':''} ${active?'chosen':''}">
        <title>${esc(title)}</title><circle r="${multi?21:16}"/><text y="6" text-anchor="middle">${members.size}</text></g>`;
    }).join('');
    const caption=$('#map-caption');
    const resetCaption=()=>caption.textContent=(typeof townPoints!=='undefined'&&townPoints[selected])?selected:(nl?'Kies een plaats':'Choose a place');
    resetCaption();
    for(const pin of pins.children){
      const group=groups[pin.dataset.pin];
      pin.onmouseenter=pin.onfocus=()=>caption.textContent=group.names.join(' · ');
      pin.onmouseleave=pin.onblur=resetCaption;
      pin.onclick=()=>{if(group.names.length>1&&scale<32)zoom(2,...townPoints[group.names[0]]);else choose(group.names[0]);};
      pin.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();pin.onclick()}};
    }
    view.querySelector('[data-zoom="2"]').disabled=scale===32;
    view.querySelector('[data-zoom=".5"]').disabled=scale===1;
  }
  view.querySelectorAll('[data-zoom]').forEach(button=>button.onclick=()=>zoom(+button.dataset.zoom));
  $('#place-search').oninput=drawList;
  let drag;
  svg.onpointerdown=e=>{if(mapScope==='nl'&&scale>1&&!e.target.closest('.pin')){svg.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY,cx,cy];}};
  svg.onpointermove=e=>{if(!drag)return;const unit=600/svg.getBoundingClientRect().width/scale;
    cx=Math.min(600,Math.max(0,drag[2]+(drag[0]-e.clientX)*unit));
    cy=Math.min(700,Math.max(0,drag[3]+(drag[1]-e.clientY)*unit));drawMap();};
  svg.onlostpointercapture=()=>drag=null;
  svg.onwheel=e=>{if(mapScope!=='nl')return;
    e.preventDefault();
    const pt=new DOMPoint(e.clientX,e.clientY).matrixTransform(svg.getScreenCTM().inverse());
    const next=Math.max(1,Math.min(32,scale*(e.deltaY<0?1.25:.8)));
    const shift=1/scale-1/next;
    zoom(next/scale,Math.min(600,Math.max(0,cx+(pt.x-300)*shift)),Math.min(700,Math.max(0,cy+(pt.y-350)*shift)));
  };
  drawMap();drawList();
}

/* ---------- Explore / Sources / Summary ---------- */
function renderCards(view,items){$(view).innerHTML=`<div class="grid">${items.map(c=>`<div class="card">
  <span class="badge">${esc((CONF[c.confidence]||CONF.Unknown)[lang])}</span>
  <h3>${esc(lang==='nl'?c.titleNL:c.titleEN)}</h3><p>${esc(lang==='nl'?c.nl:c.en)}</p>
  ${(c.people||(c.person?[c.person]:[])).filter(id=>byId.has(id)).map(id=>`<a data-person="${id}" style="cursor:pointer;text-decoration:underline;color:var(--accent);margin-right:.6em">${esc(byId.get(id).name)}</a>`).join('')}
  ${c.url?`<br><a href="${esc(c.url)}" target="_blank" rel="noopener">${esc(c.url)}</a>`:''}</div>`).join('')}</div>`;
  document.querySelectorAll(view+' [data-person]').forEach(a=>a.onclick=()=>openPerson(a.dataset.person));}
function renderSummary(){const chapters=D.chapters||[];
  $('#view-summary').innerHTML=chapters.map((c,i)=>`<h2>${i+1}. ${esc(lang==='nl'?c.titleNL:c.titleEN)}</h2><p>${esc(lang==='nl'?c.nl:c.en)}</p>`).join('');}
/* ---------- Explore: occupations + connections ---------- */
let occFilter='all';
function renderExplore(){
  const nl=lang==='nl',people=scoped();
  const known=people.filter(p=>p.occNL);
  const byCat=new Map();
  for(const p of known){const c=occCat(p);if(!byCat.has(c))byCat.set(c,[]);byCat.get(c).push(p);}
  const cats=[...byCat].sort((a,b)=>b[1].length-a[1].length);
  if(occFilter!=='all'&&!byCat.has(occFilter))occFilter='all';
  const max=Math.max(1,...cats.map(([,m])=>m.length));
  const centuries=[1500,1600,1700,1800,1900,2000];
  const timeRows=centuries.map(c0=>{
    const inC=known.filter(p=>{const y=parseInt(yr(p.birth));return y>=c0&&y<c0+100;});
    const counts={};for(const p of inC)counts[occCat(p)]=(counts[occCat(p)]||0)+1;
    const top=Object.entries(counts).sort((a,b)=>b[1]-a[1]).slice(0,3)
      .map(([c,n])=>`${OCC[c][lang]} ${n}`).join(' · ');
    return `<div class="occ-time"><b>${c0}s</b><span class="occ-bar"><i style="width:${known.length?100*inC.length/Math.max(1,...centuries.map(c=>known.filter(p=>{const y=parseInt(yr(p.birth));return y>=c&&y<c+100;}).length)):0}%"></i></span><span>${inC.length}${top?' — '+esc(top):''}</span></div>`;
  }).join('');
  const list=(occFilter==='all'?known:(byCat.get(occFilter)||[]))
    .slice().sort((a,b)=>(a.birth||'9999').localeCompare(b.birth||'9999'));
  const branches=centreBranches();
  const conns=(D.connections||[]).filter(c=>!c.branches?.length||c.branches.some(b=>branches.includes(b)));
  $('#view-explore').innerHTML=`
   <div class="facts-head"><h2>${nl?'Beroepen':'Occupations'}</h2>
     <select id="occ-cat-filter" aria-label="${nl?'Filter op beroepscategorie':'Filter by occupation category'}">
       <option value="all" ${occFilter==='all'?'selected':''}>${T[lang].allOcc} (${known.length})</option>
       ${cats.map(([c,m])=>`<option value="${c}" ${occFilter===c?'selected':''}>${esc(OCC[c][lang])} (${m.length})</option>`).join('')}
     </select></div>
   <p class="hint">${nl?`Beroep bekend bij ${known.length} van ${people.length} personen in deze selectie. Onbekend blijft onbekend — niets is aangevuld zonder bron.`:`Occupation known for ${known.length} of ${people.length} people in this selection. Unknown stays unknown — nothing filled in without a source.`}</p>
   <div class="occ-cats">${cats.map(([c,m])=>`<button class="occ-cat ${occFilter===c?'on':''}" data-cat="${c}" style="--occ:${OCC[c].col}">
     <span>${esc(OCC[c][lang])}</span><i style="width:${100*m.length/max}%"></i><b>${m.length}</b></button>`).join('')}</div>
   <h3>${nl?'Beroepen door de eeuwen':'Occupations over time'}</h3>
   <p class="hint">${nl?'Naar geboorte-eeuw, alleen personen met bekend beroep.':'By birth century, people with a known occupation only.'}</p>
   ${timeRows}
   <h3>${occFilter==='all'?(nl?'Alle bekende beroepen':'All known occupations'):esc(OCC[occFilter][lang])} · ${list.length}</h3>
   <div class="member-grid occ-people">${list.map(p=>`<button data-person="${esc(p.id)}"><strong>${esc(p.name)} ↗</strong>
     <small>${esc(lifespan(p))}</small>${occChip(p)}</button>`).join('')||'—'}</div>
   <h3 style="margin-top:2.5rem">${nl?'Verbindingen':'Connections'}</h3>
   <div class="grid" id="explore-connections"></div>`;
  const sel=$('#occ-cat-filter');
  sel.onchange=()=>{occFilter=sel.value;renderExplore();$('#occ-cat-filter').focus({preventScroll:true});};
  document.querySelectorAll('.occ-cat').forEach(b=>b.onclick=()=>{occFilter=occFilter===b.dataset.cat?'all':b.dataset.cat;renderExplore();});
  document.querySelectorAll('#view-explore [data-person]').forEach(a=>a.onclick=()=>openPerson(a.dataset.person));
  renderCardsInto('#explore-connections',conns);
}
function renderCardsInto(sel,items){
  const el=document.querySelector(sel);if(!el)return;
  el.innerHTML=items.map(c=>`<div class="card">
   <span class="badge">${esc((CONF[c.confidence]||CONF.Unknown)[lang])}</span>
   <h3>${esc(lang==='nl'?c.titleNL:c.titleEN)}</h3><p>${esc(lang==='nl'?c.nl:c.en)}</p>
   ${(c.people||(c.person?[c.person]:[])).filter(id=>byId.has(id)).map(id=>`<a data-person="${id}" style="cursor:pointer;text-decoration:underline;color:var(--accent);margin-right:.6em">${esc(byId.get(id).name)}</a>`).join('')}
   ${c.url?`<br><a href="${esc(c.url)}" target="_blank" rel="noopener">${esc(c.url)}</a>`:''}</div>`).join('');
  el.querySelectorAll('[data-person]').forEach(a=>a.onclick=()=>openPerson(a.dataset.person));
}
/* ---------- Stories ---------- */
function renderStories(){
  const nl=lang==='nl',branches=centreBranches();
  const stories=(D.stories||[]).filter(c=>!c.branches?.length||c.branches.some(b=>branches.includes(b)));
  const chapters=D.chapters||[];
  $('#view-stories').innerHTML=`
   <div class="facts-head"><h2>${nl?'Verhalen & interessante punten':'Stories & interesting points'}</h2></div>
   <p class="hint">${nl?'Korte verhalen uit het onderzoek, met zekerheidslabel. Klik een naam voor het profiel met beroep.':'Short stories from the research, confidence-labelled. Click a name for the profile with occupation.'}</p>
   <div class="grid" id="story-cards"></div>
   <h3 style="margin-top:2.5rem">${nl?'Hoofdstukken':'Chapters'}</h3>
   ${chapters.map((c,i)=>`<article class="story-chapter"><h4>${i+1}. ${esc(nl?c.titleNL:c.titleEN)}</h4><p>${esc(nl?c.nl:c.en)}</p></article>`).join('')}`;
  renderCardsInto('#story-cards',stories);
}

/* ---------- Facts ---------- */
let factsScope='all';
function personFacts(people){
  const names=new Map(),places=new Map(),ageByPerson=new Map();
  function group(map,key,person){
    if(!map.has(key))map.set(key,[]);
    map.get(key).push(person);
  }
  const rank=map=>[...map].sort(([a,x],[b,y])=>y.length-x.length||a.localeCompare(b,'nl'));
  function fullDate(s){
    if(!/^\d{4}-\d{2}-\d{2}$/.test(s))return false;
    const date=new Date(s);
    return Number.isFinite(date.valueOf())&&date.toISOString().startsWith(s);
  }
  for(const p of people){
    if(p.birthPlace)group(places,p.birthPlace,p);
    if(/doodgeboren/i.test(p.name))continue;
    const first=p.name.trim().split(/[\s/]/)[0];
    if(first&&!/^(N\.N\.|NN|Onbekend|Unknown)$/i.test(first))group(names,first,p);
    if(fullDate(p.birth)&&fullDate(p.death)&&p.death>=p.birth){
      const years=Number(yr(p.death))-Number(yr(p.birth));
      ageByPerson.set(p,years-Number(p.death.slice(5)<p.birth.slice(5)));
    }
  }
  const ages=[...ageByPerson.values()].sort((a,b)=>a-b);
  const n=ages.length;
  return {names:rank(names),places:rank(places),ages,ageByPerson,
    mean:n?ages.reduce((a,b)=>a+b,0)/n:null,
    median:n?(ages[Math.floor((n-1)/2)]+ages[Math.floor(n/2)])/2:null};
}

function renderFacts(){
  const nl=lang==='nl',all=factsScope==='all',direct=factsScope==='direct';
  const people=all?D.people:direct?[...ancestors(centerId).values()].map(entry=>entry.p):scoped();
  const {names,places,ages,ageByPerson,mean,median}=personFacts(people);
  const format=n=>n==null?'—':n.toLocaleString(lang,{maximumFractionDigits:1});
  const metric=(title,value)=>`<div><dt>${title}</dt><dd>${value}</dd></div>`;
  const groups=[];
  function chart(title,rows){
    const max=Math.max(1,...rows.map(([,members])=>members.length));
    const buttons=rows.map(([label,members])=>{
      const key=groups.push({title,label,members})-1;
      const n=members.length;
      return `<button class="fact-row" data-group="${key}" aria-controls="fact-members"
        aria-expanded="false" ${n?'':'disabled'}><span>${esc(label)}</span>
        <i style="width:${100*n/max}%"></i><b>${n}</b></button>`;
    });
    return `<section><h3>${title}</h3>${buttons.join('')||'—'}</section>`;
  }
  const bands=[0,1,20,40,60,80,100];
  const distribution=bands.map((lo,i)=>{
    const hi=bands[i+1]??Infinity;
    return [lo===0?'< 1':lo===100?'100+':lo+'–'+(hi-1),people.filter(p=>ageByPerson.get(p)>=lo&&ageByPerson.get(p)<hi)];
  });
  const selected=esc($('#center-select').selectedOptions[0].text);
  $('#view-facts').innerHTML=`
    <div class="facts-head"><h2>${nl?'De familie in cijfers':'Family facts'}</h2>
      <select aria-label="${nl?'Bereik':'Scope'}">
        <option value="all" ${all?'selected':''}>${nl?'Hele stamboom':'Whole tree'}</option>
        <option value="direct" ${direct?'selected':''}>${nl?'Directe lijn':'Direct line'} · ${selected}</option>
        <option value="selection" ${factsScope==='selection'?'selected':''}>${nl?'Huidige selectie':'Current selection'} · ${selected}</option>
      </select>
    </div>
    ${direct?`<p>${nl?`${selected} en alle voorouders via beide ouders. Iedere persoon telt één keer.`:`${selected} and ancestors on both sides. Each person is counted once.`}</p>`:''}
    <dl class="facts-stats">
      ${metric(nl?'Personen':'People',people.length)}
      ${metric(nl?'Verschillende voornamen':'Distinct first names',names.length)}
      ${metric(nl?'Gemiddelde leeftijd bij overlijden':'Mean age at death',format(mean))}
      ${metric(nl?'Mediane leeftijd bij overlijden':'Median age at death',format(median))}
    </dl>
    <p class="fact-tip">${nl?'Kies een balk om te zien wie erbij hoort.':'Select a bar to see the people behind it.'}</p>
    <div class="facts-charts">
      ${chart(nl?'Meest voorkomende voornamen':'Most common first names',names.slice(0,8))}
      ${chart(nl?'Leeftijd bij overlijden':'Age at death',distribution)}
      ${chart(nl?'Geboorteplaatsen':'Birthplaces',places.slice(0,8))}
    </div>
    <section id="fact-members" hidden aria-labelledby="group-title"></section>
    <p>${nl?
      `Leeftijd in voltooide jaren voor ${ages.length} van de ${people.length} personen met volledige geboorte- en overlijdensdatums. Doodgeborenen zijn uitgesloten van de leeftijds- en naamtellingen. We tellen de eerste vermelde voornaam. Spellingvarianten blijven apart. Alle zekerheidsniveaus tellen mee.`:
      `Age in completed years for ${ages.length} of ${people.length} people with full birth and death dates. Stillbirths are excluded from age and name counts. We count the first listed given name and keep spelling variants separate. All confidence levels are included.`}</p>`;
  const results=$('#fact-members');
  let active;
  function closeGroup(){
    $('#panel').hidden=true;
    results.hidden=true;
    active.setAttribute('aria-expanded','false');
    active.focus();
    active=null;
  }
  for(const button of document.querySelectorAll('.fact-row')){
    button.onclick=()=>{
      $('#panel').hidden=true;
      if(button===active)return closeGroup();
      active?.setAttribute('aria-expanded','false');
      active=button;
      button.setAttribute('aria-expanded','true');
      const {title,label,members}=groups[button.dataset.group];
      const list=[...members].sort((a,b)=>(a.birth||'9999').localeCompare(b.birth||'9999'));
      results.innerHTML=`<button class="close-group">↑ ${nl?'Terug naar grafieken':'Back to charts'}</button>
        <h3 id="group-title" tabindex="-1">${title} · ${esc(label)} (${list.length})</h3>
        <div class="member-grid">${list.map(p=>{
          const age=ageByPerson.get(p);
          const years=age==null?'':' · '+age+' '+(nl?'jaar':age===1?'year':'years');
          return `<button data-profile="${esc(p.id)}"><strong>${esc(p.name)} ↗</strong>
            <small>${esc(lifespan(p))}${years}</small></button>`;
        }).join('')}</div>`;
      results.hidden=false;
      $('.close-group').onclick=closeGroup;
      results.querySelectorAll('[data-profile]').forEach(link=>{
        link.onclick=()=>{openPerson(link.dataset.profile);$('#panel-close').focus()};
      });
      $('#group-title').focus({preventScroll:true});
      results.scrollIntoView({block:'nearest'});
      if(results.getBoundingClientRect().top<0)results.scrollIntoView();
    };
  }
  $('#view-facts select').onchange=e=>{$('#panel').hidden=true;factsScope=e.target.value;renderFacts();$('#view-facts select').focus({preventScroll:true})};
}


/* ---------- Found-inspired: ink = evidence, blue = significance ----------
   Reimplemented from 0xBreadguy/found (MIT) concepts, no code copied.
   Ink strength follows confidence; significance (story-linked or centre
   family) is marked blue and never encodes certainty. */
const INK={Confirmed:1,Probable:.72,'Family-stated':.6,Possible:.38,Unknown:.2};
const storyPeople=new Set((D.stories||[]).flatMap(s=>s.people||(s.person?[s.person]:[])));
const significant=p=>storyPeople.has(p.id)||['matthijs-dijkgraaf','pia-de-jong','robbert-dijkgraaf'].includes(p.id);
const inkBadge=p=>`<span class="ink" title="${tr('Inkt = bewijs','Ink = evidence')}"><i style="opacity:${INK[p.confidence]??0.2}"></i><i style="opacity:${INK[p.confidence]??0.2}"></i><i style="opacity:${INK[p.confidence]??0.2}"></i></span>${significant(p)?`<span class="sig" title="${tr('Betekenisvol in de verhalen','Significant in the stories')}">●</span>`:''}`;

/* ---------- Lifespan horizon ---------- */
function renderHorizon(){
  const nl=lang==='nl';
  const anc=[...ancestors(centerId).values()].map(e=>e.p)
    .filter(p=>/^\d{4}/.test(p.birth||''))
    .sort((a,b)=>a.birth.localeCompare(b.birth));
  const min=1500,max=2030,span=max-min;
  const rows=anc.map(p=>{
    const b=+p.birth.slice(0,4),d=p.death?+String(p.death).slice(0,4):2026;
    const left=100*(b-min)/span,width=Math.max(.6,100*(Math.min(d,max)-b)/span);
    return `<button class="hz-row" data-person="${esc(p.id)}" title="${esc(p.name)} ${esc(lifespan(p))} · ${esc((CONF[p.confidence]||CONF.Unknown)[lang])}">
      <span class="hz-name">${significant(p)?'<span class="sig">●</span> ':''}${esc(p.name)}</span>
      <span class="hz-track"><i class="hz-bar" style="left:${left}%;width:${width}%;background:${COL[p.branch]||'#888'};opacity:${INK[p.confidence]??0.2}"></i></span>
      <span class="hz-years">${esc(lifespan(p))}</span></button>`;
  }).join('');
  const ticks=[1500,1600,1700,1800,1900,2000].map(y=>`<span style="left:${100*(y-min)/span}%">${y}</span>`).join('');
  $('#view-horizon').innerHTML=`
   <div class="facts-head"><h2>${nl?'Levenshorizon':'Lifespan horizon'}</h2></div>
   <p class="hint">${nl?`Eén lijn per voorouder van het middelpunt, geboorte tot overlijden (${anc.length} met geboortejaar). Inktsterkte = zekerheid; blauw ● = betekenisvol in de verhalen. Waar de lijnen dun worden, wordt het bewijs dun.`:`One line per ancestor of the centre, birth to death (${anc.length} with a birth year). Ink strength = confidence; blue ● = significant in the stories. Where lines thin out, evidence thins.`}</p>
   <div class="hz-axis">${ticks}</div><div class="hz">${rows}</div>`;
  document.querySelectorAll('#view-horizon [data-person]').forEach(a=>a.onclick=()=>openPerson(a.dataset.person));
}

/* ---------- Relationship path + weakest link ---------- */
function relationPath(fromId,toId){
  if(fromId===toId)return[{id:fromId,via:null}];
  const prev=new Map([[fromId,null]]),q=[fromId];
  const kids=new Map();
  for(const p of D.people)for(const k of['father','mother'])if(p[k]){if(!kids.has(p[k]))kids.set(p[k],[]);kids.get(p[k]).push(p.id);}
  while(q.length){
    const id=q.shift(),p=byId.get(id);if(!p)continue;
    const next=[];
    if(p.father)next.push([p.father,'father']);if(p.mother)next.push([p.mother,'mother']);
    if(p.spouse)next.push([p.spouse,'spouse']);
    for(const c of kids.get(id)||[])next.push([c,'child']);
    for(const[nid,via]of next){
      if(prev.has(nid)||!byId.has(nid))continue;
      prev.set(nid,{from:id,via});
      if(nid===toId){const path=[{id:nid,via}];let cur=id;
        while(cur){const step=prev.get(cur);path.unshift({id:cur,via:step?step.via:null});cur=step?step.from:null;}
        return path;}
      q.push(nid);
    }
  }
  return null;
}
function pathHTML(toId){
  const nl=lang==='nl',path=relationPath(centerId,toId);
  if(!path)return`<p class="hint">${nl?'Geen pad gevonden in de huidige gegevens.':'No path found in current data.'}</p>`;
  if(path.length===1)return'';
  const rank={Confirmed:4,Probable:3,'Family-stated':2,Possible:1,Unknown:0};
  let weak=1;
  for(let i=1;i<path.length;i++)if((rank[byId.get(path[i].id).confidence]??0)<(rank[byId.get(path[weak].id).confidence]??0))weak=i;
  const viaLabel=v=>({father:nl?'vader':'father',mother:nl?'moeder':'mother',spouse:nl?'partner':'spouse',child:nl?'kind':'child'})[v]||'';
  return `<h3>${nl?'Pad vanaf middelpunt':'Path from centre'} (${path.length-1} ${nl?'stappen':'steps'})</h3>
   <ol class="rel-path">${path.map((s,i)=>{const p=byId.get(s.id);
     return`<li class="${i===weak?'weak':''}">${i?`<small>${viaLabel(s.via)} →</small> `:''}<button data-person="${esc(p.id)}">${esc(p.name)}</button> ${inkBadge(p)} <small>${esc((CONF[p.confidence]||CONF.Unknown)[lang])}</small>${i===weak?` <b>${nl?'← zwakste schakel':'← weakest link'}</b>`:''}</li>`;}).join('')}</ol>
   <p class="hint">${nl?'De hele verwantschapsclaim hangt aan de zwakste schakel; dat is het record om als eerste te verifiëren.':'The whole relationship claim hangs on the weakest link; that is the record to verify first.'}</p>`;
}

/* ---------- Brick-wall tickets ---------- */
function renderWalls(){
  const nl=lang==='nl',tickets=D.tickets||[];
  $('#view-walls').innerHTML=`
   <div class="facts-head"><h2>${nl?'Open vragen / bakstenen muren':'Open questions / brick walls'}</h2></div>
   <p class="hint">${nl?'Elke muur noemt het specifieke record dat hem beslecht. Negatieve zoektochten staan in de onderzoeksrapporten, zodat doodlopende wegen niet herhaald worden.':'Each wall names the specific record that would settle it. Negative searches are logged in the research reports so dead ends are not repeated.'}</p>
   <div class="grid">${tickets.map(t=>`<div class="card wall">
     <span class="badge">${esc((CONF[t.confidence]||CONF.Unknown)[lang])}</span>
     <h3>${esc(nl?t.titleNL:t.titleEN)}</h3><p>${esc(nl?t.nl:t.en)}</p>
     <p class="unlock"><b>${nl?'Beslecht door:':'Settled by:'}</b> ${esc(nl?t.unlockNL:t.unlockEN)}</p>
     ${(t.people||[]).filter(id=>byId.has(id)).map(id=>`<a data-person="${id}" style="cursor:pointer;text-decoration:underline;color:var(--accent);margin-right:.6em">${esc(byId.get(id).name)}</a>`).join('')}
   </div>`).join('')}</div>`;
  document.querySelectorAll('#view-walls [data-person]').forEach(a=>a.onclick=()=>openPerson(a.dataset.person));
}

/* ---------- Shell ---------- */
function render(){document.documentElement.lang=lang;const t=T[lang];const people=scoped();
  document.documentElement.lang=lang;
  $('#home-link').href='#'+lang+'-matthijs';
  $('#home-link').title=lang==='nl'?'Naar de startpagina':'Back to home';
  $('#site-sub').textContent=t.sub(people.length);
  $('#center-label').textContent=t.center;$('#search').placeholder=t.search;
  const occSel=$('#occ-search-filter');
  if(occSel){const cur=occSel.value||'all';
    occSel.innerHTML=`<option value="all">${t.allOcc}</option>`+
      Object.keys(OCC).filter(c=>c!=='unknown').map(c=>`<option value="${c}">${esc(OCC[c][lang])}</option>`).join('');
    occSel.value=[...occSel.options].some(o=>o.value===cur)?cur:'all';}
  const picker=$('#center-select');
  picker.querySelector('[data-ancestor]')?.remove();
  if(![...centres.values()].includes(centerId)){
    const option=new Option(byId.get(centerId).name,centerId);
    option.dataset.ancestor='';
    picker.add(option);
  }
  picker.value=centerId;
  $('#lang-nl').classList.toggle('on',lang==='nl');$('#lang-en').classList.toggle('on',lang==='en');
  const tabDefs=[['fan',t.tabs.fan],['classic',t.tabs.classic],['d3',t.tabs.d3],['horizon',t.tabs.horizon],['facts',lang==='nl'?'Feiten':'Facts'],['timeline',t.tabs.timeline],['places',t.tabs.places],['explore',t.tabs.explore],['stories',t.tabs.stories],['walls',t.tabs.walls],['sources',t.tabs.sources],['summary',t.tabs.summary]];
  navigation(tabDefs);
  for(const id of ['artifacts','fan','classic','3d','horizon','facts','timeline','places','explore','stories','walls','sources','summary'])
    $('#view-'+id).hidden=!(tab===id||(tab==='d3'&&id==='3d'));
  $('#footer').textContent=t.footer;setHash();
  if(tab==='artifacts')gallery();else if(tab==='fan')renderFan();else if(tab==='classic')renderClassic();else if(tab==='d3')render3D();
  else if(tab==='horizon')renderHorizon();else if(tab==='walls')renderWalls();else if(tab==='facts')renderFacts();else if(tab==='timeline')renderTimeline();else if(tab==='places')renderPlaces();
  else if(tab==='explore')renderExplore();
  else if(tab==='stories')renderStories();
  else if(tab==='sources')renderCards('#view-sources',D.sources||[]);
  else if(tab==='summary')renderSummary();
}
$('#home-link').onclick=e=>{
  if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
  e.preventDefault();
  tab='fan';
  fanTrail.length=0;
  changeCentre(homeId,true);
  window.scrollTo(0,0);
};
$('#lang-nl').onclick=()=>{lang='nl';render();};
$('#lang-en').onclick=()=>{lang='en';render();};
$('#center-select').onchange=e=>changeCentre(e.target.value);
function runSearch(){const q=$('#search').value.toLowerCase().trim();const box=$('#search-results');
  const cat=$('#occ-search-filter')?.value||'all';
  if(q.length<2&&cat==='all'){box.innerHTML='';return;}
  const hits=scoped().filter(p=>(cat==='all'||occCat(p)===cat)&&
    (!q||p.name.toLowerCase().includes(q)||(p.occNL||'').toLowerCase().includes(q)||
     (p.occEN||'').toLowerCase().includes(q)||OCC[occCat(p)].nl.toLowerCase().includes(q)||
     OCC[occCat(p)].en.toLowerCase().includes(q))).slice(0,20);
  box.innerHTML=hits.map(p=>`<button data-id="${p.id}">${esc(p.name)} <small>${lifespan(p)}</small><br>${occChip(p)}</button>`).join('')
    ||`<button disabled>${lang==='nl'?'Niets gevonden':'No matches'}</button>`;
  box.querySelectorAll('button[data-id]').forEach(b=>b.onclick=()=>{box.innerHTML='';openPerson(b.dataset.id);});}
$('#search').oninput=runSearch;
document.addEventListener('change',e=>{if(e.target.id==='occ-search-filter')runSearch();});
render();
