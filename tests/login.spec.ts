import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test('Verify login functionality', async ({ page }) => {

    const loginPage = new LoginPage(page);

    await loginPage.open();

    await loginPage.login('Admin', 'admin123');

    await expect(page).toHaveURL(/dashboard/);
    
});
test('Verify login functionality for invalid username', async ({ page }) => {

    const loginPage = new LoginPage(page);

    await loginPage.open();

    await loginPage.login('gopi', 'admin123');

   
    
});
test('Verify login functionality for invalid password', async ({ page }) => {

    const loginPage = new LoginPage(page);

    await loginPage.open();

    await loginPage.login('gopi', 'password');

   
    
});