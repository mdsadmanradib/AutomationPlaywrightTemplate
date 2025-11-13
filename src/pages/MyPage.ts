import BasePage from './BasePage';
import { Page, Locator } from '@playwright/test';

/**
 * Page Object for the main Dashboard (My Page).
 */
export default class MyPage extends BasePage {
  // Locators
  readonly title: Locator;

  constructor(page: Page) {
    super(page);

    // Initialize Locators
    this.title = page.locator('span#TitleAndHelpBar_SpanPageTitle');
  }

  /**
   * Waits for the page to be loaded and returns the page title.
   * @returns The text content of the page title.
   */
  async getPageTitle() {
    await this.title.waitFor();
    return this.title.textContent();
  }
}
