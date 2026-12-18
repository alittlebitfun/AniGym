import {t} from './i18n.js'
import {movements,studioExtras} from './movements.js'
// Relative to the demonstrated variation in AniGym. Same exercise, same
// difficulty across courses, independent of rounds, rests and course level.
const levels=new Map([...movements,...studioExtras].map(m=>[String(m.id),m.difficulty]))
const barsByLevel={'轻松':1,'适中':2,'进阶':3}
export function difficulty(id){
 const level=levels.get(String(id))
 if(!level)throw Error('Missing movement difficulty: '+id)
 return level
}
export function levelBadge(id){
 const label=t(difficulty(id))
 const bars=barsByLevel[difficulty(id)]
 return `<b class="moveLevel" data-level="${bars}" title="${t('动作难度')} · ${label}" aria-label="${t('动作难度')}${label}"><svg aria-hidden="true" viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M3 13v-3 M8 13V7 M13 13V3" opacity=".2"/><path d="M3 13v-3${bars>=2?' M8 13V7':''}${bars===3?' M13 13V3':''}"/></svg>${label}</b>`
}
