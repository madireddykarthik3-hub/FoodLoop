(function(){
const root=document.documentElement,R=Math.random,TAU=Math.PI*2;
let reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
const DISHES=window.DISHES||[];
const SD=(d,i)=>{const x=Math.sin((d.id||1)*127.1+i*311.7)*43758.5453;return x-Math.floor(x)};
function famOf(d){const n=(d.n||d.name||'biryani').toLowerCase();
 const R=[[/jalebi/,'jalebi'],[/kulfi|scoop/,'scoop'],[/jamun/,'balls'],[/cheesecake|lava/,'cake'],[/kheer/,'pudding'],[/meetha|bobbatlu/,'sweet'],[/pizza|margherita/,'pizza'],[/burger/,'burger'],[/dosa|pesarattu/,'dosa'],[/noodle/,'noodles'],[/salad|quinoa/,'bowl'],[/thali|sangati|roti|meal/,'thali'],[/toast/,'toast'],[/chai|coffee float|filter coffee/,'cup'],[/mocktail|buttermilk|juice|cold coffee|float/,'glass'],[/biryani|rice|risotto|khichdi|dal tadka/,'rice'],[/kebab|tikka/,'skewer'],[/haleem|curry|pulusu|mutton|chicken/,'curry'],[/.*/,'bites']];
 return R.find(r=>r[0].test(n))[1]}
function art(d){const f=famOf(d),n=(d.n||d.name||'biryani').toLowerCase(),s=i=>SD(d,i);let o='';
 const hl=(x,y,r)=>`<ellipse cx="${x-r*.3}" cy="${y-r*.35}" rx="${r*.5}" ry="${r*.3}" fill="#fff" fill-opacity=".22"/>`;
 if(f==='rice'){const col=/schezwan/.test(n)?'#C9552B':/risotto/.test(n)?'#E9DCC0':/dal/.test(n)?'#F2E8D2':'#F0DDA8';
  o+=`<ellipse cx="100" cy="116" rx="54" ry="14" fill="#000" fill-opacity=".18"/><path d="M46 114Q56 56 100 54Q144 56 154 114Q100 134 46 114Z" fill="${col}"/>`;
  for(let i=0;i<34;i++){const x=60+s(i)*80,y=66+s(i+60)*44,c=['#fff','#E8B55A','#FF8A3D','#CBA35A'][i%4];o+=`<ellipse cx="${x}" cy="${y}" rx="5" ry="1.8" fill="${c}" fill-opacity=".8" transform="rotate(${s(i+9)*180} ${x} ${y})"/>`}
  if(/risotto/.test(n))for(let i=0;i<7;i++)o+=`<ellipse cx="${70+s(i+3)*60}" cy="${72+s(i+8)*34}" rx="8" ry="5" fill="#8B6A4A"/>`;
  if(/egg/.test(n))o+=`<ellipse cx="82" cy="78" rx="14" ry="10" fill="#fff"/><circle cx="82" cy="78" r="5" fill="#F5B820"/><ellipse cx="120" cy="86" rx="14" ry="10" fill="#fff"/><circle cx="120" cy="86" r="5" fill="#F5B820"/>`;
  else if(/biryani/.test(n)&&!d.veg)o+=`<rect x="84" y="66" width="30" height="20" rx="9" fill="#8A4A26"/><rect x="108" y="82" width="26" height="18" rx="8" fill="#9A5530"/>`;
  else if(/paneer/.test(n))for(let i=0;i<4;i++)o+=`<rect x="${72+i*14}" y="${68+(i%2)*14}" width="15" height="15" rx="3" fill="#FFF3D6"/>`;
  for(let i=0;i<7;i++)o+=`<ellipse cx="${66+s(i+20)*70}" cy="${64+s(i+30)*22}" rx="5" ry="2.6" fill="#3E8E41" transform="rotate(${s(i)*120} 100 80)"/>`;
  o+=`<circle cx="112" cy="68" r="5" fill="#B33A5C" fill-opacity=".8"/>`}
 else if(f==='curry'||f==='pudding'){const pud=f==='pudding';
  o+=`<circle cx="100" cy="100" r="52" fill="#2B2420"/><circle cx="100" cy="100" r="46" fill="#CFC4B3"/><circle cx="100" cy="100" r="40" fill="${pud?'#F4E9D3':d.f}"/>`;
  if(pud){for(let i=0;i<9;i++)o+=`<path d="M${80+s(i)*40} ${80+s(i+5)*40}q6 4 12 0" stroke="#E8A02E" stroke-width="1.6" fill="none"/>`;for(let i=0;i<8;i++)o+=`<circle cx="${76+s(i+11)*48}" cy="${78+s(i+20)*44}" r="2.6" fill="#7CA05A"/>`;o+=hl(100,100,40)}
  else{o+=`<path d="M70 98Q85 84 100 98T130 98" stroke="#fff" stroke-opacity=".35" stroke-width="3" fill="none"/>`;
   for(let i=0;i<5;i++){const x=72+s(i)*52,y=78+s(i+7)*44;o+=`<rect x="${x-9}" y="${y-7}" width="18" height="14" rx="6" fill="#6B3418" fill-opacity=".85" transform="rotate(${s(i+3)*90} ${x} ${y})"/>`}
   for(let i=0;i<9;i++)o+=`<circle cx="${70+s(i+30)*60}" cy="${72+s(i+40)*56}" r="2.4" fill="${i%3?'#4C9A3F':'#FFD58A'}"/>`;o+=hl(100,100,40)}}
 else if(f==='skewer'){for(let k=0;k<3;k++){const y=74+k*22;o+=`<rect x="38" y="${y}" width="124" height="3" rx="1.5" fill="#CDB07A"/>`;
   for(let i=0;i<4;i++)o+=`<rect x="${52+i*26}" y="${y-9}" width="24" height="21" rx="8" fill="${/paneer/.test(n)?'#F2B24A':'#C8401C'}"/><rect x="${55+i*26}" y="${y-6}" width="9" height="5" rx="2.5" fill="#fff" fill-opacity=".25"/><circle cx="${66+i*26}" cy="${y+3}" r="2" fill="#2A1A10" fill-opacity=".55"/>`}
  o+=`<circle cx="148" cy="136" r="6" fill="#4C9A3F"/><circle cx="160" cy="130" r="5" fill="#fff"/>`}
 else if(f==='pizza'){o+=`<circle cx="100" cy="100" r="54" fill="#C98A3C"/><circle cx="100" cy="100" r="47" fill="#C8401C"/><circle cx="100" cy="100" r="44" fill="${/four/.test(n)?'#F6D27A':'#F8EEDB'}"/>`;
  if(/four/.test(n))for(let i=0;i<6;i++)o+=`<path d="M${70+s(i)*60} ${70+s(i+4)*56}q10-8 18 2t-8 10z" fill="${['#FFE9A0','#F2B63E','#fff6dc'][i%3]}"/>`;
  else for(let i=0;i<6;i++){const a=i*1.047,x=100+Math.cos(a)*24,y=100+Math.sin(a)*24;o+=`<circle cx="${x}" cy="${y}" r="9" fill="#E4472B"/><ellipse cx="${100+Math.cos(a+.5)*36}" cy="${100+Math.sin(a+.5)*36}" rx="7" ry="4" fill="#2E7D32" transform="rotate(${a*57} 100 100)"/>`}
  o+=`<path d="M100 56L100 144M56 100L144 100" stroke="#8A5A22" stroke-opacity=".35" stroke-width="1.5"/>`}
 else if(f==='burger'){o+=`<rect x="50" y="122" width="100" height="16" rx="8" fill="#C98A3C"/><rect x="48" y="104" width="104" height="18" rx="9" fill="#5A2D1A"/><path d="M46 100q16 12 28 0t28 0 28 0 24 0v-6H46z" fill="#4C9A3F"/><path d="M52 94h96l-18 14-14-10-14 10-14-10z" fill="#F2C14E"/><rect x="52" y="82" width="96" height="12" rx="6" fill="#5A2D1A"/><path d="M48 80Q48 48 100 48Q152 48 152 80Z" fill="#D9902B"/>`;
  for(let i=0;i<9;i++)o+=`<ellipse cx="${66+i*8.5}" cy="${60+(i%3)*7}" rx="2.6" ry="1.4" fill="#FFF3D6" transform="rotate(${i*40} ${66+i*8.5} 64)"/>`;o+=`<ellipse cx="80" cy="58" rx="14" ry="6" fill="#fff" fill-opacity=".2"/>`}
 else if(f==='balls'){[[78,106],[122,106],[100,72]].forEach(([x,y],i)=>{o+=`<circle cx="${x}" cy="${y}" r="24" fill="#6B2F14"/><circle cx="${x}" cy="${y}" r="24" fill="none" stroke="#E8B55A" stroke-opacity=".6" stroke-width="2"/><ellipse cx="${x-8}" cy="${y-9}" rx="9" ry="5" fill="#fff" fill-opacity=".3"/><circle cx="${x+5}" cy="${y+3}" r="2" fill="#7CA05A"/>`});o+=`<path d="M62 132q38 14 76 0" stroke="#E8B55A" stroke-opacity=".5" stroke-width="3" fill="none"/>`}
 else if(f==='cake'){if(/lava/.test(n))o+=`<circle cx="100" cy="102" r="42" fill="#4A2417"/><circle cx="100" cy="100" r="42" fill="#5B3425"/><path d="M76 96q24 22 48 0q-6 26-24 26t-24-26z" fill="#2A120B"/><ellipse cx="100" cy="96" rx="14" ry="7" fill="#7A3A1A"/><circle cx="130" cy="72" r="5" fill="#B33A5C"/><circle cx="72" cy="128" r="3" fill="#fff" fill-opacity=".8"/>`;
  else o+=`<path d="M52 126L148 126L148 100L52 100Z" fill="#F3E3BE"/><path d="M52 100L148 100L128 70L72 70Z" fill="#FAF0D6"/><path d="M52 126h96v8H52z" fill="#C98A3C"/><path d="M72 70h56l20 30H52z" fill="#FAF0D6"/><path d="M60 100q10 18 20 0t20 6 20-6 20 0v-4H60z" fill="#5B2A7A"/>`+[0,1,2,3].map(i=>`<circle cx="${84+i*10}" cy="${64+(i%2)*4}" r="7" fill="#3A3A8C"/>`).join('')}
 else if(f==='sweet'){[[76,104,-12],[124,98,10],[100,70,0]].forEach(([x,y,r],i)=>{o+=`<g transform="rotate(${r} ${x} ${y})"><rect x="${x-24}" y="${y-17}" width="48" height="34" rx="12" fill="${i%2?'#D9902B':'#E5A94B'}"/><ellipse cx="${x-6}" cy="${y-8}" rx="14" ry="5" fill="#fff" fill-opacity=".22"/></g><circle cx="${x+8}" cy="${y+2}" r="2.6" fill="#7CA05A"/><circle cx="${x-8}" cy="${y+6}" r="2.4" fill="#fff"/>`});for(let i=0;i<8;i++)o+=`<path d="M${70+s(i)*60} ${64+s(i+3)*60}l9 4" stroke="#FF7A1A" stroke-width="1.6"/>`}
 else if(f==='jalebi'){const sp=(cx,cy,r0)=>{let p='';for(let t=0;t<=15;t+=.5){const r=1.5+t*.72*r0,a=t*1.3;p+=(t?'L':'M')+(cx+Math.cos(a)*r).toFixed(1)+' '+(cy+Math.sin(a)*r).toFixed(1)}return `<path d="${p}" fill="none" stroke="#E8731A" stroke-width="5.5" stroke-linecap="round"/><path d="${p}" fill="none" stroke="#FFC857" stroke-opacity=".5" stroke-width="1.8" stroke-linecap="round"/>`};
  o+=sp(76,86,1.7)+sp(126,90,1.7)+sp(100,126,1.7)}
 else if(f==='glass'||f==='cup'){if(f==='glass'){const lc=/orange/.test(n)?'#F6921E':/butter/.test(n)?'#F4EBC8':/cold coffee/.test(n)?'#7A4A2E':'#F5A623';
   o+=`<path d="M70 60L130 60L122 142Q100 148 78 142Z" fill="#fff" fill-opacity=".14" stroke="#fff" stroke-opacity=".6" stroke-width="2"/><path d="M73 80L127 80L121 138Q100 143 79 138Z" fill="${lc}"/><ellipse cx="100" cy="80" rx="27" ry="4" fill="#fff" fill-opacity=".35"/>`;
   if(!/butter|orange/.test(n))for(let i=0;i<3;i++)o+=`<rect x="${82+i*14}" y="${92+(i%2)*14}" width="15" height="15" rx="4" fill="#fff" fill-opacity=".5" transform="rotate(${i*20} 100 100)"/>`;
   if(/float/.test(n))o+=`<circle cx="100" cy="62" r="16" fill="#FFF3D6"/><circle cx="100" cy="46" r="5" fill="#B33A5C"/>`;
   o+=`<path d="M112 36L106 98" stroke="${/butter/.test(n)?'#4C9A3F':'#E4472B'}" stroke-width="4" stroke-linecap="round"/>`;
   if(/mocktail/.test(n))o+=`<ellipse cx="84" cy="62" rx="9" ry="5" fill="#3E8E41"/><circle cx="130" cy="62" r="10" fill="#F6921E"/>`;
   if(/orange/.test(n))o+=`<circle cx="130" cy="62" r="12" fill="#F6921E"/><circle cx="130" cy="62" r="8" fill="#FFC15A"/>`}
  else{o+=`<ellipse cx="100" cy="132" rx="52" ry="10" fill="#E6DDCF"/><path d="M64 84H136Q136 130 100 130Q64 130 64 84Z" fill="#F7F1E6"/><ellipse cx="100" cy="84" rx="36" ry="8" fill="${/coffee/.test(n)?'#4B2A18':'#B77A3A'}"/><ellipse cx="92" cy="83" rx="14" ry="3" fill="#fff" fill-opacity=".3"/><path d="M136 92q22 2 14 18t-20 12" stroke="#F7F1E6" stroke-width="7" fill="none" stroke-linecap="round"/>`}}
 else if(f==='scoop'){if(/kulfi/.test(n))o+=`<rect x="98" y="116" width="6" height="40" rx="3" fill="#D9B77A"/><rect x="72" y="48" width="56" height="80" rx="26" fill="#F6B53C"/><path d="M72 76q14 14 28 0t28 0v-10H72z" fill="#fff" fill-opacity=".35"/><circle cx="90" cy="70" r="2.4" fill="#7CA05A"/><circle cx="112" cy="94" r="2.4" fill="#7CA05A"/><ellipse cx="86" cy="64" rx="6" ry="14" fill="#fff" fill-opacity=".25"/>`;
  else o+=`<path d="M50 126q50 20 100 0l-6-12H56z" fill="#E6DDCF"/><circle cx="82" cy="94" r="28" fill="#5B3425"/><circle cx="118" cy="98" r="26" fill="#8B5A3A"/><path d="M60 100q10 12 22 0t22 4" stroke="#3A1E12" stroke-width="5" fill="none"/><circle cx="88" cy="62" r="6" fill="#B33A5C"/><ellipse cx="72" cy="84" rx="9" ry="5" fill="#fff" fill-opacity=".25"/><rect x="128" y="112" width="26" height="9" rx="3" fill="#E5C48B" transform="rotate(-30 140 116)"/>`}
 else if(f==='dosa'){const g=/pesar/.test(n)?'#9BB34D':'#DE9F44';
  o+=`<ellipse cx="94" cy="100" rx="64" ry="28" fill="${g}" transform="rotate(-14 94 100)"/><ellipse cx="94" cy="100" rx="64" ry="28" fill="none" stroke="#9A5E1C" stroke-opacity=".55" stroke-width="3" transform="rotate(-14 94 100)"/>`;
  for(let i=0;i<10;i++)o+=`<circle cx="${50+s(i)*90}" cy="${86+s(i+5)*30}" r="${2+s(i+9)*2}" fill="#9A5E1C" fill-opacity=".45"/>`;
  o+=`<ellipse cx="150" cy="84" rx="12" ry="9" fill="#F2C14E" transform="rotate(-14 150 84)"/><circle cx="62" cy="140" r="11" fill="#E6DDCF"/><circle cx="62" cy="140" r="8" fill="#5E9B3A"/><circle cx="90" cy="144" r="11" fill="#E6DDCF"/><circle cx="90" cy="144" r="8" fill="#F8F2E4"/>`}
 else if(f==='noodles'){o+=`<path d="M48 108Q100 150 152 108Q152 92 100 92Q48 92 48 108Z" fill="#2B2420"/>`;
  for(let i=0;i<9;i++){const y=64+i*3.2;o+=`<path d="M${54+i*2} ${y+16}q16-24 32-8t32-8 24 8" stroke="${i%2?'#E0B25C':'#F0CD7E'}" stroke-width="5" fill="none" stroke-linecap="round" transform="translate(0 ${i*2})"/>`}
  for(let i=0;i<7;i++)o+=`<rect x="${64+s(i)*70}" y="${64+s(i+4)*36}" width="12" height="4" rx="2" fill="${i%2?'#FF7A1A':'#4C9A3F'}" transform="rotate(${s(i+8)*160} 100 90)"/>`}
 else if(f==='bowl'){o+=`<circle cx="100" cy="100" r="52" fill="#2B2420"/><circle cx="100" cy="100" r="46" fill="#E7DFD0"/>`;
  const q=/quinoa/.test(n);o+=`<path d="M100 100L100 54A46 46 0 0 1 143 84Z" fill="${q?'#E3C27C':'#5FA84A'}"/><path d="M100 100L143 84A46 46 0 0 1 142 120Z" fill="#E4472B"/><path d="M100 100L142 120A46 46 0 0 1 100 146Z" fill="${q?'#4C9A3F':'#F4F0E4'}"/><path d="M100 100L100 146A46 46 0 0 1 58 120Z" fill="${q?'#F08A2B':'#8AC46A'}"/><path d="M100 100L58 120A46 46 0 0 1 57 84Z" fill="${q?'#7A5A3A':'#E4472B'}"/><path d="M100 100L57 84A46 46 0 0 1 100 54Z" fill="${q?'#5FA84A':'#F4F0E4'}"/>`;
  for(let i=0;i<8;i++)o+=`<circle cx="${70+s(i)*60}" cy="${72+s(i+3)*56}" r="3.4" fill="${q?'#fff':'#2A1A10'}" fill-opacity=".7"/>`}
 else if(f==='thali'){o+=`<circle cx="100" cy="100" r="58" fill="#B7B0A4"/><circle cx="100" cy="100" r="54" fill="#D8D2C6"/>`;
  [[100,64,'#E8B83A'],[136,98,'#C8401C'],[100,138,'#F4EFE2'],[64,98,'#7CA05A']].forEach(([x,y,c])=>{o+=`<circle cx="${x}" cy="${y}" r="17" fill="#8F8878"/><circle cx="${x}" cy="${y}" r="14" fill="${c}"/><ellipse cx="${x-4}" cy="${y-5}" rx="6" ry="3" fill="#fff" fill-opacity=".3"/>`});
  o+=`<circle cx="100" cy="101" r="15" fill="#fff7e6"/>`;for(let i=0;i<5;i++)o+=`<circle cx="${94+s(i)*12}" cy="${95+s(i+2)*12}" r="2" fill="#E8B55A" fill-opacity=".7"/>`}
 else if(f==='toast'){o+=`<rect x="52" y="52" width="96" height="96" rx="26" fill="#D3A55F" transform="rotate(-8 100 100)"/><rect x="60" y="60" width="80" height="80" rx="20" fill="#E9CE96" transform="rotate(-8 100 100)"/><path d="M66 88q34-20 68 4t-6 40q-34 16-62-10z" fill="#8DB254"/><path d="M80 94q24-10 46 6" stroke="#B9D585" stroke-width="3" fill="none"/>`;
  for(let i=0;i<10;i++)o+=`<ellipse cx="${74+s(i)*52}" cy="${92+s(i+6)*34}" rx="2.4" ry="1.4" fill="${i%3?'#fff':'#2A1A10'}"/>`;o+=`<circle cx="112" cy="104" r="3" fill="#E4472B"/><circle cx="90" cy="118" r="2.6" fill="#E4472B"/>`}
 else{const k=/murukku/.test(n)?'spiral':/fries/.test(n)?'fries':/chilli|bajji/.test(n)?'chilli':'nug';
  if(k==='fries'){for(let i=0;i<12;i++){const x=62+i*6.2;o+=`<rect x="${x}" y="${58+s(i)*14}" width="7" height="${64+s(i+3)*10}" rx="3" fill="#F2C14E" transform="rotate(${-18+i*3.5} ${x} 100)"/>`}o+=`<path d="M58 118L142 118L134 150L66 150Z" fill="#E4472B"/>`}
  else if(k==='spiral'){for(let c=0;c<3;c++){const cx=[76,124,100][c],cy=[96,96,126][c];let p='';for(let t=0;t<=14;t+=.5){const r=2+t*1.4,a=t*1.4;p+=(t?'L':'M')+(cx+Math.cos(a)*r).toFixed(1)+' '+(cy+Math.sin(a)*r).toFixed(1)}o+=`<path d="${p}" fill="none" stroke="#D9902B" stroke-width="7" stroke-linecap="round"/>`}}
  else for(let i=0;i<7;i++){const a=i*.9,r=i?30:0,x=100+Math.cos(a)*r,y=102+Math.sin(a)*r*.8;
   o+=k==='chilli'?`<path d="M${x-22} ${y+4}q22-20 44-4q-22 18-44 4z" fill="${i%2?'#E4472B':'#4C9A3F'}" transform="rotate(${i*25} ${x} ${y})"/>`:`<circle cx="${x}" cy="${y}" r="16" fill="${d.f||'#C98A2E'}"/><circle cx="${x-5}" cy="${y-5}" r="6" fill="#fff" fill-opacity=".2"/><circle cx="${x+5}" cy="${y+4}" r="2" fill="#000" fill-opacity=".25"/>`}}
 return o}
function plate(d){
 const drip=d.t==='drip'?`<g class="drips" fill="${d.c}"><rect x="70" y="86" width="9" height="34" rx="4"/><rect x="95" y="90" width="9" height="46" rx="4"/><rect x="118" y="84" width="9" height="28" rx="4"/><rect x="132" y="92" width="8" height="38" rx="4"/></g>`:'';
 const img=d.id&&window.PH&&PH.d[d.id]?`<clipPath id="flc"><circle cx="100" cy="100" r="70"/></clipPath><image href="${PH.d[d.id]}" x="30" y="30" width="140" height="140" preserveAspectRatio="xMidYMid slice" clip-path="url(#flc)"/><circle cx="100" cy="100" r="70" fill="none" stroke="#000" stroke-opacity=".25"/>`:'';
 return `<svg class="pl" viewBox="0 0 200 200" aria-hidden="true">
 <ellipse cx="100" cy="162" rx="78" ry="12" fill="rgba(0,0,0,.45)"/>
 <g class="${d.t==='spin-plate'?'spinp':''}"><circle cx="100" cy="100" r="78" fill="#F3EDE3"/><circle cx="100" cy="100" r="62" fill="#E6DDCF"/><circle cx="100" cy="100" r="78" fill="none" stroke="#fff" stroke-opacity=".5"/>
 <g class="food ${d.t==='pop-in'?'pop':''} ${d.t==='steam'||d.t==='sizzle'?'heat':''}">${art(d)}${drip}</g>${img}</g></svg>`;
}
window.FLART=d=>`<svg viewBox="26 26 148 148" aria-hidden="true"><circle cx="100" cy="100" r="78" fill="#F3EDE3"/>${art(d)}${window.PH&&PH.d[d.base||d.id]?`<clipPath id="flc2"><circle cx="100" cy="100" r="76"/></clipPath><image href="${PH.d[d.base||d.id]}" x="24" y="24" width="152" height="152" preserveAspectRatio="xMidYMid slice" clip-path="url(#flc2)"/>`:''}</svg>`;
/* ---- particle engine: one canvas per dish, paused off-screen ---- */
const FX={
 steam:{max:14,spawn:(w,h)=>({x:w*.5+(R()-.5)*w*.28,y:h*.62,vy:-.35-R()*.3,ph:R()*TAU,life:0,ttl:140+R()*60}),
  draw(c,p,w){const a=Math.sin(p.life/p.ttl*Math.PI)*.35;c.strokeStyle=`rgba(255,248,239,${a})`;c.lineWidth=3;c.beginPath();
   for(let i=0;i<=10;i++){const y=p.y-i*7,x=p.x+Math.sin(p.ph+i*.6+p.life*.04)*(4+i*.9);i?c.lineTo(x,y):c.moveTo(x,y)}c.stroke()}},
 sizzle:{max:26,spawn:(w,h)=>{const a=R()*TAU,r=w*.17+R()*w*.05;return{x:w*.5+Math.cos(a)*r,y:h*.6+Math.sin(a)*r*.6,vx:Math.cos(a)*.8,vy:-1-R()*1.4,life:0,ttl:30+R()*26,col:R()>.5?'#FF6538':'#E8B55A'}},
  draw(c,p){c.fillStyle=p.col;c.globalAlpha=1-p.life/p.ttl;c.beginPath();c.arc(p.x,p.y,1.6,0,TAU);c.fill();c.globalAlpha=1},grav:.05},
 'float-ingredients':{max:7,spawn:(w,h,i)=>({a:i/7*TAU,r:w*.34+R()*w*.05,k:i%4,life:0,ttl:1e9,sp:.006+R()*.004}),
  draw(c,p,w,h){const x=w*.5+Math.cos(p.a+p.life*p.sp)*p.r,y=h*.6+Math.sin(p.a+p.life*p.sp)*p.r*.7,s=7+p.k*1.5;c.save();c.translate(x,y);c.rotate(p.life*.02+p.a);
   if(p.k===0){c.fillStyle='#E4472B';c.beginPath();c.arc(0,0,s,0,TAU);c.fill()}
   else if(p.k===1){c.fillStyle='#4C9A57';c.beginPath();c.ellipse(0,0,s*1.2,s*.6,0,0,TAU);c.fill()}
   else if(p.k===2){c.fillStyle='#D7263D';c.beginPath();c.ellipse(0,0,s*1.4,s*.35,0,0,TAU);c.fill()}
   else{c.fillStyle='#F6E7C1';c.beginPath();c.ellipse(0,0,s*.8,s*.45,0,0,TAU);c.fill()}c.restore()},static:1},
 sparkle:{max:12,spawn:(w,h)=>({x:w*.5+(R()-.5)*w*.8,y:h*.6+(R()-.5)*h*.6,life:0,ttl:60+R()*50,s:3+R()*5}),
  draw(c,p){const a=Math.sin(p.life/p.ttl*Math.PI),s=p.s*a;c.fillStyle=`rgba(232,181,90,${a})`;c.beginPath();
   c.moveTo(p.x,p.y-s*2);c.quadraticCurveTo(p.x,p.y,p.x+s*2,p.y);c.quadraticCurveTo(p.x,p.y,p.x,p.y+s*2);c.quadraticCurveTo(p.x,p.y,p.x-s*2,p.y);c.quadraticCurveTo(p.x,p.y,p.x,p.y-s*2);c.fill()}},
 fizz:{max:26,spawn:(w,h)=>({x:w*.5+(R()-.5)*w*.34,y:h*.72,vy:-.6-R()*.9,ph:R()*TAU,life:0,ttl:90+R()*50,s:1.5+R()*3}),
  draw(c,p){c.strokeStyle=`rgba(255,255,255,${.7*(1-p.life/p.ttl)})`;c.lineWidth=1.2;c.beginPath();c.arc(p.x+Math.sin(p.life*.1+p.ph)*3,p.y,p.s,0,TAU);c.stroke()}},
 'spin-plate':{max:0,spawn:()=>({}),draw(){}},
 drip:{max:0,spawn:()=>({}),draw(){}},
 'pop-in':{max:0,burst:18,spawn:(w,h)=>{const a=-R()*Math.PI,v=1.5+R()*2.5;return{x:w*.5,y:h*.62,vx:Math.cos(a)*v,vy:Math.sin(a)*v,life:0,ttl:48,col:R()>.5?'#E8B55A':'#FFF8EF'}},
  draw(c,p){c.fillStyle=p.col;c.globalAlpha=1-p.life/p.ttl;c.fillRect(p.x,p.y,3,3);c.globalAlpha=1},grav:.12},
 frost:{max:10,spawn:(w,h)=>({x:w*.5+(R()-.5)*w*.5,y:h*.55+R()*h*.2,vx:(R()-.5)*.25,vy:-.15-R()*.15,life:0,ttl:150,s:w*.08+R()*w*.06}),
  draw(c,p){const a=Math.sin(p.life/p.ttl*Math.PI)*.18,g=c.createRadialGradient(p.x,p.y,0,p.x,p.y,p.s);g.addColorStop(0,`rgba(190,230,255,${a})`);g.addColorStop(1,'rgba(190,230,255,0)');c.fillStyle=g;c.fillRect(p.x-p.s,p.y-p.s,p.s*2,p.s*2)}}
};
class Dish{
 constructor(el,d){this.el=el;this.d=d;this.fx=FX[d.t];this.ps=[];this.vis=false;this.k=.4;this.cv=el.querySelector('canvas');this.cx=this.cv.getContext('2d');this.size();
  new IntersectionObserver(e=>{this.vis=e[0].isIntersecting;if(this.vis)this.loop()}).observe(el);
  const on=()=>{this.k=1;el.closest('.dish').classList.add('hot');if(d.t==='pop-in')this.replay()},off=()=>{this.k=.4;el.closest('.dish').classList.remove('hot');this.pl.style.setProperty('--rx','0deg');this.pl.style.setProperty('--ry','0deg')};
  this.pl=el.querySelector('svg.pl');
  el.addEventListener('pointerenter',on);el.addEventListener('pointerleave',off);el.addEventListener('focusin',on);el.addEventListener('focusout',off);
  el.addEventListener('pointermove',e=>{if(reduce)return;const r=el.getBoundingClientRect();this.pl.style.setProperty('--ry',((e.clientX-r.left)/r.width-.5)*18+'deg');this.pl.style.setProperty('--rx',(-((e.clientY-r.top)/r.height-.5))*18+'deg')});
  addEventListener('resize',()=>this.size());
  if(this.fx.burst)this.burst();}
 size(){const dpr=Math.min(devicePixelRatio||1,2),r=this.cv.getBoundingClientRect();this.w=r.width;this.h=r.height;this.cv.width=r.width*dpr;this.cv.height=r.height*dpr;this.cx.setTransform(dpr,0,0,dpr,0,0)}
 burst(){for(let i=0;i<this.fx.burst;i++)this.ps.push(this.fx.spawn(this.w,this.h,i))}
 replay(){const f=this.el.querySelector('.food');f.classList.remove('pop');void f.getBoundingClientRect();f.classList.add('pop');setTimeout(()=>this.burst(),350)}
 loop(){if(this.run)return;this.run=true;const tick=()=>{if(!this.vis){this.run=false;return}this.step();requestAnimationFrame(tick)};requestAnimationFrame(tick)}
 step(){const f=this.fx,c=this.cx,mobile=innerWidth<700,cap=Math.round(f.max*(mobile?.6:1)*(this.k>.5?1:.55));
  c.clearRect(0,0,this.w,this.h);
  if(reduce){return}
  if(f.static){while(this.ps.length<f.max)this.ps.push(f.spawn(this.w,this.h,this.ps.length))}
  else if(f.max&&this.ps.length<cap&&R()<.25+.5*this.k)this.ps.push(f.spawn(this.w,this.h,this.ps.length));
  this.ps=this.ps.filter(p=>{p.life++;if(p.vx!==undefined){p.x+=p.vx;p.y+=p.vy;if(f.grav)p.vy+=f.grav}else if(p.vy!==undefined)p.y+=p.vy;f.draw(c,p,this.w,this.h);return p.life<p.ttl})}
}
const dishes=[];
function mount(host,d){
 host.insertAdjacentHTML('afterbegin',plate(d)+'<canvas></canvas>');
 dishes.push(new Dish(host,d));
}
const grid=document.getElementById('grid');
const seen=new Set();DISHES.filter(d=>!seen.has(d.t)&&seen.add(d.t)).forEach(d=>{
 const a=document.createElement('article');a.className='dish';a.tabIndex=0;a.style.setProperty('--c',d.c);
 a.innerHTML=`<div class="glow"></div><div class="stage" data-motion="${d.t}"></div><div class="meta"><div><b>${d.n}</b><span>${d.note}</span></div><div class="pr">₹${d.p}</div></div><span class="tag">${d.t}</span>`;
 grid.appendChild(a);mount(a.querySelector('.stage'),d);
});

/* ---- toggles ---- */
const th=document.getElementById('th'),rmb=document.getElementById('rm');
th.onclick=()=>{const l=root.dataset.theme==='dark';root.dataset.theme=l?'light':'dark';th.textContent=l?'Dark mode':'Light mode'};
rmb.onclick=()=>{reduce=!reduce;root.classList.toggle('rm',reduce);rmb.classList.toggle('on',reduce);rmb.setAttribute('aria-pressed',reduce)};
if(reduce){root.classList.add('rm');rmb.classList.add('on')}
})();