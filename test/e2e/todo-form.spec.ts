import { test, expect } from '@nuxt/test-utils/playwright'
import { todoForToday } from './data/todos'
import { createTestDb, removeTestDb } from './utils/db'

test.beforeAll(() => {
  createTestDb()
})

test.afterAll(() => {
  removeTestDb()
})

test('todo form', async ({ page }) => {
  await page.goto('/')

  const textInput = page.getByPlaceholder('New todo')
  const dateInput = page.getByTestId('due-date-input')
  const addButton = page.getByRole('button', { name: 'Add' })

  // both inputs not filled
  await addButton.click()
  await expect(page.getByTestId('form-error')).toHaveCount(2)
  await expect(page.getByTestId('todo')).toHaveCount(0)

  // one input not filled
  await textInput.fill(todoForToday.content)
  await addButton.click()
  await expect(page.getByTestId('form-error')).toHaveCount(1)
  await expect(page.getByTestId('todo')).toHaveCount(0)

  // both inputs filled
  await dateInput.fill(todoForToday.dueDate)
  await addButton.click()
  await expect(page.getByTestId('form-error')).toHaveCount(0)
  await expect(page.getByTestId('todo')).toHaveCount(1)
  await expect(page.getByTestId('todo')).toContainText(
    todoForToday.content + todoForToday.dueDate
  )
  await expect(textInput).toHaveValue('')
  await expect(dateInput).toHaveValue('')
})