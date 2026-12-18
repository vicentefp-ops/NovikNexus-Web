import {startMotion} from './motion'
const get = <T extends HTMLElement = HTMLElement>(query:string) => document.querySelector<T>(query)!
const menu = get('#menu')
const toggle = get<HTMLButtonElement>('#toggle')
function openMenu(open:boolean) {
  toggle.setAttribute('aria-expanded',String(open))
  menu.classList.toggle('open',open)
}
toggle.hidden = false
document.documentElement.classList.add('js')
toggle.addEventListener('click',()=>openMenu(toggle.getAttribute('aria-expanded')!=='true'))
document.addEventListener('click',e=>{ if (!toggle.contains(e.target as Node)) openMenu(false) })
document.addEventListener('keydown',e=>{
  if(e.key==='Escape' && menu.classList.contains('open')) { openMenu(false); toggle.focus() }
})
document.addEventListener('focusin',e=>{
  const target=e.target as Node
  if(!menu.contains(target) && !toggle.contains(target)) openMenu(false)
})
const header=get('header')
const pin=()=>header.classList.toggle('pinned',window.scrollY>35)
pin()
window.addEventListener('scroll',pin,{passive:true})
// Keep translated deep links, including links from the previous edition.
function updateLinks(){
  const hash=location.hash
  for (const link of document.querySelectorAll<HTMLAnchorElement>('header .language a')) {
    link.hash = document.getElementById(hash.slice(1)) ? hash : ''
  }
}
updateLinks()
window.addEventListener('hashchange',updateLinks)

type Preferences={necessary:true,analytics:boolean,functional:boolean,marketing:boolean}
const key='novik-cookie-consent'
const banner=get('#consent')
const modal=get<HTMLDialogElement>('#settings')
const form=get<HTMLFormElement>('#settings form')
const optional=['analytics','functional','marketing'] as const
const input=(name:typeof optional[number])=>form.elements.namedItem(name) as HTMLInputElement
let preferences:Preferences={necessary:true,analytics:false,marketing:false,functional:false}
function update(pref:Preferences){
  preferences=pref
  const ads=pref.marketing?'granted':'denied'
  const client=window as Window & {gtag?:(...args:unknown[])=>void}
  client.gtag?.('consent','update',{
    ad_storage:ads,ad_user_data:ads,ad_personalization:ads,
    analytics_storage:pref.analytics?'granted':'denied'
  })
}
function save(pref:Preferences){
  try{localStorage.setItem(key,JSON.stringify(pref))}catch{ /* Session choice still applies. */ }
  update(pref)
  modal.close()
  banner.hidden=true
}
try {
  const prior=JSON.parse(localStorage.getItem(key)??'null')
  if(prior?.necessary===true && optional.every(k=>typeof prior[k]==='boolean')) update(prior)
  else banner.hidden=false
} catch { banner.hidden=false }
for(const button of document.querySelectorAll<HTMLButtonElement>('[data-choice]')){
  button.addEventListener('click',()=>{
    const all=button.dataset.choice==='yes'
    save({necessary:true,analytics:all,marketing:all,functional:all})
  })
}
for(const button of document.querySelectorAll<HTMLButtonElement>('[data-customise]')){
  button.hidden=false
  button.addEventListener('click',()=>{
    optional.forEach(k=>input(k).checked=preferences[k])
    modal.showModal()
  })
}
form.addEventListener('submit',e=>{
  e.preventDefault()
  save({necessary:true,analytics:input('analytics').checked,marketing:input('marketing').checked,functional:input('functional').checked})
})
get('#cancel').addEventListener('click',()=>modal.close())

function initialiseFilm(){
  const video=get<HTMLVideoElement>('video')
  const film=get('.film')
  const play=get<HTMLButtonElement>('.play')
  const ring=play.querySelector<SVGCircleElement>('.progress')!
  const reduce=matchMedia('(prefers-reduced-motion: reduce)')
  const data=matchMedia('(prefers-reduced-data: reduce)')
  const network=(navigator as Navigator & {connection?:EventTarget & {saveData?:boolean,effectiveType?:string}}).connection
  const economise=()=>!!(reduce.matches || data.matches || network?.saveData || network?.effectiveType?.includes('2g'))
  let wanted=!economise()
  let inView=false
  const small=matchMedia('(max-width:760px)').matches
  const file=(small?video.dataset.mobile:video.dataset.hd)!
  video.poster=file.replace('.mp4','.webp')
  video.muted=true
  function state(playing:boolean){
    play.setAttribute('aria-label',(playing?play.dataset.pause:play.dataset.play)!)
    play.classList.toggle('playing',playing)
  }
  async function sync(){
    if(!wanted || !inView || document.hidden) {video.pause();return}
    if(!video.hasAttribute('src')) video.src=file
    try{await video.play()}catch(e){
      if((e as Error).name!=='AbortError'){wanted=false;state(false)}
    }
  }
  video.addEventListener('playing',()=>{film.classList.add('ready');state(true)})
  video.addEventListener('pause',()=>state(false))
  video.addEventListener('timeupdate',()=>{if(video.duration)ring.style.strokeDashoffset=String(1-video.currentTime/video.duration)})
  video.addEventListener('error',()=>{film.classList.remove('ready');play.hidden=true})
  play.addEventListener('click',()=>{wanted=video.paused;void sync()})
  play.hidden=false
  new IntersectionObserver(([entry])=>{inView=entry.isIntersecting;void sync()}).observe(film)
  document.addEventListener('visibilitychange',sync)
  for(const policy of [reduce,data,network]) policy?.addEventListener('change',()=>{
    if(economise()){wanted=false;void sync()}
  })
}
if('IntersectionObserver' in window){
  // Let the responsive poster and typography finish before requesting the video.
  if(document.readyState==='complete')initialiseFilm()
  else window.addEventListener('load',initialiseFilm,{once:true})
}
startMotion()

const mark=get('.wordmark')
if('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches){
  const reveal=new IntersectionObserver(([entry])=>{
    if(!entry.isIntersecting || entry.intersectionRatio<.2)return
    mark.classList.replace('waiting','scanning')
    reveal.disconnect()
  },{threshold:.2})
  mark.classList.add('waiting')
  mark.addEventListener('animationend',()=>mark.classList.remove('scanning'),{once:true})
  reveal.observe(mark)
}
