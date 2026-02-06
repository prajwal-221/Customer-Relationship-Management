import { Page, Locator } from '@playwright/test';

export class QuoteReadPage {
  constructor(private readonly page: Page) {}

  convertToInvoiceButton(): Locator {
    return this.page.getByRole('button', { name: /convert to invoice/i });
  }

  notificationText(text: string): Locator {
    return this.page.getByText(text, { exact: false });
  }

  async convert() {
    await this.convertToInvoiceButton().click();
  }
}
