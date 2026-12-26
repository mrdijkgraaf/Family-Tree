'use strict';
let generationLimit=Infinity;
const tr=(nl,en)=>lang==='nl'?nl:en;
function settings(open){
  $('#settings').hidden=!open;
  $('#options').setAttribute('aria-expanded',String(open));
}
function visit(id){
  tab=id;
  $('#panel').hidden=true;
  render();
  window.scrollTo(0,0);
}
const compactNav=matchMedia('(max-width: 400px)');
function positionSummary(){
  const summary=document.querySelector('[data-tab="summary"]');
  if(!summary)return;
  if(compactNav.matches)$('#more').prepend(summary);
  else $('#primary-tabs').append(summary);
  $('#options').classList.toggle('on',!!$('#more .on'));
}
compactNav.addEventListener('change',positionSummary);
function navigation(defs){
  settings(false);
  $('#app').dataset.page=tab;
  $('#options').title=$('#options').ariaLabel=tr('Alle onderdelen en instellingen','All sections and settings');
  $('#add-file').title=$('#add-file').ariaLabel=tr('Afbeeldingen openen voor deze sessie','Open images for this session');
  $('#search').placeholder=tr('Zoeken','Search');
  const labels=Object.fromEntries(defs);
  labels.artifacts=tr('Archief','Artifacts');
  labels.fan=tr('Stamboom','Tree');
  const tabs=(selector,ids)=>{
    $(selector).innerHTML=ids.map(id=>`<button data-tab="${id}" class="${id===tab?'on':''}" aria-pressed="${id===tab}">${labels[id]}</button>`).join('');
    $(selector).querySelectorAll('button').forEach(b=>b.onclick=()=>visit(b.dataset.tab));
  };
  tabs('#primary-tabs',['fan','artifacts','timeline','places','summary']);
  const more=['facts','stories','sources','explore','classic','d3'];
  tabs('#more',more);
  positionSummary();
}
document.addEventListener('DOMContentLoaded',()=>{
  $('#options').onclick=()=>settings($('#settings').hidden);
  $('#add-file').onclick=()=>$('#file-picker').click();
  $('#file-picker').onchange=e=>{
    const images=[...e.target.files].filter(f=>['image/png','image/jpeg','image/webp'].includes(f.type));
    for(const f of images)artifacts.push([URL.createObjectURL(f),f.name,'']);
    e.target.value='';
    visit('artifacts');
  };
  document.addEventListener('click',e=>{
    if(!e.target.closest('#settings,#options'))settings(false);
    if(!e.target.closest('.find'))$('#search-results').replaceChildren();
  });
  document.addEventListener('keydown',e=>{
    if($('#app').hidden||$('#viewer').open)return;
    if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){
      e.preventDefault();$('#search').focus();$('#search').select();
    }
    if(e.key==='Escape'){
      if(!$('#settings').hidden)$('#options').focus();
      $('.close-places')?.click();$('#view-fan').classList.remove('focus-mode');settings(false);$('#search-results').replaceChildren();$('#search').blur();$('#panel').hidden=true;
    }
    if(e.target.id==='search'&&['Enter','ArrowDown'].includes(e.key)){
      e.preventDefault();$('#search-results button')?.focus();
    }
  });
});

