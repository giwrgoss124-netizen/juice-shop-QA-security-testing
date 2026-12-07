export class HomePage {
  constructor(page) {
    this.page = page;
    this.closeWelcomeButton = page.getByRole('button', { name: 'Close Welcome Banner' });
    this.acceptCookiesButton = page.getByRole('button', { name: 'dismiss cookie message' });
    this.appleJuice = page.getByText('Apple Juice (1000ml)');
  }

  async goto() {
    await this.page.goto('/');
  }

  async dismissPopups() {
    await this.closeWelcomeButton.click();
    await this.acceptCookiesButton.click();
  }
}