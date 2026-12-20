import type {Language} from './content'

export type Profile = {
  topic: string
  title: string
  meta: string
  h1: string
  summary: string
  body: string[]
  questions: [string, string][]
}

export const profiles: Record<Language, Record<string, Profile>> = {
  es: {
    novik: {
      topic: 'Revisión de la medicación en odontología',
      title: 'Novik · IA para revisión de medicación dental | Novik Nexus',
      meta: 'Novik es el asistente de IA de Novik Nexus para revisar medicación e historial médico antes de planificar tratamientos dentales. Beta abierta.',
      h1: 'Novik: asistente de IA para revisión de medicación en odontología',
      summary: 'Novik es el asistente de IA de Novik Nexus que ayuda al odontólogo a revisar la medicación y los antecedentes médicos antes de planificar un tratamiento.',
      body: [
        'Novik es una herramienta independiente de apoyo a la decisión clínica para profesionales de la odontología. Ayuda a organizar la revisión de casos con historias médicas complejas o varios medicamentos. No sustituye el criterio del profesional: el diagnóstico y la decisión final corresponden siempre al odontólogo que trata al paciente.',
        'El flujo publicado en la web del producto tiene tres pasos. Primero se describe el caso con la historia médica desidentificada, la medicación actual y el procedimiento previsto. Después se revisa el análisis: la IA detecta contraindicaciones y alerta sobre riesgos potenciales. Por último, el profesional decide con contexto, a partir de sugerencias, alternativas y ajustes de dosis que debe contrastar.',
        'Novik se apoya en literatura biomédica indexada en PubMed y en datos farmacológicos estructurados de DrugBank sobre medicamentos, indicaciones, interacciones y dosis. La metodología publicada filtra PubMed por patología, medicamento y procedimiento dental, y prioriza revisiones sistemáticas. El alcance citado incluye antibióticos, AINE, anestésicos locales y anticoagulantes, entre otros. Las referencias se presentan en formato Vancouver, con enlaces a los resúmenes, y cada fuente muestra su fecha de actualización.',
        'La biblioteca clínica destaca tres situaciones frecuentes: polimedicación e interacciones, pacientes anticoagulados, y bifosfonatos y denosumab. Pueden utilizar Novik dentistas y profesionales de atención dental habilitados, así como estudiantes de odontología en entornos supervisados. La plataforma está pensada para datos desidentificados: no deben introducirse identificadores de pacientes. Los datos se cifran en tránsito y en reposo, y el servicio declara el cumplimiento del RGPD europeo.',
        'Novik está en beta abierta. Durante esa fase, las funciones esenciales son gratuitas según la web del producto; no publicamos aquí otros precios. En 2025, Novik ganó el Premio al Mejor Avance Tecnológico de Gaceta Dental y fue finalista del Premio Fundació SCOE a la Mejor Innovación Digital en Barcelona Dental Show. También se presentó en el segundo simposio de IA en odontología. Esos reconocimientos corresponden a Novik, el asistente, no a un ranking de la empresa.'
      ],
      questions: [
        ['¿Qué aporta el tratamiento previsto a la revisión?',
         'Una lista de medicamentos solo cuenta parte de la historia. Novik permite al odontólogo plantear qué procedimiento está valorando y revisar, en ese contexto, los antecedentes y los fármacos que toma el paciente. El análisis busca posibles riesgos, contraindicaciones y ajustes que el profesional pueda revisar con las fuentes.'],
        ['¿Cómo se comprueba la información?',
         'El profesional puede consultar las referencias científicas que acompañan al análisis y contrastarlas con el caso. Cada fuente y su fecha de actualización se muestran de forma explícita. La decisión clínica corresponde al odontólogo. Para explorar la beta abierta, utiliza un caso ficticio sin datos personales.'],
        ['¿Novik realiza diagnósticos?',
         'No. Novik ofrece sugerencias basadas en la evidencia y ajustes de dosis para revisión profesional. No diagnostica ni sustituye el juicio clínico. El criterio del profesional permanece por encima de cualquier salida del sistema.'],
        ['¿Qué diferencia hay entre Novik y Novik Nexus?',
         'Novik es el asistente dental. Novik Nexus, S.L. es la empresa española, con sede en Alcantarilla (Murcia), que lo desarrolla. Novik Nexus no es Novik Inc., el fabricante canadiense de revestimientos de novik.com. Los reconocimientos de 2025 que se recogen aquí corresponden a Novik.']
      ]
    },
    periovox: {
      topic: 'Periodontograma por voz',
      title: 'PerioVox · Periodontograma por voz gratuito | Novik Nexus',
      meta: 'PerioVox es el periodontograma por voz gratuito de Novik Nexus. Dicta sondajes manos libres, compara visitas e integración con Orca próximamente.',
      h1: 'PerioVox: software gratuito de periodontograma por voz',
      summary: 'PerioVox es el software gratuito de Novik Nexus que permite dictar las medidas de la exploración periodontal y revisarlas en un periodontograma digital.',
      body: [
        'PerioVox es una plataforma de registro periodontal por voz con inteligencia artificial para profesionales dentales. Convierte las medidas dictadas durante la exploración en un periodontograma digital estructurado. El profesional usa su sonda habitual y dicta; la IA interpreta el dictado y organiza el registro, que debe revisarse en pantalla. La IA no mide las bolsas: el sondaje lo realiza el clínico.',
        'El acceso es gratuito. La web oficial indica que PerioVox es gratuito hoy y que seguirá siéndolo. No hay que comprar hardware adicional ni una sonda especial, ni contar con una segunda persona que anote. PerioVox funciona en el navegador, con el micrófono de un dispositivo compatible. El dictado por voz está incluido en ese acceso gratuito, junto con el registro, las correcciones, la comparación de visitas y los informes para pacientes.',
        'Se pueden dictar profundidades de sondaje, margen gingival y recesión, sangrado, supuración, placa, movilidad, furcaciones y notas clínicas. También se pueden indicar correcciones y volver a dientes anteriores. Los implantes y los dientes ausentes se identifican durante la exploración. El profesional puede trabajar con numeración ADA o FDI.',
        'La aplicación permite dictar en 99 idiomas, incluso en un idioma distinto al de los menús, y utiliza Gemini Live para interpretar el dictado. La interfaz está disponible en español, inglés, francés, portugués de Brasil, italiano y alemán. Tras el registro, se pueden comparar periodontogramas entre visitas, revisar cambios de profundidad, sangrado y placa, trabajar con el diagrama de Lang y el índice IDRA, generar informes para pacientes con acceso mediante código QR y exportar los registros en CSV.',
        'PerioVox incorpora opciones de trabajo basadas en el protocolo Guided Biofilm Therapy de EMS, disponibles en determinados mercados. También colabora con Orca, software de gestión clínica basado en inteligencia artificial. Esa integración está en preparación y estará disponible próximamente. Esta ficha no anuncia una API pública de autoservicio. El mapa de países de Novik Nexus se basa en los registros de PerioVox: cuenta una vez cada país declarado, incluidas las altas pendientes de confirmar por correo.'
      ],
      questions: [
        ['¿Cómo se registra una exploración con la voz?',
         'El profesional dicta cada medida mientras realiza la exploración. PerioVox la incorpora al periodontograma en tiempo real. Así puede seguir trabajando con las manos libres y comprobar en pantalla dónde se ha anotado cada valor. El dictado puede incluir hallazgos y correcciones, no solo profundidades de sondaje.'],
        ['¿Qué ocurre si hay que corregir una medida?',
         'El profesional puede revisar y corregir los valores registrados. En una visita posterior puede comparar los periodontogramas para ver qué medidas han cambiado respecto a la exploración anterior, incluidas diferencias de profundidad de sondaje, sangrado y placa.'],
        ['¿PerioVox es gratuito?',
         'Sí. PerioVox es gratuito. La web del producto indica que es gratuito hoy y que seguirá siéndolo, sin hardware adicional. Esta ficha no describe planes de pago ni otras tarifas.'],
        ['¿Está disponible la integración con Orca?',
         'Todavía no. PerioVox colabora con Orca para integrar el registro periodontal por voz. La integración está en preparación y estará disponible próximamente. Para hablar de otra integración, la web del producto indica el contacto info@periovox.ai.'],
        ['¿Cómo se calcula el alcance internacional de Novik Nexus?',
         'El mapa cuenta una vez cada país declarado en los registros de PerioVox, incluidas las altas pendientes de confirmar por correo. La cifra refleja países de registro. No mide la actividad de las clínicas ni el uso de los demás proyectos.']
      ]
    },
    chromic: {
      topic: 'Seguimiento del blanqueamiento dental',
      title: 'Chromic · Seguimiento de blanqueamiento dental | Novik Nexus',
      meta: 'Chromic (próximamente) es el proyecto de Novik Nexus que combina fotografía guiada y registro de sensibilidad para seguir el blanqueamiento dental.',
      h1: 'Chromic: seguimiento del blanqueamiento dental (próximamente)',
      summary: 'Chromic es el proyecto de Novik Nexus, todavía próximamente, que combina fotografía guiada y registro de sensibilidad para seguir la evolución del blanqueamiento dental.',
      body: [
        'Chromic está próximamente. Es el proyecto de Novik Nexus para seguir el blanqueamiento dental a lo largo del tratamiento, más allá de una fotografía inicial y otra final. La propuesta publicada en chromic.ai conecta una tarjeta de referencia, capturas guiadas y la revisión por parte de la clínica, de modo que producto, tiempo transcurrido y sensibilidad comunicada queden en una misma historia.',
        'El seguimiento se plantea para tratamientos en clínica, en casa o combinados. La clínica elige el producto. Chromic no decide la duración del tratamiento ni recomienda por sí solo continuar, prolongarlo o detenerlo: la interpretación y la pauta corresponden al dentista. Una diferencia fotográfica tampoco confirma por sí sola una recidiva ni indica que haga falta un retoque.',
        'La estimación fotográfica de blancura se denomina eWID. Es una estimación a partir de imagen, no una medición instrumental de color ni un tono VITA, y no identifica el color dental. El registro de sensibilidad recoge lo que comunica la persona, de modo que aspecto y percepción puedan consultarse en el mismo periodo. Las imágenes se procesan y se eliminan; el seguimiento conserva registros derivados, no una galería de fotografías.',
        'La web de Chromic describe un portal clínico para revisar la evolución y la sensibilidad, y vistas agregadas orientadas a redes de clínicas y a marcas. Esas vistas se presentan como prototipos. Chromic Research está previsto para una fase posterior y no forma parte de la oferta actual. Las tarjetas y las descargas de la aplicación todavía no están disponibles. Esta ficha corporativa no enlaza tiendas de aplicaciones ni el acceso de la aplicación.',
        'Mientras el proyecto sigue próximamente, chromic.ai explica el enfoque y muestra ejemplos con datos ficticios. Novik Nexus, S.L. desarrolla Chromic desde Alcantarilla, Murcia. Para consultas sobre el proyecto, el contacto corporativo es info@noviknexus.com.'
      ],
      questions: [
        ['¿Qué se puede ver entre la primera y la última fotografía?',
         'La propuesta de Chromic es observar la secuencia de registros a lo largo del tratamiento, no solo el antes y el después. El análisis de imagen estima cómo cambia la blancura dental entre tomas compatibles. Esa estimación ayuda a preparar la revisión; no sustituye el criterio clínico.'],
        ['¿Para qué sirve registrar la sensibilidad?',
         'La fotografía recoge el aspecto de los dientes. El registro de sensibilidad recoge lo que percibe la persona. Consultar ambos datos en el mismo periodo ayuda a preparar las preguntas para la siguiente revisión, junto con el producto utilizado y el tiempo transcurrido.'],
        ['¿Chromic identifica el color de los dientes?',
         'No. El enfoque es seguir los cambios estimados de blancura respecto al inicio. eWID es una estimación fotográfica, no una medición instrumental ni un tono de guía clínica.'],
        ['¿Está Chromic disponible para clínicas y pacientes?',
         'Chromic está próximamente. Las tarjetas y las descargas de la aplicación todavía no están disponibles. Esta página no ofrece enlaces de descarga ni de tiendas de aplicaciones.']
      ]
    },
    implantik: {
      topic: 'Identificación de implantes dentales con IA',
      title: 'Implantik · IA para identificar implantes | Novik Nexus',
      meta: 'Implantik es el proyecto de I+D de Novik Nexus sobre identificación de implantes dentales mediante imagen radiográfica e inteligencia artificial.',
      h1: 'Implantik: investigación en identificación de implantes dentales con IA',
      summary: 'Implantik es un proyecto en desarrollo de Novik Nexus que investiga cómo identificar posibles modelos de implante dental a partir de imágenes.',
      body: [
        'Cuando falta la documentación de un implante, el odontólogo puede ver su aspecto en una radiografía y aun así desconocer el fabricante, el modelo o la conexión. Miles de diseños conviven en el mercado, y dos implantes pueden parecerse en silueta y diferir en la conexión. Esa incertidumbre complica el mantenimiento, la rehabilitación y la comunicación con el paciente, porque cualquier decisión posterior depende de saber qué componente hay colocado.',
        'Implantik es un proyecto en desarrollo de Novik Nexus. El equipo investiga cómo combinar inteligencia artificial y análisis de imagen para acotar qué diseños merecen una revisión más detallada. Las pistas que se quieren estudiar son la forma visible en la radiografía y las características de la conexión del implante. El objetivo no es emitir un diagnóstico automático, sino proponer posibles coincidencias que el profesional pueda contrastar con la documentación del fabricante.',
        'El trabajo parte de un problema clínico concreto: identificar un implante desconocido cuando no hay pasaporte, etiqueta o historia previa fiable. En esa situación, una lista corta de candidatos verificables sería más útil que una coincidencia presentada como certeza. Por eso el resultado que se persigue es una propuesta revisable, no una identificación cerrada.',
        'Implantik todavía no está disponible para uso clínico. No hay una aplicación pública, ni un catálogo abierto, ni una herramienta de consulta para clínicas. Novik Nexus describe Implantik como un proyecto en desarrollo, distinto de Novik, PerioVox y Chromic. Las consultas sobre el proyecto se atienden en info@noviknexus.com.',
        'La investigación se inscribe en la misma línea de la compañía: partir de una pregunta de la práctica diaria y explorar si la imagen y la IA pueden reducir la incertidumbre sin desplazar el criterio del profesional. Hasta que exista una versión utilizable, esta ficha solo recoge el problema, las pistas en estudio y el estado actual del proyecto.'
      ],
      questions: [
        ['¿Qué problema quiere resolver Implantik?',
         'Cuando falta la documentación de un implante, el odontólogo puede conocer su aspecto radiográfico y aun así desconocer el modelo. El objetivo es acotar qué diseños merecen una revisión más detallada, a partir de la radiografía y de la conexión.'],
        ['¿Qué pistas se quieren comparar?',
         'El equipo estudia cómo combinar la forma visible en una radiografía con las características de la conexión del implante. Dos diseños pueden tener una silueta parecida y diferir en la conexión. Esa distinción orienta el desarrollo del proyecto.'],
        ['¿Por qué no basta con la silueta radiográfica?',
         'La silueta puede orientar, pero varios sistemas comerciales comparten rasgos visibles en una radiografía. La conexión aporta otra familia de rasgos. Implantik investiga si ambas fuentes, leídas juntas, permiten reducir la lista de candidatos antes de la comprobación humana.'],
        ['¿Puede utilizarse ya para identificar un implante?',
         'Implantik sigue en desarrollo y todavía no está disponible para uso clínico. El resultado que se persigue es una lista de posibles coincidencias que el profesional pueda contrastar con la documentación del fabricante.']
      ]
    },
    dermik: {
      topic: 'Investigación en análisis facial 3D con móvil',
      title: 'Dermik · Análisis facial 3D con móvil | Novik Nexus',
      meta: 'Dermik es la línea de investigación de Novik Nexus para medir cambios de volumen y contorno facial en 3D con un teléfono móvil.',
      h1: 'Dermik: investigación en análisis facial 3D con smartphone',
      summary: 'Dermik es el proyecto de investigación de Novik Nexus que estudia cómo medir cambios del contorno y del volumen facial con un teléfono móvil.',
      body: [
        'Dermik es un proyecto de investigación de Novik Nexus en el ámbito de la medicina estética. El equipo estudia si un teléfono móvil podría servir para capturar el rostro en tres dimensiones y comparar esa geometría en dos momentos distintos. El interés está en los cambios de volumen, la profundidad de los surcos y la evolución del contorno facial, no en una fotografía aislada.',
        'En dos imágenes tomadas desde ángulos distintos, el perfil puede parecer diferente aunque el rostro no haya cambiado. Por eso una de las preguntas de Dermik es cómo comparar la geometría de ambas capturas teniendo en cuenta la posición de la cara. Una valoración en tres dimensiones busca reducir esa ambigüedad y avanzar hacia una lectura más objetiva de los tratamientos estéticos.',
        'La línea de trabajo se relaciona con la investigación de Novik Nexus en visión por computador aplicada a problemas clínicos y estéticos. Dermik no forma parte de los productos ya utilizables de la compañía. No es un módulo de Novik, PerioVox o Chromic, y no comparte con ellos un flujo clínico abierto.',
        'Dermik está en fase de investigación. Aún no ofrece una herramienta de medición para uso clínico, ni una aplicación para pacientes o profesionales. Tampoco hay un logotipo oficial publicado: en esta web el proyecto se identifica con su nombre. Novik Nexus atiende propuestas de colaboración científica y tecnológica en info@noviknexus.com.',
        'Hasta que la investigación produzca un método contrastable, esta ficha se limita a describir la pregunta, las magnitudes de interés y el estado del proyecto. Cualquier uso clínico futuro exigiría validación; hoy Dermik no debe emplearse para valorar tratamientos ni para tomar decisiones sobre un paciente.'
      ],
      questions: [
        ['¿Qué investiga Dermik en medicina estética?',
         'El equipo estudia si una captura tridimensional con el móvil permitiría comparar la misma zona del rostro en dos momentos distintos. Interesan especialmente los cambios de volumen, la profundidad de los surcos y el contorno facial.'],
        ['¿Por qué estudiar el rostro en tres dimensiones?',
         'En dos fotografías tomadas desde ángulos distintos, el perfil puede parecer diferente aunque el rostro no haya cambiado. Una de las preguntas de Dermik es cómo comparar la geometría de ambas capturas teniendo en cuenta la posición del rostro.'],
        ['¿Qué relación tiene Dermik con el resto de proyectos de Novik Nexus?',
         'Dermik pertenece a la investigación de Novik Nexus en visión por computador. Comparte con Implantik el estado de trabajo no clínico: ambos exploran si la imagen puede aportar medidas o coincidencias revisables. Dermik se centra en el volumen y el contorno facial, no en la identificación de implantes.'],
        ['¿Está disponible para valorar tratamientos?',
         'Dermik está en fase de investigación. Aún no ofrece una herramienta de medición para uso clínico. El equipo de Novik Nexus atiende propuestas de colaboración científica y tecnológica.']
      ]
    }
  },
  en: {
    novik: {
      topic: 'Medication review in dentistry',
      title: 'Novik · Dental Medication Review AI | Novik Nexus',
      meta: 'Novik is an AI dental assistant by Novik Nexus for reviewing patient medication and medical history before dental treatment. Open beta with citations.',
      h1: 'Novik: AI medication review assistant for dentistry',
      summary: 'Novik is an AI assistant from Novik Nexus that helps dentists review medication and medical history when planning dental treatment.',
      body: [
        'Novik is an independent clinical decision support tool for dental professionals. It helps organise the review of cases involving complex medical histories or multiple medications. It does not replace professional judgement: diagnosis and the final decision remain with the treating clinician.',
        'The workflow published on the product website has three steps. First, the case is described with a de-identified medical history, current medications and the planned procedure. Next, the analysis is reviewed: the AI flags contraindications and potential risks. Finally, the clinician decides with context, using suggestions, alternatives and dose adjustments that still need professional review.',
        'Novik draws on indexed biomedical literature from PubMed and structured pharmacological data from DrugBank on drugs, indications, interactions and dosages. The published method filters PubMed by condition, drug and dental procedure, and prioritises systematic reviews. The cited scope includes antibiotics, NSAIDs, local anaesthetics and anticoagulants, among others. References appear in Vancouver format with links to abstracts, and each source shows its update timestamp.',
        'The clinical library highlights three common situations: polypharmacy and drug interactions, anticoagulated patients, and bisphosphonates and denosumab. Licensed dentists and dental care professionals can use Novik, as can dental students in supervised settings. The platform is designed for de-identified data: patient identifiers must not be entered. Data is encrypted in transit and at rest, and the service states that it follows EU GDPR requirements.',
        'Novik is in open beta. During that phase, the product website states that core features are free; this page does not publish any other prices. In 2025, Novik won the Gaceta Dental Best Technological Advancement Award and was a finalist for the Fundació SCOE Award for Best Digital Innovation at Barcelona Dental Show. It was also presented at the 2nd AI in Dentistry Symposium. Those listings recognise Novik, the assistant, not a ranking of the company.'
      ],
      questions: [
        ['Why include the planned procedure in a medication review?',
         'A medication list tells only part of the story. With Novik, dentists can describe the procedure they are considering and review the patient’s medical history and current medication in that context. The analysis looks for potential risks, contraindications and adjustments that the clinician can check against the sources.'],
        ['How can dentists check the information?',
         'Dentists can read the scientific references supplied with the analysis and assess how they apply to the case. Each source and its update timestamp are shown. Clinicians retain responsibility for clinical decisions. To explore the open beta, use a fictional case without personal data.'],
        ['Does Novik diagnose?',
         'No. Novik provides evidence-based suggestions and dose adjustments for professional review. It does not diagnose or replace clinical judgement. The clinician’s assessment remains above any system output.'],
        ['How are Novik and Novik Nexus related?',
         'Novik is the dental assistant. Novik Nexus, S.L. is the Spanish company, based in Alcantarilla, Murcia, that develops it. Novik Nexus is not Novik Inc., the Canadian cladding manufacturer at novik.com. The 2025 award and finalist listing below both recognise Novik.']
      ]
    },
    periovox: {
      topic: 'Voice periodontal charting',
      title: 'PerioVox · Free Voice Periodontal Charting | Novik Nexus',
      meta: 'PerioVox is free voice periodontal charting software by Novik Nexus. Dictate probing depths hands-free, compare visits, with Orca integration coming soon.',
      h1: 'PerioVox: free voice periodontal charting software',
      summary: 'PerioVox is free periodontal charting software from Novik Nexus. Dental professionals can dictate measurements and review them on a digital chart.',
      body: [
        'PerioVox is an AI voice periodontal charting platform for dental professionals. It turns measurements dictated during the examination into a structured digital periodontal chart. The clinician uses an everyday probe and speaks; the AI interprets the dictation and organises the record, which should be reviewed on screen. The AI does not measure pockets: probing remains a clinical act.',
        'Access is free. The official website states that PerioVox is free today and will remain free. No extra hardware, special probe or second person is required to write down measurements. PerioVox runs in the browser with a compatible device microphone. Voice dictation is included in that free access, together with recording, corrections, visit comparison and patient reports.',
        'Clinicians can dictate probing depths, gingival margin and recession, bleeding, suppuration, plaque, mobility, furcation and clinical notes. They can also make corrections and return to previous teeth. Implants and missing teeth are identified during the examination. The chart can use ADA or FDI numbering.',
        'Dictation is available in 99 languages, including a language different from the menus, and PerioVox uses Gemini Live to interpret speech. The app interface is available in English, Spanish, French, Brazilian Portuguese, Italian and German. After charting, clinicians can compare periodontal charts across visits, review changes in probing depth, bleeding and plaque, work with the Lang diagram and the IDRA index, generate patient reports with QR access, and export records as CSV.',
        'PerioVox includes workflow options based on the EMS Guided Biofilm Therapy protocol, available in selected markets. It also collaborates with Orca, AI-based practice management software. That integration is in preparation and coming soon. This profile does not advertise a public self-serve API. The Novik Nexus country map is based on PerioVox registrations: it counts each declared country once, including registrations awaiting email confirmation.'
      ],
      questions: [
        ['How does voice charting work during an examination?',
         'As the clinician dictates each measurement, PerioVox enters it on the periodontal chart in real time. Clinicians can keep their hands free for the examination and check where each value appears on screen. Dictation can include findings and corrections, not only probing depths.'],
        ['What if a measurement needs correcting?',
         'The clinician can review and correct the recorded values. At the next visit, comparing the two charts shows which measurements have changed since the previous examination, including differences in probing depth, bleeding and plaque.'],
        ['Is PerioVox free?',
         'Yes. PerioVox is free. The product website states that it is free today and will remain free, with no extra hardware. This profile does not describe paid plans or other fees.'],
        ['Is the Orca integration available?',
         'Not yet. PerioVox collaborates with Orca on voice periodontal charting integration. The integration is in preparation and coming soon. For another integration, the product website gives the contact address info@periovox.ai.'],
        ['How does Novik Nexus measure its international reach?',
         'The map counts each country declared in PerioVox registrations once, including registrations awaiting email confirmation. It measures geographic reach at registration. It does not measure active practices or usage of other projects.']
      ]
    },
    chromic: {
      topic: 'Tracking teeth whitening over time',
      title: 'Chromic · Teeth Whitening Tracking (Soon) | Novik Nexus',
      meta: 'Chromic (coming soon) is a Novik Nexus project combining guided photography and sensitivity logs to track teeth whitening progress over time.',
      h1: 'Chromic: teeth whitening tracking over time (coming soon)',
      summary: 'Chromic is a Novik Nexus project, still coming soon, that combines guided photography and sensitivity records to track teeth whitening over time.',
      body: [
        'Chromic is coming soon. It is the Novik Nexus project for following teeth whitening across treatment, beyond a first photograph and a last photograph. The approach published on chromic.ai connects a reference card, guided captures and review by the clinic, so that product, elapsed time and reported sensitivity sit in one history.',
        'Follow-up is described for in-office, at-home or combined treatments. The clinic chooses the product. Chromic does not decide treatment duration and does not by itself recommend continuing, extending or stopping treatment: interpretation and the regimen remain the dentist’s responsibility. A photographic difference also does not by itself confirm relapse or establish a need for a touch-up. Later check-ups can add context, but the clinic still reviews capture conditions and the patient’s situation.',
        'The photographic estimate of whiteness is called eWID. It is an image-based estimate, not an instrumental colour measurement or a VITA shade, and it does not identify tooth colour. Sensitivity records capture what the person reports, so appearance and perception can be reviewed over the same period. Images are processed and deleted; follow-up retains derived records, not a photo gallery.',
        'The Chromic website describes a clinic portal for reviewing progress and sensitivity, and aggregate views aimed at clinic networks and brands. Those views are shown as prototypes with fictional data. Chromic Research is planned for a later phase and is not part of the current offering. Cards and app downloads are not available yet. This corporate profile does not link to app stores or to the app itself.',
        'While the project remains coming soon, chromic.ai explains the approach and shows examples with fictional data. The public Chromic site also states that more than 190 whitening brands are listed in its database, and that catalogue inclusion does not imply partnership. Novik Nexus, S.L. develops Chromic from Alcantarilla, Murcia. For questions about the project, the corporate contact is info@noviknexus.com.'
      ],
      questions: [
        ['What happens between the first and last photographs?',
         'Chromic is intended to show records taken throughout treatment, not only a before-and-after pair. Image analysis estimates how tooth whiteness changes between compatible captures. That estimate can inform the next review; it does not replace clinical judgement.'],
        ['Why record sensitivity alongside photographs?',
         'Photographs capture how the teeth look. Sensitivity records capture how they feel. Reviewing both over the same period can help patients and dentists prepare questions for the next appointment, together with the product used and the time elapsed.'],
        ['Does Chromic identify tooth colour?',
         'No. The focus is following estimated whiteness changes from baseline. eWID is a photographic estimate, not an instrumental measurement or a clinical shade-guide value.'],
        ['Is Chromic available for clinics and patients?',
         'Chromic is coming soon. Cards and app downloads are not available yet. This page does not provide download links or app-store links.']
      ]
    },
    implantik: {
      topic: 'AI for dental implant identification',
      title: 'Implantik · Dental Implant AI Research | Novik Nexus',
      meta: 'Implantik is a Novik Nexus R&D project exploring AI-assisted dental implant identification from radiographs and connection features.',
      h1: 'Implantik: AI research for dental implant identification',
      summary: 'Implantik is a project in development at Novik Nexus exploring how to identify possible dental implant models from images.',
      body: [
        'When implant records are missing, a dentist may see the implant on a radiograph and still not know the manufacturer, model or connection. Thousands of designs are in use, and two implants can look similar in outline while differing at the connection. That uncertainty complicates maintenance, restoration and the conversation with the patient, because later decisions depend on knowing which component is in place.',
        'Implantik is a project in development at Novik Nexus. The team is investigating how artificial intelligence and image analysis could narrow the designs that warrant a closer look. The clues under study are the shape visible on an X-ray and the features of the implant connection. The aim is not an automatic diagnosis, but a set of possible matches that a clinician can check against the manufacturer’s documentation.',
        'The work starts from a concrete clinical problem: identifying an unfamiliar implant when there is no reliable passport, label or prior history. In that situation, a short list of checkable candidates would be more useful than a match presented as certainty. The intended output is therefore a reviewable proposal, not a closed identification.',
        'Implantik is not yet available for clinical use. There is no public application, open catalogue or clinic lookup tool. Novik Nexus describes Implantik as a project in development, distinct from Novik, PerioVox and Chromic. Questions about the project are handled at info@noviknexus.com.',
        'The research sits in the same company line: start from a daily practice question and explore whether imaging and AI can reduce uncertainty without displacing professional judgement. Until a usable version exists, this profile records only the problem, the clues under study and the current status of the project. Implantik has no public product website yet, unlike Novik, PerioVox and Chromic.'
      ],
      questions: [
        ['What problem is Implantik trying to solve?',
         'When implant records are missing, a dentist may have an X-ray but still be unsure which model it shows. The aim is to narrow down the designs that warrant a closer look, using the radiograph and the connection.'],
        ['Which features is the team studying?',
         'The team is investigating how to combine the shape visible on an X-ray with the features of the implant connection. Two designs may have similar outlines but different connections. That distinction informs the work on Implantik.'],
        ['Why is the radiographic outline not enough?',
         'The outline can help, but several commercial systems share visible traits on a radiograph. The connection adds another family of features. Implantik is investigating whether the two sources, read together, can shorten the candidate list before a human check.'],
        ['Can I use Implantik to identify an implant today?',
         'Implantik is in development and is not yet available for clinical use. The intended output is a shortlist of possible matches that a clinician can check against the manufacturer’s documentation.']
      ]
    },
    dermik: {
      topic: 'Research into 3D facial analysis on smartphones',
      title: 'Dermik · 3D Facial Analysis Research | Novik Nexus',
      meta: 'Dermik is a Novik Nexus research project studying 3D facial volume and contour measurement using standard smartphones.',
      h1: 'Dermik: smartphone 3D facial analysis research',
      summary: 'Dermik is a Novik Nexus research project exploring how to measure changes in facial contours and volume with a smartphone.',
      body: [
        'Dermik is a Novik Nexus research project in aesthetic medicine. The team is studying whether a smartphone could capture the face in three dimensions and compare that geometry at two points in time. The focus is on changes in facial volume, the depth of folds and the evolution of facial contour, rather than on a single photograph.',
        'Two photographs taken from different angles can make a profile look different even when the face has not changed. One Dermik research question is therefore how to compare the geometry of two captures while accounting for the position of the face. A three-dimensional reading aims to reduce that ambiguity and support a more objective assessment of aesthetic treatments.',
        'The work relates to Novik Nexus research in computer vision applied to clinical and aesthetic questions. Dermik is not one of the company’s currently usable products. It is not a module of Novik, PerioVox or Chromic, and it does not share an open clinical workflow with them.',
        'Dermik is at the research stage. It does not yet offer a measurement tool for clinical use, or an application for patients or professionals. No official logo has been published either: on this website the project is identified by name. Novik Nexus welcomes proposals for scientific and technical collaboration at info@noviknexus.com.',
        'Until the research produces a checkable method, this profile only describes the question, the measurements of interest and the status of the project. Any future clinical use would require validation; today Dermik must not be used to assess treatments or to make decisions about a patient. The work is part of Novik Nexus research from Alcantarilla, Murcia, and remains separate from the company’s currently available software.'
      ],
      questions: [
        ['What is Dermik investigating in aesthetic medicine?',
         'The team is studying whether 3D captures from a smartphone could help compare the same area of the face at two points in time. The focus is on facial volume, the depth of folds and changes in contour.'],
        ['Why study the face in three dimensions?',
         'Two photographs taken from different angles can make a profile look different even when the face has not changed. One research question is how to compare the geometry of the two captures while accounting for the position of the face.'],
        ['How does Dermik relate to the other Novik Nexus projects?',
         'Dermik belongs to Novik Nexus research in computer vision. Like Implantik, it is not a clinical product: both explore whether images can yield reviewable measurements or matches. Dermik focuses on facial volume and contour, not on implant identification.'],
        ['Can clinicians use Dermik to assess treatments?',
         'Dermik is at the research stage. It does not yet offer a measurement tool for clinical use. Novik Nexus welcomes proposals for scientific and technical collaboration.']
      ]
    }
  }
}
