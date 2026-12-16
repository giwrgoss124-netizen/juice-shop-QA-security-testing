import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage.js';
import { LoginPage } from '../pages/LoginPage.js';
import { NavBar } from '../pages/NavBar.js';
import { createUser } from '../utils/api.js';

test.describe('Login / Logout', () => {
  let user;
  let loginPage;
  let navBar;

  test.beforeEach(async ({ page, request }) => {
    user = await createUser(request);

    const home = new HomePage(page);
    await home.goto();
    await home.dismissPopups();

    loginPage = new LoginPage(page);
    navBar = new NavBar(page);
    await loginPage.goto();
  });

  test('Επιτυχές login με έγκυρα στοιχεία', async ({ page }) => {
    await loginPage.login(user.email, user.password);

    await expect(page).toHaveURL(/\/search/);
    await navBar.openAccountMenu();
    await expect(navBar.logoutButton).toBeVisible();
  });

  test('Αποτυχία login με λάθος κωδικό', async ({ page }) => {
    await loginPage.login(user.email, 'WrongPassword1!');

    await expect(loginPage.errorMessage).toBeVisible();
    await expect(page).toHaveURL(/\/login/);
  });

  test('Επιτυχές logout', async () => {
    await loginPage.login(user.email, user.password);
    await navBar.logout();

    await navBar.openAccountMenu();
    await expect(navBar.loginButton).toBeVisible();
  });
});