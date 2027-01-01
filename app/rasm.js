// رسم الفيديو: كل صورة دالة في الزمن فقط، فالمعاينة والملف متطابقان
import {shasha,strip,siir} from './qalib.js';
let X,W,H,T,B,C,F,tall;
export const opts={mark:true};
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),out=x=>1-(1-cl(x))**3,back=x=>{x=cl(x);return 1+2.2*(x-1)**3+1.2*(x-1)**2},lerp=(a,b,k)=>a+(b-a)*k;
const font=(s,w=800,f=F)=>X.font=`${w} ${s}px ${f}`;
const rr=(x,y,w,h,r)=>{X.beginPath();X.roundRect(x,y,w,h,r)};
const lum=h=>{const c=[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255).map(x=>x<.04?x/12.92:((x+.055)/1.055)**2.4);return .2126*c[0]+.7152*c[1]+.0722*c[2]},on=h=>lum(h)>.3?'#14110c':'#ffffff';
function cover(im,x,y,w,h,z=1,f){if(!im){X.fillStyle=C.ac;X.globalAlpha*=.25;X.fillRect(x,y,w,h);X.globalAlpha/=.25;return}
 const a=im.width,b=im.height,s=Math.max(w/a,h/b)*z,sw=w/s,sh=h/s,fx=f?f[0]:.5,fy=f?f[1]:.5;X.drawImage(im,cl(a*fx-sw/2,0,a-sw),cl(b*fy-sh/2,0,b-sh),sw,sh,x,y,w,h)}
function lines(t,max,size,min=44,rows=3,w=800,f=F){for(;;size-=4){font(size,w,f);const o=[];let l='';for(const q of t.split(/\s+/)){const n=l?l+' '+q:q;if(l&&X.measureText(n).width>max){o.push(l);l=q}else l=n}if(l)o.push(l);if((o.length<=rows&&o.every(x=>X.measureText(x).width<=max))||size<=min)return{o,s:size}}}
// نص في الوسط يظهر كلمة كلمة مع الصوت
function kalima(s,t,cx,y,max,size,col,ac,rows=4,anchor='mid',shadow){const txt=s.w.map(x=>x.s.replace(/[.،]$/,'')).join(' '),L=lines(txt,max,size,50,rows),lh=L.s*1.32,hh=L.o.length*lh;let yy=(anchor=='bot'?y-hh:anchor=='top'?y:y-hh/2)+lh*.74,k=0;X.textAlign='right';
 for(const l of L.o){const ws=l.split(' ');font(L.s);let x=cx+X.measureText(l).width/2;const sp=X.measureText(' ').width;for(const q of ws){const r=s.w[k++],g=cl((t-r.a+.06)/.16),now=t>=r.a&&t<r.b,m=X.measureText(q).width;if(g>0){X.save();X.globalAlpha*=cl(g*1.6);X.translate(x-m/2,yy+(1-out(g))*26);const z=.82+.18*back(g);X.scale(z,z);if(shadow){X.shadowColor='rgba(0,0,0,.55)';X.shadowBlur=26;X.shadowOffsetY=4}X.fillStyle=now?ac:col;X.textAlign='center';X.fillText(q,0,0);X.textAlign='right';X.restore()}x-=m+sp}yy+=lh}return hh}
