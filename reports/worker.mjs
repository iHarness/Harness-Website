const site='https://iharness.github.io'
const headers={'Cache-Control':'no-store','Referrer-Policy':'no-referrer','X-Content-Type-Options':'nosniff','Content-Security-Policy':"default-src 'none'; style-src 'unsafe-inline'; frame-ancestors 'none'; base-uri 'none'; form-action 'none'",'Access-Control-Allow-Origin':site,'Vary':'Origin'}
const reply=(body,status=200,extra={})=>new Response(body,{status,headers:{...headers,...extra}})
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
 const membership=await api('https://api.github.com/user/memberships/orgs/iHarness',{headers:{Authorization:'Bearer '+access_token,'User-Agent':'Harness-Reports',Accept:'application/vnd.github+json'}})
 if(!membership.ok||(await membership.json()).state!=='active')return reply('Доступ лише для активних учасників iHarness.',403)
 const {results}=await env.DB.prepare('SELECT * FROM reports WHERE created >= ? ORDER BY created DESC LIMIT 100').bind(Date.now()-90*86400000).all()
 const rows=results.map(r=>'<article><small>'+new Date(r.created).toISOString().slice(0,16).replace('T',' ')+' UTC · '+escape(r.platform)+' '+escape(r.version)+'</small><h2>'+escape(r.title)+'</h2><p>'+escape(r.details)+'</p><small>'+escape(r.id)+'</small></article>').join('')
 return reply('<!doctype html><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1"><title>Harness · Звіти</title><style>body{background:#090d1c;color:white;font:16px/1.5 system-ui;max-width:760px;margin:5vw auto;padding:16px;overflow-wrap:anywhere}article{background:#171e35;padding:22px;border-radius:22px;margin-bottom:16px}small,a{color:#a9c7ff}p{white-space:pre-wrap}</style><a href="/team">Оновити</a><h1>Harness · Останні 100 звітів</h1>'+(rows||'Звітів ще немає.'),200,{'Content-Type':'text/html; charset=utf-8','Set-Cookie':cookie('',0)})
}
export async function handle(req,env,api=fetch){
 const u=new URL(req.url)
 if(!env.DB||!env.LIMIT)return reply('Unavailable',503)
 if(u.pathname==='/reports'&&req.method==='POST')return submit(req,env)
 if(req.method!=='GET')return reply('',405)
 if(!env.CLIENT_ID||!env.CLIENT_SECRET)return reply('Вхід для команди ще налаштовується.',503,{'Content-Type':'text/plain; charset=utf-8'})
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
