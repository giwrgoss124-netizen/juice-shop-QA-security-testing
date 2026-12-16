export class RegisterPage {
  constructor(page) {
    this.page = page;
    this.emailInput = page.locator('#emailControl');
    this.passwordInput = page.locator('#passwordControl');
    this.repeatPasswordInput = page.locator('#repeatPasswordControl');
    this.securityQuestionSelect = page.getByRole('combobox', { name: 'Selection list for the security question' });
    this.securityAnswerInput = page.locator('#securityAnswerControl');
    this.registerButton = page.locator('#registerButton');
  }

  async goto() {
    await this.page.goto('/#/register');
  }

  async fillForm(email, password, repeatPassword, answer) {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.repeatPasswordInput.fill(repeatPassword);
    await this.securityQuestionSelect.click();
    await this.page.getByRole('option').first().click();
    await this.securityAnswerInput.fill(answer);
  }

  async submit() {
    await this.registerButton.click();
  }
}