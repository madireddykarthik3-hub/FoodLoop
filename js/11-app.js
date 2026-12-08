(function(){
const F=window.FL,$=s=>document.querySelector(s),D=window.DISHES||[],esc=F.esc;
/* storage: localStorage when allowed, memory otherwise. In the Java app these live in the favourites, reviews and complaints tables. */
const mem={},store={get(k,d){try{const v=localStorage.getItem('fl_'+k);return v?JSON.parse(v):d}catch(e){return mem[k]!==undefined?mem[k]:d}},set(k,v){mem[k]=v;try{localStorage.setItem('fl_'+k,JSON.stringify(v))}catch(e){}}};
let favs=store.get('favs',[]);if(!Array.isArray(favs))favs=[];favs=favs.filter(Number.isInteger);
const HEART='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7-4.6-9.3-9A5.4 5.4 0 0 1 12 6.2 5.4 5.4 0 0 1 21.3 12C19 16.4 12 21 12 21z"/></svg>';
const heart=id=>`<button class="hb ${favs.includes(id)?'on':''}" data-fav="${id}" aria-label="Favourite" aria-pressed="${favs.includes(id)}">${HEART}</button>`;
function toggle(id){const i=favs.indexOf(id);i>=0?favs.splice(i,1):favs.push(id);store.set('favs',favs);
 document.querySelectorAll(`[data-fav="${id}"]`).forEach(b=>{const on=favs.includes(id);b.classList.remove('on');void b.offsetWidth;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)});
 const n=$('#favN');if(n)n.textContent=favs.length;if(document.body.classList.contains('fv'))drawFav();F.toast(i>=0?'Removed from favourites':'Saved to favourites')}
document.addEventListener('click',e=>{const h=e.target.closest('[data-fav]');if(h)toggle(+h.dataset.fav)});
/* header buttons */
const ctl=document.querySelector('header .ctl');
ctl.insertAdjacentHTML('afterbegin','<button id="favB">Favourites <b id="favN">'+favs.length+'</b></button><button id="supB">Help</button>');
$('#favB').onclick=()=>go('#/favourites');$('#supB').onclick=()=>go('#/help');
/* overlays */
document.body.insertAdjacentHTML('beforeend',`
<section class="ovl" id="fv" aria-label="Favourites"><button class="x" data-xx>Close</button><div class="acw"><h2>Your <em>favourites</em></h2><div class="res" id="fvl"></div></div></section>
<section class="ovl" id="sp" aria-label="Help and support"><button class="x" data-xx>Close</button><div class="acw"><h2>How can we <em>help</em>?</h2>
 <form class="sup" id="spF"><select id="spT" aria-label="Type"><option>Complaint</option><option>Refund request</option><option>Feedback</option></select>
 <input id="spO" placeholder="Order number (optional)" maxlength="20" aria-label="Order number">
 <textarea id="spM" placeholder="Tell us what happened (10 to 500 characters)" maxlength="500" aria-label="Message"></textarea>
 <p class="cm" id="spE" role="alert"></p><button class="on" type="submit">Send</button></form>
 <h3 style="font:700 24px var(--hd);letter-spacing:-.03em">Your tickets</h3><p class="cm">Preview simulation: statuses move on their own. In the Java app an admin changes them.</p><div id="spL"></div></div></section>
<section class="ovl" id="nf" aria-label="Page not found"><button class="x" data-xx>Close</button><div class="nf"><div><h1 class="n4">404</h1>
 <div class="trk2" aria-hidden="true"><div class="rl"><svg viewBox="0 0 70 70"><g class="pt"><circle cx="35" cy="35" r="30" fill="#F3EDE3"/><circle cx="35" cy="35" r="21" fill="#E6DDCF"/><circle cx="35" cy="35" r="8" fill="#C98A2E"/></g></svg></div>
  <div class="rl fk2"><svg viewBox="0 0 70 70" fill="none" stroke="#FF6538" stroke-width="4" stroke-linecap="round"><path d="M22 12v14a6 6 0 0 0 12 0V12M28 12v46M50 12v46"/></svg></div></div>
 <p style="font:italic 500 28px var(--ac);margin:0 0 20px">This plate rolled off the menu.</p><button class="on" id="nfB">Back home</button></div></div></section>`);
/* favourites list */
function drawFav(){const box=$('#fvl'),r=favs.map(id=>D.find(d=>d.id===id)).filter(Boolean);
 box.innerHTML=r.length?r.map(d=>`<div class="rc in" data-id="${d.id}"><i style="background:${esc(d.f)}"></i><div><b>${esc(d.n)}</b><span>₹${d.p}</span></div>${heart(d.id)}<button class="add" data-add="${d.id}">Add</button></div>`).join(''):'<p class="cm">Nothing saved yet. Tap the heart on a dish in any restaurant menu.</p>'}
/* menu enhancement: hearts on dishes and a reviews block on every restaurant page */
const rdc=$('#rdc');
function stars(n){return '★'.repeat(n)+'☆'.repeat(5-n)}
function enhance(){const menu=rdc.querySelector('.menu');if(!menu||menu.dataset.fx)return;menu.dataset.fx=1;
 let rid=0;menu.querySelectorAll('.mi').forEach(m=>{const a=m.querySelector('[data-add]');if(!a)return;const id=+a.dataset.add;if(!rid)rid=(D.find(d=>d.id===id)||{}).rid;a.insertAdjacentHTML('beforebegin',heart(id))});
 const key='rv'+rid;let rating=0;
 menu.insertAdjacentHTML('beforeend',`<section class="rvs"><h3>Reviews</h3><p class="cm" id="rvA"></p><div id="rvL"></div>
  <form class="rvf" id="rvF"><div class="stars" role="radiogroup" aria-label="Your rating">${[1,2,3,4,5].map(i=>`<button type="button" data-s="${i}" aria-label="${i} star${i>1?'s':''}">★</button>`).join('')}</div>
  <input id="rvN" placeholder="Your name" maxlength="40" aria-label="Your name"><textarea class="sin" id="rvT" placeholder="What did you order and how was it? (5 to 300 characters)" maxlength="300" aria-label="Review"></textarea>
  <p class="cm" id="rvE" role="alert"></p><button class="on" type="submit">Post review</button></form></section>`);
 const draw=()=>{const l=store.get(key,[]),L=Array.isArray(l)?l:[];
  $('#rvA').textContent=L.length?(L.reduce((a,x)=>a+x.s,0)/L.length).toFixed(1)+' average from '+L.length+' review'+(L.length>1?'s':''):'No reviews yet. Be the first to share how it was.';
  $('#rvL').innerHTML=L.map(x=>`<div class="rv"><b>${esc(x.n)}</b><span class="sr" aria-label="${x.s} out of 5">${stars(x.s)}</span><p>${esc(x.t)}</p></div>`).join('')};
 draw();
 menu.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{rating=+b.dataset.s;menu.querySelectorAll('[data-s]').forEach(x=>x.classList.toggle('on',+x.dataset.s<=rating))});
 $('#rvF').onsubmit=e=>{e.preventDefault();const n=$('#rvN').value.trim(),t=$('#rvT').value.trim(),m=$('#rvE');
  if(!rating){m.textContent='Pick a star rating';return}if(n.length<2){m.textContent='Enter your name';return}if(t.length<5){m.textContent='Write at least 5 characters';return}
  const l=store.get(key,[]);(Array.isArray(l)?l:[]).unshift({n,t,s:rating});store.set(key,(Array.isArray(l)?l:[]).slice(0,50));m.textContent='';$('#rvN').value=$('#rvT').value='';rating=0;menu.querySelectorAll('[data-s]').forEach(x=>x.classList.remove('on'));draw();F.toast('Thanks for the review')}}
