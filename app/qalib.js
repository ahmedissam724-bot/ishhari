// النصوص الجاهزة والألوان. الحركات مكتوبة لأن الصوت يقرأها.
export const ANSHITA={
 halwa:['حلويات ومخبزة',['ضُيُوفُكَ فِي الطَّرِيقِ، وَلَا شَيْءَ جَاهِزْ؟','كَمْ سَاعَةً تَقْضِينَ فِي تَحْضِيرِ الْحَلْوَى؟','الْعِيدُ قَرِيبٌ، فَهَلْ حَجَزْتَ الْحَلْوَى؟'],'اُطْلُبِ الْيَوْمَ، وَاسْتَلِمْ طَازَجًا.'],
 mat3am:['مطعم وأكل',['جَائِعٌ، وَلَا تُرِيدُ أَنْ تَطْبُخْ؟','مَاذَا سَتَأْكُلُ اللَّيْلَةْ؟','الْغَدَاءُ بَعْدَ دَقَائِقْ، فَمَاذَا تَخْتَارْ؟'],'اِتَّصِلْ بِنَا، وَطَلَبُكَ يَجْهَزْ.'],
 malabis:['ملابس وأحذية',['خِزَانَتُكَ مَلِيئَةْ، وَلَا تَجِدُ مَا تَلْبَسْ؟','الْمُنَاسَبَةُ قَرِيبَةْ، وَاللِّبَاسُ غَيْرُ جَاهِزْ؟','أَيُّ قِطْعَةٍ تَخْتَارْ؟'],'زُرْنَا، وَجَرِّبْ قَبْلَ أَنْ تَشْتَرِي.'],
 jamal:['تجميل وعطور',['لِمَاذَا يَخْتَفِي عِطْرُكَ بَعْدَ سَاعَةْ؟','هَدِيَّةٌ تَلِيقُ بِمَنْ تُحِبْ؟','مَتَى آخِرُ مَرَّةٍ اعْتَنَيْتِ فِيهَا بِنَفْسِكْ؟'],'اِخْتَرْ مَا يُنَاسِبُكْ، وَاتَّصِلْ بِنَا.'],
 hatif:['هواتف وإلكترونيك',['هَاتِفُكَ يَنْطَفِئُ قَبْلَ الْمَسَاءْ؟','شَاشَةٌ مَكْسُورَةْ، وَتَنْتَظِرُ مُنْذُ أَشْهُرْ؟','قَبْلَ أَنْ تَشْتَرِيَ هَاتِفًا، اُنْظُرْ هُنَا.'],'تَعَالَ وَاخْتَرْ، وَنَحْنُ نَنْصَحُكْ.'],
 athath:['أثاث وديكور',['مَا الَّذِي يَنْقُصُ هَذَا الْبَيْتْ؟','ضَيْفُكَ يَدْخُلْ، فَمَاذَا يَرَى أَوَّلًا؟','غُرْفَةٌ ضَيِّقَةْ؟ جَرِّبْ هَذَا.'],'زُرِ الْمَعْرِضْ، وَاخْتَرْ بِعَيْنَيْكْ.'],
 khidma:['خدمات وصيانة',['عُطْلٌ فِي الْبَيْتْ، وَلَا تَعْرِفُ بِمَنْ تَتَّصِلْ؟','كَمْ مَرَّةً أَجَّلْتَ هَذَا الْإِصْلَاحْ؟','مُشْكِلَةٌ صَغِيرَةٌ الْيَوْمْ، كَبِيرَةٌ غَدًا.'],'اِتَّصِلْ، وَاشْرَحْ لَنَا الْمُشْكِلَةْ.'],
 aam:['محل آخر',['هَلْ تَبْحَثُ عَنْ هَذَا؟','سِعْرٌ وَاضِحْ، قَبْلَ أَنْ تَسْأَلْ.','تَوَقَّفْ لَحْظَةْ، وَانْظُرْ إِلَى السِّعْرْ.'],'اِتَّصِلْ بِنَا، أَوْ زُرْنَا فِي الْمَحَلْ.']};
export const ALWAN=[
 ['عنابي','#6d1029','#ffffff','#ffc83d'],['أزرق','#123a9c','#ffffff','#ffe14d'],['زيتي','#0f4a3c','#ffffff','#ffd166'],['أسود','#161616','#ffffff','#ff6a3d'],
 ['أصفر','#ffcc00','#1b1608','#c4102a'],['وردي','#f7c6cf','#4a0f22','#c8103a'],['رملي','#ead7b7','#3a2410','#a83a16']];
