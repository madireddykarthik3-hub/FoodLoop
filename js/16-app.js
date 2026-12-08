/* ===== HERO v2 logic: featured dish stage ===== */
(function(){
const hx=document.getElementById('hx');if(!hx)return;
const F=window.FL||{},D=window.DISHES||[],PH=window.PH||{d:{}},rm=()=>!!(F.rm&&F.rm());
const SET=[
 {id:1,tab:'Biryani',l:['The Hyderabadi','Dum Biryani'],b:'Slow-cooked basmati layered with spiced chicken, saffron and fried onions.',fx:'steam',a:'#E8B55A'},
 {id:4,tab:'Pizza',l:['The Margherita','Garden'],b:'Tomato, melted mozzarella and fresh basil on a thin, crisp base.',fx:'steam',a:'#F2C14E'},
 {id:8,tab:'Burgers',l:['The Smash','Burger Stack'],b:'Smashed patties stacked with melted cheese and house sauce in a toasted bun.',fx:'ember',a:'#FF6538'},
 {id:36,tab:'Kebabs',l:['The Seekh','Kebab Platter'],b:'Grilled minced-meat kebabs, served sizzling with mint chutney and onions.',fx:'ember',a:'#FF8A4C'},
 {id:40,tab:'Desserts',l:['The Molten','Choco Lava'],b:'A warm chocolate cake with a centre that flows the moment you cut in.',fx:'spark',a:'#E8B55A'}
].filter(s=>D.some(d=>d.id===s.id)&&PH.d[s.id]);
if(!SET.length){hx.style.display='none';return}
const $=s=>hx.querySelector(s),tl=$('#hxTabs'),plate=$('#hxPl8'),T=$('#hxT'),Dsc=$('#hxD'),M=$('#hxM'),P=$('#hxP'),Q=$('#hxQ'),A=$('#hxA');
const esc=F.esc||(s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])));
const DUR=6500;let cur=-1,q=1,tm=0,vis=true,hover=false;
hx.style.setProperty('--dur',DUR+'ms');
tl.innerHTML=SET.map((s,i)=>`<button role="tab" aria-selected="false" data-i="${i}">${esc(s.tab)}</button>`).join('');
const tabs=[...tl.children];
function show(n){
 if(n===cur)return;const s=SET[n],d=D.find(x=>x.id===s.id);
 hx.style.setProperty('--a',s.a);hx.dataset.fx=s.fx;
 tabs.forEach((b,k)=>b.setAttribute('aria-selected',k===n));
 {const sc=tl.parentElement;sc.scrollTo({left:Math.max(0,tabs[n].offsetLeft-24),behavior:'auto'})}
 tabs[n].style.animation='none';void tabs[n].offsetWidth;tabs[n].style.animation='';
 const old=plate.querySelector('.hx-img.cur');
 if(old){old.classList.remove('cur','in');old.classList.add('out');setTimeout(()=>old.remove(),650)}
 const el=document.createElement('div');el.className='hx-img cur in';el.innerHTML='<i></i>';el.firstChild.style.backgroundImage=`url(${PH.d[s.id]})`;plate.appendChild(el);
 T.innerHTML=s.l.map(x=>`<span class="ln"><span>${esc(x)}</span></span>`).join('');
 Dsc.textContent=s.b;P.textContent='₹'+d.p;
 M.innerHTML=`<i class="${d.veg?'':'nv'}" title="${d.veg?'Veg':'Non-veg'}"></i>${d.veg?'Veg':'Non-veg'}<span>·</span>${esc(d.cal||'')} kcal`;
 A.dataset.add=s.id;q=1;Q.textContent=1;
 hx.classList.remove('go');void hx.offsetWidth;hx.classList.add('go');
 fx.set(s.fx,s.a);cur=n;sched();
}
function sched(){clearTimeout(tm);hx.classList.toggle('still',rm());hx.classList.toggle('paused',!vis||hover||document.hidden);
 if(rm()||!vis||hover||document.hidden)return;tm=setTimeout(()=>show((cur+1)%SET.length),DUR)}
