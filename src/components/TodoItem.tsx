import type { Todo } from '../types/todo'

interface TodoItemProps {
  todo: Todo
  onToggle: (id: string) => void
  onDelete: (id: string) => void
}

function TodoItem({ todo, onToggle, onDelete }: TodoItemProps) {
  return (
    <li
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '0.75rem',
        padding: '0.6rem 0.75rem',
        borderRadius: 6,
        background: '#fafafa',
        borderBottom: '1px solid #eee',
      }}
    >
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => onToggle(todo.id)}
        aria-label={`Mark "${todo.title}" as ${todo.completed ? 'incomplete' : 'complete'}`}
        style={{ width: 18, height: 18, cursor: 'pointer', flexShrink: 0 }}
      />
      <span
        style={{
          flex: 1,
          fontSize: '1rem',
          textDecoration: todo.completed ? 'line-through' : 'none',
          color: todo.completed ? '#999' : '#111',
        }}
      >
        {todo.title}
      </span>
      <button
        onClick={() => onDelete(todo.id)}
        aria-label={`Delete "${todo.title}"`}
        style={{
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          color: '#c00',
          fontSize: '1.1rem',
          padding: '0 0.25rem',
          lineHeight: 1,
        }}
      >
        ✕
      </button>
    </li>
  )
}

export default TodoItem
