import type { Language } from '../content'

export const honours=[
  {name:'Gaceta Dental',event:'28.ª edición',eventEn:'28th edition',
   url:'https://gacetadental.com/2025/09/mas-de-300-profesionales-celebraron-excelencia-odontologica-28-premios-gaceta-dental/',
   es:['Ganador','Premio al Mejor Avance Tecnológico'],en:['Winner','Best Technological Advancement Award']},
  {name:'Barcelona Dental Show',event:'Advanced Dentistry Awards',eventEn:'Advanced Dentistry Awards',
   url:'https://www.dentalshowbcn.com/awards/',
   es:['Finalista','Premio Fundació SCOE a la Mejor Innovación Digital'],
   en:['Finalist','Fundació SCOE Award for Best Digital Innovation']}
]

function Laurel(){
  return <svg viewBox="0 0 100 76" width="100" height="76" aria-hidden="true" fill="currentColor">
    {[1,-1].map(side=><g key={side} transform={side===1?'':'translate(100 0) scale(-1 1)'}>
      <path d="M56 72Q7 60 17 21" stroke="currentColor" fill="none"/>
      {Array.from({length:7},(_,i)=>{
        const t=i/7, x=16-12*t+48*t*t, y=22+60*t-15*t*t
        return <g key={i} transform={'translate('+x+' '+y+') rotate('+(i*11-10)+')'}>
          {i!==0 && <path d="M0 0Q-10-2-12-14Q-2-9 0 0"/>}
          <path d="M0 0Q0-10 10-16Q10-6 0 0"/>
        </g>
      })}
    </g>)}
    <path d="M50 20L53 30L64 32L55 38L58 49L50 42L42 49L45 38L36 32L47 30Z"/>
  </svg>
}
export default function Awards({lang}:{lang:Language}){
  const es=lang==='es'
  return <section className="honours" id="about" aria-labelledby="vision">
    <div className="wrap">
      <div className="honours-title arrive">
        <Laurel/>
        <h2 id="vision">{es?'Reconocimientos a':'Recognition for'} <em>Novik</em></h2>
      </div>
      <div id="traction">
        {honours.map(h=><a key={h.name} href={h.url} className="honour arrive">
          <div>
            <span>{h[lang][0]} · 2025</span>
            <h3>{h.name}</h3>
            <p>{es?h.event:h.eventEn}</p>
          </div>
          <p>{h[lang][1]}</p>
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M4 20 20 4M6 4h14v14"/></svg>
        </a>)}
      </div>
    </div>
  </section>
}
