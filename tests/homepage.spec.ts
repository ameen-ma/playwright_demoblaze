import { test, expect } from '../fixtures';

test.describe('Demoblaze Homepage Verification', () => {
  test('should load homepage and verify key elements', async ({ page, homePage }) => {
    // Navigate to homepage
    await homePage.goto();

    // Verify title
    await expect(page).toHaveTitle(/STORE/);

    // Verify navbar components
    await expect(page.locator('#nava')).toBeVisible(); // Brand logo/name
    await expect(homePage.homeLink).toBeVisible();
    await expect(homePage.cartLink).toBeVisible();
    await expect(homePage.loginLink).toBeVisible();
    await expect(homePage.signupLink).toBeVisible();

    // Verify categories are visible
    await expect(homePage.categoriesLink).toBeVisible();
    await expect(homePage.phonesLink).toBeVisible();
    await expect(homePage.laptopsLink).toBeVisible();
    await expect(homePage.monitorsLink).toBeVisible();

    // Verify at least one product is loaded in the grid
    await expect(homePage.productCards.first()).toBeVisible();
    
    // Check if multiple items are displayed
    const count = await homePage.productCards.count();
    expect(count).toBeGreaterThan(0);
  });
});
