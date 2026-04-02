import { useState, type FormEvent, type ChangeEvent } from 'react'

interface AddTodoProps {
  onAdd: (title: string) => void
}

function AddTodo({ onAdd }: AddTodoProps) {
  const [title, setTitle] = useState('')

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const trimmed = title.trim()
    if (!trimmed) return
    onAdd(trimmed)
    setTitle('')
  }

  function handleChange(e: ChangeEvent<HTMLInputElement>) {
    setTitle(e.target.value)
  }

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.5rem' }}>
      <input
        type="text"
        value={title}
        onChange={handleChange}
        placeholder="What needs to be done?"
        aria-label="New todo title"
        style={{ flex: 1, padding: '0.5rem 0.75rem', fontSize: '1rem', borderRadius: 6, border: '1px solid #ccc' }}
      />
      <button
        type="submit"
        disabled={!title.trim()}
        style={{ padding: '0.5rem 1.25rem', fontSize: '1rem', borderRadius: 6, cursor: 'pointer' }}
      >
        Add
      </button>
    </form>
  )
}

export default AddTodo
