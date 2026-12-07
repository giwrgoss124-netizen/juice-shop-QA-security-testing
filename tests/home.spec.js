import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage.js';

test('Η αρχική σελίδα του Juice Shop φορτώνει', async ({ page }) => {
  const home = new HomePage(page);

  await home.goto();
  await home.dismissPopups();

  await expect(page).toHaveTitle(/OWASP Juice Shop/);
  await expect(home.appleJuice).toBeVisible();
});