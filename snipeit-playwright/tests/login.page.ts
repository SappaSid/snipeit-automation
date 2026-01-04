import { Page, expect } from '@playwright/test';

export class LoginPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async goto() {
    await this.page.goto('https://demo.snipeitapp.com/login');
  }

  async login(username?: string, password?: string) {
    const loginUsername = username || process.env.SNIPEIT_USERNAME || '';
    const loginPassword = password || process.env.SNIPEIT_PASSWORD || '';
    
    await this.page.getByLabel('username').fill(loginUsername);
    await this.page.getByLabel('password').fill(loginPassword);
    await this.page.getByRole('button', { name: 'Login' }).click();
    //await this.page.waitForURL('**/dashboard');
    //await expect(this.page).toHaveURL(/.*dashboard/);
  }
}
