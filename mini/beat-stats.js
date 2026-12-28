// First-party BEAT counts. Never serialize a song, URL, score, profile or local file.
const prefix='aniBeatMetrics.',idKey=prefix+'player',offKey=prefix+'off',pending=prefix+'pending.'
const aliases={
 xhs:['rednote','xiaohongshu','red','小红书'],bili:['bilibili','b站','哔哩哔哩'],
 x:['twitter','twitter.com','x.com'],douyin:['dy','抖音'],instagram:['ig','ins'],
 youtube:['yt','shorts'],wechat:['weixin','wx','gzh','微信','公众号'],
 github:['gh'],reddit:[],linkedin:[],tiktok:['tt'],facebook:['fb'],search:['google','baidu','bing']
}
const referrers={
 xhs:['xiaohongshu.com','xhslink.com'],bili:['bilibili.com','b23.tv'],x:['x.com','twitter.com','t.co'],
 douyin:['douyin.com','iesdouyin.com'],youtube:['youtube.com','youtu.be'],instagram:['instagram.com'],
 wechat:['weixin.qq.com','wechat.com'],github:['github.com'],reddit:['reddit.com','redd.it'],
 linkedin:['linkedin.com','lnkd.in'],tiktok:['tiktok.com'],facebook:['facebook.com','fb.com'],
 search:['google.com','google.co.jp','bing.com','baidu.com','duckduckgo.com','sogou.com']
}
export function channel(search,referrer){
 const q=new URLSearchParams(search)
 const tag=(q.get('utm_source')||q.get('source')||q.get('from')||'').toLowerCase().trim()
 if(tag){
  for(const [key,values] of Object.entries(aliases))if(tag===key||values.includes(tag))return key
  if(q.has('utm_source'))return 'other'
 }
 try{
  const h=new URL(referrer).hostname
  const matches=d=>h===d||h.endsWith('.'+d)
  for(const [key,domains] of Object.entries(referrers))if(domains.some(matches))return key
  if(h&&h!==globalThis.location?.hostname&&!matches('aibitfun.com'))return 'other'
 }catch{}
 return 'direct'
}
const read=k=>{try{return localStorage.getItem(k)}catch{return null}}
function write(k,v){try{if(v==null)localStorage.removeItem(k);else localStorage.setItem(k,v);return true}catch{return false}}
const nonce=()=>Array.from(crypto.getRandomValues(new Uint8Array(16)),b=>b.toString(16).padStart(2,'0')).join('')
const valid=v=>typeof v==='string'&&/^[a-f0-9]{32}$/.test(v)
let ephemeral='',disabled=false
export const privacySignal=()=>typeof navigator!=='undefined'&&(navigator.globalPrivacyControl===true||navigator.doNotTrack==='1')
export const metricsOn=()=>!disabled&&!privacySignal()&&read(offKey)!=='1'
function queued(){
 try{return Object.keys(localStorage).filter(k=>k.startsWith(pending))}catch{return []}
}
export function setMetrics(on){
 disabled=!on
 const saved=write(offKey,on?null:'1')
 if(!on){
  ephemeral=''
  write(idKey,null)
  for(const key of queued())write(key,null)
 }
 return saved
}
function player(){
 const current=read(idKey)
 if(valid(current))return current
 if(!ephemeral)ephemeral=nonce()
 write(idKey,ephemeral)
 return ephemeral
}
// Capture entry before the SPA removes its query parameters. Never attribute a
// later independent direct visit to the last tagged post.
const source=typeof window==='undefined'?'direct':channel(location.search,document.referrer)
const inflight=new Set()
async function post(key,event){
 if(inflight.has(key)||!metricsOn())return
 inflight.add(key)
 try{
  const response=await fetch('/mini/api/courses',{method:'POST',headers:{'Content-Type':'application/json'},
   body:JSON.stringify(event),keepalive:true,credentials:'omit',cache:'no-store',referrerPolicy:'origin'})
  if(response.ok||[400,403,404,413,415].includes(response.status))write(key,null)
 }catch{}finally{inflight.delete(key)}
}
function send(e){
 const key=pending+e.session+'.'+e.action
 write(key,JSON.stringify(e))
 void post(key,e)
}
function retry(){
 if(!metricsOn())return
 const keys=queued()
 for(const key of keys.slice(0,-24))write(key,null)
 for(const key of keys.slice(-24)){
  try{
   const e=JSON.parse(read(key))
   if(e.player!==read(idKey)||!valid(e.player)||!valid(e.session)||!Number.isInteger(e.started)||
      Date.now()/1000-e.started>21600||!['beat_start','beat_finish'].includes(e.action)||
      !/^[a-z0-9-]{1,24}$/.test(e.track)||![...Object.keys(aliases),'direct','other'].includes(e.source))throw Error()
   const {action,player,session,started,track,source}=e
   void post(key,{action,player,session,started,track,source})
  }catch{write(key,null)}
 }
}
if(typeof window!=='undefined'){
 retry()
 window.addEventListener('online',retry)
 window.addEventListener('pageshow',retry)
}
export function beginBeat(track){
 try{
  if(!metricsOn())return
  const e={session:nonce(),player:player(),source,track,started:Math.floor(Date.now()/1000)}
  send({...e,action:'beat_start'})
  let closed=false
  return ()=>{
   if(closed||!metricsOn()||e.player!==player())return
   closed=true
   send({...e,action:'beat_finish'})
  }
 }catch{} // Statistics must never block playback.
}
