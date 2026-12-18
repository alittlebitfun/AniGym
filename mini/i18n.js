import {product} from './product.js'
import {messages} from './i18n-catalog.js'

const locales={zh:'zh-CN',en:'en',ja:'ja'}
const supported=value=>typeof value==='string'&&Object.hasOwn(locales,value)
const storageKey='ogMini.lang'
export let lang='zh'
export let locale=locales.zh
export function setLanguage(value){
 if(!supported(value))return
 lang=value
 locale=locales[value]
 document.documentElement.lang=locale
 const studio=location.pathname.includes('/lab/')
 document.title=studio?
  pick('3D 动作室｜旋转查看健身动作与肌群示意 · AniGym','3D exercise studio · AniGym','3D種目スタジオ · AniGym'):
  product[value].title
 if(!studio)syncPlayerPage(value)
 try{
  localStorage.setItem(storageKey,lang)
  localStorage.removeItem('ogMini.voiceLang')
 }catch{}
}
function syncPlayerPage(value){
 const page=product[value],url=new URL(location.href)
 if(!/^\/mini(?:\/(?:en|ja))?\/?(?:index\.html)?$/.test(url.pathname))return
 if(url.pathname!==page.path){
  url.pathname=page.path
  history.replaceState(history.state,'',url)
 }
 // Keep the player URL and its metadata in step with in-page language changes.
 const canonical=document.querySelector('link[rel=canonical]')
 if(!canonical||new URL(canonical.href).pathname===page.path)return
 canonical.href=new URL(page.path,canonical.href).href
 const image=new URL('/mini/guide/media/share-'+value+'.jpg',canonical.href).href
 const values={title:page.title,description:page.summary,url:canonical.href,image}
 for(const [field,text] of Object.entries(values)){
  for(const tag of document.querySelectorAll(`meta[property="og:${field}"],meta[name="twitter:${field}"],meta[name="${field}"]`))tag.content=text
 }
 document.querySelector('meta[property="og:locale"]').content={zh:'zh_CN',en:'en_US',ja:'ja_JP'}[value]
 document.querySelector('meta[property="og:image:alt"]').content=page.heading
 const script=document.querySelector('script[type="application/ld+json"]')
 const data=JSON.parse(script.textContent)
 const [app,web]=data['@graph']
 Object.assign(app,{description:page.summary,image,featureList:page.features,applicationSubCategory:page.category})
 Object.assign(web,{'@id':canonical.href+'#page',url:canonical.href,name:page.title,description:page.summary,inLanguage:locale})
 script.textContent=JSON.stringify(data)
}
function preference(){
 try{
  const stored=localStorage.getItem(storageKey)
  if(supported(stored))return stored
  return JSON.parse(localStorage.getItem('ogMini.voiceLang'))
 }catch{return null}
}
if(typeof window!=='undefined'){
 const url=new URL(location.href)
 const requested=url.searchParams.get('lang')||url.searchParams.get('voice')
 const pathLang=url.pathname.split('/')[2]
 const saved=supported(pathLang)?pathLang:preference()
 setLanguage(supported(requested)?requested:supported(saved)?saved:'zh')
 if(url.searchParams.has('voice')||url.searchParams.has('lang')){
  url.searchParams.delete('voice')
  url.searchParams.delete('lang')
  url.pathname=location.pathname
  history.replaceState(history.state,'',url)
 }
 window.addEventListener('pageshow',event=>{
  const current=preference()
  if(event.persisted&&supported(current)&&current!==lang)location.reload()
 })
}

export function pick(zh,en,ja){return lang==='en'?en:lang==='ja'?ja:zh}
// Only translate application copy. Names supplied by users stay outside the dictionary.
export function t(key){
 if(lang==='zh'||!Object.hasOwn(messages,key))return key
 return messages[key][lang==='en'?0:1]
}
export const list=values=>values.map(t).join(pick('、',', ','・'))
export const muscleText=text=>lang==='zh'?text:list(text.split(/[、和 ]/))
export const gearText=text=>lang==='zh'||Object.hasOwn(messages,text)?t(text):list(text.split('、'))
export const phaseText=text=>text?.replace(/^[^ ]+/,word=>t(word))
export const courseTitle=c=>c.custom?c.title:t(c.title)
