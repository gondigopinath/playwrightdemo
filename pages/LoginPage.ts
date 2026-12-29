import { Page, Locator } from '@playwright/test';

export class LoginPage {

    readonly page: Page;
    readonly username: Locator;
    readonly password: Locator;
    readonly loginButton: Locator;
    readonly errormessage: Locator;

    constructor(page: Page) {

        this.page = page;

        this.username = page.getByPlaceholder("Username");
        this.password = page.getByPlaceholder("Password");
        this.loginButton =page.getByRole('button', { name: /login/i });
        this.errormessage =page.locator('Invalid credentials');
  
    }

    async open(): Promise<void> {

        await this.page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
        

    }

    async login(username: string, password: string): Promise<void> {

        await this.username.fill(username);
        await this.password.fill(password);
        await this.loginButton.click();

    }

    


}