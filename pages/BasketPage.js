export class BasketPage {
  constructor(page) {
    this.page = page;
    this.checkoutButton = page.getByRole('button', { name: 'Checkout' });
  }

  async goto() {
    await this.page.goto('/#/basket');
  }

  item(name) {
    return this.page.locator('mat-row').filter({ hasText: name });
  }

  async removeItem(name) {
    await this.item(name).getByRole('button').last().click();
  }

  async checkout() {
    await this.checkoutButton.click();
  }
}