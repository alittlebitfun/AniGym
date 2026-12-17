import {knot} from './dragon.js'

// Pearl scales and silver hair. Coordinates are local to the chin, so the
// rear locks can follow gravity without moving the horns or face.
export function dragonHair(id,t=0,profile=false,back=false,supine=false){
  const key='wyrm'+String(id).replace(/[^a-z0-9_-]/ig,'')
  const ink='#382946',edge='#77618d',shadow='#af9bc6',lilac='#d9cdea',white='#fffaff'
  const g=(tr,svg)=>'<g transform="'+tr+'">'+svg+'</g>'
  const d=(x,f='none',w=0,c=ink)=>'<path d="'+x+'" fill="'+f+'"'+(w?' stroke="'+c+'" stroke-width="'+w+'"':'')+'/>'
  const l=(x,c=edge,w=.62)=>d(x,'none',w,c)
  const dot=(x,y,r,c)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>'
  const grad=(n,colors,h=false)=>'<linearGradient id="'+key+n+'" x2="'+(+h)+'" y2="'+(+!h)+'">'+colors.map((c,i)=>'<stop offset="'+(i/(colors.length-1))+'" stop-color="'+c+'"/>').join('')+'</linearGradient>'
  const fill=n=>'url(#'+key+n+')'
  const defs='<defs>'+
    grad('pearl',[lilac,'#f8f6ff','#ffffff','#f7eeff','#b19bcb','#816896'],true)+
    grad('silk',[shadow,'#ede7f9',white,'#ffffff','#e7d9f3',shadow],true)+
    grad('locks',['#a696ba','#e1d3f1','#f7f1fc','#e3d5ef','#fefbff','#b9a8d4'])+
    grad('crown',['#fff','#fdf9ff','#f6eeff','#eae0f5','#c5b3de'])+
    grad('fringe',['#f8f4ff','#fff','#fcf7ff','#d7c6e6'])+
    grad('drop',['#5a466e',lilac,white,'#ac97c3'],true)+'</defs>'
  const locks=fill('locks'),silk=fill('silk'),cap=fill('crown'),fringe=fill('fringe')
  const pair=fn=>g('scale(-1 1)',fn(-1))+fn(1)
  const bob=Math.sin(t*2.6)
  function horn(){
    // Tapered plates follow the curved centre of the horn.
    return d('M24 -77 C31 -85 29 -92 28 -99 Q27 -114 39 -120 Q34 -110 37 -105 L40 -104 Q40 -99 44 -98 L46 -94 Q49 -92 51 -89 L51 -82 L53 -77 L51 -72 L52 -68 L46 -62 L43 -56 L31 -57Z',fill('pearl'),1.13)+
      d('M38 -118 Q29 -111 31 -100 L34 -96 Q31 -105 38 -118 M29 -80 L33 -87 Q42 -81 39 -61 L33 -64Z','#ad94c0')+
      d('M31 -94 Q32 -101 32 -106 Q33 -99 35 -95 M37 -82 L42 -75 L38 -76Z','#fff')+
      l('M30 -108 Q32 -110 35 -109 M29 -102 Q31 -106 37 -105 M29 -96 Q30 -101 41 -101 M29 -90 Q34 -98 44 -98 M28 -84 Q31 -90 40 -92 L46 -94 M26 -79 Q36 -89 44 -87 L51 -89 M31 -68 Q35 -79 46 -81 L51 -82 M38 -62 Q41 -71 47 -74 L53 -77','#a58dbd',.68)+
      l('M34 -107 Q34 -98 40 -92 L44 -87 L46 -81 L47 -74 L51 -72 M43 -75 L46 -76',lilac,.78)
  }
  function ear(){
    return d('M32 -34 Q43 -40 58 -38 Q50 -36 40 -27 Q36 -23 32 -26Z','#ffe2dc',1)+
      d('M35 -33 Q43 -36 52 -37 Q43 -34 39 -29 Q37 -31 35 -30Z','#d28ba1')+
      l('M36 -30 Q40 -35 48 -35 M36 -26 L39 -27','#a06072',.72)
  }
  function pendant(){
    return g('rotate('+(2.2*Math.sin(t*3.14))+' 40 -27)',
      dot(40,-27,1.82,ink)+dot(40,-27,1.14,white)+
      l('M40 -26 L41 -18 L44 -12 M41 -18 L40 -6',ink,1)+
      d('M39 -17 Q37 -8 39 -2 L42 -2 Q44 -6 41 -17Z M42 -16 L46 -9 L44 -7 L42 -9Z',fill('drop'),.77)+
      dot(41,-19,1.65,ink)+dot(41,-19,.84,white)+l('M40 -3 L39.8 -11',white,.81))
  }
  const crest=g('rotate('+(bob*1.4)+' 0 -91)',
    d('M0 -91 C-19 -113 24 -126 13 -105 Q13 -119 5 -111 Q-5 -102 0 -89',silk,.9)+
    l('M-3 -97 C-6 -109 10 -120 14 -111',white,.82))
  function cascade(s){
    const drift=Math.sin(2.61*t+s*1.5)
    return g('rotate('+(1.6*drift)+' 35 -34)',
      d('M4 -50 C55 -56 31 -13 60 11 Q72 24 62 36 Q81 51 67 78 C64 117 103 131 81 154 Q84 143 74 139 Q89 152 71 163 Q75 157 70 151 C54 132 55 151 38 155 Q49 146 42 130 C39 163 17 152 26 164 C13 159 7 143 13 122 Q3 93 0 122 C6 88 -1 75 1 31 L4 -50Z',locks,1,edge)+
      d('M36 -31 C64 -19 45 -8 57 9 Q41 5 45 24 C51 46 96 53 63 86 Q68 73 51 57 Q74 122 96 118 Q81 137 66 113 Q52 97 46 57 C40 41 28 22 36 -31',silk,.76,edge)+
      d('M34 -44 C55 -2 70 -3 60 -11 Q70 -5 63 1 Q57 6 45 -4 C67 29 76 10 68 6 C78 4 74 29 55 16 Q37 4 34 -44',silk,.75,edge)+
      d('M51 36 C53 64 27 77 45 110 C47 86 84 98 72 137 Q70 101 56 113 C43 128 78 149 47 165 C64 153 30 124 35 101 Q31 110 32 123 Q16 95 51 36',locks,.73,shadow)+
      d('M41 90 Q36 110 50 128 Q39 98 61 88 L51 98 Q52 83 41 90 M31 55 C50 67 13 98 29 117 C19 89 64 67 31 55 M65 120 Q82 140 79 144 Q78 130 65 120',white)+
      l('M41 -11 C84 -1 37 17 65 32 C79 39 90 77 75 83 C68 86 66 76 72 72 M44 79 C44 119 97 118 87 145 M58 51 Q46 69 55 89',edge,.76)+
      l('M56 24 Q79 52 63 63 M51 101 C70 98 67 133 77 136',white,.89))
  }
  function temple(){
    return g('rotate('+(1.2*bob)+' 31 -51)',
      d('M30 -65 C43 -43 25 -22 19 -17 Q28 -20 30 -26 Q24 -10 20 -6 Q30 -14 32 -17 Q31 4 15 28 Q39 12 36 -9 C43 -4 41 10 51 17 C42 8 43 -19 38 -32 Q46 -66 30 -65',silk,.8,edge)+
      d('M34 -35 C44 -16 27 9 27 18 Q34 12 36 5 C33 10 49 18 50 26 Q37 18 40 -5 C38 -13 34 -35 34 -35','#f9f0ff')+
      l('M35 -31 C36 -20 27 -4 19 0 M32 -22 Q38 -1 27 14 M35 -62 Q47 -43 35 -26',shadow,.72))
  }
  const jewel=g('translate(39 -49) scale(1.65)',dot(0,0,5,white)+knot('#392b4d').replace(/stroke-width="[^"]+"/g,'stroke-width="1.95"')+knot('#fffafa').replace(/stroke-width="[^"]+"/g,'stroke-width=".92"'))
  function bangs(){
    return d('M-43 -26 Q-53 -81 -15 -95 Q0 -102 17 -96 C43 -90 48 -49 40 -28 Q37 -23 30 -21 Q36 -35 28 -51 Q17 -59 10 -69 Q12 -55 5 -43 L2 -40 L0 -42 Q-8 -38 -14 -53 L-15 -61 Q-21 -52 -26 -40 Q-28 -47 -26 -51 Q-35 -38 -25 -25 L-33 -29 L-38 -21Z',cap,1)+
      d('M0 -93 Q-13 -90 -11 -66 Q-14 -47 4 -40 Q2 -47 6 -55 Q13 -75 0 -93Z',fringe,.74,shadow)+
      d('M-3 -93 Q-27 -81 -33 -54 Q-22 -89 -3 -93 M0 -92 Q9 -101 26 -79 Q10 -91 0 -92 M13 -73 Q13 -51 34 -39 Q16 -57 13 -73',shadow)+
      d('M-40 -33 Q-44 -68 -23 -84 L-33 -61 L-32 -65 Q-39 -56 -40 -33 M4 -89 Q30 -85 37 -59 Q27 -79 4 -89 M-7 -74 Q-10 -47 4 -38 L-3 -59 L-3 -52Z',white)+
      l('M-29 -30 Q-37 -50 -18 -76 M-1 -93 C8 -86 13 -65 6 -37 M-6 -76 Q-3 -49 6 -42 M9 -79 Q16 -66 26 -46 M-9 -82 Q-23 -58 -9 -44',lilac,.72)+
      l('M38 -60 C39 -33 53 -21 61 -30 M-26 -81 Q-39 -63 -43 -44 Q-53 -27 -63 -33',edge,.95)
  }
  function profileCap(){
    return d('M-42 -41 C-49 -84 -9 -108 20 -89 Q47 -76 44 -44 L37 -48 L39 -43 Q32 -48 25 -65 Q24 -54 14 -46 Q20 -52 17 -62 Q11 -46 14 -38 Q18 -27 23 -25 L15 -28 Q11 -15 23 -12 Q9 -10 6 -17 L9 -8 Q5 2 11 14 C-13 -6 -22 -8 -34 -13 Q-25 -15 -24 -18 Q-35 -20 -41 -28Z',cap,1)+
      d('M24 -86 Q3 -56 14 -25 Q7 -36 5 -44 Q0 -29 11 -22 Q4 -19 6 -16 Q-9 -16 -13 -41Z',silk)+
      d('M26 -71 Q32 -56 42 -51 Q39 -75 24 -83Z M10 -90 Q-19 -83 -32 -50 Q-19 -93 10 -90',white)+
      l('M13 -87 Q0 -65 10 -22 M22 -84 Q21 -55 37 -44 M-10 -82 Q-43 -62 -37 -37 Q-42 -26 -55 -39 M-13 -43 Q-1 -22 6 -17 Q4 -8 8 9',shadow,.9)
  }
  const fall=()=>pair(()=>d('M2 -33 C10 5 50 63 28 89 Q19 108 36 130 Q15 122 17 101 Q-1 118 19 148 Q-4 133 -7 112Z',silk,.84,shadow)+
    l('M17 43 C40 71 14 82 30 126 M12 0 C13 45 35 87 9 118 M11 30 Q3 71 12 88',shadow,.8))
  const bed=d('M-34 -53 Q-47 -65 -35 -103 C-44 -127 -18 -126 -24 -143 Q-10 -139 -17 -130 C-6 -137 12 -133 19 -142 Q23 -131 13 -124 Q32 -131 39 -122 C23 -129 5 -96 6 -78Z',silk,.89)+
    l('M-32 -75 C-10 -88 -36 -147 12 -129 Q23 -125 26 -139 M-22 -75 Q-24 -112 9 -117 M-29 -55 Q-48 -84 -39 -98',shadow,.88)
  const horns=pair(s=>g(supine&&s<0?'scale(.75 1)':'scale(1)',horn()))
  let rear='',over=''
  if(back){
    rear=pair(cascade)+fall()
    over=horns+d('M-43 -46 Q-39 -100 1 -95 Q46 -97 43 -41 C42 10 26 26 45 64 Q30 57 20 37 Q23 62 35 70 Q16 64 6 45 L0 55 Q-15 42 -16 14 Q-29 38 -26 50 Q-49 31 -43 -46Z',cap,1)+
      pair(s=>g('rotate('+(s*.75*bob)+' 15 -32) scale(1 1.17)',
         d('M22 -59 C46 15 16 45 28 78 C40 121 85 104 77 156 Q74 141 62 135 C75 154 56 163 62 175 Q50 164 56 151 Q47 166 31 155 Q50 149 26 126 Q-5 90 3 24 Q2 76 7 109 Q-6 83 0 16Z',locks,.88,edge)+
         d('M20 -1 C3 72 71 75 45 123 Q61 81 18 62 Q-4 49 20 -1 M39 105 C66 121 38 148 59 151 Q45 147 61 134 C73 124 57 114 39 105Z',silk,.74,shadow)+
         d('M12 27 Q16 82 38 89 Q31 86 29 80 Q77 114 63 134 Q59 117 42 115 Q20 107 12 27 M21 88 Q29 120 43 132 Q22 125 21 88',white)+
         l('M22 -52 Q42 35 24 44 M24 70 C33 93 64 93 64 119 Q62 156 77 154 M42 144 Q72 151 50 175 M3 46 Q3 103 36 116',shadow,.76))+
       d('M3 -91 Q32 -85 24 -45 Q34 11 49 31 Q25 21 22 -6 Q10 -44 9 -61Z',silk,.71,shadow)+
       l('M1 -89 Q17 -56 5 19 M8 -91 Q35 -61 14 9 M32 -70 Q25 36 55 52 M34 -64 Q32 -12 48 -3 Q64 4 67 -10 M30 -64 Q30 -9 43 5',shadow,.88))+crest
  }else if(profile){
    rear=(supine?bed:g('translate(0 0) scale(-1 1)',cascade(-1)+d('M7 -36 C46 2 9 45 48 89 Q19 89 33 125 Q30 113 33 103 Q54 119 37 146 Q47 125 24 110 Q30 135 13 145 Q18 130 13 120 Q6 83 0 61Z',silk,.81,edge)+l('M31 51 C49 89 3 99 27 124 M18 -5 C4 85 75 60 55 116 M11 23 Q26 115 7 126',shadow,.77)))+g('translate(11 5) scale(.54 .94)',horn())
    over=profileCap()+g('translate(19 -1) scale(-1 1)',horn())+
      d('M-29 -63 Q-14 -56 -3 -65 L-9 -57 Q-20 -57 -29 -63Z',shadow)+
      d('M-39 -65 C-28 -57 -8 -55 -2 -67 Q-10 -51 -24 -52 Q-38 -51 -39 -38 Q-43 -51 -39 -65Z',silk,.71,shadow)+
      g('translate(33 2) scale(-1.06 1)',ear())+
      g('translate(32 1) scale(-1 1)',pendant())+
      g('translate(34 0) scale(-1 1)',jewel)+g('translate(13 0) scale(-1 1)',crest)
  }else{
    rear=supine?bed:pair(cascade)
    over=horns+bangs()+pair(()=>ear()+temple()+pendant())+crest+jewel
  }
  return {behind:defs+rear,front:over,type:'gpt'}
}
