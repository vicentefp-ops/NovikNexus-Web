// Decorative studies. No patient scans, biometric data or audio.
type Line = [path:string,stroke:string]
const seq=(n:number,point:(i:number)=>Line)=>Array.from({length:n},(_,i)=>point(i))
const {sin,cos,exp,PI}=Math
const n=(x:number)=>Math.round(x*10)/10
function path(count:number,p:(i:number)=>number[]) {
  let d=''
  for(let i=0;i<count;i++){
    const [x,y]=p(i)
    d+=(i?'L':'M')+n(x)+' '+n(y)
  }
  return d
}
// Stylised sagittal contours. A moving section plane traces a synthetic profile.
const profile=[
  [347,27],[312,26],[279,33],[249,49],[230,72],[219,93],[218,113],
  [219,128],[226,136],[222,147],[214,165],[200,183],[199,189],[204,193],
  [219,197],[220,208],[213,217],[216,221],[226,224],[216,230],[217,235],
  [224,243],[225,248],[220,257],[218,267],[221,278],[234,286],[249,287],
  [291,279],[304,285],[308,308],[302,350]
]
function silhouette(i:number,phase:number) {
  const u=i/35
  const theta=u*1.35+.17*sin(phase)*sin(u*PI)
  return path(profile.length,j=>{
    const [x,y]=profile[j]
    const center=363+62*Math.max(0,(y-269)/85)
    const cheek=exp(-(((y-177)/45)**2))*sin(theta*2.7)*17
    const z=(center-x)*cos(theta)+cheek
    const xx=center-z+u*46+u*u*15
    return [xx+9*sin(phase)*u,y+(195-y)*u*u*.29+u*16*cos(y/56)]
  })
}
export function lines(id:string,t:number):Line[]{
 switch(id){
  case 'novik': return seq(30,i=>{
    const f=i/29
    const offset=sin(PI*f)*sin(t)*25
    const y=n(74+i*5+offset),d=n(i*1.9+sin(t+f*3)*38)
    return [`M90 ${y+49} C210 ${n(y-75+d)} 240 ${n(y+104-d)} 343 ${n(y-4)} S492 ${n(y-32)} 555 ${n(y+6)} L455 ${n(y+65)} C350 ${y-1} 328 ${n(y+184-d)} 207 ${n(y+107)} Z`,'#1f3547']
  })
  case 'periovox':return seq(35,i=>[path(116,j=>{
    const x=j*4.6+53
    const u=(x-320)/122,amp=129*exp(-((u-.39*sin(t))**2))
    return [x,190+sin(7*u+i*.126-t*2)*amp*(.76+.18*cos(t*3+i*.14))+(i-17)*.7]
  }),'#166f84'])
  case 'chromic':return seq(45,i=>{
    const angle=(i-22)*.058*(1+.28*sin(t))+.21*sin(t*2)
    const c=cos(angle),s=sin(angle)
    return [path(75,j=>{
      const a=2*PI*j/74
      const x=58*sin(a),y=-84+127*cos(a)
      return [320+x*c-y*s,247+x*s+y*c]
    }),`hsl(${n(196+i*2.9+48*sin(t+i/15))},80%,${n(65+10*sin(t*2+i/9))}%)`]
  })
  case 'implantik':return seq(34,i=>{
    const y=i*8-142,width=i<5?94:83-(i-5)*1.5
    const r=width+sin(i*1.6-t*2)*7
    const angle=.38+.1*sin(t)
    return [path(61,j=>{
      const a=j*PI/30,x=r*cos(a),z=y+width*.28*sin(a)+3*cos(a+t+i*.8)
      return [320+x*cos(angle)-z*sin(angle),195+x*sin(angle)+z*cos(angle)]
    }),'#881949']
  })
  default:return seq(36,i=>[silhouette(i,t),`hsl(${n(18+i*.9)},48%,${n(33+20*(.5+.5*cos(i*.17-t)))}%)`])
 }
}
