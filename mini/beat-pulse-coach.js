import {pose,props} from './poses.js'
import {body} from './body.js'
import {gear} from './gear.js'
import {resolve2D} from './characters.js'

let serial=0
const rad=Math.PI/180
const ease=x=>.5-.5*Math.cos(Math.PI*Math.min(1,Math.max(0,x)))
const color=['#51e7e2','#ff87b8']
const along=([x,y],s,d,a)=>[x+s*d*Math.cos(a*rad),y+d*Math.sin(a*rad)]
const pulse=(d,hold,up,down)=>d<0?ease(1+d/up):1-ease((d-hold)/down)

function seated(beat,t,notes,calm){
  const p=pose('5128',0)
  const breath=Math.sin(1.6*t)
  p.el=[[-55,-51],[55,-51]]
  p.wr=[[-37,-6],[37,-6]]
  p.handLength=[.74,.74]
  p.headAngle=1.1*breath
  for(const q of [p.neck,...p.sh])q[1]-=1.5*breath
  let u=0
  if(!calm)for(const n of notes){
    if(n.kind==='lift')u=Math.max(u,pulse(beat-n.beat,n.hold||0,.15,.55))
  }
  // Only the guide rises; the seated pelvis and both heels stay planted.
  const glow='#60eedc'
  const base=props('5128',0,p)+
    '<g fill="none" stroke="'+glow+'"><ellipse cy="34" rx="77" ry="13" stroke-width="10" opacity="'+(.1+.22*u)+'"/>'+
    '<ellipse cy="34" rx="77" ry="13" stroke-width="3" opacity="'+(.45+.55*u)+'"/></g>'
  const front='<g stroke="'+glow+'" fill="none" stroke-linejoin="round" stroke-linecap="round">'+
    '<path d="M-77 34a77 13 0 0 0 154 0" stroke-width="3" opacity="'+(.4+.6*u)+'"/>'+
    [-1,1].map(s=>'<g transform="scale('+s+' 1) translate(0 '+(-21*u)+')" opacity="'+u+'">'+
      '<path d="M75 26Q97 19 95 -10" stroke-width="12" opacity=".18"/>'+
      '<path d="M75 26Q97 19 95 -10M84 -1L95 -13L106 -2" stroke="#12385a" stroke-width="9" opacity=".7"/>'+
      '<path d="M75 26Q97 19 95 -10M84 -1L95 -13L106 -2" stroke-width="5"/></g>').join('')+'</g>'
  return {p,base,front}
}

