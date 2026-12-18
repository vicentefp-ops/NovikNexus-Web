import {centres,groupCountries,regions} from './reach'
import snapshot from './reach-snapshot.json'

// Enable a Novik route only once the private publisher is approved and verified.
const feeds:{periovox:string,novik?:string}={periovox:'/datos/periovox/'}
type Feed=keyof typeof feeds
export function readCodes(value:unknown){
  if(!value||typeof value!=='object')return
  const {version,updatedAt,countries}=value as Record<string,unknown>
  if(version!==1||typeof updatedAt!=='string'||!Number.isFinite(Date.parse(updatedAt))||
     !Array.isArray(countries)||!countries.length||countries.length>260)return
  const codes=new Set<string>()
  for(const row of countries){
    const code=row?.code
    if(typeof code!=='string'||!centres.has(code))return
    codes.add(code)
  }
  return {codes:[...codes],time:Date.parse(updatedAt)}
}

function updateText(total:number){
  document.querySelector('.tally strong')!.textContent=String(total)
  const question=document.querySelectorAll('#questions details')[1]
  const line=question.querySelector('p')!
  line.textContent=line.textContent!.replace(/\d+(?= (?:países|countries))/,String(total))
  const script=document.querySelector('script[type="application/ld+json"]')!
  const schema=JSON.parse(script.textContent!)
  const faq=schema['@graph'].find((p:{hasPart?:unknown})=>p.hasPart?.hasOwnProperty('mainEntity'))?.hasPart
  const entry=faq?.mainEntity?.find((item:{name:string})=>item.name===question.querySelector('summary')!.textContent)
  if(entry){
    entry.acceptedAnswer.text=Array.from(question.querySelectorAll('p'),p=>p.textContent).join(' ')
    script.textContent=JSON.stringify(schema)
  }
}

export function followReach(onChange:()=>void){
  if(location.protocol==='file:')return
  const bySource={novik:snapshot.novik,periovox:snapshot.periovox}
  const stamps={novik:0,periovox:0}
  const ids=()=>Array.from(new Set([...bySource.novik,...bySource.periovox])).sort()
  let key=ids().join(','),busy=false
  const lang=document.documentElement.lang
  const names=new Intl.DisplayNames(lang,{type:'region'})
  async function load(name:Feed){
    const controller=new AbortController()
    const timer=setTimeout(()=>controller.abort(),8000)
    try{
      const response=await fetch(feeds[name]!,{credentials:'omit',signal:controller.signal})
      if(!response.ok)return
      const next=readCodes(await response.json())
      if(!next||next.time<stamps[name])return
      bySource[name]=next.codes
      stamps[name]=next.time
    }catch{ /* Keep the last valid data for this source. */ }
    finally{clearTimeout(timer)}
  }
  async function refresh(){
    if(document.hidden||busy)return
    busy=true
    try{
      await Promise.all((Object.keys(feeds) as Feed[]).map(load))
      const codes=ids()
      if(codes.join(',')===key)return
      const grouped=groupCountries(codes)
      if(grouped.some(r=>!r.countries.length))return
      grouped.forEach(({countries},i)=>{
        regions[i].countries=countries
        const rows=countries.map(([code])=>{
          const li=document.createElement('li')
          li.dataset.iso=code
          li.textContent=names.of(code)!
          return li
        }).sort((a,b)=>a.textContent!.localeCompare(b.textContent!,lang))
        document.querySelector('[data-panel="'+i+'"] ul')!.replaceChildren(...rows)
      })
      updateText(codes.length)
      key=codes.join(',')
      onChange()
    }finally{busy=false}
  }
  void refresh()
  setInterval(refresh,60000)
  document.addEventListener('visibilitychange',refresh)
}
