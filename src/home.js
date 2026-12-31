import { layout, overline, button, number } from './layout.js'
import { services } from './services.js'
import { diagram } from './diagram.js'
import { icon } from './icons.js'

const examples = [
  [
    'Finanzas',
    'Facturas listas para revisión',
    'El equipo de cuentas por pagar recibe facturas en distintos formatos. La automatización prepara los datos y señala los importes que merecen una segunda mirada.',
    ['Recibir la factura', 'Extraer datos', 'Cotejar con la orden', 'Revisar diferencias'],
    'automatizacion',
  ],
  [
    'Ventas',
    'De la reunión al seguimiento',
    'Un asistente transforma las notas comerciales en acuerdos y tareas. El ejecutivo confirma los plazos antes de registrar la oportunidad en el CRM.',
    ['Leer las notas', 'Identificar acuerdos', 'Validar con ventas', 'Actualizar el CRM'],
    'implementacion',
  ],
  [
    'Atención al cliente',
    'Respuestas con fuentes verificables',
    'El equipo recibe una consulta y una sugerencia de respuesta respaldada por su documentación. Si faltan datos, la solicitud pasa a un especialista.',
    ['Analizar la consulta', 'Buscar en manuales', 'Preparar respuesta', 'Revisar y enviar'],
    'implementacion',
  ],
]

function useCases() {
  return `<section class="applications section"><div class="wrap">
    ${overline('Aplicaciones')}
    <h2>La IA en el trabajo diario.</h2>
    <div class="switcher" role="group" aria-label="Ejemplo por departamento">
    ${examples.map(([name], i) => `<button aria-pressed="${i === 0}" aria-controls="example-${i}">${name}</button>`).join('')}
    </div>
    ${examples
      .map(
        (
          [, title, detail, steps, service],
          i,
        ) => `<div class="example" id="example-${i}" ${i ? 'hidden' : ''}>
      <div><h3>${title}</h3><p>${detail}</p>${button('Ver solución', '/soluciones/#' + service, 'text-link', 'right')}</div>
      <ol>${steps.map((step, k) => `<li><span>${number(k)}</span>${step}${icon(['data', 'layers', 'strategy', 'check'][k], 26, 1.45)}</li>`).join('')}</ol>
    </div>`,
      )
      .join('')}
  </div></section>`
}

export function home(readings) {
  return layout(
    '/',
    'Laboratorio de inteligencia artificial',
    'Consultoría en IA, automatización de procesos, implementación y formación para empresas. Diseñamos soluciones a medida con su equipo.',
    `
    <div class="wrap">
      <section class="hero">
        <div class="hero-text">
          ${overline('Laboratorio de inteligencia artificial')}
          <h1>Su empresa.<em>Potenciada<br>por IA.</em></h1>
          <p class="lead">Automatizamos procesos, implementamos inteligencia artificial y preparamos a su equipo para lo que sigue.</p>
          <div class="hero-actions">
            ${button('Exploremos su proyecto')}
            ${button('<span>Conozca las soluciones</span><span class="compact">Ver soluciones</span>', '#capacidades', 'text-link', 'down')}
          </div>
          <p class="note">Estrategia, tecnología y formación en un mismo equipo.</p>
        </div>
        ${diagram}
      </section>
      <section id="capacidades">
        ${overline('Capacidades')}
        <h2>Tecnología que transforma su operación.</h2>
        <div class="services-grid">
          ${services
            .map(
              (s, i) => `<a class="service" href="/soluciones/#${s.id}">
            <div class="service-id">${number(i)}${icon('upRight', 23, 1.9)}</div>
            ${icon(s.icon, 48, 1.45)}
            <h3>${s.name}</h3>
            <p>${s.summary}</p>
          </a>`,
            )
            .join('')}
        </div>
      </section>
    </div>
    ${useCases()}
    <section class="section wrap home-posts">
      ${overline('Blog')}
      <div class="split-title"><h2>Desde el laboratorio.</h2>${button('Ver todos los artículos', '/blog/', 'text-link', 'right')}</div>
      ${readings}
    </section>`,
  )
}
