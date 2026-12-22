// One definition for the wardrobe, SVG parts and GLB materials. The stored
// values of the three original sets are part of the v1 browser save format.
export const coachKey='ogMini.coach'
export const slots={hair:'发型',top:'上衣',bottom:'下装',shoes:'运动鞋'}
const fields=Object.keys(slots)
const svgParts={spark:false,sea:true,gpt:'gpt'}
const dragonShoes={accent:0x655091,trim:0xb39adc}

// Shader colour names refer to the local palette in lab/male-kit.js.
const materials={
 spark:{
  hair:{colors:[0x292144,0x3bded2],teal:true},
  top:{cloth:'navy',line:'teal',sleeve:'skin',badge:'milk'},
  bottom:{cloth:'vec3(.02,.019,.058)',stripe:'teal',edge:'coral'},
  shoes:{accent:0xe34465,trim:0x40cfc6}
 },
 sea:{
  hair:{colors:[0x121829,0x364367]},
  top:{cloth:'vec3(.018,.057,.224)',line:'milk',sleeve:'cloth',badge:'milk'},
  bottom:{cloth:'vec3(.023,.042,.156)',stripe:'iris',edge:'milk'},
  shoes:{accent:0x345496,trim:0xb39adc}
 },
 gpt:{
  hair:{colors:[0xc6bce4,0xf9f6ff],horns:true},
  top:{cloth:'milk',line:'iris',sleeve:'cloth',badge:'iris'},
  bottom:{cloth:'milk',stripe:'iris',edge:'milk'},
  shoes:dragonShoes
 }
}

function skin(value,label,theme,parts){
 return {value,label,theme,parts:Object.fromEntries(fields.map(key=>{
  const [name,color,svg=theme,material=materials[svg][key]]=parts[key]
  return [key,{name,color,family:svg,svg:svgParts[svg],material}]
 }))}
}
const dragon={
 hair:['龙角银发','#d7d3e7'],top:['龙翼上衣','#b496db'],
 bottom:['龙尾长裤','#8467a5'],shoes:['星云紫','#c4b2ea']
}
export const templates=[
 {
  id:'female',label:'女教练',male:false,wardrobe:'ogMini.gear-v1',model:'./coach.glb',
  fit:{shoulder:11.5,drop:0,upperArm:1,hip:{spark:'#3c3972',sea:'#3b4574',gpt:'#f1e9f6'}},
  // The original female GLB has a single fixed outfit, independent of SVG gear.
  fixed3D:{label:'GPT 龙娘',hair:{colors:[0xd9cef4],horns:true},shoes:dragonShoes},
  skins:[
   skin(false,'元气闪电','spark',{
    hair:['紫色马尾','#543576'],top:['闪电背心','#ff6284'],
    bottom:['拼色长裤','#463a74'],shoes:['珊瑚粉','#ff98a9']
   }),
   skin(true,'DeepSeek 娘','sea',{
    hair:['蓝鲸长发','#6583de'],top:['深海外套','#253776'],
    bottom:['鲸尾长裤','#5781bc'],shoes:['浪花白','#96c8ed']
   }),
   skin('gpt','GPT 龙娘','gpt',dragon)
  ]
 },
 {
  id:'male',label:'男教练',male:true,wardrobe:'ogMini.gear-v1.male',model:'./coach-male.glb',
  fit:{shoulder:8,drop:4,upperArm:1.17,hip:{spark:'#34354a',sea:'#203880',gpt:'#f1e9f6'}},
  skins:[
   skin(false,'疾风闪电','spark',{
    hair:['墨紫短发','#342d57'],top:['闪电短袖','#363858'],
    bottom:['拼色长裤','#463a74'],shoes:['珊瑚粉','#ff98a9']
   }),
   skin(true,'DeepSeek 男版','sea',{
    hair:['黑发眼镜','#1d1d27'],top:['蓝色西装','#223f8c'],
    bottom:['蓝色西裤','#203880'],shoes:['黑皮鞋','#191921']
   }),
   skin('gpt','GPT 龙骑','gpt',dragon)
  ]
 }
]
export const templateFor=male=>templates[male?1:0]
export const skinFor=(template,value)=>template.skins.find(s=>s.value===value)||template.skins[0]
export function cleanGear(raw,male){
 const template=templateFor(male)
 return Object.fromEntries(fields.map(k=>[k,skinFor(template,raw?.[k]).value]))
}
export function readMale(){
 try{return localStorage.getItem(coachKey)===templateFor(true).id}catch{return false}
}
export function loadGear(male){
 try{return cleanGear(JSON.parse(localStorage.getItem(templateFor(male).wardrobe)),male)}
 catch{return cleanGear(null,male)}
}
export function resolve2D(kit){
 const template=templateFor(kit?.male)
 const gear={male:template.male},fit=template.fit
 let hipColor
 for(const key of fields){
  const part=skinFor(template,kit?.[key]).parts[key]
  gear[key]=part.svg
  if(key==='bottom')hipColor=fit.hip[part.family]
 }
 return {gear,fit,hipColor}
}
// A 3D-only choice never changes the SVG wardrobe or the voice. Until one
// is chosen, follow the existing coach setting. Query previews are transient.
const modelKey='ogMini.coach3d'
export const models3D=['female','male','nahida','robin','boothill','phainon']
export function readModel3D(preview){
 if(models3D.includes(preview))return preview
 try{
  const id=localStorage.getItem(modelKey)
  if(models3D.includes(id))return id
 }catch{}
 return readMale()?'male':'female'
}
export function saveModel3D(id){
 if(!models3D.includes(id))return
 try{localStorage.setItem(modelKey,id)}catch{}
}
export function kit3D(id=readModel3D(),preview=false){
 if(id==='phainon'||id==='robin'||id==='boothill'||id==='nahida')return id
 return id==='male'?(preview?{}:loadGear(true)):null
}
export function resolve3D(kit){
 if(kit==='phainon')return {label:'白厄'}
 if(kit==='robin')return {label:'知更鸟·晴歌'}
 if(kit==='boothill')return {label:'波提欧'}
 if(kit==='nahida')return {label:'纳西妲'}
 const template=templateFor(kit)
 if(template.fixed3D)return template.fixed3D
 const result={label:skinFor(template,kit.hair).label}
 for(const key of fields)result[key]=skinFor(template,kit[key]).parts[key].material
 return result
}
export function studioName(preview){
 return resolve3D(preview?{}:kit3D()).label
}

// All skins use the same reference joints. The body adapter fits the sockets;
// the animated wrist and ankle coordinates remain in motion space.
export function fittingPose(kit,turn,accessory){
 const side=turn===1,back=turn===2
 return {hip:[0,0],neck:[0,-128],headAngle:0,side:+side,back,gear:kit,accessory,frontShoes:!side,
  sh:side?[[-10,-118],[10,-118]]:[[-46,-118],[46,-118]],
  el:side?[[3,-50],[4,-50]]:[[-44,-52],[44,-52]],wr:side?[[-4,4],[-3,5]]:[[-58,0],[58,0]],
  leg:side?[[-7,0],[7,0]]:[[-25,0],[25,0]],kn:side?[[0,104],[0,104]]:[[-24,98],[24,98]],
  an:side?[[0,208],[0,208]]:[[-28,208],[28,208]],hand:[90,90],hands:side?['open','open']:['relax','relax'],feet:side?[0,0]:[180,0]}
}
