import BasePage from './BasePage';
import { Page, Locator } from '@playwright/test';

/**
 * Page Object for common elements across the site (e.g., header, footer).
 */
export default class CommonPage extends BasePage {
  // Locators
  readonly logoutButton: Locator;

  constructor(page: Page) {
    super(page);

    // Initialize Locators
    this.logoutButton = page.locator('//a[normalize-space(text())="Logout"]')
  }

  /**
   * Logs the user out of the application.
   * Handles the confirmation dialog.
   */
  async logout() {
    await this.logoutButton.waitFor({ state: 'visible', timeout: 10000 });

    // Automatically accept the next dialog (confirmation popup)
    this.page.once('dialog', async (dialog) => {
      console.log(`Dialog message: ${dialog.message()}`);
      await dialog.accept();
    });

    // Click logout
    await this.logoutButton.click({ force: true });
  }
}
