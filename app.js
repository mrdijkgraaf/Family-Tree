'use strict';
/* Family Tree standalone app. Data lives in data.js (window.FAMILY_DATA).
   Passcode gate: SHA-256 hash only. This is a polite lock, not security —
   see README.md. Use Cloudflare Access for real protection. */
const PASS_HASH='1cd19bc29c259f99521f1a3413fa6d733ff6673d39a68f0a329370f1c4eb6210';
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
  tabs:{fan:'Waaier',classic:'Klassieke boom',d3:'3D-boom','timeline':'Tijdlijn',places:'Plaatsen',explore:'Ontdek',sources:'Bronnen',summary:'Samenvatting'},
  branches:{dijkgraaf:'Dijkgraaf',jansen:'Jansen / Heijster',dejong:'de Jong / Noordholland',florijn:'Florijn / Rusting'},
  born:'Geboren',died:'Overleden',occ:'Beroep',father:'Vader',mother:'Moeder',spouse:'Partner',children:'Kinderen',confidence:'Zekerheid',
  fanHint:'Klik een segment voor de persoon. Broers/zussen van Matthijs: Jurriaan en Charlotte staan naast hem in het middelpunt.',
  classicHint:'Sleep om te bewegen, scroll/knijp om te zoomen, klik een vakje.',
  d3Hint:'Sleep om te draaien, scroll om te zoomen, klik een bol.',
  alive:'Wie leefde er in jaar',placesHint:'Geboorte- en sterfplaatsen, geteld. Klik een plaats voor de mensen.',
  footer:'Gebouwd 25 december 2026 uit familieonderzoek. Labels: Bevestigd / Waarschijnlijk / Familie / Mogelijk / Onbekend. Niets is opgewaardeerd zonder bewijs.'},
 en:{sub:n=>`${n} people · Dutch first · confidence always labelled`,center:'Centred on',search:'Search person…',
  tabs:{fan:'Fan chart',classic:'Classic tree',d3:'3D tree',timeline:'Timeline',places:'Places',explore:'Explore',sources:'Sources',summary:'Summary'},
  branches:{dijkgraaf:'Dijkgraaf',jansen:'Jansen / Heijster',dejong:'de Jong / Noordholland',florijn:'Florijn / Rusting'},
  born:'Born',died:'Died',occ:'Occupation',father:'Father',mother:'Mother',spouse:'Spouse',children:'Children',confidence:'Confidence',
  fanHint:'Click a segment for the person. Matthijs’s siblings Jurriaan and Charlotte stand beside him at the centre.',
  classicHint:'Drag to pan, scroll/pinch to zoom, click a box.',
  d3Hint:'Drag to rotate, scroll to zoom, click a sphere.',
  alive:'Who was alive in year',placesHint:'Birth and death places, counted. Click a place for its people.',
  footer:'Built 25 December 2026 from family research. Labels: Confirmed / Probable / Family-stated / Possible / Unknown. Nothing upgraded without evidence.'}
};
const CONF={Confirmed:{nl:'Bevestigd',en:'Confirmed'},Probable:{nl:'Waarschijnlijk',en:'Probable'},'Family-stated':{nl:'Familie',en:'Family-stated'},Possible:{nl:'Mogelijk',en:'Possible'},Unknown:{nl:'Onbekend',en:'Unknown'}};
const COL={dijkgraaf:'#206052',jansen:'#cc9049',dejong:'#ae5036',florijn:'#416c85'};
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
  if(!byId.has(id)||id===centerId)return;
  if(!back)fanTrail.push(centerId);
  centerId=id;
  classic={x:20,y:20,k:0.8};
  $('#panel').hidden=true;
  $('#search').value='';
  $('#search-results').replaceChildren();
  render();
}
function openPerson(id){const p=byId.get(id);if(!p)return;const t=T[lang];
  const link=x=>x&&byId.has(x)?`<a data-person="${x}">${esc(byId.get(x).name)}</a>`:'—';
  const kids=D.people.filter(c=>c.father===id||c.mother===id);
  $('#panel').innerHTML=`<button id="panel-close" aria-label="Sluiten">×</button>
   <span class="badge" style="border-color:${COL[p.branch]};color:${COL[p.branch]}">${esc(t.branches[p.branch]||p.branch)}</span>
   <span class="badge">${esc((CONF[p.confidence]||CONF.Unknown)[lang])}</span>
   <h2>${esc(p.name)}</h2><p><b>${lifespan(p)}</b></p>
   <p>${t.born}: ${esc(p.birth||'?')} ${esc(p.birthPlace||'')}<br>${t.died}: ${esc(p.death||'—')} ${esc(p.deathPlace||'')}
   ${p.occ?`<br>${t.occ}: ${esc(p.occ)}`:''}</p>
   <p>${t.father}: ${link(p.father)}<br>${t.mother}: ${link(p.mother)}<br>${t.spouse}: ${link(p.spouse)}
   ${kids.length?`<br>${t.children}: ${kids.map(k=>link(k.id)).join(', ')}`:''}</p>
   <p>${esc(lang==='nl'?(p.noteNL||p.noteEN||''):(p.noteEN||p.noteNL||''))}</p>`;
  $('#panel').hidden=false;
  $('#panel-close').onclick=()=>$('#panel').hidden=true;
  document.querySelectorAll('[data-person]').forEach(a=>a.onclick=()=>openPerson(a.dataset.person));
}
function legend(people){const t=T[lang];const used=[...new Set(people.map(p=>p.branch))];
  return `<div class="legend">${used.map(b=>`<span><span class="dot" style="background:${COL[b]}"></span>${esc(t.branches[b]||b)}</span>`).join('')}</div>`;}
