import {menswear} from './male-kit.js'
import * as T from 'three'
import {resolve3D} from '../../mini/characters.js'
import {movements} from '../../mini/movements.js'
// Generate the shader from the same target regions as the course diagram.
const region={quad:'quad',glutes:'glute',ham:'ham',hip:'hip',calf:'calf',biceps:'biceps',
 triceps:'triceps',shoulder:'delt',rear:'cuff',lat:'lat',upper:'back',chest:'chest',
 side:'flank',abs:'core',spine:'spine',serratus:'serratus',cuff:'cuff'}
const extraMasks=movements.filter(m=>m.extended).map(m=>{
 const mask=m.areas.map(k=>region[k]).reduce((a,b)=>'max('+a+','+b+')')
 return 'else if(e=='+Number(m.id)+')heat='+mask+';'
}).join('\n')
export const unis={exercise:{value:0},strength:{value:1},side:{value:0}}
const pattern=kit=>`
uniform float strength;
uniform float side;
uniform int exercise;
varying vec3 rest;
varying vec3 orient;
float pad(vec3 p,vec3 center,vec3 radii){
 return 1.-smoothstep(.72,1.05,length((p-center)/radii));
}
float band(float d,float w){return 1.-smoothstep(w-.0012,w+.0012,abs(d));}
vec3 suit(){
 vec3 p=vec3(abs(rest.x),rest.y,rest.z);
 float x=p.x,y=p.y,z=p.z;
 ${kit?menswear(kit):`
 vec3 milk=vec3(.855,.825,.987),ink=vec3(.089,.061,.183),iris=vec3(.32,.20,.60),lilac=vec3(.58,.45,.86);
 vec3 base=milk;
 float seamSide=abs(orient.x), heat=0.;
 if(x>.52||y>1.382)return vec3(1.,.68,.56);
 if(y<1.004){
  base=mix(ink,iris,0.17+.16*smoothstep(.1,.94,y));
  float rail=x-.047-.062*smoothstep(.42,.86,y);
  float cut=seamSide*smoothstep(-.01,.01,rail);
  base=mix(base,iris,cut);
  base=mix(base,lilac,band(rail-.005,.0022)*smoothstep(.2,.5,y)*(1.-smoothstep(.81,.9,y)));
  if(y>.94) base=mix(iris,ink,.54);
  if(y<.18)base=milk;
 }else if(x>.139){
  float seam=abs(z+.007);
  base=mix(milk,iris,smoothstep(.018,.02,seam)*smoothstep(1.279,1.32,y));
  if(x>.49)base=ink;
  if(x>.495 && x<.5)base=lilac;
 }else{
  float cut=abs(z+.026)-(.044+.025*smoothstep(1.1,1.29,y))+.046*smoothstep(1.25,1.35,y);
  base=mix(milk,iris,(1.-smoothstep(-.002,.002,cut))*smoothstep(.055,.102,x));
  if(y>1.34||y<1.039)base=iris;
  if(z<0.){
   // Continuous piping follows the front panels under the arms.
   float edge=.074+.011*smoothstep(1.05,1.19,y)-.018*smoothstep(1.22,1.34,y);
   float panel=smoothstep(.016,.052,-z)*smoothstep(1.034,1.055,y)*(1.-smoothstep(1.32,1.341,y));
   base=mix(base,mix(milk,iris,smoothstep(edge-.003,edge+.003,x)),panel);
   base=mix(base,lilac,panel*band(x-edge+.006,.0019));
   base=mix(base,iris,.33*band(x,.005));
   base=mix(base,ink,.63*band(x,.0016));
  }
  if(rest.x<0. && z<-.06){
   vec2 badge=vec2(x-.052,y-1.268);
   float radius=length(badge);
   if(abs(radius-.011-.003*cos(6.*atan(badge.y,badge.x)))<.003)base=ink;
  }
 }
 `}
 if(strength<=0.)return base;
 // Analytic masks in rest space. The skinning shader moves the markings with
 // the garment, including under rotation, flexion and changes of active side.
 float quad=max(pad(p,vec3(.067,.705,-.047),vec3(.068,.163,.066)),pad(p,vec3(.113,.715,.001),vec3(.046,.143,.058)));
 float glute=pad(p,vec3(.078,.882,.068),vec3(.084,.091,.07));
 float hip=pad(p,vec3(.127,.891,.018),vec3(.046,.083,.077));
 float ham=pad(p,vec3(.074,.692,.043),vec3(.067,.148,.052));
 float calf=pad(p,vec3(.06,.372,.062),vec3(.053,.131,.044));
 float biceps=pad(p,vec3(.234,1.312,-.026),vec3(.099,.043,.056));
 float delt=pad(p,vec3(.144,1.306,.001),vec3(.061,.057,.066));
 float cuff=pad(p,vec3(.096,1.277,.042),vec3(.052,.046,.049));
 float blades=pad(p,vec3(.062,1.238,.051),vec3(.042,.061,.048));
 float trap=pad(p,vec3(.036+.42*(y-1.225),1.222,.045),vec3(.037,.11,.047));
 float back=max(blades,trap);
 // Fan outward from the sternum towards the shoulder.
 float across=clamp(x/.116,0.,1.);
 float pecHeight=1.235+.038*across*across;
 float pecSpan=.044-.024*across*across;
 float chest=(1.-smoothstep(.52,1.06,abs(y-pecHeight)/pecSpan))*
   smoothstep(.002,.023,x)*(1.-smoothstep(.103,.134,x))*smoothstep(.02,.065,-z);
 float flank=pad(p,vec3(.089,1.073,-.047),vec3(.048,.115,.087));
 float core=pad(p,vec3(.025,1.086,-.097),vec3(.059,.113,.057));
 float triceps=pad(p,vec3(.236,1.291,.029),vec3(.086,.054,.034));
 float lat=pad(p,vec3(.076,1.152,.024),vec3(.044,.112,.055));
 float spine=pad(p,vec3(.035,1.104,.04),vec3(.057,.176,.052));
 float serratus=pad(p,vec3(.095,1.183,-.03),vec3(.034,.074,.075));
 int e=exercise;
 if(e==9101)heat=biceps;
 else if(e==9102)heat=max(max(back,biceps),pad(p,vec3(.076,1.152,.024),vec3(.044,.112,.055)));
 else if(e==9104)heat=max(blades,delt*.72);
 else if(e==9105)heat=max(cuff,.46*delt);
 else if(e==9108)heat=max(blades,back*.58);
 else if(e==9107)heat=max(max(quad,glute),delt);
 else if(e==9106)heat=max(max(quad,calf),max(delt,glute));
 else if(e==1197||e==9103||e==0)heat=max(quad,glute);
 else if(e==2258)heat=max(glute,calf);
 else if(e==3004)heat=max(glute,max(quad,ham));
 else if(e==4420)heat=max(quad,pad(p,vec3(.092,.879,-.059),vec3(.055,.083,.043)));
 else if(e==3411||e==791)heat=max(hip,glute);
 else if(e==795||e==10462)heat=ham;
 else if(e==2471)heat=max(glute,ham);
 else if(e==5481)heat=max(quad,ham);
 else if(e==2922||e==1)heat=biceps;
 else if(e==3120||e==1377||e==2)heat=calf;
 else if(e==8188)heat=max(calf,pad(p,vec3(.05,.224,.026),vec3(.044,.079,.049)));
 else if(e==5128||e==3225||e==3)heat=max(back,e==3225?cuff:0.);
 else if(e==4395)heat=max(blades,pad(p,vec3(.052,1.313,.025),vec3(.065,.054,.044)));
 else if(e==2941)heat=max(trap,pad(p,vec3(.095,1.183,-.03),vec3(.034,.074,.075)));
 else if(e==659)heat=max(chest,pad(p,vec3(.236,1.291,.029),vec3(.086,.054,.034)));
 else if(e==3848)heat=max(back,pad(p,vec3(.076,1.152,.024),vec3(.044,.112,.055)));
 else if(e==5042)heat=max(blades,cuff);
 else if(e==8617||e==6754)heat=max(cuff,pad(p,vec3(.084,1.262,.044),vec3(.046,.045,.05)));
 else if(e==8652)heat=max(delt,blades);
 else if(e==3413)heat=max(delt,chest);
 else if(e==3414)heat=max(chest,back);
 else if(e==4580)heat=max(max(core,back),pad(p,vec3(.033,1.104,.04),vec3(.042,.145,.052)));
 else if(e==1241)heat=max(max(flank,core),max(glute,pad(p,vec3(.035,1.104,.04),vec3(.043,.106,.049))));
 else if(e==276)heat=max(core,flank);
 else if(e==133)heat=max(flank,hip);
 else if(e==9977)heat=max(core,pad(p,vec3(.047,1.151,-.083),vec3(.057,.046,.066)));
 else if(e==5062||e==5063)heat=pad(p,vec3(.017,1.356,-.019),vec3(.037,.052,.045));
 else if(e==4)heat=delt;
 ${extraMasks}
 if(e!=5062&&e!=5063&&e!=9977&&e!=276&&e!=4580&&e!=1241)heat*=smoothstep(.002,.013,x);
 if(abs(side)>.5&&side*rest.x<0.)heat=0.;
 vec3 warm=mix(vec3(.95,.035,.052),vec3(1.,.34,.068),heat*.78);
 return mix(base,warm,heat*strength);
}
`
export function outfit(root,kit){
 const {hair}=resolve3D(kit)
 const face=[]
 root.traverse(obj=>{
  if(!obj.isMesh)return
  obj.frustumCulled=false
  const old=obj.material,n=old.name
  if(n.includes('Shoes_')){obj.visible=false;return}
  if(n.includes('_Body_')){
    const m=new T.MeshStandardMaterial({roughness:.82,side:T.DoubleSide})
    m.onBeforeCompile=s=>{
      Object.assign(s.uniforms,unis)
      s.vertexShader='varying vec3 rest; varying vec3 orient;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nrest=position;orient=normal;')
      s.fragmentShader=pattern(kit)+s.fragmentShader.replace('#include <color_fragment>','diffuseColor.rgb=suit();')
    }
    obj.material=m
  }else if(n.includes('Hair_')&&kit){
    const shades=hair.colors
    obj.material=new T.MeshStandardMaterial({color:shades[Number(n.endsWith('Streak'))],side:T.DoubleSide,roughness:.66})
  }else if(n.includes('Hair_')){
    obj.material=new T.MeshStandardMaterial({color:hair.colors[0],side:T.DoubleSide,roughness:.61})
  }else{
    if(obj.morphTargetInfluences)face.push(obj)
    const mat=new T.MeshBasicMaterial({color:old.color,map:old.map,side:T.DoubleSide,transparent:old.transparent,depthWrite:!old.transparent,alphaTest:old.transparent?.02:old.alphaTest})
    if(n.includes('_Face_'))mat.onBeforeCompile=s=>{
      Object.assign(s.uniforms,unis)
      s.vertexShader='varying vec3 cheek;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\ncheek=position;')
      s.fragmentShader='varying vec3 cheek;uniform int exercise;uniform float strength;\n'+s.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
        ${kit?`
        // Suppress only the small baked gloss spot beneath the closed lip.
        vec3 lipOffset=(cheek-vec3(.00046,1.419,-.092))/vec3(.009,.005,.011);
        float spot=1.-smoothstep(.68,1.12,length(lipOffset));
        vec3 matte=mix(vec3(.86,.59,.437),vec3(.92,.666,.502),smoothstep(-.8,.45,-lipOffset.y));
        diffuseColor.rgb=mix(diffuseColor.rgb,matte,spot*smoothstep(.28,.41,diffuseColor.b));
        `:''}
        if(exercise>=9201&&exercise<=9203){
          vec3 offset=vec3(abs(cheek.x),cheek.yz)-${kit?'vec3(.059,1.452,-.065)':'vec3(.066,1.432,-.046)'};
          float glow=1.-smoothstep(.45,1.1,length(offset/vec3(.029,.028,.037)));
          diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.,.19,.042),glow*strength*.76);
        }`)
    }
    if(n.includes('Iris')&&hair.teal){
      // Retain the sample's pupil, rim and catchlight, shifting blue slightly toward teal.
      mat.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <map_fragment>', `#include <map_fragment>
        diffuseColor.g+=.32*max(0.,diffuseColor.b-diffuseColor.g);`)}
    }else if(n.includes('Iris')&&!kit)mat.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <map_fragment>', '#include <map_fragment>\nfloat v=max(diffuseColor.r,diffuseColor.b);diffuseColor.rgb=mix(vec3(.034,.012,.072),vec3(.64,.33,.98),v);')}
    obj.material=mat
  }
 })
 return face
}
