import { expect, Locator, Page } from '@playwright/test';

export class ProductPage {
  readonly page: Page;
  readonly productNameHeading: Locator;
  readonly addToCartButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.productNameHeading = page.locator('h2.name');
    this.addToCartButton = page.getByRole('link', { name: 'Add to cart' });
  }

  async addToCart() {
    await this.addToCartButton.click();
  }

  async verifyProductName(name: string) {
    await expect(this.productNameHeading).toHaveText(name);
  }
}
