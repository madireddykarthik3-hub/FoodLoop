(function(){
const D=window.DISHES||[],$=s=>document.querySelector(s),rm=()=>matchMedia('(prefers-reduced-motion:reduce)').matches||document.documentElement.classList.contains('rm');
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const cart=new Map(),btn=$('#cartBtn'),badge=$('#cartN'),cl=$('#cl'),tt=$('#ctot');let shown=0,tm,mode='cart',coupon='';
function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(tm);tm=setTimeout(()=>t.classList.remove('on'),2200)}
function card(d,extra){return `<div class="rc" data-id="${d.id}"><i style="background:${esc(d.f)}"></i><div><b>${esc(d.n)}</b><span>₹${d.p}</span></div>${extra||'<button class="add" data-add="'+d.id+'">Add</button>'}</div>`}
function tween(to){const from=shown,t0=performance.now();shown=to;if(rm()){ctot.textContent='₹'+to;return}(function f(t){const k=Math.min(1,(t-t0)/400);ctot.textContent='₹'+Math.round(from+(to-from)*k);if(k<1)requestAnimationFrame(f)})(t0)}
const ctot=$('#ctot');
function render(){const n=[...cart.values()].reduce((a,x)=>a+x.q,0);badge.textContent=n;
 if(mode!=='bill')cl.innerHTML=cart.size?[...cart.values()].map(x=>`<div class="ci" data-id="${x.d.id}"><i class="mi">${window.FLART?window.FLART(x.d):""}</i><div><b>${esc(x.d.n)}</b><span>₹${x.d.p*x.q}</span></div><div class="q"><button data-q="-1" aria-label="Less">−</button>${x.q}<button data-q="1" aria-label="More">+</button></div></div>`).join(''):'<p style="color:var(--mut)">Your cart is empty. Add a dish to start a loop.</p>';
 tween([...cart.values()].reduce((a,x)=>a+x.d.p*x.q,0))}
function bump(){badge.classList.remove('bump');void badge.offsetWidth;badge.classList.add('bump')}
function fly(src){if(rm()||!src||!src.animate){bump();return}const a=src.getBoundingClientRect(),b=btn.getBoundingClientRect(),dot=document.createElement('div');
 dot.style.cssText='position:fixed;left:0;top:0;width:18px;height:18px;border-radius:50%;background:#FF6538;z-index:95;pointer-events:none';document.body.appendChild(dot);
 dot.animate([{transform:`translate(${a.x}px,${a.y}px)`},{transform:`translate(${(a.x+b.x)/2}px,${Math.min(a.y,b.y)-140}px) scale(1.3)`,offset:.5},{transform:`translate(${b.x+20}px,${b.y+10}px) scale(.4)`}],{duration:700,easing:'cubic-bezier(.4,0,.3,1)'}).onfinish=()=>{dot.remove();bump()}}
function add(id,src){const d=D.find(x=>x.id==id);if(!d)return;const e=cart.get(d.id);e?e.q++:cart.set(d.id,{d,q:1});fly(src);render()}
document.addEventListener('click',e=>{const a=e.target.closest('[data-add]');if(a){add(a.dataset.add,a);return}
 const q=e.target.closest('[data-q]');if(q){const row=q.closest('.ci'),it=cart.get(+row.dataset.id);it.q+=+q.dataset.q;if(it.q<1){row.classList.add('gone');setTimeout(()=>{cart.delete(it.d.id);render()},rm()?0:350)}else render()}});
const open=v=>document.body.classList.toggle('co',v);btn.onclick=()=>open(true);$('#cx').onclick=$('#ov').onclick=()=>open(false);
addEventListener('keydown',e=>{if(e.key==='Escape')open(false)});
const cgo=$('#cgo');window.FL={addMany:s=>{s.split(',').forEach(p=>{const[i,n]=p.split(':').map(Number),d=D.find(x=>x.id===i);if(d){const e=cart.get(i);e?e.q+=n:cart.set(i,{d,q:n})}});render();bump()},open:()=>document.body.classList.add('co'),cart,cl,cgo,esc,toast,rm,items:()=>[...cart.values()].map(x=>x.d.id+':'+x.q).join(','),coupon:()=>coupon,bill:()=>showBill(false),reset:()=>{cgo.style.display='';leave()},clear:()=>{cart.clear();render()}};
function leave(){mode='cart';document.body.classList.remove('bl');cgo.textContent='Checkout';render()}
async function showBill(tear){mode='bill';document.body.classList.add('bl');cgo.textContent='Pay now';
 const items=[...cart.values()].map(x=>x.d.id+':'+x.q).join(',');
 try{const r=await fetch(`${window.CTX}/api/bill?items=${items}&coupon=${encodeURIComponent(coupon)}`),j=await r.json();if(!r.ok)throw 0;
  const rows=[['Subtotal','₹'+j.subtotal],j.discount?['Coupon discount','−₹'+j.discount,'tear']:null,['Delivery',j.delivery?'₹'+j.delivery:'Free'],['GST 5%','₹'+j.gst],['Total','₹'+j.total,'big']].filter(Boolean);
  cl.innerHTML=`<button id="bk">Back to cart</button><div class="cpn" style="margin-top:12px"><input id="cin" placeholder="Coupon code" value="${esc(coupon)}" aria-label="Coupon code"><button id="cap">Apply</button></div><div class="cm ${j.couponOk?'ok':''}">${esc(j.couponMsg||'Try LOOP10 or FIRST50')}</div>`+rows.map((r,i)=>`<div class="br ${r[2]==='big'?'big':''} ${r[2]==='tear'&&tear?'tear':''}" style="--i:${i}"><span>${r[0]}</span><b>${r[1]}</b></div>`).join('');
  $('#bk').onclick=leave;$('#cap').onclick=()=>{coupon=$('#cin').value.trim();showBill(true)}}catch(e){toast('Could not calculate the bill');leave()}}
cgo.onclick=()=>{if(mode==='cart'){cart.size?showBill(false):toast('Add a dish first')}else (window.FL.pay||(()=>toast('Payment unavailable')))()};
/* add buttons on budget results */
const br=$('#bRes');if(br)[...br.children].forEach(c=>c.insertAdjacentHTML('beforeend',`<button class="add" data-add="${c.dataset.id}">Add</button>`));
/* Mood Menu */
const mood=$('#moodRes');
document.querySelectorAll('[data-mood]').forEach(b=>b.onclick=()=>{document.querySelectorAll('[data-mood]').forEach(x=>x.classList.toggle('on',x===b));
 const m=b.dataset.mood,r=D.filter(d=>(d.tags||'').split(',').includes(m));mood.innerHTML=r.length?r.map(d=>card(d)).join(''):'<p>No dishes for this mood yet.</p>';
 [...mood.children].forEach((c,i)=>{c.style.animationDelay=i*70+'ms';c.classList.add('in')})});
/* Combo Builder (Java decides) */
const bud=$('#cbB'),ppl=$('#cbP'),out=$('#cbOut');let seq=0,t2;
async function combo(){const n=++seq;try{const r=await fetch(`${window.CTX}/api/combo?budget=${+bud.value}&people=${+ppl.value}`),j=await r.json();if(n!==seq)return;if(!r.ok)throw 0;
  if(!j.items.length){out.innerHTML='<p>No starter, main and dessert fit that budget. Raise it a little.</p>';return}
  out.innerHTML=`<div class="tbl">${j.items.map((d,i)=>card(d,'').replace('class="rc"',`class="rc" style="--i:${i}"`)).join('')}</div><p class="cnt" style="margin-top:16px">₹${j.perPerson} per person, <b style="color:var(--gold)">₹${j.total}</b> for ${+ppl.value}</p><button class="on" id="cbAdd">Add all to cart</button>`;
  $('#cbAdd').onclick=e=>{j.items.forEach(d=>add(d.id,e.target));toast('Combo added')}}catch(e){out.innerHTML='<p>Enter a budget between 1 and 100000 and 1 to 20 people.</p>'}}
[bud,ppl].forEach(i=>i.addEventListener('input',()=>{clearTimeout(t2);t2=setTimeout(combo,250)}));combo();render();
})();
