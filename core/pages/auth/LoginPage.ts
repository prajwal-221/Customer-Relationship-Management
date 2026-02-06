import { Page, Locator } from '@playwright/test';

export class LoginPage {
  constructor(private readonly page: Page) {}

  emailInput(): Locator {
    return this.page.getByLabel('Email');
  }

  passwordInput(): Locator {
    return this.page.getByLabel('Password');
  }

  loginButton(): Locator {
    return this.page.getByRole('button', { name: /log in/i });
  }

  async goto() {
    await this.page.goto('/login');
  }

  async login(email: string, password: string) {
    await this.emailInput().fill(email);
    await this.passwordInput().fill(password);
    await this.loginButton().click();
  }
}
