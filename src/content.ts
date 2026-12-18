import {totalCountries} from './reach'
export type Language = 'en' | 'es'
export const origin = 'https://noviknexus.com'
export const email = 'info@noviknexus.com'
export const phone = '34690957910'
export const base = (lang: Language) => lang === 'es' ? '/es/' : '/'
export const brand = 'Novik Nexus'
export const pages = {
  en: {
    headline: ['Reinventing','digital dentistry','with AI'],
    title: 'AI Dental Software for Digital Dentistry | Novik Nexus',
    summary: 'Explore dental software from Novik Nexus for medication review, voice periodontal charting and teeth whitening follow-up with Novik, PerioVox and Chromic.',
    intro: 'Novik Nexus is a dental software company based in Alcantarilla, Murcia, Spain. It develops Novik, PerioVox and Chromic and is researching implant identification and 3D facial scanning.',
    questions: [
      ['What is the difference between Novik Nexus and Novik?', 'Novik Nexus is the company behind Novik, PerioVox and Chromic. Novik is its AI assistant for reviewing medical history and medication before dental procedures. PerioVox is for voice periodontal charting, and Chromic tracks teeth whitening.'],
      ['How is international reach measured?', 'In December 2026, professionals registered with Novik or PerioVox reported '+totalCountries+' distinct countries. We counted each country once, using completed Novik profiles and completed PerioVox registrations with verified email addresses. The map shows countries only.'],
      ['Which tools can I use today?', 'Novik is in open beta and PerioVox is available free in the browser. You can explore Chromic through a demo with fictional data. Implantik is a prototype and Dermik is a research project. Neither is available for clinical use.'],
      ['How can my organisation work with you?', 'Clinics, universities and dental software teams can contact us in English or Spanish. Tell us which product interests you and how you would like to use it, for example to teach periodontal charting or discuss an integration.']
    ]
  },
  es: {
    headline: ['Reinventamos','la odontología','digital con IA'],
    title: 'Software dental e IA para odontología | Novik Nexus',
    summary: 'Conoce el software dental de Novik Nexus para revisar medicación, dictar el periodontograma y seguir el blanqueamiento con Novik, PerioVox y Chromic.',
    intro: 'Novik Nexus es una empresa de software dental con sede en Alcantarilla, Murcia, España. Desarrolla Novik, PerioVox y Chromic e investiga la identificación de implantes y el escaneo facial 3D.',
    questions: [
      ['¿Qué diferencia hay entre Novik Nexus y Novik?', 'Novik Nexus es la empresa que desarrolla Novik, PerioVox y Chromic. Novik es su asistente de IA para revisar los antecedentes y la medicación antes de un procedimiento dental. PerioVox permite dictar el periodontograma y Chromic ayuda a seguir el blanqueamiento.'],
      ['¿Cómo se calcula el alcance internacional?', 'En diciembre de 2026, los profesionales registrados en Novik o PerioVox declararon '+totalCountries+' países distintos. Contamos una sola vez cada país de los perfiles completos de Novik y de los registros completos de PerioVox con correo verificado. El mapa muestra únicamente países.'],
      ['¿Qué herramientas puedo utilizar hoy?', 'Novik está en beta abierta y PerioVox se puede utilizar gratis desde el navegador. Chromic ofrece una demostración con datos ficticios. Implantik es un prototipo y Dermik está en fase de investigación. Estos dos últimos proyectos aún no están disponibles para uso clínico.'],
      ['¿Cómo podemos colaborar con Novik Nexus?', 'Atendemos en español e inglés a clínicas, universidades y empresas de software dental. Cuéntanos qué producto te interesa y para qué te gustaría utilizarlo, por ejemplo, para enseñar sondaje periodontal o estudiar una integración.']
    ]
  }
}

