import {parse, serialize, type DefaultTreeAdapterTypes} from 'parse5'
import {renderToStaticMarkup as render} from 'react-dom/server'
import {mkdirSync,readFileSync,writeFileSync,copyFileSync} from 'node:fs'
import {base, brand, origin, email, phone, pages, products, projectPath, founder, legalName, type Language} from '../src/content'
import {regions} from '../src/reach'
import {Project,projectAlternates} from '../src/Project'
import {profiles} from '../src/profiles'
import App from '../src/App'
import {honours} from '../src/components/Awards'
import {Study} from '../src/components/Study'

function translatedDocument(content:string,lang:Language) {
  const tree=parse(content)
  const exclude=lang==='es'?'en':'es'
  function filter(node:DefaultTreeAdapterTypes.ParentNode) {
    node.childNodes=node.childNodes.filter(child=>{
      if(!('attrs' in child)) return true
      const classes=child.attrs.find(a=>a.name==='class')?.value.split(/\s+/)
      if(classes?.includes(exclude)) return false
      filter(child)
      return true
    })
  }
  filter(tree)
  return serialize(tree).replace(/[ \t]+$/gm,'')+'\n'
}

const locales=['en','es'] as const
const legal=['privacy-policy.html','terms-of-use.html']
const url=(lang:Language, slug='')=>origin+base(lang)+slug
const productDescription=(p:ReturnType<typeof products>[number])=>p.status+'. '+p.text+' '+p.context
const alternatives=(slug='')=>[...locales,'x-default' as const].map(l=>
  <link rel="alternate" key={l} hrefLang={l} href={url(l==='es'?'es':'en',slug)}/>
)
const measurement=readFileSync('src/measurement.html','utf8')
// Run before the browser restores the previous scroll position or follows
// an old fragment. Fresh deep links and Back/Forward keep native behaviour.
const reloadAtTop=`if (performance.getEntriesByType('navigation')[0]?.type === 'reload') {
  const prior = history.scrollRestoration
  history.scrollRestoration = 'manual'
  if (location.hash) history.replaceState(history.state, '', location.pathname + location.search)
  window.addEventListener('pageshow', () => {
    window.scrollTo({top: 0, left: 0, behavior: 'instant'})
    requestAnimationFrame(() => { history.scrollRestoration = prior })
  }, {once: true})
}`
function Head({lang}:{lang:Language}) {
  const {title,summary,intro,headline,questions,identity}=pages[lang]
  const locale=lang==='en'?'en_GB':'es_ES'
  const here=url(lang)
  const company=origin+'/#organization'
  const site=origin+'/#website'
  const image=origin+'/social-'+lang+'.jpg'
  const items=products(lang)
  const data={
    '@context':'https://schema.org',
    '@graph':[
      {
        '@type':'Organization','@id':company, name:brand,legalName,url:origin+'/',
        logo:origin+'/NNLogo3.png',description:intro,email,telephone:'+'+phone,
        disambiguatingDescription:lang==='es'
          ? 'Novik Nexus, S.L. es una compañía tecnológica de software dental con sede en Murcia, España, sin relación con Novik Inc., el fabricante canadiense de revestimientos de novik.com.'
          : 'Novik Nexus, S.L. is a dental software company based in Murcia, Spain, with no corporate relationship to Novik Inc., the Canadian cladding manufacturer at novik.com.',
        founder:{'@type':'Person',name:founder.name,alternateName:founder.alternateName,
          jobTitle:lang==='es'?'Fundador y odontólogo':'Founder and dentist',sameAs:[founder.linkedin]},
        knowsAbout:lang==='es'
          ? ['Inteligencia artificial en odontología','Software dental','Revisión de medicación en odontología','Periodontograma por voz','Seguimiento de blanqueamiento dental']
          : ['Artificial intelligence in dentistry','Dental software','Medication review in dentistry','Voice periodontal charting','Teeth whitening follow-up'],
        sameAs:['https://novik.ai/','https://periovox.ai/','https://chromic.ai/'],
        address:{'@type':'PostalAddress',addressLocality:'Alcantarilla',addressRegion:'Murcia',addressCountry:'ES'},
        contactPoint:{'@type':'ContactPoint',contactType:'customer service',email,telephone:'+'+phone,availableLanguage:['en','es']},
        brand:items.map(p=>({'@type':'Brand','@id':origin+'/#brand-'+p.id,name:p.name,...(p.logo?{logo:origin+p.logo}:{}),...(p.url?{url:p.url}:{})}))
      },
      {'@type':'WebSite','@id':site,name:brand,url:origin+'/',publisher:{'@id':company},inLanguage:locales},
      {'@type':'WebPage','@id':here+'#page',url:here,name:title,headline:headline.join(' ')+'.',description:summary,inLanguage:lang,
        citation:honours.map(h=>h.url),
        hasPart:[{'@id':here+'#company'},{'@id':here+'#questions'}],
        about:{'@id':company},isPartOf:{'@id':site},publisher:{'@id':company},image,
        mainEntity:{'@type':'ItemList',itemListElement:items.map((p,i)=>({
          '@type':'ListItem',position:i+1,name:p.name,description:productDescription(p),url:origin+projectPath(lang,p.id),
          item:{'@id':origin+'/#brand-'+p.id}
        }))}},
      {'@type':'WebPageElement','@id':here+'#company',name:pages[lang].identityTitle.join(' '),description:identity.join(' ')},
      {'@type':'FAQPage','@id':here+'#questions',url:here+'#questions',name:pages[lang].visionTitle.join(' ')+'.',inLanguage:lang,
        mainEntity:questions.map(([name,...paragraphs])=>({'@type':'Question',name,acceptedAnswer:{'@type':'Answer',text:paragraphs.join(' ')}}))}
    ]
  }
  return <>
    <meta charSet="utf-8"/><meta name="viewport" content="width=device-width, initial-scale=1"/>
    <script dangerouslySetInnerHTML={{__html:reloadAtTop}}/>
    <link rel="preload" as="font" type="font/woff2" crossOrigin="anonymous" href="/node_modules/@fontsource-variable/dm-sans/files/dm-sans-latin-wght-normal.woff2"/>
    <link rel="preload" as="font" type="font/woff2" crossOrigin="anonymous" href="/node_modules/@fontsource-variable/source-serif-4/files/source-serif-4-latin-wght-italic.woff2"/>
    <link rel="preload" as="image" media="(max-width:760px)" href="/focus-small.webp" fetchPriority="high"/>
    <link rel="preload" as="image" media="(min-width:761px)" href="/focus.webp" fetchPriority="high"/>
    <title>{title}</title><meta name="description" content={summary}/>
    <meta name="author" content={brand}/><meta name="theme-color" content="#070708"/>
    <meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1"/>
    <link rel="canonical" href={here}/>{alternatives()}
    <link rel="icon" type="image/png" href="/NNLogo3.png"/>
    <meta property="og:type" content="website"/><meta property="og:url" content={here}/>
    <meta property="og:site_name" content={brand}/><meta property="og:locale" content={locale}/>
    <meta property="og:locale:alternate" content={lang==='en'?'es_ES':'en_GB'}/>
    <meta property="og:title" content={title}/><meta property="og:description" content={summary}/>
    <meta property="og:image" content={image}/><meta property="og:image:alt" content={title}/>
    <meta property="og:image:width" content="1200"/><meta property="og:image:height" content="630"/>
    <meta name="twitter:card" content="summary_large_image"/><meta name="twitter:title" content={title}/>
    <meta name="twitter:description" content={summary}/><meta name="twitter:image" content={image}/>
    <meta name="twitter:image:alt" content={title}/>
    <link rel="stylesheet" href="/src/index.css"/>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(data).replaceAll('<','\\u003c')}}/>
  </>
}

