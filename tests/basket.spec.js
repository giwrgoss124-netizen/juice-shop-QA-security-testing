import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage.js';
import { LoginPage } from '../pages/LoginPage.js';
import { SearchResultsPage } from '../pages/SearchResultsPage.js';
import { BasketPage } from '../pages/BasketPage.js';
import { createUser } from '../utils/api.js';

test.describe('Καλάθι', () => {
  let products;
  let basket;

  test.beforeEach(async ({ page, request }) => {
    const user = await createUser(request);

    const home = new HomePage(page);
    await home.goto();
    await home.dismissPopups();

    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login(user.email, user.password);

    products = new SearchResultsPage(page);
    basket = new BasketPage(page);
  });

  test('Προσθήκη προϊόντος στο καλάθι', async ({ page }) => {
    await products.addToBasket('Apple Juice (1000ml)');
    await expect(page.getByText('Placed Apple Juice (1000ml) into basket.')).toBeVisible();

    await basket.goto();
    await expect(basket.item('Apple Juice (1000ml)')).toBeVisible();
  });

  test('Αφαίρεση προϊόντος από το καλάθι', async ({ page }) => {
    await products.addToBasket('Apple Juice (1000ml)');
    await expect(page.getByText('Placed Apple Juice (1000ml) into basket.')).toBeVisible();

    await basket.goto();
    await basket.removeItem('Apple Juice (1000ml)');

    await expect(basket.item('Apple Juice (1000ml)')).toBeHidden();
  });
});