export function products(lang: Language) {
  const es = lang === 'es'
  return [
    {
      id: 'novik', name: 'Novik', logo: '/logo.png', url: es ? 'https://novik.ai/es' : 'https://novik.ai/',
      status: es ? 'Beta abierta' : 'Open beta',
      title: es ? 'La inteligencia artificial al servicio de la decisión clínica.' : 'AI for informed clinical decisions.',
      text: es
        ? 'Queremos que cada odontólogo tenga a su alcance el conocimiento científico que necesita en el momento de tomar una decisión. Con Novik, llevamos la inteligencia artificial al corazón de la planificación clínica.'
        : 'We want every dentist to have the scientific evidence they need at their fingertips when it’s time to make a decision. With Novik, we bring artificial intelligence to the heart of treatment planning.',
      context: es
        ? 'Analizamos los antecedentes médicos, la medicación y el tratamiento previsto para identificar posibles riesgos y ofrecer al profesional información respaldada por referencias científicas que puede consultar y contrastar.'
        : 'Novik analyses the patient’s medical history, medication and planned treatment to flag potential risks. Dentists can consult the scientific sources behind the analysis and assess the evidence for themselves.',
      link: es ? 'Conocer Novik' : 'Visit Novik'
    },
    {
      id: 'periovox', name: 'PerioVox', logo: '/Logo%20Texto.png', url: es ? 'https://periovox.ai/es/' : 'https://periovox.ai/',
      status: es ? 'Acceso gratuito' : 'Free access',
      title: es ? 'El futuro de la periodoncia se escribe con la voz.' : 'The future of periodontics starts with your voice.',
      text: es
        ? 'Imaginamos una consulta en la que el profesional pueda dedicar toda su atención al paciente mientras su voz se encarga de registrar la exploración. Con PerioVox, esa idea ya es una realidad.'
        : 'We imagined a practice where clinicians could give patients their full attention and chart an examination simply by speaking. With PerioVox, that vision is now a reality.',
      context: es
        ? 'Cada medida dictada se incorpora al periodontograma en tiempo real. Una forma más natural de trabajar, con las manos libres para explorar y la posibilidad de revisar, corregir y comparar los resultados entre visitas.'
        : 'Each measurement appears on the periodontal chart in real time as you dictate. Your hands stay free for the examination, and you can review, correct and compare findings across visits.',
      link: es ? 'Conocer PerioVox' : 'Visit PerioVox'
    },
    {
      id: 'chromic', name: 'Chromic', logo: '/brands/chromic.svg', url: es ? 'https://chromic.ai/es/' : 'https://chromic.ai/',
      status: es ? 'Demostración' : 'Demo',
      title: es ? 'Más allá del antes y el después.' : 'Beyond the before-and-after photos.',
      text: es
        ? 'Queremos transformar la manera en que entendemos el blanqueamiento dental. Hacer visible su evolución, comprender el ritmo de cada tratamiento y acercar al paciente y al profesional a través de la tecnología.'
        : 'We want to change the way we understand teeth whitening. Our aim is to make progress visible, understand the pace of each treatment and use technology to bring patients and clinicians closer together.',
      context: es
        ? 'Chromic combina fotografía guiada, análisis de imagen y seguimiento de la sensibilidad para estimar la evolución de la blancura dental y explorar nuevas formas de personalizar el tratamiento.'
        : 'Chromic combines guided photography, image analysis and sensitivity tracking to estimate changes in tooth whiteness and explore new ways to personalise treatment.',
      link: es ? 'Explorar Chromic' : 'Explore Chromic'
    },
    {
      id: 'implantik', name: 'Implantik', logo: '/implantik.jpeg', url: null,
      status: es ? 'En desarrollo' : 'In development',
      title: es ? 'Cada implante tiene una identidad. Queremos descubrirla.' : 'Every implant has an identity. We want to uncover it.',
      text: es
        ? 'Miles de diseños, fabricantes y conexiones convierten la identificación de un implante desconocido en un auténtico desafío para el odontólogo.'
        : 'With thousands of implant designs and a wide range of manufacturers and connections, identifying an unfamiliar implant can be a real challenge for dentists.',
      context: es
        ? 'Con Implantik estamos desarrollando una nueva forma de abordar este problema mediante inteligencia artificial y análisis de imágenes. Nuestro objetivo es transformar la información de una radiografía y de la conexión del implante en posibles coincidencias que el profesional pueda verificar.'
        : 'With Implantik, we’re developing a new approach that combines artificial intelligence with image analysis. Our goal is to use clues from an X-ray and the implant connection to suggest possible matches for the clinician to verify.',
      link: es ? 'Consultar sobre Implantik' : 'Ask about Implantik'
    },
    {
      id: 'dermik', name: 'Dermik', logo: null, url: null,
      status: es ? 'Investigación' : 'Research',
      title: es ? 'El rostro cambia en tres dimensiones. Queremos medirlo así.' : 'Faces change in three dimensions. We want to measure those changes in all three.',
      text: es
        ? 'Exploramos una nueva frontera de la medicina estética. La posibilidad de convertir un teléfono móvil en una herramienta de análisis facial tridimensional.'
        : 'We’re exploring a new frontier in aesthetic medicine by investigating how a smartphone could become a tool for 3D facial analysis.',
      context: es
        ? 'Con Dermik investigamos cómo cuantificar los cambios de volumen, la profundidad de los surcos y la evolución del contorno facial para avanzar hacia una valoración más objetiva y personalizada de los tratamientos estéticos.'
        : 'With Dermik, we’re researching how to measure changes in facial volume, the depth of facial folds and the contours of the face over time. Our aim is a more objective assessment of aesthetic treatments, tailored to each patient.',
      link: es ? 'Consultar sobre Dermik' : 'Ask about Dermik'
    }
  ]
}
