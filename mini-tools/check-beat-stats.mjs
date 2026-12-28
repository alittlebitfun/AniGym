import assert from 'node:assert/strict'
const seen=[],listeners={}
globalThis.localStorage={getItem(k){return this[k]||null},setItem(k,v){this[k]=v},removeItem(k){delete this[k]}}
globalThis.window={addEventListener(k,fn){listeners[k]=fn}}
globalThis.document={referrer:'https://t.co/whatever'}
globalThis.location={hostname:'example.org',search:'?utm_source=xhs&token=private'}
let ok=false
const requests=[]
globalThis.fetch=async (path,r)=>{requests.push([path,r.credentials,r.referrerPolicy]);seen.push(JSON.parse(r.body));if(!ok)throw Error('offline');return {ok:true,status:200}}
const {beginBeat,channel,setMetrics}=await import('../mini/beat-stats.js')
const finish=beginBeat('auto')
finish();finish()
await new Promise(r=>setTimeout(r,1))
assert.equal(seen.length,2)
assert.deepEqual(seen.map(e=>e.action),['beat_start','beat_finish'])
assert.deepEqual(Object.keys(seen[0]).sort(),['action','player','session','source','started','track'])
assert.deepEqual(requests,Array(2).fill(['/mini/api/courses','omit','origin']))
assert.equal(seen[0].source,'xhs')
assert.equal(seen[0].session,seen[1].session)
assert.equal(JSON.stringify(seen).includes('private'),false)
assert.equal(JSON.stringify(seen).includes('whatever'),false)
ok=true
listeners.online()
await new Promise(r=>setTimeout(r,1))
assert.deepEqual(seen.slice(0,2),seen.slice(2))
listeners.pageshow()
assert.equal(seen.length,4)
setMetrics(false)
assert.equal(beginBeat('lift'),undefined)
assert.equal(Object.keys(localStorage).some(k=>k.includes('player')||k.includes('pending')),false)
for(const [url,ref,name] of [['','https://github.com/abc','github'],['?utm_source=xhs','https://t.co/','xhs'],['','https://notx.com/','other'],['','','direct'],['','https://example.org/mini/','direct'],['','https://gym.aibitfun.com/mini','direct'],['','https://b23.tv/abc','bili']])assert.equal(channel(url,ref),name)
setMetrics(true)
for(const signal of [{doNotTrack:'1'},{globalPrivacyControl:true}]){
 Object.defineProperty(globalThis,'navigator',{configurable:true,value:signal})
 assert.equal(beginBeat('quad'),undefined)
}
assert.equal(seen.length,4)
console.log('PASS retry, dedup, opt-out, source precedence, attributes')
