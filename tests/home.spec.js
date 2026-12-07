import { test, expect } from '@playwright/test';

test('Η αρχική σελίδα του Juice Shop φορτώνει', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle(/OWASP Juice Shop/);
});