import {kit3D,templateFor} from '../../mini/characters.js'

export const preferences=()=>kit3D()
export const modelPath=kit=>kit==='robin'||kit==='boothill'?'./'+kit+'.glb':kit==='phainon'?'./phainon.glb':kit==='nahida'?'./nahida.glb':templateFor(kit).model
