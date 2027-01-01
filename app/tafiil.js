// النسخة الكاملة: رمز موقّع يُفحص داخل الجهاز، بلا خادم وبلا حساب
const PUB=[{kty:'EC',crv:'P-256',x:'uEpm6HwFxqRKykexhQDKqL79r-ag3DeThirMdvN8dqs',y:'HThF6kr4FN3cDThqiBtD6oG6ZtAaV5gwrs_13BXMSeo'}],K='ishhari-ramz';
const un=s=>Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt());
export async function fahs(code){try{const[a,b]=String(code).replace(/[^\w.-]/g,'').split('.');const d=un(a),g=un(b);for(const j of PUB){const k=await crypto.subtle.importKey('jwk',j,{name:'ECDSA',namedCurve:'P-256'},false,['verify']);if(await crypto.subtle.verify({name:'ECDSA',hash:'SHA-256'},k,g,d))return JSON.parse(new TextDecoder().decode(d))}}catch{}return null}
export const load=()=>{try{return localStorage.getItem(K)||''}catch{return''}},save=c=>{try{c?localStorage.setItem(K,c):localStorage.removeItem(K);return true}catch{return false}};
