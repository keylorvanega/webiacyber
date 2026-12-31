import { DatabaseSync } from 'node:sqlite'
import { mkdirSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { services } from './src/services.js'

export const dbFile = resolve(process.env.WEBIA_DATA || '.data', 'consultas.sqlite')
const interests = new Set(['general', ...services.map((s) => s.id)])

export function inbox() {
  mkdirSync(dirname(dbFile), { recursive: true, mode: 0o700 })
  const db = new DatabaseSync(dbFile)
  db.exec(`CREATE TABLE IF NOT EXISTS consultas (
    id INTEGER PRIMARY KEY, fecha TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    nombre TEXT NOT NULL, correo TEXT NOT NULL, empresa TEXT NOT NULL,
    interes TEXT NOT NULL, mensaje TEXT NOT NULL, consentimiento INTEGER NOT NULL)`)
  const insert = db.prepare(
    'INSERT INTO consultas (nombre, correo, empresa, interes, mensaje, consentimiento) VALUES (?,?,?,?,?,1)',
  )
  return (params) => {
    const [name, email, company, interest, message, consent] = [
      'name',
      'email',
      'company',
      'interest',
      'message',
      'consent',
    ].map((k) => (params.get(k) || '').trim())
    if (
      name.length < 2 ||
      name.length > 100 ||
      company.length > 140 ||
      message.length < 10 ||
      message.length > 3000 ||
      !interests.has(interest) ||
      consent !== 'yes' ||
      email.length > 254 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/u.test(email)
    )
      return false
    insert.run(name, email, company, interest, message)
    return true
  }
}
