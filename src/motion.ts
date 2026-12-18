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

function globe(){
  const node=document.querySelector<HTMLElement>('#international')!
  const canvas=node.querySelector('canvas')!
  const ctx=surface(canvas,600,600)
  const buttons=Array.from(node.querySelectorAll<HTMLButtonElement>('[data-country]'))
  const panels=Array.from(node.querySelectorAll<HTMLElement>('[data-example]'))
  const places=[[-1.21,37.97],[-97,38],[2.35,48.86]]
  const points=rows.flatMap((row,i)=>{
    const phi=(90-1.5*i)*rad
    const n=Math.round(240*cos(phi))
    return [...row].map(c=>[(c.charCodeAt(0)-64)/n*PI*2-PI,cos(phi),sin(phi)])
  })
  let longitude=-58,latitude=14,frame=0,selected=0
  const draw=()=>{
    ctx.clearRect(0,0,600,600)
    const s=sin(latitude*rad),c=cos(latitude*rad)
    function project(lon:number,p:number,q:number) {
      const t=lon-longitude*rad
      const z=cos(t)*p
      return [300+265*sin(t)*p,300-265*(q*c-z*s),q*s+z*c]
    }
    function circle(x:number,y:number,r:number){ctx.moveTo(x+r,y);ctx.arc(x,y,r,0,2*PI)}
    ctx.strokeStyle='#ffdad745'
    ctx.lineWidth=.85
    ctx.beginPath()
    circle(300,300,265)
    circle(300,300,282)
    ctx.stroke()
    ctx.strokeStyle='#fff2'
    ctx.beginPath()
    for(let i=0;i<18;i++){
      let down=false
      for(let j=-180;j<=180;j+=2){
        const lat=i<12?j/2:i*30-435
        const lon=i<12?i*30:j
        const [x,y,z]=project(lon*rad,cos(lat*rad),sin(lat*rad))
        if(z<0){down=false;continue}
        if(down)ctx.lineTo(x,y)
        else ctx.moveTo(x,y)
        down=true
      }
    }
    ctx.stroke()
    ctx.fillStyle='#ffcec5'
    ctx.beginPath()
    for(const [lon,p,q] of points){
      const [x,y,z]=project(lon,p,q)
      if(z>.01)circle(x,y,.5+z*1.65)
    }
    ctx.fill()
    const [lon,lat]=places[selected]
    const [x,y,z]=project(lon*rad,cos(lat*rad),sin(lat*rad))
    if(z>0){
      ctx.beginPath();circle(x,y,15);ctx.fillStyle='#ff443e77';ctx.fill()
      ctx.beginPath();circle(x,y,7);ctx.fillStyle='#fff';ctx.fill()
      ctx.beginPath();circle(x,y,4.5);ctx.fillStyle='#b51340';ctx.fill()
      ctx.beginPath();circle(x,y,22);ctx.strokeStyle='#fff9';ctx.stroke()
    }
  }
  const go=(index:number)=>{
    selected=index
    buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(index===i)))
    panels.forEach((panel,i)=>panel.hidden=i!==index)
    cancelAnimationFrame(frame)
    const start=performance.now(),from=longitude,tilt=latitude
    const update=(now:number)=>{
      const u=reduced.matches?1:Math.min(1,Math.max(0,(now-start)/1400))
      const mix=u*u*(3-2*u)
      longitude=from+(places[index][0]-from)*mix
      latitude=tilt+(places[index][1]-tilt)*mix
      draw()
      if(u<1)frame=requestAnimationFrame(update)
    }
    update(start)
  }
  node.classList.add('interactive')
  panels.forEach((panel,i)=>panel.hidden=i!==0)
  buttons.forEach((b,i)=>b.addEventListener('click',()=>go(i)))
  draw()
  once(canvas,()=>go(selected))
}

export function startMotion(){
  if(!('IntersectionObserver' in window))return
  document.querySelectorAll<HTMLElement>('.print').forEach(animatePlate)
  document.querySelectorAll('.arrive').forEach(n=>once(n,()=>n.classList.add('entered')))
  globe()
}
