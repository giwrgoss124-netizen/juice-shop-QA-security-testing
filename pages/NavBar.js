export class NavBar {
  constructor(page) {
    this.page = page;
    this.accountButton = page.locator('#navbarAccount');
    this.logoutButton = page.locator('#navbarLogoutButton');
    this.loginButton = page.locator('#navbarLoginButton');
    this.searchIcon = page.locator('#searchQuery');
    this.searchInput = page.locator('#searchQuery input');
  }

  async openAccountMenu() {
    await this.accountButton.click();
  }

  async logout() {
    await this.openAccountMenu();
    await this.logoutButton.click();
  }

  async search(term) {
    await this.searchIcon.click();
    await this.searchInput.fill(term);
    await this.searchInput.press('Enter');
  }
}