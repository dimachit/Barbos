import { expect, test } from '@playwright/test'

test.describe('Public site', () => {
  test('home page renders hero and nav', async ({ page }) => {
    await page.goto('http://localhost:3000')
    await expect(page.locator('h1').first()).toBeVisible()
    await expect(page.getByRole('navigation', { name: 'Main' })).toBeVisible()
  })

  test('contact form rejects an empty submit', async ({ page }) => {
    await page.goto('http://localhost:3000/contact')
    await page.getByRole('button', { name: 'Send inquiry' }).click()
    await expect(page.locator('.form-msg')).toContainText('Please fix')
  })
})
