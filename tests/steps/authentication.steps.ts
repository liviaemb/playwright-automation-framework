import { appConfig } from "../../src/config/environment.js";
import { Given, When, Then, expect } from "../../src/fixtures/test.js";

Given("the shopper opens the SauceDemo login page", async ({ loginPage }) => {
  await loginPage.open();
  await expect(loginPage.loginButton).toBeVisible();
});

When("the shopper signs in with the standard demo account", async ({ loginPage }) => {
  const user = appConfig.users.standard;
  await loginPage.signIn(user.username, user.password);
});

Then("the product catalog should be visible", async ({ page, inventoryPage }) => {
  await expect(page).toHaveURL(/\/inventory\.html(?:\?.*)?$/);
  await expect(inventoryPage.title).toHaveText("Products");
  await expect(inventoryPage.inventoryItems.first()).toBeVisible();
});
