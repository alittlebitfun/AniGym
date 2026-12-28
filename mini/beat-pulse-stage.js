// The scenery and glyphs are drawn locally. Positions come from the playback
// clock, never from the number of frames rendered.
const clamp=x=>Math.min(1,Math.max(0,x))
const mix=(a,b,t)=>a+(b-a)*t
const hues=['#44f1da','#70dfff','#ffb391','#ff78ac']
const icons={
 dot:'M-15 0A15 15 0 1 0 15 0A15 15 0 1 0-15 0 M-7 0A7 7 0 1 0 7 0A7 7 0 1 0-7 0',
 release:'M-19 -12L-13 -18L0 -5L13 -18L19 -12L0 7Z M-18 11H18V17H-18Z',
 step:'M-8 -9 Q-10 -20 1 -20 Q12 -19 10 -6 L7 5 Q-3 1 -7 4 Z M-7 9 L6 10 L6 15 Q5 21 -1 20 Q-9 20 -7 9Z',
 low:'M-17 2L-17 -8Q-17 -13 -12 -13L-10 -13L-10 -3L-7 -3L-7 -16L-1 -16L-1 -5L2 -5L2 -15L8 -15L8 -4L11 -4L11 -12L15 -12Q19 -12 18 -6L16 5L10 11L9 16H-9V11L-18 3Z M-14 -1L0 -1L6 5L-4 4L-8 7Z',
 high:'M0 -21L19 -4L11 2L0 -8L-11 2L-19 -4Z M0 -2L17 13L10 19L0 10L-10 19L-17 13Z',
 dodge:'M-18 -12L-10 -18L0 -7L10 -18L18 -12L0 5Z M-15 6L-10 2L0 11L10 2L15 6L0 20Z',
 lift:'M-19 9Q-5 8 0 -15Q5 8 19 9Q9 25 0 13Q-9 25 -19 9Z'
}
const paths={}
export function glyph(k){return '<svg viewBox="-25 -25 50 50" focusable="false" aria-hidden="true"><path fill="currentColor" fill-rule="evenodd" d="'+icons[k]+'"/></svg>'}
function line(c,x,y,v,w,ink,width=1){
 c.strokeStyle=ink;c.lineWidth=width;c.beginPath();c.moveTo(x,y);c.lineTo(v,w);c.stroke()
}
function poly(c,a,color){
 c.fillStyle=color;c.beginPath()
 for(let j=0;j<a.length;j+=2)c.lineTo(a[j],a[j+1])
 c.closePath();c.fill()
}
function rect(c,x,y,w,h,r,ink){
 c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=ink;c.fill()
}
function circle(c,x,y,r,ink){
 c.fillStyle=ink;c.beginPath();c.arc(x,y,r,0,2*Math.PI);c.fill()
}
function grad(c,y,h,colors){
 const g=c.createLinearGradient(0,y,0,h)
 colors.forEach(([p,t])=>g.addColorStop(p,t))
 return g
}
function world(c,w,h,mid,y,lift){
 const dye=lift?'#a481fc':'#ff865e'
 c.fillStyle=grad(c,0,y,[[0,'#11142e'],[.43,lift?'#3e4189':'#392b73'],[.77,lift?'#a385d9':'#9e5492'],[1,lift?'#91cbfb':'#ffae72']])
 c.fillRect(0,0,w,y+1)
 for(let i=1;i<132;i++){
  const x=(i*.61803398875%1)*w,v=(i*i*.3071%1)*y
  circle(c,x,v,i%4===0?1.15:.54,i%3?'#ffffff90':'#ffeda2')
  if(i%16===0){line(c,x-4,v,x+4,v,'#fff9');line(c,x,v-5,x,v+5,'#fff9')}
 }
 const r=Math.min(w*.14,y*.55),sy=y-r*.53
 const glow=c.createRadialGradient(mid,sy,0,mid,sy,2.85*r)
 glow.addColorStop(0,dye+'dd');glow.addColorStop(1,dye+'00')
 circle(c,mid,sy,2.85*r,glow)
 circle(c,mid,sy,r,grad(c,sy-r,sy+r,[[0,lift?'#fffde4':'#fff4b1'],[1,lift?'#a1defd':'#ff715d']]))
 for(let i=0;i<4;i++){c.fillStyle=lift?'#aaa4f570':'#f271805f';c.fillRect(mid-r,sy+r*(i*.16-.07),r*2,1+r*.025*i)}
 for(let i=0;i<2;i++){
  c.beginPath();c.ellipse(mid,sy,r*(1.56+i*.12),r*(.31+i*.02),-.22,0,Math.PI*2)
  c.strokeStyle=i?'#fffffc50':'#fffee5ad';c.lineWidth=i?1:1.6;c.stroke()
 }
 for(let j=0;j<3;j++){
  const path=[0,y+2]
  for(let i=0;i<62;i++){
   const x=w*i/60,s=Math.min(1,Math.abs(x-mid)/(.37*w))
   const top=y-y*(.02+s*(.33-.09*j))*(1+.25*Math.sin(i*.61+j*5)+.2*Math.sin(i*1.3))
   path.push(x,top)
  }
  poly(c,[...path,w,y+2],['#593a8880','#4b387eac','#312665cf'][j])
 }
 const u=Math.max(4,w/160)
 for(let i=0;i<162;i++){
  const x=i*u,m=Math.min(1,Math.abs(x-mid)/(.34*w))
  const H=y*m*(.065+.2*(Math.sin(105*i)+1)*.5)
  const t=y-H
  c.fillStyle=i%3?'#211f4c':'#282659'
  c.fillRect(x,t,u+1,H+3)
  if(i%6===0)line(c,x+u/2,t-11,x+u/2,t,'#333369',1.3)
  for(let q=t+3;q<y-2;q+=5){
   c.fillStyle=i%5?'#ffaf9857':'#8dbaf55e';c.fillRect(x+2,q,u*.38,1.1)
  }
 }
 c.fillStyle=grad(c,y,h,[[0,lift?'#575aa4':'#673c84'],[.23,'#30285a'],[.83,'#121331'],[1,'#0d1128']])
 c.fillRect(0,y,w,h-y)
 for(let i=0;i<176;i++){
  const v=i*.618%1
  let x=(i*i*.47731%1)*w
  line(c,x,y+v*v*h*.66,x+w*(.01+.045*(i%4)),y+v*v*h*.66,i%2?'#af88ff28':'#58d8fa27',1.2)
 }
}
export function createStage(canvas,mode){
 const c=canvas.getContext('2d',{alpha:false}),lift=mode==='lift'
 const sky=document.createElement('canvas')
 let w=0,h=0,dpr,mid,y,hit,narrow,bottom,near,far
 const size=()=>{
  const box=canvas.getBoundingClientRect()
  w=box.width;h=box.height
  if(!w||!h)return
  dpr=Math.min(window.devicePixelRatio||1,2,2100/w)
  canvas.width=sky.width=Math.round(w*dpr);canvas.height=sky.height=Math.round(h*dpr)
  c.scale(dpr,dpr)
  narrow=w<=740&&h>w*.73
  mid=w*.5;y=h*(narrow?.39:.295);hit=h*.824
  near=w*(lift?(narrow?.46:.228):(narrow?.927:.595))
  far=near*(lift?.45:.275)
  bottom=h
  const bg=sky.getContext('2d');bg.scale(dpr,dpr);world(bg,w,h,mid,y,lift)
 }
 const lanes=lift?1:4
 const x=(i,p)=>mid+(i/lanes-.5)*mix(far,near,p)
 const Y=p=>mix(y,hit,p)
 const coord=dt=>dt<0?1-dt*.27:Math.pow(clamp(1-dt/6),1.53)
 function band(a,b,u,v,col){poly(c,[x(a,u),Y(u),x(b,u),Y(u),x(b,v),Y(v),x(a,v),Y(v)],col)}
 function chip(pos,dt,kind,color,dir){
  const p=coord(dt),z=clamp(p)
  const cx=x(pos,p),cy=Y(p)
  const width=Math.min(near/lanes*.77*mix(.42,1,z),h*(lift?.31:.24))
  const height=Math.min(width*(lift?.36:.61),h*(narrow?.082:.098)*mix(.58,1,z)),r=height*.235
  c.save();c.translate(cx,cy)
  c.globalAlpha*=clamp((6-dt)*1.85)
  c.shadowBlur=18*z;c.shadowColor=color
  rect(c,-width/2,-height/2+3,width,height,r,'#101329')
  c.shadowBlur=0
  rect(c,-width/2,-height/2,width,height,r,grad(c,-height/2,height/2,[[0,'#fff'],[.34,color],[1,color]]))
  c.lineWidth=1.3;c.strokeStyle='#ffffffe6';c.stroke()
  c.fillStyle='#122241'
  if(kind==='step')c.rotate(dir*.16)
  const s=height*.018
  c.scale(s*dir,s)
  paths[kind]??=new Path2D(icons[kind])
  c.fill(paths[kind],'evenodd')
  c.restore()
 }
 function draw(beat,notes,pressed=0,still=false){
  if(!w||!h)return
  c.drawImage(sky,0,0,w,h)
  const B=(bottom-y)/(hit-y)
  const pulse=still?.28:.5+.5*Math.cos(beat*Math.PI*2)
  band(0,lanes,0,B,'#131434ed')
  for(let i=0;i<lanes;i++){
   const color=lift?'#bdadff':hues[i]
   band(i,i+1,0,B,color+(pressed&(1<<i)?'55':'0d'))
   const lit=notes.find(n=>n.lane&(1<<i)&&beat>=n.beat&&beat-n.beat<Math.max(.48,n.hold))
   if(lit)band(i,i+1,.44,1,color+'28')
  }
  for(let k=0;k<=lanes;k++){
   const edge=k===0||k===lanes
   const col=lift?'#baaeff':k?'#ff9fb7':'#67fff4'
   if(edge){c.shadowBlur=12;c.shadowColor=col}
   line(c,x(k,0),y,x(k,B),bottom,edge?col:k===2?'#d9dcff7f':'#dfedff42',edge?2.5:1.3)
   c.shadowBlur=0
  }
  for(let i=-1;i<7;i++){
   const dt=i-beat+Math.floor(beat),u=coord(dt)
   if(u>B||dt>6)continue
   line(c,x(0,u),Y(u),x(lanes,u),Y(u),'#edeaff32')
   for(const j of [0,lanes])line(c,x(j,u)+(j?4:-4),Y(u),x(j,u)+(j?13:-13),Y(u),'#d0f4ffcc',1.5)
  }
  c.save()
  c.shadowBlur=13;c.shadowColor='#d2eaff'
  line(c,x(0,1)-6,hit,x(lanes,1)+6,hit,'#fff',2+pulse*1.6)
  c.restore()
  for(let i=0;i<lanes;i++){
   const col=lift?'#d5c9ff':hues[i],cx=x(i+.5,1)
   const r=Math.min(h*.045,near/lanes*.18)
   c.beginPath();c.ellipse(cx,hit,r*1.38,r*.45,0,0,Math.PI*2)
   c.fillStyle='#121f42';c.fill();c.strokeStyle=col;c.lineWidth=2.6;c.stroke()
  }
  for(let j=notes.length-1;j>=0;j--){
   const n=notes[j],dt=n.beat-beat
   if(dt>6||dt<-n.hold-.48)continue
   for(let i=0;i<lanes;i++){
    if(!(n.lane&(1<<i)))continue
    const col=lift?(n.kind==='dot'?'#ffe299':'#91efff'):n.kind==='dodge'?'#e7f987':hues[i]
    if(n.hold&&dt+n.hold>0){
     const u=coord(dt+n.hold),v=coord(Math.max(0,dt))
     band(i+.25,i+.75,u,v,col+'8f')
     band(i+.45,i+.55,u,v,'#ffffffbd')
    }
    if(dt<0){
     const f=clamp(1-(Math.max(0,-dt-n.hold))/.48)
     const cx=x(i+.5,1)
     c.save();c.globalAlpha=f
     c.beginPath();c.ellipse(cx,hit,(1.2-f*.6)*Math.min(near/lanes*.46,h*.12),h*.032*(2-f),0,0,Math.PI*2);c.strokeStyle=col;c.lineWidth=3;c.stroke()
     for(let j=0;j<6;j++){
      const d=j*.62+.1
      circle(c,cx+Math.cos(d)*h*.11*(1-f),hit-Math.sin(d)*h*.14*(1-f),f*3.6,col)
     }
     c.restore()
    }
    if(dt>=0||-dt<n.hold)chip(i+.5,Math.max(dt,0),n.kind,col,i<2?-1:1)
   }
  }
 }
 return {draw,size}
}
