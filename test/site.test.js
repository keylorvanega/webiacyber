import { before, after, test } from 'node:test'
import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import { once } from 'node:events'
import { mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { DatabaseSync } from 'node:sqlite'

const dir = mkdtempSync(join(tmpdir(), 'webia-test-'))
let server, root
before(async () => {
  server = spawn(process.execPath, ['server.js'], {
    env: { ...process.env, HOST: '127.0.0.1', PORT: '0', WEBIA_DATA: dir },
    stdio: ['ignore', 'pipe', 'inherit'],
  })
  const output = await Promise.race([
    once(server.stdout, 'data'),
    once(server, 'exit').then(([code]) => {
      throw Error('El servidor terminó con código ' + code)
    }),
  ])
  root = 'http://127.0.0.1:' + String(output[0]).trim().split(' ').pop()
})
after(async () => {
  if (server.exitCode === null) {
    const stopped = once(server, 'exit')
    server.kill()
    await stopped
  }
  rmSync(dir, { recursive: true, force: true })
})

test('La navegación lleva a las cinco páginas y a doce artículos completos, sin enlaces rotos', async () => {
  const toVisit = new Set(['/'])
  const htmlByPath = new Map()
  const anchors = []
  for (const path of toVisit) {
    const res = await fetch(root + path)
    assert.equal(res.status, 200, path)
    if (!res.headers.get('content-type').includes('text/html')) {
      await res.arrayBuffer()
      continue
    }
    const html = await res.text()
    htmlByPath.set(path, html)
    assert.equal(html.match(/<h1>/g)?.length, 1, path)
    for (const [, link] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
      const url = new URL(link, root + path)
      assert.equal(url.origin, root)
      toVisit.add(url.pathname)
      if (url.hash) anchors.push([url.pathname, url.hash.slice(1)])
    }
  }
  for (const [path, id] of anchors)
    assert.ok(htmlByPath.get(path).includes('id="' + id + '"'), path + '#' + id)
  for (const path of ['/', '/soluciones/', '/sobre-nosotros/', '/contacto/', '/blog/'])
    assert.ok(htmlByPath.has(path))
  const articles = [...htmlByPath].filter(([path]) => /^\/blog\/[^/]+\/$/.test(path))
  assert.equal(articles.length, 12)
  for (const [path, html] of articles) {
    assert.match(html, /<article /)
    assert.ok(htmlByPath.get('/blog/').includes('href="' + path + '"'))
    assert.ok(html.includes('id="parte-4"'))
  }
  assert.equal((await fetch(root + '/sin-pagina')).status, 404)
})

const fields = {
  name: 'Persona de prueba',
  email: 'prueba@example.com',
  interest: 'formacion',
  message: '¿Ofrecen talleres para ventas?',
  consent: 'yes',
}
function send(values, json = true) {
  return fetch(root + '/api/contacto', {
    method: 'POST',
    headers: { Accept: json ? 'application/json' : 'text/html' },
    body: new URLSearchParams({ ...fields, ...values }),
    redirect: 'manual',
  })
}
test('El formulario valida, guarda solo consultas aceptadas y permite envíos sin JavaScript', async () => {
  for (const fields of [
    { consent: '' },
    { email: 'incorrecto' },
    { interest: 'otro' },
    { message: '   ' },
  ]) {
    assert.equal((await send(fields)).status, 422)
  }
  assert.equal((await send({})).status, 201)
  const simple = await send({ company: 'Empresa de prueba', interest: 'consultoria' }, false)
  assert.equal(simple.status, 303)
  assert.equal(simple.headers.get('location'), '/gracias/')
  const db = new DatabaseSync(join(dir, 'consultas.sqlite'), { readOnly: true })
  const rows = db.prepare('SELECT * FROM consultas ORDER BY id').all()
  db.close()
  assert.equal(rows.length, 2)
  assert.equal(rows[0].mensaje, fields.message)
  assert.equal(rows[1].empresa, 'Empresa de prueba')
  assert.equal(rows[1].interes, 'consultoria')
  assert.equal((await fetch(root + '/api/contacto')).status, 405)
})
