import {resolve2D} from './characters.js'
import {maleAnchor,maleHead,maleTorso} from './male.js'
import {dragonHair} from './dragon-hair.js'
import {dragonParts,knot} from './dragon.js'
import {whaleHair} from './whale-hair.js'
// Articulated SVG coach. Coordinates are joint centres in the same space as the drawing.
// Each limb is made of overlapping tapered muscles with a single silhouette line.
import {head} from './head.js'

const ink='#342344', skin='#ffddcd', shade='#f8aa99'
const rose='#ff6889', hot='#df456d', seam='#a8305a', seam2='#211e49'
const round=n=>Math.round(n*100)/100
const length=(a,b)=>Math.hypot(b[0]-a[0],b[1]-a[1])
const bearing=(a,b)=>Math.atan2(b[1]-a[1],b[0]-a[0])*180/Math.PI
const path=(d,c,attr='')=>`<path d="${d}" fill="${c}" ${attr}/>`
const line=(d,c=ink,w=1.1)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}"/>`
const group=(x,y,a,sx,sy,g)=>`<g transform="translate(${round(x)} ${round(y)}) rotate(${round(a)}) scale(${round(sx)} ${round(sy)})">${g}</g>`
const segment=(a,b,ref,s,g)=>group(...a,bearing(a,b)-90,s,Math.max(.19,length(a,b)/ref),g)
const outline=(d,w=1.76)=>`<g fill="${ink}" stroke="${ink}" stroke-width="${w}">${d}</g>`
const shape=d=>`<path d="${d}"/>`
// Keep the orange visible on both dark tights and light skin as it pulses.
const halo=(d,t)=>`<path class="muscle-halo" fill="#ff8017" opacity="${round(.72+.08*Math.cos(4*t))}" stroke="#ffe2aa" stroke-width="1.3" d="${d}"/>`


const style=(width=1.25)=>`stroke="${ink}" stroke-width="${width}"`
// Black cap-toe shoes use the same sole contact planes as the trainers.
function oxfords(p,i,far,front,angle,roll){
  const C=p.paint,leather=far?'#171824':C.oxford,shade='#0d0e16',sew=far?'#343443':'#666879'
  const heel=path('M-14 9 Q0 10 15 9 L15 14 Q12 18 0 18 Q-14 18 -14 14Z',shade,style(.8))
  if(front){
    const upper=p.back?
      path('M-13 11 L-12 -13 Q0 -9 12 -13 L14 11 Q0 15 -13 11Z',leather,style(.82))+
      line('M-11 -8 Q0 -4 11 -8 M0 -5 V10 M-12 9 Q0 12 12 9',sew,.7):
      path('M-15 11 Q-16 1 -11 -11 Q0 -17 11 -11 Q16 0 15 11 C14 17 -14 17 -15 11Z',leather,style(.85))+
      path('M-12 5 Q0 2 12 5 L14 9 Q5 5 -12 8Z',sew)+
      line('M-14 5 Q0 1 14 5 M-7 -11 L-5 0 Q0 2 5 0 L7 -11',shade,.9)+
      [-9,-6,-3].map(y=>line('M-6 '+y+'l11 1 M5 '+y+'l-10 1',shade,1.4)+line('M-5 '+y+'l10 1',sew,.54)).join('')+
      line('M-9 7 Q-6 6 -2 6','#a9acb7',.8)
    return group(...p.an[i],roll??(p.frontShoes?0:angle-(i?0:180)),i?1:-1,1,group(0,roll==null?0:10,0,1,1,heel+upper))
  }
  const flip=!p.instepDown&&Math.cos(angle*Math.PI/180)<-.01
  const side=path('M-14 11 L-13 -12 Q-2 -9 11 -14 Q20 -6 30 -3 C37 0 55 -2 55 8 Q54 16 24 14 L3 11Z',leather,style(.89))+
    path('M-14 9 L5 9 Q24 15 55 8 L55 12 Q48 18 21 16 Q9 11 4 13 L4 17 H-14Z',shade,style(.75))+
    line('M-12 9 L3 9 Q21 15 53 9 M-9 -8 L-7 7 M30 -2 Q36 3 34 10 M4 -6 Q12 6 24 2',sew,.61)+
    path('M34 1 Q45 -1 51 4 Q41 2 36 5Z',sew)+line('M37 2 L44 2','#b6b6c2',.69)+
    [0,1,2,3].map(j=>line('M'+(8+j*4)+' '+(-7+j*2)+'l5 -4',shade,1.85)+line('M'+(8+j*4)+' '+(-7+j*2)+'l5 -4',sew,.66)).join('')
  return group(...p.an[i],angle-(flip?180:0),flip?-1:1,1,side)
}
function trousers(p,i,t,upper,lower,far){
  const leg=far?'#192962':p.paint.trouser
  const shin='M-13 0 Q-13 -14 0 -14 Q14 -14 14 0 Q17 21 15 56 L13 84 L15 91 L13 95 L14 101 Q0 105 -14 101 L-12 95 L-14 91 Q-14 63 -16 39Z'
  const edge=upper(shape(thigh))+lower(shape(shin))
  const base=upper(upperFabric(p,leg,far))+lower(path(shin,leg))
  const details=upper(
    path('M-18 27 L-10 57 L-12 98Z M-13 95 L7 104 L-9 101 L-13 106Z','#14245b')+
    line('M3 14 Q6 55 3 90',far?'#203272':'#354f9c',.83)+
    (p.focus==='thigh'||p.focus==='legs'?halo('M-10 10 Q11 -2 12 25 C14 42 3 57 3 90 Q-9 67 -10 10Z',t):'')
  )+lower(
    path('M-13 5 L-8 19 L-10 68 L-15 31Z M13 81 L-9 92 L4 89 L-1 94 L11 90Z M-13 97 L2 99 L-13 100Z','#142459')+
    line('M4 8 L3 77 L7 82 M-12 98 Q0 101 12 98','#354d96',.8)+
    (p.focus==='calf'||p.focus==='legs'?halo('M-9 12 Q4 16 3 31 L-4 65 Q-13 40 -9 12Z',t):''))
  return {edge,base,details:details+shoe(p,i,far)}
}
function suitSleeve(p,i,t,up,low,far,el,wr,sign){
  const blue=far?'#172966':p.paint.suitSleeve
  const upper='M-11 0 C-11 -16 11 -16 11 0 Q13 12 10 49 L9 75 Q0 89 -9 75 L-10 51 Q-13 22 -11 0Z'
  const lower='M-10 0 Q0 -14 10 0 Q12 11 10 44 L10 63 Q1 60 -10 63 Q-12 20 -10 0Z'
  const folds='#132657'
  const hi=up(path(upper,blue)+
    path('M-10 31 L-5 51 L-9 47Z M9 51 L1 67 L9 60 L3 70 L9 67Z',folds)+
    line('M8 12 Q10 20 8 40',far?'#253579':'#3b56a2',.74)+
    (p.focus==='arms'||p.focus==='chest'?halo('M-7 21 Q4 18 8 26 L4 63 Q-7 51 -7 21Z',t):'')+
    (p.focus==='shoulders'||p.focus==='back'?halo('M-8 -1 Q0 -15 9 -4 L7 20 Q-7 16 -8 -1Z',t):''))
  const fore=low(path(lower,blue)+path('M-9 0 L6 5 L-7 4 L3 11 L-9 7Z M-10 34 L-5 43 L-9 41Z',folds)+
    line('M7 9 L6 59','#15255c',.65)+
    [45,50,55].map(y=>'<circle cx="7" cy="'+y+'" r="1.65" fill="#0d1a3b"/>').join('')+
    (p.focus==='arms'?halo('M-6 8 Q7 5 8 20 L2 45 Q-5 35 -6 8Z',t):''))
  const cuff=forearm(p,el,wr,sign,true,
    path('M-9 -10 Q0 -12 9 -10 V0 Q0 -2 -9 0Z',far?'#c0c4dc':'#fff',style(.67))+
    path('M-10 -12 H10 V-6 Q0 -8 -10 -6Z',blue)+line('M-10 -6 Q0 -8 10 -6',folds,.8))
  return {edge:upperInk(p,up(shape(upper)))+low(shape(lower)),base:hi+fore,hand:dressedHand(p,i,far,cuff)}
}
function shoe(p,i,far){
  if(p.toeRaises){
    const [x,y]=p.an[i]
    return `<g transform="translate(${x} ${y}) scale(${i?1:-1} 1)" data-toe="${i}"></g>`
  }
  const ankle=p.an[i], angle=p.feet?.[i]??(p.side>.5||i?0:180)
  const roll=p.frontShoeAngles?.[i]
  // Choose the shoe view from the leg pose, independently of neck tilt.
  const front=roll!=null||!p.side
  if(p.gear?.male&&p.gear.shoes===true)return oxfords(p,i,far,front,angle,roll)
  // Gradients are local to each shoe, including when several course covers share the DOM.
  const key='ogTrainer'+p.artId+'-'+i+'-'
  let defs=''
  function paint(k,colors,vertical=false){
    defs+='<linearGradient id="'+key+k+'" x2="'+(vertical?0:1)+'" y2="'+(vertical?1:0)+'">'+
      colors.map((color,j)=>'<stop offset="'+(j/(colors.length-1))+'" stop-color="'+color+'"/>').join('')+'</linearGradient>'
    return 'url(#'+key+k+')'
  }
  const rim='#282044',sew='#696283'
  const leather=paint('leather',far?['#aba8cb','#ebe9f6','#d6d5ec']:['#cccbe6','#fffefe','#fff','#f9faff','#c7c7e1'])
  const gpt=p.gear?.shoes==='gpt', marine=!gpt&&p.gear?.shoes
  const mesh=gpt?p.paint.lilac:marine?p.paint.navy:p.gear?.male?p.paint.night:paint('mesh',far?['#ee7190','#c93664']:['#ff99ad','#ff6485','#ff5177','#dd3b6a'],true)
  const sole=paint('sole',far?['#8686b0','#bcbbd4','#8e8aad']:['#a6a8cd','#e8eafa','#fbfcff','#d6d9ef','#a7a9d2'])
  const rubber=gpt?p.paint.iris:marine?p.paint.navy:p.gear?.male?p.paint.night:paint('tread',['#747fa8','#9eadd4','#8d9bc4','#636d95'])
  const aqua=gpt?p.paint.amethyst:marine?p.paint.light:paint('aqua',['#388994','#6fdae2','#45afb9'])
  const hem=(d,c,w=1.5,stroke=rim)=>path(d,c,'stroke="'+stroke+'" stroke-width="'+w+'"')
  const lace=(d,w=5)=>line(d,'#554d77',w+(w<2 ? .82 : 2.1))+line(d,far?'#d5d5e9':'#fff',w)
  const render=g=>'<defs>'+defs+'</defs>'+g
  if(front){
    const rot=roll??(p.frontShoes?0:angle-(i?0:180))
    let upper
    if(p.back){
      upper=hem('M-55 101 Q-56 84 -46 51 L-41 19 Q-38 5 -26 6 Q-4 18 26 6 Q38 5 41 19 L46 51 Q56 84 55 101Z',leather)+
        hem('M-40 18 Q0 32 40 18 L42 35 Q0 51 -42 35Z',mesh,1,sew)+
        path('M-48 94 L-43 53 Q-23 68 0 64 Q28 65 43 53 L49 94Z',mesh)+
        hem('M-11 16 L-4 11 H11 V44 Q0 50 -11 44Z',aqua,1.3,sew)+
        line('M-42 76 Q0 89 42 76','#ffe1ec',2)
    }else{
      upper=hem('M-57 104 Q-58 89 -48 69 C-42 54 -44 24 -38 15 Q-35 6 -25 7 Q-12 8 0 8 Q18 8 26 7 Q37 6 40 20 L46 64 Q56 80 57 102Z',leather,1.9)+
        path('M-55 93 C-49 65 -43 73 -42 34 Q-41 18 -37 16 L-20 21 L-25 65 Q-50 71 -55 93 M55 93 C49 72 47 74 42 36 Q41 18 37 16 L20 21 L25 65 Q50 71 55 93',mesh)+
        line('M-38 19 Q-34 12 -25 12 M38 19 Q34 12 25 12',sew,1.3)+
        hem('M-25 13 Q-23 1 -2 1 Q22 0 25 13 L24 73 Q0 70 -24 73Z',leather,1.55,'#534667')+
        line('M-23 10 Q0 -1 23 10',gpt?'#85729d':marine?'#a2bde7':'#ff95a2',1.6)+
        path('M-24 65 Q-1 59 24 65 L24 75 Q-1 72 -24 75Z','#bcc1df')+
        line('M-47 71 Q-40 68 -30 67 M47 71 Q40 68 30 67',gpt?'#9c84b5':marine?'#a7bdea':'#f698aa',1.2)
      // A pair of laces passes behind and in front of each successive row.
      for(const y of [47,33,19]){
        const w=y===19?29:28
        upper+=lace('M-'+w+' '+(y+12)+' Q-4 '+(y-4)+' '+w+' '+y,4.7)+
          lace('M'+w+' '+(y+12)+' Q6 '+(y-4)+' -'+w+' '+y,4.7)
      }
      upper+=hem('M-5 18 Q-2 14 5 17 L6 22 L1 25 L-5 23Z',leather,1.2,sew)+
        lace('M-27 68 Q-6 65 27 68',5.3)+
        path('M-45 87 Q-39 75 -21 76 Q-34 79 -45 87','#fff')+
        line('M-37 85 Q0 77 38 85','#fff',2)
    }
    if(gpt){
      if(p.back)upper+=path('M-46 45 L-34 35 L-31 64 L-45 86Z M46 45 L34 35 L31 64 L45 86Z',p.paint.amethyst)+
        group(0,58,0,3,3,knot('#51405e'))
      else upper+=path('M-46 27 L-37 15 L-28 24 L-43 58Z M46 27 L37 15 L28 24 L43 58Z',p.paint.amethyst)+
        hem('M-27 18 L-26 3 Q0 -19 26 3 L26 17Z',leather,1.3,sew)+
        group(0,8,0,1.95,1.95,knot('#5b496d'))+
        lace('M-25 21 Q-59 5 -55 32 Q-49 41 -25 21 M25 21 Q59 5 55 32 Q49 41 25 21',3.3)+
        path('M-50 88 L-44 78 Q-39 90 -20 95Z M50 88 L44 78 Q39 90 20 95Z',p.paint.lilac)
    }
    if(marine){
      if(!p.back) upper+=group(0,10,0,1.4,1.4,whaleMark('#8296c7'))+
        lace('M-27 19 C-53 3 -65 35 -51 30 Q-43 28 -27 19 M27 19 C53 3 65 35 51 30 Q43 28 27 19',3.9)
      else upper+=group(0,55,0,1.65,1.65,whaleMark('#415794'))
    }
    const base=hem('M-57 91 Q-52 104 0 103 Q47 104 57 91 L57 106 H-57Z',aqua,1.2,sew)+
      hem('M-57 96 C-61 99 -60 116 -60 121 Q-59 135 1 135 Q58 135 59 121 Q59 103 57 96 C45 107 32 107 20 103 Q0 99 -20 103 Q-45 110 -57 96Z',sole,1.9)+
      hem('M-59 117 Q-53 125 -33 124 C-21 124 -21 112 -12 111 Q-3 109 11 111 C21 111 21 124 32 124 Q53 126 59 117 L58 123 Q50 135 0 135 Q-56 134 -59 123Z',rubber,1.35)+
      line('M-56 125 Q-23 137 23 132 Q52 129 56 125','#56577e',2.4)+
      line('M-51 104 Q-43 109 -29 107 M29 107 Q42 109 51 104','#fff',1.9)
    // Foreshortened shins leave less room between cuff and ankle.
    const collar=roll==null?-14.8:-4
    return render(group(...ankle,rot,i?1:-1,1,group(0,collar,0,.276,.241,upper+base)))
  }
  // Kneeling feet roll onto the instep. Mirroring the standing shoe
  // would keep the outsole below the laces even with toes pointing back.
  const flip=!p.instepDown&&Math.cos(angle*Math.PI/180)<-.01
  const side=hem('M-15 9 Q-14 4 -13 -8 Q-13 -16 -9 -13 Q0 -6 7 -11 Q9 -17 13 -14 Q20 -7 28 -4 C37 2 44 1 48 2 Q55 3 55 10 Q53 13 40 14 L-14 14Z',leather,.73)+
    (gpt?line('M-12 -6 Q-20 -19 -13 -18 L-9 -11','#67577e',1.65)+
      line('M-12 -7 Q-18 -17 -13 -17 L-10 -11','#cabdda',.75)+
      path('M-14 7 Q-10 -2 -6 1 Q0 5 8 7 L2 11Z',p.paint.amethyst):
      marine?line('M-12 -6 Q-19 -19 -13 -19 Q-8 -19 -9 -10','#9896bd',1.65)+
      path('M-13 5 L-6 -9 L0 -6 L-9 5Z',p.paint.light):
      path('M-13 6 L-12 -9 Q-6 -4 -2 -4 L4 -1 Q5 4 11 8Z',mesh))+
    path('M-12 -9 Q-10 -13 -8 -11 Q0 -6 8 -10 Q6 -6 0 -6 Q-8 -6 -12 -9','#9d9ebd')+
    line('M-11 -10 Q-1 -3 8 -10',sew,.49)+
    hem('M-1 -4 Q7 -5 10 -11 Q16 -9 33 0 L31 5 Q21 3 19 9 H12 Q14 5 -1 -4Z',marine?leather:mesh,.39,sew)+
    path('M3 -3 Q9 -4 14 0 L11 5Z',far?'#b9b7d3':'#fff')+
    (gpt?group(8,1,0,.96,.96,knot('#5b456e'))+
      path('M9 -11 Q19 -9 30 -2 L25 1 L14 -4Z M15 9 L22 4 L28 7 Q37 10 42 8Z',p.paint.amethyst):
      marine?group(8,1,2,-1,1,whaleMark('#2f4079'))+path('M9 -10 Q17 -8 31 -1 L25 1 L18 -3Z',p.paint.navy):
      line('M-11 3 Q-4 4 0 6 M21 6 Q26 3 30 4','#ffacc2',.5))+
    path('M33 2 Q47 1 51 5 Q42 3 33 5Z',far?'#cfcce5':'#fff')+
    [[9,-7,14,-13],[14,-4,18,-10],[19,-2,23,-7],[24,0,28,-5],[29,1,32,-2]].map(([x,y,a,b])=>
      lace('M'+x+' '+y+' Q'+x+' '+(y-2.5)+' '+a+' '+b,1.32)).join('')+
    hem('M-14 6 Q0 5 12 8 Q28 12 55 7 L55 10 Q26 14 -14 10Z',aqua,.41,sew)+
    hem('M-15 8 Q-3 7 10 10 Q32 14 55 9 Q56 14 50 15 Q35 19 15 17 Q9 14 4 16 L-13 17 Q-16 16 -15 8Z',sole,.75)+
    hem('M-15 14 L3 14 L9 15 L5 16 L-13 17Z M14 15 Q28 16 42 14 Q47 13 50 12 Q53 11 55 10 Q56 14 48 16 Q32 19 15 17Z',rubber,.46)+
    line('M-12 10 Q-2 9 4 11 M16 13 Q33 14 42 12',far?'#d3d1ea':'#fff',.87)+
    line('M-10 15 L-9 16 M-6 15 L-5 16 M20 16 L21 17 M25 16 L26 17 M34 16 L35 17 M39 15 L40 16',sew,.55)
  return render(group(...ankle,angle-(flip?180:0),flip?-1:1,1,side))
}

