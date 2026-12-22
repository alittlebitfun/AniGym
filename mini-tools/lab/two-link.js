import * as T from 'three'
const {abs,sqrt,max}=Math
const V=(...v)=>new T.Vector3(...v),Q=()=>new T.Quaternion(),X=V(1,0,0),up=V(0,1,0)
const clamp=T.MathUtils.clamp
function basis(a,b){
 const x=a.clone().normalize(),z=x.clone().cross(b)
 if(z.lengthSq()<1e-8)z.crossVectors(x,abs(x.x)<.83?X:up)
 z.normalize()
 return Q().setFromRotationMatrix(new T.Matrix4().makeBasis(x,z.clone().cross(x),z))
}
export const frame=(a,b,d,h)=>basis(d,h).multiply(basis(a,b).invert())
export function solve(a,b,start,goal,bend,fallback){
 const axis=goal.clone().sub(start),len=clamp(axis.length(),abs(a-b)+.0001,a+b-.00002)
 if(axis.lengthSq()<1e-9)axis.set(0,-1,0)
 axis.normalize()
 const pole=bend.clone().sub(start)
 pole.addScaledVector(axis,-pole.dot(axis))
 if(pole.lengthSq()<1e-6)pole.copy(fallback).addScaledVector(axis,-fallback.dot(axis))
 if(pole.lengthSq()<1e-8)pole.crossVectors(axis,abs(axis.x)<.9?X:up)
 pole.normalize()
 const x=(a*a-b*b+len*len)/(2*len)
 const first=axis.clone().multiplyScalar(x).addScaledVector(pole,sqrt(max(0,a*a-x*x)))
 return [first,axis.multiplyScalar(len).sub(first),pole]
}
