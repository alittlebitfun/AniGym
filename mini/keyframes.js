// One count is one normalized timeline. The adapters supply the projection,
// contact constraints and layer order, never their own repetition clock.
import {movement,movements} from './movements.js'

const {sin,cos,PI}=Math
const clamp=x=>Math.max(0,Math.min(1,x))
const ease=x=>.5-.5*cos(PI*clamp(x))
const rep=[[0,0],[.5,1],[1,0]]
const pulse=(rise,fall)=>[[0,0],[rise,1],[fall,1],[1,0]]
const hold=stay=>pulse((1-stay)/2,(1+stay)/2)
const floor=pulse(.43,.56)
const still=[[0,1],[1,1]]
const hinge=[[0,0],[1,1]]
const turn={family:'circle',keys:rep,orbit:true}
const stride={family:'walk',keys:rep,stride:true}
const squat={keys:rep,joints:{lean:[[0,32],[0,-.552]]}}
const prone={family:'prone',keys:hold(.21),world:floor}
const seatedBreath={family:'seated',keys:rep,seconds:5,breath:true}

// Each pair of joint ranges is [SVG degrees, rig radians] from rest to
// effort. A world override keeps a previous hold/contact calibration.
// 'seconds' is for uncounted poses only; it never changes the spoken count.
export const timelines={
 '1197':{family:'squat',...squat},'9103':{family:'strength',...squat},
 '9101':{family:'strength',keys:rep,joints:{forearm:[[12,131],[.19,2.36]]}},
 '9102':{family:'strength',keys:rep,joints:{upper:[[84,142],[.04,-.84]],forearm:[[81,87],[.13,.155]]}},
 '9104':{family:'strength',keys:rep},'9105':{family:'strength',keys:rep},
 '9106':{family:'strength',keys:rep,jump:true,joints:{upper:[[13,140],[.23,2.47]],forearm:[[6,154],[.12,2.67]]}},
 '9107':{family:'strength',keys:rep,tap:true,joints:{upper:[[13,124],[.23,2.17]],forearm:[[8,132],[.14,2.30]]}},
 '9108':{family:'strength',keys:rep,joints:{upper:[[153,42],[2.67,.73]],forearm:[[167,158],[2.92,2.76]]}},
 '2258':stride,'3004':stride,'4420':stride,
 '3411':turn,'4395':turn,'8188':{family:'supported',keys:rep,orbit:true,active:1},
 '2941':{family:'wall',keys:rep,joints:{upper:[[31,-31],[-.545,.565]]}},
 '0659':{family:'wall',keys:rep,joints:{lean:[[8,17],[.136,.303]]}},
 '3120':{family:'wall',keys:hold(.19),joints:{heel:[[0,28],[0,.43]]}},
 '2922':{family:'curl',keys:rep,active:-1,joints:{forearm:[[57,-52],[.86,2.33]]}},
 '1377':{family:'wall',keys:hold(.72),seconds:30,world:still,active:-1},
 '0791':{family:'supported',keys:rep,world:hold(.1),active:1,joints:{leg:[[84,60],[.07,.58]]}},
 '0795':{family:'supported',keys:rep,world:hold(.1),active:1,joints:{leg:[[0,78],[0,1.67]]}},
 '5063':{family:'seated',keys:hold(.25)},'9201':seatedBreath,'9202':seatedBreath,'9203':seatedBreath,
 '10462':{family:'seated',keys:hold(.74),seconds:30,world:hinge,settle:2.6,active:1},
 '5128':{family:'seated',keys:hold(.4)},
 '8617':{family:'seated',keys:rep,world:hold(.12),joints:{forearm:[[-38,54],[-.35,.97]]}},
 '5481':{family:'seated',keys:rep,world:hold(.09),alternate:1,active:'alternate'},
 '8652':{family:'seated',keys:rep,world:hold(.09),alternate:1,gain:1.08,active:'alternate'},
 '3848':{family:'row',keys:hold(.45)},
 '4580':{family:'cat',keys:rep},
 '1241':{family:'birdDog',keys:rep,world:floor,alternate:-1,gain:1.18,soft:true},
 '0276':{family:'deadBug',keys:rep,world:floor,alternate:-1,gain:1.08,soft:true},
 '0133':{family:'plank',keys:hold(.81),seconds:20,world:still,active:-1},
 '2471':{family:'bridge',keys:hold(.2),world:floor,joints:{hip:[[-90,-111],[1.52,2.118]]}},
 '6754':{family:'rotation',keys:rep,world:floor,joints:{forearm:[[0,87],[.127,1.372]]},active:1},
 '3414':{family:'openBook',keys:rep,world:floor},'3413':{family:'arc',keys:rep,world:floor},
 '5042':{...prone,bent:true},'3225':prone,
 '9977':{family:'breath',keys:rep,world:pulse(.423,.427)},
 '5062':{family:'tuck',keys:hold(.4),world:pulse(.267,.667)}
}
// Shared effort ranges in degrees. Angles are measured from the hanging
// arm, in the movement plane. Press follows squat, not the other way round.
const armTracks={
 '8431':[14,163,7,174],'8633':[73,154,169,183],'0426':[73,154,169,183],
 '0310':[8,87,14,93],'0978':[8,87,14,93],
 '0334':[13,85,6,78],'0907':[13,85,6,78],
 '0313':[6,9,12,131],'4063':[6,9,12,131],
 '0333':[-44,-44,39,-42],'3899':[5,-43,10,12],
 '8654':[166,166,36,178]
}
for(const m of movements.filter(m=>m.extended)){
 const {id,side}=m,angles=armTracks[id]
 const ranges=(a,b)=>[[a,b],[a*PI/180,b*PI/180]]
 const track=timelines[id]={family:m.category==='地面'?'extraFloor':'extraBody',keys:m.period?hold(.12):still}
 if(!m.period)track.seconds=5
 if(side==='alternate'){track.alternate=1;track.active='alternate'}
 if(side==='set')track.active=1
 if(angles)track.joints={upper:ranges(...angles),forearm:ranges(...angles.slice(2))}
 if(id==='3905')track.orbit=true
 if(id==='5066')track.phases={squat:[[0,0],[.26,1],[.52,0],[1,0]],press:[[0,0],[.52,0],[.76,1],[1,0]]}
 if(id==='0336')track.phases={stride:pulse(.24,.76),depth:[[0,0],[.24,0],[.5,1],[.76,0],[1,0]]}
}
function freeze(tree){
 for(const v of Object.values(tree))if(v&&typeof v==='object'&&!Object.isFrozen(v))freeze(v)
 return Object.freeze(tree)
}
freeze(timelines)

