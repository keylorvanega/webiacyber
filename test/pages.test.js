import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, existsSync, statSync } from 'node:fs'
import { execFileSync } from 'node:child_process'

test('La versión de Pages conserva artículos, enlaces y recursos bajo /webiacyber/', () => {
  execFileSync(process.execPath, ['scripts/prepare-pages.js'])
  const pages = new Set(['/webiacyber/'])
  let articles = 0
  for (const path of pages) {
    const file = '.pages/' + path.slice('/webiacyber/'.length) + 'index.html'
    const html = readFileSync(file, 'utf8')
    if (/^\/webiacyber\/blog\/[^/]+\/$/.test(path)) articles++
    for (const [, href] of html.matchAll(/(?:href|src|action)="([^"]+)"/g)) {
      const url = new URL(href, 'https://keylorvanega.github.io' + path)
      assert.ok(url.pathname.startsWith('/webiacyber/'), href)
      const target = '.pages/' + url.pathname.slice('/webiacyber/'.length)
      assert.ok(existsSync(target), href)
      if (statSync(target).isDirectory()) pages.add(url.pathname)
    }
  }
  assert.equal(articles, 12)
  assert.ok(existsSync('.pages/.nojekyll'))
  assert.ok(existsSync('.pages/404.html'))
  assert.doesNotMatch(readFileSync('.pages/contacto/index.html', 'utf8'), /<form/)
  assert.match(readFileSync('.pages/contacto/index.html', 'utf8'), /todavía no está disponible/)
  assert.ok(!existsSync('.pages/server.js'))
  assert.ok(!existsSync('.pages/consultas.sqlite'))
})
