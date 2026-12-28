import { test as base, expect } from "@playwright/test";
import { LoginPage } from "../pages/login-page.js";
import { InventoryPage } from "../pages/inventory-page.js";

type Pages = {
  loginPage: LoginPage;
  inventoryPage: InventoryPage;
};

export const test = base.extend<Pages>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  inventoryPage: async ({ page }, use) => {
    await use(new InventoryPage(page));
  },
});

export { expect };
