// Capture social previews using the same local artwork as the guides.
import {courses} from '../../mini/courses.js'
import { chromium } from 'playwright'
import { fileURLToPath } from 'node:url'
const host='http://127.0.0.1:8737'
const browser=await chromium.launch({channel:process.env.BROWSER_CHANNEL||'chrome'})
try{
 for(const [lang,tag] of [['zh',`${courses.length} 节跟练课　·　100 个动作　·　2D + 3D 示范`],['en',`${courses.length} workouts   ·   100 exercises   ·   2D + 3D demos`],['ja',`${courses.length}のメニュー　·　100種目　·　2D・3Dのお手本`]]){
  const pg=await browser.newPage({viewport:{width:1200,height:630}})
  await pg.goto(`${host}/mini/guide/${lang}/`)
  await pg.evaluate(tag=>{
   const hero=document.querySelector('.hero')
   document.body.replaceChildren(hero)
   hero.querySelector('p').textContent=tag
   hero.querySelector('a').remove()
   hero.querySelector('small').remove()
  },tag)
  await pg.addStyleTag({content:'.hero{margin:0;border-radius:0;width:1200px;height:630px}.hero>div{padding:0 0 0 5%;width:54%}.hero .cap{font-size:32px}.hero h1{font-size:72px;line-height:1.18;text-wrap:balance}.hero p{font-size:23px;font-weight:650;max-width:620px}.hero .mascot{width:46%;max-width:none}'})
  await pg.evaluate(()=>Promise.all([...document.images].map(im=>im.decode())))
  await pg.screenshot({quality:90,path:fileURLToPath(new URL(`../../mini/guide/media/share-${lang}.jpg`,import.meta.url))})
  await pg.close()
 }
}finally{await browser.close()}
