import { Page } from '@playwright/test';

/**
 * The base for all Page Objects.
 * Contains common functionality like navigation.
 */
export default class BasePage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  /**
   * Navigates to a specific path relative to the baseURL.
   * @param path The path to navigate to (e.g., '/login')
   */
  async goto(path = '/') {
    // Make sure to set a 'baseURL' in your playwright.config.ts
    await this.page.goto(path);
  }

  /**
   * Takes a screenshot of the current page.
   * @param name The file name for the screenshot.
   */
  async screenshot(name = 'screenshot') {
    return this.page.screenshot({ path: `reports/${name}.png`, fullPage: true });
  }
}