function text(t,cx,y,max,size,col,rows=2,w=800,f=F){const L=lines(t,max,size,40,rows,w,f);X.textAlign='center';X.fillStyle=col;const lh=L.s*1.28;L.o.forEach((l,i)=>X.fillText(l,cx,y+i*lh+L.s*.8));return L.o.length*lh}
// تعليق أسفل الشاشة إذا كان الكلام غير المكتوب
function caption(s,t){if(!s.cap||!s.w.length)return;let i=s.w.findIndex(x=>t<x.b);if(i<0)i=s.w.length-1;const n=4,a=Math.floor(i/n)*n,g=s.w.slice(a,a+n),txt=g.map(x=>x.s).join(' ');const L=lines(txt,tall?820:900,56,40,1);font(L.s);const w=X.measureText(txt).width,y=B-6;X.fillStyle='rgba(12,10,8,.82)';rr(W/2-w/2-34,y-78,w+68,100,22);X.fill();let x=W/2+w/2;X.textAlign='right';for(const q of g){X.fillStyle=q==s.w[i]?C.ac0:'#fff';X.fillText(q.s,x,y-10);x-=X.measureText(q.s+' ').width}}
const star=(r1,r2,n)=>{X.beginPath();for(let i=0;i<n*2;i++){const a=i/n*Math.PI,r=i%2?r2:r1;X.lineTo(r*Math.cos(a),r*Math.sin(a))}X.closePath()};
function price(s,x,y,k,t,mode){if(!s.price||k<=0)return;const n=siir(s.price);X.save();X.translate(x,y);
 if(mode=='star'){const z=lerp(2.1,1,out(k));X.globalAlpha*=cl(k*2);X.rotate(lerp(.35,-.14,back(k)));X.scale(z,z);X.shadowColor='rgba(0,0,0,.45)';X.shadowBlur=34;X.shadowOffsetY=14;X.fillStyle=C.ac;star(206,172,20);X.fill();X.shadowColor='transparent';const c=on(C.ac);if(s.from)text('ابتداء من',0,-112,250,44,c,1);text(n,0,-56,s.old?270:290,112,c,1);text('دج',0,54,200,56,c,1);if(s.old&&!s.from)old(s,0,-122,c)}
 if(mode=='tag'){X.rotate(Math.sin(t*3.2)*.16*Math.exp(-t*.9)-.05);const z=back(k);X.scale(z,z);X.strokeStyle='#fff';X.lineWidth=5;X.beginPath();X.moveTo(0,-250);X.lineTo(0,-118);X.stroke();X.shadowColor='rgba(0,0,0,.35)';X.shadowBlur=24;X.shadowOffsetY=12;X.fillStyle='#fff';X.beginPath();X.moveTo(-190,-60);X.lineTo(-120,-136);X.lineTo(120,-136);X.lineTo(190,-60);X.lineTo(190,128);X.lineTo(-190,128);X.closePath();X.fill();X.shadowColor='transparent';X.fillStyle=C.bg;X.beginPath();X.arc(0,-104,15,0,7);X.fill();if(s.from)text('ابتداء من',0,-78,300,42,'#14110c',1);text(n,0,-38,330,124,'#c4102a',1);text('دج',0,68,200,48,'#14110c',1);if(s.old&&!s.from)old(s,0,-88,'#14110c')}
 X.restore()}
function old(s,x,y,c){const n=siir(s.old)+' دج';font(44);const w=X.measureText(n).width;X.fillStyle=c;X.textAlign='center';X.globalAlpha*=.8;X.fillText(n,x,y+36);X.fillRect(x-w/2-8,y+18,w+16,6);X.globalAlpha/=.8}
const tel=(t,cx,y,size,c)=>{X.save();X.direction='ltr';const n=t.replace(/[^\d+]/g,'').replace(/^(0[5-7]\d\d)(\d\d)(\d\d)(\d\d)$/,'$1 $2 $3 $4').replace(/^(0[1-4]\d)(\d\d)(\d\d)(\d\d)$/,'$1 $2 $3 $4');text(n,cx,y,820,size,c,1);X.restore()};
const grad=(y0,y1,a)=>{const g=X.createLinearGradient(0,y0,0,y1);g.addColorStop(0,'rgba(10,6,4,0)');g.addColorStop(1,`rgba(10,6,4,${a})`);X.fillStyle=g;X.fillRect(0,Math.min(y0,y1),W,Math.abs(y1-y0))};
function awning(){const n=9,w=W/n,h=tall?150:84;for(let i=0;i<n;i++){X.fillStyle=i%2?'#fff':C.ac;X.fillRect(i*w,0,w+1,h);X.beginPath();X.arc(i*w+w/2,h,w/2,0,Math.PI);X.fill()}X.fillStyle='rgba(0,0,0,.14)';X.fillRect(0,h-10,W,10)}
function tiny(im,f){const c=tiny.c||=document.createElement('canvas');c.width=18;c.height=32;const x=c.getContext('2d'),s=Math.max(18/im.width,32/im.height);x.drawImage(im,(18-im.width*s)/2,(32-im.height*s)/2,im.width*s,im.height*s);return c}
function shopend(p,s,t,y,c,ac,size=118){const k=i=>{const g=out((t-i*.16)/.35);X.globalAlpha=g;return(1-g)*40};
 y+=text(strip(p.shop)||'اسم المحل',W/2,y+k(0),900,size,c,2)+18;if(p.cta)y+=text(shasha(p.cta),W/2,y+k(1),860,54,c,2,500)+40;
 if(p.tel){const o=k(2);X.fillStyle=ac;rr(W/2-400,y+o,800,142,28);X.fill();tel(p.tel,W/2,y+o+24,84,on(ac));y+=142+36}
 if(p.addr)y+=text(strip(p.addr),W/2,y+k(3),860,48,c,2,500);X.globalAlpha=1;return y}