// Keep the contours tangent at the knee. The shared cap prevents cracks when
// the tibia rotates independently from the thigh.
// Local-space paints follow each bone even when a pose turns onto its side.
function fabric(id,kit) {
  const prefix='coachPaint'+String(id).replace(/[^a-zA-Z0-9_-]/g,'')
  let defs=''
  function grad(k,colors,vertical=false){
    const name=prefix+k
    defs+='<linearGradient id="'+name+'" x2="'+(vertical?0:1)+'" y2="'+(vertical?1:0)+'">'+colors.map((c,i)=>'<stop offset="'+round(i/(colors.length-1))+'" stop-color="'+c+'"/>').join('')+'</linearGradient>'
    return 'url(#'+name+')'
  }
  const paint={
    arm:grad('arm',['#ffccba','#ffdbca','#ffddcd','#ffddce','#ffd8c7']),
    core:grad('core',['#f9b3a2','#ffd8c3','#ffe1d1','#ffd8c5','#fab5a6']),
    top:grad('top',['#ee4d77','#ff688b','#ff698b','#ff6487','#ed4774']),
    band:grad('band',['#bd315e','#e4476f','#f65379','#e5446b','#be2e5e']),
    leg:grad('leg',['#302d63','#3d3973','#3e3972','#3a356f','#342f66']),
    shin:grad('shin',['#2b2759','#3a356f','#3d3971','#3c3771','#393469']),
    rib:grad('rib',['#242050','#383469','#383369','#332f62','#242050']),
    pink:grad('pink',['#c93272','#f95b86','#ff7497','#fe6997','#ea457c']),
    teal:grad('teal',['#3499b0','#59c9d0','#6dd3d3','#66d3d3','#42adbf']),
    stripe:grad('stripe',['#ef507f','#ff748f','#ff6085'],true),
    sun:grad('sun',['#fdf8fe','#fff7fe','#efdeec'])
  }
  if(kit?.male){
    if(kit.top===true){
      paint.suit=grad('blazer',['#142967','#203b87','#233f91','#1f3881','#152b6b'])
      paint.suitSleeve=grad('sleeve',['#192f73','#223f8c','#284594','#172f77'])
    }
    if(kit.bottom===true)paint.trouser=grad('trouser',['#162966','#1e3680','#243e8e','#1b3177','#132660'])
    if(kit.shoes===true)paint.oxford=grad('oxford',['#10111c','#30313d','#191921','#353748','#0d0f18'])
    if(!kit.bottom){
      paint.leg=grad('track',['#202134','#34354b','#39394b','#292a3a'])
      paint.shin=grad('jogger',['#232438','#343447','#36374b','#262739'])
      paint.stripe=grad('coral',['#ed7378','#ff957e','#ee6c62'],true)
    }
    paint.night=grad('night',['#1d233e','#353e60','#303a57','#303854','#1c243e'])
    paint.arm=grad('bicep',['#e5a081','#ffd1ab','#ffdcbb','#ffd4b1','#f5b894'])
    paint.core=grad('throat',['#e9a689','#ffdab7','#ffd3af','#fbc39e'])
  }
  if(kit?.top||kit?.bottom||kit?.shoes){
    paint.navy=grad('navy',['#202345','#30375f','#414a7c','#364073','#242849'])
    paint.frost=grad('frost',['#bcc5eb','#e9f4ff','#fff','#eeeefd','#cccde7'])
    paint.ocean=grad('ocean',['#212949','#454f8a','#2e3766','#313964','#323965','#272e55'],true)
    paint.light=grad('light',['#699eea','#d2eeff','#f0fbff','#aaccff','#638be5'],true)
    paint.tail=grad('tail',['#2e417c','#4867b7','#627fce','#a0d7ff'],true)
    paint.fluke=grad('fluke',['#334a99','#607fce','#adddff'],true)
    paint.ribbon=grad('ribbon',['#3864ae','#7fbeff','#c8e7ff'],true)
    if(kit.bottom)paint.leg=paint.shin=grad('swimmer',['#262a4e','#343c6c','#414a7a','#3c4679','#2d345b'])
  }
  if([kit?.top,kit?.bottom,kit?.shoes].includes('gpt')){
    paint.lilac=grad('lilac',['#b6a6cf','#e4dbee','#f1e9f6','#fbf6ff','#eae0f1','#b8a6cb'])
    paint.satin=grad('satin',['#c9bddc','#fefbff','#fff','#fbf8ff','#d8c9e7'])
    paint.amethyst=grad('amethyst',['#5a466f','#9281af','#af98ca','#81709f','#564669'])
    paint.iris=grad('iris',['#3d3450','#5b4f74','#6b5e80','#574768','#352b46'])
    paint.pearl=grad('pearl',['#ddcfe8','#fff','#fefbff','#cbb9dc','#f6f0fb','#fef9ff','#ded0e9'],true)
    if(kit.bottom==='gpt')paint.leg=paint.shin=paint.lilac
  }
  return {defs:'<defs>'+defs+'</defs>',paint}
}

