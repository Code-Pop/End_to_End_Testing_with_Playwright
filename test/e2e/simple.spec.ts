import { test, expect } from '@nuxt/test-utils/playwright'

test('nav is visible', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('navigation')).toBeVisible()
})