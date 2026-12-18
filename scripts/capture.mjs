import {chromium} from 'playwright'
import {mkdirSync} from 'node:fs'
const root='http://127.0.0.1:4179/'
const out='output/playwright/'
mkdirSync(out,{recursive:true})
const browser=await chromium.launch({channel:'chrome'})
try{
 for (const [w,h,slug,name] of [[1440,900,'','desktop'],[390,844,'es/','mobile'],[1366,768,'es/','desktop-es'],[390,844,'','mobile-en']]){
 const page=await browser.newPage({viewport:{width:w,height:h}})
 await page.route('**/*',r=>r.request().url().startsWith(root)?r.continue():r.abort())
 await page.goto(root+slug)
 await page.evaluate(()=>document.fonts.ready)
 await page.waitForFunction(()=>document.querySelector('video').currentTime>.12)
 if(!slug)await page.screenshot({path:out+name+'-cookies.jpg',quality:90})
 await page.locator('#consent [data-choice=no]').click()
 await page.mouse.move(2,2)
 await page.waitForTimeout(600)
 await page.screenshot({path:out+name+'.jpg',quality:93})
 if(name==='desktop'||name==='mobile'){
   for(const id of ['novik','periovox','chromic','implantik','dermik']){
     const plate=page.locator('#'+id+' .print')
     await plate.evaluate(e=>e.scrollIntoView({behavior:'instant',block:'center'}))
     await plate.evaluate(el=>Promise.all([...el.querySelectorAll('img')].map(img=>img.decode())))
     await page.waitForTimeout(680)
     await plate.screenshot({path:out+name+'-'+id+'.jpg',quality:95})
   }
   const hideHeader=await page.addStyleTag({content:'header,.skip{visibility:hidden}'})
   for(const id of ['about','international']){
    await page.locator('#'+id).evaluate(e=>e.scrollIntoView({behavior:'instant',block:'center'}))
    await page.waitForTimeout(1550)
    await page.locator(id==='about'?'#about':'.atlas-stage').screenshot({path:out+name+'-'+id+'.jpg',quality:92})
   }
   await hideHeader.evaluate(el=>el.remove())
   await page.evaluate(()=>window.scrollTo({top:0,behavior:'instant'}))
   await page.addStyleTag({content:'.study{animation:none!important}'})
   await page.waitForTimeout(650)
   await page.screenshot({path:out+name+'-full.jpg',quality:91,fullPage:true})
   if(process.argv.includes('--review-only')){await page.close();continue}
   await page.setViewportSize({width:1200,height:630})
   await page.emulateMedia({reducedMotion:'reduce'})
   await page.addStyleTag({content:`
    .index,.primary,.lead>p:not(.label),.play,#menu,.tools,.film video,footer,.skip{display:none!important}
    header{background:none}.bar{height:146px}.logo{font-size:29px}.logo span{zoom:1.28}
    .hero{height:630px;min-height:0;padding:100px 0 0}.film{bottom:0}
    h1{font-size:92px!important;margin-top:27px}:lang(es) h1{font-size:96px!important}
    .label{font-size:16px}
   `})
   await page.screenshot({path:'public/social-'+(slug?'es':'en')+'.jpg',quality:93})
 }
 await page.close()
 }
}finally{await browser.close()}
