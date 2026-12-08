(function(){
const F=window.FL,$=s=>document.querySelector(s),D=window.DISHES||[],RS=window.__RS||[],esc=F.esc,CUSTOM=[];
const css=document.createElement('style');css.textContent=`
.hs{position:relative;margin-top:26px;max-width:520px}.hsb{display:flex;align-items:center;border:1px solid var(--line);border-radius:99px;padding:4px 16px;background:var(--card)}.hsb:focus-within{border-color:var(--tang)}
.hsb input{flex:1;background:transparent;border:0;outline:0;color:var(--fg);font:600 16px var(--ui);padding:12px 0}kbd{font:600 12px var(--ui);border:1px solid var(--line);border-radius:6px;padding:1px 7px;color:var(--mut)}
.sl{position:absolute;left:0;right:0;top:calc(100% + 8px);z-index:30;list-style:none;margin:0;padding:6px;background:var(--card);border:1px solid var(--line);border-radius:22px;box-shadow:0 20px 50px rgba(0,0,0,.4)}.sl[hidden]{display:none}
.sl li,.pi{display:flex;justify-content:space-between;gap:12px;padding:10px 14px;border-radius:14px;cursor:pointer}.sl li.a,.pi.a,.sl li:hover,.pi:hover{background:rgba(255,101,56,.16)}.sl b,.pi b{font:700 15px var(--hd)}.sl small,.pi small{color:var(--mut)}
.cta{display:flex;gap:10px;flex-wrap:wrap;margin-top:16px}.cta button{padding:12px 20px}
#ck{position:fixed;inset:0;z-index:98;background:rgba(0,0,0,.6);display:grid;justify-items:center;align-items:start;padding:12vh 16px;opacity:0;visibility:hidden;transition:opacity .25s,visibility 0s .25s}body.ck #ck{opacity:1;visibility:visible;transition:opacity .25s}
.ckc{width:min(560px,100%);background:var(--card);border:1px solid var(--line);border-radius:28px;padding:10px;transform:translateY(-14px) scale(.98);transition:transform .35s cubic-bezier(.3,1.4,.5,1)}body.ck .ckc{transform:none}
.ckc input{width:100%;background:transparent;border:0;border-bottom:1px solid var(--line);outline:0;color:var(--fg);font:600 17px var(--ui);padding:14px 14px 16px}.pl2{max-height:46vh;overflow:auto;padding-top:6px}
#dm{position:fixed;inset:0;z-index:97;background:rgba(0,0,0,.62);display:grid;place-items:center;padding:16px;opacity:0;visibility:hidden;transition:opacity .3s,visibility 0s .3s}body.dm #dm{opacity:1;visibility:visible;transition:opacity .3s}
.dmc{position:relative;width:min(780px,100%);max-height:92vh;overflow:auto;background:var(--card);border:1px solid var(--line);border-radius:36px;display:grid;grid-template-columns:1fr 1fr;transform:translateY(24px) scale(.96);transition:transform .5s cubic-bezier(.3,1.4,.5,1)}body.dm .dmc{transform:none}
.dmc .dx{position:absolute;right:14px;top:14px;z-index:2}.dpl{display:grid;place-items:center;padding:40px 20px;background:radial-gradient(circle at 50% 45%,var(--c),transparent 68%) ,var(--bg);background-blend-mode:normal}
.dph{position:absolute;inset:14px;border-radius:50%;background:center/cover no-repeat;z-index:0;box-shadow:inset 0 0 30px rgba(0,0,0,.35)}.plt .ao{z-index:1}.dph~.ao.on{opacity:.4;mix-blend-mode:screen}.plt{position:relative;width:min(250px,60vw);aspect-ratio:1;border-radius:50%;background:radial-gradient(circle at 35% 35%,rgba(255,255,255,.25),transparent 45%),var(--f);box-shadow:inset 0 0 0 14px #F3EDE3,0 0 var(--g,20px) rgba(255,101,56,var(--ga,.2));animation:heat2 calc(3.2s - var(--lv,1)*.7s) ease-in-out infinite}
@keyframes heat2{50%{transform:scale(1.035)}}
.ao{position:absolute;inset:0;pointer-events:none;opacity:0;transition:opacity .3s}.ao.on{opacity:1}
.ao0::before{content:"";position:absolute;inset:24%;border-radius:50%;background:rgba(242,193,78,.85);transform:scale(0);transition:transform .9s cubic-bezier(.3,1.2,.4,1)}.ao0.on::before{transform:scale(1)}
.ao2::before{content:"";position:absolute;inset:32%;border-radius:50%;border:7px solid #C8401C;opacity:.9;transform:scale(.3);transition:transform .7s cubic-bezier(.3,1.5,.5,1)}.ao2.on::before{transform:scale(1)}
.ao1 i{position:absolute;width:12px;height:12px;border-radius:50%;background:#4C9A57}.ao1.on i{animation:dt .6s cubic-bezier(.3,1.5,.5,1) both;animation-delay:calc(var(--k)*.07s)}@keyframes dt{from{transform:translateY(-110px);opacity:0}to{transform:none;opacity:1}}
.dbd{padding:34px 28px 24px;display:flex;flex-direction:column;gap:14px}.dbd h3{font:700 32px/1 var(--hd);letter-spacing:-.04em;margin:0}.sp{display:grid;gap:6px}.sp input{width:100%;accent-color:#FF6538}
.fls{display:flex;gap:6px;align-items:center}.fl{width:26px;height:26px;opacity:.15;transform:scale(.7);transition:opacity .3s,transform .4s cubic-bezier(.3,1.6,.5,1);fill:#FF6538}.fl.lit{opacity:1;transform:scale(1);animation:flk .8s ease-in-out infinite alternate}.fl:nth-child(2).lit{animation-delay:.2s}.fl:nth-child(3).lit{animation-delay:.4s}.dmc[data-l="3"] .fl.lit{filter:drop-shadow(0 0 7px #FF6538);fill:#FF3B1F}
@keyframes flk{to{transform:scale(1.12) rotate(-4deg)}}
.dft{display:flex;gap:12px;align-items:center;margin-top:auto;flex-wrap:wrap}.dft .on{flex:1;padding:13px}
.dad button.on{background:var(--tang)}.dd{cursor:pointer}.bt b,.mi b,.rc>div>b{cursor:pointer}
@media (max-width:760px){.dmc{grid-template-columns:1fr}.dpl{padding:60px 20px 20px}}`;document.head.appendChild(css);
const SN=['Mild','Medium','Hot','Fire'],ADD={Mains:[['Extra cheese',30],['Extra topping',25],['Extra sauce',15]],Starters:[['Extra cheese',30],['Extra topping',25],['Extra sauce',15]],Desserts:[['Extra topping',25],['Extra sauce',15]],Drinks:[['Extra ice',0],['Extra topping',20]]};
const hasSpice=d=>d.cat==='Mains'||d.cat==='Starters';
/* search (in the Java app this is a debounced call to /api/search) */
function find(q){q=q.trim().toLowerCase();if(!q)return[];const o=[];
 RS.forEach(r=>{if((r.name+' '+r.cuisine).toLowerCase().includes(q))o.push({t:'r',id:r.id,l:r.name,s:'Restaurant · '+r.cuisine})});
 D.forEach(d=>{if((d.n+' '+(d.note||'')).toLowerCase().includes(q)){const r=RS.find(x=>x.id===d.rid);o.push({t:'d',id:d.id,l:d.n,s:'₹'+d.p+(r?' · '+r.name:'')})}});
 return o.sort((a,b)=>b.l.toLowerCase().startsWith(q)-a.l.toLowerCase().startsWith(q)).slice(0,8)}
function openRest(id,again){const c=document.querySelector('.rcard[data-id="'+id+'"]');if(c){c.click();return}if(again)return F.toast('Clear the restaurant filters to see it');const a=document.querySelector('[data-cu=""]');if(a)a.click();setTimeout(()=>openRest(id,1),700)}
function pick(it){if(it.t==='d')openDish(it.id);else openRest(it.id)}
/* hero search bar + CTAs */
$('.hero .sub').insertAdjacentHTML('afterend','<form class="hs" id="hsf" role="search"><div class="hsb"><input id="hs" type="search" placeholder="Search a dish or restaurant" autocomplete="off" maxlength="60" aria-label="Search dishes or restaurants" aria-controls="hsl"><kbd>/</kbd></div><ul class="sl" id="hsl" role="listbox" hidden></ul></form><div class="cta"><button class="on" id="c1">Explore Food</button><button id="c2">Find Food Within Budget</button></div>');
const hs=$('#hs'),hl=$('#hsl');let hr=[],ha=-1,ht;
const go=id=>$(id).scrollIntoView({behavior:F.rm()?'auto':'smooth'});$('#c1').onclick=()=>go('#restaurants');$('#c2').onclick=()=>go('#budget');
function drawH(){hl.innerHTML=hr.map((r,i)=>`<li role="option" data-i="${i}" class="${i===ha?'a':''}"><b>${esc(r.l)}</b><small>${esc(r.s)}</small></li>`).join('')||'<li><small>No match. Try biryani, pizza or a restaurant name.</small></li>';hl.hidden=!hs.value.trim()}
hs.addEventListener('input',()=>{clearTimeout(ht);ht=setTimeout(()=>{hr=find(hs.value);ha=-1;drawH()},150)});
hs.addEventListener('keydown',e=>{if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();ha=(ha+(e.key==='ArrowDown'?1:-1)+hr.length)%Math.max(hr.length,1);drawH()}else if(e.key==='Escape'){hl.hidden=true}});
$('#hsf').onsubmit=e=>{e.preventDefault();hr=find(hs.value);const it=hr[ha>=0?ha:0];if(it){hl.hidden=true;pick(it)}else{drawH()}};
hl.addEventListener('mousedown',e=>{const li=e.target.closest('[data-i]');if(li){e.preventDefault();hl.hidden=true;pick(hr[+li.dataset.i])}});
hs.addEventListener('blur',()=>setTimeout(()=>{hl.hidden=true},120));
/* command palette */
document.body.insertAdjacentHTML('beforeend','<div id="ck" role="dialog" aria-modal="true" aria-label="Quick search"><div class="ckc"><input id="cki" placeholder="Search dishes, restaurants or actions" autocomplete="off" maxlength="60" aria-label="Quick search"><div class="pl2" id="ckl"></div></div></div>');
const ACT=[['Open cart',()=>F.open()],['Favourites',()=>{location.hash='#/favourites'}],['Addresses',()=>{location.hash='#/addresses'}],['Help and support',()=>{location.hash='#/help'}],['Toggle theme',()=>$('#th').click()],['Budget finder',()=>go('#budget')],['Restaurants',()=>go('#restaurants')]];
let ci=[],ca=0;
function drawC(){const q=$('#cki').value.trim().toLowerCase();ci=ACT.filter(a=>!q||a[0].toLowerCase().includes(q)).map(a=>({l:a[0],s:'Action',f:a[1]})).concat(find(q).map(r=>({l:r.l,s:r.s,f:()=>pick(r)})));ca=Math.min(ca,Math.max(ci.length-1,0));
 $('#ckl').innerHTML=ci.map((r,i)=>`<div class="pi ${i===ca?'a':''}" data-i="${i}" role="option"><b>${esc(r.l)}</b><small>${esc(r.s)}</small></div>`).join('')||'<p class="cm" style="padding:12px">Nothing found.</p>'}
const ckOpen=()=>{document.body.classList.add('ck');$('#cki').value='';ca=0;drawC();setTimeout(()=>$('#cki').focus(),30)},ckClose=()=>document.body.classList.remove('ck');
const run=i=>{const r=ci[i];if(r){ckClose();setTimeout(r.f,60)}};
$('#cki').addEventListener('input',()=>{ca=0;drawC()});
$('#cki').addEventListener('keydown',e=>{if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();ca=(ca+(e.key==='ArrowDown'?1:-1)+ci.length)%Math.max(ci.length,1);drawC()}else if(e.key==='Enter'){e.preventDefault();run(ca)}});
$('#ckl').addEventListener('click',e=>{const x=e.target.closest('[data-i]');if(x)run(+x.dataset.i)});$('#ck').addEventListener('mousedown',e=>{if(e.target.id==='ck')ckClose()});
addEventListener('keydown',e=>{const t=e.target,typing=/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)||t.isContentEditable;
 if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();document.body.classList.contains('ck')?ckClose():ckOpen()}
 else if(e.key==='/'&&!typing&&!e.metaKey&&!e.ctrlKey){e.preventDefault();hs.scrollIntoView({block:'center'});hs.focus()}
 else if(e.key==='Escape'){ckClose();closeDish()}});
