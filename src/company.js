import { layout, overline, intro, button, number } from './layout.js'
import { services } from './services.js'
import { icon } from './icons.js'

const questions = [
  [
    '¿Por dónde empezar si aún no usamos IA?',
    'Elija un proceso que pueda observar de principio a fin. Revisamos con su equipo qué tareas consumen más tiempo, qué datos existen y dónde conviene hacer una primera prueba.',
  ],
  [
    '¿Podemos conservar nuestras herramientas actuales?',
    'Revisamos cómo intercambian datos sus aplicaciones, qué permisos admiten y cuánto cuesta conectarlas. Si un sistema no permite una integración directa, evaluamos alternativas como una importación supervisada.',
  ],
  [
    '¿Cómo se define el costo del proyecto?',
    'Depende del alcance, el estado de los datos, las integraciones y el nivel de soporte. Definimos los entregables y separamos el costo de implementación de los gastos recurrentes de infraestructura y uso.',
  ],
  [
    '¿La formación se puede contratar por separado?',
    'Sí. Podemos diseñar un taller específico por área o un programa transversal para la empresa. Acordamos los objetivos, los perfiles y los ejercicios antes de iniciar.',
  ],
  [
    '¿Cómo manejan la información sensible?',
    'Identificamos qué datos son necesarios y quién debe acceder a ellos. Siempre que sea posible, comenzamos el piloto con información ficticia o anonimizada. Antes de utilizar datos reales, acordamos los permisos y la conservación de los registros.',
  ],
]

export function solutions() {
  return layout(
    '/soluciones/',
    'Soluciones de IA para empresas',
    'Explore los servicios de consultoría, automatización, implementación de IA y formación para su equipo.',
    `
    <div class="wrap">
      <section class="page-head">
        ${intro('Soluciones', 'Inteligencia artificial', 'a su medida.', 'Podemos acompañarle desde la primera decisión hasta la puesta en marcha, o trabajar en una etapa específica de su proyecto.')}
        <nav class="jump" aria-label="Ir a un servicio">${services.map((s) => `<a href="#${s.id}">${icon(s.icon, 26, 1.45)}${s.name}${icon('down', 18)}</a>`).join('')}</nav>
      </section>
      ${services
        .map(
          (s, i) => `<section class="offering" id="${s.id}">
        <div>${overline(number(i) + ' / ' + s.name)}<h2>${s.title}</h2>
          <p>${s.detail}</p>
          <ul class="checklist">${s.steps.map((step) => `<li>${icon('check')}${step}</li>`).join('')}</ul>
          ${button('Consultar sobre ' + (i === 0 ? 'consultoría' : s.name.toLowerCase()), '/contacto/?interes=' + s.id, 'text-link')}
        </div>
        <div class="case">
          ${icon(s.icon, 64, 1.2)}
          <h3>Ejemplo de aplicación</h3><p>${s.example}</p>
        </div>
      </section>`,
        )
        .join('')}
      <section class="faq section"><div>${overline('Antes de empezar')}<h2>Preguntas frecuentes.</h2></div>
        <div>${questions.map(([q, a]) => `<details><summary>${q}${icon('plus', 22)}</summary><p>${a}</p></details>`).join('')}</div>
      </section>
    </div>`,
  )
}

const method = [
  [
    'Entender el proceso',
    'Observamos cómo trabaja su equipo y dónde se atasca el flujo. Elegimos una medida de referencia, como el tiempo por solicitud o la cantidad de correcciones.',
  ],
  [
    'Probar a pequeña escala',
    'Construimos una primera versión con un alcance acotado. Comparamos los resultados con el proceso actual y revisamos juntos los errores.',
  ],
  [
    'Integrar y formar',
    'Conectamos la solución a sus sistemas, definimos permisos y practicamos con las personas que van a utilizarla. Documentamos cómo actuar en casos excepcionales.',
  ],
  [
    'Medir y ajustar',
    'Revisamos la calidad, el costo y la adopción. Usamos esa evidencia para decidir qué ajustar, qué ampliar y qué conviene seguir haciendo de forma manual.',
  ],
]
export function about() {
  return layout(
    '/sobre-nosotros/',
    'Sobre nosotros',
    'Conozca el laboratorio de WebIA Cyber y nuestro método para diseñar, probar y llevar la inteligencia artificial a su empresa.',
    `
    <div class="wrap">
      <section class="about-intro section">
        <div>
          ${intro('Sobre nosotros', 'Somos', 'WebIA Cyber.', 'Un laboratorio de inteligencia artificial para empresas. Trabajamos junto a los equipos que conocen el negocio para resolver problemas concretos de su operación.')}
          ${button('Cómo trabajamos', '#metodo', 'text-link', 'down')}
        </div>
        <img alt="" width="800" height="510" src="/arte/laboratorio.svg">
      </section>
      <section class="values section">
        <div>${overline('Nuestra forma de pensar')}<h2>El conocimiento se queda en su equipo.</h2></div>
        <div><p>Una solución tiene más posibilidades de funcionar cuando las personas que la van a usar participan en su diseño. Por eso reunimos en la misma mesa a quienes dirigen el negocio, a quienes conocen los sistemas y a quienes realizan la tarea cada día.</p>
        <p>En cada proyecto explicamos qué hace la herramienta, cuáles son sus límites y cómo comprobar el resultado. Al entregar la solución dejamos guías, criterios de evaluación y un equipo preparado para tomar decisiones.</p></div>
      </section>
    </div>
    <section class="method section" id="metodo"><div class="wrap">
      ${overline('Cómo trabajamos')}<h2>Del primer diagnóstico al uso diario.</h2>
      <ol>${method.map(([title, description], i) => `<li><span>${number(i)}</span><h3>${title}</h3><p>${description}</p></li>`).join('')}</ol>
      ${button('Explorar soluciones', '/soluciones/', 'text-link', 'right')}
    </div></section>`,
  )
}

export function notice(code, title, copy, action, url) {
  return layout(
    '',
    title,
    copy,
    `<div class="wrap section status-page">${overline(code)}<h1>${title}</h1><p class="lead">${copy}</p>${button(action, url)}</div>`,
    false,
  )
}
