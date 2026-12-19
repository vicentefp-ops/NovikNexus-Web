import {chromium,webkit} from 'playwright'
import {existsSync} from 'node:fs'
import assert from 'node:assert/strict'

const root='https://noviknexus.com'
const live=process.argv.includes('--live')
const engine=process.argv.includes('--webkit') ? webkit : chromium
const browser=await engine.launch(engine===chromium?{channel:'chrome'}:{})
const errors=[]
try{
  for(const [path,width] of [['/es/',390],['/',1440]]){
    const page=await browser.newPage({viewport:{width,height:844},serviceWorkers:'block'})
    page.on('pageerror',err=>errors.push(err.message))
    page.setDefaultTimeout(7500)
    await page.route('**/*',route=>{
      const url=new URL(route.request().url())
      if(url.origin!==root) return route.abort()
      if(live||url.protocol==='blob:') return route.continue()
      const file='dist'+decodeURI(url.pathname)+(url.pathname.endsWith('/')?'index.html':'')
      return existsSync(file)?route.fulfill({path:file}):route.abort()
    })
    const home=root+path+'?langtest=1'
    await page.goto(home)
    if(await page.isVisible('#consent'))await page.click('#consent [data-choice=no]')
    const reloadTop=async()=>{
      await page.reload()
      await page.evaluate(()=>document.fonts.ready)
      await page.waitForTimeout(600)
      const state=await page.evaluate(()=>[window.scrollY,location.href,history.scrollRestoration,document.querySelector('header').classList.contains('pinned')])
      console.log(path,width,'reload',state)
      assert.deepEqual(state,[0,home,'auto',false])
    }
    await page.evaluate(()=>window.scrollTo({top:2460,behavior:'instant'}))
    await page.waitForFunction(()=>window.scrollY>2000)
    await reloadTop()
    await page.locator('.primary').click()
    await page.waitForURL(home+'#ecosystem')
    await page.waitForFunction(()=>scrollY>400)
    await reloadTop()
    await page.goto(root+'/es/proyectos/novik/')
    await page.goto(home+'#questions')
    await page.waitForFunction(()=>document.querySelector('#questions').getBoundingClientRect().top<240)
    await page.goto(root+'/projects/novik/')
    await page.goBack()
    await page.waitForFunction(()=>scrollY>500)
    assert.equal(page.url(),home+'#questions')
    await reloadTop()
    await page.close()
  }
  assert.deepEqual(errors,[])
} finally { await browser.close() }