/* ---------- Fan chart ---------- */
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
  const hub=centerId===homeId?83:65;
  const step=(410-hub)/Math.max(1,line.length-1);
  const oldest=line.at(-1),nl=lang==='nl';
  const status=p=>esc((CONF[p.confidence]||CONF.Unknown)[lang]);
  let segs='';
  function seg(node,gen,a0,a1){const {p,father,mother}=node,id=p.id;
    const r0=gen===0?0:hub+(gen-1)*step,r1=gen===0?hub:hub+gen*step;
    const pt=(r,a)=>[cx+r*Math.cos(a),cy+r*Math.sin(a)];
    if(gen===0){
      const labels=id===homeId?['Jurriaan /','Matthijs /','Charlotte']:
        [id==='pia-de-jong'?'Pia':id==='robbert-dijkgraaf'?'Robbert':p.name.split(/[ /]/)[0]];
      segs+=`<circle class="fan-seg" data-id="${id}" cx="${cx}" cy="${cy}" r="${hub}" fill="${COL[p.branch]}"/>
        <text text-anchor="middle" font-size="${Math.min(22,175/labels[0].length)}" style="fill:white">
        ${labels.map((name,i)=>`<tspan x="${cx}" y="${cy+7+(i-(labels.length-1)/2)*29}">${esc(name)}</tspan>`).join(' ')}
        </text>`;
    }
    else{const [x0,y0]=pt(r1,a0),[x1,y1]=pt(r1,a1),[x2,y2]=pt(r0,a1),[x3,y3]=pt(r0,a0);
      const large=(a1-a0)>Math.PI?1:0;
      segs+=`<path class="fan-seg" data-id="${id}" fill="${COL[p.branch]}" fill-opacity="${1-gen*0.63/Math.max(1,line.length-1)}" d="M${x0},${y0} A${r1},${r1} 0 ${large} 1 ${x1},${y1} L${x2},${y2} A${r0},${r0} 0 ${large} 0 ${x3},${y3} Z"><title>${esc(p.name)} ${lifespan(p)}</title></path>`;
      const mid=(a0+a1)/2,r=(r0+r1)/2,[tx,ty]=pt(r,mid);
      const label=gen>4?yr(p.birth):p.name.split(' ').at(-1);
      const angle=mid*180/Math.PI;
      const rotation=angle+90+(Math.sin(mid)>0?180:0);
      if(label!=='?' && r*(a1-a0)>label.length*7+6){
        segs+=`<text x="${tx}" y="${ty}" dominant-baseline="middle" text-anchor="middle" style="fill:${gen<=4?'#fff':'#18261f'}" font-size="12" transform="rotate(${rotation} ${tx} ${ty})">${esc(label)}</text>`;
      }
    }
    const split=gen<2?0.5:(father?.size||0)/node.size;
    const mid=a0+(a1-a0)*split;
    if(father)seg(father,gen+1,a0,mid);
    if(mother)seg(mother,gen+1,mid,a1);
  }
  seg(root,0,-Math.PI,Math.PI);
  $('#view-fan').innerHTML=`<div class="intro">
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
    ${line.map(p=>`<button data-person="${esc(p.id)}"><span>${yr(p.birth)} &nbsp; ${esc(p.name)}</span><small>${status(p)}</small></button>`).join('')}
  </details>
  ${legend(people)}
  <button class="detail">${lang==='nl'?'Bekijk profiel':'View profile'} &nbsp; ↗</button>
  ${fanTrail.length?`<button class="fan-back">← ${nl?'Terug':'Back'}</button>`:''}</div>
   <svg viewBox="0 0 840 840" width="100%" style="max-width:840px;display:block;margin:auto">${segs}</svg>`;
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
    const description=person.name+' · '+lifespan(person)+' · '+status(person);
    el.setAttribute('aria-label',description);
    if(el.querySelector('title'))el.querySelector('title').textContent=description;
    el.onclick=()=>person.id===centerId?openPerson(centerId):changeCentre(person.id);
    el.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();el.onclick()}};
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
    boxes+=`<g class="person-box" data-id="${p.id}" transform="translate(${x},${y})"><rect width="200" height="60" rx="8" style="stroke:${COL[p.branch]}"/>
     <text x="10" y="24" font-size="14">${esc(p.name.length>26?p.name.slice(0,25)+'…':p.name)}</text>
     <text x="10" y="44" font-size="12" fill="#6b655a">${lifespan(p)} · ${esc(p.birthPlace||'')}</text></g>`;}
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
function renderTimeline(){const t=T[lang];const people=scoped();const ids=new Set(people.map(p=>p.id));
  const events=(D.events||[]).filter(e=>!e.people||e.people.some(id=>ids.has(id))).sort((a,b)=>a.year-b.year);
  $('#view-timeline').innerHTML=`<p><label>${t.alive} <b id="alive-year">1900</b></label><br>
   <input id="alive-range" type="range" min="1560" max="2026" value="1900"></p><div id="alive-out"></div>
   <div class="tl" style="margin-top:2rem">${events.map(e=>`<div><b>${e.year}</b> — ${esc(lang==='nl'?e.nl:e.en)}</div>`).join('')}</div>`;
  const upd=()=>{const y=+$('#alive-range').value;$('#alive-year').textContent=y;
    const alive=people.filter(p=>{const b=parseInt(yr(p.birth)),d=p.death?parseInt(yr(p.death)):2026;return b&&b<=y&&y<=d;});
    const byPlace={};alive.forEach(p=>{const pl=p.deathPlace||p.birthPlace||'?';(byPlace[pl]=byPlace[pl]||[]).push(p);});
    $('#alive-out').innerHTML=Object.entries(byPlace).sort((a,b)=>b[1].length-a[1].length)
      .map(([pl,ps])=>`<p><b>${esc(pl)}</b>: ${ps.map(p=>`<a data-person="${p.id}" style="cursor:pointer;text-decoration:underline">${esc(p.name)} (${y-parseInt(yr(p.birth))})</a>`).join(', ')}</p>`).join('')||'<p>—</p>';
    document.querySelectorAll('#alive-out [data-person]').forEach(a=>a.onclick=()=>openPerson(a.dataset.person));};
  $('#alive-range').oninput=upd;upd();
}
/* ---------- Places ---------- */
function renderPlaces(){const t=T[lang];const people=scoped();const map=new Map();
  for(const p of people){for(const pl of [p.birthPlace,p.deathPlace]){if(!pl)continue;
    if(!map.has(pl))map.set(pl,[]);if(!map.get(pl).includes(p))map.get(pl).push(p);}}
  const rows=[...map.entries()].sort((a,b)=>b[1].length-a[1].length);
  $('#view-places').innerHTML=`<p class="hint">${t.placesHint}</p><table><tr><th>${lang==='nl'?'Plaats':'Place'}</th><th>n</th><th></th></tr>
   ${rows.map(([pl,ps],i)=>`<tr><td><b>${esc(pl)}</b></td><td>${ps.length}</td><td>${ps.slice(0,8).map(p=>`<a data-person="${p.id}" style="cursor:pointer;text-decoration:underline">${esc(p.name)}</a>`).join(', ')}${ps.length>8?' …':''}</td></tr>`).join('')}</table>`;
  document.querySelectorAll('#view-places [data-person]').forEach(a=>a.onclick=()=>openPerson(a.dataset.person));
}
/* ---------- Explore / Sources / Summary ---------- */
function renderCards(view,items){$(view).innerHTML=`<div class="grid">${items.map(c=>`<div class="card">
  <span class="badge">${esc((CONF[c.confidence]||CONF.Unknown)[lang])}</span>
  <h3>${esc(lang==='nl'?c.titleNL:c.titleEN)}</h3><p>${esc(lang==='nl'?c.nl:c.en)}</p>
  ${c.person&&byId.has(c.person)?`<a data-person="${c.person}" style="cursor:pointer;text-decoration:underline;color:var(--accent)">${esc(byId.get(c.person).name)}</a>`:''}
  ${c.url?`<br><a href="${esc(c.url)}" target="_blank" rel="noopener">${esc(c.url)}</a>`:''}</div>`).join('')}</div>`;
  document.querySelectorAll(view+' [data-person]').forEach(a=>a.onclick=()=>openPerson(a.dataset.person));}
