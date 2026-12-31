import { icon } from './icons.js'

const repeat = (n, render) => Array.from({ length: n }, (_, i) => render(i)).join('')
const box = (x, y, w, h, c = 10) =>
  `M${x + c} ${y}h${w - 2 * c}l${c} ${c}v${h - 2 * c}l-${c} ${c}h-${w - 2 * c}l-${c}-${c}v-${h - 2 * c}z`
const mini = (type, x, y, size = 21) =>
  `<g transform="translate(${x} ${y})">${icon(type, size, 1.5)}</g>`
const node = (x, y, type, name) => `<g transform="translate(${x} ${y})">
  <path d="${box(0, 0, 199, 86, 12)}" fill="url(#module)" stroke="url(#rim)" stroke-width="1.4"/>
  <path d="M12 1H115" stroke="#b5f4ff" stroke-width="1.5"/>
  ${mini(type, 20, 21, 44)}
  <text x="77" y="51" font-size="20" font-weight="600" fill="#f1fbff" letter-spacing="0.5">${name}</text>
</g>`

const chip = `<g transform="translate(380 236) scale(.95)">
  <rect x="-88" y="-88" width="176" height="176" fill="#28bcff" opacity=".55" filter="url(#glowLarge)"/>
  ${repeat(
    4,
    (i) => `<g transform="rotate(${90 * i})">
    ${repeat(15, (j) => `<rect x="${j * 8 - 58.3}" y="-110" width="4.6" height="30" rx="1" fill="url(#pin)"/><path d="M${j * 8 - 56} -110v-12" stroke="#479cd2" opacity=".4"/>`)}
    <path d="M-65 -90H65l23 23" stroke="#c1f6ff" stroke-width="3" fill="none"/>
  </g>`,
  )}
  <path d="${box(-88, -88, 176, 176, 21)}" fill="url(#metal)" stroke="#8fe5ff" stroke-width="1.7"/>
  <path d="${box(-83, -83, 166, 166, 18)}" fill="#021124" stroke="#071623" stroke-width="2"/>
  <path d="${box(-79, -79, 158, 158, 16)}" fill="url(#bevel)" stroke="url(#rim)" stroke-width="2"/>
  <path d="${box(-69, -69, 138, 138, 13)}" fill="#03274d" stroke="#235a83" stroke-width="3"/>
  <path d="${box(-65, -65, 130, 130, 11)}" fill="#19beff" filter="url(#glow)"/>
  <path d="${box(-62, -62, 124, 124, 11)}" fill="url(#ice)" stroke="#abf7ff" stroke-width="1.7"/>
  <path d="${box(-57, -57, 114, 114, 9)}" fill="url(#lines)" stroke="#d4fbff" stroke-opacity=".6"/>
  ${repeat(4, (i) => `<g transform="rotate(${i * 90})"><circle fill="#0a3451" stroke="#9de4ff" cx="67" cy="67" r="2.4"/><path d="M-45 -63H45" stroke="#ebfdff" stroke-width="1.6"/></g>`)}
  <text x="0" y="24" font-size="68" text-anchor="middle" font-family="Montserrat, sans-serif" font-weight="790" fill="#031329">IA</text>
</g>`

