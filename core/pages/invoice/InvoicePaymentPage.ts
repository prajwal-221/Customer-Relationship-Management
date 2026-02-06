import { Page, Locator } from '@playwright/test';

export class InvoicePaymentPage {
  constructor(private readonly page: Page) {}

  amountInput(): Locator {
    return this.page.getByLabel('Amount');
  }

  paymentModeSelect(): Locator {
    return this.page.getByLabel('payment Mode');
  }

  recordPaymentButton(): Locator {
    return this.page.getByRole('button', { name: /record payment/i });
  }

  async fillAmount(amount: number) {
    await this.amountInput().fill(String(amount));
  }

  async selectPaymentMode(name: string) {
    await this.paymentModeSelect().click();
    await this.page.getByRole('option', { name }).click();
  }

  async submit() {
    await this.recordPaymentButton().click();
  }
}
