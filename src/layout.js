import { icon, mark } from './icons.js'
import { services } from './services.js'

const nav = [
  ['/', 'Inicio'],
  ['/soluciones/', 'Soluciones'],
  ['/sobre-nosotros/', 'Sobre nosotros'],
  ['/blog/', 'Blog'],
]
const brand = `<a href="/" class="brand" aria-label="WebIA Cyber, inicio">${mark}WEBIA CYBER</a>`
export const overline = (label) => `<p class="overline">${label}</p>`
export const button = (label = 'Hablemos', url = '/contacto/', style = 'main-btn', arrow = 'upRight') =>
  `<a href="${url}" class="btn ${style}">${label}${icon(arrow)}</a>`
export const number = (i) => String(i + 1).padStart(2, '0')
export const intro = (tag, title, accent, copy) =>
  `<div class="intro">${overline(tag)}<h1>${title} <em>${accent}</em></h1><p class="lead">${copy}</p></div>`

function header(section) {
  return `<header class="topbar">
    <div class="wrap navbar">
      ${brand}
      <nav id="navigation" aria-label="Principal">
        ${nav.map(([url, label]) => `<a href="${url}" ${section === url ? 'aria-current="page"' : ''}>${label}</a>`).join('')}
      </nav>
      <a class="btn main-btn contact-link" href="/contacto/" ${section === '/contacto/' ? 'aria-current="page"' : ''}>Hablemos ${icon('upRight')}</a>
      <button class="menu" aria-label="Abrir menú" aria-expanded="false" aria-controls="navigation">${icon('menu', 26)}${icon('close', 26)}</button>
    </div>
  </header>`
}

const footer = `<footer><div class="wrap">
  <div class="footer-grid">
    <div>${brand}<p>Laboratorio de inteligencia artificial</p></div>
    <div><strong>WebIA Cyber</strong>${[...nav, ['/contacto/', 'Contacto']].map(([url, name]) => `<a href="${url}">${name}</a>`).join('')}</div>
    <div><strong>Soluciones</strong>${services.map((s) => `<a href="/soluciones/#${s.id}">${s.name}</a>`).join('')}</div>
    <a href="#arriba" class="to-top" aria-label="Volver arriba">${icon('up')}</a>
  </div>
  <div class="legal"><span>© ${new Date().getFullYear()} WebIA Cyber</span><a href="/privacidad/">Privacidad</a></div>
</div></footer>`

export const invitation = `<section class="invitation"><div class="wrap">
  <div>${overline('Hablemos de su proyecto')}<h2>¿Qué proceso le gustaría <em>mejorar?</em></h2></div>
  ${button('Iniciar conversación')}
</div></section>`

export function layout(section, title, description, content, showCta = true) {
  return `<!doctype html>
<html lang="es" id="arriba">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <meta name="theme-color" content="#02080f">
  <title>${title} · WebIA Cyber</title>
  <meta name="description" content="${description}">
  <meta property="og:title" content="${title} · WebIA Cyber">
  <meta property="og:description" content="${description}">
  <meta property="og:type" content="${section === '/blog/' && title !== 'Blog' ? 'article' : 'website'}">
  <link rel="icon" href="/marca.svg" type="image/svg+xml">
  <link rel="preload" href="/montserrat.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="preload" href="/dm-sans.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="/site.css">
  <script src="/site.js" defer></script>
</head>
<body>
  <a class="skip" href="#contenido">Saltar al contenido</a>
  ${header(section)}
  <main id="contenido">${content}${showCta ? invitation : ''}</main>
  ${footer}
</body>
</html>`
}
