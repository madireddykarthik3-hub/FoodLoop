(function(){
const F=window.FL,$=s=>document.querySelector(s),D=window.DISHES||[],esc=F.esc,rm=F.rm;
const grid=$('#rgrid'),CATS=['Starters','Mains','Desserts','Drinks'];let st={q:'',cuisine:'',sort:'rating'},seq=0,tm,first=true,list=[];
const CU=['All','Biryani','Snacks','Andhra','Home Style','Desserts','Healthy','Pizza','Kebabs','Indo-Chinese','Cafe'],SO=[['rating','Top rated'],['eta','Fastest'],['cost','Budget-friendly']];
$('#rchips').innerHTML=CU.map((c,i)=>`<button class="${i?'':'on'}" data-cu="${c==='All'?'':c}">${c}</button>`).join('');
$('#rsort').innerHTML=SO.map((s,i)=>`<button class="${i?'':'on'}" data-so="${s[0]}">${s[1]}</button>`).join('');
const pick=(sel,attr,key)=>document.querySelectorAll(sel).forEach(b=>b.onclick=()=>{document.querySelectorAll(sel).forEach(x=>x.classList.toggle('on',x===b));st[key]=b.dataset[attr];load()});
pick('[data-cu]','cu','cuisine');pick('[data-so]','so','sort');
$('#rq').addEventListener('input',e=>{clearTimeout(tm);tm=setTimeout(()=>{st.q=e.target.value.trim();load()},250)});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){const el=e.target;setTimeout(()=>el.classList.add('in'),rm()?0:(+el.dataset.k||0)*80);io.unobserve(el)}}),{threshold:0,rootMargin:'0px 0px -8% 0px'});
const plates=id=>D.filter(d=>d.rid===id).slice(0,3).map(d=>`<i class="mp">${window.FLART(d)}</i>`).join('');
const tags=r=>r.cuisine.split(',').map(t=>`<span>${esc(t.trim())}</span>`).join('');
const card=r=>`<article class="rcard" data-id="${r.id}" tabindex="0" role="button" aria-label="Open ${esc(r.name)}" style="--c:${esc(r.c)}"><div class="cvr"><div class="kb"></div><div class="rimg" style="${window.PH&&PH.r[r.id]?`background-image:url(${PH.r[r.id]})`:''}"></div><span class="mono">${esc(r.name[0])}</span><div class="pls">${plates(r.id)}</div><span class="chip">★ ${r.rating}</span></div><div class="rb"><h3>${esc(r.name)}</h3><p>${esc(r.tag)} · ${esc(r.area)}</p><div class="mt"><span class="eta">${r.eta} min</span><span>₹${r.cost} for two</span></div><div class="tg">${tags(r)}</div><span class="op ${r.open?'on':''}"><i></i>${r.open?'Open now':'Closed right now'}</span></div></article>`;
function render(rs){list=rs;const old=new Map([...grid.querySelectorAll('.rcard')].map(c=>[c.dataset.id,c.getBoundingClientRect()]));
 grid.innerHTML=rs.length?rs.map(card).join(''):'<p class="cm">No restaurants match. Try another cuisine or clear the search.</p>';
 grid.querySelectorAll('.rcard').forEach((c,i)=>{c.dataset.k=i%6;const o=old.get(c.dataset.id);
  if(o&&!rm()&&c.animate){c.classList.add('in');const n=c.getBoundingClientRect(),dx=o.left-n.left,dy=o.top-n.top;if(dx||dy)c.animate([{transform:`translate(${dx}px,${dy}px)`},{transform:'none'}],{duration:520,easing:'cubic-bezier(.3,0,.2,1)'})}
  else io.observe(c)})}
async function load(){const n=++seq;if(first)grid.innerHTML='<div class="sk"></div>'.repeat(6);
 try{const r=await fetch(window.CTX+'/api/restaurants?'+new URLSearchParams(st)),j=await r.json();if(n!==seq)return;if(!r.ok)throw 0;first=false;render(j.restaurants)}
 catch(e){grid.innerHTML='<p class="cm">Could not load restaurants. Refresh the page.</p>'}}
/* --- restaurant detail: parallax hero, sticky tabs with sliding indicator, reveal-on-scroll menu --- */
const rd=$('#rd'),box=$('#rdc');let spy,rio,raf;
const close=()=>document.body.classList.remove('rd');$('#rdx').onclick=close;addEventListener('keydown',e=>{if(e.key==='Escape')close()});
function open(id){const r=list.find(x=>x.id==id);if(!r)return;const items=D.filter(d=>d.rid===r.id),cats=CATS.filter(c=>items.some(d=>d.cat===c));
 box.innerHTML=`<div class="hero2" style="--c:${esc(r.c)}"><div class="hk" id="hk"></div><div class="hc"><h2>${esc(r.name)}</h2><p>${esc(r.tag)} · ${esc(r.area)}</p><div class="tg"><span>★ ${r.rating}</span><span>${r.eta} min</span><span>₹${r.cost} for two</span><span>${r.open?'Open now':'Closed right now'}</span></div></div></div>
 <nav class="tabs" aria-label="Menu sections"><div class="tin" id="tin">${cats.map((c,i)=>`<button data-tab="${c}" class="${i?'':'on'}">${c}</button>`).join('')}<i id="ind"></i></div></nav>
 <div class="menu">${cats.map(c=>`<section class="ms" id="ms-${c}" data-cat="${c}"><h3>${c}</h3>${items.filter(d=>d.cat===c).map(d=>`<div class="mi"><i style="background:${esc(d.f)}"></i><div><b>${esc(d.n)}<u class="vd ${d.veg?'v':'n'}" title="${d.veg?'Vegetarian':'Non-vegetarian'}"></u></b><span>${esc(d.note||'')} · ${d.cal} kcal</span></div><span class="pr">₹${d.p}</span><button class="add" data-add="${d.id}">Add</button></div>`).join('')}</section>`).join('')}</div>`;
 rd.scrollTop=0;document.body.classList.add('rd');
 const ind=$('#ind'),move=b=>{ind.style.transform=`translateX(${b.offsetLeft}px) scaleX(${b.offsetWidth})`};
 const tabs=[...box.querySelectorAll('[data-tab]')];requestAnimationFrame(()=>move(tabs[0]));
 const act=c=>tabs.forEach(b=>{const on=b.dataset.tab===c;b.classList.toggle('on',on);if(on)move(b)});
 tabs.forEach(b=>b.onclick=()=>$('#ms-'+b.dataset.tab).scrollIntoView({behavior:rm()?'auto':'smooth',block:'start'}));
 if(spy)spy.disconnect();spy=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)act(e.target.dataset.cat)}),{root:rd,rootMargin:'-25% 0px -65% 0px'});box.querySelectorAll('.ms').forEach(s=>spy.observe(s));
 if(rio)rio.disconnect();rio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');rio.unobserve(e.target)}}),{root:rd,threshold:.15});box.querySelectorAll('.mi').forEach(m=>rio.observe(m))}
rd.addEventListener('scroll',()=>{if(raf||rm())return;raf=requestAnimationFrame(()=>{raf=0;const k=$('#hk');if(k)k.style.transform=`translateY(${rd.scrollTop*.35}px) scale(1.08)`})},{passive:true});
grid.addEventListener('click',e=>{const c=e.target.closest('.rcard');if(c)open(c.dataset.id)});
grid.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){const c=e.target.closest('.rcard');if(c){e.preventDefault();open(c.dataset.id)}}});
load();
})();