// المشاريع محفوظة في هذا الجهاز فقط
let db;const open=()=>db||=new Promise((y,n)=>{const r=indexedDB.open('ishhari',1);r.onupgradeneeded=()=>r.result.createObjectStore('p',{keyPath:'id'});r.onsuccess=()=>y(r.result);r.onerror=()=>n(r.error)}).catch(()=>null);
const run=async(m,f)=>{const d=await open();if(!d)return null;return new Promise((y,n)=>{const q=f(d.transaction('p',m).objectStore('p'));q.onsuccess=()=>y(q.result);q.onerror=()=>n(q.error)}).catch(()=>null)};
export const all=()=>run('readonly',s=>s.getAll()).then(a=>(a||[]).sort((x,y)=>y.at-x.at)),put=p=>run('readwrite',s=>s.put(p)),del=i=>run('readwrite',s=>s.delete(i));
