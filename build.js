import { mkdirSync, writeFileSync, copyFileSync, cpSync } from 'node:fs'
import { join } from 'node:path'
import { home } from './src/home.js'
import { mark } from './src/icons.js'
import { article, blog, posts, cards } from './src/blog.js'
import { artwork } from './src/art.js'
import { contact, privacy } from './src/contact.js'
import { about, solutions, notice } from './src/company.js'

const root = 'dist'
mkdirSync(root, { recursive: true })
cpSync('public', root, { recursive: true })
for (const name of ['dm-sans', 'montserrat', 'ibm-plex-mono']) {
  const variable = name !== 'ibm-plex-mono'
  const base = `node_modules/@fontsource${variable ? '-variable' : ''}/${name}`
  copyFileSync(
    `${base}/files/${name}-latin-${variable ? 'wght' : '500'}-normal.woff2`,
    join(root, name + '.woff2'),
  )
  copyFileSync(base + '/LICENSE', join(root, name + '-license.txt'))
}
writeFileSync(join(root, 'marca.svg'), mark)
function page(path, html) {
  const dir = join(root, path)
  mkdirSync(dir, { recursive: true })
  writeFileSync(join(dir, 'index.html'), html)
}
page('/', home(cards(posts.slice(0, 3))))
page('/soluciones/', solutions())
page('/sobre-nosotros/', about())
page('/contacto/', contact())
page('/privacidad/', privacy())
page('/blog/', blog())
mkdirSync(join(root, 'arte'), { recursive: true })
posts.forEach((post, i) => {
  page(post.href, article(post))
  writeFileSync(join(root, post.cover), artwork(i))
})
writeFileSync(join(root, 'arte/laboratorio.svg'), artwork(12))
page(
  '/gracias/',
  notice(
    'Contacto',
    'Consulta recibida.',
    'Gracias por compartir su proyecto. Usaremos el correo que indicó para darle seguimiento.',
    'Volver al inicio',
    '/',
  ),
)
page(
  '/404/',
  notice(
    'Error 404',
    'Página no encontrada.',
    'El enlace puede haber cambiado. Explore las soluciones o vuelva a la página de inicio.',
    'Volver al inicio',
    '/',
  ),
)