function renderSummary(){const chapters=D.chapters||[];
  $('#view-summary').innerHTML=chapters.map((c,i)=>`<h2>${i+1}. ${esc(lang==='nl'?c.titleNL:c.titleEN)}</h2><p>${esc(lang==='nl'?c.nl:c.en)}</p>`).join('');}
/* ---------- Facts ---------- */
let factsScope='all';
function personFacts(people){
  const names=new Map(),places=new Map(),ages=[];
  const count=(map,key)=>map.set(key,(map.get(key)||0)+1);
  const rank=map=>[...map].sort(([a,x],[b,y])=>y-x||a.localeCompare(b,'nl'));
  function fullDate(s){
    if(!/^\d{4}-\d{2}-\d{2}$/.test(s))return false;
    const date=new Date(s);
    return Number.isFinite(date.valueOf())&&date.toISOString().startsWith(s);
  }
  for(const p of people){
    if(p.birthPlace)count(places,p.birthPlace);
    if(/doodgeboren/i.test(p.name))continue;
    const first=p.name.trim().split(/[\s/]/)[0];
    if(first&&!/^(N\.N\.|NN|Onbekend|Unknown)$/i.test(first))count(names,first);
    if(fullDate(p.birth)&&fullDate(p.death)&&p.death>=p.birth){
      const years=Number(yr(p.death))-Number(yr(p.birth));
      ages.push(years-Number(p.death.slice(5)<p.birth.slice(5)));
    }
  }
  ages.sort((a,b)=>a-b);
  const n=ages.length;
  return {names:rank(names),places:rank(places),ages,
    mean:n?ages.reduce((a,b)=>a+b,0)/n:null,
    median:n?(ages[Math.floor((n-1)/2)]+ages[Math.floor(n/2)])/2:null};
}

