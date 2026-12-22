// Pitch-preserving overlap-add for the two practice speeds. Place each window
// from its absolute beat time, so local waveform alignment never accumulates drift.
// Both channels must use the same splice point to preserve the stereo image.
function align(input,output,at,ideal,last,fade,radius){
 let best=ideal,score=-Infinity
 function search(lo,hi,step,stride){
  let energy=1e-10
  for(let i=0;i<fade;i+=stride)energy+=output[at+i]**2
  for(let p=lo;p<=hi;p+=step){
   let cross=0,sum=energy
   for(let i=0;i<fade;i+=stride){
    const sample=input[p+i]
    cross+=sample*output[at+i]
    sum+=sample*sample
   }
   const similarity=2*cross/sum-.04*Math.abs(p-ideal)/radius
   if(similarity>score){score=similarity;best=p}
  }
 }
 const lo=Math.max(0,ideal-radius),hi=Math.min(last,ideal+radius)
 search(lo,hi,6,7)
 score=-Infinity
 search(Math.max(lo,best-6),Math.min(hi,best+6),1,3)
 return best
}

// Render only a few hundred milliseconds at a time. Carry the overlapping
// samples across blocks before handing any channel to a Web Audio source.
export function* musicBlocks(context,original,speed,offset=0){
 if(speed===1){yield {data:original,at:0};return}
 const {sampleRate:hz,numberOfChannels:channels,length}=original
 const hop=Math.round(hz*.024),fade=Math.round(hz*.012),radius=Math.round(hz*.009)
 const input=Array.from({length:channels},(_,i)=>original.getChannelData(i))
 const mix=Float32Array.from({length:fade},(_,i)=>.5-.5*Math.cos(Math.PI*i/(fade-1)))
 const block=16*hop,total=Math.round(length/speed),first=Math.round(offset*hz)
 const output=input.map(()=>new Float32Array(block+fade))
 for(let start=first;start<total;start+=block){
  const count=Math.min(block,total-start)
  for(let i=0;i<count;i+=hop){
   const at=start+i,size=Math.min(hop+fade,total-at,length)
   if(at>first&&size<=fade)break // already written by the previous window
   const last=length-size
   const ideal=Math.max(0,Math.min(last,Math.round(at*speed-size*(1-speed)/2)))
   const overlap=at===first?0:fade
   const pos=overlap?align(input[0],output[0],i,ideal,last,fade,radius):ideal
   for(let c=0;c<channels;c++){
    const src=input[c],dst=output[c]
    for(let j=0;j<overlap;j++)dst[i+j]+=(src[pos+j]-dst[i+j])*mix[j]
    dst.set(src.subarray(pos+overlap,pos+size),i+overlap)
   }
  }
  const data=context.createBuffer(channels,count,hz)
  for(let c=0;c<channels;c++){
   data.copyToChannel(output[c].subarray(0,count),c)
   output[c].copyWithin(0,block)
  }
  yield {data,at:start/hz}
 }
}
