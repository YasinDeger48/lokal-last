import { test, expect } from './fixtures'

test('homepage has a title', async ({ page }) => {
  await page.goto('https://example.com')
  await expect(page).toHaveTitle(/Example/)
})

test('testq', async ({ page, homePage, docsIntroPage }) => {
  await page.goto('https://playwright.dev/');
  await homePage.getStartedLink.click();
  await docsIntroPage.howToInstallPlaywrightLink.click();
  await expect(docsIntroPage.initPlaywrightLatestText).toHaveText('init playwright@latest');
  await page.getByRole('link', { name: 'Agents', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Playwright Test Agents', exact: true })).toHaveText('Playwright Test Agents');
})
