import {phrases} from './lines.js'
import {clips as femaleClips} from './clips.js'
import {maleClips} from './male-clips.js'
import {gear} from './gear.js'
import {translations} from './i18n-lines.js'
import {voicePacks} from './i18n-clips.js'
const locales={zh:'zh-CN',en:'en-US',ja:'ja-JP'}
let language='zh'
export const voiceLanguage=()=>language
export function setVoiceLanguage(lang){
 if(!Object.hasOwn(locales,lang)||lang===language)return
 silence()
 language=lang
 banks.clear()
 requests.clear()
}
const messages=()=>language==='zh'?phrases:translations[language]
const selected=()=>language==='zh'?(gear().male?maleClips:femaleClips):voicePacks[language][gear().male?'male':'female']
const pack=k=>(language==='zh'?'':language+'-')+(gear().male?'male-':'')+k
const banks=new Map(),requests=new Map()
let context=null,gen=0,until=0,nodes=[],fallback=false
export function duration(key){return selected()[key]?.[2]||.8}
function request(name){
 if(!requests.has(name)){
  const r=fetch('/mini/voice-'+name+'.mp3').then(resp=>{
   if(!resp.ok)throw Error('no audio')
   return resp.arrayBuffer()
  }).catch(()=>{requests.delete(name);return null})
  requests.set(name,r)
 }
 return requests.get(name)
}
function load(name){
 if(!context)return null
 if(!banks.has(name)){
  const job=request(name).then(bytes=>bytes&&context.decodeAudioData(bytes.slice(0))).catch(()=>null)
  banks.set(name,job)
  job.then(result=>{if(!result){banks.delete(name);requests.delete(name)}})
 }
 return banks.get(name)
}
export function prime(){
 request(pack('main'))
 if(!navigator.connection?.saveData)request(pack('first'))
}
export function enableAudio(){
 try{
  const AC=window.AudioContext||window.webkitAudioContext
  if(!context){try{context=new AC({sampleRate:24000})}catch{context=new AC()}}
  if(context.state!=='running')context.resume().catch(()=>{})
  load(pack('main'));load(pack('first'));load(pack('stretch'))
 }catch{}
}
export function warm(id){
 const name=selected()['next'+id]?.[0]
 if(name)load(name)
}
export function chime(freq=710,len=.1){
 if(!context)return
 const t=context.currentTime,o=context.createOscillator(),g=context.createGain()
 o.frequency.value=freq;g.gain.setValueAtTime(.001,t);g.gain.exponentialRampToValueAtTime(.075,t+.013);g.gain.exponentialRampToValueAtTime(.001,t+len)
 o.connect(g).connect(context.destination);o.start();o.stop(t+len+.02)
}
export function silence(){
 gen++;until=0
 for(const node of nodes){try{node.stop()}catch{}}
 nodes=[]
 if(fallback){window.speechSynthesis?.cancel();fallback=false}
}
function system(keys){
 const text=keys.map(k=>messages()[k]).filter(Boolean).join(' ')
 if(!text)return
 try{
 const u=new SpeechSynthesisUtterance(text)
 u.lang=locales[language]
 const matches=speechSynthesis.getVoices().filter(v=>language==='zh'?/^zh[-_]CN|^cmn/i.test(v.lang):v.lang.split(/[-_]/)[0]===language)
 const preferred=gear().male?/yunxi|yunyang|kangkang|云希|云扬|康康|云健|daniel|david|alex|ichiro|keita|otoya/i:/xiaoxiao|xiaoyi|ting.?ting|晓晓|晓伊|小艺|晓艺|婷婷|samantha|zira|nanami|kyoko|haruka/i
 const pick=matches.find(v=>preferred.test(v.name))||matches.find(v=>v.lang===u.lang)||matches[0]
 if(pick)u.voice=pick
 u.rate=1;u.pitch=1;fallback=true
 speechSynthesis.speak(u)
 }catch{}
}
export async function play(keys,force=true,budget=Infinity){
 if(!force&&performance.now()<until)return
 const clips=selected()
 const words=keys.filter(k=>k&&messages()[k])
 if(!words.length)return
 silence()
 const token=gen
 const length=words.reduce((s,k)=>s+duration(k)+.09,0)
 if(length>budget+.09)return
 until=performance.now()+length*1000
 if(!context||words.some(k=>!clips[k])){system(words);return}
 const result=await Promise.race([Promise.all(words.map(k=>load(clips[k][0]))),new Promise(resolve=>setTimeout(()=>resolve(null),budget<2?150:Math.max(200,Math.min(2200,(budget-length)*1000))))])
 if(gen!==token)return
 if(!result){chime();return}
 if(result.some(x=>!x)||context.state!=='running'){system(words);return}
 let at=context.currentTime+.015
 words.forEach((k,i)=>{
  const [,offset,sec]=clips[k]
  const node=context.createBufferSource()
  node.buffer=result[i]
  const gain=context.createGain(),end=at+sec
  gain.gain.setValueAtTime(0,at);gain.gain.linearRampToValueAtTime(.94,at+.008)
  gain.gain.setValueAtTime(.94,end-.016);gain.gain.linearRampToValueAtTime(0,end)
  node.connect(gain).connect(context.destination)
  node.start(at,offset);node.stop(end+.002)
  nodes.push(node)
  at=end+.09
 })
 until=performance.now()+(at-context.currentTime)*1000
}
