import {unpackModel} from './beat-package.js'

self.onmessage=({data})=>{
 try{
  const bytes=unpackModel(data instanceof ArrayBuffer?new Uint8Array(data):data)
  self.postMessage({bytes},[bytes])
 }catch(error){self.postMessage({error:error.message})}
}
