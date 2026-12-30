import {validate} from './catalog.mjs'
const site='https://iharness.github.io'
const headers={'Cache-Control':'no-store','Referrer-Policy':'no-referrer','X-Content-Type-Options':'nosniff','Content-Security-Policy':"default-src 'none'; style-src 'unsafe-inline'; frame-ancestors 'none'; base-uri 'none'; form-action 'self'",'Access-Control-Allow-Origin':site,'Vary':'Origin'}
const reply=(body,status=200,extra={})=>{
 const h=new Headers({...headers,...extra})
 if(h.get('Content-Type')?.startsWith('text/html'))h.delete('Access-Control-Allow-Origin')
 return new Response(body,{status,headers:h})
}
const escape=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const cookie=(state,age)=>'__Host-state='+state+'; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age='+age
async function submit(req,env){
 if(req.headers.get('Origin')!==site)return reply('Forbidden',403)
 if(!req.headers.get('Content-Type')?.startsWith('application/x-www-form-urlencoded'))return reply('Bad format',415)
 const length=Number(req.headers.get('content-length'))
 if(!length||length>32000)return reply('Invalid size',413)
 const limit=await env.LIMIT.limit({key:req.headers.get('CF-Connecting-IP')||'unknown'})
 if(!limit.success)return reply('Slow down',429)
 const data=new URLSearchParams(await req.text())
 const [platform,version,title,details]=['platform','version','title','details'].map(k=>data.get(k)?.trim()||'')
 if(data.get('website')||!['iPhone','Windows','Linux','Web'].includes(platform)||version.length>50||title.length<4||title.length>100||details.length<12||details.length>2500)return reply('Invalid report',400)
 const id=crypto.randomUUID()
 await env.DB.prepare('INSERT INTO reports VALUES(?,?,?,?,?,?)').bind(id,Date.now(),platform,version,title,details).run()
 return reply(id,201)
}
async function inbox(url,env,api){
 const p=new URLSearchParams({client_id:env.CLIENT_ID,client_secret:env.CLIENT_SECRET,redirect_uri:url.origin+'/callback',code:url.searchParams.get('code')})
 const token=await api('https://github.com/login/oauth/access_token',{method:'POST',headers:{Accept:'application/json'},body:p})
 if(!token.ok)return reply('Login failed',403)
 const {access_token}=await token.json()
 if(!access_token)return reply('Login failed',403)
 if(!await active(access_token,api))return reply('Доступ лише для активних учасників iHarness.',403)
 const response=await panel(env,{'Set-Cookie':cookie('',0)})
 response.headers.append('Set-Cookie',await sessionCookie(access_token,env))
 return response
}
const encoder=new TextEncoder()
const key=async env=>crypto.subtle.importKey('raw',await crypto.subtle.digest('SHA-256',encoder.encode('team-session:'+env.CLIENT_SECRET)),'AES-GCM',false,['encrypt','decrypt'])
async function sessionCookie(token,env){
 const iv=crypto.getRandomValues(new Uint8Array(12))
 const plain=encoder.encode(JSON.stringify({token,expires:Date.now()+600000}))
 const data=await crypto.subtle.encrypt({name:'AES-GCM',iv},await key(env),plain)
 return '__Host-team='+btoa(String.fromCharCode(...iv,...new Uint8Array(data)))+'; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=600'
}
async function session(req,env){
 try{
  const bytes=Uint8Array.from(atob(req.headers.get('cookie')?.match(/(?:^|; )__Host-team=([^;]+)/)?.[1]||''),c=>c.charCodeAt(0))
  const data=await crypto.subtle.decrypt({name:'AES-GCM',iv:bytes.slice(0,12)},await key(env),bytes.slice(12))
  const {token,expires}=JSON.parse(new TextDecoder().decode(data))
  return expires>Date.now()?token:null
 }catch{return null}
}
async function active(token,api){
 if(!token)return false
 const res=await api('https://api.github.com/user/memberships/orgs/iHarness',{headers:{Authorization:'Bearer '+token,'User-Agent':'Harness-Reports',Accept:'application/vnd.github+json'}})
 return res.ok&&(await res.json()).state==='active'
}
const statuses={new:'Нове',working:'У роботі',fixed:'Виправлено',closed:'Закрито'}
async function catalog(env){
 const {results:[row]}=await env.DB.prepare('SELECT revision,items FROM catalog WHERE id=?').bind(1).all()
 const items=JSON.parse(row.items)
 if(!validate(items))throw Error('Invalid catalog')
 return {revision:row.revision,items}
}
// Preserve Origin on form posts without sending the OAuth callback query in Referer.
async function panel(env,extra={}){
 const {revision,items}=await catalog(env)
 const {results}=await env.DB.prepare('SELECT r.*,s.status FROM reports r LEFT JOIN report_status s ON r.id=s.id WHERE created >= ? ORDER BY created DESC LIMIT 100').bind(Date.now()-90*86400000).all()
 const rows=results.map(r=>`<article><small>${new Date(r.created).toISOString().slice(0,16).replace('T',' ')} UTC · ${escape(r.platform)} ${escape(r.version)}</small><h2>${escape(r.title)}</h2><p>${escape(r.details)}</p><small>${escape(r.id)}</small>
 <form method="post" action="/team/status"><input type="hidden" name="id" value="${escape(r.id)}"><select name="status" aria-label="Статус">${Object.entries(statuses).map(([id,label])=>`<option value="${id}" ${id===(r.status||'new')?'selected':''}>${label}</option>`).join('')}</select> <button>Зберегти</button></form></article>`).join('')
 return reply(`<!doctype html><html lang="uk"><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1"><title>Harness · Команда</title>
 <style>body{color-scheme:dark;background:#090d1c;color:white;font:16px/1.5 system-ui;max-width:800px;margin:5vw auto;padding:16px;overflow-wrap:anywhere}article,details{background:#171e35;padding:22px;border-radius:22px;margin-bottom:16px}small,a{color:#a9c7ff}p{white-space:pre-wrap}summary{cursor:pointer;font-weight:700}form{margin-top:12px}textarea,button,select{padding:12px;border:1px solid #486394;border-radius:14px;background:#0a1228;color:white}textarea{width:100%;box-sizing:border-box}button{background:#145dda;font-weight:bold;cursor:pointer}</style>
 <a href="/team">Увійти повторно</a> · Сеанс діє 10 хвилин<h1>Harness · Команда</h1>
 <details><summary>Каталог · ${items.length} · редакція ${revision}</summary>
 <p>Додай або зміни запис у JSON. Першою постав найновішу версію. Використовуй пряме посилання GitHub Releases з указаного репозиторію, розмір у байтах і SHA-256. Збережені зміни одразу стануть публічними.</p>
 <form method="post" action="/team/catalog"><input type="hidden" name="revision" value="${revision}"><textarea spellcheck="false" aria-label="Каталог" rows="22" name="items">${escape(JSON.stringify(items,null,2))}</textarea><button>Опублікувати каталог</button></form></details>
 <h2>Останні 100 звернень</h2>${rows||'Звернень ще немає.'}</html>`,200,{'Content-Type':'text/html; charset=utf-8','Referrer-Policy':'strict-origin',...extra})
}
async function change(req,env,api,u){
 if(req.headers.get('Origin')!==u.origin||!req.headers.get('Content-Type')?.startsWith('application/x-www-form-urlencoded'))return reply('Зміни не збережено. Відкрий панель команди заново та повтори спробу.',403,{'Content-Type':'text/plain; charset=utf-8'})
 if(!await active(await session(req,env),api))return reply('Увійди повторно через /team',403)
 const length=Number(req.headers.get('Content-Length'))
 if(!length||length>1800000)return reply('Invalid size',413)
 const data=new URLSearchParams(await req.text())
 if(u.pathname==='/team/status'){
  const id=data.get('id'),status=data.get('status')
  if(!Object.hasOwn(statuses,status)||!id)return reply('Invalid status',400)
  const {results}=await env.DB.prepare('INSERT OR REPLACE INTO report_status SELECT id,? FROM reports WHERE id=? AND created>=? RETURNING id').bind(status,id,Date.now()-90*86400000).all()
  if(!results.length)return reply('Not found',404)
 }else{
  let items
  try{items=JSON.parse(data.get('items'))}catch{return reply('Invalid JSON',400)}
  if(!validate(items)||!/^\d+$/.test(data.get('revision')))return reply('Invalid catalog',400)
  const {results}=await env.DB.prepare('UPDATE catalog SET revision=revision+1,items=? WHERE id=1 AND revision=? RETURNING revision').bind(JSON.stringify(items),Number(data.get('revision'))).all()
  if(!results.length)return reply('Catalog changed. Reload and retry.',409)
 }
 return reply(null,303,{Location:'/team/view'})
}
export async function handle(req,env,api=fetch){
 const u=new URL(req.url)
 if(!env.DB||!env.LIMIT)return reply('Unavailable',503)
 if(u.pathname==='/reports'&&req.method==='POST')return submit(req,env)
 if(u.pathname==='/releases'&&req.method==='GET'){
  const key=new Request(u.origin+'/releases')
  const hit=await caches.default.match(key)
  if(hit)return hit
  const res=await api('https://github.com/iHarness/Harness-Website/releases/latest/download/ios.json',{redirect:'follow',headers:{'User-Agent':'Harness-Status'}})
  if(!res.ok)return reply('Unavailable',503)
  const feed=await res.json()
  if(!feed.message||!feed.signature)return reply('Unavailable',503)
  const check=reply('ok',200,{'Cache-Control':'public, max-age=180'})
  await caches.default.put(key,check.clone())
  return check
 }
 if(u.pathname==='/health'&&req.method==='GET'){
  await env.DB.prepare('SELECT id FROM reports LIMIT 0').all()
  return reply('ok')
 }
 if(u.pathname==='/catalog'&&req.method==='GET')return reply(JSON.stringify(await catalog(env)),200,{'Content-Type':'application/json'})
 if(['/team/status','/team/catalog'].includes(u.pathname)&&req.method==='POST')return change(req,env,api,u)
 if(req.method!=='GET')return reply('',405)
 if(!env.CLIENT_ID||!env.CLIENT_SECRET)return reply('Вхід для команди ще налаштовується.',503,{'Content-Type':'text/plain; charset=utf-8'})
 if(u.pathname==='/team/view')return await active(await session(req,env),api)?panel(env):reply('Forbidden',403)
 if(u.pathname==='/team'){
 const state=crypto.randomUUID()
 const q=new URLSearchParams({client_id:env.CLIENT_ID,redirect_uri:u.origin+'/callback',state})
 return reply(null,302,{Location:'https://github.com/login/oauth/authorize?'+q,'Set-Cookie':cookie(state,300)})
 }
 if(u.pathname==='/callback'){
 const state=req.headers.get('cookie')?.match(/(?:^|; )__Host-state=([a-f0-9-]{36})(?:;|$)/)?.[1]
 if(!state||state!==u.searchParams.get('state')||!u.searchParams.get('code'))return reply('Invalid state',403)
 return inbox(u,env,api)
 }
 return reply('',404)
}
export default {
 async fetch(req,env){try{return await handle(req,env)}catch{return reply('Unavailable',503)}},
 async scheduled(_,env){await env.DB.prepare('DELETE FROM reports WHERE created < ?').bind(Date.now()-90*86400000).run()}
}
