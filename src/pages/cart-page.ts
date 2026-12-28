import type { Page } from "@playwright/test";

export class CartPage {
  constructor(private readonly page: Page) {}

  get cartLink() { return this.page.getByTestId("shopping-cart-link"); }
  get badge() { return this.page.getByTestId("shopping-cart-badge"); }
  get cartItems() { return this.page.getByTestId("inventory-item"); }
  get cartItemNames() { return this.page.getByTestId("inventory-item-name"); }
  get checkoutButton() { return this.page.getByTestId("checkout"); }
  get continueShoppingButton() { return this.page.getByTestId("continue-shopping"); }
  get title() { return this.page.getByTestId("title"); }

  async open(): Promise<void> {
    await this.cartLink.click();
  }

  async removeItem(product: string): Promise<void> {
    const item = this.cartItems.filter({ hasText: product });
    await item.getByRole("button", { name: "Remove" }).click();
  }

  async checkout(): Promise<void> {
    await this.checkoutButton.click();
  }
}
