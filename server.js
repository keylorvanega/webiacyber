import { createServer } from 'node:http'
import { readFileSync, statSync } from 'node:fs'
import { extname, resolve, sep } from 'node:path'
import { inbox } from './inbox.js'

const save = inbox()
const publicRoot = resolve('public')

// Solo se sirven archivos de public/. Los cambios se leen en cada petición.
function publicFile(path) {
  const file = resolve(publicRoot, '.' + path)
  if (!file.startsWith(publicRoot + sep)) return null
  try {
    if (!statSync(file).isFile() || !Object.hasOwn(types, extname(file))) return null
    return { type: types[extname(file)], bytes: readFileSync(file) }
  } catch {
    return null
  }
}
const types = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css',
  '.js': 'text/javascript',
  '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2',
  '.txt': 'text/plain; charset=utf-8',
}

const requests = new Map()
setInterval(() => requests.clear(), 60000).unref()
async function submit(req, res) {
  function reply(status, message) {
    const json = req.headers.accept?.includes('application/json')
    if (!json && status === 201) return res.writeHead(303, { Location: '/gracias/' }).end()
    res.writeHead(status, {
      'Content-Type': json ? 'application/json' : 'text/plain; charset=utf-8',
      'Cache-Control': 'no-store',
    })
    res.end(json ? JSON.stringify({ message }) : message)
  }
  if (req.headers['sec-fetch-site'] === 'cross-site')
    return reply(403, 'Envíe la consulta desde nuestro sitio.')
  if (req.headers['content-type']?.split(';')[0] !== 'application/x-www-form-urlencoded')
    return reply(415, 'Formato no admitido.')
  const client = req.socket.remoteAddress
  if ((requests.get(client) || 0) >= 15)
    return reply(429, 'Espere un minuto antes de enviar otra consulta.')
  let size = 0
  const content = []
  for await (const chunk of req) {
    size += chunk.length
    if (size > 48000) return reply(413, 'El mensaje es demasiado largo.')
    content.push(chunk)
  }
  const params = new URLSearchParams(Buffer.concat(content).toString())
  if (!save(params))
    return reply(422, 'Revise su nombre, correo, mensaje y consentimiento antes de enviar.')
  requests.set(client, (requests.get(client) || 0) + 1)
  reply(201, 'Consulta recibida.')
}

const server = createServer(async (req, res) => {
  res.setHeader('X-Content-Type-Options', 'nosniff')
  res.setHeader(
    'Content-Security-Policy',
    "default-src 'self'; base-uri 'self'; object-src 'none'; form-action 'self'",
  )
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin')
  try {
    const [path] = req.url.split('?')
    if (path === '/api/contacto') {
      if (req.method !== 'POST') return res.writeHead(405, { Allow: 'POST' }).end()
      return await submit(req, res)
    }
    if (!['GET', 'HEAD'].includes(req.method)) return res.writeHead(405).end()
    if (!path.endsWith('/') && publicFile(path + '/index.html')) {
      return res.writeHead(308, { Location: req.url.replace(path, path + '/') }).end()
    }
    const file = publicFile(path.endsWith('/') ? path + 'index.html' : path)
    const data = file || publicFile('/404/index.html')
    res.writeHead(file ? 200 : 404, { 'Content-Type': data.type, 'Content-Length': data.bytes.length })
    res.end(req.method === 'HEAD' ? undefined : data.bytes)
  } catch {
    res.writeHead(500).end()
  }
})
server.listen(Number(process.env.PORT || 3000), process.env.HOST || '0.0.0.0', () => {
  console.log('WebIA Cyber disponible en el puerto ' + server.address().port)
})
