import type { Language } from '../content'
import {regions,totalCountries} from '../reach'

export default function International({lang}:{lang:Language}) {
  const es=lang==='es'
  const names=new Intl.DisplayNames(lang,{type:'region'})
  const regionsLabel=es?'Explorar por continente':'Explore by continent'
  return <section id="international" aria-labelledby="reach-title">
    <div className="atlas-stage">
      <div className="wrap atlas">
        <div className="reach-intro">
          <p className="label">{es?'Alcance internacional':'International reach'}</p>
          <h2 id="reach-title">{es?'Nacimos en España.':'Born in Spain.'} <em>{es?'Pensamos en global.':'Thinking globally.'}</em></h2>
          <p className="reach-copy">{es?'Nacimos en España con la mirada puesta en el mundo. Hoy, profesionales de cinco continentes han dado el primer paso para descubrir nuestras soluciones de inteligencia artificial aplicada a la odontología.':'We started in Spain with our sights set on the world. Today, dental professionals on five continents have taken the first step towards discovering how we bring artificial intelligence to dentistry.'}</p>
        </div>
        <div className="reach">
          <p className="reach-stat">
            <span className="tally"><strong>{totalCountries}</strong><span aria-hidden="true" hidden/></span> <em>{es?'países.':'countries.'}</em>
          </p>
          <p className="reach-motto">{es?'Cinco continentes. Una misma visión.':'Five continents. One shared vision.'}</p>
          <p className="source">{es?'Registros en Novik y PerioVox':'Novik and PerioVox registrations'} · <a href="/countries-data-license.txt" target="_blank" rel="noreferrer">{es?'Datos geográficos':'Map data'}</a></p>
        </div>
        <div className="orbit" aria-hidden="true">
          <canvas width="840" height="840"/>
        </div>
        <div className="itinerary">
          <div className="steps" role="group" aria-label={regionsLabel}>
            {regions.map((r,i)=><button type="button" key={r.en} data-region={i} aria-pressed={i===0} aria-controls={'group-'+i}>{r[lang]}</button>)}
          </div>
          <div className="continents">
            {regions.map((r,i)=><div id={'group-'+i} key={r.en} data-panel={i}>
              <h3>{r[lang]}</h3>
              <ul>{r.countries.map(([code])=>[code,names.of(code)!]).sort((a,b)=>a[1].localeCompare(b[1],lang)).map(([code,name])=>
                <li key={code} data-iso={code}>{name}</li>)}</ul>
            </div>)}
          </div>
          <a className="skip-atlas" href="#questions">{es?'Saltar el recorrido':'Skip the tour'} <span aria-hidden="true">↓</span></a>
        </div>
      </div>
    </div>
  </section>
}
