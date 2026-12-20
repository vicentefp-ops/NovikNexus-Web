import Awards from './components/Awards'
import International from './components/International'
import { base, email, phone, pages, products, projectPath, founder, type Language } from './content'
import CookieConsent from './components/CookieConsent'

function Arrow({direction='diagonal'}:{direction?:'down'|'up'|'diagonal'}) {
  return <svg aria-hidden="true" className={'arrow '+direction} width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M4 12h16m-7-7 7 7-7 7"/></svg>
}

export function Logo({lang,href="#home"}:{lang:Language,href?:string}) {
  return <a className="logo" href={href} aria-label={lang==='es'?'Novik Nexus · Inicio':'Novik Nexus · Home'}>
    <span><img src="/NNLogo3.png" width="696" height="486" alt={lang==='es'?'Logotipo de Novik Nexus':'Novik Nexus logo'}/><img src="/NNLogo3.png" width="696" height="486" alt=""/></span>Novik <b>Nexus</b>
  </a>
}

export function Garnet(){
  return <svg aria-hidden="true" width="0" height="0" style={{position:'absolute'}}>
      <defs><filter id="garnet" colorInterpolationFilters="sRGB">
        <feColorMatrix type="matrix" values="0 0 0 0 .501961  0 0 0 0 0  0 0 0 0 .12549  0 -1.15 0 0 1.15"/>
      </filter></defs>
    </svg>
}

