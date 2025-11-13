// 1. Import 'test' from your NEW fixture file
import { test, expect } from './fixtures/authfixtures';
// 2. Use correct relative path for your Page
import MyPage from '../pages/MyPage';

// 3. No need for beforeAll or afterAll! The fixture does it.

test('successful login', async ({ loggedInPage }) => {
  // 'loggedInPage' is ALREADY logged in.
  // We just need to verify we are on the right page.
  const mypage = new MyPage(loggedInPage);
  // 4. Use the correct function name
  const title = await mypage.getPageTitle();
  expect(title).toContain('My Page');
});

test('successful logout', async ({ loggedInPage, commonPage }) => {
  // The 'commonPage' fixture is also available
  await commonPage.logout();
  await expect(loggedInPage).toHaveURL(/.*login/);
});
