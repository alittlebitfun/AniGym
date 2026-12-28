// Only a small, embedded PNG can enter a note's image URL, including via backup.
function png(s){
 if(s==='')return true
 if(typeof s!=='string'||s.length>160000||!/^data:image\/png;base64,iVBORw0KGgo[A-Za-z0-9+/]*={0,2}$/.test(s))return false
 try{
  const b=atob(s.slice(22))
  const size=i=>b.charCodeAt(i)*256+b.charCodeAt(i+1)
  let data=false
  for(let i=33;i<b.length-12;){
   const key=b.slice(i+4,i+8)
   if(key==='acTL'||key==='fcTL'||key==='fdAT')return false
   if(key==='IDAT')data=true
   i+=12+size(i)*65536+size(i+2)
   if(i>b.length-12)return false
  }
  return data&&b.slice(8,16)==='\0\0\0\x0dIHDR'&&
   [16,20].every(i=>!size(i)&&size(i+2)>0&&size(i+2)<=160)&&
   b.endsWith('\0\0\0\0IEND\xaeB\x60\x82')
 }catch{return false}
}

export function validSkins(v){
 return !!v&&typeof v==='object'&&!Array.isArray(v)&&Object.keys(v).length===3&&
  ['style','left','right'].every(k=>Object.hasOwn(v,k))&&
  ['theme','robot','orbs','custom'].includes(v.style)&&png(v.left)&&png(v.right)
}
