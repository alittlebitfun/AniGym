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
  pick('AniGym 次元健身房｜二次元健身教练，免费在线跟练','AniGym · Home workouts with anime coaches','AniGym · アニメコーチと自宅で筋トレ')
 try{
  localStorage.setItem(storageKey,lang)
  localStorage.removeItem('ogMini.voiceLang')
 }catch{}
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
 const saved=preference()
 setLanguage(supported(requested)?requested:supported(saved)?saved:'zh')
 if(url.searchParams.has('voice')||url.searchParams.has('lang')){
  url.searchParams.delete('voice')
  url.searchParams.delete('lang')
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
