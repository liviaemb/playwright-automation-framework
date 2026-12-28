import { test as base, createBdd } from "playwright-bdd";
import { expect } from "@playwright/test";
import { LoginPage } from "../pages/login-page.js";
import { InventoryPage } from "../pages/inventory-page.js";
import { CartPage } from "../pages/cart-page.js";
import { CheckoutPage } from "../pages/checkout-page.js";

type Pages = {
  loginPage: LoginPage;
  inventoryPage: InventoryPage;
  cartPage: CartPage;
  checkoutPage: CheckoutPage;
};

export const test = base.extend<Pages>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  inventoryPage: async ({ page }, use) => {
    await use(new InventoryPage(page));
  },
  cartPage: async ({ page }, use) => {
    await use(new CartPage(page));
  },
  checkoutPage: async ({ page }, use) => {
    await use(new CheckoutPage(page));
  },
});

export const { Given, When, Then } = createBdd(test);
export { expect };
