import type { Page } from "@playwright/test";

export class InventoryPage {
  constructor(private readonly page: Page) {}

  get title() { return this.page.getByTestId("title"); }
  get inventoryItems() { return this.page.getByTestId("inventory-item"); }
  get productNames() { return this.page.getByTestId("inventory-item-name"); }
  get productPrices() { return this.page.getByTestId("inventory-item-price"); }
  get sortSelector() { return this.page.getByTestId("product-sort-container"); }
  get menuButton() { return this.page.locator("#react-burger-menu-btn"); }
  get logoutLink() { return this.page.locator("#logout_sidebar_link"); }

  async selectSorting(label: string): Promise<void> {
    await this.sortSelector.selectOption({ label });
  }

  async displayedPrices(): Promise<number[]> {
    return (await this.productPrices.allTextContents()).map((value) => {
      const price = Number(value.replace(/[^\d.]/g, ""));
      if (!Number.isFinite(price)) throw new Error(`Invalid displayed price: ${value}`);
      return price;
    });
  }

  async logout(): Promise<void> {
    await this.menuButton.click();
    await this.logoutLink.click();
  }

  async openProduct(name: string): Promise<void> {
    await this.page.getByText(name, { exact: true }).click();
  }

  get backToProducts() { return this.page.getByTestId("back-to-products"); }
}
