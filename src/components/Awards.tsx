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

// Both branches follow the same circular arc. Each pair of leaves opens
// at its attachment point as the stroke reaches it, starting at the base.
const leaves=Array.from({length:10},(_,i)=>{
  const angle=104+13*i
  const rad=angle*Math.PI/180
  const x=(100+76*Math.cos(rad)).toFixed(2)
  const y=(77+76*Math.sin(rad)).toFixed(2)
  return `translate(${x} ${y}) rotate(${angle-180})`
})

function Laurel({id}:{id:string}){
  const gold='gold-'+id
  return <svg viewBox="0 0 200 164" width="200" height="164" aria-hidden="true" className="laurel" fill="currentColor">
    <defs>
      <linearGradient id={gold} x1="0" x2="1" y1="0" y2="1">
        <stop stopColor="#c48054"/><stop offset=".48" stopColor="#ffe2b7"/><stop offset="1" stopColor="#d89764"/>
      </linearGradient>
    </defs>
    {[1,-1].map(side=><g key={side} transform={side===1?'':'translate(200 0) scale(-1 1)'}>
      <path className="stem" d="M115.8 151.34A76 76 0 0 1 43.52 26.14" pathLength="1" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"/>
      {leaves.map((transform,i)=><g key={i} transform={transform}>
        <g className="sprig" style={{animationDelay:`calc(var(--delay) + ${175+85*i}ms)`}}>
          <path fill={`url(#${gold})`} d="M0 0C-12-4-16-13-16-25C-7-19-1-12 0 0Z"/>
          <path fill="#8f502f" opacity=".38" d="M0 0Q-10-10-16-25Q-12-7 0 0"/>
          {i<9?<path fill={`url(#${gold})`} d="M0 0Q-1-14 12-22Q12-8 0 0"/>:
            <path fill={`url(#${gold})`} d="M0 0Q-6-15 4-32Q10-13 0 0"/>}
        </g>
      </g>)}
    </g>)}
    <path className="award-star" fill={`url(#${gold})`} d="M100 25l3.5 8 8.7.8-6.6 5.8 2 8.5-7.6-4.5-7.6 4.5 2-8.5-6.6-5.8 8.7-.8Z"/>
  </svg>
}

export default function Awards({lang}:{lang:Language}){
  const es=lang==='es'
  return <section className="honours" id="about" aria-labelledby="vision">
    <div className="wrap">
      <div className="honours-intro">
        <div className="honours-title arrive">
          <p className="label">{es?'Premios':'Awards'} · Novik</p>
          <h2 id="vision">{es?'Dos reconocimientos.':'Two honours.'} <em>{es?'Y esto es solo el principio.':'And this is just the beginning.'}</em></h2>
        </div>
        <div className="honours-copy arrive">
          <p>{es?'Los reconocimientos que ha recibido Novik representan un hito en nuestra trayectoria y un estímulo para seguir elevando nuestras aspiraciones.':'The recognition Novik has received marks a milestone for us and inspires us to aim even higher.'}</p>
          <p>{es?'En Novik Nexus queremos que las ideas que hoy despiertan el interés del sector se conviertan mañana en herramientas imprescindibles para los profesionales de todo el mundo.':'At Novik Nexus, we want the ideas that capture the dental community’s attention today to become essential tools for professionals around the world tomorrow.'}</p>
        </div>
      </div>
      <div id="traction">
        {honours.map((h,i)=><a key={h.name} href={h.url} className="honour arrive">
          <div className="distinction">
            <Laurel id={String(i)}/>
            <div className="award-result"><b>{h[lang][0]}</b> <time dateTime="2025">2025</time></div>
          </div>
          <div className="award-info">
            <h3>{h.name}</h3>
            <p>{es?h.event:h.eventEn}</p>
            <p>{h[lang][1]}</p>
          </div>
          <svg className="award-arrow" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M4 20 20 4M6 4h14v14"/></svg>
        </a>)}
      </div>
    </div>
  </section>
}