const thigh='M-20 2 C-20 -12 -11 -19 -1 -19 C13 -19 21 -10 21 9 C23 40 14 75 14 102 C14 117 9 123 0 123 C-11 123 -13 117 -13 106 C-14 82 -22 44 -20 2Z'
const calf='M-13 0 Q-13 -14 0 -14 Q14 -14 14 0 C14 12 19 29 16 50 Q14 65 14 72 Q15 81 11 84 L10 91 Q0 92 -10 91 L-11 84 Q-14 82 -13 73 C-10 57 -17 43 -16 31 Q-16 23 -13 0Z'
// Match the waistband panel across both rotating thigh caps. Let the
// cross-leg shading appear gradually below the hip joint in bone space.
function upperFabric(p,color,far){
  const panel=path(thigh,color)
  return far?panel:panel+path(thigh,'url(#'+p.artId+'-hipBlend)')
}
function legParts(p,i,t){
  const a=p.leg[i], b=p.kn[i], c=p.an[i], far=p.side>.55&&!i
  const m=p.side>.55?-1:(i?1:-1)
  const upper=g=>segment(a,b,110,m,g), lower=g=>segment(b,c,108,m,g)
  if(p.gear?.bottom==='gpt')return dragonLeg(p,i,t,upper,lower,far)
  if(p.gear?.male&&p.gear.bottom===true)return trousers(p,i,t,upper,lower,far)
  const track=p.gear?.male&&!p.gear?.bottom
  const color=far?(track?'#252638':'#302c5b'):p.paint.leg
  const edge=upper(shape(thigh))+lower(shape(calf))
  const base=upper(upperFabric(p,color,far))+lower(path(calf,far?color:p.paint.shin))
  const panels=track?
    path('M20 11 Q18 20 8 32 L7 42 L20 25Z',p.paint.teal)+
    path('M20 29 L7 46 L7 56 L19 40Z',p.paint.stripe)
    :p.gear?.bottom?
    path('M18 -4 C21 14 0 26 -6 56 C-5 42 20 25 20 10Z',p.paint.light)+
    path('M19 17 C17 28 1 38 -2 56 C4 40 17 38 20 22Z',p.paint.ribbon)+
    line('M16 7 Q9 23 3 28','#c0e0ff',.7)
    :p.side>.55&&!far?path('M-19 5 Q-13 18 1 38 L-4 49 L-19 27Z',p.paint.stripe)+path('M1 40 L-3 50 L1 59 L4 49Z',p.paint.teal):null
  const details=upper(
    path('M-18 28 Q-15 40 -14 48 C-14 63 -10 82 -12 104 Q-16 65 -17 51 Q-18 35 -18 28Z',track?'#232434':'#292553')+
    path('M20 20 Q20 44 14 87 Q15 64 15 55 Q19 42 20 20',track?'#444459':far?'#484175':'#5a508b')+
    (panels||(path('M20 4 Q17 20 8 40 L13 52 L20.7 31 Q21 16 20 4Z',far?'#c44e75':p.paint.stripe)+
    path('M20 8 Q21 18 20 32 L18 35 L19 17Z',far?'#be6288':'#ff8ca4')+
    path('M8 42 L13 53 L10 61 L6 50Z',far?'#4ba6b3':p.paint.teal)))+
    path('M11 84 Q10 95 7 103 Q10 100 11 97 L13 107Z M-12 98 Q-9 106 -5 108 L-10 105Z',track?'#222334':'#2b2956')+
    (p.focus==='thigh'||p.focus==='legs'?halo('M-10 10 Q11 -2 12 25 C14 42 3 57 3 90 Q-9 67 -10 10Z',t):'')
  )+lower(
    path('M-12 -2 Q-15 13 -16 31 Q-13 45 -9 66 L-4 75 Q-9 53 -10 35 Q-10 19 -12 11 Q-8 18 -2 21Z',track?'#242537':'#2e295e')+
    path('M10 -2 Q16 16 16 39 Q15 55 12 68 L10 75 Q7 76 11 78 L6 79 Q2 78 8 68 Q14 49 12 28 Q13 15 10 -2Z',track?'#48485d':far?'#4b447a':'#5b558f')+
    path('M-10 66 Q-6 73 3 77 L-6 76 L-11 74 Q-8 79 0 80 Q8 79 12 75 L8 83 Q-5 85 -11 81Z',track?'#202133':'#27244f')+
    path('M-8 87 H8 L7 108 Q0 112 -7 109Z',far?'#edb2a2':skin,style(1))+
    path('M-7 90 H7 V94 L-3 93 L-6 95Z',shade)+
    path('M-11 83 Q0 85 11 83 L10 91 Q0 92 -10 91Z',track?p.paint.night:p.paint.rib,style(.88))+
    line('M-7 85 L-7 89 M7 85 L7 89','#4f4878',.9)+
    (p.gear?.bottom?path('M15 8 Q14 18 5 28 Q-1 36 -4 58 Q1 41 10 33 Q17 25 15 8',p.paint.light)+
     path('M15 26 Q14 31 6 40 L0 50 Q5 44 13 38Z',p.paint.ribbon):'')+
    (p.focus==='calf'||p.focus==='legs'?halo('M-9 12 Q4 16 3 31 L-4 65 Q-13 40 -9 12Z',t):''))
  return {edge,base,details:details+shoe(p,i,far)}
}