export default function App({lang}:{lang:Language}) {
  const es = lang === 'es'
  const t = (en:string,sp:string)=> es ? sp : en
  const page=pages[lang], tools=products(lang)
  const contact=t('Get in touch','Contacto')
  return <>
    <a className="skip" href="#main">{t('Skip to content','Saltar al contenido')}</a>
    <Garnet/>
    <header>
      <div className="wrap bar">
        <Logo lang={lang}/>
        <nav id="menu" aria-label={t('Main navigation','Navegación principal')}>
          <a href="#ecosystem">{t('Products','Productos')}</a>
          <a href="#about">{t('Awards','Premios')}</a>
          <a href="#international">{t('Countries','Países')}</a>
          <a href="#questions">{t('Vision','Visión')}</a>
          <a className="mobile-contact" href="#contact">{contact}</a>
        </nav>
        <div className="tools">
          <div className="language" role="group" aria-label={t('Language','Idioma')}>
            <a lang="en" href="/" hrefLang="en" aria-current={!es?'page':undefined} aria-label="EN · English">EN</a>
            <span>/</span>
            <a lang="es" href="/es/" hrefLang="es" aria-current={es?'page':undefined} aria-label="ES · Español">ES</a>
          </div>
          <a href="#contact" className="contact">{contact} <Arrow/></a>
          <button id="toggle" hidden aria-label={t('Menu','Menú')} aria-controls="menu" aria-expanded="false"><i/><i/></button>
        </div>
      </div>
      <i className="reading" aria-hidden="true"/>
    </header>
    <main id="main">
      <section id="home">
        <div className="film">
          <picture><source media="(max-width: 760px)" srcSet="/focus-small.webp"/>
            <img src="/focus.webp" width="1620" height="1440" alt={t('Profile of a person with a red laser cross projected on the face','Perfil de una persona con una cruz de láser rojo proyectada sobre el rostro')} fetchPriority="high"/>
          </picture>
          <video data-hd="/focus.mp4" data-mobile="/focus-small.mp4" loop muted playsInline preload="none" aria-hidden="true" disablePictureInPicture/>
        </div>
        <div className="wrap hero">
          <div className="lead">
            <p className="label"><i className="ruler" aria-hidden="true"/>{t('Dental software','Software dental')}</p>
            <h1>{page.headline[0]} <br/>{page.headline[1]} <br/><em>{page.headline[2]}<span>.</span></em></h1>
            <p>{t('At Novik Nexus, we aim to open new frontiers for artificial intelligence in dentistry. We explore what seems out of reach today to create tools that could be part of every dental practice tomorrow.','En Novik Nexus queremos abrir nuevas fronteras para la inteligencia artificial en odontología. Investigamos lo que hoy parece fuera de alcance para convertirlo en herramientas que mañana formen parte de cada consulta.')}</p>
            <a href="#ecosystem" className="primary">{t('Explore our products','Explorar productos')} <Arrow direction="down"/></a>
          </div>
          <button className="play" data-play={t('Play video','Reproducir vídeo')} data-pause={t('Pause video','Pausar vídeo')} aria-label={t('Play video','Reproducir vídeo')} hidden>
            <svg viewBox="0 0 48 48" aria-hidden="true">
              <circle cx="24" cy="24" r="23" stroke="currentColor" opacity=".4" fill="none"/>
              <circle className="progress" cx="24" cy="24" r="23" pathLength="1" stroke="currentColor" fill="none" transform="rotate(-90 24 24)" strokeDasharray="1" strokeDashoffset="1"/>
              <path className="play-icon" fill="currentColor" d="M20 16l12 8-12 8z"/>
              <path className="pause-icon" stroke="currentColor" strokeWidth="3" d="M20 17v14m8-14v14"/>
            </svg>
          </button>
        </div>
        <nav className="wrap index" aria-label={t('Product index','Índice de productos')}>
          {tools.map((p,i)=><a key={p.id} href={'#'+p.id}><small>0{i+1}</small>{p.name}<Arrow direction="down"/></a>)}
        </nav>
      </section>
      <section className="wrap products" id="ecosystem">
        <div className="portfolio-heading arrive">
          <p className="label">{t('Products & research','Productos e investigación')}</p>
          <h2>{t('Five projects.','Cinco proyectos.')} <em>{t('One ambition.','Una misma ambición.')}</em></h2>
          <p>{t('We want to bring artificial intelligence to the questions that still need answers. From patient safety to 3D facial analysis, each of our projects explores a new way to transform clinical practice.','Llevar la inteligencia artificial allí donde todavía quedan preguntas por responder. Desde la seguridad clínica hasta el análisis facial en tres dimensiones, cada uno de nuestros proyectos explora una nueva posibilidad de transformar la práctica profesional.')}</p>
        </div>
        <div className="grid">
          {tools.map((p,i)=><article key={p.id} id={p.id}>
            <div className="print">
              <span aria-hidden="true">0{i+1} / 0{tools.length}</span>
              <img className="study" src={'/'+p.id+'.svg'} alt={t('Abstract line illustration for ','Ilustración lineal abstracta de ')+p.name} width="640" height="380" loading="lazy"/>
              <canvas aria-hidden="true" className="study" width="640" height="380"/>
              <button type="button" className="replay" hidden aria-label={t('Replay animation for ','Repetir animación de ')+p.name}>
                <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M4 10a8 8 0 1 1 1 7M4 4v6h6"/></svg>
              </button>
              {p.logo?<img className="product-logo" alt={t(p.name+' logo','Logotipo de '+p.name)} loading="lazy" decoding="async" src={p.id==='novik'?'/brands/novik-192.webp':p.logo}/>:<b className="research-name">Dermik</b>}
            </div>
            <div className="story arrive">
              <div className="caption"><h3><a href={projectPath(lang,p.id)} title={t('Project overview','Ficha del proyecto')+' · '+p.name}>{p.name}</a></h3><span>{p.status}</span></div>
              <h4>{p.title}</h4>
              <p>{p.text}</p>
              <p>{p.context}</p>
              <a className="more" href={p.url??('mailto:'+email+'?subject='+p.name)}>{p.link} <Arrow/></a>
            </div>
          </article>)}
        </div>
      </section>
      <Awards lang={lang}/>
      <section className="wrap company" id="company" aria-labelledby="company-title">
        <div className="arrive">
          <p className="label">{t('The company','La empresa')}</p>
          <h2 id="company-title">{page.identityTitle[0]} <em>{page.identityTitle[1]}</em></h2>
        </div>
        <div className="company-copy arrive">
          {page.identity.map(text=><p key={text}>{text}</p>)}
          <p><a href={founder.linkedin}>{founder.honorific} · LinkedIn</a></p>
        </div>
      </section>
      <International lang={lang}/>
      <section className="wrap questions" id="questions" aria-labelledby="vision-title">
        <div className="arrive">
          <p className="label">{t('Frequently asked questions','Preguntas frecuentes')}</p>
          <h2 id="vision-title">{page.visionTitle[0]} <em>{page.visionTitle[1]}.</em></h2>
        </div>
        <div>{page.questions.map(([question,...paragraphs])=>
          <details key={question}>
            <summary>{question}<span aria-hidden="true"/></summary>
            {paragraphs.map(text=><p key={text}>{text}</p>)}
          </details>
        )}</div>
      </section>
      <section id="contact">
        <div className="wrap arrive">
          <p className="label">{contact}</p>
          <h2>{t('What if we could do','¿Y si hacemos posible')} <em>{t('what seems impossible today?','lo que todavía parece imposible?')}</em></h2>
          <p className="contact-intro">{t('We’re drawn to tough questions, unsolved problems and ideas that could transform our profession. If you have one in mind, we have a lot to talk about.','Nos interesan las preguntas difíciles, los desafíos pendientes y las ideas capaces de transformar nuestra profesión. Si tienes una de ellas, tenemos mucho de qué hablar.')}</p>
          <div className="links">
            <a href={'mailto:'+email}>{email} <Arrow/></a>
            <a href={'https://wa.me/'+phone}>WhatsApp <Arrow/></a>
          </div>
          <p>{t('Please leave out patient information.','Evita enviar información de pacientes.')}</p>
        </div>
      </section>
    </main>
    <footer id="footer">
      <div className="wrap">
        <div className="foot-top">
          <div className="signature">
            <h2>{t('We teach artificial intelligence','Enseñamos a la inteligencia artificial')} <em>{t('to speak dentistry.','a hablar odontología.')}</em></h2>
            <p>{t('To change a profession, you have to know it from the inside. At Novik Nexus, we bring clinical expertise, research and technology together to explore paths no one has taken before.','Porque para transformar una profesión hay que conocerla desde dentro. En Novik Nexus unimos conocimiento clínico, investigación y tecnología para abrir caminos que todavía nadie ha recorrido.')}</p>
          </div>
          <nav aria-label={t('Explore Novik Nexus','Explorar Novik Nexus')}>
            <h3>{t('Explore','Explorar')}</h3>
            <a href="#ecosystem">{t('Products','Productos')}</a>
            <a href="#about">{t('Awards','Premios')}</a>
            <a href="#international">{t('Countries','Países')}</a>
            <a href="#questions">{t('Vision','Visión')}</a>
            <a href="#contact">{contact}</a>
          </nav>
          <nav aria-label={t('Our projects','Nuestros proyectos')}>
            <h3>{t('Projects','Proyectos')}</h3>
            {tools.map(p=><a key={p.id} href={'#'+p.id}>{p.name}</a>)}
          </nav>
        </div>
        <div className="foot-controls">
          <div className="language" role="group" aria-label={t('Language','Idioma')}>
            <a lang="en" href="/#footer" hrefLang="en" aria-current={!es?'page':undefined} aria-label="EN · English">EN</a>
            <span>/</span>
            <a lang="es" href="/es/#footer" hrefLang="es" aria-current={es?'page':undefined} aria-label="ES · Español">ES</a>
          </div>
          <a className="to-top" href="#home">{t('Back to top','Volver arriba')} <Arrow direction="up"/></a>
        </div>
        <div className="wordmark"><Logo lang={lang}/></div>
        <div className="foot-legal">
          <span>© 2026 Novik Nexus, S.L. · Murcia, {t('Spain','España')}</span>
          <nav aria-label={t('Legal information','Información legal')}>
            <a href={base(lang)+'privacy-policy.html'}>{t('Privacy','Privacidad')}</a>
            <a href={base(lang)+'terms-of-use.html'}>{t('Terms of use','Términos de uso')}</a>
            <button type="button" data-customise hidden>{t('Cookie settings','Configurar cookies')}</button>
          </nav>
        </div>
      </div>
    </footer>
    <CookieConsent lang={lang}/>
  </>
}
