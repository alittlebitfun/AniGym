import {readMale,loadGear,templateFor} from '../../mini/characters.js'

export const preferences=()=>readMale()?loadGear(true):null
export const modelPath=kit=>templateFor(kit).model
