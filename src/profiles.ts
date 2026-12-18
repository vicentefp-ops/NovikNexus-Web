import type {Language} from './content'

export type Profile = {
  topic: string
  summary: string
  questions: [string, string][]
}

export const profiles: Record<Language, Record<string, Profile>> = {
  es: {
    novik: {
      topic: 'Revisión de la medicación en odontología',
      summary: 'Novik es el asistente de IA de Novik Nexus que ayuda al odontólogo a revisar la medicación y los antecedentes médicos antes de planificar un tratamiento.',
      questions: [
        ['¿Qué aporta el tratamiento previsto a la revisión?',
         'Una lista de medicamentos solo cuenta parte de la historia. Novik permite al odontólogo plantear qué procedimiento está valorando y revisar, en ese contexto, los antecedentes y los fármacos que toma el paciente.'],
        ['¿Cómo se comprueba la información?',
         'El profesional puede consultar las referencias científicas que acompañan al análisis y contrastarlas con el caso. La decisión clínica corresponde al odontólogo. Para explorar la beta abierta, utiliza un caso ficticio sin datos personales.'],
        ['¿Qué diferencia hay entre Novik y Novik Nexus?',
         'Novik es el asistente dental. Novik Nexus es la empresa española que lo desarrolla. Los reconocimientos de 2025 que se recogen aquí corresponden a Novik.']
      ]
    },
    periovox: {
      topic: 'Periodontograma por voz',
      summary: 'PerioVox es el software de Novik Nexus que permite dictar las medidas de la exploración periodontal y revisarlas en un periodontograma digital.',
      questions: [
        ['¿Cómo se registra una exploración con la voz?',
         'El profesional dicta cada medida mientras realiza la exploración. PerioVox la incorpora al periodontograma en tiempo real. Así puede seguir trabajando con las manos libres y comprobar en pantalla dónde se ha anotado cada valor.'],
        ['¿Qué ocurre si hay que corregir una medida?',
         'El profesional puede revisar y corregir los valores registrados. En una visita posterior puede comparar los periodontogramas para ver qué medidas han cambiado respecto a la exploración anterior.'],
        ['¿Cómo se calcula el alcance internacional de Novik Nexus?',
         'El mapa cuenta una vez cada país declarado en los registros de PerioVox, incluidas las altas pendientes de confirmar por correo. La cifra refleja países de registro. No mide la actividad de las clínicas ni el uso de los demás proyectos.']
      ]
    },
    chromic: {
      topic: 'Seguimiento del blanqueamiento dental',
      summary: 'Chromic es el proyecto de Novik Nexus que combina fotografía guiada y registro de sensibilidad para seguir la evolución del blanqueamiento dental.',
      questions: [
        ['¿Qué se puede ver entre la primera y la última fotografía?',
         'Chromic permite observar la secuencia de fotografías a lo largo del tratamiento. El análisis de imagen estima cómo cambia la blancura dental entre las distintas tomas.'],
        ['¿Para qué sirve registrar la sensibilidad?',
         'La fotografía recoge el aspecto de los dientes. El registro de sensibilidad recoge lo que percibe la persona. Consultar ambos datos en el mismo periodo ayuda a preparar las preguntas para la siguiente revisión.'],
        ['¿Qué puedo explorar en la demostración?',
         'La demostración interactiva presenta el seguimiento fotográfico y la evolución de los registros. Para conocer el proyecto basta con explorar el ejemplo de la demo.']
      ]
    },
    implantik: {
      topic: 'Identificación de implantes dentales con IA',
      summary: 'Implantik es un proyecto en desarrollo de Novik Nexus que investiga cómo identificar posibles modelos de implante dental a partir de imágenes.',
      questions: [
        ['¿Qué problema quiere resolver Implantik?',
         'Cuando falta la documentación de un implante, el odontólogo puede conocer su aspecto radiográfico y aun así desconocer el modelo. El objetivo es acotar qué diseños merecen una revisión más detallada.'],
        ['¿Qué pistas se quieren comparar?',
         'El equipo estudia cómo combinar la forma visible en una radiografía con las características de la conexión del implante. Dos diseños pueden tener una silueta parecida y diferir en la conexión. Esa distinción orienta el desarrollo del proyecto.'],
        ['¿Puede utilizarse ya para identificar un implante?',
         'Implantik sigue en desarrollo y todavía no está disponible para uso clínico. El resultado que se persigue es una lista de posibles coincidencias que el profesional pueda contrastar con la documentación del fabricante.']
      ]
    },
    dermik: {
      topic: 'Investigación en análisis facial 3D con móvil',
      summary: 'Dermik es el proyecto de investigación de Novik Nexus que estudia cómo medir cambios del contorno y del volumen facial con un teléfono móvil.',
      questions: [
        ['¿Qué investiga Dermik en medicina estética?',
         'El equipo estudia si una captura tridimensional con el móvil permitiría comparar la misma zona del rostro en dos momentos distintos. Interesan especialmente los cambios de volumen, la profundidad de los surcos y el contorno facial.'],
        ['¿Por qué estudiar el rostro en tres dimensiones?',
         'En dos fotografías tomadas desde ángulos distintos, el perfil puede parecer diferente aunque el rostro no haya cambiado. Una de las preguntas de Dermik es cómo comparar la geometría de ambas capturas teniendo en cuenta la posición del rostro.'],
        ['¿Está disponible para valorar tratamientos?',
         'Dermik está en fase de investigación. Aún no ofrece una herramienta de medición para uso clínico. El equipo de Novik Nexus atiende propuestas de colaboración científica y tecnológica.']
      ]
    }
  },
  en: {
    novik: {
      topic: 'Medication review in dentistry',
      summary: 'Novik is an AI assistant from Novik Nexus that helps dentists review medication and medical history when planning dental treatment.',
      questions: [
        ['Why include the planned procedure in a medication review?',
         'A medication list tells only part of the story. With Novik, dentists can describe the procedure they are considering and review the patient’s medical history and current medication in that context.'],
        ['How can dentists check the information?',
         'Dentists can read the scientific references supplied with the analysis and assess how they apply to the case. They retain responsibility for clinical decisions. To explore the open beta, use a fictional case without personal data.'],
        ['How are Novik and Novik Nexus related?',
         'Novik is the dental assistant. Novik Nexus is the Spanish company that develops it. The 2025 award and finalist listing below both recognise Novik.']
      ]
    },
    periovox: {
      topic: 'Voice periodontal charting',
      summary: 'PerioVox is periodontal charting software from Novik Nexus. Dental professionals can dictate measurements and review them on a digital chart.',
      questions: [
        ['How does voice charting work during an examination?',
         'As the clinician dictates each measurement, PerioVox enters it on the periodontal chart in real time. Clinicians can keep their hands free for the examination and check where each value appears on screen.'],
        ['What if a measurement needs correcting?',
         'The clinician can review and correct the recorded values. At the next visit, comparing the two charts shows which measurements have changed since the previous examination.'],
        ['How does Novik Nexus measure its international reach?',
         'The map counts each country declared in PerioVox registrations once, including registrations awaiting email confirmation. It measures geographic reach at registration. It does not measure active practices or usage of other projects.']
      ]
    },
    chromic: {
      topic: 'Tracking teeth whitening over time',
      summary: 'Chromic is a Novik Nexus project that combines guided photography and sensitivity records to track teeth whitening over time.',
      questions: [
        ['What happens between the first and last photographs?',
         'Chromic shows a sequence of photographs taken throughout treatment. Image analysis estimates how tooth whiteness changes from one photograph to the next.'],
        ['Why record sensitivity alongside photographs?',
         'Photographs capture how the teeth look. Sensitivity records capture how they feel. Reviewing both over the same period can help patients and dentists prepare questions for the next appointment.'],
        ['What can I explore in the demo?',
         'The interactive demo shows how photographs and records change over time. You can explore the project using the example provided in the demo.']
      ]
    },
    implantik: {
      topic: 'AI for dental implant identification',
      summary: 'Implantik is a project in development at Novik Nexus exploring how to identify possible dental implant models from images.',
      questions: [
        ['What problem is Implantik trying to solve?',
         'When implant records are missing, a dentist may have an X-ray but still be unsure which model it shows. The aim is to narrow down the designs that warrant a closer look.'],
        ['Which features is the team studying?',
         'The team is investigating how to combine the shape visible on an X-ray with the features of the implant connection. Two designs may have similar outlines but different connections. That distinction informs the work on Implantik.'],
        ['Can I use Implantik to identify an implant today?',
         'Implantik is in development and is not yet available for clinical use. The intended output is a shortlist of possible matches that a clinician can check against the manufacturer’s documentation.']
      ]
    },
    dermik: {
      topic: 'Research into 3D facial analysis on smartphones',
      summary: 'Dermik is a Novik Nexus research project exploring how to measure changes in facial contours and volume with a smartphone.',
      questions: [
        ['What is Dermik investigating in aesthetic medicine?',
         'The team is studying whether 3D captures from a smartphone could help compare the same area of the face at two points in time. The focus is on facial volume, the depth of folds and changes in contour.'],
        ['Why study the face in three dimensions?',
         'Two photographs taken from different angles can make a profile look different even when the face has not changed. One research question is how to compare the geometry of the two captures while accounting for the position of the face.'],
        ['Can clinicians use Dermik to assess treatments?',
         'Dermik is at the research stage. It does not yet offer a measurement tool for clinical use. Novik Nexus welcomes proposals for scientific and technical collaboration.']
      ]
    }
  }
}
