import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage.js';
import { NavBar } from '../pages/NavBar.js';
import { SearchResultsPage } from '../pages/SearchResultsPage.js';

test.describe('Αναζήτηση προϊόντος', () => {
  let navBar;
  let results;

  test.beforeEach(async ({ page }) => {
    const home = new HomePage(page);
    await home.goto();
    await home.dismissPopups();

    navBar = new NavBar(page);
    results = new SearchResultsPage(page);
  });

  test('Η αναζήτηση επιστρέφει σχετικά προϊόντα', async ({ page }) => {
    await navBar.search('apple');

    await expect(page).toHaveURL(/q=apple/);
    await expect(results.product('Apple Juice (1000ml)')).toBeVisible();
    await expect(results.product('Apple Pomace')).toBeVisible();
  });

  test('Αναζήτηση χωρίς αποτελέσματα εμφανίζει μήνυμα', async () => {
    await navBar.search('den_yparxei');

    await expect(results.noResultsMessage).toBeVisible();
  });
});