/* dish popup: spice-o-meter + add-ons, priced live */
const FL='<svg class="fl" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2c1 4 5 6 5 11a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-4-1-6 1-10z"/></svg>';
document.body.insertAdjacentHTML('beforeend','<div id="dm" role="dialog" aria-modal="true" aria-label="Customise dish"><div class="dmc" id="dmc"></div></div>');
let S=null,back=null;
function openDish(id){const d=D.find(x=>x.id===id);if(!d)return;S={d,sp:1,ad:0,q:1};back=document.activeElement;const adds=ADD[d.cat]||[],r=RS.find(x=>x.id===d.rid);
 $('#dmc').style.setProperty('--c',d.c);$('#dmc').style.setProperty('--f',d.f);
 $('#dmc').innerHTML=`<button class="dx" id="dxb">Close</button><div class="dpl"><div class="plt" id="plt">${window.PH&&PH.d[d.id]?`<div class="dph" style="background-image:url(${PH.d[d.id]})"></div>`:''}${adds.map((a,i)=>`<div class="ao ao${i}" data-ao="${i}">${i===1?[0,1,2,3,4,5].map(k=>`<i style="--k:${k};left:${22+(k*37)%52}%;top:${24+(k*53)%48}%"></i>`).join(''):''}</div>`).join('')}</div></div>
 <div class="dbd"><div><h3>${esc(d.n)}</h3><p class="cm" style="margin:6px 0 0">${esc(d.note||'')} · ${d.cal} kcal · ${d.veg?'Veg':'Non-veg'}${r?' · '+esc(r.name):''}</p></div>
 ${hasSpice(d)?`<div class="sp"><div class="fls">${FL+FL+FL}<b id="spl" style="margin-left:8px;font:700 15px var(--hd)">Medium</b></div><input id="sps" type="range" min="0" max="3" step="1" value="1" aria-label="Spice level"></div>`:''}
 ${adds.length?`<div class="chips dad">${adds.map((a,i)=>`<button data-ad="${i}" aria-pressed="false">${a[0]}${a[1]?' +₹'+a[1]:''}</button>`).join('')}</div>`:''}
 <div class="dft"><div class="q"><button id="dq1" aria-label="Less">−</button><b id="dqn">1</b><button id="dq2" aria-label="More">+</button></div><button class="on" id="dgo"></button></div></div>`;
 $('#dxb').onclick=closeDish;$('#dq1').onclick=()=>{S.q=Math.max(1,S.q-1);paint()};$('#dq2').onclick=()=>{S.q=Math.min(20,S.q+1);paint()};$('#dgo').onclick=addToCart;
 const sl=$('#sps');if(sl)sl.oninput=()=>{S.sp=+sl.value;paint()};
 $('#dmc').querySelectorAll('[data-ad]').forEach(b=>b.onclick=()=>{S.ad^=1<<+b.dataset.ad;paint()});
 document.body.classList.add('dm');paint();$('#dxb').focus()}
