import { When, Then, expect } from "../../src/fixtures/test.js";
import { fictionalCustomer } from "../../src/data/checkout-customer.js";

When("the shopper starts checkout", async ({ cartPage, checkoutPage }) => {
  await cartPage.open();
  await cartPage.checkout();
  await expect(checkoutPage.title).toHaveText("Checkout: Your Information");
});

When("the shopper enters fictional customer details", async ({ checkoutPage }) => {
  await checkoutPage.enterCustomer(fictionalCustomer);
});

When("the shopper continues to the order overview", async ({ checkoutPage }) => {
  await checkoutPage.continue();
});

When("the shopper continues with empty customer information", async ({ checkoutPage }) => {
  await checkoutPage.continue();
});

When("the shopper enters details without last name", async ({ checkoutPage }) => {
  await checkoutPage.enterCustomer({ ...fictionalCustomer, lastName: "" });
  await checkoutPage.continue();
});

When("the shopper enters details without postal code", async ({ checkoutPage }) => {
  await checkoutPage.enterCustomer({ ...fictionalCustomer, postalCode: "" });
  await checkoutPage.continue();
});

When("the shopper cancels checkout", async ({ checkoutPage }) => {
  await checkoutPage.cancelButton.click();
});

When("the shopper finishes the checkout", async ({ checkoutPage }) => {
  await checkoutPage.finishButton.click();
});

Then("the order overview should contain {string}", async ({ checkoutPage }, name: string) => {
  await expect(checkoutPage.title).toHaveText("Checkout: Overview");
  await expect(checkoutPage.summaryItems.filter({ hasText: name })).toHaveCount(1);
});

Then("the checkout should show {string}", async ({ checkoutPage }, message: string) => {
  await expect(checkoutPage.error).toContainText(message);
});

Then("the checkout confirmation should appear", async ({ checkoutPage }) => {
  await expect(checkoutPage.title).toHaveText("Checkout: Complete!");
  await expect(checkoutPage.completionHeader).toHaveText("Thank you for your order!");
});
