import type { Page } from '@playwright/test';

export class InventoryPage {
  constructor(private readonly page: Page) {}

  title() {
    return this.page.getByTestId('title');
  }

  async addProduct(name: string) {
    const title = this.page.getByText(name, { exact: true });
    const card = this.page.getByTestId('inventory-item').filter({ has: title });
    await card.getByRole('button', { name: 'Add to cart', exact: true }).click();
  }

  cartBadge() {
    return this.page.getByTestId('shopping-cart-badge');
  }

  async openCart() {
    await this.page.getByTestId('shopping-cart-link').click();
  }
}
