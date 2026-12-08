(function(){
const D=window.DISHES||[],$=s=>document.querySelector(s),R=Math.random;
const sl=$('#bSl'),amt=$('#bAmt'),cnt=$('#bCnt'),res=$('#bRes'),cv=$('#bJar'),cx=cv.getContext('2d');
const MAX=1000,rm=()=>matchMedia('(prefers-reduced-motion:reduce)').matches||document.documentElement.classList.contains('rm');
let veg='',cat='',shown=0,last=+sl.value,coins=[],fill=last/MAX,tgt=fill,tm,seq=0;
res.innerHTML=D.map(d=>`<div class="rc" data-id="${d.id}"><i style="background:${d.f}"></i><div><b>${d.n.replace(/</g,'&lt;')}</b><span>₹${d.p}</span></div></div>`).join('');
const cards=[...res.children];
function count(to){const from=shown,t0=performance.now();shown=to;if(rm()){cnt.textContent=to;return}
 (function f(t){const k=Math.min(1,(t-t0)/450);cnt.textContent=Math.round(from+(to-from)*k);if(k<1)requestAnimationFrame(f)})(t0)}
async function search(){const n=++seq,q=new URLSearchParams({amount:sl.value});if(veg)q.set('veg',veg);if(cat)q.set('category',cat);
 try{const r=await fetch(window.CTX+'/api/budget?'+q),j=await r.json();if(n!==seq)return;if(!r.ok)throw 0;
  const ok=new Set(j.items.map(i=>i.id));
  cards.forEach(c=>{const was=c.classList.contains('out'),fits=ok.has(+c.dataset.id);c.classList.toggle('out',!fits);
   if(fits&&was&&!rm()){c.classList.remove('in');void c.offsetWidth;c.classList.add('in')}});
  count(j.count)}catch(e){cnt.textContent='–'}}
function onMove(){amt.textContent=sl.value;const dv=+sl.value-last;last=+sl.value;tgt=last/MAX;
 if(!rm()&&dv>0)for(let i=0;i<Math.min(10,1+dv/40);i++)coins.push({x:60+R()*120,y:-10-R()*60,v:2+R()*2,r:9+R()*4});
 else if(rm())fill=tgt;
 clearTimeout(tm);tm=setTimeout(search,120)}
sl.addEventListener('input',onMove);
document.querySelectorAll('[data-veg]').forEach(b=>b.onclick=()=>{veg=b.dataset.veg;document.querySelectorAll('[data-veg]').forEach(x=>x.classList.toggle('on',x===b));search()});
document.querySelectorAll('[data-cat]').forEach(b=>b.onclick=()=>{cat=b.dataset.cat;document.querySelectorAll('[data-cat]').forEach(x=>x.classList.toggle('on',x===b));search()});
/* coin jar canvas (transform-free 2D drawing, paused off-screen) */
let vis=false,run=false;const dpr=Math.min(devicePixelRatio||1,2);
function size(){cv.width=240*dpr;cv.height=300*dpr;cx.setTransform(dpr,0,0,dpr,0,0)}size();
function draw(){cx.clearRect(0,0,240,300);const top=270-fill*210;
 cx.fillStyle='rgba(232,181,90,.85)';cx.fillRect(34,top,172,270-top);
 cx.strokeStyle='rgba(255,248,239,.5)';cx.lineWidth=3;cx.beginPath();cx.moveTo(30,50);cx.lineTo(30,270);cx.lineTo(210,270);cx.lineTo(210,50);cx.stroke();
 cx.strokeStyle='rgba(255,248,239,.5)';cx.strokeRect(24,38,192,10);
 coins=coins.filter(c=>{c.y+=c.v;c.v+=.25;if(c.y>top-c.r)return false;cx.fillStyle='#E8B55A';cx.beginPath();cx.arc(c.x,c.y,c.r,0,6.3);cx.fill();cx.strokeStyle='#8A6A25';cx.lineWidth=1.5;cx.stroke();
  cx.fillStyle='#8A6A25';cx.font='700 10px sans-serif';cx.textAlign='center';cx.fillText('₹',c.x,c.y+3.5);return true});
 fill+=(tgt-fill)*.12}
function loop(){if(run)return;run=true;(function t(){if(!vis){run=false;return}draw();requestAnimationFrame(t)})()}
new IntersectionObserver(e=>{vis=e[0].isIntersecting;if(vis)loop()}).observe(cv);
search();
})();
