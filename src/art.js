import { mark } from './icons.js'

// The covers share one set of materials. Each is a standalone vector scene.
const repeat = (n, render) => Array.from({ length: n }, (_, i) => render(i)).join('')
const at = (x, y, body, more = '') => `<g transform="translate(${x} ${y}) ${more}">${body}</g>`
const path = (d, fill = 'none', stroke = 'none', width = 2) =>
  `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${width}" stroke-linejoin="round"/>`
const halo = (d, width = 4) =>
  `<g filter="url(#blur)">${path(d, 'none', '#27beff', width * 2.4)}</g>${path(d, 'none', '#9aeaff', width)}`
const ring = (x, y, r, stroke = '#76daff', width = 2, fill = 'none') =>
  `<circle cx="${x}" cy="${y}" r="${r}" stroke="${stroke}" stroke-width="${width}" fill="${fill}"/>`
const lamp = (x, y, r = 7) =>
  `<g filter="url(#blur)">${ring(x, y, r * 2, 'none', 0, '#00bdff')}</g>${ring(x, y, r, '#d1fcff', 2, '#5cebff')}`
const rhombus = 'M0 -110 202 0 0 110 -202 0Z'
const plate = (y, scale = 1, lit = false) =>
  at(
    0,
    y,
    path('M-202 0v22L0 132l202-110V0Z', 'url(#side)', '#256b9d') +
      path(rhombus, 'url(#glass)', '#7bd8ff') +
      (lit ? halo('M-202 0 0 110 202 0', 4) : ''),
    `scale(${scale})`,
  )
const block = (x, y, h, s = 1) =>
  at(
    x,
    y,
    path(`M-53 0v-${h}l53 29v${h}Z`, 'url(#glass)', '#41aff2') +
      path(`M53 0v-${h}l-53 29v${h}Z`, 'url(#side)', '#41aff2') +
      at(0, -h, path('M-53 0 0 -29 53 0 0 29Z', 'url(#edge)', '#94ecff') + halo('M-53 0 0 29 53 0', 3)),
    `scale(${s})`,
  )
const sheet = (x, y) =>
  at(
    x,
    y,
    path('M-111 -134H65l46 46v222H-111Z', 'url(#glass)', '#87e9ff', 3) +
      path('M65 -134v46h46', 'url(#side)', '#87e9ff') +
      halo('M-79 -77h83', 8) +
      repeat(6, (i) => path(`M-79 ${-33 + i * 24}h${i % 3 === 2 ? 96 : 153}`, 'none', '#62b5eb', 5)),
  )
const person = (x, y, s = 1) =>
  at(
    x,
    y,
    ring(0, -30, 37, '#aff5ff', 3, 'url(#glass)') +
      path('M-64 70a64 59 0 0 1 128 0q-64 30-128 0', 'url(#glass)', '#81e9ff', 3) +
      halo('M-64 70a64 59 0 0 1 128 0', 3),
    `scale(${s})`,
  )