function renderFacts(){
  const nl=lang==='nl',all=factsScope==='all';
  const people=all?D.people:scoped();
  const {names,places,ages,mean,median}=personFacts(people);
  const format=n=>n==null?'—':n.toLocaleString(lang,{maximumFractionDigits:1});
  const metric=(title,value)=>`<div><dt>${title}</dt><dd>${value}</dd></div>`;
  function chart(title,rows){
    const max=Math.max(1,...rows.map(row=>row[1]));
    return `<section><h3>${title}</h3>${rows.map(([label,n])=>`
      <div class="fact-row"><span>${esc(label)}</span><i style="width:${100*n/max}%"></i><b>${n}</b></div>`).join('')||'—'}</section>`;
  }
  const bands=[0,1,20,40,60,80,100];
  const distribution=bands.map((lo,i)=>{
    const hi=bands[i+1]??Infinity;
    return [lo===0?'< 1':lo===100?'100+':lo+'–'+(hi-1),ages.filter(a=>a>=lo&&a<hi).length];
  });
  const selected=esc($('#center-select').selectedOptions[0].text);
  $('#view-facts').innerHTML=`
    <div class="facts-head"><h2>${nl?'De familie in cijfers':'Family facts'}</h2>
      <select aria-label="${nl?'Bereik':'Scope'}">
        <option value="all" ${all?'selected':''}>${nl?'Hele stamboom':'Whole tree'}</option>
        <option value="selection" ${all?'':'selected'}>${nl?'Huidige selectie':'Current selection'} · ${selected}</option>
      </select>
    </div>
    <dl class="facts-stats">
      ${metric(nl?'Personen':'People',people.length)}
      ${metric(nl?'Verschillende voornamen':'Distinct first names',names.length)}
      ${metric(nl?'Gemiddelde leeftijd bij overlijden':'Mean age at death',format(mean))}
      ${metric(nl?'Mediane leeftijd bij overlijden':'Median age at death',format(median))}
    </dl>
    <div class="facts-charts">
      ${chart(nl?'Meest voorkomende voornamen':'Most common first names',names.slice(0,8))}
      ${chart(nl?'Leeftijd bij overlijden':'Age at death',distribution)}
      ${chart(nl?'Geboorteplaatsen':'Birthplaces',places.slice(0,8))}
    </div>
    <p>${nl?
      `Leeftijd in voltooide jaren voor ${ages.length} van de ${people.length} personen met volledige geboorte- en overlijdensdatums. Doodgeborenen zijn uitgesloten van de leeftijds- en naamtellingen. We tellen de eerste vermelde voornaam. Spellingvarianten blijven apart. Alle zekerheidsniveaus tellen mee.`:
      `Age in completed years for ${ages.length} of ${people.length} people with full birth and death dates. Stillbirths are excluded from age and name counts. We count the first listed given name and keep spelling variants separate. All confidence levels are included.`}</p>`;
  $('#view-facts select').onchange=e=>{factsScope=e.target.value;renderFacts()};
}

