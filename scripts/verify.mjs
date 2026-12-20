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
  if(path.endsWith('/')){
    assert(html.includes('https://www.dentalshowbcn.com/awards/'))
    assert(html.includes('Gaceta Dental') && html.includes('Fundació SCOE'))
    assert(html.includes(path==='/'?'Finalist':'Finalista'))
    assert(!/One tooth|Un mismo diente|<figcaption|<figure|data-country=/.test(html))
  }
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
    if(url.pathname==='/datos/periovox/')return r.fulfill({status:503,body:''})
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
    if(area==='footer')await page.waitForFunction(()=>!document.querySelector('.wordmark.waiting,.wordmark.scanning'))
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
const area=page.locator('#international')
  const globe=area.locator('canvas')
  const codes=await area.locator('li[data-iso]').evaluateAll(nodes=>nodes.map(n=>n.dataset.iso).sort())
  assert.equal(codes.length,38)
  assert.equal(codes.join(' '),'AR AU BG BR BY CA CL CN CO DO EG ES FR GB GR HN HU IL IN IQ IT MX MY NL NZ PE PL PT RO SA SE SI SK TH TR US YE ZA')
  assert.equal(await page.locator('.tally strong').innerText(),'38')
  assert(await area.evaluate(el=>el.classList.contains('scrub')))
  const scrollToRegion=async i=>{
    await area.evaluate((el,progress)=>{
      const stage=el.firstElementChild
      const start=scrollY+el.getBoundingClientRect().top-parseFloat(getComputedStyle(stage).top)
      window.scrollTo({top:start+(el.offsetHeight-stage.offsetHeight)*progress/4,behavior:'instant'})
    },i)
    await page.waitForSelector('[data-region="'+i+'"][aria-pressed=true]')
    await page.waitForTimeout(260)
  }
  let prev=''
  for(const index of [0,1,2,3,4,3,2,1,0]){
    await scrollToRegion(index)
    const snapshot=await globe.evaluate(e=>e.toDataURL())
    assert(prev!==snapshot)
    prev=snapshot
    const box=await globe.boundingBox()
    assert(box.x>=-1 && box.x+box.width<=391 && box.y>65 && box.y+box.height<844)
    const panel=area.locator('[data-panel]:not([hidden])')
    assert.equal(await panel.locator('li').count(),[10,15,2,9,2][index])
    assert(await panel.evaluate(el=>el.scrollWidth<=el.clientWidth+1))
  }
  await area.locator('[data-region="2"]').click()
  await page.waitForSelector('[data-region="2"][aria-pressed=true]')
  await page.waitForTimeout(650)
  await area.locator('.skip-atlas').click()
  await page.waitForURL('**/#questions')
  await page.close()
  console.log('Both marks, all five animations, 38 country markers and reversible scroll OK')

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
  assert.deepEqual(info.slice(0,6),[true,true,true,es?810:1620,12,origin+(es?'/focus-small.webp':'/focus.webp')])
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
  await page.evaluate(()=>document.querySelector('video').currentTime=11.83)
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
  await page.click('header .language a:not([aria-current])')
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
      assert.equal(await page.locator('.scrub').count(),1)
      await page.locator('[data-region="4"]').evaluate(el=>el.click())
      await page.waitForSelector('[data-region="4"][aria-pressed=true]')
      assert.equal(await page.locator('[data-panel="4"] li').count(),2)
      assert(await page.locator('[data-panel="4"]').isVisible())
      await page.evaluate(()=>window.scrollTo({top:0,behavior:'instant'}))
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
       assert.equal(await find('.foot-top nav a').count(),10)
       assert.equal(await find('footer h2').textContent(),path==='/es/'?'Enseñamos a la inteligencia artificial a hablar odontología.':'We teach artificial intelligence to speak dentistry.')
       assert.equal(await find('#international li:visible').count(),38)
       assert.equal(await find('#reach-title').textContent(),path==='/es/'?'Nacimos en España. Pensamos en global.':'Born in Spain. Thinking globally.')
       assert.equal(await find('.tally strong').textContent(),'38')
       assert.equal(await find('.reach-motto').textContent(),path==='/es/'?'Cinco continentes. Una misma visión.':'Five continents. One shared vision.')
       assert.equal(await find('.honour').count(),2)
       const es=path==='/es/'
       assert.equal(await find('#about h2').textContent(),es?'Dos reconocimientos. Y esto es solo el principio.':'Two honours. And this is just the beginning.')
       assert.equal(await find('#about .honours-copy p').count(),2)
       assert.equal(await find('.honour .laurel').count(),2)
       assert.deepEqual(await find('.award-result b').allTextContents(),es?['Ganador','Finalista']:['Winner','Finalist'])
       assert.deepEqual(await find('.award-result time').allTextContents(),['2025','2025'])
       assert.equal(await find('details').count(),4)
       const data=JSON.parse(await find('script[type="application/ld+json"]').textContent())
       const entry=data['@graph'].find(node=>node['@type']==='WebPage')
       const faq=data['@graph'].find(node=>node['@type']==='FAQPage')
       const org=data['@graph'].find(node=>node['@type']==='Organization')
       assert.equal(entry.mainEntity.itemListElement.length,5)
       assert.equal(org.founder.name,'Vicente Ferrer Pérez')
       assert.equal(org.founder.sameAs[0],'https://www.linkedin.com/in/vicenteferrerdds')
       assert(org.disambiguatingDescription.includes('Novik Inc'))
       assert(org.sameAs.includes('https://novik.ai/'))
       const descriptions=await find('article .story').evaluateAll(stories=>stories.map(story=>
          story.querySelector('.caption span').textContent+'. '+[...story.querySelectorAll('p')].map(p=>p.textContent).join(' ')))
       assert.deepEqual(entry.mainEntity.itemListElement.map(item=>item.description),descriptions)
       const overview=readFileSync('dist/llms.txt','utf8')
       for(const description of descriptions)assert(overview.includes(description))
       assert.equal(entry.headline,(await find('h1').textContent()).trim())
       assert.deepEqual(entry.citation,await find('a.honour').evaluateAll(as=>as.map(a=>a.href)))
       assert.equal(faq.name,await find('#vision-title').textContent())
       for(const q of faq.mainEntity)assert(overview.includes(q.name+' '+q.acceptedAnswer.text))
       assert.deepEqual(faq.mainEntity.map(q=>[q.name,q.acceptedAnswer.text]),
          await find('details').evaluateAll(els=>els.map(e=>[e.querySelector('summary').textContent,[...e.querySelectorAll('p')].map(p=>p.textContent).join(' ')])))
       assert((await find('#company').innerText()).includes('Vicente Ferrer'))
       assert((await find('#company').innerText()).includes('Novik Inc'))
       assert(!(await find('h1').textContent()).includes(' .'))
       const emptyAlt=await page.locator('img[alt=""]').count()
       assert.equal(emptyAlt,2)
       assert.equal(data['@graph'][0].brand.length,5)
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
