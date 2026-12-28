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
assert.match(await view.text(),/&lt;script&gt;/)
body.set('details','x')
assert.equal((await handle(post(),env)).status,400)
env.LIMIT.limit=()=>({success:false})
assert.equal((await handle(post(),env)).status,429)
db.exec('UPDATE reports SET created=1')
await worker.scheduled(null,env)
assert.equal(db.prepare('SELECT COUNT(*) n FROM reports').get().n,0)
console.log('OK: submission, access control, escaping, validation, rate limit, expiry')
