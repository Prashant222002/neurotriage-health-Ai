// React Native Firebase persistence adapter using encrypted OS-backed storage.
// Journaled chunks prevent torn writes; no auth data in AsyncStorage.
const LIMIT=48, CHUNK=480;
function makeSecurePersistence({secure,hash,random}){
 const serial=new Map();
 const run=(key,fn)=>{const prior=serial.get(key)||Promise.resolve();const result=prior.catch(()=>{}).then(fn);serial.set(key,result);result.finally(()=>{if(serial.get(key)===result)serial.delete(key)}).catch(()=>{});return result;};
 const base=async key=>'nt_auth_'+await hash(key);
 function parse(s){try{const p=JSON.parse(s||'null');return p&&/^[a-zA-Z0-9_-]{8,70}$/.test(p.rev)&&Number.isInteger(p.n)&&p.n>=1&&p.n<=LIMIT?p:null}catch{return null}}
 const ck=(b,p,i)=>b+'_'+p.rev+'_'+i;
 const clear=async(b,p)=>{if(p)await Promise.allSettled(Array.from({length:p.n},(_,i)=>secure.deleteItemAsync(ck(b,p,i))))};
 return {
  getItem:key=>run(key,async()=>{const b=await base(key),p=parse(await secure.getItemAsync(b));if(!p)return null;const all=[];for(let i=0;i<p.n;i++){const value=await secure.getItemAsync(ck(b,p,i));if(value===null)return null;all.push(value)}return all.join('')}),
  setItem:(key,value)=>run(key,async()=>{if(typeof value!=='string')throw new Error('Invalid auth persistence');const b=await base(key),old=parse(await secure.getItemAsync(b)),chars=Array.from(value),chunks=[];for(let i=0;i<chars.length;i+=CHUNK)chunks.push(chars.slice(i,i+CHUNK).join(''));if(!chunks.length)chunks.push('');if(chunks.length>LIMIT)throw new Error('Auth persistence limit exceeded');const p={rev:await random(),n:chunks.length};if(!parse(JSON.stringify(p)))throw new Error('Invalid revision');try{for(let i=0;i<chunks.length;i++)await secure.setItemAsync(ck(b,p,i),chunks[i]);await secure.setItemAsync(b,JSON.stringify(p))}catch(err){await clear(b,p);throw err}await clear(b,old)}),
  removeItem:key=>run(key,async()=>{const b=await base(key),old=parse(await secure.getItemAsync(b));await secure.deleteItemAsync(b);await clear(b,old)})
 };
}
module.exports={makeSecurePersistence};
