import Database from 'better-sqlite3'

interface TodoInsert extends TodoForm {
  completed: 0 | 1
}

interface TodoRow extends Omit<Todo, 'completed'> {
  completed: 0 | 1
}

export const createDb = (name: string): void => {
  const db = new Database(name)
  
  db.prepare(`CREATE TABLE IF NOT EXISTS todos (
    id INTEGER PRIMARY KEY,
    content TEXT,
    dueDate DATE,
    completed BOOLEAN
  );`).run()
}

export const deleteAllTodos = (name: string): void => {
  const db = new Database(name)
  db.prepare(`DELETE FROM todos;`).run()
}

export const useDb = (name: string) => {
  const db = new Database(name)

  const insertTodo = db.prepare<TodoInsert>(
    `INSERT INTO todos (content, dueDate, completed) VALUES (@content, @dueDate, @completed);`
  )

  const selectTodos = db.prepare<{ completed: 0 | 1 }, TodoRow>(
    `SELECT id, content, dueDate, completed FROM todos WHERE completed = @completed ORDER BY dueDate;`
  )

  const updateTodoCompleted = db.prepare<{ id: number, completed: 0 | 1 }>(
    `UPDATE todos SET completed = @completed WHERE id = @id;`
  )

  return { insertTodo, selectTodos, updateTodoCompleted }
}

const parseTodo = (todo: TodoRow): Todo => {
  return { ...todo, completed: todo.completed === 1  }
}

const name = process.env.TEST_WORKER_INDEX
  ? `todos-test-${process.env.TEST_WORKER_INDEX}.db`
  : 'todos.db'

createDb(name)

const { insertTodo, selectTodos, updateTodoCompleted } = useDb(name)

export const db = {
  addTodo({ content, dueDate }: TodoForm): void {
    insertTodo.run({ content, dueDate, completed: 0 })
  },
  getActiveTodos(): Todo[] {
    return selectTodos.all({ completed: 0 })?.map(todo => parseTodo(todo)) || []
  },
  getCompletedTodos(): Todo[] {
    return selectTodos.all({ completed: 1 })?.map(todo => parseTodo(todo)) || []
  },
  completeTodo(id: number): void {
    updateTodoCompleted.run({ id, completed: 1 })
  },
  restoreTodo(id: number): void {
    updateTodoCompleted.run({ id, completed: 0 })
  },
}