import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage.js';
import { LoginPage } from '../pages/LoginPage.js';
import { SearchResultsPage } from '../pages/SearchResultsPage.js';
import { BasketPage } from '../pages/BasketPage.js';
import { AddressPage } from '../pages/AddressPage.js';
import { DeliveryPage } from '../pages/DeliveryPage.js';
import { PaymentPage } from '../pages/PaymentPage.js';
import { OrderSummaryPage } from '../pages/OrderSummaryPage.js';
import { createUser } from '../utils/api.js';
import { address, card } from '../utils/testData.js';

test.describe('Checkout', () => {
  test.beforeEach(async ({ page, request }) => {
    const user = await createUser(request);

    const home = new HomePage(page);
    await home.goto();
    await home.dismissPopups();

    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login(user.email, user.password);

    const products = new SearchResultsPage(page);
    await products.addToBasket('Apple Juice (1000ml)');
    await expect(page.getByText('Placed Apple Juice (1000ml) into basket.')).toBeVisible();
  });

  test('Ολοκληρωμένη αγορά: διεύθυνση, αποστολή, κάρτα, επιβεβαίωση', async ({ page }) => {
    const basket = new BasketPage(page);
    const addressPage = new AddressPage(page);
    const delivery = new DeliveryPage(page);
    const payment = new PaymentPage(page);
    const summary = new OrderSummaryPage(page);

    await basket.goto();
    await basket.checkout();

    await addressPage.addNewAddress(address);
    await addressPage.selectAddress(address.name);
    await addressPage.continue();

    await delivery.selectDelivery('Standard Delivery');
    await delivery.continue();

    await payment.addCard(card);
    await payment.selectCard(card.number.slice(-4));
    await payment.continue();

    await summary.placeOrder();

    await expect(summary.confirmationHeading).toBeVisible();
  });
});