// VRM uses an unlit fallback for MToon. Restore restrained cel shading
// using the skinned normal. Keep the original colour, texture and alpha
// path and avoid changing ordinary unlit glTF illustrations or PBR assets.
export function importToon(glb){
 const {json,associations}=glb.parser
 const legacy=json.extensions?.VRM?.materialProperties
 glb.scene.traverse(o=>{
  const m=o.material
  if(!o.isSkinnedMesh||!o.geometry.attributes.normal||!m?.isMeshBasicMaterial)return
  const i=associations.get(m)?.materials
  if(!json.materials?.[i]?.extensions?.VRMC_materials_mtoon&&legacy?.[i]?.shader!=='VRM/MToon')return
  if(/face|iris|highlight|eyeline|eyelash|eyebrow|mouth/i.test(m.name))return
  m.onBeforeCompile=shader=>{
   const varying='varying vec3 vToonNormal;\n'
   shader.vertexShader=varying+shader.vertexShader.replace('#include <defaultnormal_vertex>',`#include <defaultnormal_vertex>
    vToonNormal = transformedNormal;`)
   shader.fragmentShader=varying+shader.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
    vec3 n = vToonNormal * inversesqrt(max(dot(vToonNormal,vToonNormal),0.00001));
    float key = dot(n, vec3(-.42,.62,.66)) * (gl_FrontFacing ? 1.0 : -1.0);
    float weight = smoothstep(.18,.8,max(diffuseColor.r,max(diffuseColor.g,diffuseColor.b)));
    vec3 shade = mix(vec3(.56,.60,.72),vec3(.92,.91,.91),smoothstep(.09,.38,key));
    diffuseColor.rgb *= mix(vec3(1.),shade,.32+.68*weight);`)
  }
 })
}
