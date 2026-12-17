export class PaymentPage {
  constructor(page) {
    this.page = page;
    this.addNewCardButton = page.getByRole('button', { name: /Add new card/ });
    this.nameInput = page.getByRole('textbox', { name: 'Name' });
    this.cardNumberInput = page.getByRole('spinbutton', { name: 'Card Number' });
    this.expiryMonthSelect = page.getByLabel('Expiry Month');
    this.expiryYearSelect = page.getByLabel('Expiry Year');
    this.submitButton = page.getByRole('button', { name: 'Submit' });
    this.continueButton = page.getByRole('button', { name: 'Proceed to review' });
  }

  async addCard(card) {
    await this.addNewCardButton.click();
    await this.nameInput.fill(card.name);
    await this.cardNumberInput.fill(card.number);
    await this.expiryMonthSelect.selectOption(card.month);
    await this.expiryYearSelect.selectOption(card.year);
    await this.submitButton.click();
  }

  async selectCard(lastDigits) {
    await this.page.getByRole('row').filter({ hasText: lastDigits }).getByRole('radio').check();
  }

  async continue() {
    await this.continueButton.click();
  }
}