/* ---------- Shell ---------- */
function render(){document.documentElement.lang=lang;const t=T[lang];const people=scoped();
  document.documentElement.lang=lang;
  $('#site-sub').textContent=t.sub(people.length);
  $('#center-label').textContent=t.center;$('#search').placeholder=t.search;
  const picker=$('#center-select');
  picker.querySelector('[data-ancestor]')?.remove();
  if(![...centres.values()].includes(centerId)){
    const option=new Option(byId.get(centerId).name,centerId);
    option.dataset.ancestor='';
    picker.add(option);
  }
  picker.value=centerId;
  $('#lang-nl').classList.toggle('on',lang==='nl');$('#lang-en').classList.toggle('on',lang==='en');
  const tabDefs=[['fan',t.tabs.fan],['classic',t.tabs.classic],['d3',t.tabs.d3],['facts',lang==='nl'?'Feiten':'Facts'],['timeline',t.tabs.timeline],['places',t.tabs.places],['explore',t.tabs.explore],['sources',t.tabs.sources],['summary',t.tabs.summary]];
  $('#tabs').innerHTML=tabDefs.map(([id,label])=>`<button data-tab="${id}" class="${tab===id?'on':''}">${label}</button>`).join('');
  document.querySelectorAll('#tabs button').forEach(b=>b.onclick=()=>{tab=b.dataset.tab;render();});
  for(const id of ['fan','classic','3d','facts','timeline','places','explore','sources','summary'])
    $('#view-'+id).hidden=!(tab===id||(tab==='d3'&&id==='3d'));
  $('#footer').textContent=t.footer;setHash();
  if(tab==='fan')renderFan();else if(tab==='classic')renderClassic();else if(tab==='d3')render3D();
  else if(tab==='facts')renderFacts();else if(tab==='timeline')renderTimeline();else if(tab==='places')renderPlaces();
  else if(tab==='explore')renderCards('#view-explore',D.connections||[]);
  else if(tab==='sources')renderCards('#view-sources',D.sources||[]);
  else if(tab==='summary')renderSummary();
}
$('#lang-nl').onclick=()=>{lang='nl';render();};
$('#lang-en').onclick=()=>{lang='en';render();};
$('#center-select').onchange=e=>changeCentre(e.target.value);
$('#search').oninput=e=>{const q=e.target.value.toLowerCase().trim();const box=$('#search-results');
  if(q.length<2){box.innerHTML='';return;}
  const hits=scoped().filter(p=>p.name.toLowerCase().includes(q)).slice(0,12);
  box.innerHTML=hits.map(p=>`<button data-id="${p.id}">${esc(p.name)} <small>${lifespan(p)}</small></button>`).join('');
  box.querySelectorAll('button').forEach(b=>b.onclick=()=>{box.innerHTML='';openPerson(b.dataset.id);});};
/* ---------- Passcode gate ---------- */
async function sha256(s){const buf=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s));
  return[...new Uint8Array(buf)].map(b=>b.toString(16).padStart(2,'0')).join('');}
function coverLanguage(){
  const nl=lang==='nl';
  document.documentElement.lang=lang;
  $('#toggle').textContent=nl?'EN':'NL';
  $('#edition').textContent=nl?'Familiearchief':'Family archive';
  $('#gate-text').textContent=nl?'Voer het familiewachtwoord in om de stamboom te bekijken.':'Enter the family password to explore the tree.';
  $('#gate-form button[type=submit]').textContent=nl?'Open de stamboom  →':'Explore the tree  →';
}
$('#toggle').onclick=()=>{lang=lang==='nl'?'en':'nl';coverLanguage()};
coverLanguage();
function unlock(){$('#gate').hidden=true;$('#app').hidden=false;render();}
if(sessionStorage.getItem('ft-unlocked')==='1')unlock();
$('#gate-form').onsubmit=async e=>{e.preventDefault();
  const v=$('#gate-input').value.trim();
  if(await sha256(v)===PASS_HASH){sessionStorage.setItem('ft-unlocked','1');unlock();}
  else{const err=$('#gate-error');err.hidden=false;err.textContent='Onjuist wachtwoord / Wrong passcode.';}};
