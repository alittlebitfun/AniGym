import {t,pick} from './i18n.js'
import {movement} from './movements.js'
// Order regions by active seconds, discounting the warm-up.
export const names={serratus:'前锯肌',upper:'斜方肌与菱形肌',glutes:'臀肌',hip:'髋周肌群',quad:'股四头肌',shoulder:'三角肌',rear:'三角肌后束',ham:'大腿后侧',cuff:'肩袖',abs:'腹部核心',neck:'颈部',chest:'胸肌',side:'腹斜肌',spine:'脊柱周围肌群',calf:'小腿',lat:'背阔肌',biceps:'肱二头肌',triceps:'肱三头肌',jaw:'下颌与咬肌'}
// Original symmetric illustrations in a 150 x 308 coordinate space.
function figure(back,tone){
 const part=(id,d)=>`<path fill="${tone[id]||'#d9d8df'}" d="${d}"/>`
 const head=part('', 'M75 5C62 5 60 12 61 23L60 21Q56 19 61 31L63 32Q65 39 71 42Q75 44 79 42Q85 39 87 32L89 31Q94 19 90 21L89 23C90 12 88 5 75 5Z')
 const upper=back?
 part('upper','M75 44L67 42Q63 53 42 57L59 70Q66 85 75 94Z')+
 part('rear','M45 57Q27 58 25 84Q38 82 43 74L53 65Z')+
 part('cuff','M54 65L62 76L65 86Q48 86 42 77Z')+
 part('lat','M42 79Q51 87 65 88L70 95L65 119Q51 113 46 99Z')+
 part('spine','M75 95L70 93L65 123L75 139Z')+
 part('side','M51 111L64 120L72 139L51 132Z')+
 part('glutes','M51 134Q40 149 44 163Q53 174 73 166L75 141Q60 131 51 134Z'):
 part('jaw','M61 25Q70 25 70 40L65 36Z')+
 part('neck','M66 40L75 45L75 61Q66 59 59 54Q66 50 66 40Z')+
 part('upper','M60 51L45 57L65 58Z')+
 part('shoulder','M48 57Q27 55 25 82L38 78L48 67L56 59Z')+
 part('chest','M74 62Q56 52 41 76L46 86Q60 94 74 84Z')+
 part('side','M46 87L62 92L63 133L52 124L52 109Z')+
 part('serratus','M46 87L62 92V108L52 104Z')+
 part('abs','M64 91L75 87V102L64 101ZM64 103L75 104V117L64 115ZM64 117L75 119V146L65 133Z')+
 part('hip','M51 126L65 136L75 149L69 160L47 142Z')
 const arm=part(back?'triceps':'biceps','M25 84L39 79Q44 91 31 109L21 110Q21 93 25 84Z')+
 part('','M21 111L31 111Q32 127 18 151L10 148Q13 119 21 111ZM10 149L18 152L20 163Q19 167 16 161L13 175Q8 181 5 166L6 156Z')
 const leg=part(back?'ham':'quad',back?'M44 165Q52 173 72 168L70 189L65 214L56 210L49 216Q42 188 44 165Z':'M47 144Q39 170 49 211L57 217L66 211L69 175L65 162ZM55 152L71 162L71 186Z')+
 part('','M49 214L58 218L66 213L65 226L50 225Z')+
 part('calf',back?'M50 227Q41 242 51 258L57 250L60 260Q69 252 65 227Z':'M49 226Q45 237 51 261L55 279L59 279L57 229Z')+
 part('',back?'M65 228Q70 242 65 259L64 282L56 282L51 258L57 253L60 262Q66 251 65 228Z':'M59 228L65 228Q67 246 64 260L64 281L60 281Z')+
 part('','M55 283L64 283L66 298Q64 303 46 302Q41 301 48 294Z')
 const half=upper+arm+leg
 return `<figure><svg viewBox="0 0 150 308" aria-hidden="true" stroke="#fff" stroke-linejoin="round" stroke-width="1.15">${head}${half}<g transform="translate(150 0) scale(-1 1)">${half}</g></svg><figcaption>${back?t('背面'):t('正面')}</figcaption></figure>`
}
export function muscles(c){
 const score={}
 for(const s of c.steps)if(!s.rest){
  for(const region of movement(s.id).areas)score[region]=(score[region]||0)+s.sec*(s.warmup ? .25 : 1)
 }
 const ordered=Object.keys(score).sort((a,b)=>score[b]-score[a])
 const tone={},labels=[[],[]]
 for(const k of ordered){
  const main=score[k]>=score[ordered[0]]*.55
  tone[k]=main?'#fa603b':'#ffb58d'
  labels[main?0:1].push(names[k])
 }
 return `<div class="anatomy"><div class="figures">${figure(false,tone)}${figure(true,tone)}</div>
 <div class="muscleKey">${labels.map((list,i)=>list.length?`<div><b><i></i>${i?t('同时参与'):t('重点部位')}</b><p>${list.map(t).join(pick('、',', ','・'))}</p></div>`:'').join('')}</div></div>`
}
