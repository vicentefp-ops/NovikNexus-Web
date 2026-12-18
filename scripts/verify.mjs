import assert from 'node:assert/strict'
import {readFileSync,existsSync} from 'node:fs'
import {chromium,webkit} from 'playwright'
import {parse} from 'parse5'

const origin='https://noviknexus.com'
const expected=readFileSync('src/measurement.html','utf8').trim()
const measurement='G-YSMTYW9FL5'
const live=process.argv.includes('--live')
const engine=process.argv.includes('--webkit') ? webkit : chromium
const files=['/','/es/','/privacy-policy.html','/terms-of-use.html','/es/privacy-policy.html','/es/terms-of-use.html']
const pathFor=url=>'dist'+decodeURI(url.pathname)+(url.pathname.endsWith('/')?'index.html':'')
for(const path of files) {
  const html=readFileSync(pathFor(new URL(path,origin)),'utf8')
  const problems=[]
  parse(html,{onParseError:e=>problems.push(e.code)})
  assert.deepEqual(problems,[],path+': '+problems)
  assert.equal((html.match(/<h1\b/g)||[]).length,1)
  if(path.endsWith('/')) assert(html.includes(expected))
  else assert(!html.includes(measurement))
}
console.log('Parsed all six documents. Production measurement snippet preserved.')
const browser=await engine.launch(engine===chromium?{channel:'chrome'}:{})
const errors=[]
async function create(width,options={}){
  const page=await browser.newPage({viewport:{width,height:width>900?900:844},serviceWorkers:'block',...options})
  page.setDefaultTimeout(7500)
  page.on('pageerror',e=>errors.push(e.message))
  const logs={tag:0,media:0}
  await page.route('**/*',async r=>{
    const url=new URL(r.request().url())
    if(url.protocol==="blob:" && url.origin===origin) return r.continue()
    if(url.href==='https://www.googletagmanager.com/gtag/js?id='+measurement){
      logs.tag++
      return r.fulfill({contentType:'text/javascript',body:'/* intentionally inert */'})
    }
    if(url.origin!==origin){ errors.push('External request '+url.hostname);return r.abort() }
    if(url.pathname.endsWith('.mp4')) logs.media++
    if(live)return r.continue()
    const file=pathFor(url)
    if(!existsSync(file)){ errors.push('Missing '+file);return r.abort() }
    return r.fulfill({path:file})
  })
  await page.addInitScript(()=>{
    window.vitals={cls:0,lcp:0}
    if(PerformanceObserver.supportedEntryTypes.includes('layout-shift'))new PerformanceObserver(l=>l.getEntries().forEach(e=>{if(!e.hadRecentInput)window.vitals.cls+=e.value})).observe({type:'layout-shift',buffered:true})
    if(PerformanceObserver.supportedEntryTypes.includes('largest-contentful-paint'))new PerformanceObserver(l=>window.vitals.lcp=l.getEntries().at(-1).startTime).observe({type:'largest-contentful-paint',buffered:true})
  })
  return {page,logs}
}
async function signals(page,updates,analytics,advertising){
 const queue=await page.evaluate(()=>window.dataLayer.map(e=>Array.from(e)))
 assert.deepEqual(queue.map(e=>e[0]),['consent','js','config',...Array(updates).fill('consent')])
 assert.deepEqual(queue[2],['config',measurement])
 const flags=(ad,stats)=>({ad_storage:ad,ad_user_data:ad,ad_personalization:ad,analytics_storage:stats})
 assert.deepEqual(queue[0],['consent','default',flags('denied','denied')])
 if(updates)assert.deepEqual(queue.at(-1),['consent','update',flags(advertising,analytics)])
}
async function verifyMotion() {
  const {page}=await create(390)
  await page.goto(origin+'/es/')
  await page.click('#consent [data-choice=no]')
  await page.evaluate(()=>document.fonts.ready)
  const center=el=>el.scrollIntoView({behavior:'instant',block:'center'})
  for(const area of ['header','footer']){
    const logo=page.locator(area+' .logo span')
    await logo.evaluate(center)
    const png=await logo.screenshot({type:'png'})
    const counts=await page.evaluate(async data=>{
      const img=new Image()
      img.src='data:image/png;base64,'+data
      await img.decode()
      const canvas=document.createElement('canvas')
      const w=canvas.width=img.width,h=canvas.height=img.height
      const ctx=canvas.getContext('2d')
      ctx.drawImage(img,0,0)
      const pixels=ctx.getImageData(0,0,w,h).data
      let garnet=0,white=0
      for(let i=0;i<w*h;i++){
        const [r,g,b]=pixels.subarray(i*4,i*4+3)
        if(i%w<w/2 && Math.abs(128-r)<4 && g<5 && Math.abs(32-b)<4)garnet++
        if(i%w>=w/2 && Math.min(r,g,b)>245)white++
      }
      return {garnet,white}
    },png.toString('base64'))
    console.log(area,'#800020 / white pixels',counts)
    assert(counts.garnet>60 && counts.white>60)
  }
  for(const id of ['novik','periovox','chromic','implantik','dermik']){
    const plate=page.locator('#'+id+' .print')
    await plate.evaluate(center)
    await page.waitForSelector('#'+id+' .moving')
    await plate.locator('.replay').click()
    const canvas=plate.locator('canvas')
    const before=await canvas.evaluate(e=>e.toDataURL())
    await page.waitForTimeout(500)
    assert(before!==await canvas.evaluate(e=>e.toDataURL()),id+' should move')
  }
  const globe=page.locator('#international canvas')
  await globe.evaluate(center)
  for(const [index,num] of [[1,'8'],[2,'11'],[0,'11']]){
    const button=page.locator('[data-country="'+index+'"]')
    const before=await globe.evaluate(e=>e.toDataURL())
    await button.click()
    assert.equal(await button.getAttribute('aria-pressed'),'true')
    assert.equal(await page.locator('.notation:not([hidden]) strong').innerText(),num)
    await page.waitForTimeout(550)
    assert(before!==await globe.evaluate(e=>e.toDataURL()))
  }
  await page.close()
  console.log('Both marks, all five animations, replay and country examples OK')
}
try {
 await verifyMotion()
 for(const [path,width] of [['/',1440],['/es/',390]]) {
  const {page,logs}=await create(width)
  await page.goto(origin+path)
  await page.waitForFunction(()=>document.querySelector('video').currentTime>.18)
  const es=path!=='/'
  const info=await page.evaluate(()=>{
    const v=document.querySelector('video')
    return [v.loop,v.muted,v.playsInline,v.videoWidth,v.duration,v.poster,window.vitals,document.body.scrollWidth]
  })
  assert.deepEqual(info.slice(0,6),[true,true,true,es?810:1620,9,origin+(es?'/focus-small.webp':'/focus.webp')])
  assert.equal(info[7],width)
  console.log(path,info)
  assert.equal(logs.tag,1)
  await signals(page,0)
  await page.click('#consent [data-choice=no]')
  await signals(page,1,'denied','denied')
  await page.click('.play')
  await page.waitForFunction(()=>document.querySelector('video').paused)
  await page.click('.play')
  await page.waitForFunction(()=>!document.querySelector('video').paused)
  await page.evaluate(()=>document.querySelector('video').currentTime=8.83)
  await page.waitForFunction(()=>document.querySelector('video').currentTime<2)
  if(es){await page.click('#toggle');await page.click('#menu a[href="#ecosystem"]')}
  else await page.click('.primary')
  await page.waitForURL('**/#ecosystem')
  await page.waitForFunction(()=>document.querySelector('video').paused)
  assert.equal(logs.tag,1)
  await signals(page,1,'denied','denied')
  await page.click('footer [data-customise]')
  await page.check('[name=analytics]')
  await page.click('dialog button[type=submit]')
  await signals(page,2,'granted','denied')
  await page.click('footer [data-customise]')
  await page.click('dialog [data-choice=yes]')
  await signals(page,3,'granted','granted')
  await page.click('.language a:not([aria-current])')
  await page.waitForURL(origin+(es?'/':'/es/')+'#ecosystem')
  await signals(page,1,'granted','granted')
  assert.equal(logs.tag,2)
  assert(await page.isHidden('#consent'))
  await page.click('footer [data-customise]')
  await page.click('dialog [data-choice=no]')
  await page.reload()
  await signals(page,1,'denied','denied')
  assert.equal(logs.tag,3)
  await page.close()
  console.log('Playback, loop, navigation and consent OK',path)
 }
 if(!live){
  for(const policy of ['reduce','saveData']){
    const {page,logs}=await create(375,{reducedMotion:policy==='reduce'?'reduce':'no-preference'})
    if(policy==='saveData')await page.addInitScript(()=>Object.defineProperty(navigator,'connection',{value:Object.assign(new EventTarget(),{saveData:true})}))
    await page.goto(origin+'/es/')
    await page.waitForTimeout(300)
    assert.equal(logs.media,0)
    if(policy==='reduce'){
      assert(await page.locator('.replay').first().isHidden())
      assert.equal(await page.locator('.moving').count(),0)
    }
    await page.click('#consent [data-choice=yes]')
    await page.click('.play')
    await page.waitForFunction(()=>document.querySelector('video').currentTime>.1)
    await page.close()
    console.log('Opt-in playback OK',policy)
  }
  for(const width of [320,390,768,1024,1440,1920]){
    const {page,logs}=await create(width,{javaScriptEnabled:false})
    for(const path of files){
       const r=await page.goto(origin+path)
       assert.equal(r.status(),200)
       const find=s=>page.locator(s)
       assert.equal(await find('html').getAttribute('lang'),path.startsWith('/es/')?'es':'en')
       assert.equal(await find('link[rel=canonical]').getAttribute('href'),origin+path)
       assert.equal(await find('link[rel=alternate]').count(),3)
       const dead=await page.evaluate(()=>Array.from(document.links).filter(a=>a.getAttribute('href').startsWith('#')&&!document.getElementById(a.hash.slice(1))).map(a=>a.hash))
       assert.deepEqual(dead,[])
       assert(!await page.evaluate(()=>document.body.scrollWidth>innerWidth),path+' overflow at '+width)
       if(!path.endsWith('/'))continue
       assert.equal(await find('article').count(),5)
       assert.equal(await find('details').count(),6)
       const data=JSON.parse(await find('script[type="application/ld+json"]').textContent())
       assert.equal(data['@graph'][2].mainEntity.itemListElement.length,5)
       for(const el of ['meta[property="og:image"]','meta[name="twitter:image"]'])assert(existsSync(pathFor(new URL(await find(el).getAttribute('content')))))
       await find('summary').first().click()
       assert(await find('details').first().evaluate(e=>e.open))
    }
    assert.equal(logs.media,0)
    await page.close()
    console.log('JS off, 6 pages OK',width)
  }
 }
 assert.deepEqual(errors,[])
} finally {await browser.close()}
