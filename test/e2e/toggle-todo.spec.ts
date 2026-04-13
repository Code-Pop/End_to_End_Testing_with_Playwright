import { test, expect } from '@nuxt/test-utils/playwright'
import { todoForToday, todoCompleted } from './data/todos'
import { createTestDb, removeTestDb, seedTestTodos, resetTestDb } from './utils/db'

test.beforeAll(() => {
  createTestDb()
})

test.afterAll(() => {
  removeTestDb()
})