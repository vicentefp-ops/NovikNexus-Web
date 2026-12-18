import type { Language } from '../content'

const countries=[
  {en:'Spain',es:'España',line:'Incisivo central superior derecho',lang:'es',system:'FDI',number:'11'},
  {en:'United States',es:'Estados Unidos',line:'Upper right central incisor',lang:'en',system:'ADA',number:'8'},
  {en:'France',es:'Francia',line:'Incisive centrale supérieure droite',lang:'fr',system:'FDI',number:'11'}
]
export default function International({lang}:{lang:Language}) {
  const es=lang==='es'
  return <section id="international">
    <div className="wrap atlas">
      <div>
        <p className="label">{es?'Entre países':'Across countries'}</p>
        <h2>{es?'Un mismo diente.':'One tooth.'} <em>{es?'Dos números.':'Two numbers.'}</em></h2>
        <p>{es
          ?'En una consulta de España, el incisivo central superior derecho permanente se puede registrar como 11. En Estados Unidos, con la numeración Universal, ese mismo diente es el 8.'
          :'In Spain, a dentist using FDI notation records the permanent upper right central incisor as 11. In the United States, a colleague using Universal numbering calls the same tooth number 8.'}</p>
        <p>{es
          ?'Por eso PerioVox permite elegir la numeración y dictar en 99 idiomas. La interfaz se puede usar en español, inglés y francés. Prueba los tres ejemplos.'
          :'That is why PerioVox offers both numbering systems. It supports dictation in 99 languages, with an interface in English, Spanish and French. Try the three examples.'}</p>
      </div>
      <canvas width="600" height="600" aria-hidden="true"/>
      <div className="examples">
        <div className="switcher" role="group" aria-label={es?'Ejemplos por país':'Examples by country'}>
          {countries.map((c,i)=><button type="button" key={c.lang} data-country={i} aria-pressed={i===0}>{c[lang]}</button>)}
        </div>
        <div aria-live="polite" aria-atomic="true">
          {countries.map(c=><div key={c.lang} className="notation" data-example={c.lang}>
            <strong>{c.number}</strong>
            <div><small>{c[lang]} · {c.system}</small><p lang={c.lang}>{c.line}</p></div>
          </div>)}
        </div>
      </div>
    </div>
  </section>
}