const endh=(p,size=118)=>{let h=lines(strip(p.shop)||'اسم المحل',900,size,40,2).o.length*size*1.28+18;if(p.cta)h+=lines(shasha(p.cta),860,54,40,2,500).o.length*69+40;if(p.tel)h+=178;if(p.addr)h+=lines(strip(p.addr),860,48,40,2,500).o.length*61;return h};
const R={
 wajiha(p,s,t,I){const im=I[s.img];
  if(s.k=='end'){const a=I[p.items[0]?.img];if(a){X.imageSmoothingQuality='high';X.drawImage(tiny(a),0,0,18,32,-60,-60,W+120,H+120)}X.globalAlpha=.84;X.fillStyle=C.bg;X.fillRect(0,0,W,H);X.globalAlpha=1;shopend(p,s,t,(H-endh(p))/2,C.tx,C.ac);return}
  if(s.k=='offer'){cover(im,0,0,W,H,1.1+t*.02,s.f);const k=out(t/.4);X.save();X.translate(0,H/2);X.rotate(-.05);X.fillStyle=C.ac;const q=lines(s.w.map(x=>x.s.replace(/[.،]$/,'')).join(' '),900,126,50,4),h=q.o.length*q.s*1.32+150;X.fillRect(-60+(1-k)*W*1.1,-h/2,W+120,h);X.restore();kalima(s,t-.2,W/2,H/2,900,126,on(C.ac),on(C.ac),4);return}
  cover(im,0,0,W,H,lerp(1.2,1.01,out(t/.28))+t*.018,s.f);if(s.k=='hook'){grad(H*.3,H,.86);kalima(s,t,W/2,B,tall?900:960,tall?124:104,'#fff',C.ac0,4,'bot',1);return}
  grad(H*.5,H,.84);const L=s.cap?130:0,h=lines(strip(s.name||''),880,104,50,2).o.length*104*1.28,g=out((t-.1)/.35);X.globalAlpha=g;text(strip(s.name||''),W/2,B-L-h+(1-g)*50,880,104,'#fff',2);X.globalAlpha=1;price(s,tall?270:235,B-L-h-(tall?250:226),(t-.55)/.28,t-.55,'star');caption(s,t)},
 anik(p,s,t,I,prev){const k=out(t/.5),oy=s.t?(1-k)*H:0;if(s.t&&k<1&&prev)prev();X.save();X.translate(0,oy);const alt=s.k=='item'&&s.i%2;X.fillStyle=alt?C.soft:C.bg;X.fillRect(0,0,W,H);const c=alt?on(C.soft):C.tx,ac=lum(alt?C.soft:C.bg)>.3?C.dark:C.ac;
  const arch=(x,y,w,h,z)=>{X.save();X.beginPath();X.moveTo(x,y+h);X.lineTo(x,y+w/2);X.arc(x+w/2,y+w/2,w/2,Math.PI,0);X.lineTo(x+w,y+h);X.closePath();X.clip();cover(I[s.img],x,y,w,h,z,s.f);X.restore();X.strokeStyle=ac;X.lineWidth=4;X.beginPath();X.moveTo(x-20,y+h);X.lineTo(x-20,y+w/2);X.arc(x+w/2,y+w/2,w/2+20,Math.PI,0);X.lineTo(x+w+20,y+h);X.stroke()};
  if(s.k=='end'){X.strokeStyle=ac;X.lineWidth=4;const e=endh(p,108),y=(H-e)/2;rr(70,y-90,W-140,e+180,tall?(W-140)/5:60);X.stroke();shopend(p,s,t-.2,y,c,ac,108)}
  else if(s.k=='offer'){X.globalAlpha=.22;cover(I[s.img],0,0,W,H,1.05+t*.01,s.f);X.globalAlpha=1;kalima(s,t-.2,W/2,H/2,860,118,c,ac,4)}
  else{const nm=s.k=='hook'?0:strip(s.name||''),foot=s.k=='hook'?(tall?430:330):(tall?400:330)+(s.cap?60:0),y=tall?T-60:50,h=B-y-foot,w=Math.min(tall?800:620,h*.86);arch((W-w)/2,y,w,h,1.02+t*.022);
   if(s.k=='hook')kalima(s,t,W/2,y+h+foot/2+14,920,tall?96:84,c,ac,3);else{const g=out((t-.25)/.4);X.globalAlpha=g;let q=y+h+44+(1-g)*30;q+=text(nm,W/2,q,900,80,c,2)+6;const g2=out((t-.6)/.35);X.globalAlpha=g2;if(s.price){const u=(s.from?'ابتداء من ':'')+siir(s.price)+' دج';text(u,W/2,q,900,96,ac,1);if(s.old)old(s,W/2,q+118,c)}X.globalAlpha=1;caption(s,t)}}X.restore()},
 souk(p,s,t,I){const odd=s.k=='item'&&s.i%2,bg=odd?C.soft:C.bg,c=on(bg);X.fillStyle=bg;X.fillRect(0,0,W,H);X.fillStyle=c;X.globalAlpha=.07;for(let y=0;y<H;y+=46)for(let x=(y/46%2)*23;x<W;x+=46){X.beginPath();X.arc(x,y,9,0,7);X.fill()}X.globalAlpha=1;
  const card=(x,y,w,h,r,d)=>{const k=back((t-d)/.34),g=cl((t-d)/.12);if(g<=0)return;X.save();X.globalAlpha=g;X.translate(x,y-(1-k)*120);X.rotate(r+(1-k)*.25);X.shadowColor='rgba(0,0,0,.4)';X.shadowBlur=40;X.shadowOffsetY=22;X.fillStyle='#fff';X.fillRect(-w/2-26,-h/2-26,w+52,h+52);X.shadowColor='transparent';cover(I[s.img],-w/2,-h/2,w,h,1.04+t*.02,s.f);X.restore()};
  if(s.k=='end'){const h=endh(p,136);shopend(p,s,t,(H-h)/2+(tall?60:40),c,C.ac,136)}
  else if(s.k=='offer'){X.save();X.translate(W/2,H/2);const k=back(t/.4);X.scale(k,k);X.rotate(-.06);X.fillStyle=C.ac;star(tall?520:440,tall?460:390,24);X.fill();X.restore();kalima(s,t-.2,W/2,H/2,tall?720:620,120,on(C.ac),on(C.ac),4)}
  else if(s.k=='hook'){const h=tall?820:520;card(W/2,T+h/2+40,tall?760:640,h,-.035,0);kalima(s,t,W/2,(T+h+90+B)/2,940,tall?138:96,c,lum(bg)>.3?C.dark:C.ac,3)}
  else{const foot=(tall?270:190)+(s.cap?110:0),h=B-T-foot-40;card(W/2+(s.i%2?-20:20),T+h/2+50,tall?780:640,h,s.i%2?-.03:.03,0);const g=out((t-.2)/.3);X.globalAlpha=g;text(strip(s.name||''),W/2,B-foot+50+(1-g)*40,960,124,c,2);X.globalAlpha=1;price(s,tall?270:230,B-foot-120,(t-.55)/.3,Math.max(0,t-.55),'tag');caption(s,t)}
  awning()}};
