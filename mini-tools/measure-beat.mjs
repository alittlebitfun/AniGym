import {analyse} from '../mini/beat-analysis.js'
import {execFileSync} from 'node:child_process'
for(const f of process.argv.slice(2)){
 const raw=execFileSync('ffmpeg',['-v','error','-i',f,'-ar','44100','-ac','1','-f','f32le','-'],{maxBuffer:128e6})
 const start=performance.now()
 const {energy,anchors,...r}=analyse(new Float32Array(raw.buffer,raw.byteOffset,raw.length/4),44100)
 console.log(f,Math.round(performance.now()-start),r)
}