export const diagram = `<div class="diagram">
<svg viewBox="0 0 760 472" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Arquitectura de una solución. La inteligencia artificial conecta los datos, procesos, equipos y sistemas de su empresa.">
<defs>
  <pattern id="dots" width="22" height="22" patternUnits="userSpaceOnUse"><circle cx="6" cy="6" r="1" fill="#3887ad" opacity=".65"/></pattern>
  <pattern id="lines" width="4" height="4" patternUnits="userSpaceOnUse"><path d="M0 1h4" stroke="#ecfaff" stroke-width=".6" opacity=".38"/></pattern>
  <linearGradient id="panel" x2=".4" y2="1"><stop stop-color="#071d30"/><stop offset=".58" stop-color="#03111f"/><stop offset="1" stop-color="#021829"/></linearGradient>
  <linearGradient id="module" x2="1" y2=".8"><stop stop-color="#103a57"/><stop offset=".45" stop-color="#081c31"/><stop offset="1" stop-color="#061422"/></linearGradient>
  <linearGradient id="rim" x1=".25" x2=".65" y2="1"><stop stop-color="#9be8ff"/><stop offset=".48" stop-color="#58c5fc"/><stop offset="1" stop-color="#237dac"/></linearGradient>
  <linearGradient id="metal" x2=".6" y2="1"><stop stop-color="#c0ebff"/><stop offset=".25" stop-color="#4399c8"/><stop offset=".48" stop-color="#053c70"/><stop offset=".81" stop-color="#31a7e2"/><stop offset="1" stop-color="#061c31"/></linearGradient>
  <linearGradient id="bevel" x2=".95" y2=".72"><stop stop-color="#578bac"/><stop offset=".28" stop-color="#123652"/><stop offset=".61" stop-color="#05609c"/><stop offset="1" stop-color="#00152b"/></linearGradient>
  <linearGradient id="pin" x2="0" y2="1"><stop stop-color="#0c3753"/><stop offset=".22" stop-color="#4d86a4"/><stop offset=".42" stop-color="#bcf7ff"/><stop offset=".8" stop-color="#0d5488"/><stop offset="1" stop-color="#73cdfc"/></linearGradient>
  <radialGradient id="aura"><stop stop-color="#065f95" stop-opacity=".66"/><stop offset="1" stop-color="#042859" stop-opacity="0"/></radialGradient>
  <radialGradient id="ice"><stop stop-color="#b4f4ff"/><stop offset=".7" stop-color="#5ce5ff"/><stop offset="1" stop-color="#0eaeef"/></radialGradient>
  <filter id="glow" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation="5"/></filter>
  <filter id="glowLarge" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation="26"/></filter>
</defs>
<path d="${box(2, 2, 756, 468, 17)}" fill="url(#panel)" stroke="url(#rim)" stroke-width="1.3"/>
<path d="${box(9, 10, 742, 451, 13)}" fill="#010c16" stroke="#346684"/>
<path d="M10 52h740v366H10z" fill="url(#panel)"/>
<path d="M10 52h740v366H10z" fill="url(#dots)"/>
<ellipse cx="380" cy="236" rx="361" ry="213" fill="url(#aura)"/>
<g stroke="#44a1c7" fill="none">
  <path d="M10 52h740M10 418h740M11 52 52 11M11 460l41-42"/>
  <path d="M380 53V418M10 236H750" opacity=".36"/>
  <path d="M19 52 60 11h590M72 461H450" opacity=".25"/>
  ${[33, 727].map((x) => [80, 236, 389].map((y) => `<path d="M${x - 8} ${y}h16m-8 -8v16" stroke="#8ae5ff"/>`).join('')).join('')}
</g>
<g class="diagram-labels" fill="#d6efff">
  <text x="71" y="37" font-size="17" letter-spacing="1.35">ARQUITECTURA DE UNA SOLUCIÓN</text>
  ${mini('expand', 607, 20)}${mini('layers', 660, 20)}${mini('grid', 711, 20)}
  <path d="m57 447 15-16m-6 16 15-16m-6 16 15-16" stroke="currentColor" stroke-width="1.6"/>
  <text x="109" y="446" font-size="18" fill="#98e6ff" letter-spacing=".2">Conectamos la IA con su operación.</text>
</g>
<g fill="none" stroke-linejoin="round">
  ${[1, -1]
    .map((x) =>
      [1, -1]
        .map(
          (y) => `<g transform="translate(380 236) scale(${x} ${y})">
    <path d="M-149 -83h28q6 0 6 6v38q0 6 6 6h34" stroke="#008bff" stroke-width="11" filter="url(#glow)"/>
    <path d="M-149 -83h28q6 0 6 6v38q0 6 6 6h34" stroke="#57dcff" stroke-width="3"/>
    <path class="signal" d="M-149 -83h28q6 0 6 6v38q0 6 6 6h34" stroke="white" stroke-width="2" stroke-dasharray="12 114"/>
    <rect x="-153" y="-87" width="8" height="8" fill="#b8f9ff"/>
  </g>`,
        )
        .join(''),
    )
    .join('')}
</g>
${node(32, 110, 'data', 'DATOS')}
${node(529, 110, 'gear', 'PROCESOS')}
${node(32, 276, 'team', 'EQUIPOS')}
${node(529, 276, 'layers', 'SISTEMAS')}
${chip}
</svg></div>`
