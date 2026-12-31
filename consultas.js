import { DatabaseSync } from 'node:sqlite'
import { existsSync } from 'node:fs'
import { dbFile } from './inbox.js'

if (!existsSync(dbFile)) {
  console.log('Todavía no hay consultas.')
} else {
  const db = new DatabaseSync(dbFile, { readOnly: true })
  for (const row of db.prepare('SELECT * FROM consultas ORDER BY id DESC').iterate()) {
    console.log(JSON.stringify(row, null, 2))
  }
  db.close()
}