tl.addEventListener('click',e=>{const b=e.target.closest('[data-i]');if(b)show(+b.dataset.i)});
tl.addEventListener('keydown',e=>{if(e.key!=='ArrowRight'&&e.key!=='ArrowLeft')return;const n=(cur+(e.key==='ArrowRight'?1:-1)+SET.length)%SET.length;show(n);tabs[n].focus()});
$('#hxMn').onclick=()=>{q=Math.max(1,q-1);Q.textContent=q};
$('#hxPl').onclick=()=>{q=Math.min(9,q+1);Q.textContent=q};
A.addEventListener('click',()=>{if(q>1&&F.addMany)F.addMany(SET[cur].id+':'+(q-1));
 const sp=A.firstChild;sp.textContent='Added to cart';setTimeout(()=>{sp.textContent='Add to order'},1400)});
/* pause when pointer is on the text or plate */
const main=$('.hx-main');main.addEventListener('pointerenter',()=>{hover=true;sched()});main.addEventListener('pointerleave',()=>{hover=false;sched()});
document.addEventListener('visibilitychange',sched);
new IntersectionObserver(es=>{vis=es[0].isIntersecting;sched();fx.run()},{threshold:.05}).observe(hx);
/* swipe */
let sx=null;main.addEventListener('touchstart',e=>{sx=e.touches[0].clientX},{passive:true});
main.addEventListener('touchend',e=>{if(sx==null)return;const dx=e.changedTouches[0].clientX-sx;sx=null;if(Math.abs(dx)>50)show((cur+(dx<0?1:-1)+SET.length)%SET.length)},{passive:true});
/* mouse + scroll parallax */
let tx=0,ty=0,px=0,py=0,sy=0,raf=0;
function loop(){px+=(tx-px)*.08;py+=(ty-py)*.08;hx.style.setProperty('--px',px.toFixed(3));hx.style.setProperty('--py',py.toFixed(3));
 if(Math.abs(tx-px)>.002||Math.abs(ty-py)>.002)raf=requestAnimationFrame(loop);else raf=0}
hx.addEventListener('pointermove',e=>{if(rm()||e.pointerType==='touch')return;tx=e.clientX/innerWidth-.5;ty=e.clientY/innerHeight-.5;if(!raf)raf=requestAnimationFrame(loop)});
let st=0;addEventListener('scroll',()=>{if(st||rm())return;st=requestAnimationFrame(()=>{st=0;sy=Math.min(Math.max(scrollY,0),800);hx.style.setProperty('--sy',sy)})},{passive:true});
/* particles: steam wisps, embers, gold sparks */
const cv=$('#hxFx'),cx=cv.getContext('2d'),mob=matchMedia('(max-width:860px)').matches;
const rgb=h=>{const n=parseInt(h.slice(1),16);return[n>>16,n>>8&255,n&255]};
function sprite(c,a){const s=64,k=document.createElement('canvas');k.width=k.height=s;const g=k.getContext('2d'),r=g.createRadialGradient(s/2,s/2,0,s/2,s/2,s/2);
 r.addColorStop(0,`rgba(${c[0]},${c[1]},${c[2]},${a})`);r.addColorStop(.4,`rgba(${c[0]},${c[1]},${c[2]},${a*.35})`);r.addColorStop(1,`rgba(${c[0]},${c[1]},${c[2]},0)`);g.fillStyle=r;g.fillRect(0,0,s,s);return k}