function radar() {
  return (
    at(
      0,
      29,
      repeat(6, (i) => ring(0, 0, 48 + i * 42, '#3991c4', 1.8)) +
        repeat(
          90,
          (i) =>
            `<path transform="rotate(${4 * i})" d="M0 -273v${i % 5 ? 8 : 19}" stroke="#76cdfa" stroke-width="2"/>`,
        ) +
        path('M0 0 214 -143A257 257 0 0 0 83 -243Z', 'url(#edge)') +
        halo('M-262 0H262M0 -260V260', 2) +
        lamp(-120, 98, 9) +
        lamp(85, 90, 9) +
        lamp(162, -108, 12),
      'scale(1 .56)',
    ) +
    halo('M0 29V-127', 3) +
    lamp(0, -127, 16) +
    ring(0, -127, 32) +
    lamp(0, 29, 6)
  )
}
const scene = [
  radar,
  () =>
    at(
      0,
      0,
      sheet(-60, 23) +
        sheet(0, 0) +
        sheet(60, -23) +
        ring(146, 75, 52, '#64d6ff', 3, '#022340') +
        halo('M119 74l19 19 36-37', 7),
      'skewY(-10)',
    ),
  () =>
    halo('M-178 64 0 -70 178 64 0 134Z', 3) +
    person(-178, 0, 0.82) +
    person(178, 0, 0.82) +
    person(0, -78, 1.24) +
    lamp(0, 134),
  () =>
    repeat(4, (i) => block(i * 108 - 162, 144 - i * 32, 62 + i * 43, 0.96)) +
    halo('M-226 15l151-94 82 16 185-113m-80-7 80 7-20 62', 5),
  () =>
    sheet(-75, -6) +
    at(
      62,
      4,
      halo('M63 63l99 99', 19) +
        ring(0, 0, 97, '#4597cc', 20, '#092848') +
        ring(0, 0, 104, '#97e8ff', 4) +
        halo('M-55 -18H58M-55 7h110M-55 32h60', 5),
    ),
  () =>
    at(
      0,
      0,
      repeat(6, (i) => path(`M-312 ${-115 + i * 46}H312`, 'none', '#2c628b', 2)) +
        repeat(6, (i) => lamp((i % 2 ? -1 : 1) * (217 + 13 * i), -115 + i * 46)) +
        path('M-170 -107h340v214h-340Z', 'url(#glass)', '#83dbff', 3) +
        halo('M-170 -107 0 24 170 -107', 5) +
        path('M-170 107 -43 -9M170 107 43 -9', 'none', '#6dbefa', 3),
      'skewY(-11)',
    ),
  () =>
    repeat(34, (i) => {
      const a = 1.9 * i
      return path(
        `M-430 ${i * 3 - 49}C-160 ${-305 + a} -160 ${320 - a * 2} 0 ${70 - a}S230 ${-244 + a * 6} 430 ${-88 + i * 4}`,
        'none',
        i % 4 ? '#429ee5' : '#bdebff',
        i % 4 ? 1.5 : 2.6,
      )
    }) +
    repeat(33, (i) => {
      const h = 19 + Math.cos(i * 0.79) ** 2 * (116 - Math.abs(i - 16) * 6)
      return halo(`M${18 * (i - 16)} -${h}v${h * 2}`, 5)
    }),
  () =>
    repeat(3, (i) =>
      at(
        0,
        70 - i * 88,
        path('M-151 0v56a151 54 0 0 0 302 0V0', 'url(#side)', '#74d9ff') +
          path('M-151 0a151 54 0 1 1 302 0a151 54 0 1 1-302 0', 'url(#glass)', '#66c7ff') +
          halo('M-151 3a151 54 0 0 0 302 0', 4) +
          lamp(88, 68, 4),
      ),
    ),
  () =>
    plate(88, 1.12, true) +
    at(
      0,
      -18,
      path(
        'M0-151Q52-105 130-100V-4Q130 93 0 160Q-130 93-130-4V-100Q-52-105 0-151Z',
        'url(#glass)',
        '#89e6ff',
        4,
      ) + halo('M-62 -9l41 40L61 -52', 12),
    ),
  () =>
    block(-121, 70, 97, 1.9) +
    block(116, 39, 98, 1.9) +
    halo('M-125 -108V-148L-10 -188 109 -158V-137') +
    lamp(-125, -108) +
    lamp(109, -137),
  () =>
    halo('M-246 0H0M-65 0V-113H196M-65 0V113H196') +
    [
      [0, 0],
      [-240, 0],
      [196, -113],
      [196, 113],
    ]
      .map(([x, y]) =>
        at(x, y, path('M0 -53 53 0 0 53 -53 0Z', 'url(#glass)', '#83efff', 3) + lamp(0, 0)),
      )
      .join(''),
  () =>
    repeat(5, (i) => block(-195 + i * 98, 123 - i * 26, 43 + i * 53, 0.84)) +
    lamp(197, -133, 12) +
    ring(197, -133, 32),
  () =>
    plate(66, 1.24, true) +
    plate(3, 1.24, true) +
    plate(-60, 1.24, true) +
    at(-149, -69, mark, 'matrix(2.55 -1.39 3.3 1.8 0 0)'),
]

export function artwork(i) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="510" viewBox="0 0 800 510">
  <defs>
    <radialGradient id="ambient"><stop stop-color="#0b5189"/><stop offset=".65" stop-color="#05213e"/><stop offset="1" stop-color="#031225"/></radialGradient>
    <linearGradient id="edge" x1="0" x2="1" y1=".1" y2=".8"><stop stop-color="#369ffa"/><stop offset=".45" stop-color="#bcffff"/><stop offset="1" stop-color="#43c7ff"/></linearGradient>
    <linearGradient id="glass" x1=".13" y1="0" x2=".7" y2="1"><stop stop-color="#378fc0"/><stop offset=".42" stop-color="#0c508b"/><stop offset="1" stop-color="#031c42"/></linearGradient>
    <linearGradient id="side"><stop stop-color="#044e95"/><stop offset=".22" stop-color="#168bd7"/><stop offset=".5" stop-color="#052250"/><stop offset=".92" stop-color="#020d2b"/><stop offset="1" stop-color="#07589a"/></linearGradient>
    <filter id="blur" x="-70%" y="-70%" width="240%" height="240%"><feGaussianBlur stdDeviation="9"/></filter>
    <pattern id="grid" width="80" height="44" patternUnits="userSpaceOnUse"><path d="M0 0 80 44M80 0 0 44" stroke="#3170a5" stroke-width="1" fill="none"/><circle r="2.5" fill="#67ddff" cx="40" cy="22"/></pattern>
  </defs>
  <rect width="800" height="510" fill="url(#ambient)"/>
  <rect width="800" height="510" fill="url(#grid)" opacity=".37"/>
  ${at(400, 255, scene[i]())}
  </svg>`
}