// Curl the fingertips into the palm for neutral poses. Keep flat supports
// anchored at the wrist and leave the final band independent of the hand angle.
function hand(p,i,far){
  // Local Y runs along the fingers, thumb on the negative X edge. Rotation
  // never changes handedness. Turning a palm over does change the thumb edge.
  const wrist=p.wr[i], hint=p.hand?.[i], deg=Number.isFinite(hint)?hint:bearing(p.el[i],wrist)
  const kind=p.hands?.[i]||(p.frontShoes?'relax':Number.isFinite(hint)?'open':'fist')
  const hidden=far
  const c=hidden?'#f4bcab':skin, shadow=hidden?'#d48776':'#f3a894'
  const soft=hidden?'#f1aa98':'#ffcab7'
  const art=(d,fill=c,w=.64)=>path(d,fill,style(w))
  const polish=p.gear?.male?'#f6c6af':p.gear?.top==='gpt'?p.paint.amethyst:p.gear?.top?p.paint.navy:p.paint.top
  // Each anchor is a fingertip. The polish extends back along its last bone
  // from the free edge, including when the fingers curl inside a fist.
  const tip=(x,y,tilt=0,width=1,h=1)=>group(x,y,tilt,width,h,
    path('M-.95 -2.58 C-.94 -3.61 .94 -3.61 .95 -2.58 L.95 -1.09 Q.87 -.62 0 -.62 Q-.87 -.62 -.95 -1.09Z',polish,
      'stroke="'+(p.gear?.top?seam2:seam)+'" stroke-width=".16"')+
    path('M-.66 -1.65 Q-.91 -3.08 .14 -2.92 Q-.41 -2.7 -.36 -2.03Z','#fff','opacity=".82"'))
  const face=p.handFace?.[i]||(kind==='flat'?'edge':kind==='relax'?'relax':p.side?(far?'palm':'back'):'back')
  const palm=face==='palm'
  // The profile rig faces right, even if the finished SVG is mirrored.
  // In that rig the near arm is the anatomical right (including pinkOnTop).
  // With palms facing each other both thumbs point along the same edge.
  const right=p.side?!far:(p.back?i===1:i===0)
  const flip=p.thumbSign?.[i]??(right!==palm?-1:1)
  const bandShadow=path('M-5.8 -.8 Q0 -2 5.8 -.7 L5.5 2 Q1 1 -5.6 2.6Z',shadow)
  if(kind==='flat'||face==='edge'){
    // Local +X follows the fingers. +Y faces the contact surface.
    // Looking across a pair of planted hands, the little finger is nearest
    // on one hand and the thumb is nearest on the other.
    const normal=p.edgeSign?.[i]??(Math.cos(deg*Math.PI/180)<-.02?-1:1)
    const visibleThumb=right!==(normal>0)
    const base=art('M-6 -4 Q-2 -6.6 3 -5.8 C9 -5 11 -2 16 -1.9 L24 -.7 L33 .8 C36.2 1.2 36 4.3 33.4 4.6 L27 5.2 L8 6.4 Q1 7.1 -5 5.6Z',c,.69)
    const radial=path('M-3 2 Q6 .5 12 2 L22 4 L25 5 L5 6.3Z',soft)+
      art('M14 -.9 Q19 -1.6 23 -.2 L31.6 1.6 C34.7 2.6 34 5 31.6 5.2 L18 5.5',c,.5)+
      tip(33.34,3.43,-80,.68,1.04)+
      art('M-2 .3 Q3 -1.6 9 1.6 L16 3 C19.8 3.7 19 6.6 16.6 6.63 L8 6.8 Q3 7.4 -1 5.9',c,.56)+
      tip(18.45,5.14,-81,.8,1.14)
    const ulnar=path('M-4 .5 Q5 -1 14 2 L25 4.5 L15 6 L0 6.3Z',soft)+
      tip(35.13,2.53,-82,.6,.98)+
      art('M12 -.8 C18 -1 20 .2 23 .8 L29.7 2.3 C32.7 3 32 5.6 29.6 5.65 L17 5.9',c,.48)+
      tip(31.52,4,-79,.64)+
      art('M-2 -2 Q5 -3 12 .5 L18 1.9 L24.5 3.45 C27.4 4.2 26.4 6.5 24 6.42 L13 6.5 Q3 7.5 -3 5.5',c,.53)+
      tip(26.06,4.88,-78,.58,.88)
    return group(...wrist,deg,p.handLength?.[i]??1,normal,base+(visibleThumb?radial:ulnar))
  }
  let g
  if(p.curl!=null){
    // The handle stays level. As the wrist rises, the fingertips roll
    // over the bar, leaving the knuckles facing the viewer.
    const lift=p.curl,front=Math.max(0,lift),top=9-2*lift,bottom=9+lift
    g=art(`M-9 -4 Q-8 -${top} -5 -${top} Q-2 -${top+1.8} 1 -${top} Q6 -${top+.6} 8 -${top-3} L9 3 Q9 ${bottom-1} 5 ${bottom-1.8} Q3 ${bottom+1} 0 ${bottom} Q-3 ${bottom+1} -5 ${bottom-1.6} Q-9 ${bottom-1} -9 4Z`,c,.74)+
      path(`M-8 3 Q-1 ${bottom-3} 8 3 Q8 ${bottom-1} 5 ${bottom-2.6} Q3 ${bottom} 0 ${bottom-.6} Q-3 ${bottom} -5 ${bottom-2.5} Q-8 ${bottom-2} -8 3Z`,soft)+
      line(`M-5 ${bottom-1.6}l.3 -4 M0 ${bottom}v-5 M5 ${bottom-1.8}l-.6 -4`,ink,.49)
    if(front>0){
      g+=group(0,-top,0,1,front,
        art('M-8.9 8 L-8.8 6 Q-7 3 -5 5 Q-2.5 2 0 4.6 Q2 2 4.4 5 Q7 3 8.6 6 L8.8 8',c,.46)+
        line('M-5 5 L-4.7 12 M0 4.6 V13 M4.4 5 L4.5 12',ink,.48)+
        tip(-6.96,4.9,184,.94)+tip(-2.61,3.98,181,1.06)+tip(2.08,3.98,177,1.06)+tip(6.52,4.9,173,.92)+
        art('M-6 .1 Q-12 2 -9 9 L-4 7 L2 4 Q6 1 2 .4 L-4 1',c,.64)+tip(3.5,1.93,-105,1.06))
    }
  }else if(kind==='fist'){
    // The thumb crosses curled fingers on the palm face only.
    g=art('M-5.9 -2 Q-6.6 2 -9 6 Q-10 8 -9 12 C-10 15 -7 18 -5 17 Q-3 21 0 19 Q3 21 5 17 Q9 17 9 13 L9 9 Q6 1 6 -2Z',c,.76)+
      path('M-8 14 Q0 17 8 11 Q8 17 5 16 Q3 20 0 18 Q-3 20 -5 17Z',soft)+
      line('M-5 17l.4 -4 M0 19v-5 M5 17l-.8 -4',ink,.49)
    if(palm){
      // The curled fingers face upward. The crossing thumb masks their roots.
      g=art('M-6 -2 Q-7 3 -8 7 L-9 14 C-10 16 -6 20 -4.7 17 Q-2 21 0 19 Q3 21 5 17 Q9 18 9 13 L9 9 Q6 1 6 -2Z',c,.74)+
        path('M-8 8 Q-1 6 8 9 L8 13 Q0 14 -8 13Z',shadow)+
        art('M-9 14 L-8.8 11 Q-7.3 8.6 -5.25 10.9 L-4.97 16.8 L-4.96 10.4 Q-3.1 7.1 -.42 9.6 L-.14 18.6 L-.22 10.5 Q1.63 7 4.1 10.45 L4.76 16.47 L4.56 11.6 Q6.23 8.3 8.45 11.3 L8.93 13.1',c,.47)+
        tip(-6.99,10.04,184,.96)+tip(-2.67,8.84,181,1.12)+
        tip(1.94,8.94,177,1.12)+tip(6.56,10.15,173,.93,.95)+
        art('M-6.2 2 C-11.7 4 -11 9.5 -8.6 12 L-5 10.5 L2.8 8 Q6 5 2 4 L-4 5',c,.6)+tip(4.04,5.69,-105,1.15)
    }else{
      g+=art('M-6 3 Q-12 5 -11 11 Q-10 14 -7 13 L-6 10',c,.64)+
        tip(-8.82,13.05,-11,.86)
    }
  }else if(p.handRoll?.[i]!=null){
    // Project the four fingers separately so the hand retains thickness
    // when edge-on. The little finger occludes the thumb during the roll.
    const roll=p.handRoll[i],r=right?-roll:roll,edge=1-r*r
    const width=7.85-2.15*edge,shine=Math.max(0,roll)
    const nail=(x,y,w)=>shine?group(x,y,0,1,1,tip(0,0,0,w*shine,.96)):''
    const thumb=group(0,0,0,r,1,art('M-5.7 2 Q-6.4 5 -9.2 9 L-12 14 Q-12.7 15.5 -12 18 L-11 21.3 C-10.6 23.9 -7.9 23.6 -8.1 21 L-8.7 16.6 Q-7.6 14.5 -4 13 L-2 9Z',c,.68)+(shine?tip(-9.52,23,-10,.93):''))
    // Interpolate in visible order. At ninety degrees the finger
    // pads overlap, but the silhouette still has a finite thickness.
    const spacing=Math.hypot(3.91*r,1.79*edge)
    const outer=1.5*spacing+1.92
    const palmBase=art(`M-5.8 -2 Q${-width} 7 ${-width} 10 Q${-width} 13 ${-outer} 16 L${outer} 16 Q${width} 13 ${width} 10 Q${width} 7 5.8 -2Z`,c,.65)
    let digits=''
    const lengths=[31.4,34,32.2,28.1]
    for(const [j,len] of lengths.entries()){
      const y=len+(lengths[3-j]-len)*(1-r)/2
      const x=(j-1.5)*spacing,end=(j-1.5)*Math.hypot(5*r,1.24*edge)+.7*r
      const w=1.92-(j===3?.29*shine:j===0?.29*Math.max(0,-roll):0)
      digits+=art(`M${x-1.94} 15.6 Q${x-w} 20 ${end-w} ${y-2} C${end-w} ${y+.64} ${end+w} ${y+.64} ${end+w} ${y-2} Q${x+w} 20 ${x+1.94} 15.6`,c,.57)+nail(end,y,j===3?.85:1)
    }
    const join=path(`M${-outer+.32} 12 H${outer-.32} V16.4 Q0 17.5 ${-outer+.32} 16.4Z`,c)
    g=thumb+palmBase+digits+join
    return group(...wrist,deg-90,1,p.handLength?.[i]??1,g+bandShadow)
  }else if(p.side){
    // Hands hanging naturally or reaching forward. Tuck the thumb against
    // the index finger and keep the finger pads clean on the far palm.
    const thumb=art('M-5.4 3 Q-9.1 8 -9.5 14.4 L-9 21 C-8.7 23.6 -6 23.3 -6 20.7 L-5.9 15 L-3.3 12.5',c,.61)
    const fingers=art('M-5.75 -2 C-5.6 4 -7.6 6.4 -7.45 13.5 L-6.8 23.5 L-5.5 30 C-5 32.5 -2.65 32.1 -2.65 29.8 L-3.45 23 L-3.6 17.7 L-3 24 L-1.6 32.8 C-1.1 35.2 1.5 34.8 1.42 32.3 L.48 23.5 L.18 17.4 L.91 23.7 L2.3 31 C2.75 33.7 5.4 33 5.23 30.5 L4 23.1 L3.78 17 L4.52 22.6 L6.27 27.65 C7.2 30.3 9.6 29.1 9 26.6 L7.8 21.8 L7.56 14 Q7.4 8 5.8 2 L5.65 -2Z',c,.67)+
      path('M5.1 6 Q6.45 11 6.7 19 L7 22 L5.6 18.8 Z M-6.65 13 L-5.75 19 L-5.98 24Z',soft)
    g=palm?fingers+thumb:thumb+fingers+
      tip(-4.26,31.57,-9,.89)+tip(-.08,34.22,-7,.96)+
      tip(3.83,32.51,-9,.9)+tip(7.81,28.96,-18,.79,.89)
  }else if(p.back&&kind==='relax'){
    // A relaxed arm is slightly pronated. From behind the little-finger
    // edge is nearest, the thumb recedes towards the thigh, pads face us.
    const thumb=art('M-6.26 6 Q-9.14 11 -9.43 15.3 L-9.05 21 C-8.69 23.42 -6.62 23.55 -6.35 21.01 L-6.08 16.48',c,.52)
    const palmShape=art('M-5.8 -2 Q-5.2 1 -6.6 7 C-8 11 -7.6 15 -7.2 19 L-7.4 25 L-6.45 30.9 C-5.97 33.8 -3.31 33.45 -3.39 30.9 L-3.93 25.1 L-3.47 19.2 L-3.42 26.6 L-2.07 34.2 C-1.52 37.2 1.54 36.8 1.28 33.85 L.28 26.3 L.54 18.9 L.83 26.1 L2.54 32.9 C3.31 35.5 5.93 34.8 5.59 32.2 L4.48 25.7 L4.48 18.6 L5.24 24.8 L7.29 29 C8.29 31.1 10.48 30.1 9.94 27.93 L8.55 23.6 L8.45 17.1 C8.65 12 6.24 6.1 5.76 2 L5.64 -2Z',c,.59)
    const pads=path('M-6.25 16.5 Q-3.64 14.3 -2.68 11 Q-2.45 14.52 -5.97 17.22 L-6.47 21 Q-8 22.94 -8.83 20.89 L-7.45 20.34Z M6.94 11 Q8.37 16 7.97 21 L6.47 16Z M-7 24 L-6.11 30 Q-5.8 32.84 -4.1 31.34 Q-5.36 32 -5.63 29Z M-3 26 L-1.6 34 Q-1 36 0 35.2 L-1 33Z M1.34 26 L3 32 Q3.38 34.48 4.84 33.1 L3.8 32Z',soft)
    return group(...wrist,deg-90,i?1:-1,1,'<g data-hand="rest-rear">'+palmShape+thumb+pads+bandShadow+'</g>')
  }else if(face==='relax'||face==='side'){
    // Relaxed three-quarter hand. All four digits continue along the palm,
    // with a gentle curl on their distal phalanges and staggered free edges.
    g=art('M-5.7 -1 C-5.7 6 -9.9 10 -9.7 17 L-9.4 24 C-9.16 28 -6.4 27.8 -6.1 24 Q-4.9 13 -4.2 24 C-4.25 27 -4.8 31 -5.6 35.1 C-6.06 37.95 -3.15 38.36 -2.55 35.7 Q-.9 29 -.7 23 C-.25 29 -1.35 34 -1.97 38.3 C-2.27 41.38 .76 41.55 1.35 38.66 Q2.8 31 2.96 23 Q3.32 29 2.15 36.8 C1.93 39.74 4.72 40 5.33 37.25 Q6.53 31 6.53 22 Q7.25 28 6.29 33.94 C6.05 36.69 8.68 36.95 9.18 34.14 C10.12 28 10.75 20 9.18 13 Q6.4 5 5.7 -1Z',c,.56)+
      path('M-5 13 Q-3.6 16 -4.2 20.3 Q-5 15 -6.12 22Z M8 14 Q9.43 20 9.11 27 Q10.14 21 8 14',soft)+
      tip(-7.81,26.72,-1,1.02)+tip(-4.39,37.34,11,.95)+
      tip(-.51,40.62,8,1.01)+tip(3.56,39,7,.94)+tip(7.58,35.98,6,.83,.88)
  }else{
    // Full dorsal/palmar projection, tapered fingers with independent lengths.
    g=art('M-5.8 -1 Q-6 4 -9 9 L-12 15 Q-13 17 -11 22 C-10.4 24 -8.4 24 -8.3 21 L-8.6 16 L-7.1 14 L-7.3 21 L-6.2 29 C-5.7 32 -3 32 -3 29 L-3.8 22 L-3.5 16 L-2.5 24 L-.9 32 C-.2 35 2.6 34.2 2.2 31 L1 23 L.4 16 L2.1 23 L4 30 C4.9 33 7.3 32 7 29 L5 21 L4.5 15 L6.4 21 L9.3 26 C10.4 28.5 12.4 27 11.3 24 L8.3 17 Q8.4 10 6 5 L5.8 -1Z',c,.68)+
      path('M-6 5 Q-10 13 -10 16 L-9.3 21 L-10.2 22 L-11.4 17Z M-3.6 14 L-2 18 L-3 22Z M.1 14 L2 18 L1.4 22Z M4.2 13 L6.5 17 L6 19Z M6 7 L8 17 L10 23 L7.1 19Z',shadow)
    if(!palm){
      g+=tip(-9.7,23.32,-6)+tip(-4.49,31.06,-6)+tip(.93,33.72,-11)+tip(5.91,31.54,-13,.98)+tip(10.81,26.89,-22,.86)
    }
  }
  if(p.dumbbell||p.band){
    const centerX=wrist[0]+(p.curl==null?0:(wrist[0]-p.el[i][0])*9/67)
    const centerY=wrist[1]+9*(p.curl??1)
    const grip=p.curl==null?group(...wrist,0,flip,1,g+bandShadow):group(centerX,centerY,0,flip,1,g)
    if(p.band)return grip
    const plate=side=>group(0,0,0,side,1,
      path('M13 -13 H23 L27 -8 V8 L23 13 H13 L10 9 V-9Z',far?'#4a425b':'#3c3257',style(.98))+
      path('M15 -13 H22 L25 -8 V7 L22 12 H15Z',far?'#ad6583':'#ed617b')+
      path('M15 -12 H22 L25 -8 H15Z','#ffb4b7')+
      path('M15 7 H25 L22 12 H15Z','#a23960')+line('M18 -6 V5','#ffbdc3',1.35))
    return group(centerX,centerY,0,1,1,
       path('M-16 -4H16V4H-16Z','#9fa5c7',style(.8))+plate(-1)+plate(1))+grip
  }
  return group(...wrist,deg-90,flip,p.handLength?.[i]??1,g+bandShadow)
}

const armUp='M-11 0 C-11 -16 10 -18 11 0 C13 18 9 35 9 45 Q10 53 8 74 C8 86 -8 88 -8 74 Q-8 64 -9 58 Q-12 42 -11 31 Q-12 14 -11 0Z'
const armLo='M-8 0 C-8 -11 8 -11 8 0 C9 10 12 17 10 30 Q6 53 6 68 L-6 68 Q-6 55 -9 40 C-13 25 -10 13 -8 0Z'

