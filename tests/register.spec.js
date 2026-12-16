import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage.js';
import { RegisterPage } from '../pages/RegisterPage.js';

test.describe('Εγγραφή χρήστη', () => {
  let registerPage;

  test.beforeEach(async ({ page }) => {
    const home = new HomePage(page);
    await home.goto();
    await home.dismissPopups();

    registerPage = new RegisterPage(page);
    await registerPage.goto();
  });

  test('Επιτυχής εγγραφή με έγκυρα στοιχεία', async ({ page }) => {
    const email = `user_${Date.now()}@test.com`;

    await registerPage.fillForm(email, 'Test1234!', 'Test1234!', 'Muriel');
    await registerPage.submit();

    await expect(page).toHaveURL(/\/login/);
    await expect(page.getByText('Registration completed successfully')).toBeVisible();
  });

  test('Δεν επιτρέπεται εγγραφή όταν οι κωδικοί δεν ταιριάζουν', async () => {
    const email = `user_${Date.now()}@test.com`;

    await registerPage.fillForm(email, 'Test1234!', 'Different1!', 'Fluffy');

    await expect(registerPage.registerButton).toBeDisabled();
  });
});