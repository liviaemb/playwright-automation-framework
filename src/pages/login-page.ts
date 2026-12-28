import type { Page } from "@playwright/test";

export class LoginPage {
  constructor(private readonly page: Page) {}

  get usernameInput() { return this.page.getByTestId("username"); }
  get passwordInput() { return this.page.getByTestId("password"); }
  get loginButton() { return this.page.getByTestId("login-button"); }
  get errorMessage() { return this.page.getByTestId("error"); }

  async open(): Promise<void> {
    await this.page.goto("/");
  }

  async signIn(username: string, password: string): Promise<void> {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  async submitWithoutPassword(username: string): Promise<void> {
    await this.usernameInput.fill(username);
    await this.loginButton.click();
  }
}
