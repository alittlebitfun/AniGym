import {coach} from './coaching.js'
import {gear} from './gear.js'
import {body} from './body.js'
import {pose,bounds,props,overlay} from './poses.js'
const path=(d,f,op=1)=>`<path d="${d}" fill="${f}" opacity="${op}"/>`
const disk=(x,y,r,f,o=1)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" opacity="${o}"/>`
const gleam=(x,y,r=10)=>`<g transform="translate(${x} ${y}) scale(${r/10})">${path('M0 -14 Q1 -1 10 0 Q1 1 0 14 Q-1 1 -10 0 Q-1 -1 0 -14','#fffefa')}</g>`
const cloud=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})">${path('M0 0q8 -13 34 -11q5 -22 35 -17q22 -43 55 -5q30 -2 40 19q32 1 39 14z','#fffefa',.68)}</g>`
const grad=(id,a,b)=>`<linearGradient id="${id}" x2="0" y2="1"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`
function pine(x,y,s,c){return `<g transform="translate(${x} ${y}) scale(${s})">${path('M0 0v-42h2V0',c)}${path('M0 -17Q-20 -17 -6 -69Q0 -95 6 -69Q21 -17 0 -17',c)}</g>`}
function skyline(){
 let shapes=''
 for(let i=0;i<27;i++){
   const x=120+i*26, h=12+Math.cos(i*2.83)*10+(i%5)*5+(i>19?26:0)
   shapes+=path(`M${x} 287v-${h}h6v-4h12v4h5v${h}z`,'#e98963',.29)
 }
 return shapes
}
export function horizon(){
return `<svg class="sky" viewBox="0 0 820 380" preserveAspectRatio="none" aria-hidden="true">
<defs>${grad('sunset','#ffb392','#ffeac1')}${grad('path','#ff926b','#ffb589')}<linearGradient id="fade"><stop stop-color="#ffead4"/><stop offset=".5" stop-color="#ffead4" stop-opacity="0"/></linearGradient></defs>
<path fill="url(#sunset)" d="M0 0H820V380H0Z"/>
${disk(510,171,156,'#ffe3ae',.55)}${disk(510,171,142,'#fff4cc')}
${cloud(75,111,.96)}${cloud(245,151,.63)}${cloud(618,99,1.33)}${cloud(704,133,.66)}
${path('M0 297Q164 143 302 205T548 222 Q600 207 646 189 T820 167V380H0Z','#ffc598')}
${path('M0 256 Q153 173 306 259Q356 289 497 260 T664 226 Q762 185 820 197V380H0Z','#ffad82')}
${skyline()}
${path('M0 245Q328 323 820 247V380H0Z','#ffd19a')}
${[[709,291,.84],[733,277,1.48],[761,279,1],[790,277,1.9],[814,280,1.3],[310,301,.97],[275,310,.7],[251,315,1.23]].map(([x,y,z])=>pine(x,y,z,'#ed8467')).join('')}
${path('M0 315Q70 277 226 290T532 303Q701 272 820 251V380H0Z','#ff986b')}
${path('M0 308Q468 367 820 261V380H0Z','url(#path)')}
<g stroke="#fff1c3" fill="none" stroke-width="2.3" opacity=".86"><path d="M0 308Q468 367 840 253"/><path d="M-5 320Q442 384 850 272"/><path d="M50 352Q436 417 850 305"/><path d="M480 400Q718 384 850 342"/></g>
${path('M0 0H820V380H0Z','url(#fade)')}
<g stroke="#cf7858" stroke-width="2.3" stroke-linecap="round" fill="none" opacity=".75"><path d="M697 61q8 -1 11 5q4 -8 13 -9m-48 22q6 -2 9 2q3 -6 10 -7"/></g>
${gleam(311,87,12)}${gleam(657,165,16)}${gleam(682,145,6)}${gleam(211,226,10)}${gleam(710,254,9)}
<g stroke="white" stroke-width="3.5" stroke-linecap="round" opacity=".86"><path d="M273 227l65 -18m-29 0 25 -7m295 89 42 -12m-16 12 23 -7"/></g>
</svg>`
}
// Keep the hips grounded. The forearm pivots around the elbow and the
// hand follows it with a slight lag, independently of the breathing cycle.
function heroPose(t){
 const p=pose('3411',0),breath=1.4*Math.sin(t*2.15)
 const wave=Math.sin(t*4.1)*Math.max(0,Math.cos(.83*t))**4
 const a=(-94+11*wave)*Math.PI/180
 p.neck=[0,-127-breath]
 p.hip=[0,1];p.leg=[[-25,1],[25,1]]
 p.sh=[[-46,-117-breath],[46,-118-breath]]
 p.el=[[-78,-59-breath],[97,-80-breath]]
 p.wr=[[-40,-17],[97+66*Math.cos(a),-80-breath+66*Math.sin(a)]]
 p.kn=[[-32,111],[32,111]];p.an=[[-41,218],[41,218]]
 p.hands=['open','open'];p.handFace=['back','palm']
 p.hand=[56,-94+11*wave+5*Math.sin(t*4.1-.45)]
 p.thumbSign=[-1,1];p.headAngle=4+breath
 p.frontShoes=true
 return p
}
export function heroBody(t=0,accessory="",mood="calm"){
 const p=heroPose(t);p.gear=gear();p.accessory=accessory;p.mood=p.closeup?'calm':mood
 return body('star',p,t)
}
const palettes={
 berry:['#ffb3b5','#ffe4bc','#fc857f','#d74a77'],lagoon:['#92d3ec','#e2fbf4','#58bcca','#137d93'],
 citrus:['#ffd592','#fff5ca','#ffa15c','#cf6552'],orchid:['#c5b4f9','#ffebf4','#9980d3','#655693'],indigo:['#959fe6','#e4edff','#828ed5','#545bb4'],
 green:['#b4e7db','#e5f7dd','#6dbdab','#369786'], moon:['#9590e2','#e3d8ff','#817ccc','#5855af'],
 pink:['#ffb3b5','#ffe6d5','#f79597','#ca606c'],blue:['#88d3f6','#ddf5ff','#60b3e4','#3287c0'],
 cloud:['#b3c9fa','#f2eaff','#94abe5','#5974ba'],peach:['#f9be93','#fff4c5','#efa17e','#c57950'],
 aqua:['#96dcd8','#c7f7e9','#5bb8ba','#439899'],gold:['#ffd484','#fff2c0','#f3ae58','#d78652'],sun:['#ffb999','#ffe5c4','#f69373','#db6946']
}
export function scenery(theme,id){
 const [a,b,c,d]=palettes[theme],night=theme==='moon'
 let detail=''
 if(theme==='green'||theme==='pink'||theme==='cloud'){
  detail=`<g opacity=".53"><rect x="216" y="-10" width="84" height="125" rx="4" fill="#fff"/><path d="M222 0h72v108h-72z" fill="${b}"/><path stroke="#fff" stroke-width="5" d="M258 0v109m-40 -58h84"/>${path('M0 0H97L1 143H0ZM130 0H158L56 143H28Z','#fff',.36)}</g>
   <g transform="translate(42 151)">
   <path d="M0 0L-16 -46M-3 0L3 -70M0 -4L21 -42" stroke="${d}" stroke-width="2"/>
   ${path('M-9 -25Q-34 -29 -30 -55Q-6 -53 -9 -25 M1 -35Q-13 -66 11 -83Q24 -60 1 -35',c)}
   ${path('M6 -16Q4 -44 30 -50Q34 -27 6 -16 M-4 -14Q-22 -33 -39 -22Q-25 -4 -4 -14',d,.85)}
   ${path('M-16 -5H14L10 21H-11Z','#fff4e1')}</g>`
 } else if(night){
  detail=disk(254,40,24,'#fff4c1')+disk(263,30,21,'#aca0e9')+[[80,30],[199,27],[271,74],[227,86],[46,74],[33,20],[63,53]].map(([x,y],i)=>gleam(x,y,3+i%4)).join('')+
  path('M0 110Q29 90 76 107T178 115Q203 88 300 108V190H0Z',c)+path('M0 141L61 124L107 140L221 131L249 121L300 130V190H0Z',d)
 } else {
  detail=disk(218,57,41,'#fff3cf',.84)+cloud(20,60,.5)+cloud(225,81,.36)+path('M0 117Q53 78 130 117T300 94V180H0Z',c,.65)+path('M0 108Q145 170 300 116V180H0Z',c)+pine(248,139,.6,d)+pine(267,133,.85,d)
 }
 return `<defs>${grad(id+'gr',a,b)}</defs><path fill="url(#${id}gr)" d="M0 0H300V190H0Z"/>${detail}
 ${path('M0 145H300V190H0Z',night?'#ddd1ff':b,.82)}
 ${gleam(76,69,6)}${gleam(211,51,7)}${gleam(221,42,2.6)}`
}
// A cover is a real exercise frame. Only the camera changes. The final
// three values are hip-space origin on the card and a uniform SVG scale.
const covers={
 chin:['5063',.48,153,357,1.53],jaw:['9203',0,155,357,1.53],
 cat:['4580',0,125,73,.51],wall:['2941',.66,147,90,.313],desk:['8617',.5,156,104,.412],
 jack:['9106',.5,158,87,.34],bridge:['2471',.5,155,112,.56],
 db:['9101',.37,160,88,.332],band:['9104',.5,151,88,.331],rowDB:['9102',.48,154,82,.36],
 run:    ['3411',0,153,88,.335],
 seat:   ['8652',1.5,166,102,.414],
 seatPunch:['8424',.5,133,102,.414],
 sleep:  ['9977',.45,153,125,.56],
 floor:  ['1241',.5,145,86,.45],
 jump:   ['9107',.5,155,87,.339],
 arms:   ['3848',.45,130,137,.505],
 squat:  ['1197',.5,149,61,.43],
 side:   ['0133',.5,153,103,.493],
 stretch:['10462',.5,145,99,.423]
}
export function exerciseArt(move,id){
 const t=(coach(move).period||20)*.4,p=pose(move,t)
 p.gear=gear()
 return `<svg width="100%" height="100%" viewBox="${bounds(move)}" aria-hidden="true">${props(move,t,p)}${body(id,p,t)}${overlay(move,t,p)}</svg>`
}
export function thumb(c){
 const id='cover'+c.id
 if(c.custom)return `<svg viewBox="0 0 300 180" aria-hidden="true">${scenery(c.scene,id)}<g transform="translate(15 9) scale(.9)">${exerciseArt(c.steps[0].id,id)}</g></svg>`
 const [move,phase,x,y,scale]=covers[c.art]
 const t=(coach(move).period||20)*phase,p=pose(move,t)
 p.gear=gear()
 const figure=`<g transform="translate(${x} ${y}) scale(${scale})">${props(move,t,p)}${body(id,p,t)}${overlay(move,t,p)}</g>`
 const background=scenery(c.scene,id)
 // Tall mobile cards may crop the scenery, but the whole mat must fit.
 if(c.art==='bridge'||c.art==='cat')return `<svg width="300" height="180" aria-hidden="true">
  <svg viewBox="0 0 300 180" preserveAspectRatio="xMidYMid slice">${background}</svg>
  <svg viewBox="0 0 300 180" preserveAspectRatio="xMidYMax meet">${figure}</svg></svg>`
 return `<svg viewBox="0 0 300 180" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${background}
  ${figure}</svg>`
}
export function frame(id,t,focus='',accessory='',mood='calm'){
 const p=pose(id,t)
 p.gear=gear();p.focus=focus;p.accessory=accessory;p.mood=mood
 return props(id,t,p)+body('moving',p,t)+overlay(id,t,p)
}
export {bounds}
