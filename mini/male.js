// Alternative illustrations use the same chin, shoulder and hip anchors as the
// exercise rig. Coordinates are local to the head or to the upright torso.
import {knot} from './dragon.js'
const ink='#201d3c',skin='#ffdfc7'
const draw=(d,c,w=0,s=ink)=>`<path d="${d}" fill="${c}" stroke="${s}" stroke-width="${w}"/>`
const line=(d,c,w)=>draw(d,'none',w,c)
const dot=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`
const group=(a,s)=>'<g transform="'+a+'">'+s+'</g>'
const pair=fn=>[-1,1].map(i=>group('scale('+i+' 1)',fn(i))).join('')
// DeepSeek has an independent head silhouette, including the rimless lenses.
// The origin is the chin in every view. Keep all strokes in portrait units.
function glassesHead(p,t,profile){
 const id='dsHead'+p.artId
 const grad=(name,colors,x=1,y=0)=>'<linearGradient id="'+id+name+'" x2="'+x+'" y2="'+y+'">'+colors.map((c,i)=>'<stop offset="'+i/(colors.length-1)+'" stop-color="'+c+'"/>').join('')+'</linearGradient>'
 const defs='<defs>'+grad('face',['#b47359','#edbf9f','#ffddbf','#edbea1','#b4755a'])+
  grad('crop',['#42404b','#20202a','#12111b','#080912'],.32,.9)+
  grad('glass',['#8fbbde','#fff','#ccddef'],.15,1)+grad('lip',['#aa6558','#d58f79','#bd8068'],0,1)+'</defs>'
 const paint=k=>'url(#'+id+k+')'
 const face=paint('face'),black=paint('crop'),edge='#211922',shadow='#bf8068',warm='#d69778'
 const shape=(d,c=black,w=1.9)=>draw(d,c,w,edge)
 const light=d=>draw(d,'#ffdfc2')
 const glint=d=>line(d,'#55515e',1.35)
 const closed=(t+1.7)%4.61<.115||p.mood==='joy'
 const joy=p.mood==='joy',wow=p.mood==='wow',smile=joy||p.mood==='wink'
 const mirror=s=>group('translate(261 0) scale(-1 1)',s)
 const ear=shape('M65 158 C54 139 40 144 44 166 Q47 187 65 194 L73 190Z',face,1.5)+
  draw('M51 173 Q42 144 60 159 L63 178 L59 185 L53 173 Q59 161 51 173',shadow)+
  line('M50 169 Q46 151 57 157 L61 165 M53 174 Q53 163 60 168 L58 177 L63 183','#82473d',1.6)
 const ears=ear+mirror(ear)
 const nape=shape('M56 158 Q29 115 43 77 Q48 51 78 33 Q126 3 177 25 Q214 46 221 87 Q232 131 201 170 L193 200 L187 189 L181 204 L175 197 L165 212 L157 203 L145 215 L130 208 L118 215 L104 205 L91 210 L85 197 L77 201 L73 180Z')
 const lens=(d)=>'<g opacity=".14">'+draw(d,paint('glass'))+'</g>'+line(d,'#5e4942',.95)
 function frontEye(right){
  const blink=closed||right&&p.mood==='wink'
  const eye=draw('M73 147 Q91 132 115 145 L117 155 Q103 165 85 158Z','#ce8d75')+
   line('M81 146 Q96 137 112 147 M90 157 Q102 162 109 156','#9e5e4e',1.25)+
   (blink?line('M82 150 Q99 145 112 151',edge,2.9):
    group(wow?'translate(0 -74) scale(1 1.5)':'',draw('M80 149 Q96 140 113 151 Q97 157 80 149','#fff6ea')+
     group('translate('+((p.gaze||0)*(right?-1:1)*1.7)+' 0)',dot(99,148.4,5.5,'#291f21')+dot(99,149,3.8,'#543328')+dot(99,148,3,'#100f19')+dot(right?101:97,147,1.55,'white'))+
     draw('M77 146 Q87 145 96 143 Q106 143 114 151 Q99 143 83 150Z','#2b1a1a')+line('M89 152 Q100 156 107 153','#75443c',1.25)))
  const brow=group(wow?'translate(0 -8)':smile?'translate(1 -4)':'',
   draw('M74 137 L82 129 L88 127 Q102 129 118 136 L123 136 L120 142 Q101 137 85 135Z','#241c20')+
   line('M82 132 L89 130 L105 135 M107 134 L118 137','#56433b',1.7))
  const glasses=lens('M68 144 Q95 139 121 145 L116 163 Q113 170 86 169 Q74 168 71 161Z')+
   line('M56 145 L68 144 Q93 139 121 145 L118 157','#18151e',2.55)+
   line('M56 144 L67 143','#a5a2ab',1.7)+line('M71 146 L74 155 M72 158 L78 165','#fff8ee',1.5)+dot(69,144,1.75,'#41333a')
  const g=eye+brow+glasses
  return right?group('translate(0 -3) rotate(-4 162 146)',mirror(g)):g
 }
 function front(){
  const head=shape('M59 116 L70 211 Q69 226 80 236 L105 258 Q113 266 129 266 Q149 266 157 258 L187 232 Q197 224 197 209 L205 150 L199 82 Q124 31 70 73Z',face)+
   draw('M62 134 L69 184 L86 199 L93 223 L86 209 L86 227 L107 253 L77 231 L71 216Z M201 141 L194 184 L177 202 L174 225 L184 205 L180 229 L158 253 L193 224Z',warm)+
   draw('M67 162 L76 179 L92 195 L84 195 L72 187Z M199 164 L181 190 L167 199 L182 197 L195 184Z M101 251 Q132 269 160 249 Q131 276 101 251','#b87860')+
   draw('M63 139 Q79 107 97 110 L104 119 L114 103 L129 122 L137 110 L149 116 L168 83 L185 110 L199 137 L193 65 L88 66Z','#d79a7d')+
   light('M78 173 L98 169 L88 186Z M166 168 L187 167 L174 180Z M115 244 Q129 237 145 242 L127 248Z')
  const nose=draw('M124 147 L119 169 L111 186 Q111 194 122 194 L129 197 L144 190 L136 163 L140 184 L129 190 L119 186 L126 155Z','#ce896c')+
   light('M126 154 L120 182 L129 186 L132 178Z')+
   line('M114 180 Q109 189 116 191 M141 180 Q147 187 142 190 M128 133 L131 142 L134 137','#855044',1.5)+
   draw('M115 190 Q120 185 124 192Z M133 191 Q138 185 142 189Z','#59332b')+
   line('M121 145 L125 144 L137 144 L140 143 M138 144 L141 155',edge,2.45)
  const lips=joy?shape('M104 212 Q130 217 155 209 Q133 245 104 212Z','#793739')+light('M107 213 L151 212 L146 218 L114 219Z'):
   wow?draw('M121 218 A9 11 0 1 0 139 218 A9 11 0 1 0 121 218','#753834',1.4):
   draw('M104 218 Q112 213 123 208 L130 210 L136 208 Q145 211 156 217 L146 219 Q131 237 113 221Z',paint('lip'))+
   line(smile?'M103 213 Q124 223 155 211':'M105 218 L124 216 L130 217 L137 216 L155 217','#672e2e',2)+line('M123 222 L137 222','#f9b49e',1.7)
  const crop=shape('M51 149 Q36 132 40 103 L35 116 Q30 78 55 56 L43 62 Q65 35 95 25 Q134 2 164 24 L176 39 L180 33 L179 41 Q204 32 224 65 L212 57 Q234 82 227 112 L225 103 Q223 130 215 139 L207 142 L202 168 L200 145 L191 123 L191 130 Q184 112 171 99 L168 80 Q159 88 150 112 L151 95 L140 114 L141 100 L132 114 L130 95 L125 111 L121 101 L116 116 L110 99 L103 115 L104 99 L92 116 L95 104 L78 120 L83 104 Q66 120 63 145 L63 170 L57 148Z')+
   draw('M42 109 Q70 24 153 24 Q91 34 68 76 L83 63 L64 98 L68 77Z M75 104 Q106 47 155 40 L128 53 L140 50 L109 70 L121 57Z M178 48 Q219 49 221 95 L209 72 L210 87 Q198 57 178 48','#33313f')+
   draw('M65 129 Q76 74 142 43 Q85 80 65 129 M90 110 Q113 68 160 55 Q115 75 90 110 M152 98 L165 63 L165 83Z M177 56 Q200 70 200 120 L189 98 L192 93Z','#0c0c12')+
   glint('M43 99 Q57 54 101 35 M62 85 Q91 38 143 31 M94 76 Q126 43 163 42 M119 81 Q133 64 149 59 M179 47 Q204 42 220 70 M190 59 Q201 66 205 83')+
   line('M37 104 Q32 75 56 55 M91 28 Q155 -3 174 40 M172 46 Q185 25 195 44 M183 41 Q212 31 226 75 M112 108 Q117 88 136 76 M128 111 L137 90 M82 116 Q99 86 115 78','#111019',1.6)
  return nape+ears+head+crop+frontEye(false)+frontEye(true)+nose+lips+draw('M118 231 Q129 234 141 230 Q131 240 118 231',shadow)
 }
 function side(){
  const head=shape('M89 100 L163 40 L220 73 L227 119 Q232 133 226 143 L231 159 L247 182 Q250 188 232 193 L228 204 L233 211 L229 217 L231 223 Q230 228 225 231 Q220 234 224 248 Q228 261 213 263 L195 262 L136 228 Q130 225 127 203 L113 187 L89 176Z',face)+
   draw('M127 166 L147 181 L146 194 L172 204 L170 235 L196 260 L137 226 L130 209Z M203 159 L218 174 L197 177 L177 195Z M223 191 L246 187 L232 193 L228 201Z',warm)+
   draw('M133 207 L142 223 L192 257 L137 228Z M228 226 L213 228 L224 234Z M227 141 L206 141 L185 151 L189 156 L217 157Z',shadow)+
   light('M193 176 L218 168 L191 163Z M227 158 L243 183 L236 182Z M214 243 L219 247 L210 248Z')+
   draw('M182 133 Q195 123 222 124 L230 134 L224 136 L211 131Z','#201d22')+
   (closed?line('M194 149 Q210 145 219 149',edge,2.5):
    draw('M193 146 Q205 141 218 145 L217 152 Q208 154 193 146','#fff5ea')+
    group('translate(214 148) scale(.69 1)',dot(0,0,5.8,edge)+dot(1,-1,1.6,'white'))+
    line('M191 147 Q204 140 220 145 M208 153 L217 152',edge,2.2))+
   line('M221 187 Q227 185 231 189 M232 193 L226 192','#724133',2)+
   draw('M202 215 L228 204 L233 211 L228 217 L231 223 L221 225Z',paint('lip'))+
   line(smile?'M201 210 Q216 220 229 216':'M201 215 L215 214 L229 217','#713537',2.1)
  const hair=shape('M45 184 Q15 134 26 92 L21 101 Q26 58 58 41 L49 42 Q89 6 129 17 Q159 7 185 35 Q214 34 232 62 L227 59 Q242 83 233 111 L230 97 L222 117 L219 99 L214 108 L209 88 L193 110 L197 93 L181 113 L185 99 L163 117 L166 109 L152 138 L148 167 L140 168 L126 149 L106 153 L96 184 L92 196 L87 192 L83 209 L80 204 L83 219 L74 212 L72 218 L57 204 L53 203Z')+
   draw('M32 108 Q55 27 144 23 L94 44 L111 41 L70 63 L80 49Z M97 84 Q143 42 176 43 L145 55 L154 54Z M198 47 Q225 58 229 86 L216 70 L221 82Z','#373441')+
   glint('M31 93 Q51 34 122 26 M52 79 Q84 40 142 33 M106 76 Q136 49 168 47 M129 91 Q161 62 181 60 M53 146 Q46 126 57 99 M215 56 Q231 72 231 87')+
   line('M163 114 L183 89 M87 48 Q129 -10 181 35 M47 59 Q73 12 131 16 M153 89 Q175 55 203 52','#12121a',1.5)
  const frame=lens('M192 142 L235 138 L237 141 L230 163 L221 165 L199 162Z')+
   line('M108 147 L122 143 L194 141 L237 138 L234 151','#15141c',3.2)+
   line('M119 142 L187 140','#8b8a8f',1.2)+line('M197 144 L201 155 M232 141 L229 150','#fff9ee',1.6)
  const behindEar=draw('M92 181 L94 215 L142 223 L155 167Z','#efbb99')
  return behindEar+head+hair+frame+group('translate(50 -8) scale(1.27 1.06)',ear)
 }
 function back(){
  return ears+shape('M54 147 C29 101 42 44 96 24 Q121 8 153 18 Q189 22 207 54 L215 58 Q235 99 209 145 L199 157 L193 179 L180 194 L173 220 L168 215 L165 223 Q129 216 94 223 L90 214 L86 220 L79 194 L69 182 L62 156Z')+
   draw('M51 106 Q54 52 117 30 L85 50 L102 46 L78 64 L77 55Z M127 33 Q178 25 206 81 L186 58 L192 73 L168 50 L176 51Z M92 203 L98 171 L108 204 L109 192 L128 214 L151 184 L152 202 L166 187 L166 214 L93 218Z','#31303b')+
   glint('M57 88 Q79 32 137 26 M93 67 Q119 37 149 34 M136 45 Q177 47 195 90 M175 42 Q204 58 206 105 M80 109 L75 141 M181 109 L188 138')+
   line('M60 69 Q78 8 140 16 M158 29 Q190 19 206 59 M64 151 L55 146 M197 152 L206 146','#16151b',2.35)
 }
 const view=p.back?'back':profile?'side':'front'
 const portrait=p.back?back():profile?side():front()
 return '<g data-portrait="deepseek-'+view+'">'+defs+group('scale(.38) translate('+(profile?-136:-130)+' -266)',portrait)+'</g>'
}


// A small bevel and a reflected edge keep the enamel visible at card size.
function hairPin(p,profile){
 const name=p.accessory
 if(!name||name==='crown'&&p.mood==='wow')return ''
 const gold='#ffd35b',rim='#713c38',ivory='#fff7c4'
 const gem=(x,y,r,c)=>dot(x,y,r+.48,rim)+dot(x,y,r,c)+dot(x-.28*r,y-.38*r,.36*r,ivory)
 if(name==='crown')return group('translate(0 -93) rotate(-5)',
   draw('M-16 3 L-20 -13 L-9 -7 L0 -20 L9 -7 L20 -13 L16 3 Q0 0 -16 3Z',gold,1,rim)+
   draw('M-18 -11 L-10 -5 L-14 -2Z M0 -17 L0 -4 L-8 -6Z M18 -11 L15 -4 L10 -6Z',ivory)+
   draw('M-16 -1 Q0 -4 16 -1 L16 3 Q0 1 -16 3Z','#ec9844',.65,rim)+
   line('M-15 0 Q0 -3 15 0',ivory,.86)+gem(0,-6,2.75,'#e95a67')+
   gem(0,-20,1.7,gold)+pair(()=>gem(20,-13,1.55,gold)+gem(11,-4,1.2,'#34cdbc')))
 if(name!=='star'&&name!=='flower')return ''
 const jewel=name==='star'?
   draw('M0 -11 L3.2 -3.6 L11 -3 L5 2 L6.6 9 L0 5.3 L-7 9 L-5 1.7 L-11 -3 L-3.2 -3.6Z',gold,1,rim)+
   draw('M0 -10 L0 0 L-3 -3Z M-10 -2.6 L0 0 L-4.8 1Z M0 0 L5.8 7.6 L0 4.9Z',ivory)+
   draw('M0 0 L10 -2.6 L4.5 1.5 L5.8 7.6Z M-6.1 8 L0 0 L0 4.9Z','#eb8c2c')+gem(0,0,1.35,ivory):
   Array.from({length:5},(_,j)=>group('rotate('+j*72+')',
    draw('M0 0 C-9 -6 -4 -13 0 -10 C4 -13 9 -6 0 0Z','#ff90ae',.75,'#8c385e')+
    draw('M0 0 Q-4 -3 -3 -7 L0 -4 L2 -6 Q3 -3 0 0','#ec5079')+
    line('M-3 -7 Q-3 -10 -1 -9','#ffecf1',1.15))).join('')+gem(0,0,2.7,gold)
 const pos=p.back?'translate(32 -68) rotate(14)':profile?'translate(-23 -68) rotate(-12)':'translate(-32 -68) rotate(-15)'
 return group(pos,draw('M-1 0 Q-13 5 -14 -6 Q-5 -7 -1 0 M0 -1 Q-4 -9 5 -15 Q10 -6 0 -1','#46c6c0',.85,'#202545')+
   line('M-12 -4 L-7 -2 M4 -12 L2 -8','#b0fff1',1)+jewel)
}

// Portrait coordinates follow the two head studies in coach-male-v2.png.
// These paths are original vector layers. The rig attaches at the chin.
export function maleHead(p,t,profile){
 const pin=hairPin(p,profile)
 if(p.gear.hair===true)return glassesHead(p,t,profile)+pin
 const ice=p.gear.hair==='gpt'
 const [light,mid,dark,shade,accent,glint]=ice?
  ['#ffffff','#e9e2fa','#b1a0d5','#7765a2','#9776de','#fffcff']:
  ['#ad87db','#504576','#2a2646','#121125','#27afb8','#86f7eb']
 const id='boy'+p.artId
 const paint=k=>'url(#'+id+k+')'
 const gradient=(name,stops,x2=0)=>'<linearGradient id="'+id+name+'" x2="'+x2+'" y2="1">'+stops.map(([at,c])=>'<stop offset="'+at+'" stop-color="'+c+'"/>').join('')+'</linearGradient>'
 const defs='<defs>'+gradient('hair',[[0,mid],[.27,dark],[.48,mid],[.85,dark],[1,shade]],.24)+
  gradient('lock',[[0,shade],[.38,mid],[.7,dark],[1,shade]],.28)+
  gradient('light',[[0,mid],[.51,light],[1,mid]],.3)+
  gradient('streak',[[0,accent],[.45,glint],[.81,accent],[1,mid]],.14)+
  gradient('face',[[0,'#e5a080'],[.4,'#ffcca8'],[.68,'#ffdbbb'],[1,'#f9bf9a']],.19)+
  gradient('eye',[[0,ink],[.3,ice?'#4f326f':'#123545'],[.62,accent],[1,glint]])+'</defs>'
 const hair=paint('hair'),lock=paint('lock'),shine=paint('light')
 const joy=p.mood==='joy',stern=p.mood==='focus'||p.mood==='effort',wow=p.mood==='wow'
 const stroke=(d,c=hair,w=2.1)=>draw(d,c,w,ink)
 const ear=stroke('M1080 204 Q1060 174 1056 212 C1053 234 1069 243 1077 256 Q1083 261 1094 256 L1091 215Z',paint('face'))+
  draw('M1066 227 Q1057 201 1067 199 Q1079 204 1080 222 Q1072 214 1071 224 L1082 241 Q1068 239 1066 227','#bd7056')+
  line('M1061 221 Q1062 195 1073 211 M1069 225 Q1073 218 1078 228 L1084 242','#803f37',1.6)
 // The sclera and the iris share one aperture. Only the lids move during
 // a blink, never the pupil or its reflections. Mirror gaze in world space.
 const phase=(t+1.7)%4.61
 const blink=Math.min(1,Math.max(0,(Math.abs(phase-.125)-.023)/.088))
 const gaze=Math.max(-1,Math.min(1,p.gaze||0))
 const smile=p.mood==='smile'||p.mood==='wink'
 function eye(i){
  const side=i===0
  const open=joy||p.mood==='wink'&&i!==-1?0:blink*blink*(3-2*blink)
  const height=wow?1.38:p.mood==='tired'?.63:stern?.85:1
  const lid=(base,delta)=>Math.round((base-delta*open*height)*100)/100
  const clip=id+'-lid-'+(side?'side':i<0?'l':'r')
  const raised=wow?-6:smile?-2:stern?3:0
  const brow=group('translate(0 '+raised+')',side?
   draw('M1247 638 Q1262 634 1279 639 L1303 650 L1308 661 Q1272 644 1247 638','#271d2b',1.05)+
   line('M1265 639 Q1283 643 1295 650','#503a46',1.45):
   draw(stern?'M1090 175 Q1105 165 1116 166 L1157 181 L1162 190 Q1134 179 1110 174 L1091 178Z':
    'M1089 178 Q1101 168 1112 167 L1153 176 L1161 186 Q1138 178 1111 174Z','#251d29',1.2)+
   draw('M1094 175 Q1109 167 1116 170 L1139 176 L1110 172Z','#584152')+
   line('M1143 177 L1153 180 M1149 180 L1156 183','#493845',1))
  const fold=side?line('M1257 651 Q1277 651 1298 663','#bd785a',1.25):
   draw('M1096 186 Q1126 177 1149 194 Q1127 181 1096 186','#ab5d48')+
   draw('M1112 206 Q1125 210 1138 205 Q1124 212 1112 206','#f1af8d')
  if(open<.025)return brow+fold+(side?
   draw('M1258 658 Q1274 666 1293 670 Q1272 672 1258 658','#281822'):
   draw(joy||p.mood==='wink'?'M1094 202 Q1120 178 1150 201 Q1122 188 1094 202':'M1095 192 Q1121 206 1150 200 Q1115 213 1095 192','#221623'))
  const [a,b]=side?[lid(668,11),lid(675,13)]:[lid(207,22),lid(206,17)]
  const upper=side?`M1257 658 C1266 ${a} 1281 ${b} 1293 669`:`M1101 193 C1113 ${a} 1136 ${b} 1149 200`
  const lower=side?'C1281 675 1266 668 1257 658':'C1136 206 1113 207 1101 193'
  const aperture=upper+' '+lower+'Z'
  const iris=group('translate('+(side?1283+gaze*2:1127-i*gaze*3.6)+' '+(side?666:196)+') scale('+(side?.56:1)+' 1)',
    dot(0,0,11,'#16182c')+dot(0,0,9.5,paint('eye'))+
    draw('M-8 2 Q-3 7 1 6 L-1 4 Q4 6 9 1 Q5 11 -2 9 Q-6 8 -8 2',glint)+
    line('M-7 3 L-5 4 M-4 6 L-3 4 M2 7 L2 5 M6 4 L7 2',accent,1.15)+
    dot(0,-.9,4.9,'#13132a')+dot(i===1?4:-4,-3.2,2.45,'#fff')+
    dot(i===1?-5:5,3.5,1.36,'#fff')+dot(0,4.9,.8,glint))
  const lash=side?
    draw(upper+` L1298 671 Q1295 ${b-2} 1288 ${b-2} Q1267 ${a-5} 1249 653Z`,'#271824'):
    draw(upper+` C1138 ${b-5} 1117 ${a-5} 1104 189 L1092 188 L1109 200Z`,'#211525')
  return brow+fold+'<defs><clipPath id="'+clip+'"><path d="'+aperture+'"/></clipPath></defs>'+
   '<g clip-path="url(#'+clip+')" data-eye="iris">'+draw(aperture,'#fffdfa')+iris+
   '<g opacity=".24">'+line(upper,'#302744',7)+'</g></g>'+
   line((side?'M1293 669 ':'M1149 200 ')+lower,'#743f39',1.26)+lash+
   (side?'':draw('M1095 190 L1090 185 L1103 191Z','#271824'))
 }
 const cheek=stroke('M1083 137 Q1080 186 1094 259 Q1098 285 1107 292 L1157 336 Q1165 342 1188 338 Q1194 337 1203 328 L1243 286 Q1252 266 1266 184 L1253 108 L1114 80Z',paint('face'))+
   draw('M1090 212 L1106 223 L1105 196 L1113 145 Q1115 164 1138 203 L1137 184 Q1155 211 1195 221 Q1158 182 1185 116 L1212 127 L1217 119 Q1245 120 1245 190 L1253 156 L1262 199 L1264 120 L1120 75 L1084 164Z','#e2a080')+
   draw('M1092 226 L1104 268 Q1110 287 1156 332 L1104 287Z M1244 278 L1259 209 L1250 271 L1241 287 L1200 330Z','#edaf89')
 const mouth=joy?stroke('M1139 274 Q1175 282 1208 272 Q1208 292 1179 302 Q1151 299 1139 274','#983b45')+draw('M1144 276 Q1174 283 1202 275 L1199 282 Q1172 290 1147 283Z','#fff'):
  wow?draw('M1165 281 A10 13 0 1 0 1185 281 A10 13 0 1 0 1165 281','#903f44',2):
  line(stern?'M1149 281 Q1175 275 1202 281':smile?'M1141 273 Q1174 287 1208 271':'M1141 277 C1146 283 1166 278 1173 280 Q1204 280 1208 275','#622f30',2.45)+draw('M1163 291 Q1172 300 1187 291Z','#d99674')
 const front=ear+group('translate(2348 0) scale(-1 1)',ear)+cheek+eye(-1)+group('translate(2348 0) scale(-1 1)',eye(1))+
   draw('M1169 211 Q1165 234 1158 245 L1171 262 L1168 245Z','#dd9976')+line('M1165 255 L1170 260 M1179 255 L1183 255','#904d44',2)+draw('M1171 226 L1175 245 L1172 246Z','#ffead1')+
   draw('M1164 265 Q1170 267 1175 265 Q1170 269 1164 265 M1107 217 L1115 218 L1122 217 L1112 219Z M1224 217 L1236 215 L1233 217Z','#f7bb92')+
   dot(1173,246,1.65,'white')+mouth+(wow||joy?'':line('M1166 284 Q1173 285 1183 283','#fff0d7',1.5))
 const mane=stroke('M1095 298 Q1092 271 1082 257 Q1081 271 1076 278 Q1083 253 1052 231 L1042 202 Q1030 225 1038 243 Q1017 221 1034 183 Q1013 188 994 207 Q1008 174 1038 151 Q1011 167 985 163 Q1012 154 1016 141 L1040 83 Q1066 43 1111 20 Q1154 4 1194 14 Q1239 -2 1241 45 Q1288 42 1303 92 L1314 158 L1298 157 Q1311 173 1301 193 L1289 183 Q1300 199 1291 222 L1280 218 Q1260 249 1256 281 L1253 265 L1244 292 L1222 226 L1106 215Z',lock)
 const swept=stroke('M1209 116 C1204 39 1151 28 1122 51 C1085 72 1057 113 1000 86 Q1021 124 1086 96 C1050 136 1023 144 988 123 Q1011 159 1063 140 Q1038 182 1054 221 Q1051 191 1074 176 L1081 150 Q1067 210 1107 236 Q1081 193 1116 141 L1111 180 Q1130 132 1150 124 Q1178 107 1209 116Z')+
  draw('M1004 92 Q1041 111 1088 71 L1077 91 L1105 76 Q1070 116 1004 92 M999 136 Q1031 143 1062 118 L1054 135 L1077 121 Q1049 153 999 136 M1078 136 L1090 107 L1087 132 L1103 107 L1090 144Z',shine)+
  stroke('M1211 118 Q1211 51 1244 56 Q1276 67 1287 103 Q1302 139 1332 113 Q1328 143 1291 133 Q1316 160 1335 157 Q1311 169 1288 155 L1301 194 L1273 168 L1253 225 Q1266 162 1234 128 L1244 177 Q1232 133 1211 118Z',lock)+
  stroke('M1211 117 Q1225 55 1254 88 C1266 112 1247 160 1238 193 Q1254 104 1211 117Z')+
  draw('M1239 58 Q1267 62 1281 86 L1260 77 L1272 94 L1250 82 L1255 91 L1236 80 Q1253 77 1239 58 M1257 104 Q1279 107 1293 125 L1278 119 L1281 126Z',shine)+
  stroke('M1211 116 Q1210 9 1149 15 C1099 15 1079 69 1027 46 Q1049 78 1103 55 C1073 88 1082 125 1041 148 Q1103 143 1142 89 Q1114 135 1146 186 Q1136 147 1165 88 L1171 115 L1174 95Z',lock)+
  draw('M1035 52 Q1070 62 1114 32 L1103 48 L1133 36 L1104 62 L1118 56 L1091 91 L1098 64 Q1057 73 1035 52 M1080 129 L1106 88 L1099 115 L1128 87 L1118 107Z',shine)+
  stroke('M1213 116 Q1209 17 1155 56 C1116 86 1135 185 1192 215 Q1151 164 1187 78 Q1205 87 1213 116Z')+
  draw('M1188 51 C1149 69 1122 131 1177 200 Q1141 115 1188 51Z',paint('streak'))+
  line('M1147 140 Q1141 97 1177 60 M1059 60 Q1090 55 1105 42',glint,1.7)+
  draw('M1211 111 Q1207 36 1167 26 Q1111 0 1070 44 Q1100 -9 1173 16 Q1204 6 1227 42 Q1224 3 1183 6 Q1257 -5 1235 72Z',lock,1.5)+
  line('M1173 16 Q1210 10 1226 41 M1240 49 Q1261 26 1277 58 M1034 101 Q1048 77 1061 72',mid,1.6)
 const sideBase=stroke('M1066 805 Q1061 773 1032 742 Q1030 769 1042 781 Q1016 747 1011 694 Q1007 703 989 716 Q1004 692 1002 666 Q980 670 968 655 Q1001 655 1009 616 Q998 611 986 604 Q1034 606 1047 546 Q1088 470 1171 487 Q1246 464 1314 511 Q1360 520 1358 605 L1331 578 L1279 631 L1174 704 Q1136 754 1140 784 L1123 753 Q1100 763 1106 796 L1097 779 Q1087 788 1084 814 L1077 779Z',lock)
 const sideFace=stroke('M1130 640 L1234 553 L1314 582 Q1309 621 1316 651 Q1318 661 1313 675 L1343 715 Q1343 721 1322 730 Q1317 733 1321 748 L1315 755 L1318 761 Q1318 770 1309 775 Q1303 777 1305 802 Q1305 823 1283 817 L1187 774 Q1174 769 1166 730 L1147 717 L1129 695Z',paint('face'))+
  draw('M1167 729 L1180 748 L1174 748 L1184 771 Q1173 763 1167 729 M1168 664 L1199 706 L1204 655 L1229 684 L1248 639 L1260 675 L1264 641 L1314 667 L1309 591 L1250 562Z','#e5a080')+
  stroke('M1177 679 Q1144 627 1124 658 Q1106 684 1146 725 Q1156 733 1169 728',paint('face'))+
  draw('M1127 670 Q1140 644 1158 675 Q1132 664 1138 685 Q1143 676 1159 681 L1154 692 L1163 707 Q1133 702 1127 670','#c47b5b')+
  line('M1131 665 Q1142 652 1158 673 M1141 696 Q1146 682 1159 683 L1153 693 L1163 709','#834737',1.9)+
  draw('M1313 725 L1334 723 L1321 730 L1316 736Z M1297 768 L1315 767 L1307 773Z','#d98c6c')+
  line('M1316 729 L1323 726 M1320 691 L1335 709','#ae6148',1.5)+
  eye(0)+
  line(joy?'M1274 744 Q1291 761 1318 748':'M1277 749 Q1280 753 1294 753 L1315 755','#71372f',2.75)
 const sideHair=stroke('M1079 757 Q1041 702 1125 639 Q1152 616 1179 705 L1187 662 L1207 650 Q1205 688 1228 706 Q1213 671 1240 623 Q1235 650 1254 672 Q1241 631 1293 570 Q1300 605 1309 635 Q1314 614 1327 582 Q1341 641 1300 690 Q1381 654 1332 546 Q1308 462 1171 491 Q1105 463 1051 516 Q1117 469 1145 510 C1060 547 1039 589 981 546 Q995 580 1042 574 Q1033 611 983 611 Q1010 643 1071 601 Q1045 639 1003 650 Q1021 657 1040 650 Q1013 676 1023 713 L1034 688 Q1038 736 1056 758 L1056 719Z')+
  stroke('M1330 541 C1328 512 1262 544 1191 570 Q1116 597 1082 573 C1136 641 1242 578 1278 557 Q1218 632 1155 656 Q1254 650 1296 580 Q1288 643 1314 674 Q1302 616 1330 541Z',lock)+
  draw('M1328 539 C1310 536 1269 591 1312 656 Q1296 608 1328 539Z',paint('streak'))+
  draw('M1019 563 Q1053 563 1123 518 L1114 531 L1175 508 L1146 529 L1186 524 L1131 547 L1142 537 L1104 551 L1112 540 Q1042 582 1019 563 M1112 590 Q1180 601 1241 554 L1227 570 L1276 548 Q1219 598 1186 596 L1196 586 Q1146 605 1112 590 M1013 616 L1063 587 L1056 600 L1092 577 Q1064 617 1013 616 M1102 639 L1165 612 L1156 621 L1173 617 Q1154 632 1102 639',shine)+
  line('M1191 531 Q1278 473 1332 522 M1049 701 Q1053 654 1103 617 M1092 547 Q1046 627 1009 620 M1118 510 Q1164 449 1222 487 M1316 525 Q1359 551 1365 593',dark,1.7)+
  line('M1300 591 Q1303 562 1323 542',glint,2)
 // Tapered reflections follow the sweep of the individual locks.
 const frontSilk=draw('M1024 158 Q1064 140 1078 113 Q1065 151 1024 166 M1064 195 Q1060 177 1080 149 Q1067 174 1064 195 M1085 173 Q1084 146 1110 127 Q1091 149 1085 173 M1165 109 Q1179 89 1185 82 L1175 112 L1182 105 L1174 115Z M1208 104 Q1209 62 1187 38 Q1213 50 1208 104 M1263 131 Q1284 149 1293 149 L1281 151 L1305 173 Q1287 168 1272 152 L1280 183Z',shade)+
  draw('M1055 59 Q1090 63 1125 31 L1115 45 L1148 32 Q1104 58 1055 59 M1105 73 Q1131 47 1163 43 Q1135 49 1105 73 M1120 122 Q1101 146 1101 165 L1098 151 L1096 164 Q1093 143 1120 122 M1158 145 Q1149 104 1182 59 Q1165 73 1157 98 L1161 89Z M1259 84 Q1275 94 1287 111 L1275 102 L1282 115Z',shine)+
  draw('M1167 177 Q1151 109 1187 69 Q1157 107 1167 177 M1252 94 Q1262 119 1245 158 Q1257 119 1252 94',ice?light:'#9989c3')+
  draw('M1154 143 Q1145 90 1183 56 Q1152 92 1154 143',glint)+
  draw('M1027 175 Q1063 161 1076 126 Q1056 153 1027 175 M1093 112 Q1127 89 1148 65 Q1132 95 1093 112 M1191 32 Q1168 11 1132 16 Q1160 5 1191 32 M1223 96 Q1253 60 1275 99 Q1252 66 1223 96',dark)+
  line('M1033 177 Q1059 150 1071 146 M1045 197 Q1048 161 1075 140 M1077 106 Q1105 94 1120 74 M1093 141 Q1118 106 1140 87 M1114 144 Q1126 111 1142 93 M1169 115 Q1169 76 1198 98 M1266 126 Q1294 148 1320 135',shade,1.65)+
  line('M1020 136 Q1042 144 1083 116 M1062 94 Q1094 84 1116 57 M1128 28 Q1153 12 1181 24 M1249 61 Q1269 67 1280 85 M1279 121 Q1302 136 1320 124',light,1.25)+
  draw('M1077 121 Q1056 161 1011 149 Q1050 156 1077 121 M1153 96 Q1123 160 1189 212 Q1120 172 1153 96 M1232 67 C1277 85 1259 151 1246 173 Q1263 112 1232 67 M1295 159 Q1318 174 1316 196 Q1312 177 1295 159',shade)
 const sideSilk=draw('M1024 657 Q1079 612 1109 586 Q1079 635 1024 657 M1041 707 Q1045 665 1089 632 L1067 657 L1080 651 Q1051 676 1041 707 M1199 631 Q1261 595 1281 565 Q1266 611 1199 631 M1268 579 L1256 626 L1279 586 Q1276 626 1298 651 Q1285 615 1302 561Z',shade)+
  draw('M1038 554 Q1069 537 1078 522 L1074 536 L1114 510 L1087 537Z M1060 593 Q1121 578 1144 549 Q1118 591 1060 593 M1137 561 Q1196 489 1264 529 L1235 524 L1250 535 L1217 528 L1225 537 Q1189 524 1137 561 M1074 675 Q1096 645 1146 624 L1117 643 L1126 642Z M1218 618 Q1252 601 1269 581 L1258 600 L1267 593Z',shine)+
  draw('M1307 635 Q1282 580 1328 543 Q1294 580 1307 635',glint)+
  line('M1040 648 Q1085 621 1099 608 M1034 680 Q1050 651 1072 639 M1074 614 Q1108 590 1132 586 M1121 565 Q1152 577 1187 567 M1122 545 Q1176 504 1218 521 M1194 619 Q1229 607 1259 578 M1160 642 Q1211 612 1218 598',shade,1.7)+
  line('M1038 560 Q1084 537 1091 521 M1088 582 Q1126 575 1140 558 M1157 530 Q1186 514 1205 517 M1206 580 Q1246 570 1270 550 M1055 653 L1083 630',light,1.2)+
  draw('M1024 622 Q1087 624 1139 566 Q1101 619 1024 622 M1108 571 Q1162 626 1231 577 Q1171 616 1108 571 M1170 643 Q1206 644 1251 609 Q1217 641 1170 643 M1336 558 Q1367 592 1343 657 Q1363 593 1336 558 M1034 642 Q993 687 1025 736 Q1002 686 1034 642',dark)
 const rear=stroke('M1028 154 C1029 36 1092 15 1161 12 Q1293 2 1312 149 Q1310 204 1280 245 L1270 228 Q1259 267 1240 292 L1240 269 Q1227 287 1204 310 L1209 287 Q1177 321 1132 301 L1122 315 L1101 276 L1090 293 L1082 244 L1064 260Z')+
  stroke('M1159 24 Q1074 89 1029 61 Q1049 82 1080 80 Q1058 129 994 107 Q1010 147 1085 131 Q1037 186 1001 178 Q1068 212 1129 138 Q1101 151 1078 149 Q1138 123 1174 71 Q1169 104 1147 116 Q1197 107 1210 66Z',lock)+
  draw('M1039 67 Q1086 80 1147 28 L1126 53 L1142 46 Q1088 88 1039 67 M1001 114 Q1050 134 1095 82 L1081 107 L1101 98 Q1059 138 1001 114 M1022 181 Q1061 171 1074 157 L1069 169 L1091 156 Q1062 186 1022 181',shine)+
  stroke('M1188 24 Q1245 3 1296 77 Q1315 104 1330 88 Q1328 122 1294 111 Q1331 147 1346 138 Q1320 168 1284 139 Q1312 212 1273 237 Q1290 173 1249 131 Q1252 156 1245 171 Q1243 138 1216 112 Q1228 150 1212 183 Q1222 119 1178 78 Q1154 69 1141 79 Q1167 64 1188 24Z')+
  draw('M1190 23 Q1257 18 1288 76 L1260 52 L1271 76 L1243 51 L1244 60Z M1263 86 Q1292 114 1315 113 L1300 117 L1321 138 Q1288 132 1263 86 M1268 146 Q1294 183 1284 204 L1283 177Z',shine)+
  stroke('M1165 42 C1131 100 1210 130 1157 203 Q1161 182 1150 167 Q1085 222 1122 307 Q1090 284 1096 226 Q1070 255 1084 278 Q1052 237 1094 177 Q1147 129 1138 97 Q1136 61 1165 42Z',lock)+
  draw('M1155 63 Q1133 104 1151 135 L1151 121 L1162 145 L1158 129 L1166 137 Q1152 102 1155 63 M1100 182 L1079 233 L1099 206 L1097 197 L1117 168Z',shine)+
  draw('M1149 199 Q1131 240 1148 291 L1136 272 Q1135 294 1140 302 Q1114 261 1149 199 M1179 181 Q1167 267 1199 296 Q1156 274 1179 181 M1245 201 Q1248 261 1206 290 Q1258 260 1245 201 M1290 134 Q1318 167 1322 214 Q1332 167 1290 134',shade)+
  line('M1070 134 Q1117 110 1137 71 M1078 236 Q1083 192 1117 167 M1135 246 Q1132 213 1145 197 M1174 171 Q1160 212 1162 246 M1197 295 Q1235 254 1221 201 M1250 244 Q1264 187 1238 150 M1190 77 Q1236 86 1263 135',shade,1.65)+
  line('M1064 69 Q1104 60 1127 40 M1058 114 L1085 96 M1198 31 Q1228 32 1254 55 M1263 91 Q1289 113 1299 116',light,1.3)
 const portrait=profile?group('scale(.274) translate(-1176 -818)',sideBase+sideFace+sideHair+sideSilk):group('scale(.272) translate(-1174 -340)',mane+(p.back?rear:front+swept+frontSilk))
 const horns=ice?pair(()=>stroke('M23 -76 Q39 -81 34 -108 Q54 -89 39 -63Z',hair,1.05)+line('M29 -81 L43 -76 M34 -88 L44 -85 M36 -95 L42 -93',shade,1.4)):''
 const mark=ice?group('translate(-33 -61) scale(1.22)',knot('#463860')):''

 return defs+portrait+horns+mark+pin
}

// Follow each shoulder independently. The sleeve caps are projected into
// torso space so a shrug also lifts the cloth between the collar and the arm.
function jacketOutline(p,hem){
 const opening=p.back?'Q0 -131 13 -134':p.gear.top===true?'L0 -117 L13 -134':p.gear.top?'H13':'Q0 -119 13 -134'
 const [x,y]=p.hip, dx=p.neck[0]-x, dy=p.neck[1]-y, d=Math.hypot(dx,dy)
 const [left,right]=p.sh.map(([a,b],i)=>{
  const height=-128*((a-x)*dx+(b-y)*dy)/(d*d)
  const reach=Math.hypot(p.el[i][0]-a,p.el[i][1]-b)
  const radius=Math.min(14,Math.max(10.5,reach/6))
  const sx=((b-y)*dx-(a-x)*dy)/d
  return [Math.round(sx*10)/10,Math.round((height-radius*128/d)*10)/10]
 })
 const [lx,ly]=left,[rx,ry]=right
 return `M${lx} ${ly} C${lx+9} ${ly} -19 -132 -13 -134 ${opening} C19 -132 ${rx-9} ${ry} ${rx} ${ry} Q${rx+8} ${ry+8} 38 -84 ${hem} Q${lx-8} ${ly+8} ${lx} ${ly}Z`
}
function blazer(p,side,h){
 const lapel='#243e91',seam='#102354'
 if(p.back)return line('M0 -129 V-18 L-2 -9',seam,.65)+
  pair(()=>line('M14 -132 Q25 -128 39 -125 M30 -98 Q23 -68 29 -15','#203880',.9))+
  draw('M-14 -138 Q0 -135 14 -138 L16 -132 H-16Z','#fff',.6)+
  draw('M-16 -134 Q0 -131 16 -134 L20 -129 Q1 -125 -20 -129Z',lapel,.7)
 if(side)return draw('M-15 -137 Q3 -137 14 -131 L19 -122 L-18 -131Z','#fff',.65)+
  draw(`M-18 -132 Q3 -133 17 -126 L23 -116 L18 -117 L23 -113 Q${h+27} -92 ${h+23} -80 Q${h+19} -113 -18 -132Z`,lapel,.66,seam)+
  line(`M${h-19} -92 Q${h-12} -52 -22 -13 M-12 -40 L15 -37`,seam,1)+
  draw('M-12 -40 L15 -37 L14 -33 L-12 -36Z','#243b88',.55,seam)
 const shirt=draw('M-13 -135 L0 -117 L13 -135 L15 -120 L0 -71 L-17 -121Z','#fff',.7,'#b8c0de')+
   pair(()=>draw('M12 -138 L0 -118 L6 -122 L13 -113 L16 -129Z','#f7f9ff',.64,'#a1accf')+
     draw('M1 -117 L6 -122 L13 -113 L6 -119Z','#c2cbe6'))+
   line('M0 -117 V-74','#c0cce2',.8)+[108,94,81].map(y=>dot(1,-y,1.05,'#c3cce2')).join('')
 return shirt+pair(()=>draw('M13 -136 L27 -123 L21 -119 L29 -117 Q14 -99 0 -69 Q15 -109 13 -136Z',lapel,.78,seam)+
    line('M14 -133 L25 -123 M27 -116 Q12 -96 3 -76','#4c69bb',.72)+
    draw('M33 -95 L30 -65 L25 -48 L27 -65Z M32 -52 L12 -44 L26 -46Z','#172b68')+
    draw('M14 -40 L34 -42 L34 -37 L15 -35Z','#1d377e',.6,seam)+
    line('M14 -40 L34 -42',seam,1.3))+
  line('M16 -92 L32 -95',seam,1.3)+line('M16 -93 L32 -96','#4162ac',.7)+
  line('M0 -70 L-1 -37 Q-1 -16 -6 -6',seam,1)+
  [63,43].map(y=>dot(1,-y,2.15,'#101c38')+dot(.5,-y-.5,.76,'#8095c9')).join('')
}
// Place the head and the upper end of the neck from the same reference.
// A nod turns around the base of the skull, not the shirt collar.
export function maleAnchor(p,rotation){
 const rad=rotation*Math.PI/180,tilt=(p.headAngle??rotation)*Math.PI/180
 const profile=p.side>.55&&!p.faceFront&&!p.back
 const lift=p.back?10:profile?11:p.gear.top==='gpt'?12:10.5
 const x=profile?-2:0
 const y=-lift-13
 const dx=(p.headShift||0)+x*Math.cos(rad)-y*Math.sin(rad)
 const dy=x*Math.sin(rad)+y*Math.cos(rad)
 return [p.neck[0]+dx-13*Math.sin(tilt),p.neck[1]+dy+13*Math.cos(tilt)]
}
function neckline(p,side){
 const [dx,dy]=p.neck.map((x,i)=>x-p.hip[i])
 const scale=Math.hypot(dx,dy)/128
 const angle=Math.atan2(dy,dx)+Math.PI/2
 const tilt=(p.headAngle??angle*180/Math.PI)*Math.PI/180
 // Project anatomical attachment points back into the shirt's local frame.
 const at=(x,y)=>{
  const a=p.chin[0]-p.neck[0]+x*Math.cos(tilt)-y*Math.sin(tilt)
  const b=p.chin[1]-p.neck[1]+x*Math.sin(tilt)+y*Math.cos(tilt)
  const u=(a*Math.cos(angle)+b*Math.sin(angle))/(1-.13*(p.roll||0))
  const v=(b*Math.cos(angle)-a*Math.sin(angle))/scale+.11*(p.roll||0)*u
  return [Math.round(u*100)/100,Math.round((v-128)*100)/100]
 }
 const profile=side&&!p.faceFront&&!p.back
 const [l,r]=profile?[at(-12,-23),at(13,-17)]:[at(-12.5,-18),at(12.5,-18)]
 const outline=profile?
  `M${l} L${r} Q${r[0]-1} -136 13 -128 L-16 -129 Q${l[0]+2} -140 ${l}Z`:
  `M${l} L${r} C${r[0]} -143 12 -136 18 -131 Q0 -101 -18 -131 C-13 -135 ${l[0]} -143 ${l}Z`
 const shade=p.back?`M${at(-11,-17)} L${at(11,-17)} Q${at(0,-5)} ${at(-11,-17)}Z`:
  profile?`M${at(-6,-17)} L${at(11,-14)} L${at(10,-3)} Q${at(0,-6)} ${at(-6,-17)}Z`:
  `M${at(-11,-12)} L${at(11,-12)} L${at(11,-6)} Q${at(1,11)} ${at(-11,-6)}Z`
 return draw(outline,p.paint.core,.78)+draw(shade,'#db9577')
}
export function maleTorso(p,t,halo){
 const kit=p.gear.top,dragon=kit==='gpt',C=p.paint
 const suit=kit===true
 const main=suit?C.suit:dragon?C.pearl:C.night,trim=dragon?C.amethyst:C.teal
 const rim=dragon?'#716094':'#56e3d6'
 const h=p.arch||0,side=p.side>.55,back=p.back
 const hem=suit?'Q31 -62 39 -7 Q12 -1 4 -5 L0 -12 L-4 -5 Q-12 -1 -39 -7 Q-31 -62 -38 -84':
  'Q33 -68 31 -51 L32 -47 L31 -43 L36 -22 Q0 -19 -36 -22 L-31 -43 L-32 -47 L-31 -51 Q-33 -68 -38 -84'
 const base=suit?-9:-23
 const cut=side?`M-14 -134 C-28 -124 ${h-27} -103 ${h-25} -79 Q${h-22} -54 -29 ${base} Q-3 ${base+3} 26 ${base} Q${h+23} -55 ${h+25} -79 Q30 -114 12 -132Z`:
   jacketOutline(p,hem)
 const key=p.artId+'-shirt'
 const neck=neckline(p,side)
 const stripes=!dragon?'':side?draw(`M-10 -131 Q14 -115 ${h+7} -81 L6 -23 H-10 Q${h-7} -49 ${h-13} -78Z`,trim)+
  line(`M-3 -126 Q15 -104 ${h+11} -81 L10 -24`,rim,1.55):pair(()=>draw('M14 -133 L41 -122 L42 -102 L26 -108 L33 -81 L25 -23 H34 L42 -100Z',trim)+
  draw('M14 -132 Q25 -117 43 -114 L42 -128Z',trim)+line('M17 -129 Q26 -115 42 -111 M27 -97 L31 -81 L23 -38',rim,1.35))
 const collar=suit?'':dragon?
  (side?draw('M-15 -137 Q3 -137 14 -132 L18 -120 Q0 -124 -17 -126Z',main,.75)+line('M-14 -135 Q3 -135 14 -130',rim,1):
   back?draw('M-14 -137 Q0 -134 14 -137 L16 -127 Q0 -125 -16 -127Z',main,.8)+line('M-13 -135 Q0 -132 13 -135',rim,1):
   draw('M-14 -137 Q0 -134 14 -137 L16 -126 L0 -120 L-16 -126Z',main,.85)+line('M-13 -135 Q0 -132 13 -135',rim,1.1)):
  side?draw('M-15 -135 Q1 -136 14 -132 L16 -128 Q-1 -132 -18 -130Z','#191f35'):
  back?draw('M-13 -134 Q0 -131 13 -134 L17 -132 Q0 -125 -17 -132Z','#191f35'):
   draw('M-13 -134 Q0 -119 13 -134 L17 -132 Q0 -113 -17 -132Z','#191f35')
 const tee=kit?'':side?draw(`M-12 -132 Q${h+14} -120 ${h+9} -87 L${h+4} -81 Q${h+10} -120 -20 -124Z M${h+5} -78 Q-1 -51 6 -43 L3 -38 L8 -22 H4 L0 -38 L2 -43 Q-5 -53 ${h+5} -78Z`,trim):
   pair(()=>draw('M0 -93 Q18 -87 37 -96 L38 -78 L23 -84 L27 -79 L0 -89Z M34 -63 L14 -43 L23 -49 L6 -39 L30 -44Z M19 -70 L18 -56 L21 -62Z','#1c233c')+
    draw('M11 -129 Q42 -113 33 -88 C36 -104 24 -118 9 -127Z M35 -79 L25 -53 L28 -42 L26 -39 L33 -22 H31 L23 -39 L25 -43 L21 -54Z',trim))+
   draw('M-29 -43 L16 -32 L-10 -34 L24 -26 L-28 -35 L-17 -35Z M-9 -97 L11 -97 L0 -96Z M-11 -123 L0 -116 L10 -123 L0 -120Z','#1b223c')
 const logo=suit?'':dragon?knot('#45345f'):draw('M0 -7 H6 L1 -1 H5 L-5 8 L-2 1 H-6Z','#fff')
 let inside=suit?'':dragon?stripes+draw('M-32 -44 L-4 -34 L-15 -35 L-6 -31 L-32 -35Z M29 -70 L15 -60 L22 -63 L14 -55 L32 -63Z','#cec1df'):tee
 if(!side&&!suit){
  if(dragon&&!back)inside+=line('M0 -128 V-22',ink,1.75)+line('M.1 -124 V-22','#b9adcd',.61)+draw('M-1.5 -120 H1.5 L2 -111 H-2Z','#ded8f0',.6)
  inside+=group(back?'translate(0 -106)':'translate(16 -105) scale(.84)',logo)
  inside+=line('M-35 -25 Q0 -22 35 -25',kit?rim:'#161a30',1)
 }
 if(p.focus==='core')inside+=halo(`M${h-18} -78 H${h+18} L16 -37 H-16Z`,t)
 if(p.focus==='chest'||p.focus==='back')inside+=halo(side?'M-19 -116 H21 L24 -84 H-21Z':'M-35 -113 Q0 -129 35 -113 L27 -83 Q0 -93 -27 -83Z',t)
 return neck+draw(cut,main,.95)+(suit?blazer(p,side,h):'')+`<defs><clipPath id="${key}">${draw(cut,main)}</clipPath></defs><g clip-path="url(#${key})">${inside}</g>`+collar+
  (p.focus==='neck'?halo('M-12 -140 H12 V-124 H-12Z',t):'')
}
