/* thumbnails in list rows, menu rows and category circles */
(function(){
const PH=window.PH;if(!PH||!PH.t)return;
const CATP={Biryani:1,Snacks:14,Andhra:26,'Home Style':30,Desserts:40,Healthy:43,Pizza:4,Kebabs:36,'Indo-Chinese':48,Cafe:34};
function put(i,id){const u=PH.t[id];if(!u||i.dataset.ph)return;i.dataset.ph=1;i.style.backgroundImage=`url(${u})`}
function run(){
 document.querySelectorAll('.rc[data-id]>i:not([data-ph])').forEach(i=>put(i,i.parentNode.dataset.id));
 document.querySelectorAll('div.mi>i:not([data-ph])').forEach(i=>{const a=i.parentNode.querySelector('[data-add]');if(a)put(i,a.dataset.add)});
 document.querySelectorAll('.rail button[data-rc]>i:not([data-ph])').forEach(i=>put(i,CATP[i.parentNode.dataset.rc]));
}
let q=0;new MutationObserver(()=>{if(!q)q=requestAnimationFrame(()=>{q=0;run()})}).observe(document.body,{childList:true,subtree:true});
run();
})();
