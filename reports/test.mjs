import {DatabaseSync} from 'node:sqlite'
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import worker,{handle} from './worker.mjs'
const db=new DatabaseSync(':memory:')
db.exec(readFileSync(new URL('schema.sql',import.meta.url),'utf8'))
const env={DB:{prepare(sql){return {bind(...args){const q=db.prepare(sql);return {run:()=>q.run(...args),all:()=>({results:q.all(...args)})}}}}},LIMIT:{limit:()=>({success:true})},CLIENT_ID:'test',CLIENT_SECRET:'test'}
const origin='https://example.org'
const req=(path,opts)=>new Request(origin+path,opts)
const body=new URLSearchParams({platform:'iPhone',title:'<script>test</script>',details:'An example test report.'})
const post=(o='https://iharness.github.io')=>req('/reports',{method:'POST',headers:{Origin:o,'Content-Length':String(body.toString().length)},body})
assert.equal((await handle(post('https://other.org'),env)).status,403)
assert.equal((await handle(post(),env)).status,201)
assert.equal((await handle(req('/reports'),env)).status,404)
assert.equal((await handle(req('/callback?code=bad'),env)).status,403)
const auth=await handle(req('/team'),env)
const cookie=auth.headers.get('set-cookie').split(';')[0]
const callback=req('/callback?code=test&state='+cookie.split('=')[1],{headers:{cookie}})
const fake=state=>async url=>Response.json(url.includes('/access_token')?{access_token:'test'}:{state})
assert.equal((await handle(callback,env,fake('pending'))).status,403)
assert.equal((await handle(callback,env,async()=>new Response('',{status:404}))).status,403)
const view=await handle(callback,env,fake('active'))
assert.equal(view.status,200)
assert.equal(view.headers.get('Referrer-Policy'),'strict-origin')
assert.match(await view.text(),/&lt;script&gt;/)
const team=view.headers.getSetCookie().find(s=>s.startsWith('__Host-team=')).split(';')[0]
const edit=(path,args,auth=team,o=origin)=>{
 const body=new URLSearchParams(args)
 return req('/team/'+path,{method:'POST',body,headers:{Cookie:auth,Origin:o,'Content-Length':String(body.toString().length)}})
}
const status={id:db.prepare('SELECT id FROM reports').get().id,status:'fixed'}
const item={id:'sample',repo:'iHarness/Harness-App',name:'Test',author:'Test',summary:'Test',category:'Utilities',screenshots:[],versions:[{url:'https://github.com/iHarness/Harness-App/releases/download/test/Test.ipa',minimum:'17.4',notes:'Release',size:5,version:'1',sha256:'a'.repeat(64)}]}
const catalog={revision:'0',items:JSON.stringify([item])}
for(const [path,args] of [['catalog',catalog],['status',status]]){
 for(const [auth,state,o] of [['','active',origin],[team,'pending',origin],[team+'x','active',origin],[team,'active','https://example.net'],[team,'active','null'],[team,'active','']]){
  assert.equal((await handle(edit(path,args,auth,o),env,fake(state))).status,403)
 }
 assert.equal((await handle(edit(path,args),env,fake('active'))).status,303)
}
assert.equal((await handle(edit('catalog',catalog),env,fake('active'))).status,409)
assert.equal((await handle(edit('catalog',{revision:'1',items:catalog.items.replace('github.com','evil.com')}),env,fake('active'))).status,400)
assert.equal((await handle(req('/team/view',{headers:{Cookie:team}}),env,fake('pending'))).status,403)
assert.equal(db.prepare('SELECT status FROM report_status').get().status,'fixed')
assert.deepEqual(await (await handle(req('/catalog'),env)).json(),{revision:1,items:[item]})
console.log('OK: team actions, membership revocation, session integrity, origin, edits and public catalog isolation')
body.set('details','x')
assert.equal((await handle(post(),env)).status,400)
env.LIMIT.limit=()=>({success:false})
assert.equal((await handle(post(),env)).status,429)
db.exec('UPDATE reports SET created=1')
await worker.scheduled(null,env)
assert.equal(db.prepare('SELECT COUNT(*) n FROM reports').get().n,0)
console.log('OK: submission, access control, escaping, validation, rate limit, expiry')
