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

  async logout(hasTouch: boolean): Promise<void> {
    // SauceDemo applies hidden after the initial closing transition. Opening earlier can hide an open menu.
    await this.page.locator('.bm-menu-wrap[aria-hidden="true"][hidden]').waitFor({ state: "attached" });
    if (hasTouch) await this.menuButton.tap();
    else await this.menuButton.click();
    await this.logoutLink.waitFor({ state: "visible" });
    if (hasTouch) await this.logoutLink.tap();
    else await this.logoutLink.click();
  }

  async openProduct(name: string): Promise<void> {
    await this.page.getByText(name, { exact: true }).click();
  }

  get backToProducts() { return this.page.getByTestId("back-to-products"); }
}
