import 'dotenv/config'
import { Client } from 'pg'
import * as fs from 'fs'
import * as path from 'path'

async function scaffold() {
  const client = new Client({
    host: process.env.DB_HOST,
    port: parseInt(process.env.DB_PORT ?? '5432'),
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
  })

  await client.connect()
  console.log('Connected to database')

  await client.query('DROP TABLE IF EXISTS todos CASCADE')
  console.log('Dropped existing tables')

  const sql = fs.readFileSync(path.join(__dirname, '../sql/todos.sql'), 'utf-8')
  await client.query(sql)
  console.log('Created tables')

  await client.end()
  console.log('Scaffold complete')
}

scaffold().catch((err) => {
  console.error('Scaffold failed:', err.message)
  process.exit(1)
})
