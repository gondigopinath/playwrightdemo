import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test('Verify login functionality', async ({ page }) => {

    const loginPage = new LoginPage(page);

    //login

    await loginPage.open();

    await loginPage.login('your_username', 'your_password');

    await expect(page).toHaveURL(/dashboard/);
    await loginPage.createaccount();
});