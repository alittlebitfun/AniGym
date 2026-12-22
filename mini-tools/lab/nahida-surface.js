import * as T from 'three'
import {movements} from '../../mini/movements.js'
// Region masks live in bind space. They follow skinning even where the
// original model has a separate sleeve, skirt, or shin guard.
const groups=['quad','ham','glutes','calf','hip','biceps','triceps','shoulder','rear','cuff','lat','upper','serratus','abs','side','spine','chest','neck','jaw']
const masks=Object.fromEntries(movements.map(m=>[m.id,m.areas]))
Object.assign(masks,{1:['biceps'],2:['calf'],3:['upper'],4:['shoulder']})
const declarations=`
uniform float strength,side,onMat;
uniform float regions[19];
varying vec3 anchor;
varying vec3 viewN;
float oval(vec3 v,vec3 center,vec3 r){
 return 1.-smoothstep(.7,1.15,length((v-center)/r));
}
`
const shade=`
 vec3 v=vec3(abs(anchor.x),anchor.y,anchor.z);
 float a=0.;
 #ifdef FABRIC
 vec3 n=normalize(viewN)*(gl_FrontFacing?1.:-1.);
 float light=dot(n,normalize(vec3(-.32,.81,.47)));
 float glow=pow(1.-clamp(n.z,0.,1.),3.5)*smoothstep(.22,.84,light);
 outgoingLight*=mix(vec3(.76,.76,.84),vec3(1.045,1.045,1.06),smoothstep(-.24,.12,light));
 outgoingLight+=glow*.075*vec3(.98,1.,.83);
 #endif
 #ifdef BODY
 if(strength>0.){
 a=max(a,regions[0]*oval(v,vec3(.057,.45,.066),vec3(.075,.172,.105)));
 a=max(a,regions[1]*oval(v,vec3(.055,.45,-.053),vec3(.065,.159,.08)));
 a=max(a,regions[2]*oval(v,vec3(.064,.587,-.061),vec3(.088,.096,.084)));
 a=max(a,regions[3]*oval(v,vec3(.04,.2,-.012),vec3(.059,.102,.073)));
 a=max(a,regions[4]*oval(v,vec3(.108,.575,.017),vec3(.076,.092,.14)));
 a=max(a,regions[5]*oval(v,vec3(.137,.786,.025),vec3(.064,.055,.038)));
 a=max(a,regions[6]*oval(v,vec3(.138,.775,-.022),vec3(.069,.062,.046)));
 a=max(a,regions[7]*oval(v,vec3(.092,.835,.001),vec3(.053,.056,.06)));
 a=max(a,max(regions[8],regions[9])*oval(v,vec3(.079,.819,-.038),vec3(.066,.061,.048)));
 a=max(a,regions[10]*oval(v,vec3(.066,.746,-.048),vec3(.048,.08,.052)));
 a=max(a,regions[11]*oval(v,vec3(.047,.795,-.031),vec3(.076,.068,.05)));
 a=max(a,regions[12]*oval(v,vec3(.072,.738,.022),vec3(.038,.066,.073)));
 a=max(a,regions[13]*oval(v,vec3(.025,.686,.084),vec3(.066,.081,.072)));
 a=max(a,regions[14]*oval(v,vec3(.076,.685,.02),vec3(.046,.078,.099)));
 a=max(a,regions[15]*oval(v,vec3(.014,.731,-.04),vec3(.045,.135,.084)));
 a=max(a,regions[16]*oval(v,vec3(.041,.788,.06),vec3(.056,.061,.066)));
 a=max(a,regions[17]*oval(v,vec3(.012,.875,.022),vec3(.049,.036,.055)));
 }
 #endif
 #ifdef FACE
 a=regions[18]*oval(v,vec3(.056,.938,.052),vec3(.026,.025,.039));
 #endif
 if(side!=0.&&anchor.x*side>.003)a*=.22;
 outgoingLight=mix(outgoingLight,vec3(1.,.24,.11),a*.62*strength);
 #include <opaque_fragment>
`
export function materials(ctx,unis){
 const regions={value:new Float32Array(groups.length)},onMat={value:0}
 for(const [i,o] of ctx.nodes.entries()){
  if(!o?.isMesh)continue
  const source=o.material,map=source.map
  o.frustumCulled=false
  if(map)map.anisotropy=4
  const mat=o.material=new T.MeshBasicMaterial({map,side:T.DoubleSide,alphaTest:.46,name:source.name})
  source.dispose()
  const cloth=i>349||i<340
  const body=i===337||i>=353
  const floor=i===337||i===339||i>=350
  const inner=i===354||i===356
  const flags=(cloth?'#define FABRIC\n':'')+(body?'#define BODY\n':'')+(i===340?'#define FACE\n':'')
  mat.customProgramCacheKey=()=>flags+floor+inner
  mat.onBeforeCompile=s=>{
   Object.assign(s.uniforms,{regions,onMat,strength:unis.strength,side:unis.side})
   s.vertexShader=declarations+s.vertexShader.replace('#include <defaultnormal_vertex>','#include <defaultnormal_vertex>\nviewN=normalize(transformedNormal); anchor=position;')
   if(floor)s.vertexShader=s.vertexShader.replace('#include <project_vertex>',`
    vec4 world= modelMatrix*vec4(transformed,1.);
    if(onMat>.5) world.y=max(${inner?'.004':'.002'},world.y);
    vec4 mvPosition=viewMatrix*world;
    gl_Position=projectionMatrix*mvPosition;
   `)
   s.fragmentShader=flags+declarations+s.fragmentShader.replace('#include <opaque_fragment>',shade)
  }
 }
 let previous
 return (p,id)=>{
  onMat.value=+!!p.mat
  if(previous===id)return
  previous=id;regions.value.fill(0)
  for(const name of masks[id]||[]){const i=groups.indexOf(name);if(i>=0)regions.value[i]=1}
 }
}