// Pan a surface in its viewport. Keep the point beneath the cursor stationary.
function camera(frame,layer,controls){
  let k=1,x=0,y=0,moved=false;
  const pointers=new Map();
  function paint(){
    const w=frame.clientWidth,h=frame.clientHeight;
    x=Math.min(w*k*.46,Math.max(-w*k*.46,x));
    y=Math.min(h*k*.46,Math.max(-h*k*.46,y));
    layer.style.transform=`translate(${x}px,${y}px) scale(${k})`;
    if(layer.tagName==='svg'){
      const unit=layer.getScreenCTM()?.a||1;
      layer.querySelectorAll('.outer-name').forEach(label=>{
        label.setAttribute('visibility',k>1.1 && unit*label.dataset.size>=9?'visible':'hidden');
      });
    }
    controls.querySelector('output').textContent=Math.round(k*100)+'%';
  }
  function zoom(factor,px=0,py=0){
    const next=Math.min(12,Math.max(.5,k*factor));
    x=px+(x-px)*next/k;y=py+(y-py)*next/k;k=next;
    paint();
  }
  controls.innerHTML='<button data-minus>−</button><button data-reset><output>100%</output></button><button data-plus>+</button>';
  for(const [key,title,action] of [
    ['minus',tr('Uitzoomen','Zoom out'),()=>zoom(.8)],
    ['reset',tr('Herstel','Reset'),()=>{k=1;x=y=0;paint()}],
    ['plus',tr('Inzoomen','Zoom in'),()=>zoom(1.25)]
  ]){
    const b=controls.querySelector('[data-'+key+']');
    b.title=b.ariaLabel=title;b.onclick=action;
  }
  frame.onwheel=e=>{
    e.preventDefault();
    const r=frame.getBoundingClientRect();
    zoom(Math.exp(-Math.max(-180,Math.min(180,e.deltaY))*.002),e.clientX-r.left-r.width/2,e.clientY-r.top-r.height/2);
  };
  frame.onpointerdown=e=>{
    if(e.button!==0)return;
    if(!pointers.size)moved=false;
    pointers.set(e.pointerId,[e.clientX,e.clientY]);
    e.target.setPointerCapture(e.pointerId);
  };
  frame.onpointermove=e=>{
    const prev=pointers.get(e.pointerId);
    if(!prev)return;
    const dx=e.clientX-prev[0],dy=e.clientY-prev[1];
    if(!moved&&Math.hypot(dx,dy)<5)return;
    moved=true;
    if(pointers.size===2){
      const other=[...pointers.values()].find(p=>p!==prev);
      const dist=(a,b)=>Math.hypot(a-other[0],b-other[1]);
      const r=frame.getBoundingClientRect();
      zoom(dist(e.clientX,e.clientY)/Math.max(1,dist(...prev)),other[0]-r.left-r.width/2,other[1]-r.top-r.height/2);
    }else{x+=dx;y+=dy;paint()}
    pointers.set(e.pointerId,[e.clientX,e.clientY]);
    const tip=$('.fan-tip');if(tip)tip.hidden=true;
  };
  frame.onlostpointercapture=frame.onpointercancel=frame.onpointerup=e=>pointers.delete(e.pointerId);
  frame.addEventListener('click',e=>{if(moved&&e.detail){e.stopPropagation();moved=false}},true);
}
function installFan(view,count,limit){
  const svg=view.querySelector('svg');
  const frame=document.createElement('div');
  frame.className='stage';
  svg.replaceWith(frame);frame.append(svg);
  const dock=document.createElement('div');
  dock.className='tools';
  dock.innerHTML=`<label class="gap-toggle"><input type="checkbox" ${showGaps?'checked':''}> ${tr('Toon gaten','Show gaps')}</label><select aria-label="${tr('Diepte in generaties','Depth in generations')}">
    ${Array.from({length:Math.max(1,count-1)},(_,i)=>count-i).map(n=>
      `<option value="${n}" ${n===limit?'selected':''}>${n} ${tr('generaties','generations')}</option>`).join('')}
    </select><div class="magnify"></div><button class="fit" aria-label="${tr('Volledig scherm','Full screen')}"><svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" fill="none" stroke-width="2"><path d="M4 10V4H10 M14 4H20V10 M20 14V20H14 M10 20H4V14"/></svg></button>`;
  view.append(dock);
  dock.prepend(view.querySelector('.fan-shape'));
  dock.querySelector('.gap-toggle input').onchange=e=>{
    showGaps=e.target.checked;
    try{localStorage.setItem('family-fan-gaps',showGaps?'1':'0')}catch{}
    renderFan();
  };
  dock.querySelector('select').onchange=e=>{
    generationLimit=+e.target.value===count?Infinity:+e.target.value;renderFan();
  };
  dock.querySelector('.fit').onclick=()=>{
    if(document.fullscreenElement)document.exitFullscreen();
    else if(document.documentElement.requestFullscreen)document.documentElement.requestFullscreen().catch(()=>view.classList.toggle('focus-mode'));
    else view.classList.toggle('focus-mode');
  };
  camera(frame,svg,dock.querySelector('.magnify'));
}
const artifacts=[
  ['holland-1645.webp','Delfland & Schieland','Blaeu · 1645'],
  ['brielle-1649.webp','Brielle','Blaeu · 1649'],
  ['voorne-1661.webp','Voorne','Nicolaas Stampioen · 1661'],
  ['brielle-1698.webp','Brielle','Atlas de Wit · 1698']
];
function gallery(){
  const view=$('#view-artifacts');
  view.innerHTML=`<h2>${tr('Archief','Artifacts')}</h2><p>${tr('Gebruik + om eigen afbeeldingen te bekijken. Ze blijven alleen in dit tabblad tot je herlaadt.','Use + to view your images in this tab until you reload.')}</p>
  <div class="sheets">${artifacts.map(([src,title,by],i)=>`<button data-sheet="${i}"><img src="${src}" alt=""><strong>${esc(title)}</strong>${esc(by)}</button>`).join('')}</div>`;
  view.querySelectorAll('button').forEach(b=>b.onclick=()=>showSheet(+b.dataset.sheet));
}
function showSheet(i){
  const d=$('#viewer'),[src,title,by]=artifacts[i];
  const move=n=>showSheet((i+n+artifacts.length)%artifacts.length);
  d.innerHTML=`<div class="stage"><img src="${src}" draggable="false" alt="${esc(title)}"></div>
    <div class="magnify"></div><button class="dismiss" aria-label="${tr('Sluiten','Close')}">×</button>
    <button class="previous" aria-label="${tr('Vorige','Previous')}">‹</button><button class="next" aria-label="${tr('Volgende','Next')}">›</button>
    <div class="caption">${i+1} / ${artifacts.length} · ${esc(title)} ${esc(by)}</div>`;
  d.querySelector('.previous').onclick=()=>move(-1);
  d.querySelector('.next').onclick=()=>move(1);
  d.querySelector('.dismiss').onclick=()=>d.close();
  d.onkeydown=e=>{if(e.key==='ArrowRight')move(1);if(e.key==='ArrowLeft')move(-1)};
  camera(d.querySelector('.stage'),d.querySelector('img'),d.querySelector('.magnify'));
  if(!d.open)d.showModal();
  d.querySelector('.dismiss').focus();
}
