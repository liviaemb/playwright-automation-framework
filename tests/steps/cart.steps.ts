import { Given, When, Then, expect } from "../../src/fixtures/test.js";

Given("the shopper has {string} in the cart", async ({ inventoryPage, cartPage }, name: string) => {
  await inventoryPage.inventoryItems
    .filter({ hasText: name })
    .getByRole("button", { name: "Add to cart" })
    .click();
  await expect(cartPage.badge).toHaveText("1");
});

When("the shopper adds the {string} product to the cart", async ({ inventoryPage }, name: string) => {
  await inventoryPage.inventoryItems
    .filter({ hasText: name })
    .getByRole("button", { name: "Add to cart" })
    .click();
});

When("the shopper opens the cart", async ({ cartPage }) => {
  await cartPage.open();
});

When("the shopper removes {string} from the cart", async ({ cartPage }, name: string) => {
  await cartPage.removeItem(name);
});

When("the shopper continues shopping", async ({ cartPage }) => {
  await cartPage.continueShoppingButton.click();
});

Then("the cart badge should show {int} item", async ({ cartPage }, count: number) => {
  await expect(cartPage.badge).toHaveText(String(count));
});

Then("the cart should contain {int} product(s)", async ({ cartPage }, count: number) => {
  await expect(cartPage.cartItems).toHaveCount(count);
});

Then("the cart should contain {string}", async ({ cartPage }, name: string) => {
  await expect(cartPage.cartItemNames.filter({ hasText: name })).toHaveCount(1);
});

Then("the cart badge should be absent", async ({ cartPage }) => {
  await expect(cartPage.badge).toHaveCount(0);
});

Then("the shopper should return to the cart", async ({ cartPage }) => {
  await expect(cartPage.title).toHaveText("Your Cart");
});
