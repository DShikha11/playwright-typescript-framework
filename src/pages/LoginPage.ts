import type { Locator, Page } from '@playwright/test';

export class LoginPage {
  readonly error: Locator;

  constructor(private readonly page: Page) {
    this.error = page.locator('#login-error');
  }

  async open(): Promise<void> {
    await this.page.goto('/');
  }

  async signIn(username: string, password: string): Promise<void> {
    await this.page.getByLabel('Username').fill(username);
    await this.page.getByLabel('Password').fill(password);
    await this.page.getByRole('button', { name: 'Sign in' }).click();
  }
}
