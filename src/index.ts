import 'reflect-metadata'
import 'dotenv/config'
import express from 'express'
import { AppDataSource } from './db'
import todosRouter from './routes/todos'

const app = express()
app.use(express.json())

const PORT = process.env.PORT ?? 5000

app.get('/health', (_req, res) => {
  res.json({ status: 'ok' })
})

app.use('/api/todos', todosRouter)

async function start() {
  let retries = 10
  while (retries > 0) {
    try {
      await AppDataSource.initialize()
      console.log('Database connected')
      break
    } catch {
      retries--
      if (retries === 0) {
        console.error('Could not connect to database after 10 attempts')
        process.exit(1)
      }
      console.log(`Database not ready, retrying in 3s... (${retries} attempts left)`)
      await new Promise((r) => setTimeout(r, 3000))
    }
  }

  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`)
  })
}

start()
