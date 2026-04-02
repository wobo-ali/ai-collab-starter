import { useState, useEffect } from 'react'
import type { Todo } from '../types/todo'
import AddTodo from '../components/AddTodo'
import TodoList from '../components/TodoList'

const STORAGE_KEY = 'todo-manager:todos'

function loadFromStorage(): Todo[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? (JSON.parse(raw) as Todo[]) : []
  } catch {
    return []
  }
}

function saveToStorage(todos: Todo[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos))
}

function Home() {
  // Lazy initializer — loadFromStorage runs once on mount, not on every render
  const [todos, setTodos] = useState<Todo[]>(loadFromStorage)

  // Single sync point: any state change automatically persists to localStorage
  useEffect(() => {
    saveToStorage(todos)
  }, [todos])

  function handleAdd(title: string) {
    const newTodo: Todo = {
      id: crypto.randomUUID(),
      title,
      completed: false,
      createdAt: new Date().toISOString(),
    }
    setTodos((prev) => [newTodo, ...prev])
  }

  function handleToggle(id: string) {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    )
  }

  function handleDelete(id: string) {
    setTodos((prev) => prev.filter((todo) => todo.id !== id))
  }

  const completedCount = todos.filter((t) => t.completed).length

  return (
    <>
      <header style={{ marginBottom: '2rem' }}>
        <h1 style={{ margin: 0, fontSize: '1.75rem' }}>Todo Manager</h1>
        {todos.length > 0 && (
          <p style={{ margin: '0.25rem 0 0', color: '#666', fontSize: '0.9rem' }}>
            {completedCount} of {todos.length} completed
          </p>
        )}
      </header>
      <AddTodo onAdd={handleAdd} />
      <TodoList todos={todos} onToggle={handleToggle} onDelete={handleDelete} />
    </>
  )
}

export default Home
