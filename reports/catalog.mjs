export function validate(items){
 const ids=new Set(['spotify']), hashes=new Set()
 const text=(v,n)=>typeof v==='string' && v.trim() && v.length<=n
 const keys=(obj,fields)=>obj && Object.keys(obj).every(k=>fields.includes(k))
 if(!Array.isArray(items)||items.length>100||new TextEncoder().encode(JSON.stringify(items)).length>480000)return false
 for(const a of items){
  if(!keys(a,['id','name','repo','author','category','summary','screenshots','versions'])||
     !text(a.id,80)||!/^[-a-z0-9.]+$/.test(a.id)||ids.has(a.id)||!text(a.name,90)||!text(a.author,90)||
     !text(a.summary,1500)||!text(a.category,40)||!text(a.repo,150)||!/^[-\w]+\/[\w][.\w-]*$/.test(a.repo))return false
  ids.add(a.id)
  if(!Array.isArray(a.screenshots)||a.screenshots.length>8||!a.screenshots.every(u=>text(u,500)&&
    (u.startsWith('https://raw.githubusercontent.com/'+a.repo+'/')||u.startsWith('https://iharness.github.io/Harness-Website/art/'))&&
    /^https:\/\/[\w./-]+\.(png|jpg|webp)$/.test(u)&&!u.includes('..')))return false
  if(!Array.isArray(a.versions)||!a.versions.length||a.versions.length>40)return false
  const versions=new Set()
  for(const v of a.versions){
   if(!keys(v,['version','minimum','url','size','sha256','notes'])||!text(v.version,40)||versions.has(v.version)||
    !text(v.minimum,12)||!/^\d+\.\d+(\.\d+)?$/.test(v.minimum)||!text(v.notes,1200)||
    !text(v.url,500)||!v.url.startsWith('https://github.com/'+a.repo+'/releases/download/')||
    !/^https:\/\/github\.com\/[\w.-]+\/[\w.-]+\/releases\/download\/[\w.-]+\/[\w.-]+\.ipa$/.test(v.url)||v.url.includes('..')||
    !Number.isSafeInteger(v.size)||v.size<1||v.size>2147483648||!text(v.sha256,64)||!/^[a-f0-9]{64}$/.test(v.sha256)||hashes.has(v.sha256))return false
   hashes.add(v.sha256)
   versions.add(v.version)
  }
 }
 return true
}
