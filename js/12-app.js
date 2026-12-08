(function(){
const F=window.FL,$=s=>document.querySelector(s),esc=F.esc;
const mem={},store={get(k,d){try{const v=localStorage.getItem('fl_'+k);return v?JSON.parse(v):d}catch(e){return mem[k]!==undefined?mem[k]:d}},set(k,v){mem[k]=v;try{localStorage.setItem('fl_'+k,JSON.stringify(v))}catch(e){}}};
const load=()=>{const a=store.get('addr',{list:[],sel:0});return a&&Array.isArray(a.list)?a:{list:[],sel:0}};
document.querySelector('header .ctl').insertAdjacentHTML('afterbegin','<button id="adrB">Addresses</button>');
document.body.insertAdjacentHTML('beforeend',`<section class="ovl" id="ar" aria-label="Addresses"><button class="x" id="arx">Close</button><div class="acw"><h2>Where should we <em>deliver</em>?</h2>
<form class="sup" id="arF"><input id="aL" placeholder="Label (Home, Work)" maxlength="20" aria-label="Label"><input id="aA" placeholder="House no, street, area" maxlength="120" aria-label="Address"><input id="aPin" placeholder="Pincode (6 digits)" inputmode="numeric" maxlength="6" aria-label="Pincode"><input id="aPh" placeholder="Phone (10 digits)" inputmode="numeric" maxlength="10" aria-label="Phone">
<p class="cm" id="arE" role="alert"></p><button class="on" type="submit">Save address</button></form><div id="arL"></div></div></section>`);
window.drawAddr=function(){const a=load();$('#arL').innerHTML=a.list.length?a.list.map((x,i)=>`<div class="ad ${i===a.sel?'sel':''}"><div><b>${esc(x.l)}</b><span class="m">${esc(x.a)}, ${esc(x.p)} · ${esc(x.ph)}</span></div><div><button data-use="${i}">${i===a.sel?'Selected':'Use'}</button> <button data-del="${i}" aria-label="Delete address">Delete</button></div></div>`).join(''):'<p class="cm">No saved addresses yet.</p>'};
$('#arF').onsubmit=e=>{e.preventDefault();const l=$('#aL').value.trim(),ad=$('#aA').value.trim(),p=$('#aPin').value.trim(),ph=$('#aPh').value.trim(),m=$('#arE');
 if(l.length<2)return m.textContent='Add a label like Home';if(ad.length<6)return m.textContent='Enter the full address';if(!/^\d{6}$/.test(p))return m.textContent='Pincode must be 6 digits';if(!/^[6-9]\d{9}$/.test(ph))return m.textContent='Enter a valid 10 digit mobile number';
 const a=load();if(a.list.length>=5)return m.textContent='You can save up to 5 addresses';a.list.push({l,a:ad,p,ph});a.sel=a.list.length-1;store.set('addr',a);m.textContent='';$('#arF').reset();drawAddr();F.toast('Address saved')};
$('#arL').onclick=e=>{const a=load(),u=e.target.closest('[data-use]'),d=e.target.closest('[data-del]');if(u)a.sel=+u.dataset.use;else if(d){a.list.splice(+d.dataset.del,1);a.sel=0}else return;store.set('addr',a);drawAddr()};
const close=()=>{document.body.classList.remove('ar');try{history.replaceState(null,'',location.pathname+location.search)}catch(e){location.hash=''}};
$('#arx').onclick=close;$('#adrB').onclick=()=>{location.hash='#/addresses'};
/* checkout needs an address; the bill shows it */
const pay=F.pay;F.pay=function(){if(!load().list.length){F.toast('Add a delivery address first');document.body.classList.remove('co');location.hash='#/addresses';return}return pay.apply(this,arguments)};
new MutationObserver(()=>{if(!$('#bk')||$('.dl'))return;const a=load(),x=a.list[a.sel];$('#bk').insertAdjacentHTML('afterend',`<div class="dl">Deliver to <b>${x?esc(x.l)+', '+esc(x.a):'no address yet'}</b><a id="dlc">${x?'Change':'Add'}</a></div>`);$('#dlc').onclick=()=>{document.body.classList.remove('co');location.hash='#/addresses'}}).observe(F.cl,{childList:true});
/* admin: status dropdown on recent orders (preview only; the Java app saves it via an admin servlet) */
const S=['Confirmed','Preparing','Ready','Out for Delivery','Delivered'];
const rt=$('#rt');if(rt)new MutationObserver(()=>{rt.querySelectorAll('tr').forEach(r=>{const c=r.children[3],pl=c&&c.querySelector('.pill');if(!pl)return;const cur=pl.textContent;c.innerHTML=`<select aria-label="Order status">${S.map(s=>`<option ${s===cur?'selected':''}>${s}</option>`).join('')}</select>`;c.firstChild.onchange=e=>F.toast('Order '+r.children[0].textContent+' marked '+e.target.value)})}).observe(rt,{childList:true});
})();