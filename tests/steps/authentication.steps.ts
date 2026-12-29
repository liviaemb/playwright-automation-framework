import { appConfig } from "../../src/config/environment.js";
import { Given, When, Then, expect } from "../../src/fixtures/test.js";

Given("the shopper opens the SauceDemo login page", async ({ loginPage }) => {
  await loginPage.open();
  await expect(loginPage.loginButton).toBeVisible();
});

Given("the shopper is signed in with the standard demo account", async ({ loginPage, inventoryPage }) => {
  await loginPage.open();
  await loginPage.signIn(appConfig.users.standard.username, appConfig.users.standard.password);
  await expect(inventoryPage.title).toHaveText("Products");
});

When("the shopper signs in with the standard demo account", async ({ loginPage }) => {
  await loginPage.signIn(appConfig.users.standard.username, appConfig.users.standard.password);
});

When("the shopper signs in with invalid demo credentials", async ({ loginPage }) => {
  await loginPage.signIn(appConfig.users.invalid.username, appConfig.users.invalid.password);
});

When("the shopper signs in with the locked demo account", async ({ loginPage }) => {
  await loginPage.signIn(appConfig.users.locked.username, appConfig.users.locked.password);
});

When("the shopper submits the login form without a password", async ({ loginPage }) => {
  await loginPage.submitWithoutPassword(appConfig.users.standard.username);
});

When("the shopper logs out", async ({ inventoryPage, hasTouch }) => {
  await inventoryPage.logout(hasTouch);
});

Then("the product catalog should be visible", async ({ page, inventoryPage }) => {
  await expect(page).toHaveURL(/\/inventory\.html(?:\?.*)?$/);
  await expect(inventoryPage.title).toHaveText("Products");
  await expect(inventoryPage.inventoryItems.first()).toBeVisible();
});

Then("the incorrect credentials error should be displayed", async ({ loginPage }) => {
  await expect(loginPage.errorMessage).toContainText("Username and password do not match");
});

Then("the locked account error should be displayed", async ({ loginPage }) => {
  await expect(loginPage.errorMessage).toContainText("Sorry, this user has been locked out.");
});

Then("the missing password error should be displayed", async ({ loginPage }) => {
  await expect(loginPage.errorMessage).toContainText("Password is required");
});

Then("the shopper should return to the login page", async ({ page, loginPage }) => {
  await expect(page).toHaveURL(/www\.saucedemo\.com\/?$/);
  await expect(loginPage.loginButton).toBeVisible();
});
