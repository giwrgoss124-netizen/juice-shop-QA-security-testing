export class AddressPage {
  constructor(page) {
    this.page = page;
    this.addNewAddressButton = page.getByRole('button', { name: 'Add New Address' });
    this.countryInput = page.getByRole('textbox', { name: 'Country' });
    this.nameInput = page.getByRole('textbox', { name: 'Name' });
    this.mobileInput = page.getByRole('spinbutton', { name: 'Mobile Number' });
    this.zipInput = page.getByRole('textbox', { name: 'ZIP Code' });
    this.streetInput = page.getByRole('textbox', { name: 'Address' });
    this.cityInput = page.getByRole('textbox', { name: 'City' });
    this.stateInput = page.getByRole('textbox', { name: 'State' });
    this.submitButton = page.getByRole('button', { name: 'Submit' });
    this.continueButton = page.getByRole('button', { name: 'Continue' });
  }

  async addNewAddress(address) {
    await this.addNewAddressButton.click();
    await this.countryInput.fill(address.country);
    await this.nameInput.fill(address.name);
    await this.mobileInput.fill(address.mobile);
    await this.zipInput.fill(address.zip);
    await this.streetInput.fill(address.street);
    await this.cityInput.fill(address.city);
    await this.stateInput.fill(address.state);
    await this.submitButton.click();
  }

  async selectAddress(name) {
    await this.page.getByRole('row').filter({ hasText: name }).getByRole('radio').check();
  }

  async continue() {
    await this.continueButton.click();
  }
}