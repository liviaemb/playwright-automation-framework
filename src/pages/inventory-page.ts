import type { Page } from "@playwright/test";

export class InventoryPage {
  constructor(private readonly page: Page) {}

  readonly title = this.page.getByTestId("title");
  readonly inventoryItems = this.page.getByTestId("inventory-item");
}
