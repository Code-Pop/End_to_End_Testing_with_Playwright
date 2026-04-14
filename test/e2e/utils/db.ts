import type { Todo } from '../../../shared/types/todo'
import { unlinkSync } from 'fs'
import { createDb, useDb, deleteAllTodos } from '../../../server/utils/db'

const getDbName = () => {
  return `todos-test-${process.env.TEST_WORKER_INDEX}.db`
}

export const createTestDb = () => {
  const dbName = getDbName()
  activeDb[dbName] = true
  createDb(dbName)
}

export const seedTestTodos = (todos: Todo[]) => {
  const { insertTodo } = useDb(getDbName())
  todos.forEach(todo => insertTodo.run({ ...todo, completed: todo.completed ? 1 : 0 }))
}

export const resetTestDb = () => {
  deleteAllTodos(getDbName())
}

const activeDb: { [id: string]: boolean } = {}

export const removeTestDb = () => {
  const dbName = getDbName()
  resetTestDb()
  activeDb[dbName] = false
  setTimeout(() => {
    if (!activeDb[dbName]) {
      unlinkSync(dbName)
    }
  }, 500)
}