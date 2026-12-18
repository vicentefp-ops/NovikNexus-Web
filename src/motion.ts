import {regions} from './reach'
import {lines} from './lines'
import {rows} from './land'

const reduced = matchMedia('(prefers-reduced-motion: reduce)')
const {PI,sin,cos} = Math
const rad=PI/180
const once=(node:Element,fn:()=>void)=>{
  const observer=new IntersectionObserver(([entry])=>{
    if(entry.isIntersecting){fn();observer.disconnect()}
  },{threshold:.18})
  observer.observe(node)
}

function surface(canvas:HTMLCanvasElement,w:number,h:number){
  const k=Math.min(2,window.devicePixelRatio || 1)
  canvas.width=w*k
  canvas.height=h*k
  const ctx=canvas.getContext('2d')!
  ctx.scale(k,k)
  return ctx
}

// Motion plays only on entry or user interaction. Never run five render loops offscreen.
function animatePlate(el:HTMLElement) {
  const canvas=el.querySelector('canvas')!
  const replay=el.querySelector('button')!
  const id=el.closest('article')!.id
  const ctx=surface(canvas,640,380)
  let frame=0
  ctx.lineWidth=1.25
  ctx.lineJoin='round'
  function stop(){
    cancelAnimationFrame(frame)
    frame=0
    el.classList.remove('moving')
  }
  function play(){
    if(reduced.matches || frame) return
    const start=performance.now()
    let last=-100
    const render=(now:number)=>{
      const u=Math.max(0,(now-start)/3950)
      if(u>=1 || reduced.matches || document.hidden){stop();return}
      frame=requestAnimationFrame(render)
      if(now-last<30)return
      last=now
      const t=PI*(1-cos(u*PI))
      ctx.clearRect(0,0,640,380)
      for (const [d,c] of lines(id,t)) {
        ctx.strokeStyle=c
        ctx.stroke(new Path2D(d))
      }
      el.classList.add('moving')
    }
    render(start)
  }
  replay.hidden=false
  replay.addEventListener('click',()=>{stop();play()})
  el.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')play()})
  const observer=new IntersectionObserver(([e])=>{
    if(!e.isIntersecting)stop()
    else if(e.intersectionRatio>.25)play()
  },{threshold:[0,.27]})
  observer.observe(el)
}

