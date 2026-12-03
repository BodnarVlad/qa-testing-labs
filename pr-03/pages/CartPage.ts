import type { Page } from '@playwright/test';

export class CartPage {
  constructor(private readonly page: Page) {}

  products() {
    return this.page.getByTestId('inventory-item-name');
  }

  async checkout() {
    await this.page.getByTestId('checkout').click();
  }
}
