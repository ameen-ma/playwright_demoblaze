import { test, expect } from '../fixtures';
import { generateRandomUsername } from '../utils/helpers';

test.describe('Authentication', () => {
  const randomUsername = process.env.TEST_USERNAME || generateRandomUsername();
  const password = process.env.TEST_PASSWORD || 'password123';

  test('should allow a new user to sign up', async ({ page, homePage }) => {
    await homePage.goto();

    page.once('dialog', async dialog => {
      expect(dialog.message()).toContain('Sign up successful.');
      await dialog.accept();
    });

    await homePage.completeSignUp(randomUsername, password);
    await homePage.signupButton.click();
  });

  test('should allow an existing user to log in', async ({ page, homePage }) => {
    const testUser = process.env.TEST_USERNAME || generateRandomUsername('testuser_auth');
    
    await homePage.goto();

    // First ensure the user exists (handle sign up silently)
    const dialogPromise = page.waitForEvent('dialog');
    await homePage.completeSignUp(testUser, password);
    await homePage.signupButton.click();
    const dialog = await dialogPromise;
    await dialog.accept();

    // Now proceed to log in
    await page.reload();
    
    await homePage.completeLogIn(testUser, password);

    // Verify user is logged in
    await expect(homePage.loggedInUser).toContainText(`Welcome ${testUser}`);
    await expect(homePage.logoutLink).toBeVisible();
  });
});