new MutationObserver(enhance).observe(rdc,{childList:true});
/* support tickets (status derived from age so it survives re-renders) */
const ST=['Open','In review','Resolved'],cls=s=>s==='In review'?'Review':s;
function tstat(t){const s=(Date.now()-t.at)/1000;return s>=16?2:s>=6?1:0}
function drawTk(){const l=store.get('tk',[]),L=Array.isArray(l)?l:[];
 $('#spL').innerHTML=L.length?L.map(t=>{const s=ST[tstat(t)];return `<div class="tk"><div><b>${esc(t.id)} · ${esc(t.type)}</b><span class="m">${esc(t.msg.slice(0,90))}${t.msg.length>90?'…':''}${t.order?' · Order '+esc(t.order):''}</span></div><span class="pill s-${cls(s)}">${s}</span></div>`}).join(''):'<p class="cm">No tickets yet.</p>'}
$('#spF').onsubmit=e=>{e.preventDefault();const msg=$('#spM').value.trim(),o=$('#spO').value.trim(),er=$('#spE');
 if(msg.length<10){er.textContent='Please write at least 10 characters';return}if(o&&!/^#?\d{1,10}$/.test(o)){er.textContent='Order number should be digits only';return}
 const l=store.get('tk',[]),L=Array.isArray(l)?l:[];L.unshift({id:'T'+(1000+L.length+1),type:$('#spT').value,msg,order:o.replace('#',''),at:Date.now()});store.set('tk',L.slice(0,30));er.textContent='';$('#spM').value=$('#spO').value='';drawTk();F.toast('Ticket sent')};
setInterval(()=>{if(document.body.classList.contains('sp'))drawTk()},2000);
/* tiny hash router: #/favourites, #/help, anything else under #/ is the 404 page */
const CL=['fv','sp','nf','ar'];
function go(h){try{location.hash=h}catch(e){route(h)}}
function route(h){h=h||location.hash;CL.forEach(c=>document.body.classList.remove(c));if(!/^#\//.test(h))return;
 if(h==='#/favourites'){drawFav();document.body.classList.add('fv')}else if(h==='#/help'){drawTk();document.body.classList.add('sp')}else if(h==='#/addresses'){if(window.drawAddr)window.drawAddr();document.body.classList.add('ar')}else document.body.classList.add('nf')}
function home(){CL.forEach(c=>document.body.classList.remove(c));try{history.replaceState(null,'',location.pathname+location.search)}catch(e){try{location.hash=''}catch(_){}}}
document.querySelectorAll('[data-xx]').forEach(b=>b.onclick=home);$('#nfB').onclick=home;
addEventListener('keydown',e=>{if(e.key==='Escape'&&CL.some(c=>document.body.classList.contains(c)))home()});
addEventListener('hashchange',()=>route());route();
})();