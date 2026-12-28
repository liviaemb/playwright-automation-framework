import type { Page } from "@playwright/test";

export type CustomerDetails = {
  firstName: string;
  lastName: string;
  postalCode: string;
};

export class CheckoutPage {
  constructor(private readonly page: Page) {}

  get title() { return this.page.getByTestId("title"); }
  get firstName() { return this.page.getByTestId("firstName"); }
  get lastName() { return this.page.getByTestId("lastName"); }
  get postalCode() { return this.page.getByTestId("postalCode"); }
  get continueButton() { return this.page.getByTestId("continue"); }
  get cancelButton() { return this.page.getByTestId("cancel"); }
  get error() { return this.page.getByTestId("error"); }
  get finishButton() { return this.page.getByTestId("finish"); }
  get summaryItems() { return this.page.getByTestId("inventory-item"); }
  get completionHeader() { return this.page.getByTestId("complete-header"); }
  get backHomeButton() { return this.page.getByTestId("back-to-products"); }

  async enterCustomer(details: CustomerDetails): Promise<void> {
    await this.firstName.fill(details.firstName);
    await this.lastName.fill(details.lastName);
    await this.postalCode.fill(details.postalCode);
  }

  async continue(): Promise<void> {
    await this.continueButton.click();
  }
}
