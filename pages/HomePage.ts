import { expect, Locator, Page } from '@playwright/test';

export class HomePage {
  readonly page: Page;

  // Header Links
  readonly homeLink: Locator;
  readonly cartLink: Locator;
  readonly loginLink: Locator;
  readonly signupLink: Locator;
  readonly logoutLink: Locator;
  readonly loggedInUser: Locator;

  // Categories
  readonly categoriesLink: Locator;
  readonly phonesLink: Locator;
  readonly laptopsLink: Locator;
  readonly monitorsLink: Locator;

  // Products
  readonly productCards: Locator;
  readonly firstProductLink: Locator;

  // Modals
  readonly signupModal: Locator;
  readonly signUsernameInput: Locator;
  readonly signPasswordInput: Locator;
  readonly signupButton: Locator;

  readonly loginModal: Locator;
  readonly loginUsernameInput: Locator;
  readonly loginPasswordInput: Locator;
  readonly loginButton: Locator;

  constructor(page: Page) {
    this.page = page;

    // Header Links
    this.homeLink = page.getByRole('link', { name: 'Home' }).first();
    this.cartLink = page.getByRole('link', { name: 'Cart', exact: true });
    this.loginLink = page.getByRole('link', { name: 'Log in' });
    this.signupLink = page.getByRole('link', { name: 'Sign up' });
    this.logoutLink = page.getByRole('link', { name: 'Log out' });
    this.loggedInUser = page.locator('#nameofuser');

    // Categories
    this.categoriesLink = page.getByRole('link', { name: 'CATEGORIES' });
    this.phonesLink = page.getByRole('link', { name: 'Phones' });
    this.laptopsLink = page.getByRole('link', { name: 'Laptops' });
    this.monitorsLink = page.getByRole('link', { name: 'Monitors' });

    // Products
    this.productCards = page.locator('.card-title');
    this.firstProductLink = page.locator('.card-title > a').first();

    // Sign Up Modal
    this.signupModal = page.locator('#signInModal');
    this.signUsernameInput = page.locator('#sign-username');
    this.signPasswordInput = page.locator('#sign-password');
    this.signupButton = page.getByRole('button', { name: 'Sign up' });

    // Log In Modal
    this.loginModal = page.locator('#logInModal');
    this.loginUsernameInput = page.locator('#loginusername');
    this.loginPasswordInput = page.locator('#loginpassword');
    this.loginButton = page.getByRole('button', { name: 'Log in' });
  }

  async goto() {
    await this.page.goto('/');
  }

  async clickFirstProduct() {
    const productName = await this.firstProductLink.innerText();
    await this.firstProductLink.click();
    return productName;
  }

  async completeSignUp(username: string, password: string) {
    await this.signupLink.click();
    await expect(this.signupModal).toBeVisible();
    await this.signUsernameInput.fill(username);
    await this.signPasswordInput.fill(password);
  }

  async completeLogIn(username: string, password: string) {
    await this.loginLink.click();
    await expect(this.loginModal).toBeVisible();
    await this.loginUsernameInput.fill(username);
    await this.loginPasswordInput.fill(password);
    await this.loginButton.click();
  }
}
