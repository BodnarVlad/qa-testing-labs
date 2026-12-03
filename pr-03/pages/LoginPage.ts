import type { Page } from '@playwright/test';

export class LoginPage {
  constructor(private readonly page: Page) {}

  async open() {
    await this.page.goto('/');
  }

  async signIn(username: string, password: string) {
    await this.page.getByTestId('username').fill(username);
    await this.page.getByTestId('password').fill(password);
    await this.submit();
  }

  async submit() {
    await this.page.getByTestId('login-button').click();
  }

  error() {
    return this.page.getByTestId('error');
  }
}
