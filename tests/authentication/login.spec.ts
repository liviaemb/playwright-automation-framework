import { test, expect } from "../../src/fixtures/test.js";
import { demoUsers } from "../../src/data/demo-users.js";

test("Standard user can sign in and view the product catalog", async ({
  page,
  loginPage,
  inventoryPage,
}) => {
  await test.step("Open the public demo login page", async () => {
    await loginPage.open();
    await expect(loginPage.loginButton).toBeVisible();
  });

  await test.step("Sign in with the documented demo user", async () => {
    await loginPage.signIn(demoUsers.standard.username, demoUsers.standard.password);
  });

  await test.step("Verify the user reaches the product catalog", async () => {
    await expect(page).toHaveURL(/\/inventory\.html(?:\?.*)?$/);
    await expect(inventoryPage.title).toHaveText("Products");
    await expect(inventoryPage.inventoryItems.first()).toBeVisible();
  });
});
