import type { Locator } from '@playwright/test'
import { test, expect } from '@nuxt/test-utils/playwright'
import { todoForToday, todoForYesterday, todoForTomorrow, todoCompleted } from './data/todos'
import { createTestDb, seedTestTodos, removeTestDb } from './utils/db'

const BLACK = 'rgb(0, 0, 0)'
const GRAY = 'rgb(128, 128, 128)'

test.beforeAll(() => {
  createTestDb()
  seedTestTodos([todoForToday, todoForYesterday, todoForTomorrow, todoCompleted])
})

test.afterAll(() => {
  removeTestDb()
})

const expectActiveTodos = async (todos: Locator, navLinks: Locator) => {
  await expect(navLinks).toHaveCount(3)
  await expect(navLinks.getByText('Active')).toHaveCSS('color', BLACK)
  await expect(navLinks.getByText('Due')).toHaveCSS('color', GRAY)
  await expect(navLinks.getByText('Completed')).toHaveCSS('color', GRAY)
  await expect(todos).toHaveCount(3)
  await expect(todos.getByText(todoForToday.content)).toBeVisible()
  await expect(todos.getByText(todoForYesterday.content)).toBeVisible()
  await expect(todos.getByText(todoForTomorrow.content)).toBeVisible()
}

const expectDueTodos = async (todos: Locator, navLinks: Locator) => {
  await expect(navLinks).toHaveCount(3)
  await expect(navLinks.getByText('Active')).toHaveCSS('color', GRAY)
  await expect(navLinks.getByText('Due')).toHaveCSS('color', BLACK)
  await expect(navLinks.getByText('Completed')).toHaveCSS('color', GRAY)
  await expect(todos).toHaveCount(2)
  await expect(todos.getByText(todoForToday.content)).toBeVisible()
  await expect(todos.getByText(todoForYesterday.content)).toBeVisible()
}

const expectCompletedTodos = async (todos: Locator, navLinks: Locator) => {
  await expect(navLinks).toHaveCount(3)
  await expect(navLinks.getByText('Active')).toHaveCSS('color', GRAY)
  await expect(navLinks.getByText('Due')).toHaveCSS('color', GRAY)
  await expect(navLinks.getByText('Completed')).toHaveCSS('color', BLACK)
  await expect(todos).toHaveCount(1)
  await expect(todos.getByText(todoCompleted.content)).toBeVisible()
}

test('view todos', async ({ page }) => {
  // Home page
  await page.goto('/')
  const navLinks = page.getByRole('navigation').getByRole('link')
  const todos = page.getByTestId('todo')
  await expectActiveTodos(todos, navLinks)

  // Due page
  await navLinks.getByText('Due').click()
  await expectDueTodos(todos, navLinks)

  // Completed page
  await navLinks.getByText('Completed').click()
  expectCompletedTodos(todos, navLinks)

  // Home page again
  await navLinks.getByText('Active').click()
  await expectActiveTodos(todos, navLinks)
})

test('view Due todos with full-page load', async ({ page }) => {
  await page.goto('/due')
  const navLinks = page.getByRole('navigation').getByRole('link')
  const todos = page.getByTestId('todo')
  await expectDueTodos(todos, navLinks)
})

test('view Completed todos with full-page load', async ({ page }) => {
  await page.goto('/completed')
  const navLinks = page.getByRole('navigation').getByRole('link')
  const todos = page.getByTestId('todo')
  await expectCompletedTodos(todos, navLinks)
})