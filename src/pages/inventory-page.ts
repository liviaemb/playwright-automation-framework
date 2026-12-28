import type { Page } from "@playwright/test";

export class InventoryPage {
  constructor(private readonly page: Page) {}

  get title() { return this.page.getByTestId("title"); }
  get inventoryItems() { return this.page.getByTestId("inventory-item"); }
}
