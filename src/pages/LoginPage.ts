import BasePage from './BasePage';
import { Page, Locator } from '@playwright/test';

/**
 * Page Object for the Login screen.
 */
export default class LoginPage extends BasePage {
  // Locators
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly continueButton: Locator;
  readonly loginButton: Locator;

  constructor(page: Page) {
    super(page);

    // Initialize Locators
    this.usernameInput = page.locator('input[placeholder="Username"]');
    this.passwordInput = page.locator('input[placeholder="Password"]');
    this.continueButton = page.locator('a[id="btnLogin"]');
    this.loginButton = page.locator('a[id="aLogin"]');
  }
  async navigate() {
    await this.goto('/login');
  }

  /**
   * Logs in a user with the given credentials.
   * @param user An object with username and password.
   */
  async loginAs(user: { username: string; password: string }) {
    await this.usernameInput.fill(user.username);
    await this.continueButton.click();
    await this.passwordInput.fill(user.password);
    await this.loginButton.click();
  }
}
