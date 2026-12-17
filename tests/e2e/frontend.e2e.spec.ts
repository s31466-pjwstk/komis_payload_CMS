import { test, expect } from '@playwright/test'

test.describe('Frontend', () => {
  test('can go on homepage', async ({ page }) => {
    await page.goto('http://localhost:3000')

    await expect(page).toHaveTitle(/Auto Komis/)

    const heading = page.locator('h1').first()
    await expect(heading).toContainText('Znajdź samochód')
  })

  test('can open the car list', async ({ page }) => {
    await page.goto('http://localhost:3000/samochody')

    await expect(page.locator('h1')).toHaveText('Samochody na sprzedaż')
  })
})
