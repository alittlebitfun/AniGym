import {analyse} from './beat-analysis.js'
self.onmessage=({data:{samples,rate}})=>{
 try{self.postMessage(analyse(samples,rate))}
 catch(error){self.postMessage({error:error.message})}
}