// Piecewise cosine interpolation also supports intermediate effort keys.
// Sample the falling edge from the end to keep exact zero at floor contacts.
export function interpolate(keys,x,angle=2*PI*x){
 // Symmetric rise and return are one cosine. Taking the full angle keeps
 // the original palm orientation at the exact turning frame in side view.
 if(keys.length===3&&keys[1][0]===.5&&keys[0][1]===keys[2][1]&&x>=0&&x<=1){
  return keys[0][1]+(keys[1][1]-keys[0][1])*(.5-.5*cos(angle))
 }
 if(x<=0)return keys[0][1]
 for(let i=1;i<keys.length;i++){
  const [b,end]=keys[i]
  if(x>b)continue
  const [a,start]=keys[i-1]
  return start>end ? end+(start-end)*ease((b-x)/(b-a)) : start+(end-start)*ease((x-a)/(b-a))
 }
 return keys[keys.length-1][1]
}

export function sampleMotion(code,t=0,period,space='svg'){
 const id=String(code).padStart(4,'0'),track=timelines[id]
 if(!track)throw new Error('Missing timeline '+id)
 const world=space==='world',d=track.seconds||(period??movement(id).period)
 const cycle=d?t/d:0
 const keys=world&&track.world||track.keys
 const phase=world&&track.settle?clamp(t/track.settle):cycle-Math.floor(cycle)
 const angle=world||!d?2*PI*cycle:(t*360/d)*(PI/180)
 const state={u:interpolate(keys,phase,angle)}
 if(track.orbit||track.stride){
  const angle=2*PI*cycle/(track.stride?2:1)
  state.sin=sin(angle);state.cos=cos(angle)
 }
 if(track.breath)state.breath=sin(2*PI*cycle)
 if(track.alternate){
  state.side=Math.floor(cycle)%2?-track.alternate:track.alternate
  if(!world){
   // Preserve the signed zero at occlusion changes in side-view SVGs.
   state.beat=sin(angle/2)
   const a=clamp(Math.sqrt(state.u)*(track.gain||1))
   state.u=track.soft?ease(a):a*a
  }
 }
 if(track.phases)for(const [k,keys] of Object.entries(track.phases))state[k]=interpolate(keys,phase)
 if(track.jump)Object.assign(state,jump(cycle))
 if(track.tap)Object.assign(state,tap(cycle,state.u))
 const effort=state.arms??state.reach??state.u
 if(track.joints)for(const [name,ranges] of Object.entries(track.joints)){
  const [start,end]=ranges[world?1:0]
  state[name]=start+(end-start)*effort
 }
 return state
}

export function activeSide(id,t,d){
 const track=timelines[id]
 if(track?.active==='alternate')return Math.floor(t/d)%2?-track.alternate:track.alternate
 return track?.active||0
}

// Two short flights per repetition. Feet move laterally only in the air.
function jump(cycle){
 const phase=cycle*2%2,back=phase>=1,r=phase%1
 const flight=Math.max(0,Math.min(1,(r-.16)/.32))
 const spread=.5-.5*Math.cos(flight*Math.PI)
 // Ease into the swing, then keep the wrists moving evenly through landing.
 const a=Math.min(.84,r)
 const arms=(a<.14?a*a/.28:a>.70?.70-(.84-a)**2/.28:a-.07)/.70
 const dip=Math.sin(Math.PI*Math.min(1,r/.16))**2+.88*Math.sin(Math.PI*Math.max(0,Math.min(1,(r-.48)/.27)))**2
 return {spread:back?1-spread:spread,arms:back?1-arms:arms,lift:4*flight*(1-flight),dip}
}

// Shared lateral step timing. One tap and return per count, one foot planted.
function tap(cycle,reach){
 const side=Math.floor(cycle)%2?1:-1
 return {side,reach,lift:4*reach*(1-reach)}
}
// Keep existing callers of coaching.js working.
export const jackPhase=t=>jump(t/movement('9106').period)
export function stepJack(t){
 const {side,reach,lift}=sampleMotion('9107',t)
 return {side,reach,lift}
}
