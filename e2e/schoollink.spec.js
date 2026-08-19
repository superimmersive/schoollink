import { expect, test } from '@playwright/test'

async function login(page) {
  await page.goto('/')
  await page.getByTestId('login-continue').click()
  await expect(page.getByRole('heading', { name: /Hi Thandi/i })).toBeVisible()
}

test.describe('SchoolLink UI', () => {
  test('home shows three blocks', async ({ page }) => {
    await login(page)

    await expect(page.getByTestId('home-due')).toBeVisible()
    await expect(page.getByTestId('home-next')).toBeVisible()
    await expect(page.getByTestId('home-notice')).toBeVisible()
    await expect(page.getByText('Fractions worksheet B')).toBeVisible()
    await expect(page.getByText('Early closing Friday')).toBeVisible()
  })

  test('kid switcher updates due block', async ({ page }) => {
    await login(page)

    await page.getByTestId('kid-k3').click()
    await expect(page.getByTestId('home-due')).toContainText('Nothing due')
  })

  test('calendar This kid filter for Amara', async ({ page }) => {
    await login(page)

    await page.getByTestId('kid-k3').click()
    await page.getByTestId('nav-calendar').click()
    await expect(page.getByRole('heading', { name: 'Calendar' })).toBeVisible()

    await page.getByTestId('cal-filter-kid').click()
    await expect(page.getByText('Parent evening — Grade 7')).toBeVisible()
    await expect(page.getByText('Swimming gala')).toHaveCount(0)
  })

  test('home ask answers a question', async ({ page }) => {
    await login(page)

    await page.getByTestId('ask-pill').click()
    await page.getByTestId('ask-input').fill('What is due today?')
    await page.getByTestId('ask-send').click()

    await expect(page.locator('.assistant__reply')).toContainText(/Fractions worksheet B/i)
  })

  test('messages opens Amara thread from grades', async ({ page }) => {
    await login(page)

    await page.getByTestId('kid-k3').click()
    await page.getByTestId('nav-homework').click()
    await page.getByTestId('work-grades').click()
    await page.getByRole('button', { name: /Message Petersen/i }).click()

    await expect(page.getByRole('heading', { name: /algebra check-in/i })).toBeVisible()
  })

  test('homework how-to and example', async ({ page }) => {
    await login(page)

    await page.getByTestId('home-due').click()
    await expect(page.getByRole('heading', { name: 'Fractions worksheet B' })).toBeVisible()
    await expect(page.getByText('Make the denominators the same.')).toBeVisible()
    await expect(page.getByText('1/2 + 1/4')).toBeVisible()
    await expect(page.getByText('2/4 + 1/4 = 3/4')).toBeVisible()
  })

  test('book spring concert tickets', async ({ page }) => {
    await login(page)

    await page.getByTestId('home-tickets').click()
    await expect(page.getByRole('heading', { name: 'Spring concert' })).toBeVisible()
    await page.getByTestId('book-tickets').click()
    await expect(page.getByTestId('ticket-pass')).toBeVisible()
    await expect(page.getByText('Doors 17:30')).toBeVisible()
    await expect(page.getByText('Show at the door')).toBeVisible()
  })

  test('notice block opens full notices', async ({ page }) => {
    await login(page)

    await page.getByTestId('home-notice').click()
    await expect(page.getByRole('heading', { name: 'Notices' })).toBeVisible()
    await expect(page.getByTestId('notice-a1')).toBeVisible()
  })
})
