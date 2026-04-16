import { test, expect } from '../fixtures';

test.describe('Shopping and Purchase Flow', () => {
  test('should add a product to the cart and complete purchase', async ({ page, homePage, productPage, cartPage }) => {
    await homePage.goto();

    // 1. Browse and Select a Product
    const productName = await homePage.clickFirstProduct();

    // Verify product page
    await productPage.verifyProductName(productName);
    
    // 2. Add to Cart
    page.once('dialog', async dialog => {
      expect(dialog.message()).toContain('Product added');
      await dialog.accept();
    });
    
    await productPage.addToCart();

    // Wait a bit for the cart to update in background
    await page.waitForTimeout(1000);

    // 3. Go to Cart
    await homePage.cartLink.click();
    
    // Verify product is in the cart
    await cartPage.verifyProductInCart(productName);

    // 4. Checkout
    await cartPage.clickPlaceOrder();
    
    // Fill checkout form
    await cartPage.fillOrderForm({
      name: 'Test User',
      country: 'United States',
      city: 'New York',
      card: '1234567812345678',
      month: '12',
      year: '2030'
    });

    // Submit order
    await cartPage.submitOrder();

    // Verify success modal
    await cartPage.verifyPurchaseSuccess();
    
    // Click OK to close confirmation
    await cartPage.closeConfirmation();
  });
});
