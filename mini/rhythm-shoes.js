// Coordinates in a shoe's local frame: across, forward from heel contact,
// height above the sole. Mirror the whole projection for the left foot.
const turn=18*Math.PI/180, view=10*Math.PI/180
const ct=Math.cos(turn),st=Math.sin(turn),cv=Math.cos(view),sv=Math.sin(view)
const ink='#272043'
const path=(d,fill,stroke=ink,width=.85)=>`<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${width}"/>`
const line=(d,stroke,width)=>path(d,'none',stroke,width)
const plane=(d,fill)=>path(d,fill,'none',0)

export function shoeProjection(lift){
 const pitch=lift*18*Math.PI/180
 const c=Math.cos(pitch),s=Math.sin(pitch)
 return (x,z,h)=>{
  const depth=z*c-h*s, height=h*c+z*s
  return [x*ct+depth*st,14+(depth*ct-x*st)*sv-height*cv]
 }
}

export function raisedShoe(kit,lift){
 const project=shoeProjection(lift)
 const p=(...point)=>project(...point).map(n=>n.toFixed(2)).join(' ')
 const dress=kit.male&&kit.shoes===true, violet=kit.shoes==='gpt'
 const accent=dress?'#343446':violet?'#b296df':kit.shoes?'#344682':kit.male?'#28405c':'#fe6081'
 const trim=dress?'#595968':violet?'#6c51ac':kit.shoes?'#70b5fb':kit.male?'#46e5da':'#5cdae0'
 const upper=dress?'#242335':'#fffaff',shade=dress?'#161625':'#d3d3eb'
 const rubber=dress?'#181724':violet?'#574879':'#484262'
 // Project the heel, toe spring and upper edge of the midsole independently.
 // The near wall occludes the tread until the sole tilts past the camera.
 const heel=p(-12,0,5)
 const lip=`M${heel} C${p(-12,16,6)} ${p(-16,27,5)} ${p(-15,39,6)}
  C${p(-14,54,9)} ${p(15,54,9)} ${p(15,37,6)}`
 const bottom=`M${p(-12,0,1)} Q${p(-13,21,0)} ${p(-15,37,1)}
  C${p(-14,53,3)} ${p(15,53,3)} ${p(15,37,1)}`
 const outsole=bottom+` Q${p(13,17,0)} ${p(11,0,1)} Q${p(0,-8,2)} ${p(-12,0,1)}Z`
 const midsole=lip+` Q${p(16,39,3)} ${p(15,37,1)}
  C${p(15,53,3)} ${p(-14,53,3)} ${p(-15,37,1)}
  Q${p(-13,21,0)} ${p(-12,0,1)} Q${p(-12,-3,2)} ${heel}Z`
 const shell=lip+` C${p(15,38,15)} ${p(14,12,18)} ${p(11,1,25)}
  Q${p(7,-1,26)} ${p(0,3,23)} Q${p(-7,1,27)} ${p(-11,-3,24)}
  Q${p(-15,-5,19)} ${heel}Z`
 const side=`M${p(-12,0,8)} Q${p(-13,1,18)} ${p(-10,2,23)}
  L${p(-6,8,23)} ${p(-9,28,14)} Q${p(-13,30,13)} ${p(-15,37,9)}Z`
 const toeCap=`M${p(-14,36,10)} C${p(-12,31,14)} ${p(10,31,14)} ${p(14,36,10)}
  Q${p(4,29,15)} ${p(-14,36,10)}Z`
 const tongue=`M${p(-7,7,24)} Q${p(0,4,29)} ${p(7,7,24)}
  L${p(9,30,14)} Q${p(0,28,16)} ${p(-9,30,14)}Z`
 let art=path(outsole,rubber)
 if(lift>.5){
  for(const z of [10,22,34]){
   art+=line(`M${p(-9,z,0)} Q${p(0,z+4,0)} ${p(10,z,0)}`,dress?'#484354':'#9995be',.9)
  }
 }
 art+=path(shell,upper)+plane(side,accent)+
  line(`M${p(-11,1,17)} Q${p(-10,12,12)} ${p(-13,26,11)}`,dress?'#636171':'#fff',1.35)+
  plane(`M${p(7,5,23)} Q${p(13,14,20)} ${p(14,34,12)} L${p(9,30,14)}Z`,accent)+
  plane(`M${p(-12,1,7)} L${p(-11,10,11)} ${p(-13,21,7)}Z`,trim)+
  path(tongue,shade,ink,.55)+
  plane(toeCap,dress?'#444353':'#e1e2f5')
 for(const z of [10,16,22]){
  const top=24-(z-7)*.4
  const d=`M${p(-8,z,top)} L${p(8,z+5,top-2)} M${p(8,z,top)} L${p(-8,z+5,top-2)}`
  art+=line(d,ink,2)+line(d,dress?'#545268':'#fff',1.2)
 }
 if(violet)art+=path(`M${p(0,4,28)}l4 3-4 4-4-4Z`,accent,ink,.7)
 art+=line(`M${p(-14,34,11)} Q${p(0,25,16)} ${p(14,34,11)}`,dress?'#121322':'#9b96b5',.65)+
  line(`M${p(-9,40,11)} Q${p(-5,34,13)} ${p(2,35,13)}`,dress?'#666477':'#fff',1.2)+
  path(midsole,dress?'#272738':'#e8ebff')+line(bottom,rubber,1.55)
 if(!dress)art+=line(`M${p(-11,4,4)} Q${p(-14,23,3)} ${p(-15,32,4)}`,trim,1.8)+
  line(`M${p(-10,45,4)} Q${p(0,51,5)} ${p(11,44,4)}`,'#fff',1.2)
 return art
}
