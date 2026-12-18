import assert from 'node:assert/strict'
import {readFileSync,existsSync} from 'node:fs'
import {fileURLToPath} from 'node:url'
import {courses} from '../../mini/courses.js'
import {library} from '../../mini/custom.js'

const dir=fileURLToPath(new URL('../../mini/', import.meta.url))
const read=f=>readFileSync(dir+f,'utf8')
const site=new URL(process.env.ANIGYM_ORIGIN||'https://gym.aibitfun.com').origin
const urls=[...read('sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g)].map(x=>x[1])
const catalog=JSON.parse(read('guide/catalog.json'))
const titles=new Set(),desc=new Set(),seen=new Set(),graph=new Map()
assert.equal(urls.length,2+3*(1+library.length+courses.length))
assert.equal(new Set(urls).size,urls.length)
assert.equal(catalog.pages.length,urls.length-2)
assert.ok(read('robots.txt').includes(site+'/mini/sitemap.xml'))
for(const url of urls){
 assert(url.startsWith(site+'/mini/'))
 const rel=url.slice(site.length+6)
 const html=read(rel+'index.html')
 assert(!/undefined|\[object Object\]|\\\\n|NaN|localhost|127\.0\.0\.1|\/Volumes\/|\/Users\//.test(html),url)
 const title=html.match(/<title>(.*?)<\/title>/)[1],description=html.match(/name="description" content="([^"]+)"/)[1]
 assert(!titles.has(title)&&!desc.has(description),url)
 titles.add(title);desc.add(description)
 assert(html.includes(`rel="canonical" href="${url}"`))
 assert(html.includes(`property="og:url" content="${url}"`))
 assert.equal(html.match(/<h1\b/g)?.length,1)
 const nodes=JSON.parse(html.match(/type="application\/ld\+json">(.+?)<\/script>/)[1])['@graph']
 assert(nodes.some(node=>node.url===url))
 const share=html.match(/property="og:image" content="([^"]+)"/)[1]
 assert(existsSync(dir+share.slice(site.length+6)))
 if(rel.startsWith('guide/')){
  const [,lang,kind,id]=rel.split('/')
  assert.equal(html.match(/hreflang=/g)?.length,4)
  for(const l of ['zh','en','ja']){
   const other=url.replace('/guide/'+lang+'/', '/guide/'+l+'/')
   assert(urls.includes(other)&&html.includes(`hreflang="${l==='zh'?'zh-CN':l}" href="${other}"`),url)
  }
  assert(catalog.pages.some(row=>row.url===url&&row.title===title))
  if(kind==='moves'){
   assert(library.some(m=>m.id===id))
   assert(html.includes(`href="/mini/lab/?move=${id}&amp;lang=${lang}"`))
  }
  if(kind==='workouts'){
   const course=courses.find(c=>c.id.toLowerCase()===id)
   assert(html.includes(`href="/mini/?course=${course.id}&amp;lang=${lang}"`))
   assert.equal(nodes[0].mainEntity.itemListElement.length,course.count)
  }
 }
 const out=[]
 for(const [,str] of html.matchAll(/(?:href|src)="([^"]+)"/g)){
  const target=new URL(str,url)
  if(target.origin!==site)continue
  assert(target.pathname.startsWith('/mini/'),str)
  const f=target.pathname.slice(6)+(target.pathname.endsWith('/')?'index.html':'')
  assert(existsSync(dir+f),url+' → '+str)
  if(target.hash)assert(read(f).includes(`id="${target.hash.slice(1)}"`),str)
 }
 for(const [,str] of html.matchAll(/<a [^>]*?href="([^"]+)"/g)){
  const target=new URL(str,url)
  if(target.origin===site)out.push(site+target.pathname)
 }
 graph.set(url,out)
}
const queue=[site+'/mini/']
while(queue.length){
 const url=queue.pop()
 if(seen.has(url))continue
 seen.add(url)
 queue.push(...(graph.get(url)||[]))
}
assert.deepEqual(urls.filter(u=>!seen.has(u)),[])
console.log('Verified',urls.length,'linked pages, metadata, translations, media, structured data and player URLs.')