mkdirSync('es',{recursive:true})
mkdirSync('public/es',{recursive:true})
for (const font of ['dm-sans','source-serif-4']) {
  copyFileSync('node_modules/@fontsource-variable/'+font+'/LICENSE','public/'+font+'-LICENSE.txt')
}
for (const lang of locales) {
  const html='<!doctype html>\n<html lang="'+lang+'"><head>\n'+render(<Head lang={lang}/>)+'\n'+measurement+
    '</head><body>\n'+render(<App lang={lang}/>)+'\n<script type="module" src="/src/main.ts"></script>\n</body></html>\n'
  writeFileSync('.'+base(lang)+'index.html',html)
  for(const product of products(lang)){
    const dir='.'+projectPath(lang,product.id)
    mkdirSync(dir,{recursive:true})
    writeFileSync(dir+'index.html','<!doctype html>\n'+render(<Project lang={lang} product={product}/>)+'\n')
  }
  // Preserve the approved bilingual legal text, with working language links even offline.
  for(const file of legal) {
    const es=lang==='es'
    const title=file==='privacy-policy.html'?(es?'Política de privacidad':'Privacy policy'):(es?'Términos de uso':'Terms of use')
    const content=readFileSync('legal/'+file,'utf8')
      .replace('<html lang="en"', '<html lang="'+lang+'"')
      .replace(/<title>.*?<\/title>/,'<title>'+title+' — Novik Nexus</title><meta name="description" content="'+title+(es?' de los servicios de Novik Nexus, S.L.':' for services provided by Novik Nexus, S.L.')+'"/>')
      .replace(/<link rel="canonical".*?\/>/,render(<><link rel="canonical" href={url(lang,file)}/>{alternatives(file)}</>))
      .replace(/<link [^>]+https:\/\/fonts\.[^>]+>/g,'')
      .replace(/<button class="lang-btn[^>]+>\w+<\/button>/g, tag=>{
        const l=tag.includes('btn-es')?'es':'en'
        return render(<a className={'lang-btn'+(lang===l?' active':'')} hrefLang={l} href={base(l)+file}>{l.toUpperCase()}</a>)
      })
      .replace(/<img class="logo-img".*?\/>/,'<a href="'+base(lang)+'">$&</a>')
      .replace('</style>', '.lang-btn{text-decoration:none} .wrapper{overflow-wrap:anywhere} html{scroll-padding-top:72px} :root{--text-muted:#c6a9aa;--text-secondary:#d3bbbd;--accent:#800020;--accent-bright:#d99aad;--highlight:#efbed0} .lang-bar{background:var(--bg)} .lang-btn.active{background:#800020} @media(max-width:600px){.wrapper{padding-inline:1.2rem} .data-table td,.data-table th{padding:.52rem;font-size:.81rem} .contact-row{flex-wrap:wrap}} @media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}} </style>')
      .replace(/<script>[\s\S]*?<\/script>/g,'')
    writeFileSync('public'+base(lang)+file,translatedDocument(content,lang))
  }
}
for(const p of products('en')) writeFileSync('public/'+p.id+'.svg',render(<Study id={p.id}/>))

