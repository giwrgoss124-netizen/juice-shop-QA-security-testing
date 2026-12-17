export class BasketPage {
  constructor(page) {
    this.page = page;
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
}