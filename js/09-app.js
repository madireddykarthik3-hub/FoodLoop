(function(){
const F=window.FL,$=s=>document.querySelector(s),D=window.DISHES||[],esc=F.esc,wait=ms=>new Promise(r=>setTimeout(r,ms));
const _f=window.fetch;let csrf='',user=null,mode='login',busy=false;
window.fetch=(u,o)=>{o=o||{};if(String(o.method||'GET').toUpperCase()==='POST'&&csrf)o.headers=Object.assign({'X-CSRF-Token':csrf},o.headers||{});return _f.call(window,u,o)};
async function api(p,body){const r=await fetch(window.CTX+'/api/'+p,body?{method:'POST',body:new URLSearchParams(body)}:undefined),j=await r.json().catch(()=>({}));if(!r.ok)throw new Error(j.error||'Something went wrong');if(j.csrf)csrf=j.csrf;return j}
const acct=$('#acct'),show=id=>{document.body.classList.remove('au','ac','ad');if(id)document.body.classList.add(id)};
const setUser=u=>{user=u;acct.textContent=u?u.name.split(' ')[0]:'Sign in'};
const shake=el=>{if(F.rm())return;el.classList.remove('shake');void el.offsetWidth;el.classList.add('shake')};
function tween(el,to,pre){const t0=performance.now();(function f(t){const k=F.rm()?1:Math.min(1,(t-t0)/900);el.textContent=(pre||'')+Math.round(to*k);if(k<1)requestAnimationFrame(f)})(t0)}
acct.onclick=()=>user?openAcc():openAuth();
document.querySelectorAll('[data-close]').forEach(b=>b.onclick=()=>show());addEventListener('keydown',e=>{if(e.key==='Escape')show()});
/* --- sign in / register: the plate assembles as fields become valid --- */
function valid(){const n=$('#aN').value.trim().length>=2,e=/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test($('#aE').value.trim()),p=$('#aP').value.length>=8;return mode==='register'?[n,e,p]:[e,p,e&&p]}
const layers=()=>{const v=valid();['#l1','#l2','#l3'].forEach((s,i)=>$(s).classList.toggle('on',v[i]))};
['#aN','#aE','#aP'].forEach(s=>$(s).addEventListener('input',layers));
document.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{mode=b.dataset.t;document.querySelectorAll('[data-t]').forEach(x=>x.classList.toggle('on',x===b));$('#fn').style.display=mode==='register'?'':'none';$('#aGo').textContent=mode==='register'?'Create account':'Sign in';$('#aP').autocomplete=mode==='register'?'new-password':'current-password';$('#aM').textContent='';layers()});
function openAuth(){$('#aH').textContent=window.PREVIEW?'Preview demo admin: admin@foodloop.in / admin123':'';$('#lid').classList.remove('show','lift');layers();show('au')}
$('#aGo').onclick=async()=>{if(busy)return;const v=valid(),m=$('#aM');m.className='cm';
 const bad=mode==='register'&&!v[0]?'Enter your name (2 or more characters)':!v[mode==='register'?1:0]?'Enter a valid email':!v[mode==='register'?2:1]?'Password needs 8 or more characters':'';
 if(bad){m.textContent=bad;shake($('#au .frm'));return}
 busy=true;$('#aGo').disabled=true;
 try{const j=await api('auth/'+mode,{name:$('#aN').value.trim(),email:$('#aE').value.trim(),password:$('#aP').value});
  const lid=$('#lid');lid.classList.add('show');await wait(F.rm()?0:500);lid.classList.add('lift');await wait(F.rm()?0:1100);
  setUser(j.user);show();F.toast('Welcome, '+j.user.name.split(' ')[0]);$('#aP').value=''}
 catch(e){m.textContent=e.message;shake($('#au .frm'))}
 busy=false;$('#aGo').disabled=false};
/* --- account: loyalty ring + order history + reorder --- */
const status=s=>`<span class="pill">${esc(s)}</span>`;
async function openAcc(){show('ac');$('#acN').textContent='Hello, '+user.name.split(' ')[0];$('#adB').style.display=user.role==='ADMIN'?'':'none';
 const box=$('#oh');box.innerHTML='<p class="cm">Loading orders…</p>';
 try{const m=await api('auth/me');setUser(m.user);const pts=m.user.points||0;tween($('#pts'),pts);const left=500-pts%500;$('#ptn').textContent=left+' points to your next reward';
  $('#rg').style.strokeDashoffset=226;requestAnimationFrame(()=>requestAnimationFrame(()=>{$('#rg').style.strokeDashoffset=226*(1-(pts%500)/500)}));
  const j=await api('orders');
  box.innerHTML=j.orders.length?j.orders.map((o,i)=>{const names=o.items.split(',').map(p=>{const[a,n]=p.split(':');return n+'× '+((D.find(d=>d.id==a)||{}).n||'Dish')}).join(', ');
   return `<div class="oh" style="--i:${i}"><div><b>#${o.id} · ₹${o.total}</b><span>${esc(names)}</span><span>${new Date(o.at.includes('T')?o.at:o.at.replace(' ','T')+'Z').toLocaleDateString()} ${status(o.status)}</span></div><button data-re="${esc(o.items)}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M20 12a8 8 0 1 1-3-6.2M20 4v5h-5"/></svg>Reorder</button></div>`}).join(''):'<p class="cm">No orders yet. Your first one earns Loop Points.</p>';
  box.querySelectorAll('[data-re]').forEach(b=>b.onclick=async()=>{b.classList.add('sp');await wait(F.rm()?0:650);F.reset();F.addMany(b.dataset.re);show();F.open();F.toast('Added to your cart')})
 }catch(e){box.innerHTML='<p class="cm">'+esc(e.message)+'</p>'}}
$('#lo').onclick=async()=>{try{await api('auth/logout',{})}catch(e){}try{await api('auth/me')}catch(e){}setUser(null);show();F.toast('Signed out')};
/* --- admin dashboard (server re-checks the role) --- */
$('#adB').onclick=async()=>{show('ad');const t=$('#rt'),c=$('#chb');c.classList.remove('go');
 try{const j=await api('admin/stats');tween($('#k1'),j.orders);tween($('#k2'),j.revenue,'₹');tween($('#k3'),j.customers);
  const mx=Math.max(1,...j.days.map(d=>d.total));c.innerHTML=j.days.map((d,i)=>`<i style="--h:${(d.total/mx).toFixed(3)};transition-delay:${i*80}ms" title="₹${d.total}"></i>`).join('');
  $('#chl').innerHTML=j.days.map(d=>`<span>${esc(String(d.d).slice(5))}</span>`).join('');requestAnimationFrame(()=>requestAnimationFrame(()=>c.classList.add('go')));
  t.innerHTML=j.recent.map((r,i)=>`<tr style="--i:${i}"><td>#${r.id}</td><td>${esc(r.customer)}</td><td>₹${r.total}</td><td>${status(r.status)}</td></tr>`).join('')||'<tr><td colspan="4">No orders yet</td></tr>'}
 catch(e){t.innerHTML='<tr><td colspan="4">'+esc(e.message)+'</td></tr>'}};
(async()=>{try{const j=await api('auth/me');setUser(j.user)}catch(e){}})();
})();