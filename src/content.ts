export type Language = 'en' | 'es'
export const origin = 'https://noviknexus.com'
export const email = 'info@noviknexus.com'
export const phone = '34690957910'
export const base = (lang: Language) => lang === 'es' ? '/es/' : '/'
export const brand = 'Novik Nexus'
export const pages = {
  en: {
    title: 'Dental Software for Clinical Practice | Novik Nexus',
    summary: 'Explore dental software from Novik Nexus for case review, voice periodontal charting and whitening follow-up, and our work on implant identification.',
    intro: 'Novik Nexus is a dental software company based in Alcantarilla, Spain. We work with dental teams internationally.',
    questions: [
      ['Which tools can I use today?', 'Novik is in open beta and PerioVox is available free in the browser. You can explore Chromic through a demo with fictional data. Implantik is still in development.'],
      ['Can I send a case to Novik Nexus?', 'Please keep patient details, photos and X-rays out of email and WhatsApp. For product enquiries, describe the task you want to perform. Each product site explains how to use its tools.'],
      ['Does the software make clinical decisions?', 'The dentist reviews the information and decides how to proceed. For example, Novik helps organise a medication review and PerioVox records the values a clinician dictates. Neither makes a diagnosis.'],
      ['How can my organisation work with you?', 'Clinics, universities and dental software teams can contact us in English or Spanish. Tell us which product interests you and how you would like to use it, for example to teach periodontal charting or discuss an integration.']
    ]
  },
  es: {
    title: 'Software dental para la práctica clínica | Novik Nexus',
    summary: 'Conoce las herramientas de Novik Nexus para revisar casos, dictar el periodontograma y seguir el blanqueamiento, y nuestro proyecto para identificar implantes.',
    intro: 'Novik Nexus es una empresa de software dental con sede en Alcantarilla, Murcia. Trabajamos con equipos de odontología de distintos países.',
    questions: [
      ['¿Qué herramientas puedo utilizar hoy?', 'Novik está en beta abierta y PerioVox se puede utilizar gratis desde el navegador. Chromic ofrece una demostración con datos ficticios. Implantik sigue en desarrollo.'],
      ['¿Puedo enviaros un caso clínico?', 'Evita incluir datos de pacientes, fotografías o radiografías en el correo o en WhatsApp. Para consultar sobre un producto, basta con contarnos qué tarea quieres realizar. Cada herramienta explica en su web cómo utilizarla.'],
      ['¿Quién toma las decisiones clínicas?', 'El odontólogo revisa la información y decide cómo proceder. Por ejemplo, Novik ayuda a revisar la medicación y PerioVox registra las mediciones que dicta el profesional. Ninguno emite diagnósticos.'],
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
      title: es ? 'Revisar la medicación antes de intervenir' : 'Reviewing medication before treatment',
      text: es
        ? 'Novik ayuda al odontólogo a revisar los antecedentes sin datos identificativos, la medicación y el procedimiento previsto. Su asistente de IA señala posibles riesgos y reúne referencias para que el profesional las contraste.'
        : 'Novik helps dentists review a de-identified medical history, a medication list and a planned procedure together. Its AI assistant flags potential risks and brings together references for the dentist to check.',
      link: es ? 'Conocer Novik' : 'Visit Novik'
    },
    {
      id: 'periovox', name: 'PerioVox', logo: '/Logo%20Texto.png', url: es ? 'https://periovox.ai/es/' : 'https://periovox.ai/',
      status: es ? 'Acceso gratuito' : 'Free access',
      title: es ? 'Dictar el periodontograma mientras se sonda' : 'Charting by voice, probe in hand',
      text: es
        ? 'El dentista o higienista dicta las profundidades de sondaje con su sonda habitual. PerioVox las coloca en el periodontograma desde el navegador y permite corregir una cifra o comparar dos visitas diente a diente.'
        : 'Dentists and hygienists use their usual probe and call out pocket depths. PerioVox enters the measurements in a periodontal chart in the browser. They can correct a value or compare visits tooth by tooth.',
      link: es ? 'Conocer PerioVox' : 'Visit PerioVox'
    },
    {
      id: 'chromic', name: 'Chromic', logo: '/brands/chromic.svg', url: es ? 'https://chromic.ai/es/' : 'https://chromic.ai/',
      status: es ? 'Demostración' : 'Demo',
      title: es ? 'Seguir el blanqueamiento entre visitas' : 'Following whitening between visits',
      text: es
        ? 'Chromic combina una tarjeta de referencia, fotografías guiadas y un portal para la clínica. La demostración ilustra cómo seguir los cambios estimados de blancura junto a la sensibilidad que comunica el paciente.'
        : 'Chromic pairs a reference card and guided photographs with a clinic portal. The demo shows how a dental team could follow photographic estimates of changes in whiteness alongside patient-reported sensitivity.',
      link: es ? 'Explorar Chromic' : 'Explore Chromic'
    },
    {
      id: 'implantik', name: 'Implantik', logo: '/implantik.jpeg', url: null,
      status: es ? 'En desarrollo' : 'In development',
      title: es ? 'Investigar qué implante se colocó' : 'Tracing an implant without its records',
      text: es
        ? 'Cuando falta la ficha del implante, ¿por dónde empezar? Estamos desarrollando un prototipo para contrastar detalles de las radiografías y de la conexión con catálogos de fabricantes. Las posibles coincidencias requieren revisión profesional.'
        : 'When the implant record is missing, where do you start? We are developing a prototype to compare details from X-rays and the implant connection with manufacturer catalogues. A professional would need to verify any candidate match.',
      link: es ? 'Consultar sobre Implantik' : 'Ask about Implantik'
    }
  ]
}