const fx={W:0,H:0,ps:[],kind:'steam',spr:{},on:false,last:0,
 size(){const r=cv.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,1.5);this.d=d;this.W=cv.width=Math.max(1,r.width*d|0);this.H=cv.height=Math.max(1,r.height*d|0)},
 set(k,a){this.kind=k;this.ps=[];const c=rgb(a);this.spr={steam:sprite([255,248,239],.55),ember:sprite([255,170,70],1),hot:sprite(c,1),spark:sprite([255,226,150],1)}},
 spawn(){const W=this.W,H=this.H,d=this.d,k=this.kind,R=Math.random;
  if(k==='steam')return{t:'s',x:W*(.34+R()*.32),y:H*(.36+R()*.06),vx:(R()-.5)*.25*d,vy:-(.35+R()*.45)*d,s:(70+R()*80)*d,g:.35*d,l:0,ttl:230+R()*130|0,ph:R()*6,al:.1+R()*.08};
  if(k==='ember')return{t:'e',x:W*(.2+R()*.6),y:H*(.5+R()*.25),vx:(R()-.5)*.6*d,vy:-(.5+R()*1.3)*d,s:(7+R()*14)*d,l:0,ttl:90+R()*110|0,ph:R()*6,hot:R()<.35};
  return{t:'k',x:W*(.2+R()*.6),y:H*(.22+R()*.56),s:(10+R()*18)*d,l:0,ttl:70+R()*70|0,ph:R()*6}},
 draw(){const c=cx,W=this.W,H=this.H,cap=this.kind==='steam'?(mob?7:13):this.kind==='ember'?(mob?16:36):(mob?8:16);
  c.clearRect(0,0,W,H);if(this.ps.length<cap&&Math.random()<.5)this.ps.push(this.spawn());
  this.ps=this.ps.filter(p=>{p.l++;const u=p.l/p.ttl,f=Math.sin(Math.PI*Math.min(u,1));
   if(p.t==='s'){p.x+=p.vx+Math.sin(p.l*.03+p.ph)*.35*this.d;p.y+=p.vy;c.globalAlpha=f*p.al*2;const s=p.s*(1+u*.9);c.drawImage(this.spr.steam,p.x-s/2,p.y-s/2,s,s)}
   else if(p.t==='e'){p.x+=p.vx+Math.sin(p.l*.12+p.ph)*.5*this.d;p.y+=p.vy;c.globalCompositeOperation='lighter';c.globalAlpha=f*(.55+.45*Math.sin(p.l*.4+p.ph));const s=p.s*(1-u*.4);c.drawImage(p.hot?this.spr.ember:this.spr.hot,p.x-s,p.y-s,s*2,s*2);c.globalCompositeOperation='source-over'}
   else{c.globalCompositeOperation='lighter';c.globalAlpha=f;const s=p.s*(.6+.4*f);c.drawImage(this.spr.spark,p.x-s,p.y-s,s*2,s*2);c.globalAlpha=f*.9;c.fillStyle='#FFF1C4';c.fillRect(p.x-s*.9,p.y-.6*this.d,s*1.8,1.2*this.d);c.fillRect(p.x-.6*this.d,p.y-s*.9,1.2*this.d,s*1.8);c.globalCompositeOperation='source-over'}
   c.globalAlpha=1;return p.l<p.ttl&&p.y>-40})},
 run(){if(this.on||!vis||rm()||document.hidden){if(rm()){this.ps=[];cx.clearRect(0,0,this.W,this.H)}return}this.on=true;const tick=t=>{if(!vis||rm()||document.hidden){this.on=false;return}
   if(t-this.last>30){this.last=t;this.draw()}requestAnimationFrame(tick)};requestAnimationFrame(tick)}};
fx.size();addEventListener('resize',()=>fx.size());document.addEventListener('visibilitychange',()=>fx.run());
/* move the search bar and CTAs into the hero's bottom bar */
const bar=$('.hx-bar'),sc=$('.hx-scroll'),f=document.getElementById('hsf'),cta=document.getElementById('c1')&&document.getElementById('c1').parentElement;
if(f)bar.insertBefore(f,sc);if(cta)bar.insertBefore(cta,sc);
show(0);fx.run();
})();
