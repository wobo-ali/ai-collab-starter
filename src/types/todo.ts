/**
 * Core domain type for a todo item.
 * This is the single source of truth for the Todo shape across the entire app.
 */
export interface Todo {
  /** Unique identifier — generated with crypto.randomUUID() */
  id: string
  /** The user-entered task text */
  title: string
  /** Whether the task has been marked done */
  completed: boolean
  /** ISO 8601 timestamp set at creation time */
  createdAt: string
}

/**
 * The fields required to create a new Todo.
 * Omits id and createdAt because those are generated, not user-supplied.
 */
export type CreateTodoInput = Omit<Todo, 'id' | 'createdAt'>

/**
 * A partial update payload. Only title and completed can be updated after creation.
 */
export type UpdateTodoInput = Partial<Pick<Todo, 'title' | 'completed'>>
