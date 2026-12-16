export class NavBar {
  constructor(page) {
    this.page = page;
    this.accountButton = page.locator('#navbarAccount');
    this.logoutButton = page.locator('#navbarLogoutButton');
    this.loginButton = page.locator('#navbarLoginButton');
  }

  async openAccountMenu() {
    await this.accountButton.click();
  }

  async logout() {
    await this.openAccountMenu();
    await this.logoutButton.click();
  }
}