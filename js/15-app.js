(function(){
const F=window.FL,$=s=>document.querySelector(s),D=window.DISHES||[],esc=F.esc;
const css=document.createElement('style');css.textContent=`
#grp{border:1px dashed var(--line);border-radius:20px;padding:10px 12px;margin-top:12px;font-size:13px;color:var(--mut)}body.bl #grp{display:none}
#grp .gr{display:flex;gap:8px;flex-wrap:wrap;align-items:center}#grp button{padding:6px 12px;font-size:13px}#grp input{width:104px;background:transparent;border:1px solid var(--line);border-radius:99px;color:var(--fg);padding:6px 12px;font:600 13px var(--ui);text-transform:uppercase}
#grp .gc{font:700 18px var(--hd);letter-spacing:.12em;color:var(--gold)}#grp .fr{display:flex;justify-content:space-between;align-items:center;margin-top:8px;color:var(--fg)}
.lpx{border:1px solid var(--line);border-radius:18px;padding:10px 14px;margin:12px 0;font-size:13px;color:var(--mut);display:flex;justify-content:space-between;align-items:center;gap:10px}.lpx b{color:var(--fg)}.lpx button{padding:5px 12px;font-size:13px}`;document.head.appendChild(css);
const gmem={},ST={get(k){try{const v=localStorage.getItem(k);return v?JSON.parse(v):null}catch(e){return gmem[k]||null}},set(k,v){gmem[k]=v;try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
async function me(){try{const r=await fetch(window.CTX+'/api/auth/me'),j=await r.json();return j.user||null}catch(e){return null}}
/* ---------- group order ---------- */
document.querySelector('#cart .top').insertAdjacentHTML('afterend','<div id="grp"></div>');
const grp=$('#grp'),mid=Math.random().toString(36).slice(2,8),CH='ABCDEFGHJKMNPQRSTUVWXYZ23456789';let gc='',gname='',sig='',merged={};
const gk=c=>'fl_g_'+c;
const mine=()=>F.items().split(',').filter(p=>p&&+p.split(':')[0]<10000).join(',');
function clean(s){return String(s||'').split(',').map(p=>p.split(':').map(Number)).filter(([i,n])=>D.some(d=>d.id===i)&&Number.isInteger(n)&&n>=1&&n<=20).map(p=>p.join(':')).join(',')}
function others(){const g=ST.get(gk(gc));if(!g||!g.m)return[];return Object.entries(g.m).filter(([k,v])=>k!==mid&&v&&Date.now()-v.t<72e5).map(([k,v])=>({k,t:v.t,n:String(v.n||'Friend').slice(0,20),items:clean(v.items)})).filter(x=>x.items)}
function push(){if(!gc)return;const g=ST.get(gk(gc))||{m:{}};g.m=g.m||{};g.m[mid]={n:gname,items:mine(),t:Date.now()};ST.set(gk(gc),g)}
const qty=s=>s.split(',').reduce((a,p)=>a+(+p.split(':')[1]||0),0);
function drawG(force){if(!gc){grp.innerHTML='<div class="gr"><button id="gst">Start group order</button><form id="gjf" class="gr" style="gap:6px"><input id="gjc" placeholder="Join code" maxlength="6" aria-label="Group code" autocomplete="off"><button type="submit">Join</button></form></div><div style="margin-top:6px">Friends add dishes with your code. Preview: works between tabs of this browser.</div>';sig='';return}
 const o=others(),s=gc+JSON.stringify(o.map(x=>[x.k,x.t]))+JSON.stringify(Object.entries(merged));if(!force&&s===sig)return;sig=s;
 grp.innerHTML=`<div class="gr">Group <span class="gc">${esc(gc)}</span><button id="gcp">Copy</button><button id="glv">Leave</button></div>${o.length?o.map(x=>`<div class="fr"><span>${esc(x.n)} · ${qty(x.items)} item${qty(x.items)>1?'s':''}</span>${merged[x.k]===x.t?'<span>Added</span>':`<button data-gad="${esc(x.k)}">Add to my cart</button>`}</div>`).join(''):'<div style="margin-top:6px">Waiting for friends. Share the code.</div>'}`}
grp.addEventListener('click',async e=>{const t=e.target;
 if(t.id==='gst'){gname=((await me())||{name:'Host'}).name.split(' ')[0];let c='';const a=new Uint8Array(6);try{crypto.getRandomValues(a)}catch(_){a.forEach((_,i)=>a[i]=Math.random()*256)}a.forEach(x=>c+=CH[x%CH.length]);gc=c;push();drawG(true);F.toast('Group started: '+gc)}
 else if(t.id==='gcp'){try{navigator.clipboard.writeText(gc).then(()=>F.toast('Code copied'),()=>F.toast('Code: '+gc))}catch(_){F.toast('Code: '+gc)}}
 else if(t.id==='glv'){const g=ST.get(gk(gc));if(g&&g.m){delete g.m[mid];ST.set(gk(gc),g)}gc='';merged={};drawG(true)}
 else if(t.dataset.gad){const x=others().find(y=>y.k===t.dataset.gad);if(x){F.addMany(x.items);merged[x.k]=x.t;push();drawG(true);F.toast('Added '+x.n+"'s items")}}});
grp.addEventListener('submit',async e=>{e.preventDefault();const c=($('#gjc').value||'').trim().toUpperCase();if(!/^[A-Z2-9]{6}$/.test(c))return F.toast('Codes are 6 letters or digits');if(!ST.get(gk(c)))return F.toast('No group with that code');
 gname=((await me())||{name:'Guest '+mid.slice(0,2)}).name.split(' ')[0];gc=c;merged={};push();drawG(true);F.toast('Joined group '+c)});
setInterval(()=>{if(gc){push();drawG()}},2000);drawG(true);
/* ---------- Loop Points at checkout (100 points = ₹10, up to half the bill) ---------- */
let redeemOn=false,pts=0,last=null;
const _f=window.fetch;
window.fetch=async function(u,o){const s=String(u);
 if(/\/api\/bill/.test(s)){const r=await _f.call(window,u,o);if(!r.ok)return r;const j=await r.json(),base=j.subtotal-j.discount,rs=redeemOn?Math.min(Math.floor(pts/100)*10,Math.floor(base*.5/10)*10):0,net=base-rs,gst=Math.round(net*.05),nj=Object.assign({},j,{loyalty:rs,pointsUsed:rs*10,gst,total:net+j.delivery+gst});last=nj;return{ok:true,json:async()=>nj}}
 const r=await _f.call(window,u,o);
 if(/\/api\/pay/.test(s)&&r.ok&&last&&last.pointsUsed>0&&window.__cur){window.__cur.points=Math.max(0,window.__cur.points-last.pointsUsed)}
 return r};
let busy=false;
new MutationObserver(async()=>{const cl=F.cl;if($('#trk')){redeemOn=false;return}if(!$('#bk')||busy)return;
 const row=last&&last.loyalty>0&&!cl.querySelector('.lrow'),big=cl.querySelector('.br.big');
 if(row&&big)big.insertAdjacentHTML('beforebegin',`<div class="br lrow" style="--i:3"><span>Loop Points</span><b>−₹${last.loyalty}</b></div>`);
 if(cl.querySelector('.lpx'))return;busy=true;const u=await me();pts=u?u.points||0:0;busy=false;if(!$('#bk')||cl.querySelector('.lpx'))return;
 const box=cl.querySelector('.dl')||$('#bk');
 box.insertAdjacentHTML('afterend',!u?'<div class="lpx"><span>Sign in to earn Loop Points: 1 point per ₹10.</span></div>':pts<100?`<div class="lpx"><span>You have <b>${pts}</b> Loop Points. 100 points = ₹10 off.</span></div>`:`<div class="lpx"><span>You have <b>${pts}</b> Loop Points. 100 points = ₹10 off.</span><button id="lpt" class="${redeemOn?'on':''}" aria-pressed="${redeemOn}">${redeemOn?'Using points':'Use points'}</button></div>`);
 const b=$('#lpt');if(b)b.onclick=()=>{redeemOn=!redeemOn;F.bill()}}).observe(F.cl,{childList:true});
})();