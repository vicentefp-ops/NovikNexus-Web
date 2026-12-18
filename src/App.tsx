import International from './components/International'
import { base, email, phone, pages, products, type Language } from './content'
import CookieConsent from './components/CookieConsent'

function Arrow({direction='diagonal'}:{direction?:'down'|'up'|'diagonal'}) {
  return <svg aria-hidden="true" className={'arrow '+direction} width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M4 12h16m-7-7 7 7-7 7"/></svg>
}

function Logo({lang}:{lang:Language}) {
  return <a className="logo" href="#home" aria-label={lang==='es'?'Novik Nexus · Inicio':'Novik Nexus · Home'}>
    <span><img src="/NNLogo3.png" width="696" height="486" alt=""/><img src="/NNLogo3.png" width="696" height="486" alt=""/></span>Novik <b>Nexus</b>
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
      <defs><filter id="garnet" colorInterpolationFilters="sRGB">
        <feColorMatrix type="matrix" values="0 0 0 0 .501961  0 0 0 0 0  0 0 0 0 .12549  0 -1.15 0 0 1.15"/>
      </filter></defs>
    </svg>
    <header>
      <div className="wrap bar">
        <Logo lang={lang}/>
        <nav id="menu" aria-label={t('Main navigation','Navegación principal')}>
          <a href="#ecosystem">{t('Products','Productos')}</a>
          <a href="#about">{t('Company','Empresa')}</a>
          <a href="#international">{t('Countries','Países')}</a>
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
      <i className="reading" aria-hidden="true"/>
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
            <p className="label"><i className="ruler" aria-hidden="true"/>{t('Dental software','Software dental')}</p>
            <h1>{t('Millimetre','Milímetro')}<br/><em>{t('by millimetre','a milímetro')}<span>.</span></em></h1>
            <p>{t('At Novik Nexus, we build software around the things we notice in our own dental practice in Murcia. An extra millimetre of probing depth. A subtle shift in tooth colour.','Un milímetro más de sondaje. Un matiz en el color de un diente. En Novik Nexus hacemos software a partir de lo que vemos cada día en nuestra consulta de Murcia.')}</p>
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
          <h2>{t('Five stories','Cinco historias')} <em>{t('from the clinic.','de consulta.')}</em></h2>
          <p>{t('From the first medication review to a follow-up scan, each project began with a problem someone faced in practice.','Desde la revisión de la medicación hasta el seguimiento de un rostro en 3D, cada proyecto nace de una dificultad concreta en consulta.')}</p>
        </div>
        <div className="grid">
          {tools.map((p,i)=><article key={p.id} id={p.id}>
            <div className="print">
              <span aria-hidden="true">0{i+1} / 0{tools.length}</span>
              <img className="study" src={'/'+p.id+'.svg'} alt="" width="640" height="380" loading="lazy"/>
              <canvas aria-hidden="true" className="study" width="640" height="380"/>
              <button type="button" className="replay" hidden aria-label={t('Replay animation for ','Repetir animación de ')+p.name}>
                <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M4 10a8 8 0 1 1 1 7M4 4v6h6"/></svg>
              </button>
              {p.logo?<img className="product-logo" alt="" loading="lazy" src={p.logo}/>:<b className="research-name">Dermik</b>}
            </div>
            <div className="story arrive">
              <div className="caption"><h3>{p.name}</h3><span>{p.status}</span></div>
              <h4>{p.title}</h4>
              <p>{p.text}</p>
              <p>{p.context}</p>
              <a className="more" href={p.url??('mailto:'+email+'?subject='+p.name)}>{p.link} <Arrow/></a>
            </div>
          </article>)}
        </div>
      </section>
      <section className="company" id="about">
        <div className="wrap">
          <figure>
            <img src="/vicente-ferrer.webp" alt="Vicente Ferrer Pérez" width="1081" height="1455" loading="lazy"/>
            <figcaption>Dr. Vicente Ferrer Pérez <span>Alcantarilla · Murcia</span></figcaption>
          </figure>
          <div className="column arrive">
            <p className="label">{t('Our story','Nuestra historia')}</p>
            <h2 id="vision">{t('It started','La idea surgió')} <em>{t('at Clínica Ferrer.','en el sillón.')}</em></h2>
            <p>{page.intro}</p>
            <p>{t('At Clínica Ferrer, we used to stop after every few measurements to write the numbers down. If a colleague was free, we would call them out instead.','En Clínica Ferrer nos encontrábamos con una situación muy cotidiana. Con las dos manos ocupadas durante el sondaje, para anotar cada cifra había que parar o pedirle a alguien que la escribiera.')}</p>
            <p>{t('Dr Vicente Ferrer Pérez and his team built PerioVox so they could dictate those numbers straight into the chart. Clínica Ferrer was the first practice to use it.','El Dr. Vicente Ferrer Pérez y su equipo desarrollaron PerioVox para poder dictar esas cifras sin soltar la sonda. La primera clínica en utilizarlo fue la misma en la que surgió la idea.')}</p>
            <a className="more" href={t('https://clinicaferrer.com/en/equipo-y-clinica/dr-vicente-ferrer','https://clinicaferrer.com/es/equipo-y-clinica/dr-vicente-ferrer')}>{t('Meet Dr Ferrer','Conocer al Dr. Ferrer')} <Arrow/></a>
          </div>
          <div id="traction" className="distinction arrive">
            <span>2025</span>
            <p>{t('Gaceta Dental recognised Novik with its award for Best Technological Advancement.','Novik recibió el Premio al Mejor Avance Tecnológico en la 28.ª edición de los Premios Gaceta Dental.')}</p>
            <a className="more" href="https://gacetadental.com/2025/09/mas-de-300-profesionales-celebraron-excelencia-odontologica-28-premios-gaceta-dental/">{t('Read the announcement (ES)','Ver el fallo del jurado')} <Arrow/></a>
          </div>
        </div>
      </section>
      <International lang={lang}/>
      <section className="wrap questions" id="questions">
        <h2 className="arrive">{t('Questions','Preguntas')}<em>.</em></h2>
        <div>{page.questions.map(([q,a])=><details key={q}><summary>{q}<span aria-hidden="true"/></summary><p>{a}</p></details>)}</div>
      </section>
      <section id="contact">
        <div className="wrap arrive">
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
