import type { Page } from "@playwright/test";

export class LoginPage {
  constructor(private readonly page: Page) {}

  readonly usernameInput = this.page.getByTestId("username");
  readonly passwordInput = this.page.getByTestId("password");
  readonly loginButton = this.page.getByTestId("login-button");

  async open(): Promise<void> {
    await this.page.goto("/");
  }

  async signIn(username: string, password: string): Promise<void> {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }
}
