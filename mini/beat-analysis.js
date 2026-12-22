// Tempo and phase in source seconds. All samples stay in the browser.
// At 200 frames/s retain low-frequency attacks as well as snare and hat transients.
const fps=200
function features(samples,rate){
 const frames=Math.floor(samples.length*fps/rate)
 const loud=new Float32Array(frames),flux=new Float32Array(frames)
 // Short-time log spectral flux. Downsample with a box filter before the
 // window so this costs the same on 44.1 and 48 kHz recordings.
 const n=512,real=new Float32Array(n),imag=new Float32Array(n),prev=new Float32Array(n/2)
 const rev=new Uint16Array(n),win=new Float32Array(n),cs=new Float32Array(n),sn=new Float32Array(n)
 for(let i=0;i<n;i++){
  rev[i]=(rev[i>>1]>>1)|((i&1)*n/2)
  cs[i]=Math.cos(2*Math.PI*i/n);sn[i]=Math.sin(2*Math.PI*i/n)
  win[i]=(1-cs[i])*.5
 }
 const stride=Math.max(1,Math.round(rate/10000)),mono=new Float32Array(Math.floor(samples.length/stride)+n)
 for(let i=0;i<mono.length-n;i++){
  let sum=0
  for(let j=0;j<stride;j++)sum+=samples[i*stride+j]
  mono[i+n/2]=sum/stride
 }
 for(let j=0;j<frames;j++){
  const pos=Math.round(j*rate/fps/stride)
  let power=0
  for(let i=0;i<n;i++){
   const x=mono[pos+i]*win[i]
   real[rev[i]]=x;power+=x*x
  }
  loud[j]=Math.sqrt(power/n)
  imag.fill(0)
  for(let half=1;half<n;half*=2){
   for(let k=0;k<n;k+=2*half)for(let i=0;i<half;i++){
    const a=k+i,b=a+half,t=i*n/(2*half)
    const x=cs[t]*real[b]-sn[t]*imag[b],y=sn[t]*real[b]+cs[t]*imag[b]
    real[b]=real[a]-x;imag[b]=imag[a]-y
    real[a]+=x;imag[a]+=y
   }
  }
  for(let i=0;i<n/2;i++){
   const v=Math.log1p(2*Math.sqrt(real[i]**2+imag[i]**2))
   flux[j]+=Math.max(0,v-prev[i])
   prev[i]=v
  }
 }
 const peaks=[]
 for(let j=1;j<flux.length-1;j++){
  const value=flux[j]**1.5
  if(value<=.02||flux[j]<flux[j-1]||flux[j]<=flux[j+1])continue
  const last=peaks.at(-1)
  if(last&&j-last.frame<35){
   if(value<=last.value)continue
   peaks.pop()
  }
  peaks.push({frame:j,value})
 }
 return {loud,peaks}
}
function pulse(peaks,bpm){
 const step=2*Math.PI*bpm/(60*fps)
 let x=0,y=0
 for(const {frame,value} of peaks){
  x+=value*Math.cos(step*frame)
  y+=value*Math.sin(step*frame)
 }
 return {bpm,power:Math.hypot(x,y),phase:Math.atan2(y,x)/step/fps}
}
export function analyse(samples,rate){
 const {loud,peaks}=features(samples,rate)
 let peak=0
 for(const x of loud)peak=Math.max(peak,x)
 if(peak<.0005||peaks.length<5)throw Error('no-beats')
 const energy=[]
 for(let i=0;i<loud.length;i+=fps/4){
  let sum=0
  for(let j=i;j<Math.min(loud.length,i+fps/4);j++)sum+=loud[j]**2
  energy.push(Math.sqrt(sum/(fps/4))/peak)
 }
 // A broad pulse search followed by fine tuning avoids cumulative drift.
 const mass=peaks.reduce((s,p)=>s+p.value,0)
 const candidates=[]
 for(let i=600;i<=2000;i++)candidates.push(pulse(peaks,i/10))
 const best=candidates.sort((a,b)=>b.power-a.power)[0]
 let main=best
 for(let i=-10;i<=10;i++){
  const p=pulse(peaks,best.bpm+i/100)
  if(p.power>main.power)main=p
 }
 // A stronger subdivision is common in pop. Prefer the slower pulse when
 // there is also clear support on alternate beats. Keep the option to override.
 if(main.bpm>=150){
  const half=pulse(peaks,main.bpm/2)
  if(half.power>main.power*.30||main.bpm>184)main=half
 }
 const rounded=Math.round(main.bpm)
 // Accept an integer tempo only when rounding preserves the pulse over
 // the full recording. A .07 BPM error adds hundreds of ms on a long song.
 const bpm=Math.abs(rounded-main.bpm)<.08&&pulse(peaks,rounded).power>=main.power*.90
  ?rounded:Number(main.bpm.toFixed(2))
 const hit=pulse(peaks,bpm)
 const duration=samples.length/rate,beat=60/bpm
 // Estimate local drift in overlapping 16-beat windows. Ignore ambiguous
 // breakdowns and taper both ends so the song and the score finish together.
 const anchors=[{at:0,offset:0}]
 for(let at=8*beat;at<duration-4*beat;at+=8*beat){
  const nearby=peaks.filter(p=>Math.abs(p.frame/fps-at)<8*beat)
  const local=pulse(nearby,bpm)
  const confidence=local.power/(nearby.reduce((n,p)=>n+p.value,0)||1)
  const delta=local.phase-hit.phase
  const shift=delta-beat*Math.round(delta/beat)
  const offset=confidence>.18&&Math.abs(shift)<beat*.18?shift:0
  anchors.push({at,offset})
 }
 anchors.push({at:duration,offset:0})
 // The rising edge in a centred spectral window precedes the audible attack.
 return {bpm,phase:hit.phase+.012,confidence:hit.power/mass,energy,duration,anchors}
}
