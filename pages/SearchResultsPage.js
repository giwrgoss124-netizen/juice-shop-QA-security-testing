export class SearchResultsPage {
  constructor(page) {
    this.page = page;
    this.noResultsMessage = page.getByText('No results found');
  }

  product(name) {
    return this.page.getByText(name, { exact: true });
  }

  async addToBasket(name) {
   await this.page
    .locator('mat-card')
    .filter({ hasText: name })
    .getByRole('button', { name: 'Add to Basket' })
    .click();
  }
}