// Embroidery shared between the track jacket and trainers.
function whaleMark(color) {
  return path('M-6 1 C-6 -3 -1 -4 2 -1 Q4 1 5 0 Q4 -1 4 -3 Q5 -3 6 -2 Q7 -3 8 -3 Q8 -1 6 -.5 C6 3 -5 5 -6 1Z',color)+
    path('M-5 1 Q-3 2 0 2 L-1 .5 L2 2 Q5 2 5 1 C4 4 -4 4 -5 1Z','#fff')+
    '<circle cx="-3.7" cy="0" r=".53" fill="#242846"/><circle cx="-.7" cy="-4.3" r=".62" fill="'+color+'"/>'+
    line('M-.4 -3 Q.5 -5 2 -4',color,.48)
}
function fins(p,t) {
  const {tail,fluke}=p.paint
  // Trail the hip, keeping the fins clear of planted feet and the ground.
  const wave=Math.sin(t*2.35),kick=Math.sin(t*2.35-.65)
  const rot=bearing(p.neck,p.hip)-90
  const prone=Math.abs(rot)>47
  const flip=p.side?-1:1

  const sitting=p.side&&!prone&&Math.max(...p.an.map(a=>a[1]-p.hip[1]))<70
  const scale=prone ? .68 : sitting ? .62 : Math.max(.55,1-Math.abs(rot)*.014)
  const angle=prone?66:p.back?-2:sitting?52:0
  const blade=path('M-3 1 Q-10 15 -27 24 Q-36 29 -36 47 Q-39 49 -40 41 Q-42 18 -3 -6 Q27 17 29 36 Q30 50 27 50 C23 31 2 35 -3 1Z',fluke,style(.72))+
    path('M-39 42 Q-32 21 -11 17 Q-22 26 -27 29 L-24 27 Q-33 33 -36 44Z M27 45 Q22 35 11 29 L13 29 Q7 22 3 18 Q20 22 27 45Z','#a6d6ff')+
    line('M-29 21 l2 -3 M-25 18 l2 -1 M14 21 l1 1','#daedff',.64)
  const tailBone=path('M-7 -27 C20 -20 48 9 49 36 Q50 57 51 68 Q40 48 18 29 Q-14 8 -7 -27Z',tail,style(.86))+
    path('M-5 -21 C-3 1 8 10 17 15 L12 9 L33 31 L30 25 Q42 38 49 60 C41 44 19 28 13 23 Q-6 7 -5 -21Z','#80bdf6')+
    path('M3 -18 Q27 1 30 10 L27 8 L38 23 Q22 8 3 -18','#879ee9')+
    line('M12 -8 l8 8 M22 3 l2 2','#c4e7ff',.76)+
    group(54,62,6*kick,1,1,blade)+path('M46 49 Q50 58 55 63 L51 71 L45 62Z','#4968b1')
  return group(...p.hip,0,1,sitting ? .38 : 1,group(0,0,angle,flip*scale,scale,group(p.side?13:3,0,wave*4,1,1,tailBone)))
}

function dragonLeg(p,i,t,upper,lower,far){
  const C=p.paint, color=far?'#bdafcf':C.lilac
  const edge=upper(shape(thigh))+lower(shape(calf))
  const base=upper(upperFabric(p,color,far))+lower(path(calf,color))
  const details=upper(
    path('M-18 28 Q-14 40 -12 52 Q-10 77 -13 98 Q-18 61 -18 28Z M10 85 L4 103 L11 95Z','#b7a6cc')+
    path('M-12 36 C-5 73 -1 84 3 83 L0 93 Q-9 78 -12 36Z',far?'#d2c3df':'#fffafa')+
    path(p.side?'M18 15 C17 29 11 44 14 78 Q9 51 2 30 C-7 41 -11 63 -14 74 Q-10 42 3 30 Q11 24 18 15Z':
      'M21 19 C20 33 6 53 1 82 C10 62 18 54 20 41Z',C.amethyst)+
    (!p.side&&!p.back?group(8,24,-8,.99,1.12,knot('#847499')):'')+
    line('M-13 12 Q-4 33 -3 49 M1 88 L5 75','#b5a6cc',.43)+
    path('M-10 104 Q-3 110 5 101 L2 108 L8 105 L6 113 L-7 113Z','#bdb0d2')+
    (p.focus==='thigh'||p.focus==='legs'?halo('M-10 10 Q11 -2 12 25 C14 42 3 57 3 90 Q-9 67 -10 10Z',t):'')
  )+lower(
    path('M-10 0 L-4 13 L-8 9 Q-10 23 -13 27 L-9 21 L-10 42 L-14 52 Q-18 35 -10 0Z','#b19fc7')+
    path('M6 12 L10 0 L9 19 L6 39 L3 27Z',far?'#d3cbe1':'#fffcff')+
    path(p.side?'M9 13 C8 42 2 69 3 88 H-2 Q-4 62 -5 44 Q-3 29 9 13Z':
      p.back?'M1 18 Q3 47 2 89 H0Z':'M15 14 Q16 44 10 89 L5 89 Q5 52 15 14Z',C.amethyst)+
    line('M8 18 Q4 24 3 54 L2 72','#b6a1cf',.51)+
    path('M-8 87 H8 L7 108 Q0 112 -7 109Z',far?'#edb2a2':skin,style(1))+
    path('M-7 90 H7 V94 L-3 93 L-6 95Z',shade)+
    path('M-11 83 Q0 85 11 83 L10 91 Q0 92 -10 91Z',C.lilac,style(.69))+
    path('M5 84 L10 83 L9 91 L5 91Z','#9787b0')+
    (p.focus==='calf'||p.focus==='legs'?halo('M-9 12 Q4 16 3 31 L-4 65 Q-13 40 -9 12Z',t):''))
  return {edge,base,details:details+shoe(p,i,far)}
}

// Avoid atan2 at the foreshortened elbow. Project sleeve and cuff
// with the same two axes. Only the length collapses at mid-curl.
function forearm(p,el,wr,sign,atWrist,g){
  if(p.curl==null)return atWrist?group(...wr,bearing(el,wr)-90,sign,1,g):segment(el,wr,68,sign,g)
  const [x,y]=atWrist?wr:el
  return `<g transform="matrix(${sign} 0 ${round((wr[0]-el[0])/68)} ${round((wr[1]-el[1])/68)} ${round(x)} ${round(y)})">${g}</g>`
}
function dressedHand(p,i,far,cuff){
  const grip=hand(p,i,far)
  return p.curl==null?grip+cuff:cuff+grip
}
function dragonCuff(p,wr,el,sign){
  return forearm(p,el,wr,sign,true,
    path('M-8 -11 Q0 -10 8 -11 L8 0 Q0 -1.2 -8 0Z',p.paint.amethyst,style(.81))+
    line('M-6 -9 L-6 -1 M-4 -10 V-2 M-2 -9 V-2 M3 -9 V-2 M6 -10 V-1','#77638c',.46)+
    line('M-5 -9 L0 -9 M1 -8 V-3','#e9d9fa',.76))
}
// Only interrupt the upper-arm ink where the shoulder meets the garment.
// The cut stays inside the torso, even when the elbow rises past the head.
function shoulderCut(p,rot){
  const [x,y]=p.hip
  const holes=p.gear?.male?(p.side?'M-18 -128 H18 V-107 H-18Z':
    'M16 -131 H38 L36 -102 H16Z M-16 -131 H-38 L-36 -102 H-16Z'):p.side
    ?'M-14 -126 Q-6 -130 10 -128 L14 -121 L14 -114 H-14Z'
    :'M18 -128 H32 L30 -111 H18Z M-18 -128 H-32 L-30 -111 H-18Z'
  return `<defs><clipPath id="${p.artId}-shoulder"><path transform="translate(${x} ${y}) rotate(${rot}) scale(1 ${length(p.neck,p.hip)/128})" clip-rule="evenodd" d="M-500 -500H500V500H-500Z ${holes}"/></clipPath></defs>`
}
const upperInk=(p,edge)=>p.back?edge:`<g clip-path="url(#${p.artId}-shoulder)">${edge}</g>`
function dragonSleeve(p,i,t,up,low,far,el,wr,sign){
  const C=p.paint,base=far?'#c5b6d3':C.satin
  const cut='M-11 1 C-13 -14 8 -17 12 -1 Q15 16 12 35 Q14 57 9 77 Q4 86 -9 77 C-10 66 -15 55 -12 36 Q-14 23 -11 1Z'
  const lower='M-9 -1 Q-8 -12 8 -6 C13 10 13 24 11 30 Q14 45 12 51 Q15 56 8 60 L-7 60 Q-14 56 -12 44 L-11 32 Q-14 14 -9 -1Z'
  const upper=up(path(cut,base)+
    path('M-9 -5 Q-2 -12 3 -11 L7 19 Q7 32 8 35 L3 40 C2 16 -2 -10 -9 -5',C.amethyst)+
    path('M-5 -10 Q9 -17 11 10 Q13 38 12 42 L8 47 Q8 4 -5 -10',C.amethyst)+
    line('M0 -10 Q8 -6 8 38','#fff',1.55)+
    path('M11 33 L-10 52 L-9 60 L12 42Z',C.amethyst)+
    path('M-11 25 L-5 41 L-8 39 L-4 49 L-12 45Z M-10 63 L1 55 L-6 64 L1 63 L-7 70Z','#c9b9d9')+
    line('M4 35 L6 45','#443358',1.6)+line('M4 35 L6 45','#fcf4ff',.67)+
    path('M4 38 L6 38 L7.5 42 L5 43Z','#e3dce9',style(.54))+
    (p.focus==='arms'||p.focus==='chest'?halo('M-7 21 Q4 18 8 26 L4 63 Q-7 51 -7 21Z',t):'')+
    (p.focus==='shoulders'||p.focus==='back'?halo('M-8 -1 Q0 -15 9 -4 L7 20 Q-7 16 -8 -1Z',t):''))
  const fore=low(path(lower,base)+
    path('M11 7 L3 21 L10 16 L6 23 L11 19Z M10 32 L6 49 L10 42 L8 53 L0 55 L-6 51 L-3 57 L-9 55 L-6 60 L8 60 L13 55Z M-10 21 L-2 28 L-9 25Z','#c8b9da')+
    path('M-11 39 L-6 52 L-7 43 L-2 50 L-4 44Z M5 3 L-6 13 L-1 12 L-4 16Z','#e5d9ef')+
    line('M-7 11 L-2 8 M6 51 L10 43','#fefcff',1.3)+
    (p.focus==='arms'?halo('M-6 8 Q7 5 8 20 L2 45 Q-5 35 -6 8Z',t):''))
  const seamPatch=forearm(p,el,wr,sign,true,path('M-7 -8 L-9 -18 L7 -18 L9 -6Z',base))
  return {edge:upperInk(p,up(shape(cut)))+low(shape(lower)),base:seamPatch+upper+fore,hand:dressedHand(p,i,far,dragonCuff(p,wr,el,sign))}
}

