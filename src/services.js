export const services = [
  {
    id: 'consultoria',
    name: 'Consultoría en IA',
    icon: 'strategy',
    summary:
      'Definimos la estrategia, los casos de uso y la hoja de ruta de IA según sus objetivos de negocio.',
    title: 'Decida dónde invertir primero.',
    detail:
      'Recorremos el proceso con quienes lo ejecutan y medimos cuánto tiempo, dinero y trabajo consume. Evaluamos qué información está disponible y qué riesgos tendría delegar cada paso.',
    steps: [
      'Mapa de procesos y puntos de fricción',
      'Casos de uso ordenados por valor, riesgo y esfuerzo',
      'Plan de piloto con objetivos, responsables y métricas',
    ],
    example:
      'Un equipo financiero quiere reducir el cierre de mes. Comparamos el tiempo que dedica a reunir comprobantes, conciliar saldos e investigar diferencias. Con esos datos se puede estimar qué mejora justifica un piloto.',
  },
  {
    id: 'automatizacion',
    name: 'Automatización',
    icon: 'gear',
    summary:
      'Diseñamos automatizaciones que reducen tareas repetitivas y liberan tiempo para su equipo.',
    title: 'Reduzca el trabajo repetitivo.',
    detail:
      'Conectamos las herramientas que ya utiliza para que la información pase de una etapa a otra sin volver a digitarla. Definimos reglas de validación y dejamos las excepciones en manos de una persona.',
    steps: [
      'Diseño del flujo y de sus reglas de aprobación',
      'Conexión de formularios, correo y sistemas internos',
      'Registro de actividad, avisos y control de excepciones',
    ],
    example:
      'Al llegar una orden de compra, el sistema extrae referencias y cantidades, busca duplicados y prepara el registro. Si un precio difiere de la cotización, envía ambos documentos al responsable para su revisión.',
  },
  {
    id: 'implementacion',
    name: 'Implementación',
    icon: 'layers',
    summary: 'Integramos soluciones de IA a medida con sus procesos, datos y sistemas actuales.',
    title: 'Lleve la IA al trabajo diario.',
    detail:
      'Desarrollamos asistentes internos, buscadores y herramientas de análisis que utilizan la información de su empresa. Probamos las respuestas con casos conocidos y ajustamos los permisos antes de ampliar el acceso.',
    steps: [
      'Prototipo funcional con datos autorizados',
      'Integración con las fuentes y los permisos de la empresa',
      'Pruebas, puesta en marcha y seguimiento de calidad',
    ],
    example:
      'Un equipo de soporte necesita consultar manuales de varias líneas de producto. El asistente busca la versión correcta, prepara una respuesta con enlaces a los párrafos relevantes e indica cuándo falta información.',
  },
  {
    id: 'formacion',
    name: 'Formación',
    icon: 'team',
    summary: 'Capacitamos a líderes y equipos para aplicar la IA con confianza y criterio de negocio.',
    title: 'Forme equipos con criterio propio.',
    detail:
      'Diseñamos talleres para direcciones, responsables de área y equipos operativos. Cada grupo practica con tareas de su puesto, aprende a evaluar resultados y documenta cómo utilizar las herramientas de forma responsable.',
    steps: [
      'Diagnóstico de habilidades y objetivos por perfil',
      'Talleres prácticos con ejercicios de su sector',
      'Guías de uso, evaluación y sesiones de seguimiento',
    ],
    example:
      'En un taller comercial, cada participante convierte notas de una reunión simulada en una propuesta. Luego verifica precios, plazos y compromisos contra el material original antes de compartir el borrador.',
  },
]
