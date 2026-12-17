export class OrderSummaryPage {
  constructor(page) {
    this.page = page;
    this.placeOrderButton = page.getByRole('button', { name: 'Complete your purchase' });
    this.confirmationHeading = page.getByRole('heading', { name: 'Thank you for your purchase!' });
  }

  async placeOrder() {
    await this.placeOrderButton.click();
  }
}