function jacketBack(p,h){
  // Keep the back tangent continuous through the middle of the cat-cow arc.
  return p.instepDown?`C${h-24} -55 ${h-25} -63 ${h-23} -78 S${h*.56-29} -108 -21 -120`:
    `Q${h-18} -64 ${h-23} -78 Q-28 -109 -21 -120`
}
function dragonJacket(p,t){
  const C=p.paint,h=p.arch||0
  const pull=group(0,0,0,1,1,path('M-1 -1 H1 L1 2 L1.6 6 Q1 8 -1.6 6 L-1 2Z','#d4cde5',style(.48))+
    line('M-.53 .8 V3','#fff',.7)+line('M0 4 V6','#695379',.84))
  const pocket=group(15,-55,-30,1,1,
    path('M-1.5 1 Q0 -2 1.5 1 L1.6 18 Q0 20 -1.6 18Z',C.iris,style(.47))+
    line('M0 1 V17','#eae1fb',.6)+group(0,1,0,.7,.7,pull))
  const neck=path('M-10 -148 H10 L11 -133 H-11Z',skin,style(.85))
  const collar=path('M-14 -136 Q0 -139 14 -136 L15 -126 L7 -119 H-7 L-15 -126Z',C.lilac,style(.74))+
    path('M-14 -136 L-9 -136 L-8 -125 L-13 -122Z M14 -136 L9 -136 L9 -128 L14 -125Z',C.iris)+
    line('M-12 -126 Q0 -120 12 -126','#9c8bb2',.67)
  let g=neck
  if(p.side){
    g+=path(`M-21 -120 Q-17 -128 -10 -131 L13 -131 Q16 -119 25 -113 C40 -102 35 -90 ${h+22} -79 Q${h+20} -47 24 -25 Q-4 -23 -27 -27 ${jacketBack(p,h)}Z`,C.pearl,style(.95))+
      path(`M-22 -118 Q-21 -129 -5 -128 L16 -118 Q-3 -119 ${h+2} -82 L${h+8} -55 L-5 -32 H-17 Q${h-10} -66 ${h-15} -86Z`,C.amethyst)+
      line(`M16 -123 Q35 -107 32 -98 Q30 -86 ${h+20} -80 L22 -29`,'#9c8bb2',.85)+
      path(`M${h+5} -82 L${h+22} -82 L${h+17} -78Z M${h+6} -55 l8 4 -6 -1Z`,'#b9a5cd')+
      group(2,4,0,.73,1,pocket)+
      path('M-26 -37 Q0 -35 24 -38 L25 -25 Q-3 -22 -28 -26Z',C.amethyst,style(.85))+
      collar+group(13,-133,0,1,1,pull)+group(22,-111,20,.62,.84,knot('#4d3c66'))
  }else{
    g+=path('M-34 -128 L-13 -131 H13 L34 -128 L31 -107 C36 -93 28 -82 24 -69 Q22 -58 33 -32 L35 -26 Q0 -20 -35 -26 L-33 -32 Q-22 -58 -24 -69 C-28 -82 -36 -93 -31 -107Z',C.pearl,style(.82))
    for(const j of [-1,1])g+=group(0,0,0,j,1,
      path('M11 -129 L32 -127 L28 -105 Q25 -120 7 -122Z M30 -105 Q36 -97 25 -77 Q18 -54 33 -36 L29 -35 Q15 -56 19 -78 Q29 -87 30 -105',C.amethyst)+
      line('M10 -127 Q27 -123 30 -118 M24 -82 Q17 -59 30 -35','#493960',.69)+
      path('M28 -88 Q16 -78 1 -85 L14 -78 L10 -79 L20 -74Z M20 -67 L14 -61 L21 -64 L14 -58 L22 -60Z M16 -43 L5 -38 L15 -39 L10 -35 L25 -37Z','#cfc0df')+
      line('M18 -81 Q13 -58 24 -36 M10 -118 Q18 -111 18 -97','#c5b9d3',.47)+(!p.back?pocket:''))
    g+=path('M-32 -38 Q0 -33 32 -38 L35 -26 Q0 -20 -35 -26Z',C.amethyst,style(.87))+
      line('M-26 -36 L-28 -27 M-24 -36 L-26 -26 M24 -36 L26 -26 M26 -36 L28 -27','#dfd0ed',.95)+collar
    if(!p.back){
      g+=line('M0 -136 V-23','#665375',1.24)+
        '<path d="M0 -126V-24" fill="none" stroke="#ece6fd" stroke-width=".73" stroke-dasharray=".6 .93"/>'+
        group(0,-136,0,1,1,pull)+group(0,-31,0,1,1,pull)+group(14,-111,6,.88,.87,knot('#45395b'))
    }else g+=path('M-29 -114 Q0 -135 29 -114 L24 -107 Q0 -116 -24 -107Z',C.amethyst)+group(0,-116,0,1.5,1.5,knot('#fff'))
  }
  if(p.focus==='core')g+=halo('M-16 -72 L16 -72 L18 -38 L-18 -38Z',t)
  if(p.focus==='neck')g+=halo('M-10 -139 H10 L13 -122 H-13Z',t)
  if(p.focus==='chest'||p.focus==='back')g+=halo('M-20 -113 Q0 -124 20 -113 L18 -82 H-18Z',t)
  return g
}
function jacket(p,t){
  if(p.gear?.top==='gpt')return dragonJacket(p,t)
  const C=p.paint, shade='#20284c', trim='#9fc9ff'
  const h=p.arch||0
  const neck=path('M-10 -148 H10 L11 -133 H-11Z',skin,style(.85))
  const collar=path('M-12 -138 Q0 -136 12 -138 L13 -129 L16 -123 Q0 -126 -17 -123 L-13 -129Z',C.navy,style(.64))+
    line('M-12 -137 L-4 -136 M3 -136 L12 -137','#555c91',.8)
  const zipper=(x,y)=>group(x,y,0,1,1,
    path('M-1 -1 L1 -1 L1 2 Q3 8 0 8 Q-3 8 -1 2Z','#a7acca',style(.48))+
    line('M-.6 2 V5 M.4 1 V3','#ebf5ff',.62)+line('M0 5 V6',shade,.84))
  let g=neck
  if(p.side){
    g+=path(`M-21 -120 Q-17 -128 -10 -131 L13 -131 Q16 -119 25 -113 C40 -102 35 -90 ${h+22} -79 Q${h+20} -47 24 -25 Q-4 -23 -27 -27 ${jacketBack(p,h)}Z`,C.ocean,style(.95))+
      path(`M-5 -127 Q17 -121 20 -116 Q6 -106 ${h+7} -83 Q${h+1} -47 5 -29 L-14 -30 Q${h-16} -48 ${h-13} -79Z`,C.frost)+
      line(`M18 -115 Q5 -108 ${h+6} -83 Q${h+1} -47 5 -29`,trim,1.3)+
      line(`M16 -123 Q35 -107 32 -98 Q30 -86 ${h+20} -80 L22 -29`,shade,.85)+
      path(`M${h+5} -82 L${h+22} -82 L${h+17} -78Z M${h+6} -55 l8 4 -6 -1Z`,'#8184ad')+
      path('M-26 -33 Q0 -31 24 -34 L25 -25 Q-3 -22 -28 -26Z',C.navy,style(.85))+
      collar+zipper(13,-133)+group(22,-111,20,.62,.89,whaleMark('#a7d7fa'))
  }else{
    g+=path('M-34 -128 L-13 -131 H13 L34 -128 L31 -107 C36 -93 28 -82 24 -69 Q22 -58 33 -32 L35 -26 Q0 -20 -35 -26 L-33 -32 Q-22 -58 -24 -69 C-28 -82 -36 -93 -31 -107Z',C.ocean,style(.82))
    for(const j of [-1,1])g+=group(0,0,0,j,1,
      path('M16 -126 C22 -123 29 -117 32 -103 Q35 -90 24 -77 Q17 -58 33 -30 L22 -30 Q14 -49 15 -66 Q15 -77 21 -86 C29 -102 19 -115 16 -126Z',C.frost)+
      line('M16 -126 C19 -115 29 -102 21 -86 Q15 -77 15 -66 Q14 -49 22 -30','#90bdeb',1.24)+
      path('M31 -101 Q30 -88 22 -84 L24 -87 L19 -83 L29 -85Z M23 -61 L15 -57 L18 -57 L16 -54Z M22 -42 L24 -37 L30 -34Z','#b6b8d9')+
      path('M20 -86 Q15 -83 1 -82 L16 -78 L11 -78 L16 -75Z M15 -55 L10 -53 L14 -53 L9 -51 L15 -52Z M16 -47 L9 -44 L16 -45Z','#262b51')+
      line('M11 -113 L15 -114 M13 -111 L16 -112 M9 -110 L12 -110','#868ebd',.52))
    g+=path('M-33 -33 Q0 -28 33 -33 L35 -26 Q0 -20 -35 -26Z',C.navy,style(.87))+collar
    if(!p.back){
      g+=line('M0 -136 V-23','#1d2146',1.5)+
        path('M.25 -128 L1 -118 L1 -107 L-.65 -108Z','#c7d3f3')+
        '<path d="M0 -126V-24" fill="none" stroke="#757aa8" stroke-width=".86" stroke-dasharray=".56 1.08"/>'+
        zipper(0,-136)+line('M0 -27 V-24','#dfebff',.7)+group(13,-108,5,.9,.95,whaleMark('#b4dbfc'))
    }else g+=line('M-17 -122 Q0 -116 17 -122','#606996',.57)
  }
  if(p.focus==='core')g+=halo('M-16 -72 L16 -72 L18 -38 L-18 -38Z',t)
  if(p.focus==='neck')g+=halo('M-10 -139 H10 L13 -122 H-13Z',t)
  if(p.focus==='chest'||p.focus==='back')g+=halo('M-20 -113 Q0 -124 20 -113 L18 -82 H-18Z',t)
  return g
}
function sleeve(p,i,t,up,low,far,el,wr,sign){
  const C=p.paint
  const tint=far?'#9ba4cb':C.frost, dark=far?'#242950':C.navy
  const upper=up(path(armUp,dark)+
    path('M-9 -6 Q-1 -15 5 -9 Q2 0 0 18 Q-4 41 2 57 L.5 77 H-7 Q-10 57 -10 30Z',tint)+
    line('M5 -9 Q2 0 0 18 Q-4 41 2 57 L.5 77','#87bbed',1.25)+
    path('M-9 17 L-6 13 L-8 23 L-3 19 L-9 30Z M-7 53 L0 57 L-5 55 L-3 61Z','#c1c4e4')+
    path('M8 36 L4 45 L8 42 L3 52 L9 48Z M8 60 L4 67 L7 66 L0 74 L8 69Z','#25294e')+
    (p.focus==='arms'||p.focus==='chest'?halo('M-7 21 Q4 18 8 26 L4 63 Q-7 51 -7 21Z',t):'')+
    (p.focus==='shoulders'||p.focus==='back'?halo('M-8 -1 Q0 -15 9 -4 L7 20 Q-7 16 -8 -1Z',t):''))
  const fore=low(path(armLo,dark)+path('M-7 -5 Q-4 -9 1 -7 C-1 19 7 36 2 63 H-5 Q-5 45 -9 34 Q-10 14 -7 -2Z',tint)+
    line('M1 -2 C-1 19 7 36 2 63','#7aa8dc',1)+
    path('M-7 4 L0 8 L-3 8 L1 12 L-8 8Z M-8 11 L-4 16 L-8 15Z M-5 46 L2 53 L-5 50Z','#b4b9de')+
    path('M8 5 L4 8 L9 7 L5 14 L10 10Z M9 27 Q8 35 5 47 L7 30Z','#1d2649')+
    (p.focus==='arms'?halo('M-6 8 Q7 5 8 20 L2 45 Q-5 35 -6 8Z',t):''))
  const cuff=forearm(p,el,wr,sign,true,
     path('M-8 -10 Q0 -12 8 -10 L8 .5 Q0 -.5 -8 .5Z',C.navy,style(.87))+
     line('M-5 -8 V-1 M-3 -9 V-2 M0 -9 V-2 M3 -9 V-2 M5 -8 V-1','#454d77',.72))
  return {edge:upperInk(p,up(shape(armUp)))+low(shape(armLo)),base:upper+fore,hand:dressedHand(p,i,far,cuff)}
}
function arm(p,i,t) {
  const sh=p.sh[i],el=p.el[i],wr=p.wr[i],far=p.side>.55&&(p.pinkOnTop?!!i:!i), color=far?'#efb9a9':p.paint.arm
  const sign=i?1:-1, up=g=>segment(sh,el,76,sign*p.fit.upperArm,g), low=g=>forearm(p,el,wr,sign,false,g)
  if(p.gear?.top==='gpt')return dragonSleeve(p,i,t,up,low,far,el,wr,sign)
  if(p.gear?.male&&p.gear.top===true)return suitSleeve(p,i,t,up,low,far,el,wr,sign)
  if(p.gear?.top)return sleeve(p,i,t,up,low,far,el,wr,sign)
  const bright=p.focus==='arms'||p.focus==='chest'
  // Shading belongs to its moving bone. A round cap handles elbow flexion.
  const tee=p.gear?.male?path('M-12 0 C-11 -16 10 -18 11 0 Q13 13 11 26 Q0 24 -11 28Z',p.paint.night)+
    path('M-11 6 Q-6 16 5 18 L-2 18 L8 21 L-11 20Z M10 11 L5 17 L11 15Z','#1b2039')+
    line('M-10 25 Q0 22 11 24','#171f36',.85)+
    path('M-10 28 Q-3 28 9 26 L-9 31Z M-8 49 Q-2 68 8 50 Q4 65 -2 64 L-4 71Z',far?'#ce8574':'#e4a080'):''
  const hi=up(path(armUp,color)+
    path('M-10 11 Q-9 21 -9 29 C-8 43 -4 57 -7 70 Q-8 58 -10 45 Q-11 27 -10 11Z',far?'#d98f83':shade)+
    path('M-10 13 Q-10 26 -8 30 Q-8 22 -10 13 M10 15 Q10 25 8 32 L10 28Z',shade)+
    path('M2 -10 Q8 -9 8 -4 Q6 -3 2 -10',far?'#fad1bf':'#fffaf4')+
    tee+(bright?halo('M-5 23 Q1 16 8 24 Q10 42 4 63 Q-6 54 -5 23Z',t):'')+
    (p.focus==='shoulders'||p.focus==='back'?halo('M-9 -1 Q-3 -16 8 -6 Q13 5 7 20 Q-6 19 -9 -1Z',t):''))
  const lo=low(path(armLo,color)+
    path('M-8 4 Q-11 29 -6 39 L-5 55 Q-11 39 -10 20Z',far?'#d78070':shade)+
    path('M-3 -2 Q0 5 3 -2 Q2 3 1 5 Q-1 4 -3 -2Z',shade)+
    (bright?halo('M-4 11 Q6 5 8 20 L2 45 Q-4 33 -4 11Z',t):''))
  const teal=!!i!==!!p.back
  const sportBand=p.gear?.male&&path('M-7 -12 Q0 -14 7 -12 L7 -1 Q0 -3 -7 -1Z',teal?p.paint.night:p.paint.teal,style(.88))+
    (teal?path('M-5 -12 Q0 -15 5 -12 L5 -2 Q0 1 -5 -2Z','#101832',style(.85))+line('M-3 -9 L1 -11 M-3 -6 L3 -9','#455674',1.4):line('M-5 -11 Q-3 -12 1 -12','#a4e7dc',.85))
  const cuff=forearm(p,el,wr,sign,true,p.gear?.male?sportBand:
    path('M-7 -11 Q-7 -13 -5 -13 Q0 -14 5 -13 Q7 -13 7 -11 L7 -1 Q7 1 6 1 Q0 0 -6 1 Q-7 1 -7 -1Z',teal?p.paint.teal:p.paint.pink,style(.83))+
    path('M-7 -7 Q0 -8 7 -7 L7 -4 Q0 -5 -7 -4Z',teal?'#c3f4ee':'#ffd2df')+
    path('M-6 -1 Q0 -3 6 -1 L6 0 Q0 -1 -6 0Z',teal?'#34a9bc':'#d54673')+
    line('M-4 -12 Q-2 -12.5 0 -12.5',teal?'#9de6e1':'#ffd4df',.7))
  const merged=!p.back&&!p.side&&Math.cos((bearing(sh,el)-bearing(p.neck,p.hip))*Math.PI/180)>.65
  // On a lowered arm the inner half of the shoulder is continuous skin.
  const cap=shape(merged?armUp.replace('C-11 -16 10 -18 11 0','L0 0 L-.375 -12.75 C5 -13 10.5 -9 11 0'):armUp)
  const edge=upperInk(p,up(cap))+low(shape(armLo))+`<circle cx="${el[0]}" cy="${el[1]}" r="7.7"/>`
  const blend=`<circle cx="${el[0]}" cy="${el[1]}" r="7.7" fill="${far?'#efb9a9':skin}"/>`
  return {edge,base:hi+blend+lo,hand:dressedHand(p,i,far,cuff)}
}

