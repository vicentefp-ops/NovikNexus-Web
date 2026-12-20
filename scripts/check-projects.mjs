import {chromium,webkit} from 'playwright'
import {readFileSync,existsSync} from 'node:fs'
import {parse} from 'parse5'
import assert from 'node:assert/strict'

const root='https://noviknexus.com'
const dist=path=>'dist'+decodeURI(path)+(path.endsWith('/')?'index.html':'')
const map=readFileSync('dist/sitemap.xml','utf8')
const llms=readFileSync('dist/llms.txt','utf8')
const urls=[...map.matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>m[1])
assert.equal(new Set(urls).size,12)
assert(!urls.some(url=>/privacy-policy|terms-of-use/.test(url)))
for(const url of urls) assert(existsSync(dist(new URL(url).pathname)),url)
const live=process.argv.includes('--live')
const engine=process.argv.includes('--webkit')?webkit:chromium
const browser=await engine.launch(engine===chromium?{channel:'chrome'}:{})
const errors=[]
try {
  const page=await browser.newPage({javaScriptEnabled:false,serviceWorkers:'block'})
  page.setDefaultTimeout(9000)
  page.on('response',r=>{if(r.status()>=400)errors.push([r.status(),r.url()])})
  await page.route('**/*',route=>{
    const url=new URL(route.request().url())
    if(url.origin!==root)return route.abort()
    if(url.protocol==='blob:')return route.continue()
    return live?route.continue():route.fulfill({path:dist(url.pathname)})
  })
  async function visit(path){
    if(live) await page.waitForTimeout(1050)
    const response=await page.goto(root+path)
    assert.equal(response.status(),200)
    assert.equal(page.url(),root+path)
    assert(!/noindex/i.test(response.headers()['x-robots-tag']||''))
    assert.equal(await page.locator('link[rel=canonical]').getAttribute('href'),root+path)
    const json=JSON.parse(await page.locator('script[type="application/ld+json"]').textContent())
    return json['@graph'].find(node=>node['@type']==='WebPage')
  }
  for(const lang of ['en','es']){
    const home=lang==='en'?'/':'/es/'
    const homeSchema=await visit(home)
    const paths=await page.locator('.caption h3 a').evaluateAll(nodes=>nodes.map(a=>a.pathname))
    assert.equal(new Set(paths).size,5)
    assert.deepEqual(homeSchema.mainEntity.itemListElement.map(i=>i.url),paths.map(path=>root+path))
    for(const path of paths){
      const issues=[]
      parse(readFileSync(dist(path),'utf8'),{onParseError:e=>issues.push(e.code)})
      assert.deepEqual(issues,[])
      await visit(path)
      const json=JSON.parse(await page.locator('script[type="application/ld+json"]').textContent())
      const data=json['@graph'].find(node=>node['@type']==='FAQPage')
      assert(urls.includes(root+path)&&llms.includes('('+root+path+')'))
      assert.equal(await page.locator('html').getAttribute('lang'),lang)
      assert.equal(await page.locator('h1').count(),1)
      const id=path.split('/').at(-2)
      const logo=page.locator('main img.product-logo')
      const asset={novik:'/brands/novik-192.webp',periovox:'/periovox-logo.png',chromic:'/brands/chromic.svg',implantik:'/implantik.webp'}[id]
      assert.equal(await logo.count(),id==='dermik'?0:1)
      if(asset){
        assert.equal(new URL(await logo.getAttribute('src'),root).pathname,asset)
        assert((await logo.getAttribute('alt')||'').includes(await page.locator('.caption h3, h1').first().textContent()) || (await logo.getAttribute('alt')||'').toLowerCase().includes(id))
      }
      assert.equal(await page.locator('link[rel=alternate]').count(),3)
      for(const code of ['en','es','x-default']){
        const target=root+(code==='es'?'/es/proyectos/':'/projects/')+path.split('/').at(-2)+'/'
        assert.equal(await page.locator('link[hreflang="'+code+'"]').getAttribute('href'),target)
        if(code!=='x-default')assert.equal(root+await page.locator('a[hreflang="'+code+'"]').getAttribute('href'),target)
      }
      assert.equal(data.inLanguage,lang)
      assert(data.mainEntity.length>=3)
      const pageNode=json['@graph'].find(node=>node['@type']==='WebPage')
      assert.equal(pageNode.inLanguage,lang)
      assert.equal(pageNode.url,root+path)
      if(id==='novik'||id==='periovox'){
        const app=json['@graph'].find(node=>node['@type']==='SoftwareApplication')
        assert.equal(app.name,id==='novik'?'Novik':'PerioVox')
        if(id==='periovox'){assert.equal(app.offers.price,'0');assert.equal(app.isAccessibleForFree,true)}
      } else assert(!json['@graph'].some(node=>node['@type']==='SoftwareApplication'))
      const html=readFileSync(dist(path),'utf8')
      assert(!/freemium/i.test(html))
      assert(!/app\.chromic\.ai|app\.novik\.ai|apps\.apple\.com|play\.google\.com/.test(html))
      if(id==='chromic') assert((await page.locator('.label').first().textContent()).includes(lang==='es'?'Próximamente':'Coming soon'))
      if(id==='periovox') assert((await page.locator('.label').first().textContent()).includes(lang==='es'?'Gratuito':'Free'))
      for(const [index,q] of data.mainEntity.entries()){
        const section=page.locator('main section').nth(index)
        assert.equal(await section.locator('h2').textContent(),q.name)
        assert.equal(await section.locator('p').textContent(),q.acceptedAnswer.text)
      }
      const links=await page.locator('a').evaluateAll(nodes=>nodes.map(a=>a.href))
      for(const link of links.filter(u=>u.startsWith(root))) assert(existsSync(dist(new URL(link).pathname)),link)
      for(const width of [320,390,768,1024,1440]){
        await page.setViewportSize({width,height:844})
        assert(await page.evaluate(async()=>{
          await document.fonts.ready
          return document.documentElement.scrollWidth<=innerWidth && [...document.images].every(img=>img.naturalWidth>0)
        }),path+' '+width)
        if(asset) assert(await logo.isVisible(),path+' '+width)
        if(width===390||width===1440)await page.screenshot({path:'output/'+lang+'-'+path.split('/').at(-2)+'-'+width+'.png',fullPage:true})
      }
      console.log(path,'OK')
    }
  }
  assert.deepEqual(errors,[])
} finally { await browser.close() }
