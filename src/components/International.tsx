import type { Language } from '../content'
import {regions,totalCountries} from '../reach'

export default function International({lang}:{lang:Language}) {
  const es=lang==='es'
  const names=new Intl.DisplayNames(lang,{type:'region'})
  const regionsLabel=es?'Explorar por continente':'Explore by continent'
  return <section id="international" aria-labelledby="reach-title">
    <div className="atlas-stage">
      <div className="wrap atlas">
        <div className="reach">
          <p className="label">{es?'Alcance internacional':'International reach'}</p>
          <h2 id="reach-title">
            <span>{es?'Profesionales registrados en':'Registered professionals in'}</span>
            <strong>{totalCountries}</strong> <em>{es?'países':'countries'}</em>
          </h2>
          <p className="source">Novik · PerioVox <span> / </span> <time dateTime="2026-12-18">{es?'Diciembre de 2026':'December 2026'}</time></p>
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