const pelvis='M-28 -32 C-34 -28 -41 -4 -41 9 Q-40 17 -22 18 Q-11 18 -4 15 Q0 16 4 15 Q11 18 22 18 Q40 17 41 9 C41 -4 34 -28 28 -32Z'
const hipsSide='M-26 -27 C-32 -21 -38 4 -31 14 Q-21 31 1 23 Q25 24 24 -2 Q25 -16 20 -26Z'
function front(p,t){
  const back=p.back
  // Project a shrug into torso space so the collar and trapezius follow the shoulders.
  const [dx,dy]=p.neck.map((v,i)=>v-p.hip[i]), k=128/(dx*dx+dy*dy)
  const [l,r]=p.sh.map(([x,y])=>round(Math.min(2,Math.max(-13,118-((x-p.hip[0])*dx+(y-p.hip[1])*dy)*k))))
  let g=path(`M-9 -151 L-9 -136 Q-10 -132 -16 -131 L-34 ${-129+l} Q-37 ${-129+l} -36 ${-119+l} L-29 -95 C-28 -82 -20 -68 -23 -56 Q-24 -51 -29 -39 L29 -39 Q24 -51 23 -56 C20 -68 28 -82 29 -95 L36 ${-119+r} Q37 ${-129+r} 34 ${-129+r} L16 -131 Q10 -132 9 -136 L9 -151Z`,p.paint.core,style(.82))
  // A shared shoulder contour lets the scapula move with the arm.
  if(back)for(const direction of [-1,1]){
    const d=direction>0?r:l
    g+=group(0,0,0,direction,1,path(`M19 -129 L34 ${-128+d} Q43 ${-128+d} 36 -113 L31 -102 L28 -98 L16 -102Z`,skin))
  }
  g+=path('M-8 -148 L8 -148 L8 -138 Q5 -134 0 -133 Q-6 -135 -8 -138Z','#fac0b1')
  g+=path('M-24 -74 Q0 -79 24 -74 L22 -68 Q0 -75 -22 -68Z','#f3a493')
  for(const dir of [-1,1])g+=group(0,0,0,dir,1,
    path('M12 -74 L16 -68 L15 -59 Q17 -68 22 -71Z M14 -45 L16 -51 L16 -43Z','#f9b5a0')+
    path('M-1 -75 L11 -74 L4 -73 L1 -71Z M5 -127 L8 -132 L7 -127Z','#ffd0b9')+
    path('M21 -129 Q24 -128 28 -129 L23 -126Z','#fac1af'))
  g+=back?path('M-2 -71 H2 Q-1 -65 0 -52Z',shade):
    path('M0 -59 Q-1.6 -54 0 -52 Q1.2 -54 0 -59','#de826f')+line('M0 -55 v1','#974454',.4)
  if(p.focus==='neck')g+=halo('M-8 -140 H8 Q9 -130 24 -127 L0 -120 L-24 -127 Q-8 -130 -8 -140',t)
  // Back uses a continuous racerback contour and open shoulder blades.
  if(back){
    g+=path('M-18 -131 Q0 -129 18 -131 C7 -124 9 -105 29 -96 L25 -80 L25 -73 Q0 -72 -25 -73 L-25 -80 L-29 -96 C-9 -105 -7 -124 -18 -131Z',p.paint.top,style(.86))
    g+=path('M-28 -95 Q-24 -83 -11 -83 L17 -84 Q25 -86 28 -94 L24 -78 L-24 -78Z',hot)
  }else{
    g+=path('M-22 -130 L-13 -133 Q0 -118 13 -133 L22 -130 Q21 -118 29 -103 C34 -93 28 -86 27 -79 L25 -71 Q0 -75 -25 -71 L-27 -79 C-28 -86 -34 -93 -29 -103 Q-21 -118 -22 -130Z',p.paint.top,style(.88))
    g+=path('M-30 -97 Q-25 -84 -7 -88 Q7 -89 11 -87 Q26 -85 30 -98 L26 -82 L24 -78 H-25Z',hot)
    g+=path('M-29 -90 Q-27 -83 -21 -82 L-26 -81Z M29 -90 Q27 -83 21 -82 L26 -81Z M-6 -88 L17 -82 L4 -83Z M-1 -89 L11 -90 L5 -88Z','#be315e')
    g+=path('M-15 -132 Q0 -116 15 -132 L13 -133 Q0 -119 -13 -133Z',p.paint.sun,style(.56))+
       line('M-13.5 -132 Q0 -118 13.5 -132','#fff',1.6)
    for(const sign of [-1,1])g+=group(0,0,0,sign,1,
      path('M19 -130 L22 -130 C21 -119 25 -111 30 -101 L29 -99 C24 -109 18 -113 19 -130Z',p.paint.sun,style(.48)))
    g+=path('M-5 -104 L.5 -115 H8 L2 -108 H8 L-5 -96 L0 -104Z','#fff')
  }
  g+=path('M-27 -81 Q0 -85 27 -81 L25 -72 Q0 -76  -25 -72Z',p.paint.band,style(.88))+
    line('M-26 -80 Q0 -84 26 -80',seam,.7)+line('M-24 -73 Q0 -77 24 -73','#b83a69',.5)
  if(p.focus==='core')g+=halo('M-20 -70 Q0 -68 20 -70 L18 -39 Q0 -34 -18 -39Z',t)
  if(p.focus==='back'){
    const trap=back?'M3 -118 L20 -123 Q20 -107 26 -104 Q23 -92 8 -84 Q5 -102 3 -118Z':
      'M9 -131 Q22 -129 32 -127 L25 -122 Q18 -121 9 -126Z M29 -101 Q30 -91 25 -83 L22 -87 Q26 -96 29 -101Z'
    for(const sign of [-1,1])g+=group(0,0,0,sign,1,halo(trap,t))
  }
  return g
}
// In cat–cow the ribcage moves relative to the shoulder and waistband.
// Use one silhouette for skin and fabric, including seams and the focus overlay.
function catProfile(p,t){
  const h=p.arch,C=p.paint,coat=p.gear?.top,dragon=coat==='gpt'
  const back=h-22,front=h+20
  const cut=`M-11 -133 C${.48*h-29} -125 ${back-2} -98 ${back} -76
    C${back+1.5} -59 ${.47*h-19} -52 -25 -32
    Q-3 -29 21 -32 C${.45*h+19} -49 ${front} -57 ${front} -72
    C${front} -83 ${33+.33*h} -82 ${32+.21*h} -98
    Q32 -109 17 -122 L11 -132 Q0 -135 -11 -133Z`
  const key=p.artId+'-fit'
  const neck=path('M-10 -151 V-126 H11 V-151Z',C.core,style(.82))+
    path('M-9 -147 H10 V-138 Q1 -140 -9 -133Z',shade)
  const fill=coat?(dragon?C.pearl:C.ocean):C.top
  let panels=''
  if(!coat){
    // End the midriff inside the elastic. No underlying full-torso skin layer.
    panels=path(`M${back-3} -77 Q${h} -75 ${front+3} -77 L36 -28 H-40Z`,C.core)+
      path(`M${back} -74 h43 v5 Q${h-12} -72 -16 -44 L-26 -37Z`,shade)+
      path(`M-40 -115 Q${h-13} -86 ${h+3} -88 Q${h+19} -85 36 -97 V-76 H-40Z`,hot)+
      path('M-20 -131 Q-6 -136 13 -128 L18 -122 Q-5 -131 -20 -125Z',C.sun,style(.5))+
      path(`M-40 -82 Q${h} -79 40 -82 V-72 Q${h} -70 -40 -73Z`,C.band,style(.78))+
      line(`M${back} -79 Q${h} -78 ${front+1} -79`,seam,.7)
  }else{
    const stripe=`M-15 -133 Q10 -130 18 -118 Q${h+5} -104 ${h+6} -83 C${h+6} -64 3 -46 5 -29 L-13 -29 Q${h-13} -61 ${h-13} -81 Q${h-17} -108 -15 -133Z`
    panels=path(stripe,dragon?C.amethyst:C.frost)+
      line(`M18 -118 Q${h+5} -104 ${h+6} -83 C${h+6} -64 3 -46 5 -29`,dragon?'#9882ae':'#9fc9ff',.94)+
      line(`M16 -119 Q30 -106 ${29+.21*h} -98 C${30+.33*h} -84 ${front-3} -84 ${front-3} -72 C${front-3} -57 ${.45*h+16} -49 18 -32`,dragon?'#a893bd':'#20284c',.8)+
      path(`M${h+7} -78 l9 2 -7 1Z M${.65*h+6} -56 l6 4 -5 -2Z`,dragon?'#c3b2d7':'#888db7')
    if(dragon)panels+=line(`M${.74*h+10} -59 L14 -36`,'#65547d',2.3)+line(`M${.74*h+10} -59 L14 -36`,'#eeeafe',.83)
  }
  if(p.focus==='core')panels+=halo(`M${h-16} -70 L${h+16} -69 Q${h+16} -51 16 -37 H-16Z`,t)
  const collar=coat?path('M-13 -138 Q0 -136 12 -138 L15 -126 Q0 -123 -16 -125Z',dragon?C.lilac:C.navy,style(.8))+
    line('M-11 -135 Q0 -133 11 -135',dragon?'#a48ebc':'#615e92',.8):''
  const hem=coat?path('M-24 -39 Q0 -36 21 -39 L25 -25 Q-3 -22 -28 -26Z',dragon?C.amethyst:C.navy,style(.85))+
    line('M-25 -28 Q-2 -25 23 -27',dragon?'#d1c1e3':'#525587',.84):''
  return neck+`<defs><clipPath id="${key}">${shape(cut)}</clipPath></defs>`+
    path(cut,fill)+`<g clip-path="url(#${key})">${panels}</g>`+line(cut,ink,.87)+collar+hem
}
function profile(p,t) {
  const k=p.arch||0
  const curve=p.instepDown?`C${k*.6-29} -119 ${k-24} -97 ${k-22} -76 S${k*.7-20} -56 -24 -33`:
    `C-30 -119 -23 -97 ${k-22} -76 Q${k-17} -56 -24 -33`
  let g=path(`M-10 -155 L-10 -134 ${curve} L20 -33 Q${k+21} -44 ${k+19} -71 Q36 -105 18 -118 Q11 -124 11 -141 L11 -155Z`,p.paint.core,style(.84))
  g+=path(`M-9 -149 H10 L10 -134 Q2 -132 -5 -124 L-10 -132Z M${k-20} -71 h39 v5 Q${k-11} -68 -16 -46 L-21 -37 Q${k-18} -59 ${k-20} -71`,shade)
  if(p.focus==='neck')g+=halo('M-9 -139 H10 L14 -120 L-17 -122 Z',t)
  g+=path(`M-19 -125 L-11 -132 Q0 -130 14 -124 L23 -113 Q45 -94 ${k+21} -81 L${k+21} -72 Q${k} -70 ${k-22} -73 C${k-24} -92 -26 -108 -19 -125Z`,p.paint.top,style(.88))
  g+=path(`M-18 -121 Q-14 -94 1 -90 Q${k+20} -83 ${k+30} -96 Q${k+30} -88 ${k+20} -81 L${k-21} -78 Q-24 -107 -18 -121Z`,hot)
  g+=path('M-16 -128 Q-10 -134 14 -125 L18 -120 Q-1 -130 -16 -125Z',p.paint.sun,style(.51))+path('M3 -127 Q13 -122 13 -105 Q12 -98 9 -96 Q18 -104 14 -117 Q10 -125 3 -127Z',p.paint.sun,style(.5))
  g+=group(k,0,0,1,1,path('M-22 -81 Q0 -80 21 -81 L21 -72 Q0 -71 -22 -73Z','#f4537b',style())+line('M-21 -79 H20',hot,2.4))
  if(p.focus==='chest')g+=halo('M-6 -110 Q11 -118 22 -102 L29 -90 L12 -83 Q-8 -92 -6 -110',t)
  if(p.focus==='core')g+=halo(`M${k-16} -70 L${k+17} -69 L18 -36 L-17 -37Z`,t)
  if(p.focus==='back')g+=halo(`M-22 -111 L-10 -119 L${k-7} -74 L${k-21} -76Z`,t)
  return g
}
function waist(p) {
  if(p.gear?.top||p.gear?.male)return ''
  if(p.gear?.bottom==='gpt')return group(p.side?-2:0,0,0,p.side?.79:1,1,
      path('M-29 -45 Q0 -42 29 -45 L34 -25 Q0 -20 -34 -25Z',p.paint.amethyst,style(.83))+
      line('M-33 -27 Q0 -23 33 -27 M-29 -43 Q0 -40 29 -43','#baa8d4',.63)+
      line('M-26 -42 L-28 -28 M26 -42 L28 -28','#ead9fe',1))
  if(p.gear?.bottom)return group(p.side?-2:0,0,0,p.side?.8:1,1,path('M-29 -45 Q0 -42 29 -45 L34 -25 Q0 -19 -34 -25Z',p.paint.navy,style(.76))+line('M-33 -27 Q0 -22 33 -27','#606b9d',.7)+line('M0 -23 L0 12','#2b2c4b',.68))
  const s=p.side>.55
  const strap=path('M-24 -37 L-20 -37 L-23 -30 L-27 -30Z M-18 -37 L-14 -36 L-17 -29 L-21 -30Z',p.paint.teal)
  const band=path('M-29 -44 Q0 -39 29 -44 L34 -27 Q5 -22 -34 -27 Z',p.paint.rib,style(.9))+
    path('M-29 -44 Q0 -39 29 -44 L30 -39 Q0 -35 -30 -39Z',p.paint.rib,style(.58))+
    path('M-33 -28 Q0 -24 33 -28 Q35 -28 34 -25 Q0 -20 -34 -25 Q-35 -28 -33 -28Z',p.paint.rib,style(.6))+
    line('M-32 -27 Q0 -23 32 -27','#514c85',.62)+
    (s?group(0,0,0,-1,1,strap):strap+(p.back?group(0,0,0,-1,1,strap):''))
  if(s)return group(-2,0,0,.79,1,band)
  if(p.back)return band+line('M-30 -24 Q0 -13 30 -24 M0 -19 V5',seam2,.59)
  return band+line('M-28 -24 Q-30 -13 -40 -5 M28 -24 Q30 -13 40 -5 M0 -22 V4','#312f61',.54)+
    path('M-28 -24 L-25 -24 L-25 -13Z M28 -24 L25 -24 L25 -13Z','#2b2855')
}

