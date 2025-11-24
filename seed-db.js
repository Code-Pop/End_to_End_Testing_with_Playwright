import Database from 'better-sqlite3'
import { DateTime } from 'luxon'

const db = new Database('todos.db')

const insertTodo = db.prepare(
  `INSERT INTO todos (content, dueDate, completed) VALUES (@content, @dueDate, @completed);`
)

const now = DateTime.now()

insertTodo.run({
  content: 'get some snack',
  dueDate: now.minus(1000 * 60 * 60 * 24).toISODate(),
  completed: 0,
})

insertTodo.run({
  content: 'learn vue query',
  dueDate: now.plus(1000 * 60 * 60 * 24).toISODate(),
  completed: 0,
})

insertTodo.run({
  content: 'return a book to the library',
  dueDate: now.toISODate(),
  completed: 1,
})