// Orthographic projection. Country centres and land are in the same rotating frame.
function globe(){
  const section=document.querySelector<HTMLElement>('#international')!
  const stage=section.querySelector<HTMLElement>('.atlas-stage')!
  const canvas=stage.querySelector('canvas')!
  if(!canvas.getContext('2d'))return
  const ctx=surface(canvas,840,840)
  const controls=Array.from(stage.querySelectorAll<HTMLButtonElement>('[data-region]'))
  const panels=Array.from(stage.querySelectorAll<HTMLElement>('[data-panel]'))
  const clamp=(n:number)=>Math.min(1,Math.max(0,n))
  const ease=(t:number)=>t*t*(3-2*t)
  const vector=(longitude:number,latitude:number)=>{
    const l=longitude*rad,f=latitude*rad
    return [sin(l)*cos(f),sin(f),cos(l)*cos(f)]
  }
  const land=rows.flatMap((row,i)=>{
    const lat=90-i*1.5,n=Math.round(240*cos(lat*rad))
    return [...row].map(c=>vector((c.charCodeAt(0)-64)/n*360-180,lat))
  })
  const markers=regions.flatMap((region,i)=>region.countries.map(([,lon,lat])=>({pos:vector(lon,lat),i})))
  const mesh=Array.from({length:18},(_,i)=>Array.from({length:121},(_,j)=>
    i<12?vector(i*30,j*1.5-90):vector(j*3-180,30*i-435)))
  const last=regions.length-1
  let selected=-1
  function select(index:number){
    if(selected===index)return
    selected=index
    controls.forEach((b,i)=>b.setAttribute('aria-pressed',String(index===i)))
    panels.forEach((p,i)=>p.hidden=index!==i)
  }

  function paint(value:number,entry=1){
    const idx=Math.min(Math.floor(value),last-1)
    const phase=ease(value-idx)
    const [lon,lat]=regions[idx].view.map((n,i)=>n+(regions[idx+1].view[i]-n)*phase)
    const angle=(lon-(1-entry)*48)*rad, tilt=(lat+(1-entry)*20)*rad
    const a=sin(angle),b=cos(angle),s=sin(tilt),c=cos(tilt)
    const radius=354+28*sin(phase*PI)+60*(1-entry)+(idx===1?1-phase:idx===0?phase:0)*27
    const project=([x,y,z]:number[])=>{
      const depth=x*a+z*b
      return [420+radius*(x*b-z*a),420-radius*(y*c-depth*s),y*s+depth*c]
    }
    function circle(x:number,y:number,r:number){ctx.moveTo(x+r,y);ctx.arc(x,y,r,0,PI*2)}
    function disk(x:number,y:number,r:number,colour:string|CanvasGradient){
      ctx.beginPath();circle(x,y,r);ctx.fillStyle=colour;ctx.fill()
    }
    ctx.clearRect(0,0,840,840)
    const halo=ctx.createRadialGradient(420,420,radius*.98,420,420,radius*1.13)
    halo.addColorStop(0,'#ffb8a847');halo.addColorStop(1,'#ff557500')
    disk(420,420,radius*1.13,halo)
    const sea=ctx.createRadialGradient(290,232,0,394,397,radius*1.09)
    sea.addColorStop(0,'#9b2449');sea.addColorStop(.64,'#70112f');sea.addColorStop(.93,'#420b20');sea.addColorStop(1,'#903656')
    disk(420,420,radius,sea)
    ctx.lineWidth=1
    ctx.beginPath();circle(420,420,radius);ctx.strokeStyle='#ffcccaa6';ctx.stroke()
    ctx.beginPath();circle(420,420,radius+20);ctx.strokeStyle='#ffc2bb49';ctx.stroke()
    ctx.beginPath()
    for(let i=0;i<120;i++){
      const t=i*PI/60+angle*.18,r=radius+20
      ctx.moveTo(420+r*sin(t),420+r*cos(t))
      const q=r+(i%5===0?8:3)
      ctx.lineTo(420+q*sin(t),420+q*cos(t))
    }
    ctx.stroke()
    ctx.beginPath()
    for(const line of mesh){
      let visible=false
      for(const point of line){
        const [x,y,z]=project(point)
        if(z<0){visible=false;continue}
        if(visible)ctx.lineTo(x,y)
        else ctx.moveTo(x,y)
        visible=true
      }
    }
    ctx.strokeStyle='#ffd9cd26';ctx.stroke()
    ctx.beginPath()
    for(const v of land){
      const [x,y,z]=project(v)
      if(z>.01)circle(x,y,.6+z*2.15)
    }
    const ink=ctx.createLinearGradient(180,120,680,720)
    ink.addColorStop(0,'#ffe1cf');ink.addColorStop(1,'#e7959d')
    ctx.fillStyle=ink;ctx.fill()
    for(const {pos,i} of markers){
      const [x,y,z]=project(pos)
      if(z<=.025)continue
      const strength=clamp(1-Math.abs(value-i))
      ctx.globalAlpha=clamp(z*7)*(.48+strength*.52)
      const size=(3+strength*3.1)*(.68+.32*z)
      if(strength>0){
        const glow=ctx.createRadialGradient(x,y,0,x,y,size*4.6)
        glow.addColorStop(0,'#ffb990');glow.addColorStop(.32,'#ff4a42c9');glow.addColorStop(1,'#ff443300')
        disk(x,y,size*4.6,glow)
        ctx.beginPath();circle(x,y,size*(1.85+1.3*(1-strength)))
        ctx.strokeStyle='#fff4d8c7';ctx.stroke()
      }
      disk(x,y,size+1.6,'#a11232')
      disk(x,y,size,'#fff9e8')
    }
    ctx.globalAlpha=1
    select(Math.round(value))
  }

  // Scroll remains native. The sticky panel releases after the last continent.
  // On short screens or with reduced motion, offer the same five views as buttons.
  section.classList.add('interactive')
  let pending=0,visible=false,pinned=false,position=-1,previousEntry=-1
  const measure=()=>{
    const rect=section.getBoundingClientRect()
    const offset=Number.parseFloat(getComputedStyle(stage).top)||0
    const distance=rect.height-stage.offsetHeight
    return {start:rect.top-offset,distance}
  }
  function update(){
    pending=0
    if(!visible)return
    const {start,distance}=measure()
    const target=pinned?last*clamp(-start/Math.max(1,distance)):Math.max(0,selected)
    const entry=pinned?ease(clamp(1-start/Math.max(1,innerHeight*.83))):1
    if(position===target && previousEntry===entry)return
    position=target
    previousEntry=entry
    paint(target,entry)
  }
  function schedule(){
    if(!pending && visible)pending=requestAnimationFrame(update)
  }
  function layout(){
    section.classList.remove('scrub')
    const offset=Number.parseFloat(getComputedStyle(stage).top)||0
    pinned=!reduced.matches && stage.offsetHeight+offset<=innerHeight+2
    section.classList.toggle('scrub',pinned)
    position=-1
    schedule()
  }
  controls.forEach((btn,i)=>btn.addEventListener('click',()=>{
    if(!pinned){position=i;paint(i);return}
    const {start,distance}=measure()
    window.scrollTo({top:window.scrollY+start+distance*i/last,behavior:'smooth'})
  }))
  select(0)
  layout()
  window.addEventListener('scroll',schedule,{passive:true})
  window.addEventListener('resize',layout,{passive:true})
  reduced.addEventListener('change',layout)
  document.fonts.ready.then(layout)
  new IntersectionObserver(([entry])=>{
    visible=entry.isIntersecting
    if(visible)schedule()
  },{rootMargin:'140px'}).observe(section)
}

export function startMotion(){
  if(!('IntersectionObserver' in window))return
  document.querySelectorAll<HTMLElement>('.print').forEach(animatePlate)
  document.querySelectorAll('.arrive').forEach(n=>once(n,()=>n.classList.add('entered')))
  globe()
}
