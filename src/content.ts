export type Language = 'en' | 'es'
export const origin = 'https://noviknexus.com'
export const email = 'info@noviknexus.com'
export const phone = '34690957910'
export const base = (lang: Language) => lang === 'es' ? '/es/' : '/'
export const brand = 'Novik Nexus'
export const pages = {
  en: {
    title: 'Dental Software for Clinical Practice | Novik Nexus',
    summary: 'Discover Novik, PerioVox and Chromic, dental software made in Murcia, and two projects exploring implant identification and 3D facial scans.',
    intro: 'Novik Nexus is a dental software company based in Alcantarilla, Spain. We work with dental teams internationally.',
    questions: [
      ['Which tools can I use today?', 'Novik is in open beta and PerioVox is available free in the browser. You can explore Chromic through a demo with fictional data. Implantik is a prototype and Dermik is a research project. Neither is available for clinical use.'],
      ['What does a whitening photograph tell me?', 'Chromic uses a reference card to estimate changes in whiteness between photographs. The estimate is one part of the treatment history. It cannot determine a VITA shade or explain why a tooth has changed colour.'],
      ['Could I try PerioVox in a classroom?', 'A tutor can call out fictional readings for a group to chart, then ask students to find and correct one reading. The same exercise can introduce the differences between FDI and Universal tooth numbers.'],
      ['Can I send a case to Novik Nexus?', 'Please keep patient details, photos and X-rays out of email and WhatsApp. For product enquiries, describe the task you want to perform. Each product site explains how to use its tools.'],
      ['Does the software make clinical decisions?', 'The dentist reviews the information and decides how to proceed. For example, Novik helps organise a medication review and PerioVox records the values a clinician dictates. Neither makes a diagnosis.'],
      ['How can my organisation work with you?', 'Clinics, universities and dental software teams can contact us in English or Spanish. Tell us which product interests you and how you would like to use it, for example to teach periodontal charting or discuss an integration.']
    ]
  },
  es: {
    title: 'Software dental para la práctica clínica | Novik Nexus',
    summary: 'Descubre Novik, PerioVox y Chromic, software dental creado en Murcia, y los proyectos de identificación de implantes y escaneo facial 3D de Novik Nexus.',
    intro: 'Novik Nexus es una empresa de software dental con sede en Alcantarilla, Murcia. Trabajamos con equipos de odontología de distintos países.',
    questions: [
      ['¿Qué herramientas puedo utilizar hoy?', 'Novik está en beta abierta y PerioVox se puede utilizar gratis desde el navegador. Chromic ofrece una demostración con datos ficticios. Implantik es un prototipo y Dermik está en fase de investigación. Estos dos últimos proyectos aún no están disponibles para uso clínico.'],
      ['¿Qué me dice una foto de blanqueamiento?', 'Con una tarjeta de referencia, Chromic estima cómo cambia la blancura entre fotografías. Ese dato forma parte del seguimiento. Por sí solo no permite asignar un tono VITA ni explicar la causa de un cambio de color.'],
      ['¿Cómo se puede usar PerioVox en clase?', 'El docente puede dictar una serie de medidas ficticias y pedir al grupo que localice y corrija una de ellas en el periodontograma. El mismo ejercicio sirve para explicar las diferencias entre la numeración FDI y la Universal.'],
      ['¿Puedo enviaros un caso clínico?', 'Evita incluir datos de pacientes, fotografías o radiografías en el correo o en WhatsApp. Para consultar sobre un producto, basta con contarnos qué tarea quieres realizar. Cada herramienta explica en su web cómo utilizarla.'],
      ['¿Quién toma las decisiones clínicas?', 'El odontólogo revisa la información y decide cómo proceder. Por ejemplo, Novik ayuda a revisar la medicación y PerioVox registra las mediciones que dicta el profesional. Ninguna de las dos herramientas emite diagnósticos.'],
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
      title: es ? '¿Qué ha cambiado en la medicación desde la última visita?' : 'What has changed on the medication list since the last visit?',
      text: es
        ? 'Antes de una intervención, el odontólogo reúne los antecedentes sin datos identificativos, la medicación actual y el procedimiento previsto. Novik organiza esta información y señala posibles riesgos para su revisión.'
        : 'Before a procedure, a dentist brings together a de-identified medical history, current medications and the proposed treatment. Novik organises this information and highlights potential risks for review.',
      context: es
        ? 'El informe enlaza con las referencias que sustentan el análisis. Así se puede volver al artículo original, comprobar a qué pacientes se refiere y valorar si encaja con el caso que hay sobre la mesa.'
        : 'The report links back to the references behind the analysis. The dentist can open a paper, check who was studied and decide whether the findings apply to the person in the chair.',
      link: es ? 'Conocer Novik' : 'Visit Novik'
    },
    {
      id: 'periovox', name: 'PerioVox', logo: '/Logo%20Texto.png', url: es ? 'https://periovox.ai/es/' : 'https://periovox.ai/',
      status: es ? 'Acceso gratuito' : 'Free access',
      title: es ? '«Tres, dos, tres». Y a la siguiente cara del diente.' : '“Three, two, three.” On to the next surface.',
      text: es
        ? 'Una mano sostiene el espejo. La otra, la sonda. Con PerioVox el profesional dicta las profundidades y ve cómo se completa el periodontograma en el navegador, sin tener que soltar el instrumental para teclear.'
        : 'One hand holds the mirror. The other holds the probe. With PerioVox, clinicians can say each pocket depth aloud and watch the periodontal chart fill in on screen without putting down their instruments.',
      context: es
        ? 'Si una cifra se ha entendido mal, se puede volver al diente y corregirla. En la revisión, el equipo puede comparar las dos visitas y localizar en qué puntos cambiaron el sondaje o el sangrado.'
        : 'If a number was misheard, the clinician can go back to that tooth and correct it. At a follow-up visit, the team can compare the two charts to see exactly where probing depths or bleeding have changed.',
      link: es ? 'Conocer PerioVox' : 'Visit PerioVox'
    },
    {
      id: 'chromic', name: 'Chromic', logo: '/brands/chromic.svg', url: es ? 'https://chromic.ai/es/' : 'https://chromic.ai/',
      status: es ? 'Demostración' : 'Demo',
      title: es ? 'Entre la foto inicial y la final pasan semanas.' : 'Weeks can pass between the before and after photos.',
      text: es
        ? '¿En qué momento se notó el primer cambio? ¿Cuándo apareció la sensibilidad? Chromic propone registrar ambas cosas durante el blanqueamiento con fotografías guiadas y una tarjeta de referencia.'
        : 'When did the first change become visible? When did sensitivity start? Chromic brings those two questions into whitening follow-up with guided photographs and a reference card.',
      context: es
        ? 'En la demostración, un caso ficticio permite recorrer el tratamiento por fechas. El equipo puede consultar la evolución estimada de la blancura, el producto utilizado en cada fase y la sensibilidad que comunicó el paciente.'
        : 'In the demo, a fictional treatment unfolds date by date. The clinic can follow estimated changes in whiteness alongside the product used at each stage and the sensitivity reported by the patient.',
      link: es ? 'Explorar Chromic' : 'Explore Chromic'
    },
    {
      id: 'implantik', name: 'Implantik', logo: '/implantik.jpeg', url: null,
      status: es ? 'En desarrollo' : 'In development',
      title: es ? 'Hay un implante. Falta su ficha.' : 'The implant is there. Its records are missing.',
      text: es
        ? 'Una radiografía puede mostrar varios implantes colocados en épocas diferentes. En el prototipo de Implantik, el profesional señala cuál quiere estudiar y reúne las imágenes que corresponden a ese mismo implante.'
        : 'An X-ray may show several implants placed years apart. In the Implantik prototype, the clinician marks the implant of interest and brings together the views that correspond to it.',
      context: es
        ? 'Si dispone de una foto de la conexión, también puede asociarla. El proyecto estudia cómo contrastar estas pistas con los catálogos de fabricantes y dejar abiertas las coincidencias que aún no se pueden confirmar.'
        : 'A photograph of the connection can be added when available. We are exploring how to compare those clues with manufacturer catalogues while leaving uncertain matches open for professional review.',
      link: es ? 'Consultar sobre Implantik' : 'Ask about Implantik'
    },
    {
      id: 'dermik', name: 'Dermik', logo: null, url: null,
      status: es ? 'Investigación' : 'Research',
      title: es ? '¿Cuánto ha cambiado el contorno del rostro?' : 'How has the contour of a face changed?',
      text: es
        ? 'Dos fotos tomadas con una expresión o un ángulo distintos pueden ser difíciles de comparar. Dermik explora el uso del móvil para registrar la superficie del rostro en tres dimensiones antes y después de un tratamiento estético.'
        : 'A small change in expression or camera angle can make two photographs difficult to compare. Dermik explores using a phone to capture the surface of the face in three dimensions before and after an aesthetic treatment.',
      context: es
        ? 'Queremos estudiar cómo varían el volumen y la profundidad de los surcos con el tiempo. La primera pregunta es cuánto cambia la lectura al repetir la captura de un mismo rostro en las mismas condiciones.'
        : 'We want to study changes in facial volume and the depth of folds over time. Our first question is how much a reading varies when we scan the same face twice under the same conditions.',
      link: es ? 'Consultar sobre Dermik' : 'Ask about Dermik'
    }
  ]
}
