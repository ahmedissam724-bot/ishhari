// تطبيقات فيسبوك وإنستغرام تفتح الروابط في نافذة داخلها، وهذه النافذة لا تحفظ الفيديو.
// نكتشفها، ونعطي زرًا يفتح الصفحة نفسها في متصفح الهاتف.
export const dakhil=(ua=navigator.userAgent)=>/FBAN|FBAV|FB_IAB|FBIOS|Instagram|musical_ly|BytedanceWebview|TikTok/i.test(ua);
const ios=()=>/iPhone|iPad|iPod/i.test(navigator.userAgent);
export function shareet(){if(!dakhil())return null;
 const d=document.createElement('div');d.className='khr';d.setAttribute('role','note');const t=document.createElement('p'),u=location.href.split('#')[0];
 t.textContent=ios()?'هذه النافذة لا تحفظ الفيديو. انسخ الرابط، ثم ألصقه في Safari.':'هذه النافذة لا تحفظ الفيديو. افتح الأداة في Chrome أولًا، ثم ابدأ.';d.append(t);
 if(!ios()){const a=document.createElement('a');a.textContent='افتح في Chrome';a.href='intent://'+u.replace(/^https?:\/\//,'')+'#Intent;scheme='+location.protocol.slice(0,-1)+';package=com.android.chrome;S.browser_fallback_url='+encodeURIComponent(u)+';end';d.append(a)}
 const b=document.createElement('button');b.type='button';b.textContent='انسخ الرابط';b.onclick=async()=>{let ok=false;try{await navigator.clipboard.writeText(u);ok=true}catch{const i=document.createElement('textarea');i.value=u;d.append(i);i.select();try{ok=document.execCommand('copy')}catch{}i.remove()}if(ok)b.textContent='نُسخ الرابط';else{t.textContent='الرابط: '+u}};d.append(b);return d}
