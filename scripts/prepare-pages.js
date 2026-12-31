import { cpSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'

const output = resolve('.pages')
const base = '/webiacyber'
mkdirSync(output, { recursive: true })
// Eliminar únicamente la publicación anterior, conservando su historial Git.
for (const name of readdirSync(output)) {
  if (name !== '.git') rmSync(join(output, name), { recursive: true, force: true })
}
cpSync('public', output, { recursive: true })

// Las páginas se mantienen como HTML. Solo se adaptan las rutas al subdirectorio de Pages.
for (const entry of readdirSync('public', { recursive: true, withFileTypes: true })) {
  if (!entry.isFile() || !/\.(html|css)$/.test(entry.name)) continue
  const relative = join(entry.parentPath, entry.name).slice('public/'.length)
  let contents = readFileSync(join('public', relative), 'utf8')
  contents = contents.replace(/((?:href|src|action)=")\/(?!\/)/g, '$1' + base + '/')
    .replace(/url\(\/(?!\/)/g, 'url(' + base + '/')
  if (relative === 'contacto/index.html') {
    contents = contents.replace(/<form id="contact"[\s\S]*?<\/form>/,
      '<section aria-labelledby="contact-status"><h2 id="contact-status">Contacto próximamente.</h2><p>Estamos preparando nuestro canal de consultas. El envío de mensajes todavía no está disponible en este sitio.</p></section>')
  }
  if (relative === 'privacidad/index.html') {
    contents = contents.replace('<h1>Privacidad</h1>',
      '<h1>Privacidad</h1><p>En esta versión pública el formulario está desactivado y no se reciben consultas. Las condiciones de contacto que siguen se aplicarán cuando se habilite el servicio.</p>')
  }
  writeFileSync(join(output, relative), contents)
}
cpSync(join(output, '404/index.html'), join(output, '404.html'))
writeFileSync(join(output, '.nojekyll'), '')
console.log('Sitio estático preparado en .pages/ para /webiacyber/.')
