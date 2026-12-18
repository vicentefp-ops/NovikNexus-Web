import {lines} from '../lines'

// Static counterpart for crawlers, reduced motion and script-free readers.
export function Study({id}:{id:string}) {
  return <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 380" fill="none" strokeWidth="1.25" strokeLinejoin="round">
    {lines(id,0).map(([d,color],i)=><path key={i} d={d} stroke={color}/>)}
  </svg>
}
