import 'dotenv/config'
import { Client } from 'pg'

const todos = [
  { title: 'Buy groceries', completed: false },
  { title: 'Walk the dog', completed: true },
  { title: 'Read a book', completed: false },
  { title: 'Write some code', completed: true },
  { title: 'Go for a run', completed: false },
]

async function seed() {
  const client = new Client({
    host: process.env.DB_HOST,
    port: parseInt(process.env.DB_PORT ?? '5432'),
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
  })

  await client.connect()
  console.log('Connected to database')

  for (const todo of todos) {
    await client.query(
      'INSERT INTO todos (title, completed) VALUES ($1, $2)',
      [todo.title, todo.completed]
    )
  }

  console.log(`Seeded ${todos.length} todos`)
  await client.end()
  console.log('Seed complete')
}

seed().catch((err) => {
  console.error('Seed failed:', err.message)
  process.exit(1)
})
