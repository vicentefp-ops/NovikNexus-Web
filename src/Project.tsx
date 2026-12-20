import {Garnet, Logo} from './App'
import {base, brand, email, founder, legalName, origin, products, projectPath, type Language} from './content'
import {profiles} from './profiles'
import {honours} from './components/Awards'

const published='2026-12-19'
type Props={lang:Language,product:ReturnType<typeof products>[number]}
export const projectAlternates=(id:string)=>['en','es','x-default'].map(l=>
  <link key={l} rel="alternate" hrefLang={l} href={origin+projectPath(l==='es'?'es':'en',id)}/>)

export function Project({lang,product:p}:Props){
  const es=lang==='es',home=base(lang)
  const {topic,title,meta,h1,summary,body,questions}=profiles[lang][p.id]
  const here=origin+projectPath(lang,p.id)
  const company=origin+'/#organization'
  const project=origin+'/#brand-'+p.id
  const software=here+'#software'
  const category=es?'Proyectos':'Projects'
  const sources=p.id==='novik'?honours.map(h=>h.url):[]
  const faq=questions.map(([name,text])=>({'@type':'Question',name,acceptedAnswer:{'@type':'Answer',text}}))
  const graph:Record<string,unknown>[]=[
    {'@type':'Organization','@id':company,name:brand,legalName,url:origin+'/',
      logo:origin+'/NNLogo3.png',founder:{'@type':'Person',name:founder.name,alternateName:founder.alternateName,
        sameAs:[founder.linkedin]},brand:{'@id':project}},
    {'@type':'Brand','@id':project,name:p.name,description:p.status+'. '+summary,
      ...(p.url?{url:p.url}:{}),...(p.logo?{logo:origin+p.logo}:{})},
    {'@type':'WebSite','@id':origin+'/#website',name:brand,url:origin+'/',publisher:{'@id':company}},
    {'@type':'WebPage','@id':here+'#page',url:here,name:title,description:meta,inLanguage:lang,datePublished:published,
      about:{'@id':p.id==='novik'||p.id==='periovox'?software:project},publisher:{'@id':company},isPartOf:{'@id':origin+'/#website'},
      breadcrumb:{'@id':here+'#path'},...(sources.length?{citation:sources}:{}),
      mainEntity:{'@id':here+'#faq'}},
    {'@type':'FAQPage','@id':here+'#faq',url:here,inLanguage:lang,mainEntity:faq},
    {'@type':'BreadcrumbList','@id':here+'#path',itemListElement:[
      {'@type':'ListItem',position:1,name:brand,item:origin+home},
      {'@type':'ListItem',position:2,name:p.name,item:here}]}
  ]
  if(p.id==='novik'||p.id==='periovox'){
    graph.splice(2,0,{
      '@type':'SoftwareApplication','@id':software,name:p.name,applicationCategory:'MedicalApplication',
      operatingSystem:'Web',url:p.url,description:meta,publisher:{'@id':company},
      ...(p.id==='periovox'?{isAccessibleForFree:true,offers:{'@type':'Offer',price:'0',priceCurrency:'EUR'}}:{})
    })
  }
  const data={'@context':'https://schema.org','@graph':graph}
  const logoSrc=p.id==='novik'?'/brands/novik-192.webp':p.logo
  return <html lang={lang}><head>
    <meta charSet="utf-8"/><meta name="viewport" content="width=device-width, initial-scale=1"/>
    <title>{title}</title><meta name="description" content={meta}/><meta name="author" content={brand}/>
    <meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1"/>
    <link rel="canonical" href={here}/>{projectAlternates(p.id)}
    <link rel="icon" type="image/png" href="/NNLogo3.png"/>
    <meta property="og:type" content="website"/><meta property="og:url" content={here}/>
    <meta property="og:locale" content={es?'es_ES':'en_GB'}/><meta property="og:site_name" content={brand}/>
    <meta property="og:title" content={title}/><meta property="og:description" content={meta}/>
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
          <h1>{h1}</h1>
          <p className="subject">{topic}</p>
          <p>{summary}</p>
          <a className="more" href={p.url??('mailto:'+email+'?subject='+p.name)}>{p.link} ↗</a>
        </div>
        {p.logo?<div className="print">
          <img className="study" src={'/'+p.id+'.svg'} width="640" height="380" alt={es?'Ilustración lineal abstracta de '+p.name:'Abstract line illustration for '+p.name}/>
          <img className="product-logo" src={logoSrc!}
            alt={es?'Logotipo de '+p.name:p.name+' logo'}/>
        </div>:<img src={'/'+p.id+'.svg'} width="640" height="380" alt={es?'Ilustración lineal abstracta de '+p.name:'Abstract line illustration for '+p.name}/>}
      </div>
      <div className="profile-body">{body.map(text=><p key={text}>{text}</p>)}</div>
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
      <span>{legalName} · Alcantarilla, Murcia, {es?'España':'Spain'}</span>
      <nav aria-label={es?'Información':'Information'}>
        <a href={home+'#contact'}>{es?'Contacto':'Contact'}</a>
        <a href={home+'privacy-policy.html'}>{es?'Privacidad':'Privacy'}</a>
        <a href={home+'terms-of-use.html'}>{es?'Términos de uso':'Terms of use'}</a>
      </nav>
    </div></footer>
  </body></html>
}
