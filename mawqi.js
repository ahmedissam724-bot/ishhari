import {ANSHITA,ANMAT,ALWAN,bina,siir} from './qalib.js';import {draw,opts} from './rasm.js';import {SIIR,APP,SAFHA} from './idad.js';
const $=i=>document.getElementById(i);$('sr').textContent=siir(SIIR)+'\u00a0دج';document.querySelectorAll('[data-app]').forEach(a=>{a.href=APP;if(/^http/.test(APP)){a.target='_blank';a.rel='noopener'}});
$('buy').target='_blank';$('buy').rel='noopener';const order=()=>{$('buy').href=SAFHA+'?text='+encodeURIComponent('السلام عليكم، أريد النسخة الكاملة من إشهاري.'+($('shop').value.trim()?' محلي: '+$('shop').value.trim():''))};
opts.mark=false;const C={souk:ALWAN[0],wajiha:ALWAN[1],anik:ALWAN[2]},I={};
// رابط باسم المحل: ?m=الاسم&n=النشاط، أو ?k=النشاط.الاسم بترميز قصير. الصور نموذجية من صنعنا.
const Q=new URLSearchParams(location.search),k=(Q.get('k')||'').split('.');if(k[1])try{Q.set('n',k[0]);Q.set('m',new TextDecoder('utf-8',{fatal:true}).decode(Uint8Array.from(atob(k[1].replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt())))}catch{}
const K={halwa:[['kaaka','كعكة الشوكولاتة','2500'],['makroun','علبة المكرون','1200'],['oulba','علبة المناسبات','1800',1]],malabis:[['tayy','ملابس قطنية','1500'],['haqiba','حقيبة يد','3200'],['akyas','تشكيلة جديدة','2900',1]],awani:[['qidr','طنجرة كبيرة','4500'],['sahn','طقم صحون','3800'],['ibriq','إبريق مع كؤوس','2600']]},ns=K[Q.get('n')]?Q.get('n'):'halwa',L=K[ns],W=ANSHITA[ns]||ANSHITA.aam;
$('shop').value=(Q.get('m')||'').slice(0,30);$('price').value=L[0][2];if($('shop').value){document.querySelectorAll('[data-app]').forEach(a=>{if(!/^http/.test(APP))a.href=APP+'?'+new URLSearchParams({m:$('shop').value,n:ns})});$('h').textContent='هكذا يظهر إشهار «'+$('shop').value+'». اصنعه بصورك.'}
const p={shop:'',tel:'',addr:'',hook:W[1][0],cta:ANSHITA.aam[2],offer:'',style:'souk',colors:C.souk.slice(1),items:L.map(([k,name,price,from])=>({img:k,f:[.5,.46],name,price,old:'',from:!!from}))};
const cv=$('cv'),x=cv.getContext('2d',{alpha:false});let M,t=0,on=true,seen=true,last=0;
const calc=()=>{p.shop=$('shop').value.trim()||'اسم محلك';p.tel=$('tel').value.trim();p.items[0].price=$('price').value;p.colors=C[p.style].slice(1);M=bina(p);order()},paint=()=>draw(x,.5,1080,1920,p,M,Math.min(t,M.D-.01),I);
const at=k=>{const s=M.S.find(s=>s.k==k);t=s.t+1.25};
const loop=n=>{requestAnimationFrame(loop);const d=Math.min(.1,(n-last)/1000);last=n;if(!on||!seen)return;t+=d;if(t>=M.D)t=0;paint()};
$('sty').innerHTML=Object.entries(ANMAT).map(([k,n])=>`<button type="button" data-k="${k}" aria-pressed="${k==p.style}">${n}</button>`).join('');$('sty').onclick=e=>{const b=e.target.closest('button');if(!b)return;p.style=b.dataset.k;[...$('sty').children].forEach(c=>c.setAttribute('aria-pressed',c==b));calc();paint()};
$('shop').oninput=$('tel').oninput=()=>{calc();at('end');paint()};$('price').oninput=()=>{calc();at('item');paint()};$('t').onsubmit=e=>e.preventDefault();
const pp=v=>{on=v;$('pp').textContent=v?'أوقف':'شغّل'};$('pp').onclick=()=>pp(!on);
document.querySelectorAll('video').forEach(v=>v.onplay=()=>document.querySelectorAll('video').forEach(o=>o!=v&&o.pause()));
(async()=>{order();await Promise.all([...L.map(([k])=>fetch('suwar/'+k+'.jpg').then(r=>r.blob()).then(createImageBitmap).then(b=>I[k]=b)),...['800 40px Alexandria','500 40px Alexandria','800 40px Lalezar'].flatMap(f=>['إشهار','12'].map(s=>document.fonts.load(f,s)))]).catch(()=>{});calc();new IntersectionObserver(e=>seen=e[0].isIntersecting).observe(cv);if(matchMedia('(prefers-reduced-motion:reduce)').matches){pp(false);t=1.9}paint();requestAnimationFrame(n=>{last=n;loop(n)});window.__ok=1})();
