import { test, expect } from '@nuxt/test-utils/playwright'
import { todoForToday } from './data/todos'
import { createTestDb, removeTestDb } from './utils/db'

test.beforeAll(() => {
  createTestDb()
})

test.afterAll(() => {
  removeTestDb()
})