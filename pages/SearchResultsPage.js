export class SearchResultsPage {
  constructor(page) {
    this.page = page;
    this.noResultsMessage = page.getByText('No results found');
  }

  product(name) {
    return this.page.getByText(name, { exact: true });
  }
}