import { readdirSync, readFileSync } from 'node:fs'
import { icon } from './icons.js'
import { layout, number, overline, button } from './layout.js'

export const posts = readdirSync('src/articulos')
  .filter((f) => f.endsWith('.md'))
  .sort()
  .map((file, i) => {
    const raw = readFileSync('src/articulos/' + file, 'utf8').trim()
    const [start, ...chunks] = raw.split('\n## ')
    const [heading, category, ...body] = start.split('\n')
    const [summary, ...opening] = body.join('\n').trim().split('\n\n')
    const slug = file.slice(3, -3)
    const sections = chunks.map((chunk, index) => {
      const [title, ...lines] = chunk.trim().split('\n')
      return { title, blocks: lines.join('\n').trim().split('\n\n'), id: 'parte-' + (index + 1) }
    })
    return {
      title: heading.slice(2),
      category,
      summary,
      opening,
      sections,
      href: '/blog/' + slug + '/',
      cover: '/arte/' + number(i) + '.svg',
      time: Math.ceil(raw.split(/\s+/).length / 195),
    }
  })

function blocks(paragraphs) {
  return paragraphs
    .map((text) => {
      if (text.startsWith('- '))
        return `<ul>${text
          .split('\n')
          .map((item) => `<li>${item.slice(2)}</li>`)
          .join('')}</ul>`
      if (text.startsWith('“')) return `<blockquote>${text}</blockquote>`
      return `<p>${text}</p>`
    })
    .join('')
}
function meta(post) {
  return `<div class="meta"><span>${post.category}</span><span>${icon('clock', 15)}${post.time} min de lectura</span></div>`
}
export function cards(articles) {
  return `<div class="posts">${articles
    .map(
      (post) => `<a href="${post.href}" class="post" data-category="${post.category}">
    <img src="${post.cover}" width="800" height="510" loading="lazy" alt="">
    <div>${meta(post)}<h3>${post.title}</h3><p>${post.summary}</p>
    <span class="read">Leer artículo ${icon('upRight', 18)}</span></div>
  </a>`,
    )
    .join('')}</div>`
}
export function blog() {
  return layout(
    '/blog/',
    'Blog',
    'Guías prácticas y ejemplos de inteligencia artificial para equipos, líderes y empresas.',
    `
  <div class="wrap blog section">
    ${overline('Blog')}
    <div class="split-title"><h1>Desde el <em>laboratorio.</em></h1>
      <label class="search">${icon('search', 21)}<input type="search" id="search" placeholder="Buscar artículos" aria-label="Buscar artículos" maxlength="100"></label>
    </div>
    <div class="filters">
      <div class="filter-buttons" role="group" aria-label="Categorías">${['Todos', ...new Set(posts.map((p) => p.category))].map((cat, i) => `<button aria-pressed="${!i}" data-filter="${i ? cat : ''}">${cat}</button>`).join('')}</div>
      <span id="result-count" role="status">${posts.length} artículos</span>
    </div>
    ${cards(posts)}
    <div class="empty" hidden><h2>No encontramos artículos.</h2><p>Pruebe con otra palabra o quite los filtros.</p><button class="btn text-link">Ver todos los artículos ${icon('right')}</button></div>
  </div>`,
  )
}

export function article(post) {
  const related = posts.filter((p) => p.category === post.category && p !== post)
  related.push(posts.find((p) => p.category !== post.category))
  return layout(
    '/blog/',
    post.title,
    post.summary,
    `
  <div class="progress" aria-hidden="true"></div>
  <article class="wrap article">
    <a href="/blog/" class="back">${icon('back', 17)} Volver al blog</a>
    <div class="article-head">
      <div>${meta(post)}<h1>${post.title}</h1>
        <p class="lead">${post.summary}</p>
        <span class="byline">Por el equipo de WebIA Cyber</span>
      </div>
      <img src="${post.cover}" width="800" height="510" alt="">
    </div>
    <div class="reading">
      <aside>
        ${overline('En este artículo')}
        <nav aria-label="En este artículo">${post.sections.map((s) => `<a href="#${s.id}">${s.title}</a>`).join('')}</nav>
        <button id="copy-link" class="btn text-link">${icon('copy', 17)}<span role="status">Copiar enlace</span></button>
        <input readonly aria-label="Enlace del artículo" id="copy-url" hidden>
      </aside>
      <div class="prose">
        ${blocks(post.opening)}
        ${post.sections.map(({ title, blocks: body, id }) => `<h2 id="${id}">${title}</h2>${blocks(body)}`).join('')}
        ${button('Volver al blog', '/blog/', 'text-link', 'back')}
      </div>
    </div>
  </article>
  <section class="wrap section related">
    ${overline('Del blog')}<div class="split-title"><h2>Para seguir leyendo.</h2></div>
    ${cards(related)}
  </section>`,
  )
}
