// Both arms use the same right-side coordinate system, mirrored at the torso.
// Arm elevation is continuous, with a small upward glide of the shoulder blade.
export function armPose(lift,socket){
 const [sx,sy]=socket
 const a=.69+1.49*lift, s=Math.sin(a), c=Math.cos(a)
 const x=Math.abs(sx)+2.4*lift, y=sy-5*lift
 const elbow=[x+60*s,y+60*c]
 const fore=-.27+.37*lift-.10*Math.sin(Math.PI*lift)
 const wrist=[elbow[0]+55*Math.sin(fore),elbow[1]-55*Math.cos(fore)]
 return {elbow,wrist,fore,s,c,x,y}
}

function glove(i){
 const [main,mid,shade,light]=i
  ?['#ff567c','#e73568','#942449','#ffabb1']
  :['#35e3df','#12b5c8','#186392','#b1fff4']
 // Thumb on the inside, moulded knuckle pad, folded palm and wrist strap.
 return `<g class="strikeGlove" transform="translate(0 -55)" stroke="#291c44" stroke-width="1.45">
  <path fill="${main}" d="M-9 2 Q-14 -3 -14 -12 C-15 -22 -11 -27 -2 -28 Q12 -30 16 -20 C19 -11 15 -6 12 -2 L9 2Z"/>
  <path fill="${mid}" stroke="none" d="M-12 -14 Q2 -7 15 -20 Q18 -12 11 -4 L9 1 H-9Z"/>
  <path fill="${shade}" stroke="none" d="M-10 -7 Q-1 -1 13 -9 L9 0 H-8Z"/>
  <path fill="${light}" stroke="none" d="M-12 -17 Q-12 -26 -2 -26 Q9 -27 12 -21 Q3 -24 -1 -21 Q-8 -21 -12 -17Z"/>
  <path d="M-7 -22 Q-3 -25 2 -24" fill="none" stroke="#fff" stroke-width="2.3"/>
  <path d="M-11 -4 C-17 -5 -20 -13 -16 -16 C-13 -19 -9 -17 -8 -14 L-5 -10 Q-3 -7 -6 -5" fill="${main}"/>
  <path d="M-15 -13 Q-14 -16 -12 -15" fill="none" stroke="${light}" stroke-width="2"/>
  <path d="M-11 -4 Q0 -2 11 -4 L10 8 Q1 11 -10 8Z" fill="#392c60"/>
  <path fill="${main}" stroke="none" d="M-10 -2 Q1 0 10 -2 L10 4 Q0 7 -10 4Z"/>
  <path fill="#fff" stroke="none" d="M-2 -1 H4 L0 2 H3 L-4 7 L-2 3 H-5Z"/>
 </g>`
}

export function bindArm(root,i,{socket,gear,paint}){
 const male=gear.male,sleeve=gear.top
 const fill=sleeve==='gpt'?paint.satin:sleeve?(male?paint.suitSleeve:paint.ocean):paint.arm
 const shade=sleeve==='gpt'?'#b4a6d1':sleeve?'#161737':male?'#e6a985':'#f4a391'
 const w=male?1.14:1
 // Both outlines sit behind both fills. At the elbow each overlapping
 // segment masks the other's outline, leaving only the outside silhouette.
 const foreShape='M-8 1 Q-10 -13 -10 -22 C-10 -32 -6 -44 -6 -56 H6 C6 -43 11 -30 10 -19 Q10 -5 8 1 Q6 10 -1 8 Q-7 8 -8 1'
 root.setAttribute('transform','scale('+(i?1:-1)+' 1)')
 root.innerHTML=`<g fill="${fill}">
  <g fill="none" stroke="#382441" stroke-width="1.65">
   <path class="upperEdge"/>
   <path class="foreEdge" d="${foreShape}"/>
  </g>
  <path class="bicep"/>
  <path class="underArm" fill="${shade}"/>
  <path class="armLight" fill="none" stroke="#fff" opacity=".65" stroke-width="1.8"/>
  <g class="fore">
   <g transform="scale(${w} 1)">
    <path d="${foreShape}"/>
    <path d="M-7 -5 Q-9 -13 -9 -21 Q-9 -30 -5 -45 C-7 -27 -6 -12 -3 1 Q-6 -1 -7 -5" fill="${shade}" opacity=".65"/>
    <path d="M7 -28 Q9 -20 7 -14" fill="none" stroke="#fff" opacity=".75" stroke-width="1.6"/>
   </g>
   ${glove(i)}
  </g>
 </g>`
 const bicep=root.querySelector('.bicep'),shadow=root.querySelector('.underArm')
 const rim=root.querySelector('.armLight'),forearm=root.querySelector('.fore')
 const upperEdge=root.querySelector('.upperEdge'),foreEdge=root.querySelector('.foreEdge')
 let previous
 return lift=>{
  if(previous===lift)return
  previous=lift
  const {x,y,s,c,elbow:[ex,ey],fore}=armPose(lift,socket)
  // The inside edge is intentionally open against the vest, so the rotating
  // upper arm and the clavicle share one silhouette instead of two end caps.
  const point=(along,across)=>[x+s*along+c*across*w,y+c*along-s*across*w].join(' ')
  const outer=male?'23 -126':'23 -130'
  const inner=male?'32 -96':'29 -100'
  const upperShape=`M${outer} C${male?34:31} ${male?-126:-129} ${point(0,13)} ${point(14,12)}
   C${point(32,12)} ${point(44,9)} ${point(60,8)}
   C${point(71,8)} ${point(70,-8)} ${point(60,-8)}
   Q${point(33,-12)} ${point(20,-11)} Q${point(9,-12)} ${inner}`
  upperEdge.setAttribute('d',upperShape)
  bicep.setAttribute('d',upperShape)
  shadow.setAttribute('d',`M${point(53,-6.7)} Q${point(31,-10)} ${point(17,-10)} L${inner} Q${point(17,-6)} ${point(25,-6)}Z`)
  rim.setAttribute('d',`M${point(10,9)} Q${point(17,10)} ${point(24,9)}`)
  const transform=`translate(${ex} ${ey}) rotate(${fore*180/Math.PI})`
  foreEdge.setAttribute('transform',transform+` scale(${w} 1)`)
  forearm.setAttribute('transform',transform)
  root.dataset.frame=String(Math.round(lift*60))
 }
}
