import {validSkins} from './beat-skin-format.js'
export {validSkins}

const storageKey='ogMini.beatSkins'
export function readSkins(){
 try{
  const saved=JSON.parse(localStorage.getItem(storageKey))
  if(validSkins(saved))return saved
 }catch{}
 return {style:'theme',left:'',right:''}
}

export function saveSkins(config){
 try{
  if(!validSkins(config))return false
  // setItem is atomic. Never delete the previous pair, even on quota errors.
  const {style,left,right}=config
  localStorage.setItem(storageKey,JSON.stringify({style,left,right}))
  return true
 }catch{return false}
}

function fail(code){throw Object.assign(new Error(code),{code})}
function dimensions(w,h){
 if(!w||!h)fail('image')
 if(w>8192||h>8192||w*h>16*1024*1024)fail('size')
}

// Check the container before invoking the decoder. A small compressed file
// can still declare an enormous surface. Never pass active formats to it.
function identify(v){
 const n=v.byteLength,u=i=>v.getUint8(i),le=i=>v.getUint32(i,true)
 const word=i=>String.fromCharCode(u(i),u(i+1),u(i+2),u(i+3))
 if(n>=8&&v.getUint32(0)===0x89504e47&&v.getUint32(4)===0x0d0a1a0a){
  if(word(12)!=='IHDR'||v.getUint32(8)!==13)fail('image')
  dimensions(v.getUint32(16),v.getUint32(20))
  for(let i=33;i+12<=n;){
   const name=word(i+4)
   if(['acTL','fcTL','fdAT'].includes(name))fail('type')
   i+=v.getUint32(i)+12
   if(name==='IEND'&&i===n)return 'image/png'
  }
  fail('image')
 }
 if(n>=12&&word(0)==='RIFF'&&word(8)==='WEBP'){
  if(le(4)+8!==n)fail('image')
  let frame=false
  for(let i=12;i+8<=n;){
   const name=word(i),len=le(i+4),p=i+8
   if(p+len>n)fail('image')
   if(name==='ANIM'||name==='ANMF')fail('type')
   if(name==='VP8X'){
    if(u(p)&2)fail('type')
    dimensions((le(p+4)&0xffffff)+1,(le(p+6)>>>8)+1)
   }
   if(name==='VP8L'||name==='VP8 '){
    if(frame)fail('type')
    if(name==='VP8L')dimensions((le(p+1)&16383)+1,((le(p+1)>>>14)&16383)+1)
    else dimensions(v.getUint16(p+6,true)&16383,v.getUint16(p+8,true)&16383)
    frame=true
   }
   i=p+len+(len&1)
  }
  if(frame)return 'image/webp'
  fail('image')
 }
 if(n>=2&&v.getUint16(0)===0xffd8){
  for(let i=2;i<n&&u(i)===255;){
   while(u(i)===255)i++
   const marker=u(i++),len=v.getUint16(i)
   if(len<2||i+len>n)break
   if(marker===0xe2&&word(i+2)==='MPF\0')fail('type')
   if(marker>=0xc0&&marker<=0xc2){
    dimensions(v.getUint16(i+5),v.getUint16(i+3))
    return 'image/jpeg'
   }
   if(marker===0xda||marker===0xd9)break
   i+=len
  }
  fail('image')
 }
 fail('type')
}

// Scan strips at the source resolution to preserve even tiny, off-centre
// stickers. At most 2 MiB of pixels are read back at once.
function crop(image,ctx){
 const {width:w,height:h}=image,rows=Math.min(h,Math.floor(524288/w))
 ctx.canvas.width=w
 ctx.canvas.height=rows
 let x0=w,x1=-1,y0=h,y1=-1
 for(let y=0;y<h;y+=rows){
  const count=Math.min(rows,h-y)
  ctx.clearRect(0,0,w,rows)
  ctx.drawImage(image,0,y,w,count,0,0,w,count)
  const data=ctx.getImageData(0,0,w,count).data
  for(let r=0;r<count;r++){
   let a=0,b=w-1
   const base=r*w*4+3
   while(a<w&&!data[base+4*a])a++
   if(a===w)continue
   while(!data[base+4*b])b--
   x0=Math.min(x0,a);x1=Math.max(x1,b)
   y0=Math.min(y0,y+r);y1=y+r
  }
 }
 if(x1<0)fail('image')
 return [x0,y0,x1-x0+1,y1-y0+1]
}

export async function prepareSkin(file){
 if(!(file instanceof Blob))fail('type')
 if(file.size>5e6)fail('size')
 if(!file.size)fail('image')
 let image,canvas
 try{
  const mime=identify(new DataView(await file.arrayBuffer()))
  if(file.type&&file.type!==mime)fail('type')
  image=await createImageBitmap(file)
  dimensions(image.width,image.height)
  canvas=document.createElement('canvas')
  const ctx=canvas.getContext('2d',{willReadFrequently:true})
  const [x,y,w,h]=mime==='image/jpeg'?[0,0,image.width,image.height]:crop(image,ctx)
  canvas.width=canvas.height=160
  ctx.imageSmoothingQuality='high'
  const k=152/Math.max(w,h)
  const dw=Math.max(1,Math.round(w*k)),dh=Math.max(1,Math.round(h*k))
  ctx.drawImage(image,x,y,w,h,80-(dw>>1),80-(dh>>1),dw,dh)
  const result=canvas.toDataURL('image/png')
  if(!validSkins({style:'custom',left:result,right:''}))fail('image')
  return result
 }catch(error){
  if(['type','size','image'].includes(error?.code))throw error
  fail('image')
 }finally{
  image?.close()
  if(canvas)canvas.width=canvas.height=0
 }
}
