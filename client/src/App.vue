<script setup lang="ts">
import { ref, onMounted } from 'vue'

interface Todo {
  id: number
  title: string
  completed: boolean
  createdAt: string
}

const todos = ref<Todo[]>([])
const newTitle = ref('')

async function fetchTodos() {
  const res = await fetch('/api/todos')
  todos.value = await res.json() as Todo[]
}

async function addTodo() {
  const title = newTitle.value.trim()
  if (!title) return
  await fetch('/api/todos', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title }),
  })
  newTitle.value = ''
  await fetchTodos()
}

async function toggleTodo(todo: Todo) {
  await fetch(`/api/todos/${todo.id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ completed: !todo.completed }),
  })
  await fetchTodos()
}

async function deleteTodo(id: number) {
  await fetch(`/api/todos/${id}`, { method: 'DELETE' })
  await fetchTodos()
}

onMounted(fetchTodos)
</script>

<template>
  <div class="app">
    <h1>Todos</h1>

    <form @submit.prevent="addTodo" class="form">
      <input
        v-model="newTitle"
        type="text"
        placeholder="What needs to be done?"
        class="input"
      />
      <button type="submit" class="btn-add">Add</button>
    </form>

    <ul class="list">
      <li v-for="todo in todos" :key="todo.id" class="item">
        <input
          type="checkbox"
          :checked="todo.completed"
          @change="toggleTodo(todo)"
          class="checkbox"
        />
        <span :class="['title', { done: todo.completed }]">{{ todo.title }}</span>
        <button @click="deleteTodo(todo.id)" class="btn-delete">×</button>
      </li>
    </ul>

    <p v-if="todos.length === 0" class="empty">No todos yet. Add one above!</p>
  </div>
</template>

<style>
* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  background: #f0f2f5;
  min-height: 100vh;
  display: flex;
  justify-content: center;
  padding: 48px 16px;
}

.app {
  width: 100%;
  max-width: 480px;
}

h1 {
  font-size: 2rem;
  font-weight: 700;
  color: #1a1a2e;
  margin-bottom: 24px;
}

.form {
  display: flex;
  gap: 8px;
  margin-bottom: 20px;
}

.input {
  flex: 1;
  padding: 10px 14px;
  border: 1px solid #d1d5db;
  border-radius: 8px;
  font-size: 15px;
  outline: none;
  transition: border-color 0.15s;
}

.input:focus {
  border-color: #6366f1;
}

.btn-add {
  padding: 10px 20px;
  background: #6366f1;
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 15px;
  font-weight: 500;
  cursor: pointer;
  transition: background 0.15s;
}

.btn-add:hover {
  background: #4f46e5;
}

.list {
  list-style: none;
  background: white;
  border-radius: 12px;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.08);
  overflow: hidden;
}

.item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px 16px;
  border-bottom: 1px solid #f3f4f6;
  transition: background 0.1s;
}

.item:last-child {
  border-bottom: none;
}

.item:hover {
  background: #fafafa;
}

.checkbox {
  width: 18px;
  height: 18px;
  cursor: pointer;
  accent-color: #6366f1;
}

.title {
  flex: 1;
  font-size: 15px;
  color: #111827;
}

.title.done {
  text-decoration: line-through;
  color: #9ca3af;
}

.btn-delete {
  padding: 2px 8px;
  background: transparent;
  color: #d1d5db;
  border: none;
  border-radius: 4px;
  font-size: 18px;
  cursor: pointer;
  transition: color 0.15s;
}

.btn-delete:hover {
  color: #ef4444;
}

.empty {
  text-align: center;
  color: #9ca3af;
  padding: 32px 0;
  font-size: 15px;
}
</style>
