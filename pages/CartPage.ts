import { expect, Locator, Page } from '@playwright/test';

export class CartPage {
  readonly page: Page;
  readonly cartItems: Locator;
  readonly placeOrderButton: Locator;
  readonly orderModal: Locator;
  
  // Checkout Form
  readonly nameInput: Locator;
  readonly countryInput: Locator;
  readonly cityInput: Locator;
  readonly cardInput: Locator;
  readonly monthInput: Locator;
  readonly yearInput: Locator;
  readonly purchaseButton: Locator;
  
  // Success Confirmation
  readonly confirmationAlert: Locator;
  readonly confirmationMessage: Locator;
  readonly okButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.cartItems = page.locator('#tbodyid > tr');
    this.placeOrderButton = page.getByRole('button', { name: 'Place Order' });
    this.orderModal = page.locator('#orderModal');

    // Checkout Form Locators
    this.nameInput = page.locator('#name');
    this.countryInput = page.locator('#country');
    this.cityInput = page.locator('#city');
    this.cardInput = page.locator('#card');
    this.monthInput = page.locator('#month');
    this.yearInput = page.locator('#year');
    this.purchaseButton = page.getByRole('button', { name: 'Purchase' });

    // Confirmation Alert
    this.confirmationAlert = page.locator('.sweet-alert');
    this.confirmationMessage = page.locator('.sweet-alert > h2');
    this.okButton = page.getByRole('button', { name: 'OK' });
  }

  async verifyProductInCart(productName: string) {
    await expect(this.cartItems.first()).toBeVisible();
    await expect(this.cartItems.first().locator('td').nth(1)).toHaveText(productName);
  }

  async clickPlaceOrder() {
    await this.placeOrderButton.click();
    await expect(this.orderModal).toBeVisible();
  }

  async fillOrderForm(data: { name: string; country: string; city: string; card: string; month: string; year: string }) {
    await this.nameInput.fill(data.name);
    await this.countryInput.fill(data.country);
    await this.cityInput.fill(data.city);
    await this.cardInput.fill(data.card);
    await this.monthInput.fill(data.month);
    await this.yearInput.fill(data.year);
  }

  async submitOrder() {
    await this.purchaseButton.click();
  }

  async verifyPurchaseSuccess() {
    await expect(this.confirmationAlert).toBeVisible();
    await expect(this.confirmationMessage).toHaveText('Thank you for your purchase!');
  }

  async closeConfirmation() {
    await this.okButton.click();
  }
}
