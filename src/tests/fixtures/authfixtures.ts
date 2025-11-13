import { test as base, Page, expect } from '@playwright/test';

// 1. Use relative paths from this file's location (src/tests/fixtures/)
//    - ../../ goes up to the 'src' folder
//    - pages/ goes into the 'pages' folder
import LoginPage from '../../pages/LoginPage';
import CommonPage from '../../pages/CommonPage';

// --- Fixture Types ---
// FIX: Separate test-scoped and worker-scoped fixtures
type TestFixtures = {
  commonPage: CommonPage;
};

type WorkerFixtures = {
  loggedInPage: Page;
};

// --- Test User ---
const user = { username: 'heisenberg4051', password: 'Enosis123' };

// --- Fixture Definitions ---
// FIX: Pass both fixture types to base.extend
export const test = base.extend<TestFixtures, WorkerFixtures>({
  /**
   * Worker-scoped fixture that logs in ONCE per file.
   * It provides a logged-in page to every test.
   */
  loggedInPage: [
    async ({ browser }, use) => {
      const context = await browser.newContext({
        permissions: ['clipboard-read', 'clipboard-write'],
      });
      const page = await context.newPage();
      const loginPage = new LoginPage(page);

      await loginPage.navigate();

      // Log in using your LoginPage's method
      await loginPage.loginAs(user);

      // Provide the logged-in page to the tests
      await use(page);

      // --- Cleanup (runs after all tests in the file) ---
      try {
        if (!page.isClosed()) {
          await page.bringToFront();
          const commonPage = new CommonPage(page);

          // --- FIX ---
          // Check if the logout button is visible *before* trying to click it.
          // This prevents an error if a test (like 'successful logout')
          // has already logged the user out.
          const isLogoutButtonVisible = await commonPage.logoutButton.isVisible();
          if (isLogoutButtonVisible) {
            await commonPage.logout();
          }
        }
      } catch (e) {
        console.warn('Worker logout skipped:', e);
      }
      await page.close().catch(() => {});
      await context.close().catch(() => {});
    },
    { scope: 'worker' } // This is the magic!
  ],

  /**
   * Test-scoped fixture to provide an instance of CommonPage.
   */
  commonPage: async ({ loggedInPage }, use) => {
    const commonPage = new CommonPage(loggedInPage);
    await use(commonPage);
  },
});

export { expect };

