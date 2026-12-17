export class DeliveryPage {
  constructor(page) {
    this.page = page;
    this.continueButton = page.getByRole('button', { name: 'Proceed to delivery method' });
  }

  async selectDelivery(method) {
    await this.page.getByRole('row').filter({ hasText: method }).getByRole('radio').check();
  }

  async continue() {
    await this.continueButton.click();
  }
}