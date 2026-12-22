import * as T from 'three'
import {movements} from '../../mini/movements.js'
// Region masks live in bind space. They follow skinning even where the
// original model has a separate sleeve, skirt, or shin guard.
const groups=['quad','ham','glutes','calf','hip','biceps','triceps','shoulder','rear','cuff','lat','upper','serratus','abs','side','spine','chest','neck','jaw']
const masks=Object.fromEntries(movements.map(m=>[m.id,m.areas]))
Object.assign(masks,{1:['biceps'],2:['calf'],3:['upper'],4:['shoulder']})
const declarations=`
uniform float strength,side,eyeLine;
uniform float regions[19];
varying vec3 anchor;
varying vec3 viewN;
float oval(vec3 v,vec3 center,vec3 r){
 return 1.-smoothstep(.7,1.15,length((v-center)/r));
}
`
const shade=`
 vec3 v=vec3(abs(anchor.x)*.056,anchor.y*.045,-(anchor.z+.25)*.056);
 float a=0.;
 #ifdef CEL
 // Shape the decoded texture in linear light. Keep the
 // coloured shadows separate from the muscle overlay below.
 vec3 n=normalize(viewN)*(gl_FrontFacing?1.:-1.);
 vec3 key=normalize(vec3(-.59,.68,.44));
 float diffuseKey=dot(n,key);
 float edge=1.-clamp(n.z,0.,1.);
 float lit=smoothstep(.035,.15,diffuseKey);
 float sun=smoothstep(.58,.72,diffuseKey);
 float rim=smoothstep(.61,.92,edge)*smoothstep(.22,.76,dot(n,vec3(.73,.64,0.)));
 vec3 col=outgoingLight;
 float value=dot(col,vec3(.213,.715,.072));
 col=max(vec3(0.),mix(vec3(value),col,1.14));
 #ifdef FACE
 // Soft face planes with a narrow cast shadow at the fringe. Position in
 // the bind pose keeps the shadow registered when the head turns.
 float brow=anchor.y-eyeLine+.24*anchor.x*anchor.x;
 float fringe=smoothstep(.075,.17,brow);
 float cheek=smoothstep(-.32,-.065,diffuseKey);
 float wrap=mix(cheek,1.,smoothstep(.36,.78,n.z));
 wrap=mix(wrap,1.,.42*(1.-smoothstep(.05,.24,abs(anchor.x))));
 col*=mix(vec3(.69,.45,.52),vec3(.96,.84,.80),wrap);
 col*=mix(vec3(1.),vec3(.79,.67,.76),fringe);
 col*=1.-.18*smoothstep(.74,.96,edge);
 #elif defined(SKIN)
 col*=mix(vec3(.63,.39,.44),vec3(.95,.81,.75),lit);
 col*=.91+.09*sun;
 col*=1.-.28*smoothstep(.68,.91,edge);
 #elif defined(HAIR)
 // Keep painted streaks, with a cool underside and a light band through
 // the crown. The head-relative band does not slide on long locks.
 col*=mix(vec3(.34,.39,.59),vec3(.72,.79,.94),lit);
 col+=sun*col*vec3(.22,.17,.10);
 float band=abs(anchor.y-eyeLine-.76+.24*anchor.x*anchor.x+.18*n.x);
 col+=vec3(.14,.14,.17)*(1.-smoothstep(.045,.10,band))*lit*smoothstep(.16,.62,value);
 col*=1.-.50*smoothstep(.60,.90,edge);
 col+=rim*vec3(.24,.17,.105);
 #else
 // Indigo terminator, warm sunlit planes and a fine reflected edge.
 col*=mix(vec3(.28,.29,.46),vec3(.69,.68,.79),lit);
 col*=mix(vec3(1.),vec3(1.20,1.16,1.08),sun);
 float gold=smoothstep(.022,.080,outgoingLight.r-outgoingLight.b)
           *smoothstep(.05,.16,outgoingLight.g)
           *smoothstep(0.,.065,outgoingLight.g-.38*outgoingLight.r);
 float shine=dot(n,normalize(vec3(-.34,.43,.84)));
 #ifdef METAL
 float spec=.72;
 #else
 float spec=0.;
 #endif
 col*=mix(vec3(1.),vec3(1.22,1.,.80),gold);
 col+=mix(vec3(.15,.17,.23)*spec,vec3(.40,.28,.13),gold)*smoothstep(.88,.94,shine);
 col*=1.-.42*smoothstep(.68,.94,edge);
 col+=vec3(.135,.108,.098)*rim;
 #endif
 outgoingLight=col;
 #elif defined(FABRIC)
 vec3 n=normalize(viewN)*(gl_FrontFacing?1.:-1.);
 float light=dot(n,normalize(vec3(-.32,.81,.47)));
 float glow=pow(1.-clamp(n.z,0.,1.),3.5)*smoothstep(.22,.84,light);
 outgoingLight*=mix(vec3(.63,.65,.74),vec3(.98,.978,1.),smoothstep(-.24,.12,light));
 outgoingLight+=glow*.048*vec3(.98,1.,.83);
 #endif
 #ifdef BODY
 if(strength>0.){
 a=max(a,regions[0]*oval(v,vec3(.065,.47,.041),vec3(.092,.125,.082)));
 a=max(a,regions[1]*oval(v,vec3(.055,.45,-.053),vec3(.065,.159,.08)));
 a=max(a,regions[2]*oval(v,vec3(.064,.587,-.061),vec3(.088,.096,.084)));
 a=max(a,regions[3]*oval(v,vec3(.066,.226,.001),vec3(.144,.121,.138)));
 a=max(a,regions[4]*oval(v,vec3(.108,.575,.017),vec3(.076,.092,.14)));
 a=max(a,regions[5]*oval(v,vec3(.137,.786,.025),vec3(.064,.055,.038)));
 a=max(a,regions[6]*oval(v,vec3(.138,.775,-.022),vec3(.069,.062,.046)));
 a=max(a,regions[7]*oval(v,vec3(.092,.835,.001),vec3(.053,.056,.06)));
 a=max(a,max(regions[8],regions[9])*oval(v,vec3(.079,.819,-.038),vec3(.066,.061,.048)));
 a=max(a,regions[10]*oval(v,vec3(.066,.746,-.048),vec3(.048,.08,.052)));
 a=max(a,regions[11]*oval(v,vec3(.047,.795,-.031),vec3(.076,.068,.05)));
 a=max(a,regions[12]*oval(v,vec3(.072,.738,.022),vec3(.038,.066,.073)));
 a=max(a,regions[13]*oval(v,vec3(.025,.695,.070),vec3(.066,.06,.068)));
 a=max(a,regions[14]*oval(v,vec3(.076,.685,.02),vec3(.046,.078,.099)));
 a=max(a,regions[15]*oval(v,vec3(.014,.731,-.04),vec3(.045,.135,.084)));
 a=max(a,regions[16]*oval(v,vec3(.041,.788,.06),vec3(.056,.061,.066)));
 a=max(a,regions[17]*oval(v,vec3(.012,.875,.022),vec3(.049,.036,.055)));
 }
 #endif
 #ifdef FACE
 a=regions[18]*oval(v,vec3(.036,.91,.048),vec3(.046,.023,.043));
 #endif
 if(side!=0.&&anchor.x*side<-.1)a*=.22;
 outgoingLight=mix(outgoingLight,vec3(1.,.24,.11),a*.62*strength);
 #include <opaque_fragment>
`
// Classify only the downloadable PMX packs. Eye art and transparent
// overlays retain their authored colours.
const packs={
 phainon:{ink:[1,5,13,14,20,21,23,30,32],eye:21.65,face:5,hair:[14,15],skin:[1,3],metal:[23,26,33],outfit:13,end:34},
 robin:{ink:[0,11,12,15,21],eye:18.72,face:0,hair:[12],skin:[15,16,17],metal:[14,27,35],outfit:11,end:38},
 boothill:{ink:[0,10,11,14,15,16,20,22,31],eye:21.68,face:0,hair:[31,32],skin:[10],metal:[14,17,18,19,33,34],outfit:11,end:38}
}
function packFlags(pack,i){
 if(i===pack.face)return '#define CEL\n#define FACE\n'
 const skin=pack.skin.includes(i)
 if(!skin&&(i<pack.outfit||i>pack.end))return ''
 if(pack.hair.includes(i))return '#define CEL\n#define HAIR\n'
 const material=skin?'#define SKIN\n':pack.metal.includes(i)?'#define METAL\n':''
 return '#define CEL\n#define BODY\n'+material
}
// The ends of the trim, fingers and ribbons extend past their
// controls. Ease those vertices against the wall after skinning.
function project(vertex,height,extrude=''){
 return 'uniform float wallZ;\n'+vertex.replace('#include <project_vertex>',`
    vec4 world= modelMatrix*vec4(transformed,1.);
    ${height?'world.y=max('+height+',world.y);':''}
    if(wallZ!=0.){
     float sideZ=-sign(wallZ);
     float gap=sideZ*(world.z-wallZ);
     const float margin=.008;
     if(gap<margin)world.z=wallZ+sideZ*(margin*margin/(2.*margin-gap));
    }
    vec4 mvPosition=viewMatrix*world;
    ${extrude}
    gl_Position=projectionMatrix*mvPosition;
   `)
}
// Thin inverted hull on the primary silhouette only. The shells share
// their source geometry, skeleton and facial weights with the original.
function drawInk(mesh,ink){
 const line=new T.SkinnedMesh(mesh.geometry,ink)
 line.bind(mesh.skeleton,mesh.bindMatrix)
 line.morphTargetInfluences=mesh.morphTargetInfluences
 line.frustumCulled=false
 line.renderOrder=2
 mesh.add(line)
}
function makeInk(wallZ,color,width){
 const mat=new T.MeshBasicMaterial({color,side:T.BackSide,depthWrite:false})
 mat.onBeforeCompile=s=>{
  // BackSide flips the normal. Use a small view-space extrusion that
  // scales with the orthographic camera, then bias behind the surface.
  Object.assign(s.uniforms,{wallZ,lineWidth:{value:width}})
  s.vertexShader='uniform float lineWidth;\n'+project(s.vertexShader,.002,`
   mvPosition.xy-=normalize(transformedNormal).xy*lineWidth/projectionMatrix[1][1];
   mvPosition.z-=.0035;
  `)
 }
 return mat
}
export function iceSurface(ctx,unis,ph=false,kit){
 const regions={value:new Float32Array(groups.length)}
 const wallZ={value:0}
 const pack=packs[kit],eyeLine={value:pack?.eye||0}
 const ink=pack&&{
  skin:makeInk(wallZ,0x874e57,.0019),
  hair:makeInk(wallZ,0x39314f,.00235),
  cloth:makeInk(wallZ,0x292339,.0025)
 }
 const faces=[]
 for(const o of ctx.nodes){
  if(!o?.isMesh)continue
  const i=o.userData.pmxMaterialId,mat=o.material
  o.frustumCulled=false
  // Boothill's extra PMX effect masks duplicate base triangles exactly.
  // Without the original effect shader they can overwrite the hat and boots.
  if(mat.opacity===0||(kit==='boothill'&&(i===13||i===23||(i>=26&&i<=30)))){
   o.visible=false;continue
  }
  // The tattoo and choker share triangles with the skin. Respect the
  // decal alpha regardless of texture load order, even after a cache hit.
  if(kit==='phainon'&&(i===3||i===4)){
   mat.transparent=true;mat.depthWrite=false
   mat.polygonOffset=true;mat.polygonOffsetUnits=-1
   mat.forceSinglePass=true
  }
  if(pack?.ink.includes(i)){
   const skin=i===pack.face||pack.skin.includes(i)
   drawInk(o,skin?ink.skin:pack.hair.includes(i)?ink.hair:ink.cloth)
  }
  if(mat.map)mat.map.anisotropy=4
  if(o.morphTargetDictionary)faces.push(o)
  const floor=i>=15&&i!==17&&i!==18,inner=i===25
  const flags=pack?packFlags(pack,i):
   (i>=10&&i!==17&&i!==18?'#define FABRIC\n':'')+(i>=15?'#define BODY\n':'')+([0,10,11,17,38].includes(i)?'#define FACE\n':'')
  mat.customProgramCacheKey=()=>flags+floor+inner
  mat.onBeforeCompile=s=>{
   Object.assign(s.uniforms,{regions,wallZ,eyeLine,strength:unis.strength,side:unis.side})
   s.vertexShader=declarations+s.vertexShader.replace('#include <defaultnormal_vertex>','#include <defaultnormal_vertex>\nviewN=normalize(transformedNormal); anchor=position;')
   s.vertexShader=project(s.vertexShader,floor?(inner?.004:.002):0)
   s.fragmentShader=flags+declarations+s.fragmentShader.replace('#include <opaque_fragment>',shade)
  }
 }
 let previous
 return (p,id,t,phase)=>{
  wallZ.value=Number.isFinite(p.wall)?p.wall:0
  const blink=Math.max(0,1-Math.abs((t+1.38)%4.5-3)/.12)
  const u=(1-Math.cos(phase))*.5
  const weights={'まばたき':blink,'真面目':ph&&id==='3531'?.48:0,'口角上げ':.22,'にやり':.12,'下顎調整':id==='9201'?.32*u:0,
   'あ':id==='9203'?.46*u:0,'い':id==='9202'?.38*u:0,'舌広げ':id==='9201'?.45*u:0}
  for(const mesh of faces)for(const [name,value] of Object.entries(weights)){
   const index=mesh.morphTargetDictionary[name]
   if(index!=null)mesh.morphTargetInfluences[index]=value
  }
  if(previous===id)return
  previous=id;regions.value.fill(0)
  for(const name of masks[id]||[]){const i=groups.indexOf(name);if(i>=0)regions.value[i]=1}
 }
}
