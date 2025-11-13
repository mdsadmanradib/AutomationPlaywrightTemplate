import { test, expect } from '@playwright/test';
import LoginPage from '../pages/LoginPage';
import CommonPage from '../pages/CommonPage';
import MyPage from '../pages/MyPage';

const user = { username: 'heisenberg4051', password: 'Enosis123' };

test('successful login', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.navigate();
  await loginPage.loginAs(user);

  const myPage = new MyPage(page);
  await expect(await myPage.getPageTitle()).toContain('My Page');
});

test('successful logout', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const commonPage = new CommonPage(page);

  await loginPage.navigate();
  await loginPage.loginAs(user);

  await commonPage.logout();
  await expect(page).toHaveURL(/login/);
});