// الألوان المشتقة
function mix(a,b,k){const f=i=>Math.round(lerp(parseInt(a.slice(i,i+2),16),parseInt(b.slice(i,i+2),16),k)).toString(16).padStart(2,'0');return'#'+f(1)+f(3)+f(5)}
export function palette([bg,tx,ac]){const L=lum(bg)>.3;return{bg,tx,ac,soft:L?mix(bg,'#ffffff',.62):mix(bg,ac,.14),dark:L?ac:mix(bg,'#000000',.1),ac0:lum(ac)>.3?ac:'#ffd23f'}}
export function draw(ctx,k,w,h,p,M,t,I){X=ctx;W=w;H=h;tall=h>1500;T=tall?230:130;B=tall?H-400:H-80;F=p.style=='souk'?'Lalezar,Alexandria,Tahoma':'Alexandria,Tahoma';C=palette(p.colors);X.setTransform(k,0,0,k,0,0);X.globalAlpha=1;X.shadowColor='transparent';X.direction='rtl';X.textBaseline='alphabetic';X.imageSmoothingQuality='high';X.fillStyle=C.bg;X.fillRect(0,0,W,H);
 const S=M.S;let i=S.findIndex(s=>t<s.t+s.d);if(i<0)i=S.length-1;const s=S[i];const one=(q,u)=>{const f=R[p.style]||R.wajiha;f(p,q,u,I,()=>{const a=S[i-1];if(a)R.anik(p,{...a,t:0},a.d,I)})};one(s,t-s.t);
 if(p.style=='wajiha'&&i){const g=1-(t-s.t)/.1;if(g>0){X.globalAlpha=g*.85;X.fillStyle='#fff';X.fillRect(0,0,W,H);X.globalAlpha=1}}
 if(opts.mark){X.globalAlpha=1;const m='صُنع بأداة إشهاري';X.font=`800 ${tall?34:28}px Alexandria,Tahoma`;const w=X.measureText(m).width+44,h=tall?60:48,y=tall?H-330:H-h-14;X.fillStyle='rgba(12,10,8,.72)';rr(W/2-w/2,y,w,h,h/2);X.fill();X.fillStyle='#fff';X.textAlign='center';X.fillText(m,W/2,y+h*.68)}
 return s}