export const ANMAT={wajiha:'واجهة',anik:'أنيق',souk:'سوق'};
export const MARK=/[\u064B-\u0652\u0670]/g,strip=s=>String(s||'').replace(MARK,''),
 shasha=s=>strip(s).replace(/[.،,:؛]+$/,'').trim(),
 rakm=s=>{const v=String(s??'').replace(/[٠-٩]/g,d=>d.charCodeAt()-1632).replace(/[^\d]/g,'');return v?+v.slice(0,9):0},
 siir=n=>'\u2066'+String(n).replace(/\B(?=(\d{3})+$)/g,' ')+'\u2069';
// ما يقوله الصوت إن لم يكتب المستخدم كلامه
export function kalam(p,k,i){
 if(k=='hook')return p.hook;
 if(k=='item'){const a=p.items[i],v=rakm(a.price);return [a.say||'',!a.say&&a.name?a.name+(v?'، بِ'+(a.from?'دَايَةً مِنْ ':'سِعْرِ ')+v+' دِينَارْ.':'.'):''].join('').trim()}
 if(k=='offer')return p.offerSay||p.offer;
 return p.endSay||[p.shop?p.shop+'.':'',p.cta].filter(Boolean).join(' ')}
// المشاهد ومدتها: مدة الصوت، أو وقت القراءة إذا لم يوجد صوت
export function bina(p,dur){const S=[],add=(k,i,x)=>{const say=kalam(p,k,i),v=say&&dur?dur(say,k+(i??'')):0,n=strip(say).split(/\s+/).filter(Boolean).length;
  const d=v?Math.max(k=='hook'?1.6:2,v+.45):Math.max(k=='end'?3:2.2,.8+n*.38);S.push({k,i,say,v,d,...x})};
 if(p.hook)add('hook',null,{img:p.items[0]?.img,f:p.items[0]?.f});
 p.items.forEach((a,i)=>add('item',i,{img:a.img,f:a.f,name:a.name,price:rakm(a.price),old:rakm(a.old),from:a.from,cap:!!a.say}));
 if(p.offer)add('offer',null,{img:p.items[1]?.img||p.items[0]?.img,f:(p.items[1]||p.items[0])?.f,cap:!!p.offerSay});
 add('end',null,{cap:!!p.endSay});
 let t=0;for(const s of S){s.t=t;t+=s.d;const w=strip(s.say).split(/\s+/).filter(Boolean),L=w.map(x=>x.length+1+(/[،,؟?.!:؛]$/.test(x)?3:0)),T=L.reduce((a,b)=>a+b,0),sp=s.v||Math.max(.5,s.d-1.2);let a=.12;s.w=w.map((x,j)=>{const r={s:x,a};a+=L[j]/T*sp;r.b=a;return r})}
 return{S,D:t}}
export const fahs=(p,D,sz)=>[[p.shop,'اكتب اسم المحل.'],[p.tel,'لا يوجد رقم هاتف. المشاهد لن يعرف كيف يتصل.'],[p.items.length,'أضف صورة واحدة على الأقل.'],[p.items.every(a=>rakm(a.price)),'صورة بلا سعر. السعر الواضح يقلل الأسئلة.'],
 [strip(p.hook).split(/\s+/).length<=9,'الجملة الأولى طويلة. تسع كلمات تكفي.'],[D<=40,'الفيديو أطول من 40 ثانية. احذف صورة أو قصّر الكلام.'],[!sz||sz>=700,'صورة صغيرة ستظهر غير واضحة. استعمل الصورة الأصلية.']].filter(x=>!x[0]).map(x=>x[1]);
export const manshour=(p)=>[shasha(p.hook)+(/[؟?]$/.test(strip(p.hook))?'؟':''),'',...p.items.filter(a=>a.name).map(a=>'• '+strip(a.name)+(rakm(a.price)?': '+(a.from?'ابتداء من ':'')+rakm(a.price)+' دج':'')),p.offer?'\n'+strip(p.offer):'','',strip(p.shop),strip(p.addr),p.tel&&'الهاتف: '+p.tel].filter(x=>x!==undefined&&x!==false).join('\n').replace(/\n{3,}/g,'\n\n').replace(/؟؟/g,'؟').trim();
