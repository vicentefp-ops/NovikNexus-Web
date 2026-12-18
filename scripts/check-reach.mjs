import {chromium,webkit} from 'playwright'
import {readFileSync,existsSync} from 'node:fs'
import assert from 'node:assert/strict'
const live=false
const domain='https://noviknexus.com'
for(const engine of ([chromium])){
 const browser=await engine.launch(engine===chromium?{channel:'chrome'}:{})
 try {
  for (const lang of ['es/','']) {
   const page=await browser.newPage({reducedMotion:'no-preference', viewport:{width:lang?390:1440,height:lang?844:900},serviceWorkers:'block'})
   page.setDefaultTimeout(7500)
   await page.route('**/*',async r=>{
    const loc=new URL(r.request().url())
    if(loc.origin!==domain)return r.abort()
    if(live)return r.continue()
    const file='dist'+loc.pathname+(loc.pathname.endsWith('/')?'index.html':'')
    return existsSync(file)?r.fulfill({path:file}):r.abort()
   })
   const baseline={version:1,updatedAt:new Date().toISOString(),countries:JSON.parse(readFileSync('src/reach-snapshot.json','utf8')).periovox.map(code=>({code}))}
   let response=baseline,call=0
   await page.route('**/datos/periovox/',r=>{call++;return r.fulfill({json:response})})
   await page.goto(domain+'/'+lang)
   await page.locator('#consent [data-choice=no]').click()
   await page.evaluate(()=>document.fonts.ready)
   await page.locator('footer').evaluate(f=>f.scrollIntoView({block:'end',behavior:'instant'}))
   await page.waitForSelector('.wordmark.scanning')
   await page.waitForTimeout(640)
   await page.waitForFunction(()=>!document.querySelector('.wordmark.scanning'))
   assert(call>=1)
   const change=async (next,n)=>{
    response=next
    const req=page.waitForResponse('**/datos/periovox/')
    await page.evaluate(()=>document.dispatchEvent(new Event('visibilitychange')))
    await req
    await page.waitForTimeout(200)
    assert.equal(await page.locator('.tally strong').textContent(),String(n))
    assert.equal(await page.locator('[data-iso]').count(),n)
    assert.equal(await page.locator('[data-iso=ES]').count(),1)
    assert.equal(await page.locator('[data-iso=AU]').count(),1)
    const faq=await page.locator('#questions details').nth(1).locator('p').allTextContents()
    assert(faq[0].includes(String(n)))
    const schema=JSON.parse(await page.locator('script[type="application/ld+json"]').textContent())
    assert.equal(schema['@graph'][2].hasPart.mainEntity[1].acceptedAnswer.text,faq.join(' '))
   }
   await change({...baseline,countries:baseline.countries.filter(x=>x.code!=='AU').concat([{code:'JP'},{code:'ES'}])},39)
   assert.equal(await page.locator('[data-iso=JP]').textContent(),lang?'Japón':'Japan')
   await change({...baseline,countries:[{code:'ZZ'}]},39)
   await change({...baseline,countries:[]},39)
   await change(baseline,38)
   console.log(lang||'en','simulated addition, duplicate, Novik only, invalid, empty, removal, FAQ and JSON-LD OK')
   await page.close()
  }
 }finally{await browser.close()}
}
