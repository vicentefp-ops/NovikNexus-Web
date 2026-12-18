import {chromium} from 'playwright'
import {readFileSync,existsSync} from 'node:fs'
import assert from 'node:assert/strict'
const domain='https://noviknexus.com'
{
 const browser=await chromium.launch({channel:'chrome'})
 try {
  for (const lang of ['es/','']) {
   const page=await browser.newPage({reducedMotion:'no-preference', viewport:{width:lang?390:1440,height:lang?844:900},serviceWorkers:'block'})
   page.setDefaultTimeout(7500)
   await page.route('**/*',async r=>{
    const loc=new URL(r.request().url())
    if(loc.origin!==domain)return r.abort()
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
   const source=await page.locator('#international .source').textContent()
   assert(source.includes('PerioVox')&&!source.includes('Novik'))
   const change=async (next,n,hasAustralia=false)=>{
    response=next
    const req=page.waitForResponse('**/datos/periovox/')
    await page.evaluate(()=>document.dispatchEvent(new Event('visibilitychange')))
    await req
    await page.waitForTimeout(200)
    assert.equal(await page.locator('.tally strong').textContent(),String(n))
    assert.equal(await page.locator('[data-iso]').count(),n)
    assert.equal(await page.locator('[data-iso=ES]').count(),1)
    assert.equal(await page.locator('[data-iso=AU]').count(),Number(hasAustralia))
    const faq=await page.locator('#questions details').nth(1).locator('p').allTextContents()
    assert(faq[0].includes(String(n))&&faq[0].includes('PerioVox')&&!faq.join(' ').includes('Novik'))
    const schema=JSON.parse(await page.locator('script[type="application/ld+json"]').textContent())
    assert.equal(schema['@graph'][2].hasPart.mainEntity[1].acceptedAnswer.text,faq.join(' '))
   }
   const withoutAU=baseline.countries.filter(x=>x.code!=='AU')
   await change({...baseline,countries:withoutAU},37)
   await change({...baseline,countries:withoutAU.concat([{code:'JP'},{code:'ES'}])},38)
   assert.equal(await page.locator('[data-iso=JP]').textContent(),lang?'Japón':'Japan')
   await change({...baseline,countries:[{code:'ZZ'}]},38)
   await change({...baseline,countries:[]},38)
   await change(baseline,38,true)
   console.log(lang||'en','simulated addition, duplicate, PerioVox-only source, invalid, empty, removal, FAQ and JSON-LD OK')
   await page.close()
  }
 }finally{await browser.close()}
}
