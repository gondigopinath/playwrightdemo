import { Page, Locator } from '@playwright/test';

export class LoginPage {

    readonly page: Page;
    readonly username: Locator;
    readonly password: Locator;
    readonly loginButton: Locator;
    readonly createaccountlink:Locator;

    constructor(page: Page) {

        this.page = page;

        this.username = page.locator('#username');
        this.password = page.locator('#password');
        this.loginButton = page.locator('#login');
        this.createaccountlink =page.locator('#createaccountlink');
  
    }

    async open(): Promise<void> {

        await this.page.goto('https://your-application-url.com');
        

    }

    async login(username: string, password: string): Promise<void> {

        await this.username.fill(username);
        await this.password.fill(password);
        await this.loginButton.click();

    }

    async createaccount():Promise<void>{
        await this.createaccountlink.click();
    }


}