// Two rigid leg bones, with most knee flexion pointing toward the viewer.
// Project the bend onto the screen; its remaining component is depth.
function knee(a,b,s){
  const dx=b[0]-a[0],dy=b[1]-a[1],dist=Math.hypot(dx,dy)
  const mid=(110*110-108*108+dist*dist)/(2*dist)
  const bend=s*.19*Math.sqrt(Math.max(0,110*110-mid*mid))
  return [a[0]+(mid*dx+bend*dy)/dist,a[1]+(mid*dy-bend*dx)/dist]
}
function standing(beat,t,notes,calm,fit,rest){
  const limbs=[0,1].map(()=>({tap:0,wide:0,air:0,punch:0,high:0,out:0}))
  let dodge=0
  if(!calm)for(const n of notes){
    const d=beat-n.beat,h=n.hold||0
    if(n.kind==='dodge'){
      dodge=Math.max(dodge,pulse(d,h,.66,.6))
      continue
    }
    for(let i=0;i<2;i++){
      const outer=n.lane&(i?8:1)
      if(!outer&&!(n.lane&(i?4:2)))continue
      const m=limbs[i]
      if(n.kind==='step'){
        const u=pulse(d,h+.09,.54,.52)
        m.tap=Math.max(m.tap,u)
        if(outer)m.wide=Math.max(m.wide,u)
        // Weight transfer leads contact; never lift either foot during a hold.
        const lift=d<0?pulse(d+.27,0,.27,.27):pulse(d-h-.36,0,.27,.25)
        m.air=Math.max(m.air,lift)
      }else if(n.kind==='high'||n.kind==='low'){
        const u=pulse(d,h,.44,.52)
        m.punch=Math.max(m.punch,u)
        if(n.kind==='high')m.high=Math.max(m.high,u)
        if(outer)m.out=Math.max(m.out,u)
      }
    }
  }
  const l=limbs[0],r=limbs[1]
  const move=(1-dodge)*(1-.7*Math.max(l.out,r.out))*((r.tap-l.tap)*8+(r.wide-l.wide)*12+(r.punch-l.punch)*4)
  const bounce=calm?2+1.6*Math.sin(t*1.6):3+3*Math.cos(beat*Math.PI*2)
  const y=11+bounce+44*dodge+4*Math.max(l.wide,r.wide)
  const p=pose('',0)
  p.hip=[move,y];p.neck=[move,y-128];p.headAngle=move*.085
  p.hands=['fist','fist'];p.frontShoes=true
  let base='<ellipse cy="235" rx="126" ry="8" fill="#253461" opacity=".21"/>'
  for(let i=0;i<2;i++){
    const s=i?1:-1,m=limbs[i],k=1-dodge
    const foot=44+(m.wide*53-m.tap*11)*k-17*dodge
    const lift=20*m.air*k*(1-m.tap**4)
    p.leg[i]=[move+s*25,y]
    p.an[i]=[s*foot,218-lift]
    p.kn[i]=knee([move+s*20,y],p.an[i],s)
    const sway=calm?0:3*s*Math.sin(Math.PI*beat)
    p.sh[i]=[move+s*46,y-118-3*m.high*k]
    const shoulder=[move+s*(46-fit.shoulder),p.sh[i][1]+fit.drop]
    // Follow the circular path around the shoulder and elbow. Interpolating
    // wrist coordinates directly makes the arm telescope on the return.
    const upper=76+sway+rest*(1-m.punch)*1.5-((21+sway)*m.punch+39*m.out+65*m.high)*k
    const lower=-55+sway+rest*(1-m.punch)*128-((38+sway)*m.punch-78*m.out+5*m.high+32*m.high*m.out)*k
    p.el[i]=along(shoulder,s,76,upper)
    p.wr[i]=along(p.el[i],s,68,lower)
    if(m.tap>0)base+='<ellipse cx="'+s*foot+'" cy="231" rx="34" ry="7" fill="'+color[i]+'" opacity="'+m.tap*k*.8+'"/>'
    if(m.punch>0){
      const [x,y]=along(p.wr[i],s,14,lower)
      base+='<circle cx="'+x+'" cy="'+y+'" r="24" fill="'+color[i]+'" fill-opacity=".25" stroke="'+color[i]+'" stroke-width="3" opacity="'+m.punch*k+'"/>'
    }
  }
  return {p,base,front:''}
}

export function createPulseCoach(svg,mode,accessory){
  const lift=mode==='lift',id='pulseCoach'+(++serial)
  const kit=gear(),{fit}=resolve2D(kit)
  const seatBox=kit.top==='gpt'?'-155 -254 310 434':'-131 -254 262 434'
  svg.setAttribute('viewBox',lift?seatBox:'-230 -267 460 521')
  svg.setAttribute('preserveAspectRatio','xMidYMid meet')
  let frame,rest,position,changedAt
  return ({beat=0,now=0,notes=[],calm=false})=>{
    // Keep the music clock independent of rebuilding the detailed SVG costume.
    const tick=Math.floor(now*30)
    if(tick===frame&&calm===rest&&Math.abs(beat-position)<.055)return
    if(rest!==undefined&&calm!==rest)changedAt=now
    const blend=changedAt==null||now<changedAt?1:ease((now-changedAt)/.36)
    frame=tick;rest=calm;position=beat
    const {p,base,front}=lift?seated(beat,now,notes,calm):standing(beat,now,notes,calm,fit,calm?blend:1-blend)
    p.gear=kit;p.accessory=accessory
    svg.innerHTML=base+body(id,p,now)+front
  }
}
