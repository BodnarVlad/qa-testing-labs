import type { Page } from '@playwright/test';

type CheckoutDetails = { firstName: string; lastName: string; postalCode: string };

export class CheckoutPage {
  constructor(private readonly page: Page) {}

  async fillDetails(details: CheckoutDetails) {
    await this.page.getByTestId('firstName').fill(details.firstName);
    await this.page.getByTestId('lastName').fill(details.lastName);
    await this.page.getByTestId('postalCode').fill(details.postalCode);
    await this.page.getByTestId('continue').click();
  }

  async finish() {
    await this.page.getByTestId('finish').click();
  }

  confirmation() {
    return this.page.getByTestId('complete-header');
  }
}
