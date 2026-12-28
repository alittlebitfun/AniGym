// npm run release:announce -- <announcement.json>
// This command only edits the local feed. The announcement becomes visible
// with the same deployment as its target, never before the feature ships.
import assert from 'node:assert/strict'
import {readFileSync,renameSync,writeFileSync} from 'node:fs'
import {fileURLToPath} from 'node:url'
import {releases} from '../mini/updates.js'

const source=process.argv[2]
assert.ok(source,'Supply an announcement JSON file')
const item=JSON.parse(readFileSync(source,'utf8'))
const localised=values=>{
 assert.ok(Array.isArray(values)&&values.length===3&&values.every(v=>typeof v==='string'&&v.trim()),'Supply Chinese, English and Japanese copy')
}
const destination=id=>assert.ok(['auto','quad','lift','skyline','fireline','hiit','remix','flare','flare-hard','robin-cosmos','robin-heart','robin-hope','robin-wind','backup','packs'].includes(id),'Unknown destination')
assert.match(item.id,/^\d{4}-\d{2}-\d{2}-[a-z0-9-]+$/)
assert.ok(!releases.some(r=>r.id===item.id),'A release with this id already exists')
assert.ok(item.id.slice(0,10)>=releases[0].id.slice(0,10),'Use the date of this release')
destination(item.target)
localised(item.title)
localised(item.body)
for(const [id,...label] of item.more||[]){destination(id);localised(label)}
const feed=fileURLToPath(new URL('../mini/updates.js',import.meta.url))
const text=readFileSync(feed,'utf8'),marker='export const releases=[\n'
assert.ok(text.includes(marker))
const {id,target,title,body,more}=item
const record=JSON.stringify({id,target,title,body,more})
const next=text.replace(marker,()=>marker+' '+record+',\n')
const temp=feed+'.'+process.pid+'.tmp'
writeFileSync(temp,next,{flag:'wx'})
renameSync(temp,feed)
console.log('Added',id,'→',target)
