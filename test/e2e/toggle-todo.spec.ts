import { test, expect } from '@nuxt/test-utils/playwright'
import { todoForToday, todoCompleted } from './data/todos'
import { createTestDb, removeTestDb, seedTestTodos, resetTestDb } from './utils/db'

test.beforeAll(() => {
  createTestDb()
})

test.afterAll(() => {
  removeTestDb()
})

test.afterEach(() => {
  resetTestDb()
})

test('toggle todo completed', async ({ page }) => {
  seedTestTodos([todoForToday])

  const todo = page.getByTestId('todo')

  // before
  await page.goto('/completed')
  await expect(todo).toHaveCount(0)
  await page.goto('/')
  await expect(todo).toHaveCount(1)
  await expect(todo.getByRole('checkbox')).not.toBeChecked()

  // toggle
  await todo.click()

  // after
  await expect(todo).toHaveCount(0)
  await page.goto('/completed')
  await expect(todo).toHaveCount(1)
  await expect(todo.getByRole('checkbox')).toBeChecked()
})

test('toggle todo back to active', async ({ page }) => {
  seedTestTodos([todoCompleted])

  const todo = page.getByTestId('todo')

  // before
  await page.goto('/')
  await expect(todo).toHaveCount(0)
  await page.goto('/completed')
  await expect(todo).toHaveCount(1)
  await expect(todo.getByRole('checkbox')).toBeChecked()

  // toggle
  await todo.click()

  // after
  await expect(todo).toHaveCount(0)
  await page.goto('/')
  await expect(todo).toHaveCount(1)
  await expect(todo.getByRole('checkbox')).not.toBeChecked()
})