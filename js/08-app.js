(function(){
const F=window.FL,$=s=>document.querySelector(s);let method='UPI',busy=false,stage='bill',token='',tim;
const nt=()=>crypto.randomUUID?crypto.randomUUID():String(Date.now())+Math.random().toString(36).slice(2);
const ST=['Confirmed','Preparing','Ready','Out for Delivery','Delivered'],wait=ms=>new Promise(r=>setTimeout(r,ms));
F.pay=function(){if(stage==='pay')return submit();stage='pay';token=nt();F.cgo.textContent='Confirm payment';F.cgo.disabled=false;form()};
function form(msg){F.cl.innerHTML=`<button id="pbk">Back to bill</button><h3 style="margin:16px 0 8px">Pay with</h3><div class="moods"><button data-m="UPI">UPI</button><button data-m="CARD">Card</button><button data-m="COD">Cash on delivery</button></div><div class="pf" id="pf"></div><p class="cm ${msg?'':'ok'}" id="pm">${msg||''}</p><p class="cm">Simulation only. No real money moves and no card numbers are collected.</p>`;
 $('#pbk').onclick=()=>{stage='bill';F.bill()};
 F.cl.querySelectorAll('[data-m]').forEach(b=>{b.classList.toggle('on',b.dataset.m===method);b.onclick=()=>{method=b.dataset.m;form()}});
 $('#pf').innerHTML=method==='UPI'?'<input id="upi" placeholder="name@bank" aria-label="UPI ID" autocomplete="off">':method==='CARD'?'<p class="cm">You will approve the card payment in the simulated gateway. Nothing is stored.</p>':'<p class="cm">Pay the rider in cash when the order arrives.</p>'}
async function submit(){if(busy)return;const upi=($('#upi')||{}).value||'';
 if(method==='UPI'&&!/^[\w.\-]{2,}@[A-Za-z]{2,}$/.test(upi.trim())){fail('Enter a UPI ID like name@bank');return}
 busy=true;F.cgo.disabled=true;F.cgo.textContent='Processing…';
 F.cl.innerHTML='<div class="proc" id="pr"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="40" fill="none" stroke="var(--line)" stroke-width="8"/><circle class="rg" cx="50" cy="50" r="40" fill="none" stroke="#FF6538" stroke-width="8" stroke-linecap="round" stroke-dasharray="70 200"/><path class="ck" d="M30 52l14 14 28-30" fill="none" stroke="#5FBF8F" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/></svg></div><p class="cm" style="text-align:center">Secure checkout</p>';
 try{const body=new URLSearchParams({items:F.items(),coupon:F.coupon(),method,upi,token});
  const [r]=await Promise.all([fetch(window.CTX+'/api/pay',{method:'POST',body}),wait(F.rm()?0:1500)]);const j=await r.json();if(!r.ok)throw new Error(j.error||'Payment failed');
  $('#pr').classList.add('ok');await wait(F.rm()?0:900);done(j)}catch(e){busy=false;token=nt();F.cgo.disabled=false;F.cgo.textContent='Confirm payment';fail(e.message||'Payment failed')}}
function fail(m){form(m);if(!F.rm())F.cl.classList.add('shake');setTimeout(()=>F.cl.classList.remove('shake'),500)}
function done(o){stage='done';busy=false;F.clear();F.cgo.style.display='none';
 F.cl.innerHTML=`<div class="proc ok" style="height:120px"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="40" fill="none" stroke="#5FBF8F" stroke-width="6"/><path class="ck" d="M30 52l14 14 28-30" fill="none" stroke="#5FBF8F" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/></svg></div><h3 style="text-align:center;margin:0">Order #${o.id} confirmed</h3><p class="cm" style="text-align:center">Ref ${F.esc(o.txnRef)} · ${F.esc(o.method)} · ₹${o.total}</p><div class="trk" id="trk"><i class="f"></i>${ST.map((s,i)=>`<div class="st s${i}">${s}</div>`).join('')}</div><button class="on" id="again">Order something else</button>`;
 $('#again').onclick=()=>{clearInterval(tim);stage='bill';F.reset()};confetti();track(o.id,o.status);
 clearInterval(tim);tim=setInterval(async()=>{try{const r=await fetch(window.CTX+'/api/order?id='+o.id),j=await r.json();track(o.id,j.status);if(j.status==='Delivered')clearInterval(tim)}catch(e){}},2000)}
function track(id,status){const t=$('#trk');if(!t)return;const k=ST.indexOf(status);t.style.setProperty('--p',k/(ST.length-1));
 t.querySelectorAll('.st').forEach((e,i)=>{e.classList.toggle('d',i<=k);e.classList.toggle('a',i===k&&i<4)})}
function confetti(){if(F.rm())return;const c=document.createElement('canvas');c.id='cf';c.width=innerWidth;c.height=innerHeight;document.body.appendChild(c);const x=c.getContext('2d'),cols=['#FF6538','#E8B55A','#245C45','#FFF8EF'];
 const ps=Array.from({length:Math.min(120,innerWidth<700?70:120)},()=>({x:innerWidth/2,y:innerHeight*.45,vx:(Math.random()-.5)*14,vy:-Math.random()*13-3,r:Math.random()*6.3,w:5+Math.random()*5,c:cols[Math.random()*4|0]}));let f=0;
 (function t(){x.clearRect(0,0,c.width,c.height);ps.forEach(p=>{p.vy+=.3;p.x+=p.vx;p.y+=p.vy;p.vx*=.99;p.r+=.2;x.save();x.translate(p.x,p.y);x.rotate(p.r);x.fillStyle=p.c;x.fillRect(-p.w/2,-2,p.w,4);x.restore()});if(++f<130)requestAnimationFrame(t);else c.remove()})()}
})();