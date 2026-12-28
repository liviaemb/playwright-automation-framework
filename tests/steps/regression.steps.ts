import { appConfig } from "../../src/config/environment.js";
import { When, Then, expect } from "../../src/fixtures/test.js";

const usernameByAccount: Record<string, string> = {
  empty: "",
  standard: appConfig.users.standard.username,
  invalid: appConfig.users.invalid.username,
};

const passwordByMode: Record<string, string> = {
  empty: "",
  valid: appConfig.users.standard.password,
  incorrect: "intentionally-invalid-demo-password",
  invalid: appConfig.users.invalid.password,
};

When(
  "the shopper signs in with account {string} and password mode {string}",
  async ({ loginPage }, account: string, passwordMode: string) => {
    if (!(account in usernameByAccount) || !(passwordMode in passwordByMode)) {
      throw new Error("Unsupported demonstration account or password mode");
    }
    await loginPage.signIn(usernameByAccount[account], passwordByMode[passwordMode]);
  },
);

Then("the login form should display {string}", async ({ loginPage }, message: string) => {
  await expect(loginPage.errorMessage).toContainText(message);
});

When(
  "the shopper submits customer details {string} {string} {string}",
  async (
    { checkoutPage },
    firstName: string,
    lastName: string,
    postalCode: string,
  ) => {
    const toValue = (value: string) => (value === "empty" ? "" : value);
    await checkoutPage.enterCustomer({
      firstName: toValue(firstName),
      lastName: toValue(lastName),
      postalCode: toValue(postalCode),
    });
    await checkoutPage.continue();
  },
);
