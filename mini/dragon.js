// Interlaced monogram, in a twelve-unit square, reused at embroidery scale.
export function knot(color='#584670'){
 const loop='<path d="M-1.84 1.06V-3.37L.34-4.63A2.78 2.78 0 0 1 4.51-2.25"/>'
 return '<g fill="none" stroke="'+color+'" stroke-width="1.03" stroke-linejoin="round" stroke-linecap="round">'+
   Array.from({length:6},(_,i)=>'<g transform="rotate('+60*i+')">'+loop+'</g>').join('')+'</g>'
}

const g=(tr,s)=>'<g transform="'+tr+'">'+s+'</g>'
const path=(d,f,c='none',w=1)=>'<path d="'+d+'" fill="'+f+'" stroke="'+c+'" stroke-width="'+w+'"/>'
const line=(d,c,w)=>path(d,'none',c,w)
const round=n=>Math.round(n*100)/100
const plum='#463458',lilac='#9980b0'
function colors(id){
 const key='drake'+id
 let defs=''
 const ramp=(name,stops,axis='x2="0" y2="1"')=>{
   defs+='<linearGradient id="'+key+name+'" '+axis+'>'+stops.map((c,i)=>'<stop offset="'+round(i/(stops.length-1))+'" stop-color="'+c+'"/>').join('')+'</linearGradient>'
   return 'url(#'+key+name+')'
 }
 const skin=ramp('wing',['#82719e','#ad94c9','#d5c2e9','#f8ecff','#eadbf4'])
 const rib=ramp('bone',['#fffaff','#c7b6d8','#fef7ff','#c1accd'])
 const shell=ramp('shell',['#f5e9ff','#d3bfec','#c6afd9','#f8ecff'])
 const glaze=ramp('glaze',['#e3d4eb','#fffaff','#f1e5ff','#cfbae3','#a38cba'],'x2="1" y2=".25"')
 return {skin,rib,shell,glaze,defs:'<defs>'+defs+'</defs>'}
}
// Each wing flexes at the carpal joint. The lighter fingers sit in front
// of the scalloped membrane and taper to the ends of its three panels.
function wing(C){
 return path('M20 -89 Q38 -65 48 -86 Q57 -100 60 -115 Q98 -86 102 18 Q91 -19 73 -10 Q70 -6 67 2 Q63 -34 46 -22 Q40 -20 36 -9 Q37 -44 22 -56Z',C.skin,plum,1.05)+
   path('M60 -109 Q83 -72 98 -5 Q90 -17 85 -16 Q81 -52 60 -98 Q76 -41 71 -13 Q69 -12 68 -9 Q68 -54 58 -93 Q50 -51 42 -34 L39 -46 L51 -89Z','#a18aba')+
   path('M62 -96 Q82 -52 83 -17 L77 -14 Q81 -44 62 -96 M57 -92 Q62 -54 53 -28 Q54 -62 57 -92 M51 -74 Q45 -45 39 -33 L39 -44Z','#e1cff1')+
   path('M39 -18 Q48 -32 56 -24 Q48 -27 39 -18 M71 -10 Q83 -25 96 -3 Q80 -20 71 -10','#fff8ff')+
   path('M59 -105 C70 -71 74 -30 67 2 Q68 -45 57 -101 Q54 -55 36 -9 Q49 -54 54 -101Z',C.rib,'#765c91',.66)+
   line('M58 -102 Q72 -42 67 -7 M55 -98 Q50 -54 40 -25','#fffcff',.87)+
   path('M19 -91 C37 -73 44 -86 52 -104 L56 -120 L60 -112 Q69 -100 76 -94 L77 -89 L84 -84 L81 -84 Q103 -38 102 18 C98 -37 78 -80 60 -99 Q57 -100 54 -94 Q40 -64 19 -79Z',C.rib,plum,1.02)+
   path('M20 -83 Q41 -68 55 -100 Q44 -72 29 -78 M64 -104 Q89 -77 97 -27 Q88 -75 64 -99 M56 -116 L56 -103 L53 -103Z',lilac)+
   line('M22 -89 Q43 -72 55 -105 M58 -109 Q73 -97 80 -86 M83 -79 Q97 -51 99 -25','#fff',1.65)+
   line('M49 -95 Q53 -98 54 -92 M54 -102 Q57 -100 61 -104 M66 -104 L64 -100 M70 -101 L68 -96 M74 -97 L72 -92','#b6a0c8',.65)
}
// The tail runs through three cubic sections. Cross-sections give the
// scale rows a continuous direction even through the tight curl at the tip.
function tail(C,t){
 const sway=5*Math.sin(1.8*t),wave=6*Math.sin(1.8*t-.8)
 const arcs=[
  [[1,-5,15],[47,10,23],[83+sway,70,16],[55+sway,105,13]],
  [[55+sway,105,13],[33+sway,132,10],[-36+wave,104,10],[-54+wave,140,7]],
  [[-54+wave,140,7],[-68+wave,163,5],[-45+wave,180,2],[-34+wave,164,0]]]
 const at=(a,u)=>a[0].map((_,i)=>a[0][i]*(1-u)**3+3*a[1][i]*u*(1-u)**2+3*a[2][i]*u*u*(1-u)+a[3][i]*u**3)
 const slices=[]
 for(const [k,a] of arcs.entries()){
   const n=[19,20,13][k]
   for(let j=0;j<n+(k===2);j++){
     const u=j/n,[x,y,r]=at(a,u),left=at(a,u-.002),right=at(a,u+.002)
     const dir=Math.atan2(right[1]-left[1],right[0]-left[0])
     slices.push(f=>round(x+f*r*Math.sin(dir))+','+round(y-f*r*Math.cos(dir)))
   }
 }
 const strip=(a,b)=>'M'+slices.map(p=>p(a)).join('L')+'L'+slices.map(p=>p(b)).reverse().join('L')+'Q-18,-25 '+slices[0](a)+'Z'
 let spikes='',scales=''
 for(let n=3;n<21;n+=2){
  const a=slices[n],b=slices[n+1],c=slices[n+2]
  spikes+=path('M'+a(.8)+'Q'+b(1.22)+' '+c(1.31)+'Q'+b(1.04)+' '+c(.85),C.rib,plum,.68)
 }
 for(let n=0;n<45;n++){
   const a=slices[n],b=slices[n+1]
   for(let j=0;j<4;j++){
     const x=-1+.5*j
     scales+=n%2?'M'+a(x)+'Q'+b(x+.02)+' '+b(x+.25)+'Q'+a(x+.47)+' '+a(x+.5):'M'+b(x)+'Q'+b(x+.22)+' '+a(x+.25)+'Q'+b(x+.3)+' '+b(x+.5)
   }
 }
 return spikes+path(strip(-1,1),C.shell,plum,.94)+path(strip(-.94,.72),C.glaze)+
  path(strip(-.45,-.12),'#fffaff')+line(scales,'#bba6ce',.39)+
  line('M'+slices.slice(2,39).map(p=>p(.83)).join('L'),'#ecdefa',.96)
}
export function dragonParts(p,rot,t){
 const wings=p.gear?.top==='gpt',train=p.gear?.bottom==='gpt'
 // Fold the appendages away for mat work and tuck the tail behind a chair.
 if((!wings&&!train)||Math.abs(rot)>45||p.back&&!p.frontShoes)return {}
 const C=colors(p.artId)
 const side=p.side>.55, folded=p.seated||side, lean=Math.max(0,rot)
 const hip='translate('+p.hip.join(' ')+')'
 const spread=folded ? .8 : 1.01
 const fold=3*Math.sin(2.15*t)
 const sail=wings?wing(C):''
 const pair=(side?[-1]:[-1,1]).map(s=>g('scale('+s+' 1) translate(22 -92) rotate('+round(fold+(side?12:0))+') scale('+spread+' '+(folded ? .84 : 1)+') translate(-22 92)',sail)).join('')
 const cape=wings?g(hip+' rotate('+round(rot)+') translate(0 -8)',pair):''
 const length=Math.max(.56,1-lean*.013)
 const curl=train&&!p.seated?g(hip+' scale('+(side||p.back?-1:1)+' '+round(length)+')',tail(C,t)):''
 return {defs:C.defs,cape,curl}
}
