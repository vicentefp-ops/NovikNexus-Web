// Original line studies for the four tools. Decorative, with no case data.
const seq = (n: number) => Array.from({length:n}, (_,i)=>i)
const fixed = (x:number) => Number(x.toFixed(1))
function drawing(id:string) {
  switch(id) {
    case 'novik':
      return seq(28).map(i=>{
        const y=85+i*5, d=i*1.6
        return <path key={i} d={`M90 ${y+49} C210 ${y-75+d} 240 ${y+104-d} 343 ${y-4} S492 ${y-32} 555 ${y+6} L455 ${y+65} C350 ${y-1} 328 ${y+184-d} 207 ${y+107} Z`}/>
      })
    case 'periovox':
      return seq(43).map(i=><path key={i} d={seq(136).map(j=>{
        const x=j*4+50
        const u=(x-320)/122, amp=120*Math.exp(-u*u)
        const y=190+Math.sin(7*u+i*.105)*amp*(.85+.22*Math.cos(i*.15))+(i-21)*.59
        return (j?'L':'M')+x+' '+fixed(y)
      }).join('')}/>)
    case 'chromic':
      return seq(47).map(i=><rect key={i} x="260" y="52" width="120" height="235" rx="54" transform={`rotate(${i*3.2-74} 320 256)`} stroke={`hsl(${198+i*2.7} 55% 50%)`}/>)
    default:
      return <g transform="rotate(24 320 190)">{seq(34).map(i=>{
        const y=i*8+48, width=i<5?94:83-(i-5)*1.5
        const x=width+Math.sin(i*1.6)*7
        return <ellipse key={i} cx="320" cy={y} rx={fixed(x)} ry={fixed(width*.26)}/>
      })}</g>
  }
}
export function Study({id}:{id:string}) {
  return <svg xmlns="http://www.w3.org/2000/svg" color={({novik:"#1f3547",periovox:"#166f84",chromic:"#725999",implantik:"#881949"} as Record<string,string>)[id]} className="study" viewBox="0 0 640 380" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinejoin="round">
    <g>{drawing(id)}</g>
  </svg>
}
