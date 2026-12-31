const select = (selector) => document.querySelector(selector)
const all = (selector) => [...document.querySelectorAll(selector)]
const menu = select('.menu')
function showMenu(show) {
  menu.setAttribute('aria-expanded', String(show))
  menu.setAttribute('aria-label', show ? 'Cerrar menú' : 'Abrir menú')
  select('.navbar').classList.toggle('open', show)
}
menu.addEventListener('click', () => {
  const opening = menu.getAttribute('aria-expanded') !== 'true'
  showMenu(opening)
  if (opening) select('#navigation a').focus({ preventScroll: true })
})
document.addEventListener('click', (e) => {
  if (!menu.contains(e.target)) showMenu(false)
})
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    showMenu(false)
    menu.focus()
  }
})
document.addEventListener('focusin', (e) => {
  if (!e.target.closest('.navbar')) showMenu(false)
})
matchMedia('(max-width: 900px)').addEventListener('change', () => showMenu(false))

const cases = all('.switcher button')
cases.forEach((btn) =>
  btn.addEventListener('click', () => {
    cases.forEach((b) => {
      b.setAttribute('aria-pressed', String(b === btn))
      document.getElementById(b.getAttribute('aria-controls')).hidden = b !== btn
    })
  }),
)

const search = select('#search')
if (search) {
  const filters = all('[data-filter]')
  const cards = all('.post')
  const clean = (text) => text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().trim()
  const index = cards.map((c) =>
    clean(
      c.querySelector('h3').textContent +
        ' ' +
        c.querySelector('p').textContent +
        ' ' +
        c.dataset.category,
    ),
  )
  const current = new URL(location.href)
  const query = current.searchParams
  search.value = query.get('q') || ''
  let category = filters.find((f) => f.dataset.filter === query.get('tema'))?.dataset.filter || ''
  function filter() {
    const term = clean(search.value)
    let count = 0
    filters.forEach((f) => f.setAttribute('aria-pressed', String(f.dataset.filter === category)))
    cards.forEach((card, i) => {
      card.hidden = Boolean((category && category !== card.dataset.category) || !index[i].includes(term))
      if (!card.hidden) count++
    })
    select('#result-count').textContent = count + (count === 1 ? ' artículo' : ' artículos')
    select('.empty').hidden = count !== 0
    for (const [key, value] of [
      ['q', search.value.trim()],
      ['tema', category],
    ]) {
      if (value) query.set(key, value)
      else query.delete(key)
    }
    history.replaceState(null, '', current)
  }
  filters.forEach((f) =>
    f.addEventListener('click', () => {
      category = f.dataset.filter
      filter()
    }),
  )
  search.addEventListener('input', filter)
  select('.empty button').addEventListener('click', () => {
    search.value = ''
    category = ''
    filter()
    search.focus()
  })
  filter()
}

const copy = select('#copy-link')
if (copy) {
  const progress = select('.progress')
  const article = select('article')
  function update() {
    const max = article.offsetTop + article.offsetHeight - innerHeight
    const progressValue = Math.min(1, scrollY / Math.max(1, max))
    progress.style.transform = 'scaleX(' + progressValue + ')'
  }
  window.addEventListener('scroll', update, { passive: true })
  window.addEventListener('resize', update)
  update()
  copy.addEventListener('click', async () => {
    const url = location.origin + location.pathname
    try {
      await navigator.clipboard.writeText(url)
      copy.querySelector('span').textContent = 'Enlace copiado'
      setTimeout(() => (copy.querySelector('span').textContent = 'Copiar enlace'), 2500)
    } catch {
      const input = select('#copy-url')
      input.hidden = false
      input.value = url
      input.select()
    }
  })
}

const form = select('#contact')
if (form) {
  const interest = new URLSearchParams(location.search).get('interes')
  if (all('#interest option').some((o) => o.value === interest)) select('#interest').value = interest
  const statusBox = select('.success')
  const error = select('.error')
  const submit = form.querySelector('button')
  form.addEventListener('submit', async (e) => {
    e.preventDefault()
    if (submit.disabled) return
    error.textContent = ''
    submit.disabled = true
    submit.setAttribute('aria-busy', 'true')
    submit.firstChild.textContent = 'Enviando… '
    try {
      const response = await fetch(form.action, {
        method: 'POST',
        body: new URLSearchParams(new FormData(form)),
        headers: { Accept: 'application/json' },
        signal: AbortSignal.timeout(20000),
      })
      const result = await response.json()
      if (response.status !== 201) {
        error.textContent = result.message || 'No se pudo guardar la consulta. Inténtelo de nuevo.'
        return
      }
      form.reset()
      form.hidden = true
      statusBox.hidden = false
      statusBox.focus()
    } catch {
      error.textContent = 'No pudimos confirmar la recepción. Revise su conexión e inténtelo de nuevo.'
    } finally {
      submit.disabled = false
      submit.removeAttribute('aria-busy')
      submit.firstChild.textContent = 'Enviar consulta '
    }
  })
  statusBox.querySelector('button').addEventListener('click', () => {
    statusBox.hidden = true
    form.hidden = false
    select('#name').focus()
  })
}