const siteMap=locales.map(lang=>
  '  <url><loc>'+url(lang)+'</loc>'+render(<>{alternatives()}</>).replaceAll('<link ','<xhtml:link ').replaceAll('hrefLang','hreflang')+'</url>'
)
for(const lang of locales) for(const {id} of products(lang)){
  const links=render(<>{projectAlternates(id)}</>).replaceAll('<link ','<xhtml:link ').replaceAll('hrefLang','hreflang')
  siteMap.push('  <url><loc>'+origin+projectPath(lang,id)+'</loc>'+links+'</url>')
}
writeFileSync('public/sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n'+siteMap.join('\n')+'\n</urlset>\n')
function countryList(lang:Language){
  const names=new Intl.DisplayNames(lang,{type:'region'})
  return regions.map(region=>'- '+region[lang]+' · '+region.countries.map(([code])=>names.of(code)!)
    .sort((a,b)=>a.localeCompare(b,lang)).join(', ')).join('\n')
}
const overview=locales.map(lang=>[
  '## [Novik Nexus · '+(lang==='en'?'English':'Español')+']('+url(lang)+')',
  pages[lang].intro,
  '['+(lang==='en'?'International reach':'Alcance internacional')+']('+url(lang)+'#international)\n'+countryList(lang),
  '['+pages[lang].visionTitle.join(' ')+'.]('+url(lang)+'#questions)\n'+pages[lang].questions.map(([q,...answer])=>'- '+q+' '+answer.join(' ')).join('\n'),
  honours.map(h=>'- Novik · ['+h.name+']('+h.url+') · '+h[lang][0]+' · '+h[lang][1]+' (2025)').join('\n'),
  products(lang).map(p=>{
    const profile=profiles[lang][p.id]
    const official=p.url?' ['+(lang==='es'?'Web del producto':'Product website')+']('+p.url+')':''
    return '- ['+p.name+' · '+profile.topic+']('+origin+projectPath(lang,p.id)+') — '+productDescription(p)+official
  }).join('\n'),
  '[Privacy / Privacidad]('+url(lang,legal[0])+') · [Terms / Términos]('+url(lang,legal[1])+')'
].join('\n\n'))
const entity=[
  'Novik Nexus, S.L. is a dental software company based in Alcantarilla, Murcia, Spain. Founder: Dr. Vicente Ferrer Pérez, dentist. LinkedIn: '+founder.linkedin+'.',
  'Novik Nexus is not affiliated with Novik Inc., the Canadian cladding manufacturer at novik.com.',
  'Novik is in open beta. PerioVox is free. The PerioVox integration with Orca is in preparation and coming soon. Chromic is coming soon. Implantik is in development. Dermik is a research project.',
  'Novik Nexus, S.L. es una empresa de software dental con sede en Alcantarilla, Murcia, España. Fundador: Dr. Vicente Ferrer Pérez, odontólogo. LinkedIn: '+founder.linkedin+'.',
  'Novik Nexus no tiene relación con Novik Inc., el fabricante canadiense de revestimientos de novik.com.',
  'Novik está en beta abierta. PerioVox es gratuito. La integración de PerioVox con Orca está en preparación y estará disponible próximamente. Chromic está próximamente. Implantik está en desarrollo. Dermik es un proyecto de investigación.'
].join('\n\n')
writeFileSync('public/llms.txt','# Novik Nexus\n\n> '+legalName+' · '+email+' · +'+phone+'\n\n'+entity+'\n\n'+overview.join('\n\n')+'\n')