function unit(){const a=ADD[S.d.cat]||[];return S.d.p+a.reduce((s,x,i)=>s+((S.ad>>i&1)?x[1]:0),0)}
function paint(){const dc=$('#dmc'),lv=hasSpice(S.d)?S.sp:1;dc.dataset.l=lv;const pl=$('#plt');pl.style.setProperty('--lv',lv);pl.style.setProperty('--g',(20+lv*26)+'px');pl.style.setProperty('--ga',(.18+lv*.14).toFixed(2));
 dc.querySelectorAll('.fl').forEach((f,i)=>f.classList.toggle('lit',i<Math.min(3,lv+1)));const l=$('#spl');if(l)l.textContent=SN[S.sp];
 dc.querySelectorAll('[data-ad]').forEach(b=>{const on=!!(S.ad>>+b.dataset.ad&1);b.classList.toggle('on',on);b.setAttribute('aria-pressed',on);const ao=dc.querySelector('[data-ao="'+b.dataset.ad+'"]');if(ao)ao.classList.toggle('on',on)});
 $('#dqn').textContent=S.q;$('#dgo').textContent='Add to cart · ₹'+unit()*S.q}
function closeDish(){if(!document.body.classList.contains('dm'))return;document.body.classList.remove('dm');if(back&&back.focus)try{back.focus()}catch(e){}}
$('#dm').addEventListener('mousedown',e=>{if(e.target.id==='dm')closeDish()});
function addToCart(){const{d,q}=S,sp=hasSpice(d)?S.sp:1,adds=ADD[d.cat]||[],ch=adds.filter((_,i)=>S.ad>>i&1);
 if(sp===1&&!ch.length)F.addMany(d.id+':'+q);
 else{const vid=10000+d.id*100+sp*10+S.ad;let c=CUSTOM.find(x=>x.id===vid);
  if(!c){const parts=[];if(hasSpice(d)&&sp!==1)parts.push(SN[sp]);ch.forEach(a=>parts.push(a[0].toLowerCase()));c=Object.assign({},d,{id:vid,n:d.n+' ('+parts.join(', ')+')',p:unit(),custom:1,base:d.id});CUSTOM.push(c)}
  const e=F.cart.get(vid);e?e.q+=q:F.cart.set(vid,{d:c,q});F.addMany('0:0')}
 closeDish();F.toast('Added to cart')}
/* open the popup from any dish name or plate */
document.addEventListener('click',e=>{if(e.target.closest('button,a,input,select,.hb'))return;const t=e.target.closest('.bt,.mi,.rc');if(!t)return;
 let id=+t.dataset.id;if(!id){const a=t.querySelector('[data-add]');id=a?+a.dataset.add:0}if(id&&id<10000)openDish(id)});
/* customised dishes need their price known when the preview prices a bill (the Java app would store the choices and price them on the server) */
const _f=window.fetch;window.fetch=function(u,o){const s=String(u);if(/\/api\/(bill|pay)/.test(s)&&CUSTOM.length){CUSTOM.forEach(c=>{if(!D.includes(c))D.push(c)});const p=_f.call(window,u,o),clean=()=>{for(let i=D.length-1;i>=0;i--)if(D[i].custom)D.splice(i,1)};p.then(clean,clean);return p}return _f.call(window,u,o)};
})();