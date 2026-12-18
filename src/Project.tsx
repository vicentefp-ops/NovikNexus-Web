import {Garnet, Logo} from './App'
import {base, brand, email, origin, products, projectPath, type Language} from './content'
import {profiles} from './profiles'
import {honours} from './components/Awards'

const published='2026-12-19'
type Props={lang:Language,product:ReturnType<typeof products>[number]}
export const projectAlternates=(id:string)=>['en','es','x-default'].map(l=>
  <link key={l} rel="alternate" hrefLang={l} href={origin+projectPath(l==='es'?'es':'en',id)}/>)

export function Project({lang,product:p}:Props){
  const es=lang==='es',home=base(lang)
  const {topic,summary,questions}=profiles[lang][p.id]
  const title=p.name+' · '+topic+' | '+brand
  const here=origin+projectPath(lang,p.id)
  const company=origin+'/#organization'
  const project=origin+'/#brand-'+p.id
  const category=es?'Proyectos':'Projects'
  const sources=p.id==='novik'?honours.map(h=>h.url):[]
  const data={
    '@context':'https://schema.org',
    '@graph':[
      {'@type':'Organization','@id':company,name:brand,legalName:'Novik Nexus, S.L.',url:origin+'/',
        logo:origin+'/NNLogo3.png',brand:{'@id':project}},
      {'@type':'Brand','@id':project,name:p.name,description:p.status+'. '+summary,
        ...(p.url?{url:p.url}:{}),...(p.logo?{logo:origin+p.logo}:{})},
      {'@type':'WebSite','@id':origin+'/#website',name:brand,url:origin+'/',publisher:{'@id':company}},
      {'@type':'WebPage','@id':here+'#page',url:here,name:title,description:summary,inLanguage:lang,datePublished:published,
        about:{'@id':project},publisher:{'@id':company},isPartOf:{'@id':origin+'/#website'},
        breadcrumb:{'@id':here+'#path'},...(sources.length?{citation:sources}:{}),
        mainEntity:questions.map(([name,text])=>({'@type':'Question',name,acceptedAnswer:{'@type':'Answer',text}}))},
      {'@type':'BreadcrumbList','@id':here+'#path',itemListElement:[
        {'@type':'ListItem',position:1,name:brand,item:origin+home},
        {'@type':'ListItem',position:2,name:p.name,item:here}]}
    ]
  }
  return <html lang={lang}><head>
    <meta charSet="utf-8"/><meta name="viewport" content="width=device-width, initial-scale=1"/>
    <title>{title}</title><meta name="description" content={summary}/><meta name="author" content={brand}/>
    <meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1"/>
    <link rel="canonical" href={here}/>{projectAlternates(p.id)}
    <link rel="icon" type="image/png" href="/NNLogo3.png"/>
    <meta property="og:type" content="website"/><meta property="og:url" content={here}/>
    <meta property="og:locale" content={es?'es_ES':'en_GB'}/><meta property="og:site_name" content={brand}/>
    <meta property="og:title" content={title}/><meta property="og:description" content={summary}/>
    <meta property="og:image" content={origin+'/social-'+lang+'.jpg'}/>
    <meta name="twitter:card" content="summary_large_image"/>
    <link rel="stylesheet" href="/src/index.css"/><link rel="stylesheet" href="/src/project.css"/>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(data).replaceAll('<','\\u003c')}}/>
  </head><body>
    <Garnet/>
    <header className="pinned"><div className="bar wrap">
      <Logo lang={lang} href={home}/>
      <nav className="language" aria-label={es?'Idioma':'Language'}>
        <a href={projectPath('en',p.id)} lang="en" hrefLang="en" aria-label="EN · English" aria-current={!es?'page':undefined}>EN</a>
        <span>/</span>
        <a href={projectPath('es',p.id)} lang="es" hrefLang="es" aria-label="ES · Español" aria-current={es?'page':undefined}>ES</a>
      </nav>
    </div></header>
    <main className="profile wrap">
      <div className="profile-intro" id={p.logo?p.id:undefined}>
        <div>
          <a className="label" href={home+'#'+p.id}>← {category} · {p.status}</a>
          <h1>{p.name}</h1>
          <p className="subject">{topic}</p>
          <p>{summary}</p>
          <a className="more" href={p.url??('mailto:'+email+'?subject='+p.name)}>{p.link} ↗</a>
        </div>
        {p.logo?<div className="print">
          <img className="study" src={'/'+p.id+'.svg'} width="640" height="380" alt=""/>
          <img className="product-logo" src={p.id==='novik'?'/brands/novik-192.webp':p.logo}
            alt={es?'Logotipo de '+p.name:p.name+' logo'}/>
        </div>:<img src={'/'+p.id+'.svg'} width="640" height="380" alt=""/>}
      </div>
      {questions.map(([q,a])=><section key={q}><h2>{q}</h2><p>{a}</p></section>)}
      {p.id==='novik'&&<section><h2>{es?'Reconocimientos de Novik en 2025':'Novik recognition in 2025'}</h2>
        <ul>{honours.map(h=><li key={h.name}><a href={h.url}>{h.name} · {h[lang][0]} · {h[lang][1]}&nbsp;↗</a></li>)}</ul>
      </section>}
      {p.id==='periovox'&&<a className="more" href={home+'#international'}>{es?'Ver el mapa de países':'View the country map'} →</a>}
      <nav aria-label={category} className="related">
        <a href={home+'#ecosystem'}>{category}</a>
        {products(lang).filter(other=>other.id!==p.id).map(other=>
          <a key={other.id} href={projectPath(lang,other.id)}>{other.name}</a>)}
      </nav>
      <p className="byline">Novik Nexus · <time dateTime={published}>{es?'19 de diciembre de 2026':'19 December 2026'}</time></p>
    </main>
    <footer><div className="wrap foot-legal">
      <span>Novik Nexus, S.L. · Alcantarilla, Murcia, {es?'España':'Spain'}</span>
      <nav aria-label={es?'Información':'Information'}>
        <a href={home+'#contact'}>{es?'Contacto':'Contact'}</a>
        <a href={home+'privacy-policy.html'}>{es?'Privacidad':'Privacy'}</a>
        <a href={home+'terms-of-use.html'}>{es?'Términos de uso':'Terms of use'}</a>
      </nav>
    </div></footer>
  </body></html>
}
