import { Router } from 'express'
import { AppDataSource } from '../db'
import { Todo } from '../entities/Todo'

const router = Router()

router.get('/', async (_req, res) => {
  const todos = await AppDataSource.getRepository(Todo).find({
    order: { createdAt: 'ASC' },
  })
  res.json(todos)
})

router.post('/', async (req, res) => {
  const { title } = req.body as { title: string }
  if (!title?.trim()) {
    res.status(400).json({ error: 'Title is required' })
    return
  }
  const todo = AppDataSource.getRepository(Todo).create({ title: title.trim() })
  const saved = await AppDataSource.getRepository(Todo).save(todo)
  res.status(201).json(saved)
})

router.put('/:id', async (req, res) => {
  const repo = AppDataSource.getRepository(Todo)
  const todo = await repo.findOneBy({ id: parseInt(req.params['id'] ?? '0') })
  if (!todo) {
    res.status(404).json({ error: 'Not found' })
    return
  }
  const body = req.body as Partial<Pick<Todo, 'title' | 'completed'>>
  if (body.title !== undefined) todo.title = body.title
  if (body.completed !== undefined) todo.completed = body.completed
  res.json(await repo.save(todo))
})

router.delete('/:id', async (req, res) => {
  const repo = AppDataSource.getRepository(Todo)
  const todo = await repo.findOneBy({ id: parseInt(req.params['id'] ?? '0') })
  if (!todo) {
    res.status(404).json({ error: 'Not found' })
    return
  }
  await repo.remove(todo)
  res.status(204).send()
})

export default router
