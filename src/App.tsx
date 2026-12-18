import { base, email, phone, pages, products, type Language } from './content'
import CookieConsent from './components/CookieConsent'

function Arrow({direction='diagonal'}:{direction?:'down'|'up'|'diagonal'}) {
  return <svg aria-hidden="true" className={'arrow '+direction} width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M4 12h16m-7-7 7 7-7 7"/></svg>
}

function Logo({lang}:{lang:Language}) {
  return <a className="logo" href="#home" aria-label={lang==='es'?'Novik Nexus · Inicio':'Novik Nexus · Home'}>
    <span><img src="/NNLogo3.png" width="696" height="486" alt=""/></span>Novik <b>Nexus</b>
  </a>
}

export default function App({lang}:{lang:Language}) {
  const es = lang === 'es'
  const t = (en:string,sp:string)=> es ? sp : en
  const page=pages[lang], tools=products(lang)
  const contact=t('Get in touch','Contacto')
  return <>
    <a className="skip" href="#main">{t('Skip to content','Saltar al contenido')}</a>
    <svg aria-hidden="true" width="0" height="0" style={{position:'absolute'}}>
      <defs><filter id="night-mark" colorInterpolationFilters="sRGB">
        <feColorMatrix type="matrix" values="0 -1 0 0 1 -1.35 .35 0 0 1 -1.32 .32 0 0 1 0 0 0 1 0"/>
      </filter></defs>
    </svg>
    <header>
      <div className="wrap bar">
        <Logo lang={lang}/>
        <nav id="menu" aria-label={t('Main navigation','Navegación principal')}>
          <a href="#ecosystem">{t('Products','Productos')}</a>
          <a href="#about">{t('Company','Empresa')}</a>
          <a href="#questions">{t('Questions','Preguntas')}</a>
          <a className="mobile-contact" href="#contact">{contact}</a>
        </nav>
        <div className="tools">
          <div className="language" role="group" aria-label={t('Language','Idioma')}>
            <a lang="en" href="/" hrefLang="en" aria-current={!es?'page':undefined} aria-label="English">EN</a>
            <span>/</span>
            <a lang="es" href="/es/" hrefLang="es" aria-current={es?'page':undefined} aria-label="Español">ES</a>
          </div>
          <a href="#contact" className="contact">{contact} <Arrow/></a>
          <button id="toggle" hidden aria-label={t('Menu','Menú')} aria-controls="menu" aria-expanded="false"><i/><i/></button>
        </div>
      </div>
    </header>
    <main id="main">
      <section id="home">
        <div className="film">
          <picture><source media="(max-width: 760px)" srcSet="/focus-small.webp"/>
            <img src="/focus.webp" width="1620" height="1440" alt="" fetchPriority="high"/>
          </picture>
          <video data-hd="/focus.mp4" data-mobile="/focus-small.mp4" loop muted playsInline preload="none" aria-hidden="true" disablePictureInPicture/>
        </div>
        <div className="wrap hero">
          <div className="lead">
            <p className="label">{t('Dental software','Software dental')}</p>
            <h1>{t('Dentistry,','Odontología,')}<br/><em>{t('up close','de cerca')}<span>.</span></em></h1>
            <p>{t('At Novik Nexus, we build software for the details that shape a dental visit, from a medication list to a single probing depth.','En Novik Nexus creamos software para los detalles que importan en consulta, desde la lista de medicamentos hasta un milímetro de sondaje.')}</p>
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
        <p className="label">{t('Our products','Productos')}</p>
        <h2>{t('The details of','Los detalles de')} <em>{t('daily practice.','la consulta.')}</em></h2>
        <div className="grid">
          {tools.map((p,i)=><article key={p.id} id={p.id}>
            <div className="print">
              <span aria-hidden="true">0{i+1} / 04</span>
              <img className="study" src={'/'+p.id+'.svg'} alt="" width="640" height="380" loading="lazy"/>
              <img alt="" loading="lazy" src={p.logo}/>
            </div>
            <div className="caption"><h3>{p.name}</h3><span>{p.status}</span></div>
            <h4>{p.title}</h4>
            <p>{p.text}</p>
            <a className="more" href={p.url??('mailto:'+email+'?subject=Implantik')}>{p.link} <Arrow/></a>
          </article>)}
        </div>
      </section>
      <section className="company" id="about">
        <div className="wrap">
          <p className="label">{t('The company','La empresa')}</p>
          <h2 id="vision">{t('A lot happens between','Entre abrir la historia y cerrar la consulta')} <em>{t('hello and goodbye.','pasan muchas cosas.')}</em></h2>
          <div className="column" id="traction">
            <p>{page.intro}</p>
            <p>{t('A dentist is about to prescribe. A hygienist has both hands occupied. Someone wants to know what changed since their last visit. These are the moments we design for.','Un dentista va a prescribir un fármaco. Una higienista tiene las dos manos ocupadas. Alguien quiere saber qué ha cambiado desde su última visita. Diseñamos nuestras herramientas pensando en esos momentos.')}</p>
            <p>{t('Our role is to make the details easier to find, record and compare. Clinical judgement stays with the professional.','Queremos que sea más sencillo encontrar, registrar y comparar la información. El criterio clínico sigue en manos del profesional.')}</p>
          </div>
        </div>
      </section>
      <section className="wrap questions" id="questions">
        <h2>{t('Questions','Preguntas')}<em>.</em></h2>
        <div>{page.questions.map(([q,a])=><details key={q}><summary>{q}<span aria-hidden="true"/></summary><p>{a}</p></details>)}</div>
      </section>
      <section id="contact">
        <div className="wrap">
          <p className="label">{contact}</p>
          <h2>{t('What are you','¿En qué')} <em>{t('working on?','estás trabajando?')}</em></h2>
          <div className="links">
            <a href={'mailto:'+email}>{email} <Arrow/></a>
            <a href={'https://wa.me/'+phone}>WhatsApp <Arrow/></a>
          </div>
          <p>{t('For product and partnership enquiries. Please leave out patient information.','Para consultas sobre productos y colaboraciones. Evita enviar información de pacientes.')}</p>
        </div>
      </section>
    </main>
    <footer>
      <div className="wrap">
        <Logo lang={lang}/>
        <a href="#home">{t('Back to top','Volver arriba')} <Arrow direction="up"/></a>
        <span>© 2026 Novik Nexus, S.L. · Murcia, {t('Spain','España')}</span>
        <nav aria-label={t('Legal information','Información legal')}>
          <a href={base(lang)+'privacy-policy.html'}>{t('Privacy','Privacidad')}</a>
          <a href={base(lang)+'terms-of-use.html'}>{t('Terms of use','Términos de uso')}</a>
          <button data-customise hidden>{t('Cookie settings','Configurar cookies')}</button>
        </nav>
      </div>
    </footer>
    <CookieConsent lang={lang}/>
  </>
}
