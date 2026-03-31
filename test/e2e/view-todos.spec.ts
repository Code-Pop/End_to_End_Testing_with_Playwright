import { test, expect } from '@nuxt/test-utils/playwright'
import { todoForToday, todoForYesterday, todoForTomorrow, todoCompleted } from './data/todos'
import { createTestDb, seedTestTodos, removeTestDb } from './utils/db'

const BLACK = 'rgb(0, 0, 0)'
const GRAY = 'rgb(128, 128, 128)'

test('view todos', async ({ page }) => {
  createTestDb()
  seedTestTodos([todoForToday, todoForYesterday, todoForTomorrow, todoCompleted])
  
  // Home page
  await page.goto('/')
  const navLinks = page.getByRole('navigation').getByRole('link')
  const todos = page.getByTestId('todo')
  await expect(navLinks).toHaveCount(3)
  await expect(navLinks.getByText('Active')).toHaveCSS('color', BLACK)
  await expect(navLinks.getByText('Due')).toHaveCSS('color', GRAY)
  await expect(navLinks.getByText('Completed')).toHaveCSS('color', GRAY)
  await expect(todos).toHaveCount(3)
  await expect(todos.getByText(todoForToday.content)).toBeVisible()
  await expect(todos.getByText(todoForYesterday.content)).toBeVisible()
  await expect(todos.getByText(todoForTomorrow.content)).toBeVisible()

  // Due page
  await navLinks.getByText('Due').click()
  await expect(navLinks.getByText('Active')).toHaveCSS('color', GRAY)
  await expect(navLinks.getByText('Due')).toHaveCSS('color', BLACK)
  await expect(navLinks.getByText('Completed')).toHaveCSS('color', GRAY)
  await expect(todos).toHaveCount(2)
  await expect(todos.getByText(todoForToday.content)).toBeVisible()
  await expect(todos.getByText(todoForYesterday.content)).toBeVisible()

  // Completed page
  await navLinks.getByText('Completed').click()
  await expect(navLinks.getByText('Active')).toHaveCSS('color', GRAY)
  await expect(navLinks.getByText('Due')).toHaveCSS('color', GRAY)
  await expect(navLinks.getByText('Completed')).toHaveCSS('color', BLACK)
  await expect(todos).toHaveCount(1)
  await expect(todos.getByText(todoCompleted.content)).toBeVisible()

  removeTestDb()
})