export function body(id,pose,t=0){
  const side=pose.side>.55
  const rot=bearing(pose.neck,pose.hip)-90, rad=rot*Math.PI/180
  const pull=(pair,n)=>pair.map(([x,y],i)=>[x+(i?-n:n)*Math.cos(rad),y+(i?-n:n)*Math.sin(rad)])
  // Keep planted wrists and feet stationary. Bring only the joint sockets inward.
  const {gear,fit,hipColor}=resolve2D(pose.gear)
  const {defs,paint}=fabric(id,gear)
  const p={...pose,artId:id,paint,gear,fit,sh:pull(pose.sh,side?6:fit.shoulder),leg:pull(pose.leg,5)}
  if(fit.drop&&!side){
    // Lower the socket along the spine without moving elbows or planted hands.
    p.sh=p.sh.map(([x,y])=>[x-fit.drop*Math.sin(rad),y+fit.drop*Math.cos(rad)])
  }
  const trunk=g=>group(...p.hip,rot,1,length(p.neck,p.hip)/128,g)
  const [a,b]=[legParts(p,0,t),legParts(p,1,t)]
  const hips=side?hipsSide:pelvis
  const blend=`<defs><linearGradient id="${id}-hipBlend" gradientUnits="userSpaceOnUse" x1="0" y1="15" x2="0" y2="51"><stop stop-color="${hipColor}"/><stop offset="1" stop-color="${hipColor}" stop-opacity="0"/></linearGradient></defs>`
  const legs=blend+(side?outline(a.edge)+a.base+a.details:'')+
    outline(trunk(shape(hips))+(side?'':a.edge)+b.edge)+trunk(path(hips,hipColor))+
    (side?'':a.base+a.details)+b.base+b.details
  const glute=(p.focus==='glutes'||p.focus==='thigh')?trunk(halo(side?'M-31 -14 Q-9 -22 5 4 L0 17 Q-36 29 -31 -14Z':'M-36 -9 Q-28 -19 -18 -15 L-28 14 Q-40 12 -36 -9 M36 -9 Q28 -19 18 -15 L28 14 Q40 12 36 -9',t)):''
  const dragon=dragonParts(p,rot,t)
  const fin=dragon.curl||(!p.gear?.male&&p.gear?.bottom===true&&(side||p.back)&&!p.seated&&rot>=-47?fins(p,t):'')
  if(p.gear?.male)p.chin=maleAnchor(p,rot)
  const chest=p.gear?.male?maleTorso(p,t,halo):p.instepDown&&p.arch!=null?catProfile(p,t):p.gear?.top?jacket(p,t):side?profile(p,t):front(p,t)
  // On opening, the shoulder line recedes while the waistband stays put.
  const torso=trunk(p.roll?'<g transform="matrix('+(1-.13*p.roll)+' '+(-.11*p.roll)+' 0 1 0 0)">'+chest+'</g>':chest)
  const tilt=p.headAngle??rot
  // Side bridges move through several head angles. Keep the hairstyle
  // continuous for the whole lift, and let the free lengths trail the head.
  const resting=p.lateral||side&&tilt<-52
  const fall=resting||p.back?0:Math.max(-42,Math.min(34,-tilt*.54))
  const hairStyle=p.gear?.hair==='gpt'?dragonHair:whaleHair
  const hair=!p.gear?.male&&p.gear?.hair?hairStyle(id,t,side&&!p.faceFront&&!p.back,!!p.back,resting):null
  const atHead=art=>p.chin?group(...p.chin,tilt,.73,.73,art):
    group(p.neck[0]+(p.headShift||0),p.neck[1],tilt,.73,.73,'<g transform="translate(0 -18)">'+art+'</g>')
  const tuck=tilt>52?.74:!side&&tilt<-40?.67:1
  const behind=hair?atHead(group(0,-40,fall,1,tuck,group(0,40,0,1,1,hair.behind))):''
  const face=atHead(p.gear?.male?maleHead(p,t,side&&!p.faceFront&&!p.back):head(id,t,p.faceFront?0:p.side||0,!!p.back,resting,p.mood,p.accessory,hair,fall,p.gaze))
  const jaw=p.focus==='jaw'?atHead(halo(side?'M13 -29 Q20 -30 27 -23 L21 -11 Q12 -13 13 -29':'M-30 -29 Q-22 -32 -17 -26 L-16 -14 Q-27 -15 -30 -29 M30 -29 Q22 -32 17 -26 L16 -14 Q27 -15 30 -29',t)):''
  const armLayer=({edge,base,hand})=>outline(edge,1.47)+base+hand
  // A seated rhythm coach can animate the arms without rebuilding the torso and face.
  function renderArm(i){
    if(!p.armSlots)return armLayer(arm(p,i,t))
    p.armSlots[i]=(el,wr)=>{
      p.el[i]=el
      p.wr[i]=wr
      return armLayer(arm(p,i,t))
    }
    return `<g data-arm="${i}"></g>`
  }
  const left=renderArm(0),right=renderArm(1)
  // A profile always has one arm behind the torso. Swap depth, not just
  // the order of two arms in front, when the pink wrist is nearest.
  const [farArm,nearArm]=p.pinkOnTop?[right,left]:[left,right]
  const tailPreview=p.back&&p.frontShoes&&dragon.curl
  const behindBody=tailPreview?'':p.back?left+right:side?farArm:''
  const band=p.footBand?p.wr.map(([x,y],i)=>{
    const d='M'+x+' '+(y+7)+'L'+p.an[i][0]+' 232'
    return line(d,'#214258',6)+line(d,'#19bbab',4)
  }).join(''):p.band?group(0,p.wr[0][1]+9,0,1,1,
    line('M'+p.wr[0][0]+' 0H'+p.wr[1][0],'#214258',10)+
    line('M'+p.wr[0][0]+' 0H'+p.wr[1][0],'#16b6a7',8)+
    line('M'+p.wr[0][0]+' -2H'+p.wr[1][0],'#87ead8',1.4)):''
  const inFront=p.back?'':side?nearArm:farArm+nearArm
  return `<g stroke-linejoin="round" stroke-linecap="round">${defs}${p.back?'':shoulderCut(p,rot)}${dragon.defs||''}${p.back?'':fin}${dragon.cape||''}${behind}${behindBody}${legs}${glute}${torso}${trunk(waist(p))}${p.back?fin:''}${tailPreview?left+right:''}${face}${jaw}${band}${inFront}</g>`
}
