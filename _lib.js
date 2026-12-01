const te=new TextEncoder(),b64=b=>btoa(String.fromCharCode(...new Uint8Array(b))).replace(/\\+/g,'-').replace(/\\//g,'_').replace(/=+$/,'');
const un64=s=>Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0));
export const json=(d,s=200,h={})=>new Response(JSON.stringify(d),{status:s,headers:{'Content-Type':'application/json','Cache-Control':'no-store',...h}});
export const fail=(e,s=400)=>json({error:e},s),uid=()=>crypto.randomUUID();
export async function body(r){try{return await r.json()}catch{return null}}
export async function hash(p,s=b64(crypto.getRandomValues(new Uint8Array(16)))){const k=await crypto.subtle.importKey('raw',te.encode(p),'PBKDF2',false,['deriveBits']);const v=await crypto.subtle.deriveBits({name:'PBKDF2',salt:un64(s),iterations:310000,hash:'SHA-256'},k,256);return s+'.'+b64(v)}
export async function verify(p,h){return await hash(p,h.split('.')[0])===h}
async function sign(v,secret){const k=await crypto.subtle.importKey('raw',te.encode(secret),{name:'HMAC',hash:'SHA-256'},false,['sign']);return b64(await crypto.subtle.sign('HMAC',k,te.encode(v)))}
export async function cookie(u,e){const p=b64(te.encode(JSON.stringify({id:u.id,exp:Date.now()+28800000})));return `sid=${p}.${await sign(p,e.SESSION_SECRET)}; HttpOnly; Secure; SameSite=Strict; Path=/; Max-Age=28800`}
export async function user(r,e){const m=(r.headers.get('Cookie')||'').match(/(?:^|;\\s*)sid=([^;]+)/);if(!m||!e.SESSION_SECRET)return null;const [p,s]=m[1].split('.');if(!p||!s||await sign(p,e.SESSION_SECRET)!==s)return null;try{const x=JSON.parse(new TextDecoder().decode(un64(p)));if(x.exp<Date.now())return null;return await e.DB.prepare('SELECT id,username,display_name,role,active FROM users WHERE id=? AND active=1').bind(x.id).first()}catch{return null}}
export async function auth(r,e,roles=[]){const u=await user(r,e);if(!u)return {error:fail('Sila log masuk.',401)};if(roles.length&&!roles.includes(u.role))return {error:fail('Tiada kebenaran.',403)};return {u}}
export function origin(r){return r.headers.get('Origin')===new URL(r.url).origin}
export async function audit(e,u,a,t,id){await e.DB.prepare('INSERT INTO audit_logs(id,actor_id,action,entity_type,entity_id) VALUES(?,?,?,?,?)').bind(uid(),u,a,t,id||null).run()}
