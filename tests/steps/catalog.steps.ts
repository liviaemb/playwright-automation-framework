import { When, Then, expect } from "../../src/fixtures/test.js";

Then("the product catalog should contain six items", async ({ inventoryPage }) => {
  await expect(inventoryPage.inventoryItems).toHaveCount(6);
});

When("the shopper selects the {string} sorting option", async ({ inventoryPage }, label: string) => {
  await inventoryPage.selectSorting(label);
});

Then("the products should be sorted by name ascending", async ({ inventoryPage }) => {
  const names = await inventoryPage.productNames.allTextContents();
  expect(names).toEqual([...names].sort((a, b) => a.localeCompare(b, "en")));
});

Then("the products should be sorted by name descending", async ({ inventoryPage }) => {
  const names = await inventoryPage.productNames.allTextContents();
  expect(names).toEqual([...names].sort((a, b) => b.localeCompare(a, "en")));
});

Then("the products should be sorted by price ascending", async ({ inventoryPage }) => {
  const prices = await inventoryPage.displayedPrices();
  expect(prices).toEqual([...prices].sort((a, b) => a - b));
});

Then("the products should be sorted by price descending", async ({ inventoryPage }) => {
  const prices = await inventoryPage.displayedPrices();
  expect(prices).toEqual([...prices].sort((a, b) => b - a));
});

When("the shopper opens the {string} product", async ({ inventoryPage }, name: string) => {
  await inventoryPage.openProduct(name);
});

When("the shopper returns to the product catalog", async ({ inventoryPage }) => {
  await inventoryPage.backToProducts.click();
});

Then("the {string} product details should be visible", async ({ page, inventoryPage }, name: string) => {
  await expect(page).toHaveURL(/\/inventory-item\.html\?id=\d+$/);
  await expect(inventoryPage.backToProducts).toBeVisible();
  await expect(inventoryPage.productNames).toHaveText(name);
});
