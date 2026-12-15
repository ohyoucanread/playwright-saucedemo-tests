import { Page } from "@playwright/test";

export class InventoryPage {
  readonly page: Page;
  constructor(page: Page) {
    this.page = page;
  }

  async sortBy(option: string) {
    await this.page.getByTestId("product-sort-container").selectOption(option);
  }
  async addProduct(productName: string) {
    await this.page
      .getByTestId("inventory-item")
      .filter({ hasText: productName })
      .getByRole("button", { name: "Add to cart" })
      .click();
  }
}
